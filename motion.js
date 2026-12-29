// Native-motion replay. Geometry, transforms, measurements, and the two
// rendering paths come from the survey's archived offline motion viewer.
(() => {
  'use strict';
  const root = document.getElementById('motion-lab');
  if (!root || root.dataset.motionInit) return;
  root.dataset.motionInit = '1';
  const folder = new URL('assets/motion/', document.currentScript.src);
  const palette = [[.62,.68,.73],[.20,.71,.84],[.82,.63,.30]];
  const objects = {
    scissors: ['Scissors', '剪刀', -.24, .21],
    drawer: ['Drawer', '抽屉', .75, .425],
    'garlic-press': ['Garlic press', '压蒜器', .36, .23],
    chair: ['Folding chair', '折叠椅', .93, .19]
  };
  const roles = {ASTRA:'GPT-6 Astra', ASTRA63:'GPT-6.3 Astra', OPUS:'Claude Opus 5.6', NEON:'Gemini Neon'};
  let key = 'scissors', active = null, yaw, pitch, scale, zoom = 1;
  let speed=1, focus=null;
  let visible = false, frame = 0, drawing = 0, playing = false, timer = 0;
  let zh = document.documentElement.lang.toLowerCase().startsWith('zh');
  const tr = (en, cn) => zh ? cn : en;
  const $ = s => root.querySelector(s);
  const paths = {
    scissors: 'M9 8 21 18M9 16 21 5M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    drawer: 'M3 4h18v13h-3M6 17H3V4m3 5h12v4H6V9m-1 4h14v7H5Zm6 3h2',
    'garlic-press': 'M4 15h8a3 3 0 0 1 0 6H5a1 1 0 0 1-1-1V15Zm0 0L19 4m-8 11 10 2M6 13l3-2 2 2',
    chair: 'M6 3h12l-1 5H5Zm0 5 1 5m10-5-1 5M4 13h15v3H4Zm1 8 10-5m3 5L8 16',
    play: 'M7 4 20 12 7 20Z', pause: 'M7 5H10V19H7ZM14 5H17V19H14Z',
    reset: 'M3 5v6h6M3.5 10A8.5 8.5 0 1 1 5 17',
    orbit: 'M3 13C3 7 21 7 21 12C21 16 11 17 7 15M10 13l-3 2 2 3M9 9c1-4 3-6 4-6 3 0 5 9 3 15-.8 2-2 3-3 3-1 0-2-1-2-2',
    missing: 'M4 4h16v16H4ZM4 20 20 4',
    expand:'M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5',
    collapse:'M4 9h5V4m6 0v5h5m0 6h-5v5M9 20v-5H4',
    previous:'M6 5v14M18 5 9 12l9 7Z', next:'M18 5v14M6 5l9 7-9 7Z',
    onset:'M5 19V5m4 0 10 7-10 7Z',
    minus:'M5 12h14', plus:'M5 12h14M12 5v14'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path d="'+paths[name]+'"/></svg>';
  const clamp = (x,lo,hi) => Math.min(hi,Math.max(lo,x));

  // The archived renderer expects column-major matrices in a shared display basis.
  const I=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
  function decode(s,type){
   if(s instanceof type)return s;
   if(Uint8Array.fromBase64)return new type(Uint8Array.fromBase64(s).buffer);
   const str=atob(s),b=new Uint8Array(str.length);for(let i=0;i<b.length;i++)b[i]=str.charCodeAt(i);return new type(b.buffer)
  }
  // Reuse decoded arrays and normals when revisiting a model. The CPU path
  // shades the projected triangles itself and needs no vertex normals.
  const meshes=new WeakMap();
  function unpack(a,normals=true){
   let p=meshes.get(a);
   if(!p){
    p={v:decode(a.v,Float32Array),f:decode(a.i,Uint16Array),T:a.t?decode(a.t,Float32Array):null,c:a.c};
    meshes.set(a,p);
   }
   if(!normals||p.n)return p;
   const {v,f}=p,n=new Float32Array(v.length);
   for(let k=0;k<f.length;k+=3){
    let a=3*f[k],b=3*f[k+1],c=3*f[k+2],x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],u=v[c]-v[a],w=v[c+1]-v[a+1],r=v[c+2]-v[a+2];
    let nx=y*r-z*w,ny=z*u-x*r,nz=x*w-y*u;
    n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz;
    n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz;
    n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz;
   }
   for(let k=0;k<n.length;k+=3){let h=Math.hypot(n[k],n[k+1],n[k+2])||1;n[k]/=h;n[k+1]/=h;n[k+2]/=h}
   p.n=n;return p;
  }
  function view(){
   const a=Math.cos(yaw),b=Math.sin(yaw),d=Math.cos(pitch),e=Math.sin(pitch);
   return new Float32Array([a,-b*e,b*d,0,d,e,-b,-a*e,a*d])
  }
  // Read layout before writing canvas sizes or annotations. Only the frame
  // number changes during playback, so the four views share one projection.
  let projection=null;
  function camera(){
   if(projection&&projection.yaw===yaw&&projection.pitch===pitch&&projection.active===active)return projection;
   const B=view();
   let width=0, height=0;
   for(const {size:[x,y,z]} of Object.values(active)){
    width=Math.max(width,x*Math.abs(B[0])+z*Math.abs(B[6]));
    height=Math.max(height,x*Math.abs(B[1])+y*Math.abs(B[4])+z*Math.abs(B[7]));
   }
   return projection={yaw,pitch,active,B,width,height};
  }
  function webgl(canvas,gl){
   const vert='#version 300 es\n'+
   'precision highp float;layout(location=0) in vec3 V;layout(location=1) in vec3 N;uniform mat4 M;uniform mat3 B;uniform vec3 O;uniform vec3 S;out vec3 p;out vec3 n;void main(){p=B*((M*vec4(V,1.)).xyz-O);n=B*mat3(M)*N;gl_Position=vec4(S*p,1.);}';
   const frag='#version 300 es\n'+
   'precision highp float;in vec3 p;in vec3 n;uniform vec3 C;out vec4 color;void main(){vec3 f=normalize(cross(dFdx(p),dFdy(p)));vec3 a=normalize(n);if(a.z<0.)a=-a;float d=dot(f,a);vec3 s=normalize(mix(f,a,.8*smoothstep(.87,.985,d)));vec3 l=normalize(vec3(-.60,.86,.52));vec3 b=normalize(vec3(.8,.1,.35));float t=.59+.52*max(dot(s,l),0.)+.18*max(dot(s,b),0.)+.08*s.y;vec3 h=normalize(l+vec3(0,0,1));float j=.18*pow(max(dot(s,h),0.),21.)+.055*pow(1.-clamp(s.z,0.,1.),3.);vec3 g=C*t+vec3(.025,.043,.055)+vec3(j);color=vec4(g,1.);}';
   const prog=gl.createProgram();
   for(const [kind,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){
     const sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(prog,sh);gl.deleteShader(sh)
   }
   gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
   gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
   const uni=Object.fromEntries(['M','B','O','S','C'].map(n=>[n,gl.getUniformLocation(prog,n)]));
   let packets=[];
   function load(asset){
    for(let p of packets){gl.deleteVertexArray(p.vao);p.buffers.forEach(b=>gl.deleteBuffer(b))}
    packets=asset.parts.map(a=>{
     const p=unpack(a),vao=gl.createVertexArray(),buffers=[];gl.bindVertexArray(vao);
     for(const [i,arr] of [p.v,p.n,p.f].entries()){
      const buffer=gl.createBuffer();buffers.push(buffer);const t=i===2?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER;gl.bindBuffer(t,buffer);gl.bufferData(t,arr,gl.STATIC_DRAW);
      if(i<2){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)}
     }
     return {vao,buffers,T:p.T,count:p.f.length,c:p.c}
    });
   }
   function draw(asset,j,w,h,sz,B){
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix3fv(uni.B,false,B);gl.uniform3fv(uni.O,asset.center);gl.uniform3f(uni.S,2*sz/w,2*sz/h,-.48/scale);
    for(const p of packets){

     gl.bindVertexArray(p.vao);gl.uniformMatrix4fv(uni.M,false,p.T||I,p.T?16*j:0,16);gl.uniform3fv(uni.C,palette[p.c]);gl.drawElements(gl.TRIANGLES,p.count,gl.UNSIGNED_SHORT,0)
    }
   }
   return {load,draw,limit:2}
  }
  // Orthographic depth-buffer fallback for machines with WebGL disabled.
  function cpu(canvas){

   let packets=[],img,zbuf;
   const ctx=canvas.getContext('2d');
   function load(a){
    packets=a.parts.map(part=>{
     const p=unpack(part,false);
     return {...p,xy:new Float32Array(p.v.length)};
    });
   }
   function draw(asset,j,w,h,sz,B){
    if(!img||img.width!==w||img.height!==h){
     img=ctx.createImageData(w,h);zbuf=new Float32Array(w*h);
    }else img.data.fill(0);
    zbuf.fill(-Infinity);
    const buf=img.data,O=asset.center;
    for(const p of packets){
     const M=p.T?p.T.subarray(16*j,16*j+16):I,V=p.v,F=p.f,C=palette[p.c],xy=p.xy;
     for(let i=0;i<V.length;i+=3){
      let a=V[i],b=V[i+1],c=V[i+2],x=M[0]*a+M[4]*b+M[8]*c+M[12]-O[0],y=M[1]*a+M[5]*b+M[9]*c+M[13]-O[1],z=M[2]*a+M[6]*b+M[10]*c+M[14]-O[2];
      xy[i]=w/2+sz*(B[0]*x+B[3]*y+B[6]*z);xy[i+1]=h/2-sz*(B[1]*x+B[4]*y+B[7]*z);xy[i+2]=sz*(B[2]*x+B[5]*y+B[8]*z)
     }
     for(let i=0;i<F.length;i+=3){
      let a=3*F[i],b=3*F[i+1],c=3*F[i+2],x=xy[a],y=xy[a+1],z=xy[a+2],l=xy[b]-x,m=xy[b+1]-y,n=xy[b+2]-z,u=xy[c]-x,v=xy[c+1]-y,r=xy[c+2]-z;
      let det=l*v-m*u;if(Math.abs(det)<1e-6)continue;
      let x0=Math.max(0,Math.ceil(Math.min(x,x+l,x+u))),x1=Math.min(w-1,Math.floor(Math.max(x,x+l,x+u))),y0=Math.max(0,Math.ceil(Math.min(y,y+m,y+v))),y1=Math.min(h-1,Math.floor(Math.max(y,y+m,y+v)));
      if(x0>x1||y0>y1)continue;
      let t=0;
      for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
       let aa=((X-x)*v-(Y-y)*u)/det,bb=((Y-y)*l-(X-x)*m)/det;if(aa<0||bb<0||aa+bb>1)continue;
       let pos=Y*w+X,D=z+aa*n+bb*r;if(D<=zbuf[pos])continue;zbuf[pos]=D;pos*=4;
       if(!t){
        const nx=(m*r-n*v)/det,ny=(l*r-n*u)/det,len=Math.hypot(nx,ny,1);
        t=.6+.57*Math.max(0,(-.55*nx+.82*ny+.66)/len)+.16*Math.max(0,(.85*nx+.23)/len);
       }
       buf[pos]=255*C[0]*t+6;buf[pos+1]=255*C[1]*t+10;buf[pos+2]=255*C[2]*t+14;buf[pos+3]=255
      }
     }
    }
    ctx.putImageData(img,0,0)
   }
   return {load,draw,limit:1.25}
  }


  const button = (css, text) => '<button type="button" class="ml-'+css+'">'+text+'</button>';
  root.innerHTML =
    '<div class="ml-top"><div class="ml-tabs" role="group">'+
      Object.keys(objects).map(id => '<button type="button" data-model="'+id+'">'+icon(id)+'<span></span></button>').join('')+
    '</div><div class="ml-orbit">'+icon('orbit')+'<span></span></div></div>'+
    '<div class="ml-work">'+
      '<div class="ml-grid"></div>'+
      '<div class="ml-events"></div>'+
      '<div class="ml-message" role="status"></div>'+
      '<div class="ml-control">'+button('play','')+
        '<div class="ml-step">'+button('previous',icon('previous'))+button('next',icon('next'))+'</div>'+
        '<output class="ml-progress" for="ml-time">0%</output>'+
        '<input type="range" id="ml-time" min="0" max="100" value="0" step="1">'+
        '<span class="ml-index"></span>'+button('speed','1×')+
        '<div class="ml-view">'+button('minus',icon('minus'))+button('plus',icon('plus'))+
        button('reset',icon('reset')+'<span></span>')+'</div>'+
      '</div>'+
    '</div><div class="ml-notes"><div class="ml-legend"></div><span class="ml-how"></span></div>';
  const slider=$('#ml-time'), play=$('.ml-play'), grid=$('.ml-grid'), message=$('.ml-message');
  const cache=new Map();
  let phase='loading',valuesDirty=false,measure=true;
  const progress=$('.ml-progress'),index=$('.ml-index'),previous=$('.ml-previous'),next=$('.ml-next');
  root.setAttribute('role','group');
  const panels=Object.entries(roles).map(([role,name])=>{
    const host=document.createElement('div');
    host.className='ml-panel';
    host.dataset.role=role;
    host.innerHTML=
      '<div class="ml-title"><span>'+name+'</span>'+button('detail',icon('expand'))+'</div>'+
      '<div class="ml-stage"><canvas tabindex="0" role="img"></canvas><span class="ml-mark" hidden></span></div>'+
      '<div class="ml-data"><div class="ml-values"></div><div class="ml-tracks"></div></div>'+
      '<div class="ml-absent" hidden>'+icon('missing')+'<strong></strong><span></span></div>';
    grid.append(host);
    const panel={role,name,host,canvas:host.querySelector('canvas'), mark:host.querySelector('.ml-mark'),
      values:host.querySelector('.ml-values'), tracks:host.querySelector('.ml-tracks'),
      absent:host.querySelector('.ml-absent'),renderer:null,asset:null,tests:[]};
    gestures(panel);
    panel.detail=host.querySelector('.ml-detail');
    panel.detail.onclick=()=>focusPanel(focus===panel?null:panel);
    return panel;
  });

  function focusPanel(target) {
    measure=true;focus=target;
    grid.classList.toggle('ml-solo',!!target);
    for(const p of panels){
      p.host.hidden=!!target&&p!==target;
      p.detail.hidden=!p.asset;
      p.detail.setAttribute('aria-pressed',String(p===target));
      const label=p===target?tr('Show all models','显示全部模型'):tr('Inspect this model','单独查看模型')+' · '+p.name;
      p.detail.title=label;
      p.detail.setAttribute('aria-label',label);
      p.detail.innerHTML=icon(p===target?'collapse':'expand');
    }
    $('.ml-orbit span').textContent=target?tr('Drag to rotate','拖动旋转'):tr('Drag to rotate all views','拖动模型可同步旋转');
    redraw();
  }
  function resize(){
    measure=true;redraw();
  }
  function redraw() {
    if (!drawing && active && visible && !document.hidden) drawing=requestAnimationFrame(draw);
  }
  function cameraHome(){
    yaw=objects[key][2]; pitch=objects[key][3]; zoom=1;
    redraw();
  }
  function orbit(x,y){
    yaw+=x; pitch=clamp(pitch+y,-1.56,1.56);
    redraw();
  }
  function magnify(k) {
    zoom=clamp(zoom*k,.55,2.8); redraw();
  }
  function gestures(p) {
    const c=p.canvas;
    let drag=null;
    c.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0 || !p.asset)return;
      c.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    c.addEventListener('pointermove',e=>{
      if(!drag || e.pointerId!==drag.id)return;
      orbit((e.clientX-drag.x)*.012,(e.clientY-drag.y)*.012);
      drag.x=e.clientX;drag.y=e.clientY;
    });
    for(const evt of ['pointerup','pointercancel','lostpointercapture']){
      c.addEventListener(evt,e=>{if(drag?.id===e.pointerId)drag=null;});
    }
    c.addEventListener('dblclick',cameraHome);
    c.addEventListener('keydown',e=>{
      const vectors={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowDown:[0,.14],ArrowUp:[0,-.14]};
      if(vectors[e.key])orbit(...vectors[e.key]);
      else if(e.key==='Home')cameraHome();
      else if(['+','=','-'].includes(e.key))magnify(e.key==='-'?1/1.2:1.2);
      else return;
      e.preventDefault();
    });
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();p.renderer=null;});
    c.addEventListener('webglcontextrestored',()=>{
      if(p.asset){initRenderer(p);resize();}
    });
  }
  function initRenderer(p) {
    if(!p.renderer){
      const gl=p.canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});
      if(gl&&!gl.isContextLost()) {
        try {p.renderer=webgl(p.canvas,gl);}
        catch{
          const replacement=p.canvas.cloneNode(false);
          p.canvas.replaceWith(replacement); p.canvas=replacement;
          gestures(p);
        }
      }
      if(!p.renderer&&!gl?.isContextLost())p.renderer=cpu(p.canvas);
    }
    p.renderer?.load(p.asset);
  }
  function describe() {
    const f=tr('Finger loops','指环');
    switch(key){
      case 'scissors':return [[tr('Rotation','转角'),tr('Tip gap','刀尖距')],[tr('Blades','刀片'),f]];
      case 'drawer':return [[tr('Travel','位移'),tr('Support gap','支承间隙')],[tr('Tray / case','托盘与箱体')]];
      case 'garlic-press':return [[tr('Rotation','转角'),tr('Axis offset','轴向偏差')],[tr('Arm / far cup','上臂与远侧杯壁')]];
      case 'chair':return [[tr('Seat','座面转角'),tr('Inner frame','内支架转角')],[tr('Seat / backrest','座面与靠背')]];
    }
  }
  function showLabels(p) {
    const {asset:a,host,absent}=p;
    host.classList.toggle('ml-empty',!a);
    p.mark.hidden=true;
    absent.hidden=!!a||phase!=='ready';
    if(!a){
      absent.querySelector('strong').textContent=tr('No program returned','未返回程序');
      absent.querySelector('span').textContent=tr('Web service error. No motion or crossing data.','网页服务报错，无运动轨迹或穿插数据。');
      p.tests=[]; p.values.replaceChildren(); p.tracks.replaceChildren();
      return;
    }
    const [metrics,labels]=describe();
    p.canvas.setAttribute('aria-label',p.name+' · '+objects[key][+zh]+tr('. Arrow keys rotate all views. Home resets the view.','。方向键同步旋转，Home 键复位。'));
    p.values.innerHTML=metrics.map(label=>'<div><span>'+label+'</span><b></b></div>').join('');
    p.numbers=p.values.querySelectorAll('b');
    p.tracks.replaceChildren();
    p.tests=labels.map((label,i)=>{
      const track=i?a.loop:a;
      const row=document.createElement(track.hits?'button':'div');
      row.className='ml-track';
      const quantity=track.hits+' / '+track.cross.length;
      row.innerHTML='<span class="ml-label">'+label+'</span><span class="ml-count">'+quantity+'</span><span class="ml-band"></span>';
      const band=row.querySelector('.ml-band');
      let start=-1;
      for(let j=0;j<=track.cross.length;j++){
        if(track.cross[j] && start<0)start=j;
        if(!track.cross[j] && start>=0){
          const segment=document.createElement('i');
          segment.style.left=(100*start/track.cross.length)+'%';
          segment.style.width=(100*(j-start)/track.cross.length)+'%';
          band.append(segment); start=-1;
        }
      }
      if(track.hits) {
        row.type='button';
        const jump=tr('Go to first crossing at ','跳到首次穿插进度 ')+track.onset+'%';
        row.title=jump;
        row.setAttribute('aria-label',p.name+' · '+label+' · '+quantity+' · '+jump);
        row.addEventListener('click',()=>{pause(); seek(track.onset);});
      }
      p.tracks.append(row);
      return {track,row,label,caption:row.querySelector('.ml-label')};
    });
  }
  function showEvents() {
    const strip=$('.ml-events');
    strip.replaceChildren();
    strip.hidden=phase!=='ready';
    if(strip.hidden)return;
    const events=[];
    for(const p of panels)for(const {track,label} of p.tests) {
      if(track.hits&&track.onset!=null)events.push({p,label,onset:track.onset});
    }
    const info=document.createElement('span');
    info.textContent=events.length?tr('First crossing by model','各模型首次穿插'):tr('No tray–case crossings in the sampled poses.','所测姿态中，托盘与箱体未发现穿插。');
    strip.append(info);
    for(const {p,label,onset} of events.sort((a,b)=>a.onset-b.onset)){
      const b=document.createElement('button');
      b.type='button';
      b.innerHTML=icon('onset')+p.name+' <strong>'+onset+'%</strong>';
      b.dataset.onset=onset;
      b.title=p.name+' · '+label+' · '+tr('Jump to first crossing','跳到首次穿插')+' · '+onset+'%';
      b.setAttribute('aria-label',b.title);
      b.onclick=()=>{
        pause();
        if(focus&&focus!==p)focusPanel(null);
        seek(onset);
      };
      strip.append(b);
    }
  }
  function setPlay() {
    const text=playing?tr('Pause','暂停'):tr('Play','播放');
    play.innerHTML=icon(playing?'pause':'play')+'<span>'+text+'</span>';
    play.setAttribute('aria-label',text);
    play.title=text;
  }
  function localize() {
    root.setAttribute('aria-label',tr('Synchronized 3D motion comparison','同步三维运动对比'));
    root.dataset.object=key;
    $('.ml-tabs').setAttribute('aria-label',tr('Select an object','选择物体'));
    root.querySelectorAll('[data-model]').forEach(tab=>{
      tab.querySelector('span').textContent=objects[tab.dataset.model][+zh];
      tab.setAttribute('aria-pressed',String(tab.dataset.model===key));
    });
    const legends=[['fixed',tr('Fixed','固定件')],['moving',tr(key==='chair'?'Seat':'Moving',key==='chair'?'座面':'活动件')]];
    if(key==='chair')legends.push(['legs',tr('Inner frame','内支架')]);
    legends.push(['hit',tr('Crossing poses','穿插姿态')]);
    $('.ml-legend').innerHTML=legends.map(([id,value])=>'<span><i class="ml-'+id+'"></i>'+value+'</span>').join('');
    $('.ml-how').textContent=key==='drawer'
      ?tr('A zero support gap can indicate contact. A dash means no gap measurement.','零支承间隙可表示接触，横线表示该处无间隙测量值。')
      :tr('Counts show poses with crossings. Select an orange track to jump to the first one.','数字表示出现穿插的姿态数。点击橙色轨道跳到首次穿插。');
    slider.setAttribute('aria-label',tr('Motion progress','运动进度'));
    for(const [id,label] of [['minus',tr('Zoom out','缩小')],['plus',tr('Zoom in','放大')],['reset',tr('Reset view','视角复位')]]){
      const b=$('.ml-'+id); b.setAttribute('aria-label',label); b.title=label;
      if(id==='reset')b.querySelector('span').textContent=label;
    }
    setPlay();
    for(const [id,caption] of [['previous',tr('Previous pose','上一个姿态')],['next',tr('Next pose','下一个姿态')]]){
      const control=$('.ml-'+id);control.title=caption;control.setAttribute('aria-label',caption);
    }
    speedLabel();
    const loading=phase==='loading';
    root.setAttribute('aria-busy',String(loading));
    message.hidden=phase==='ready';
    grid.hidden=phase!=='ready';
    if(loading)message.textContent=tr('Loading models · ','正在加载模型 · ')+objects[key][+zh]+'…';
    if(phase==='error'){
      message.innerHTML='<span>'+tr('Unable to load these models.','无法加载模型。')+'</span>'+button('retry',tr('Retry','重试'));
      $('.ml-retry').onclick=()=>choose(key);
    }
    root.querySelectorAll('.ml-control button,.ml-control input').forEach(el=>el.disabled=phase!=='ready');
    panels.forEach(showLabels);
    focusPanel(focus);
    showEvents();
    updateValues();
    redraw();
  }
  function updateValues() {
    valuesDirty=false;
    const ratio=frame+'%',pose=tr('Pose ','姿态 ')+(frame+1)+' / 101';
    progress.textContent=ratio;
    index.textContent=pose;
    if(slider.valueAsNumber!==frame)slider.value=frame;
    slider.setAttribute('aria-valuetext',ratio+' · '+pose);
    slider.style.setProperty('--ml-time',ratio);
    if(!active)return;
    previous.disabled=frame===0;
    next.disabled=frame===100;
    for(const b of root.querySelectorAll('[data-onset]'))b.classList.toggle('ml-here',frame===+b.dataset.onset);
    const cursor=(100*(frame+.5)/101)+'%';
    const mm=x=>x==null?'—':Number(x).toFixed(2)+' mm';
    const deg=x=>x==null?'—':Number(x).toFixed(1)+'°';
    for(const p of panels){
      const a=p.asset;
      if(!a)continue;
      p.tracks.style.setProperty('--ml-cursor',cursor);
      p.numbers[0].textContent=key==='drawer'?mm(a.x[frame]):deg(a.x[frame]);
      p.numbers[1].textContent=key==='chair'?deg(a.leg[frame]):key==='garlic-press'?deg(a.metric[frame]):mm(a.metric[frame]);
      p.host.classList.toggle('ml-overlap',p.tests.some(({track})=>!!track.cross[frame]));
      for(const test of p.tests){
        const hit=!!test.track.cross[frame];
        if(hit===test.hit)continue;
        test.hit=hit;
        test.row.classList.toggle('ml-current',hit);
        test.caption.setAttribute('aria-label',hit?tr('Crossing at this pose','当前姿态出现穿插'):tr('No crossing at this pose','当前姿态未见穿插'));
      }
    }
  }
  function draw(){
    drawing=0;
    if(!active||!visible||document.hidden)return;
    if(measure){
      for(const p of panels){
        if(!p.asset||!p.renderer||p.host.hidden)continue;
        const density=Math.min(Math.max(window.devicePixelRatio||1,1.3),p.renderer.limit);
        p.w=Math.max(1,Math.round(p.canvas.clientWidth*density));
        p.h=Math.max(1,Math.round(p.canvas.clientHeight*density));
      }
      measure=false;
    }
    if(valuesDirty)updateValues();
    const {B:V,width,height}=camera();
    for(const p of panels){
      const {asset:a,canvas,w,h}=p;
      if(!a||!p.renderer||p.host.hidden)continue;
      if(canvas.width!==w)canvas.width=w;
      if(canvas.height!==h)canvas.height=h;
      const sz=Math.min(.92*w/width,.91*h/height)*zoom;
      p.renderer.draw(a,frame,w,h,sz,V);
      const point=a.loop?.point[frame];
      if(p.mark.hidden!==!point)p.mark.hidden=!point;
      if(point){
        const [x,y,z]=point.map((c,i)=>c-a.center[i]);
        p.mark.style.left=(50+100*sz*(V[0]*x+V[3]*y+V[6]*z)/w)+'%';
        p.mark.style.top=(50-100*sz*(V[1]*x+V[4]*y+V[7]*z)/h)+'%';
      }
    }
  }
  function seek(next) {
    const value=clamp(Math.round(next),0,100);
    if(frame===value)return;
    frame=value;valuesDirty=true;redraw();
  }
  function pause(){
    if(!playing)return;
    playing=false; cancelAnimationFrame(timer); setPlay();
  }
  function startPlayback(){
    if(playing){pause();return;}
    if(!active)return;
    if(frame===100)seek(0);
    playing=true; setPlay();
    let sample=frame, previous=performance.now();
    function step(time){
      if(!playing)return;
      sample+=speed*clamp(time-previous,0,150)/48;
      previous=time;
      if(Math.round(sample)!==frame)seek(sample);
      if(frame===100)pause();
      else timer=requestAnimationFrame(step);
    }
    timer=requestAnimationFrame(step);
  }
  play.addEventListener('click',startPlayback);
  slider.addEventListener('input',()=>{pause();seek(+slider.value);});
  function speedLabel(){
    const b=$('.ml-speed');
    b.textContent=speed+'×';
    b.title=tr('Change playback speed','切换播放速度')+' · '+b.textContent;
    b.setAttribute('aria-label',b.title);
  }
  $('.ml-speed').onclick=()=>{speed=speed===1 ? .5 : speed===.5 ? .25 : 1;speedLabel()};
  $('.ml-previous').onclick=()=>{pause();seek(frame-1)};
  $('.ml-next').onclick=()=>{pause();seek(frame+1)};
  $('.ml-reset').onclick=cameraHome;
  $('.ml-minus').onclick=()=>magnify(1/1.2);
  $('.ml-plus').onclick=()=>magnify(1.2);
  root.querySelectorAll('[data-model]').forEach(el=>{
    const id=el.dataset.model;
    el.onclick=()=>{if(key!==id||!ticket||phase==='error')choose(id)};
    for(const event of ['pointerenter','focus'])el.addEventListener(event,()=>warm(id));
  });

  // Preview the measured pose sequence once, using the very same replay and readouts.
  let inGrid=false,previewed=false,automatic=false,queuedDemo=0;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function maybePreview(){
    clearTimeout(queuedDemo);
    if(!inGrid||previewed||!active||playing||reduced.matches||document.hidden)return;
    queuedDemo=setTimeout(()=>{
      if(inGrid&&!previewed&&active&&!playing&&!reduced.matches&&!document.hidden){
        automatic=previewed=true;startPlayback()
      }
    },240)
  }
  function touched(){clearTimeout(queuedDemo);previewed=true;automatic=false}
  for(const ev of ['pointerdown','keydown','input','click'])root.addEventListener(ev,touched,{capture:true,passive:true});
  reduced.addEventListener('change',()=>{if(automatic&&reduced.matches)pause()});
  if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{
    inGrid=e.intersectionRatio>=.20;
    if(!inGrid&&automatic&&e.intersectionRatio===0){pause();automatic=false}
    maybePreview()
  },{threshold:[0,.01,.2]}).observe(grid);

  // Lossless pack: little-endian header length, JSON metadata and byte
  // planes for xyz triples, zigzag-delta indices and 4x4 pose matrices.
  function decodeMotion(bytes){
    const header=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true);
    let off=4+header;
    const data=JSON.parse(new TextDecoder().decode(bytes.subarray(4,off)));
    function unpackField(size,stride){
      if(!Number.isInteger(size)||size<=0||size%stride||off+size>bytes.length)throw Error('Invalid motion stream');
      const field=new Uint8Array(size);
      for(let i=0;i<stride;i++)for(let j=i;j<size;j+=stride)field[j]=bytes[off++];
      return field.buffer;
    }
    for(const model of Object.values(data))for(const part of model.parts){
      part.v=new Float32Array(unpackField(part.v,12));
      const indices=part.i=new Uint16Array(unpackField(part.i,2));
      let prev=0;
      for(let k=0;k<indices.length;k++){
        const z=indices[k];
        indices[k]=prev=(prev+((z>>>1)^-(z&1)))&65535;
      }
      if(part.t)part.t=new Float32Array(unpackField(part.t,64));
    }
    if(off!==bytes.length)throw Error('Extra motion bytes');
    return data;
  }
  async function packedAsset(id,priority){
    const response=await fetch(new URL(id+'.bin',folder),{priority});
    if(!response.ok||!response.body)throw Error(id);
    const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
    return decodeMotion(new Uint8Array(await new Response(stream).arrayBuffer()));
  }
  // Classic script payloads also work in offline previews and older browsers.
  function scriptAsset(id){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=new URL(id+'.js',folder).href;
      script.async=true;
      script.onload=()=>{
        const data=script.motionAsset;
        script.remove();
        if(data)resolve(data);else reject(new Error(id));
      };
      script.onerror=()=>{script.remove(); reject(new Error(id));};
      document.head.append(script);
    });
  }
  function requestAsset(id,priority='auto'){
    if(cache.has(id))return cache.get(id);
    const packed=folder.protocol!=='file:'&&'DecompressionStream' in window;
    const promise=packed?packedAsset(id,priority).catch(()=>scriptAsset(id)):scriptAsset(id);
    cache.set(id,promise);
    promise.catch(()=>cache.delete(id));
    return promise;
  }
  function warm(id){
    if(!document.hidden&&!navigator.connection?.saveData&&Object.hasOwn(objects,id)&&!cache.has(id)){
      requestAsset(id,'low');
    }
  }
  let ticket=0;
  async function choose(id){
    const latest=++ticket;
    pause();
    key=id; focus=null; active=null; frame=0; phase='loading';
    for(const p of panels)p.asset=null;
    cameraHome(); localize();
    try{
      const data=await requestAsset(id);
      if(latest!==ticket)return;
      scale=Math.max(...Object.values(data).map(a=>Math.hypot(...a.size)));
      let start=performance.now();
      for(const p of panels){
        p.asset=data[p.role]||null;
        if(p.asset){
          // Yield during context creation and large uploads, but reuse warm
          // renderers without a fixed three-frame wait on every tab change.
          if(p!==panels[0]&&(!p.renderer||performance.now()-start>5)){
            await new Promise(resolve=>requestAnimationFrame(resolve));
            start=performance.now();
          }
          if(latest!==ticket)return;
          initRenderer(p)
        }
      }
      active=data;phase='ready';
    }catch(err){
      if(latest!==ticket)return;
      cache.delete(id);
      active=null; phase='error';
      for(const p of panels)p.asset=null;
    }
    localize();maybePreview();
  }
  document.addEventListener('survey-motion',event=>{
    touched();
    const id=event.detail;
    if(!Object.hasOwn(objects,id))return;
    if(key!==id||phase!=='ready')choose(id);
    else {pause();focusPanel(null);cameraHome();seek(0);}
  });
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&focus){const detail=focus.detail; focusPanel(null);detail.focus({preventScroll:true});}
  });
  document.addEventListener('survey-lang',event=>{
    const lang=typeof event.detail==='string'?event.detail:event.detail?.lang;
    zh=String(lang||document.documentElement.lang).toLowerCase().startsWith('zh');
    localize();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else redraw()});
  window.addEventListener('resize',resize);
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(grid);
  localize();
  if('IntersectionObserver' in window){
    // Only prefetch after reaching Compare, away from the intro and workshop.
    const compare=document.getElementById('compare');
    if(compare){
      const approaching=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){
          approaching.disconnect();
          if(!ticket)warm('scissors');
        }
      });
      approaching.observe(compare);
      for(const event of ['pointerover','focusin'])compare.addEventListener(event,e=>{
        const link=e.target.closest('a[href="#motion"][data-route]');
        if(link)warm(link.dataset.route);
      });
    }
    for(const link of document.querySelectorAll('a[href="#motion"]:not([data-route])')){
      link.addEventListener('pointerdown',()=>warm(key),{passive:true});
    }
    let initTimer;
    new IntersectionObserver(entries=>{
      clearTimeout(initTimer);
      visible=entries.at(-1).isIntersecting;
      root.toggleAttribute('data-near',visible);
      if(!visible){pause();return}
      if(!ticket){
        warm(key);
        initTimer=setTimeout(()=>{if(visible&&!ticket)choose(key)},60);
      }
      else redraw()
    },{rootMargin:navigator.connection?.saveData?'0px':'0px 0px 850px'}).observe(root);
  }else{visible=true;root.toggleAttribute('data-near',true);choose(key)}
})();
