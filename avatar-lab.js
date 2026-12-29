/* Three teaching views of a parametric avatar. All lengths and weights are illustrative. */
(function(g){
'use strict';
const {PI,cos,sin,abs,min,max,hypot}=Math,rad=PI/180,sky='#78d9ef',heat='#ff8a50';
const clamp=(t,l=0,r=1)=>max(l,min(t,r)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const blend=(x,y,t)=>x+(y-x)*t;
const styles=`.avdemo{container-type:inline-size;position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;height:100%;color:#ebf3fc;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
.avdemo canvas{position:relative;display:block;flex:1;min-height:0;width:100%;height:1px;touch-action:pan-y;cursor:ew-resize;mask-image:linear-gradient(#000 91%,#0008 99%,#0000)}
.avdemo canvas:active{cursor:grabbing}
.avdemo .avbar{display:grid;grid-template-columns:1fr 1fr auto;gap:clamp(12px,4cqw,28px);margin:0 4%;padding:13px 0 12px;border-top:1px solid #c3e1ff26;align-items:center}
.avdemo .avbar label{display:grid;grid-template-columns:1fr auto;align-items:center;min-width:0;gap:4px;cursor:pointer;color:#cbd8e7;font-size:clamp(11px,2.22cqw,14px)}
.avdemo .avbar output{font:600 12px var(--mono,monospace);color:var(--tone)}
.avdemo input{appearance:none;display:block;width:100%;min-width:0;height:20px;grid-column:1/-1;margin:0;padding:0;cursor:ew-resize;accent-color:var(--tone);background:linear-gradient(to right,var(--tone) var(--value),#ffffff32 var(--value)) center/100% 3px no-repeat}
.avdemo input::-webkit-slider-thumb{appearance:none;background:var(--tone);width:12px;height:12px;border:1px solid #fff6;border-radius:50%;box-shadow:0 0 0 4px #ffffff0b}
.avdemo .avbar button{display:grid;place-items:center;color:#e7edf6;border:1px solid #d7e5ff38;border-radius:50%;width:34px;height:34px;cursor:pointer;padding:0;background:#10203080}
.avdemo .avbar button:hover{color:#ffac72;border-color:#ffac72}
.avdemo :focus-visible{outline:2px solid #8bdaf2;outline-offset:2px}
.avdemo .avtag{pointer-events:none;position:absolute;left:4%;top:5.2%;font:500 clamp(10px,1.85cqw,12px) var(--mono,monospace);letter-spacing:.08em;color:#b7cbe0}
.avdemo .avtag::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:8px;background:#7bddf9;box-shadow:0 0 10px #76d3ff66;vertical-align:1px}
@container(max-width:430px){.avdemo .avbar{gap:12px;padding:9px 0}.avdemo .avbar output{font-size:11px}.avdemo .avbar label{gap:3px}.avdemo .avbar button{width:30px;height:30px}.avdemo .avtag{top:4.8%;font-size:9px;letter-spacing:.04em}}`;
g.createAvatarLab=function(host){
 const root=document.createElement('div');root.className='avdemo';
 root.innerHTML='<style>'+styles+'</style><canvas role="img"></canvas><div class="avtag"></div><div class="avbar"><label style="--tone:#78d9ef"><span></span><output></output><input type="range" step="1"></label><label style="--tone:#ff8a50"><span></span><output></output><input type="range" step="1"></label><button type="button"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8.1 8.1 0 1 1 1.2 7M4 4v6h6"/></svg></button></div>';
 host.append(root);
 const $=sel=>root.querySelector(sel),canvas=$('canvas'),ctx=canvas.getContext('2d');
 const controls=Array.from(root.querySelectorAll('label')).map(label=>({label:label.querySelector('span'),bar:label.querySelector('input'),out:label.querySelector('output')}));
 const defaults=[{a:57,b:85,yaw:-18},{a:81,b:50,yaw:-10},{a:18,b:63,yaw:44}];
 const state=defaults.map(s=>({...s}));
 let mode=0,w=0,h=0,scale=0,viewYaw,request=0,alive=true,drag=null,zh=false;
 const t=(a,b)=>zh?b:a;
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(!alive)return;
  pending=true;
  if(enabled&&!request&&!(w<5||h<5))request=requestAnimationFrame(frame)
 }
 function frame(){
  request=0;
  if(!enabled||!pending||!alive)return;
  pending=false;paint()
 }
 function flushFrame(){
  if(!request)return;
  cancelAnimationFrame(request);frame()
 }
 function setVisible(on){
  if(!alive||enabled===on)return;
  enabled=on;
  if(!enabled){cancelAnimationFrame(request);request=0}
  else if(pending)invalidate()
 }
 function sync(valuesOnly=false){
  const labels=mode===2?[[t('Gait cycle','步态周期'),0,100,'%'],[t('Hem flare','裙摆张幅'),0,100,'%']]:mode?[[t('Elbow','肘关节'),0,108,'°'],[t('Forearm weight','前臂权重'),0,100,'%']]:[[t('Shoulder','肩关节'),15,73,'°'],[t('Elbow','肘关节'),0,110,'°']];
  if(!valuesOnly){
  $('.avtag').hidden=mode===2;
  $('.avtag').textContent=mode?t('SKIN WEIGHTS','蒙皮权重'):t('JOINT HIERARCHY','关节层级');
  const name=mode===2?t('Walking body with separate garment detail. Drag to turn.','步行人体与独立服装细节。水平拖动旋转。'):mode?t('Elbow cross-section with two-bone skinning. Drag to turn.','双骨骼蒙皮的肘部截面。水平拖动旋转。'):t('Shoulder, elbow and wrist hierarchy. Drag to turn.','肩、肘和腕的关节层级。水平拖动旋转。');
  canvas.setAttribute('aria-label',name);canvas.title=name;
  $('button').title=t('Reset pose and view','恢复姿态和视角');$('button').setAttribute('aria-label',$('button').title);
  }
  controls.forEach(({label,bar,out},i)=>{
   const [title,lo,hi,unit]=labels[i],v=Math.round(state[mode][i?'b':'a']);
   if(valuesOnly&&out.textContent===v+unit)return;
   if(!valuesOnly){
   if(label.textContent!==title)label.textContent=title;
   bar.min=lo;bar.max=hi;bar.setAttribute('aria-label',title);
   }
   bar.value=v;
   bar.style.setProperty('--value',(v-lo)/(hi-lo)*100+'%');out.textContent=v+unit;bar.setAttribute('aria-valuetext',v+unit);
  });invalidate()
 }
 controls.forEach(({bar},i)=>bar.oninput=()=>{
  const field=i?'b':'a',value=Number(bar.value);
  if(state[mode][field]===value)return;
  state[mode][field]=value;sync(true)
 });
 $('button').onclick=()=>{
  const p=state[mode],d=defaults[mode];
  if(p.a===d.a&&p.b===d.b&&p.yaw===d.yaw)return;
  state[mode]={...d};sync(true)
 };
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,state[mode].yaw]};
 canvas.onpointermove=e=>{if(drag&&drag[0]===e.pointerId){const yaw=clamp(drag[2]+(e.clientX-drag[1])*130/max(w,1),-58,58);if(yaw!==state[mode].yaw){state[mode].yaw=yaw;invalidate()}}};
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;

 // Body cross sections: height, half-width, half-depth, anterior offset.
 const torso=[[-13,13,9,0],[-6,14,9.8,0],[1,15.4,10.3,0],[7,16.5,10.5,0],[12,16.1,10.1,0],[16,15,9.6,0],[21,14.5,9.3,0],[26,14.9,9.8,0],[31,16.1,10.5,0],[36,17.2,11.4,0],[40,17.7,11.8,.3],[44,18.4,12,.4],[48,19.4,11.2,0],[52,20.4,10.4,0],[55,21,9.2,0],[57,17.8,8,0],[59,11.7,7,-.4],[61,7.2,6.8,-.7],[63,6.3,6.4,-.2],[67,6.4,6.7,1],[69,5.5,6.6,1.3]];
 const head=[[63,1.4,2.5,9.4],[64,4,5.1,7.5],[66,6.2,8.1,5],[68,6.9,9.4,3.9],[70,7.3,10,3.4],[72,7.6,10.4,3],[74,7.9,10.5,2.65],[76,8.1,10.4,2.45],[78,8.15,10.6,2.08],[80,8,10.1,2],[82,7.45,9.3,2],[84,6,8,2],[85.5,4.1,5.2,2],[86.4,1.7,2.5,2],[86.6,.1,.1,2]];
 const profile=[[0,5],[2,6.5],[5,6.35],[8,5.5],[12,5.16],[15,5.27],[18,5.1],[22,4.55],[26,4.05],[30,3.64],[33,4.05],[37,4.31],[40,4.17],[44,3.69],[49,3.04],[53,2.57],[56,2.32]];
 function radius(d){
  let i=1;while(i<profile.length-1&&profile[i][0]<d)i++;
  const [x,a]=profile[i-1],[y,b]=profile[i];
  return blend(a,b,(d-x)/(y-x))
 }
 const batches=[],meshes=[],pool=[],tones=[];
 let quality='still',moving=false,fast=false,meshIndex=0,rebuild=true;
 let oldMode=-1,oldA,oldB,oldQuality,fixedPart=false,controlMode=-1;
 function setQuality(value){
  if(!alive||value===quality||!['auto','drag','still'].includes(value))return;
  quality=value;invalidate()
 }
 // One cached pose, reused as the viewer rotates. Only skinning or a
 // resolution change needs new local vertices. No per-frame geometry history.
 function sampled(rows,n,fn,emphasis,tailored){
  const id=meshIndex++;
  let m=meshes[id];
  const needsPose=!m||(rebuild&&!fixedPart);
  if(!m){
   const ids=[],points=[];
   for(let j=0;j<rows;j++){
    let keep=j===0||j===rows-1||j===emphasis;
    if(tailored)keep=keep||j===1||j===2||j===8||j===11||j===16||j===21;
    if(!keep){
     if(rows>50)keep=j%(fast?3:2)===1;
     else if(rows>=10)keep=fast?j%2===0:j%3!==1;
     else keep=!fast||j%2===0||j===rows-2;
    }
    if(!keep)continue;
    ids.push(j);
    const p=points[j]=[];
    for(let i=0;i<n;i++)p.push([0,0,0])
   }
   m=meshes[id]={ids,points,xyz:new Float64Array(ids.length*n*3)}
  }
  const c=cos(viewYaw),s=sin(viewYaw),cp=cos(viewPitch),sp=sin(viewPitch);
  const {ids,points,xyz}=m;
  let k=0;
  for(let row=0;row<ids.length;row++){
   const j=ids[row],p=points[j];
   for(let i=0;i<n;i++,k+=3){
    if(needsPose){
     const v=fn(j,i*2*PI/n);
     xyz[k]=v[0];xyz[k+1]=v[1];xyz[k+2]=v[2]
    }
    const x=xyz[k],y=xyz[k+1],z=xyz[k+2],depth=z*c-x*s,out=p[i];
    out[0]=toX+(x*c+z*s-offset)*scale;
    out[1]=toY-(y*cp-depth*sp)*scale;
    out[2]=(depth*cp+y*sp)*scale
   }
  }
  return m
 }
 function ringed(rows,segments,point,shading=()=>0,wire=true,emphasis=-1,tailored=false){
  let rings,ids;
  if(moving){
   segments=tailored?(segments===48?(fast?22:32):(fast?16:24)):
    max(4,Math.round(segments*(fast ? .48 : .69)));
   const mesh=sampled(rows,segments,point,emphasis,tailored);
   rings=mesh.points;ids=mesh.ids
  }else{
   rings=Array.from({length:rows},(_,j)=>Array.from({length:segments},(_,i)=>project(...point(j,i*2*PI/segments))));
  }
  const count=moving?ids.length:rows;
  const seamA=Math.round(segments*.17),seamB=Math.round(segments*.33);
  const center=Math.round(segments*.098),skirt=Math.round(segments*.16);
  const depthStep=mode===2?(fast?10:6):(fast?15:9);
  for(let row=1;row<count;row++){
   const j=moving?ids[row]:row,prior=moving?ids[row-1]:row-1;
   const weight=shading((j+prior)*.5);
   for(let i=0;i<segments;i++){
    const k=(i+1)%segments;
    const a=rings[prior][i],b=rings[j][i],c=rings[j][k],d=rings[prior][k];
    const x=b[0]-a[0],y=a[1]-b[1],z=b[2]-a[2],u=d[0]-a[0],v=a[1]-d[1],l=d[2]-a[2];
    const nx=z*v-y*l,ny=x*l-z*u,nz=y*u-x*v;
    if(nz<=0)continue;
    const len=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;
    const key=clamp((-.54*nx+.67*ny+.45*nz)/len);
    const edge=(1-clamp(nz/len))**2;
    const half=clamp((-.35*nx+.49*ny+.8*nz)/len);
    const h2=half*half,h4=h2*h2,h8=h4*h4,spec=h8*h8*h2;
    const f=.145+.39*key+.42*edge+.21*spec;
    let q=weight,light=f;
    // The two views use the same pattern in garment coordinates.
    let seam=0;
    if(tailored){
     const s=min(i+.5,segments-i-.5)*2/segments;
     const lane=min(i,segments-i);
     if(j===22||j===2||j===11){q=.91;light=.44+f*.83}
     if(j>=13&&j<=18&&s>.34&&s<.66){q=.23;light=f*.53}
     if(j>=13&&j<=18&&(lane===seamA||lane===seamB))seam=3;
     if(j>=9&&j<=11&&s<.055){q=.96;light=f+.38}
     if(j>=12&&j<=21&&lane===center)seam=1;
     if(j>=12&&j<=21&&lane===0)seam=2;
     if(j>=2&&j<=8&&lane===skirt)seam=3;
    }
    const depth=(a[2]+b[2]+c[2]+d[2])*.25;
    const hot=j===emphasis||(tailored&&(j===8||j===11||j===21));
    if(moving){
     const tint=Math.round(q*8),lum=Math.round((light+.15*edge+.22*spec)*(fast?10:16))*(fast?3:2);
     const code=(mode===2?576:0)+64*tint+lum;
     if(!tones[code])tones[code]=shadingColor(tint/8,lum/(fast?30:32),0,0);
     const n=batches.length,v=pool[n]||(pool[n]=[]);
     v[0]=Math.floor(depth/depthStep);v[1]=a;v[2]=b;v[3]=c;v[4]=d;v[5]=code;
     v[6]=wire?(weight<.33?0:weight>.66?2:1):-1;v[7]=hot;v[8]=seam;
     batches.push(v)
    }else{
     batches.push([depth,a,b,c,d,shadingColor(q,light,edge,spec),wire?weight:-1,hot,seam])
    }
   }
  }
  return rings
 }
 function shadingColor(q,f,rim,spec){
  if(mode===2&&q>.75)return 'rgb('+Math.round(89+f*255+rim*36)+','+Math.round(24+f*131+spec*29)+','+Math.round(13+f*54+spec*38)+')';
  if(mode===2)f=f*1.05+.1;
  return 'rgb('+Math.round(8+f*(44+q*265)+spec*61+rim*20)+','+Math.round(17+f*(147-q*36)+spec*70+rim*37)+','+Math.round(25+f*(213-q*166)+spec*67+rim*50)+')'
 }
 // During motion, group lit faces by depth band and material. One
 // path per shade and a shared wire pass replace individual canvas calls.
 function previewFill(){
  batches.sort((a,b)=>a[0]-b[0]||a[5]-b[5]);
  ctx.lineJoin='round';
  let start=0;
  while(start<batches.length){
   const depth=batches[start][0];let end=start;
   while(end<batches.length&&batches[end][0]===depth)end++;
   let j=start;
   while(j<end){
    const tint=batches[j][5];
    ctx.beginPath();
    do{
     const v=batches[j++];
     ctx.moveTo(v[1][0],v[1][1]);ctx.lineTo(v[2][0],v[2][1]);ctx.lineTo(v[3][0],v[3][1]);ctx.lineTo(v[4][0],v[4][1]);ctx.closePath()
    }while(j<end&&batches[j][5]===tint);
    ctx.fillStyle=ctx.strokeStyle=tones[tint];ctx.fill();ctx.lineWidth=.72;ctx.stroke()
   }
   for(let tone=0;tone<3;tone++){
    let active=false;
    for(let i=start;i<end;i++){
     const v=batches[i];if(v[6]!==tone)continue;
     if(!active){ctx.beginPath();active=true}
     ctx.moveTo(v[3][0],v[3][1]);ctx.lineTo(v[2][0],v[2][1]);ctx.lineTo(v[1][0],v[1][1])
    }
    if(active){
     ctx.lineWidth=mode===2 ? .56 : mode ? .77 : .62;
     ctx.strokeStyle=tone===0?'#95e6ff78':tone===1?'#f4ece584':mode===2?'#ffe0b399':'#ffcda280';ctx.stroke()
    }
   }
   for(let i=start;i<end;i++){
    const v=batches[i],seam=v[8];
    if(v[7])line([v[2],v[3]],mode===2?'#ffe7ba':'#fffce2',mode===2 ? .97 : 1.6);
    if(seam)line([v[1],v[2]],seam===1?'#ffdb9b':seam===2?'#ffe6d8d9':'#ffe7b57a',seam===1?1.35:.86)
   }
   start=end
  }
  batches.length=0
 }
 function flush(){
  if(moving){previewFill();return}
  batches.sort((a,b)=>a[0]-b[0]);
  ctx.lineJoin='round';
  for(const [,a,b,c,d,col,q,hot,seam]of batches){
   ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();
   ctx.fillStyle=col;ctx.fill();ctx.lineWidth=.72;ctx.strokeStyle=col;ctx.stroke();
   if(q>=0){
    ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(a[0],a[1]);
    ctx.lineWidth=mode===2 ? .46 : mode ? .77 : .56;ctx.strokeStyle=mode===2&&q>.6?'#ffe0b399':q<.33?'#95e6ff78':q>.66?'#ffcda280':'#f4ece584';ctx.stroke();
   }
   if(hot)line([b,c],mode===2?'#ffe7ba':'#fffce2',mode===2 ? .97 : 1.6);
   if(seam)line([a,b],seam===1?'#ffdb9b':seam===2?'#ffe6d8d9':'#ffe7b57a',seam===1?1.35:.86);
  }
  batches.length=0
 }
 let toX,toY,offset,viewPitch=0;
 function project(x,y,z=0){
  const u=x*cos(viewYaw)+z*sin(viewYaw),depth=-x*sin(viewYaw)+z*cos(viewYaw);
  if(viewPitch)return [toX+(u-offset)*scale,toY-(y*cos(viewPitch)-depth*sin(viewPitch))*scale,(depth*cos(viewPitch)+y*sin(viewPitch))*scale];
  return [toX+(u-offset)*scale,toY-y*scale,depth*scale]
 }
 function body(){
  for(const shape of [torso,head])ringed(shape.length,28,(j,angle)=>{
   const [y,rx,rz,center]=shape[j],x=sin(angle)*rx;
   let z=center+cos(angle)*rz;
   if(shape===head&&cos(angle)>0){
    const blob=(cx,cy,sx,sy)=>Math.exp(-((abs(x)-cx)**2/(sx*sx)+(y-cy)**2/(sy*sy)));
    z+=2.6*blob(0,71,1.55,3.1)-.76*blob(3.6,73,2.6,1.6)+.51*blob(1.5,67.3,3,1.15);
   }
   return [x,y,z]
  });
 }
 function point(O,a,d,s=0,z=0){
  return [O[0]+cos(a)*d+sin(a)*s,O[1]+sin(a)*d-cos(a)*s,O[2]+z]
 }
 function arm(O,a,flex,amount,detail=false){
  const b=a+flex,E=point(O,a,30),W=point(E,b,26);
  const upper=(d,s,z)=>point(E,a,d-30,s,z);
  const lower=(d,s,z)=>point(E,b,d-30,s,z);
  // G_arm B_arm^-1 and G_forearm B_forearm^-1 both pivot around the same elbow.
  // Interpolate transformed bind vertices, with a selectable weight at row d=30.
  const weight=d=>d<30?smooth((d-20)/10)*amount:amount+smooth((d-30)/10)*(1-amount);
  // Both transforms share a pivot, so every vertex of a ring can
  // reuse the weighted in-plane axes, radius and longitudinal distance.
  let lastD,rx,ax,ay;
  const ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b);
  function vertex(d,theta){
   if(lastD!==d){
    lastD=d;rx=radius(d);
    const k=weight(d);ax=blend(ca,cb,k);ay=blend(sa,sb,k)
   }
   const s=rx*sin(theta),l=d-30;
   return [E[0]+ax*l+ay*s,E[1]+ay*l-ax*s,E[2]+rx*cos(theta)]
  }
  const step=mode?1:2, longitudinal=mode?32:16;
  // A rounded shoulder and a cross section closing the wrist.
  const toD=j=>(j-3)*step;
  ringed(56/step+5,longitudinal,(j,angle)=>{
   if(j<3){
    const r=[.05,2.84,4.18][j];
    return upper([-3.3,-2.54,-1.41][j],r*sin(angle),r*cos(angle));
   }
   if(toD(j)>56)return lower(56.1,.01*sin(angle),.01*cos(angle));
   return vertex(toD(j),angle)
  },j=>mode?weight(toD(j)):0,true,mode?30/step+3:-1);
  if(detail){
   const palm=[[0,2.32,2.32],[3,3.15,1.85],[6,3.82,1.55],[9,3.68,1.28],[10,3.21,1.24]];
   ringed(palm.length,12,(j,t)=>point(W,b,palm[j][0],palm[j][1]*sin(t),palm[j][2]*cos(t)));
   const lens=[7.5,8.4,7.9,6.4];
   for(let i=0;i<4;i++){
    ringed(5,8,(j,t)=>{
     const r=j===4?.22:.88-j*.07;
     return point(W,b,9.6+j*lens[i]/4,r*sin(t)+(i-1.5)*(1.76+.105*j),r*cos(t)+j*j*.049)
    },()=>0,false)
   }
   ringed(5,8,(j,t)=>{
    const radius=j===4?.24:1.16-.09*j;
    return point(W,b,3.1+1.67*j,-2-1.08*j+radius*sin(t),.1+.35*j+radius*cos(t))
   },()=>0,false);
  }
  return [O,E,W].map(p=>project(...p))
 }
 function line(pts,color,thick=1){
  ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);
  ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke()
 }
 function circle(p,r,fill,stroke,thick=1){
  ctx.beginPath();ctx.arc(p[0],p[1],r,0,2*PI);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=thick;ctx.stroke()}
 }
 function joint(p,color,size){
  const r=size*clamp(w/575,.76,1.15);
  ctx.save();if(!moving){ctx.shadowBlur=10;ctx.shadowColor=color}circle(p,r*.8,'#071421',color,1.65);ctx.restore();
  circle(p,r*.43,'#fff9ef');circle(p,r*1.64,null,color+'9b',.8)
 }
 function link(a,b,color,r=3){
  const x=b[0]-a[0],y=b[1]-a[1],len=hypot(x,y)||1;
  const at=(k,s)=>[a[0]+k*x+s*y/len,a[1]+k*y-s*x/len];
  const p=[a,at(.22,r),b,at(.22,-r),a];
  line(p,'#0a162888',2);ctx.fillStyle=color+'b0';ctx.fill();
  line(p,color,1.12);line([a,b],'#ffffffb0',.86)
 }
 function label(x,y,text,align='left',color='#d8eef9',bold=false){
  ctx.font=(bold?'600 ':'500 ')+clamp(w*.021,10,13.5)+'px Inter,"Microsoft YaHei",sans-serif';
  ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.shadowBlur=moving?0:4;ctx.shadowColor='#07131a';ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.shadowBlur=0;
 }
 function guide(joint,target,text,c,alignment){
  const dx=target[0]-joint[0],dy=target[1]-joint[1];
  const sign=Math.sign(dx)||1,exit=alignment==='right'?-1:1;
  const p=[target[0]-exit*7,target[1]];
  const via=[p[0]-sign*min(abs(dx)*.48,22),p[1]];
  line([joint,via,p],c+'91',.8);circle(p,1.8,c);
  label(target[0],target[1],text,alignment,c,true)
 }
 function grid(){
  const g=ctx.createRadialGradient(w*.5,h*.56,0,w*.5,h*.56,w*.58);
  g.addColorStop(0,'#2f72903d');g.addColorStop(.7,'#16355414');g.addColorStop(1,'#183d5600');
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.strokeStyle='#a6d7ed0f';ctx.lineWidth=.7;ctx.beginPath();
  const stride=clamp(w/17,22,43);
  for(let x=w*.5%stride;x<w;x+=stride){ctx.moveTo(x,0);ctx.lineTo(x,h)}
  for(let y=h*.5%stride;y<h;y+=stride){ctx.moveTo(0,y);ctx.lineTo(w,y)}
  ctx.stroke();ctx.restore()
 }
 function figure(){
  const {a,b}=state[0],shoulder=(a-90)*rad,elbow=b*rad;
  const wristY=54+30*sin(shoulder)+26*sin(shoulder+elbow);
  const tipY=wristY+18.2*sin(shoulder+elbow),loY=min(2,wristY-8);
  scale=min(h/(max(tipY,87)+10-loY),w/155);
  toX=w*.375;toY=h*.995+loY*scale;offset=0;
  fixedPart=true;
  body();
  const left=arm([-19,54,0],-1.86,-.14,.5,true);
  fixedPart=false;
  const right=arm([19,54,0],shoulder,elbow,.5,true);
  const [S,E,W]=right;
  const pivot=point([19,54,0],shoulder,30);
  const arc=Array.from({length:41},(_,i)=>project(...point(pivot,shoulder+i*rad*110/40,26)));
  ctx.setLineDash([3,5]);line(arc,'#ffac786f',1);ctx.setLineDash([]);
  flush();
  const spine=[3,13,24,36,46,54,62,73].map(y=>project(0,y,0));
  for(let i=1;i<spine.length;i++)link(spine[i-1],spine[i],sky,2.5);
  link(spine[5],left[0],sky);link(left[0],left[1],sky);link(left[1],left[2],sky);
  link(spine[5],S,sky);link(S,E,heat,4.3);link(E,W,heat,4.1);
  for(const pt of [...left,...spine])joint(pt,sky,3.8);
  for(const pt of right)joint(pt,heat,6);
  const high=W[1]<E[1];
  guide(spine[4],[w*.044,h*.37],t('Spine','脊柱'),sky,'left');
  const shift=smooth((.425-W[1]/h)/.18);
  guide(S,[w*.51,h*(.205-.115*shift)],t('Shoulder','肩'),heat,'left');
  guide(E,[min(w*.821,w-62),h*(high ? .78 : .51)],t('Elbow','肘')+'  '+Math.round(b)+'°',heat,'left');
  const [fingerX,fingerY]=project(...point(point(pivot,shoulder+elbow,26),shoulder+elbow,18));
  const wristTag=.30-.11*smooth((fingerX/w-.73)/.08)*smooth((.405-fingerY/h)/.16);
  guide(W,[w*.821,h*(high ? wristTag : .81)],t('Wrist','腕'),heat,'left');
 }
 function weights(){
  const {a,b}=state[1],flex=a*rad;
  // Reframe around the hinge so that bending and the seam remain visible together.
  const theta=-flex/2;
  const O=point([0,0,0],theta,-30);
  scale=min(h/40,w/69);offset=0;toX=w*.517;
  toY=h*.55+12.5*sin(flex/2)*scale;
  const [S,E,W]=arm(O,theta,flex,b/100);
  flush();
  link(S,E,sky,5.1);link(E,W,heat,5.1);
  joint(S,sky,6);joint(E,'#ffd8b2',7);joint(W,heat,6);
  const tagL=t('Upper arm','上臂')+'  '+(100-Math.round(b))+'%';
  const tagR=t('Forearm','前臂')+'  '+Math.round(b)+'%';
  const y=h*.89,x=w*.516;
  const x1=w*.065,x2=w*.935;
  label(x1,y,tagL,'left',sky,true);
  label(x2,y,tagR,'right',heat,true);
  
  const color='#e8f4ff';
  label(x,h*.225,t('Elbow ring','肘部截面'),'center',color);
  line([[x,h*.225+11],[x,E[1]-13]],'#e8f4ffab',.8);
  const ratio=(100-b)/100;
  const origin=x-.14*w,axisY=h*.895;
  line([[origin,axisY],[origin+.28*w*ratio,axisY]],sky,2.3);
  line([[origin+.28*w*ratio,axisY],[origin+.28*w,axisY]],heat,2.3);
  circle([origin+.28*w*ratio,axisY],3.2,'#fff','#0e1c2d',1)
 }
 // A separate garment surface is sampled twice, worn and enlarged.
 // Its pleats and hem respond to the stride procedurally; no cloth solver.
 function outfit(){
  const {a,b}=state[2],phase=2*PI*a/100,flair=b/100;
  const wave=sin(phase),twist=wave*.13,baseYaw=viewYaw;
  const cx=w*.276,cy=h*.908,detailX=w*.72;
  const turn=(x,y,z)=>{
   const yaw=twist*smooth(y/42),c=cos(yaw),s=sin(yaw);
   z+=max(0,y)*.057;
   return [x*c+z*s,y,z*c-x*s]
  };
  // Angular trajectories in the sagittal plane. Foot pitch follows toe-off.
  const gait=side=>{
   const t=phase+(side<0?PI:0),s=sin(t),swing=max(0,cos(t));
   const thigh=rad*(4+28*s+11*swing);
   const knee=rad*(7+48*swing*swing+11*max(0,-s));
   const foot=rad*(9*max(0,s)-35*max(0,-s)-25*swing);
   const upper=rad*(-31*s-4),lower=upper+rad*(19+5*(1-s));
   return {thigh,shin:thigh-knee,foot,upper,lower,side}
  };
  const legs=[gait(-1),gait(1)];
  const length=({thigh,shin,foot})=>42*cos(thigh)+41*cos(shin)+7*cos(foot)+max(7*sin(foot),-16*sin(foot));
  const base=max(...legs.map(length));
  scale=min(h/229,w/285);offset=0;toX=cx;toY=cy-base*scale;
  function plinth(x,y,rx,ry,color){
   ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
   const grad=ctx.createRadialGradient(0,0,0,0,0,rx);
   grad.addColorStop(0,color+'38');grad.addColorStop(1,color+'00');
   circle([0,0],rx,grad);ctx.restore();
   for(const k of [.74,1]){
    ctx.beginPath();ctx.ellipse(x,y,rx*k,ry*k,0,0,PI*2);
    ctx.strokeStyle=color+(k===1?'5b':'33');ctx.lineWidth=.75;ctx.stroke()
   }
   ctx.beginPath();
   for(let i=0;i<32;i++){
    const p=PI*i/16,c=cos(p),s=sin(p);
    ctx.moveTo(x+rx*c,y+ry*s);ctx.lineTo(x+(rx+3)*c,y+(ry+1.3)*s)
   }
   ctx.strokeStyle=color+'66';ctx.lineWidth=.7;ctx.stroke()
  }
  plinth(cx,cy+1,scale*55,scale*7.6,sky);
  const liteTorso=torso.slice(-5);
  for(const shape of [liteTorso,head])ringed(shape.length,18,(j,t)=>{
   const [y,r,d,c]=shape[j],x=r*sin(t);
   const nose=shape===head&&cos(t)>0?(abs(x)<1?max(0,2.8-abs(y-71)):abs(x)<4?-max(0,1.25-abs(y-74)*.55):0):0;
   return turn(x,y,c+cos(t)*d+nose)
  });
  for(const side of [-1,1]){
   ringed(5,7,(j,t)=>{
    const f=[.3,1.2,1.55,1.36,.25][j];
    return turn(side*7.46+f*sin(t),69.9+j*1.27,2+f*cos(t))
   },()=>0,false)
  }
  const legRings=[[-5,3.7],[-1,8],[6,8.95],[12,8.6],[18,8.1],[25,7.3],[33,6.1],[40,5.2],[44,5.15],[51,5.9],[56,6.1],[60,5.8],[66,5],[72,4],[79,3.35],[83,3.5]];
  const armRings=[[-4,.8],[-3,3.9],[0,5.9],[4,6.25],[9,5.35],[16,5.13],[23,4.25],[29,3.6],[33,4],[38,4.2],[43,3.7],[49,3],[56,2.4],[60,3.25],[64,3.2],[65,2.9]];
  for(const {side,thigh,shin,foot,upper,lower} of legs){
   const limb=(origin,rings,l,A,B,arm)=>{
    const [x,y,z]=origin;
    const ca=cos(A),sa=sin(A),cb=cos(B),sb=sin(B),py=y-l*ca,pz=z+l*sa;
    const pose=(d,s,r)=>[x+s+side*d*(arm ? .22 : .036),py-(d-l)*cb+r*sb,pz+(d-l)*sb+r*cb];
    ringed(rings.length,10,(j,t)=>{
     const [d,r]=rings[j],s=-r*sin(t),f=r*cos(t)*(arm&&d>56?.64:1.06);
     const v=pose(d,s,f),k=smooth((d-l+6)/12);
     v[1]=blend(py-(d-l)*ca+f*sa,v[1],k);
     v[2]=blend(pz+(d-l)*sa+f*ca,v[2],k);
     return v
    });
    if(arm){
     const digits=[6.5,7.9,7.2,5.8];
     for(let i=0;i<4;i++)ringed(4,5,(j,t)=>{
       const r=j===3?.21:.78-j*.07;
       return pose(64.5+digits[i]*j/3,(i-1.5)*(1.39+.094*j)-r*sin(t),r*cos(t)+.088*j*j)
     },()=>0,false);
     ringed(4,5,(j,t)=>pose(59+1.96*j,side*(2.34+.78*j)-sin(t),cos(t)+.52*j),()=>0,false);
    }
    return pose(rings[rings.length-1][0],0,0)
   };
   const ankle=limb([side*8.2,-1,-1],legRings,42,thigh,shin,false);
   const shoe=[[-7,4,10,4.9],[-5.7,4.9,12,5],[-3,4.95,11.7,4.8],[0,4.2,8,2.1],[3,3.51,4.8,.3],[5,3,3,0]];
   ringed(shoe.length,12,(j,t)=>{
    const [v,r,d,c]=shoe[j],z=c+d*cos(t);
    return [ankle[0]+r*sin(t),ankle[1]+v*cos(foot)+z*sin(foot),ankle[2]+z*cos(foot)-v*sin(foot)]
   },()=>0,true,1);
   limb(turn(side*19.5,54,0),armRings,30,upper,lower,true);
  }
  // Height, widths in the coronal and sagittal planes, pleat amplitude.
  const tunic=[[-26,24,20,1],[-24.6,23.6,19.8,.98],[-22,23,19.5,.94],[-16,22,18.8,.87],[-10,21,17.8,.76],[-3,20,16,.62],[4,19,14.2,.45],[10,18.1,12.7,.32],[15,16.5,11.3,.18],[19,15.7,10.95,0],[21,15.7,11,0],[23,15.9,11.2,.03],[28,16.6,11.8,.08],[34,18.2,12.7,.1],[39,19.2,13.55,.09],[44,19.8,13.8,.06],[49,19.4,13.15,0],[53,19.5,11.8,0],[56,18,10.5,0],[58,15,9.6,0],[60.5,10,8.1,0],[62,8.3,7.5,0],[64,8.15,7.35,0]];
  const ripple=.08*cos(2*phase),pleat=1.38+1.16*flair;
  let lastBand=-1,f,legRoom,bend,curve,shift;
  function fabric(j,t){
   const [height,rx,rz,k]=tunic[j];
   if(j!==lastBand){
    lastBand=j;f=k*flair;legRoom=abs(wave)*k*k;
    bend=j>=10?sin(PI*(j-10)/11-.26):0;
    const yoke=smooth((j-10)/2)*(1-smooth((j-18)/2));
    curve=.205*yoke*((j-15)/3)**2;
    shift=k*ripple
   }
   if(bend)t+=.186*sin(2*t)*bend;
   // Draw side panels inward at the shoulder and underarm.
   if(curve)t-=curve*sin(4*t);
   const u=t-.26*f*wave+shift,s=sin(t);
   const fold=k*(pleat*cos(u*10)+.94*sin(5*u+phase));
   const y=height+k*k*(2.9*flair*sin(3*u+phase)+2.1*wave*s);
   const x=(rx+13*f+fold)*s+4.4*f*wave;
   const z=(rz+10*f+fold+7.8*legRoom)*cos(t)-4.5*k*k*flair+4.5*k*k*wave*s;
   return turn(x,y,z)
  }
  const dress=n=>ringed(tunic.length,n,fabric,j=>j>8&&j<11?.14:1,true,1,true);
  dress(32);
  flush();
  const hem=project(...fabric(2,.8));
  const shoulder=project(...fabric(16,1.28));
  scale=min(h/144,w/186);
  toX=detailX;toY=h*.512+17*scale;
  viewYaw=baseYaw*.92-.36+wave*.23;
  viewPitch=.19+.076*cos(phase);
  plinth(detailX,h*.889,scale*45,scale*5,heat);
  const rings=dress(48),collar=rings[22];
  line([...collar,collar[0]],'#ffd39d',1.3);ctx.fillStyle='#391a18';ctx.fill();
  ctx.save();ctx.setLineDash([3,5]);
  for(const [source,id]of [[hem,2],[shoulder,16]]){
   const left=rings[id].reduce((p,q)=>p[0]<q[0]?p:q);
   line([source,left],'#ffba8695',.88);circle(source,2.1,'#ffb879')
  }
  ctx.restore();flush();
  label(cx,h*.077,t('Clothed avatar','着装人体'),'center',sky,true);
  label(detailX,h*.077,t('Garment layer','服装层'),'center',heat,true);
  viewPitch=0;viewYaw=baseYaw
 }
 function paint(){
  if(!alive||w<5||h<5)return;
  moving=quality!=='still';fast=quality==='drag';
  const s=state[mode];
  if(oldQuality!==quality||oldMode!==mode){
   meshes.length=pool.length=tones.length=0
  }
  rebuild=oldA!==s.a||oldB!==s.b||oldMode!==mode||oldQuality!==quality;
  meshIndex=0;oldA=s.a;oldB=s.b;oldMode=mode;oldQuality=quality;
  const d=moving?min(g.devicePixelRatio||1,fast?1:1.35):clamp(g.devicePixelRatio||1,1.6,2.2);
  const cw=Math.round(w*d),ch=Math.round(h*d);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(cw/w,0,0,ch/h,0,0);ctx.clearRect(0,0,w,h);
  ctx.lineCap='round';grid();
  viewYaw=state[mode].yaw*rad;mode===2?outfit():mode?weights():figure();
 }
 const ro=new ResizeObserver(([entry])=>{
  if(!alive||!entry)return;
  const width=Math.round(entry.contentRect.width),height=Math.round(entry.contentRect.height);
  if(w===width&&h===height)return;
  w=width;h=height;
  if(w<5||h<5){
   if(!w&&!h){
    canvas.width=canvas.height=1;
    meshes.length=pool.length=tones.length=0;oldMode=-1
   }
   return
  }
  invalidate()
 });ro.observe(canvas);
 function lang(){
  const next=document.documentElement.lang.toLowerCase().startsWith('zh');
  if(!alive||controlMode===mode&&next===zh)return;
  zh=next;controlMode=mode;sync()
 }
 function set(i){mode=i===3?1:i===1?2:0;lang()}
 function showProgress(p){
  if(!alive||!Number.isFinite(p)||drag)return;
  p=clamp(p);
  const s=state[mode],u=smooth(p),theta=2*PI*u;
  const prevA=s.a,prevB=s.b,prevYaw=s.yaw;
  if(mode===0){
   s.a=32+36*smooth(p/.64)-15*smooth((p-.62)/.38);
   s.b=62+23*u+24*sin(theta*1.5);
   s.yaw=-31+49*u-24*sin(PI*u);
  }else if(mode===1){
   s.a=25+66*smooth(p/.5)+13*sin(theta);
   s.b=50-42*sin(theta);
   s.yaw=-33+55*u;
  }else{
   s.a=13+77*u;
   s.b=23+69*sin(PI*u*.83);
   s.yaw=31+25*u+8*sin(theta);
  }
  if(prevA!==s.a||prevB!==s.b||prevYaw!==s.yaw)sync(true)
 }
 lang();
 return {set,lang,showProgress,setQuality,setVisible,flushFrame,destroy(){alive=false;meshes.length=pool.length=tones.length=0;canvas.width=canvas.height=1;cancelAnimationFrame(request);ro.disconnect();root.remove()}}
};
})(window);
