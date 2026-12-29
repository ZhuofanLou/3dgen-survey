/* §5.3. Procedural expressions under a movable key light, drawn without WebGL. */
(function(g){
'use strict';
const {PI,cos,sin,abs,min,max,round}=Math,rad=PI/180,sky='#78d9ef',heat='#ff8a50';
const clamp=(t,l=0,r=1)=>max(l,min(t,r)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const blend=(x,y,t)=>x+(y-x)*t;
const styles=`.facelab{container-type:inline-size;position:relative;isolation:isolate;display:flex;flex-direction:column;width:100%;height:100%;color:#ebf3fc;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
.facelab canvas{position:relative;display:block;flex:1;min-height:0;width:100%;height:1px;touch-action:pan-y;cursor:ew-resize;mask-image:linear-gradient(#000 91%,#0008 99%,#0000)}
.facelab canvas:active{cursor:grabbing}
.facelab .avbar{display:grid;grid-template-columns:1fr 1fr auto;gap:clamp(12px,4cqw,28px);margin:0 4%;padding:13px 0 12px;border-top:1px solid #c3e1ff26;align-items:center}
.facelab .avbar label{display:grid;grid-template-columns:1fr auto;align-items:center;min-width:0;gap:4px;cursor:pointer;color:#cbd8e7;font-size:clamp(11px,2.22cqw,14px)}
.facelab .avbar output{font:600 12px var(--mono,monospace);color:var(--tone)}
.facelab input{appearance:none;display:block;width:100%;min-width:0;height:20px;grid-column:1/-1;margin:0;padding:0;cursor:ew-resize;accent-color:var(--tone);background:linear-gradient(to right,var(--tone) var(--value),#ffffff32 var(--value)) center/100% 3px no-repeat}
.facelab input::-webkit-slider-thumb{appearance:none;background:var(--tone);width:12px;height:12px;border:1px solid #fff6;border-radius:50%;box-shadow:0 0 0 4px #ffffff0b}
.facelab .avbar button{display:grid;place-items:center;color:#e7edf6;border:1px solid #d7e5ff38;border-radius:50%;width:34px;height:34px;cursor:pointer;padding:0;background:#10203080}
.facelab .avbar button:hover{color:#ffac72;border-color:#ffac72}
.facelab :focus-visible{outline:2px solid #8bdaf2;outline-offset:2px}
.facelab .avtag{pointer-events:none;position:absolute;left:4%;top:5.2%;font:500 clamp(10px,1.85cqw,12px) var(--mono,monospace);letter-spacing:.08em;color:#b7cbe0}
.facelab .avtag::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:8px;background:#7bddf9;box-shadow:0 0 10px #76d3ff66;vertical-align:1px}
@container(max-width:430px){.facelab .avbar{gap:12px;padding:9px 0}.facelab .avbar output{font-size:11px}.facelab .avbar label{gap:3px}.facelab .avbar button{width:30px;height:30px}.facelab .avtag{top:4%;font-size:9px;letter-spacing:.04em}}
@container(max-width:325px){.facelab .avtag{letter-spacing:0;font-size:8px}.facelab .avtag::before{margin-right:5px}}
`;
g.createFaceLab=function(host){
 const root=document.createElement('div');root.className='facelab';
 root.innerHTML='<style>'+styles+'</style><canvas role="img"></canvas><div class="avtag"></div><div class="avbar"><label style="--tone:#ff8a50"><span></span><output></output><input type="range" step="1"></label><label style="--tone:#78d9ef"><span></span><output></output><input type="range" step="1"></label><button type="button"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10a8.1 8.1 0 1 1 1.2 7M4 4v6h6"/></svg></button></div>';
 host.append(root);
 const $=sel=>root.querySelector(sel),canvas=$('canvas'),ctx=canvas.getContext('2d');
 const controls=Array.from(root.querySelectorAll('label')).map(label=>({label:label.querySelector('span'),bar:label.querySelector('input'),out:label.querySelector('output')}));

 const reset=()=>({smile:52,light:-42,yaw:-17});
 let state=reset(),w=0,h=0,scale=0,cx,cy,cosY,sinY,request=0,alive=true,drag=null,zh=false,expr=.52;
 const t=(a,b)=>zh?b:a;
 let quality='still',step=1;
 function setQuality(mode){
  const next=mode==='auto'||mode==='drag'?mode:'still';
  if(!alive||quality===next)return;
  quality=next;step=next==='still'?1:next==='auto'?2:3;
  invalidate()
 }
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(!alive)return;
  pending=true;
  if(enabled&&!request&&!(w<5||h<=9))request=requestAnimationFrame(frame)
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
  if(on)prepare(false);
  enabled=on;
  if(!enabled){cancelAnimationFrame(request);request=0}
  else if(pending)invalidate()
 }
 function sync(){
  controls.forEach(({bar,out},i)=>{
   const v=i?state.light:state.smile,txt=v+(i?'°':'%');
   if(out.textContent===txt)return;
   bar.value=v;bar.style.setProperty('--value',(v-bar.min)/(bar.max-bar.min)*100+'%');
   out.textContent=txt;bar.setAttribute('aria-valuetext',txt)
  });
  invalidate()
 }
 function lang(){
  zh=document.documentElement.lang.toLowerCase().startsWith('zh');
  $('.avtag').textContent=t('FACE SYNTHESIS','人脸合成');
  const desc=t('Drag to rotate the head. Move the mouth corners and cheeks together, or change the key light.','水平拖动旋转头部。调节微笑强度，观察嘴角和面颊的联动，或改变主光方向。');
  canvas.setAttribute('aria-label',desc);canvas.title=desc;
  $('button').title=t('Reset expression, light and view','恢复表情、光照和视角');
  $('button').setAttribute('aria-label',$('button').title);
  controls.forEach(({label,bar},i)=>{
   label.textContent=i?t('Key light','主光方位'):t('Smile','微笑强度');
   bar.min=i?-90:0;bar.max=i?90:100;bar.setAttribute('aria-label',label.textContent)
  });
  sync()
 }
 controls.forEach(({bar},i)=>bar.oninput=()=>{state[i?'light':'smile']=Number(bar.value);sync()});
 $('button').onclick=()=>{state=reset();sync()};
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;canvas.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,state.yaw]};
 canvas.onpointermove=e=>{if(drag&&drag[0]===e.pointerId){const yaw=clamp(drag[2]+(e.clientX-drag[1])*145/w,-57,57);if(yaw!==state.yaw){state.yaw=yaw;invalidate()}}};
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>drag=null;
 function showProgress(p){
  if(!alive||drag||!Number.isFinite(p))return;
  p=smooth(p);
  const smile=round(100*p),yaw=blend(-25,23,p),light=round(blend(-64,64,p));
  if(smile===state.smile&&light===state.light&&abs(yaw-state.yaw)<.025)return;
  state.smile=smile;state.yaw=yaw;state.light=light;sync()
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
 function label(x,y,text,align='left',color='#d8eef9',bold=false){
  ctx.font=(bold?'600 ':'500 ')+clamp(w*.021,10,13.5)+'px Inter,"Microsoft YaHei",sans-serif';
  ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.shadowBlur=4;ctx.shadowColor='#07131a';ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.shadowBlur=0;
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

 // Horizontal sections [height, half-width, back, front] in model space.
 const skull=[[0,.1,-7,-6],[2,16,-28,14],[7,32,-51,32],[17,48,-67,49],[33,62,-81,65],
  [52,71,-91,74],[73,75,-98,79],[91,75,-99,81],[106,73,-98,78],[117,73,-96,78],
  [128,74,-91,80],[140,72,-84,80],[155,68,-72,79],[170,64,-54,80],[184,59,-32,80],
  [194,54,-9,78],[205,43,19,78],[213,30,42,77],[219,15,57,73],[221,.3,65,65.5]];
 const torso=[[148,44,-56,31],[187,46,-57,33],[217,43,-58,37],[234,48,-61,40],
  [249,70,-64,44],[266,124,-71,55],[284,171,-77,68],[304,195,-80,80],[342,208,-81,88]];
 function section(profile,y){
  let i=1;while(i<profile.length-1&&profile[i][0]<y)i++;
  const a=profile[i-1],b=profile[i],p=profile[max(0,i-2)],q=profile[min(profile.length-1,i+1)];
  const delta=b[0]-a[0],u=clamp((y-a[0])/delta),v=1-u;
  const at=k=>blend(a[k],b[k],smooth(u))+delta*u*v*(v*(b[k]-p[k])/(b[0]-p[0])-u*(q[k]-a[k])/(q[0]-a[0]));
  return [at(1),at(2),at(3)]
 }
 const sq=x=>x*x, bell=x=>Math.exp(-x*x);
 const eyeY=x=>114-(x-31)*.095-1.2*expr;
 const browY=x=>94-3*expr+5.4*sq((x-32)/20);
 const mouthW=()=>24+7*expr;
 const lipY=x=>177.5+1.1*expr-(.35+9.5*expr)*sq(x/mouthW())+.4*bell(x/5);
 const gap=x=>max(0,1-sq(x/mouthW()))*(.16+3.3*expr*expr);
 function sculpt(x,y){
  if(y<62||y>219)return 0;
  x=abs(x);
  const bump=(a,b,c,d)=>Math.exp(-sq((x-a)/c)-sq((y-b)/d));
  const u=(x-31)/15.5,dy=y-eyeY(x),eyelid=(1-sq(clamp(u,-1,1)));
  const f=bump(31,113,22,15);
  let z=4.2*bump(29,browY(x),25,8)-12.5*f+8*bump(31,113,14.5,9.2)
   +1.6*bump(32,eyeY(x)-6.4*eyelid,16,2)+1.15*bump(32,eyeY(x)+5*eyelid,15,2.2)
   -1.5*bump(31,eyeY(x)-6.6*eyelid-3,16,1.8)-3.8*bump(56,107,14,22)
   +(5.5+3.4*expr)*bump(41,137-7*expr,21,15)-3*bump(53,163,15,18);
  // Bridge, nasal tip, alar wings, nostrils and philtrum.
  z+=11.5*bump(0,126,9.3,25)+15.2*bump(0,145,10,9.7)+7.2*bump(12,149,5.7,5.8)
     -4.5*bump(9,153,3.6,2.4)-2.3*bump(0,157,13,3.2)+1.6*bump(4,163,2.6,6);
  const v=y-lipY(x),roll=gap(x),l=bell((x/mouthW())**2);
  z+=5.2*bump(3,171,29,21)+l*(4*bell((v+roll+3-.9*bell(x/4))/3.8)
       +5.2*bell((v-roll-3.9)/4.6)-1.8*bell(v/(1.9+roll)))
      -3.6*bump(mouthW(),lipY(mouthW()),5,5)
      -expr*2*bump(17+(y-150)*.69,164,3.6,12)-3*bump(0,193,17,5.3)+6*bump(0,205,22,10);
  return z*smooth((y-62)/16)*smooth((219-y)/8)
 }
 function front(rx,back,z,x,y){
  const t=clamp(abs(x)/rx);
  return z-(z-back)*.5*(1-Math.sqrt(1-sq(t)))*(1-.34*(1-t*t))+sculpt(x,y)*(1-smooth((t-.82)/.18))
 }
 // Reuse screen-space points. While moving, sample the already deformed
 // face grid instead of repeating the analytic sculpt for each eyelid vertex.
 const points=[];
 let used=0;
 function onFace(x,y){
  let z;
  if(step===1)z=front(...section(skull,y),x,y);
  else{
   const {d,pitch,nx,ny}=meshes[0];
   const v=clamp(y/221)*ny,j=min(ny-step,Math.floor(v/step)*step),fy=(v-j)/step;
   const row=j*(nx+1)*pitch,dy=step*(nx+1)*pitch;
   const r=-blend(d[row+8],d[row+dy+8],fy);
   const u=(.5+Math.asin(clamp(x/r,-1,1))/PI)*nx;
   const i=min(nx-step,Math.floor(u/step)*step),fx=(u-i)/step;
   const a=row+i*pitch+10,dx=step*pitch;
   z=blend(blend(d[a],d[a+dx],fx),blend(d[a+dy],d[a+dy+dx],fx),fy)
  }
  const p=points[used]||(points[used]=[0,0,0]);used++;
  p[0]=cx+(x*cosY+z*sinY)*scale;p[1]=cy+y*scale;p[2]=z*cosY-x*sinY;
  return p
 }

 // Orthographic software renderer. Interpolate vertex lighting and grid coordinates
 // across each triangle. A shared depth buffer resolves the ears, nose, chin and neck.
 const layer=document.createElement('canvas'),lc=layer.getContext('2d');
 let buffer,depth,pixels,W,H,dpr,Lx,Lz,originX,originY,rowStride,halfNorm;
 function triangle(d,a,b,c,wire){
  const ox=d[a],oy=d[a+1],bx=d[b]-ox,by=d[b+1]-oy,dx=d[c]-ox,dy=d[c+1]-oy;
  const area=bx*dy-dx*by;
  if(abs(area)<.0001)return;
  const x0=max(0,Math.ceil(min(ox,d[b],d[c]))),x1=min(W-1,Math.floor(max(ox,d[b],d[c])));
  const y0=max(0,Math.ceil(min(oy,d[b+1],d[c+1]))),y1=min(H-1,Math.floor(max(oy,d[b+1],d[c+1])));
  if(x1<x0||y1<y0)return;
  const du=dy/area,dv=-by/area;
  for(let y=y0;y<=y1;y++){
   let u=(x0-ox)*du-(y-oy)*dx/area,v=(x0-ox)*dv+(y-oy)*bx/area;
   for(let x=x0,k=y*rowStride+x;x<=x1;x++,k++,u+=du,v+=dv){
    const r=1-u-v;if(u<-.00001||v<-.00001||r<-.00001)continue;
    const z=d[a+2]*r+d[b+2]*u+d[c+2]*v;
    if(depth[k]>z)continue;
    depth[k]=z;
    const f=d[a+3]*r+d[b+3]*u+d[c+3]*v,shine=d[a+4]*r+d[b+4]*u+d[c+4]*v;
    let grid=0;
    if(wire){
     const s=d[a+5]*r+d[b+5]*u+d[c+5]*v,t=d[a+6]*r+d[b+6]*u+d[c+6]*v;
     const e=min(abs(s-Math.round(s)),abs(t-Math.round(t)));
     grid=max(0,1-11*e)*wire;
    }
    const j=k*4;
    pixels[j]=8+f*62+shine*128+92*grid;
    pixels[j+1]=18+f*172+shine*90+98*grid;
    pixels[j+2]=31+f*220+shine*60+100*grid;
    pixels[j+3]=255;
   }
  }
 }

 // Each level samples the same indexed grid. Build only the vertices needed by
 // the active level and retain them for subsequent rotations or light changes.
 const meshes=[];
 function patch(nx,ny,position,wire,flip=1,morph=false){
  const pitch=morph?18:12,d=new Float32Array((nx+1)*(ny+1)*pitch);
  function init(a,i,j){
   const saved=expr,u=i/nx,v=j/ny;
   expr=0;
   const p=position(u,v);
   d[a+5]=i/6+(p[4]||0);d[a+6]=j/6+(p[5]||0);d[a+7]=p[3]||1;
   d[a+8]=p[0];d[a+9]=p[1];d[a+10]=p[2];
   if(morph){
    d[a+12]=p[2];d[a+13]=p[5];
    expr=.5;const q=position(u,v);
    d[a+14]=q[2];d[a+15]=q[5];
    expr=1;const r=position(u,v);
    d[a+16]=r[2];d[a+17]=r[5];
    // The sculpt and all three expression targets are bilaterally symmetric.
    // The opposite half only changes the signs of x and the wire displacement.
    if(i<nx/2){
     const b=a+(nx-2*i)*pitch;
     d[b+5]=(nx-i)/6-(p[4]||0);d[b+6]=d[a+6];d[b+7]=d[a+7];
     d[b+8]=-d[a+8];d[b+9]=d[a+9];d[b+10]=d[a+10];
     for(let k=12;k<18;k++)d[b+k]=d[a+k]
    }
   }
   expr=saved
  }
  meshes.push({d,pitch,init,nx,ny,wire,flip,morph})
 }
 function drawPatch({d,pitch,init,nx,ny,wire,flip,morph}){
  const k=expr<.5?12:14,weight=expr*2-(k===12?0:1);
  const dx=step*pitch,stride=(nx+1)*pitch,dy=stride*step;
  const sx=scale*dpr,tx=(cx-originX)*dpr,ty=(cy-originY)*dpr;
  for(let j=0;j<=ny;j+=step)for(let i=0,a=j*stride;i<=nx;i+=step,a+=dx){
   if(!d[a+7])init(a,i,j);
   const x=d[a+8],z=morph?blend(d[a+k],d[a+k+2],weight):d[a+10];
   d[a]=tx+(x*cosY+z*sinY)*sx;
   d[a+1]=ty+d[a+9]*sx;
   d[a+2]=z*cosY-x*sinY;
   if(morph){d[a+10]=z;d[a+6]=j/6+blend(d[a+k+1],d[a+k+3],weight)}
  }
  for(let j=0;j<=ny;j+=step)for(let i=0,a=j*stride;i<=nx;i+=step,a+=dx){
   const l=i?a-dx:a,r=i<nx?a+dx:a,t=j?a-dy:a,b=j<ny?a+dy:a;
   const x=d[r]-d[l],y=d[r+1]-d[l+1],z=(d[r+2]-d[l+2])*sx;
   const u=d[b]-d[t],v=d[b+1]-d[t+1],q=(d[b+2]-d[t+2])*sx;
   const X=y*q-z*v,Y=z*u-x*q,Z=x*v-y*u;
   const norm=flip/(Math.sqrt(X*X+Y*Y+Z*Z)||1);
   const nx0=X*norm,ny0=Y*norm,nz0=Z*norm;
   d[a+11]=nz0;
   const light=clamp(nx0*Lx-.53*ny0+nz0*Lz),rim=sq(1-clamp(nz0));
   const s=clamp((light+nz0)*halfNorm),s2=s*s,s4=s2*s2,s8=s4*s4,spec=s8*s8*s8*s2;
   d[a+3]=d[a+7]*(.13+.62*light+.14*clamp(-nx0*Lx-ny0*.4)+.48*rim);
   d[a+4]=d[a+7]*(.78*spec+.41*rim);
   if(i&&j){
    const c=t-dx;
    if(max(nz0,d[t+11],d[l+11],d[c+11])>0){
     triangle(d,c,t,a,wire);triangle(d,c,a,l,wire)
    }
   }
  }
 }
 function makeMeshes(){
  const profile=Array.from({length:145},(_,i)=>section(skull,221*i/144));
  patch(144,144,(u,v)=>{
   const [r,back,z]=profile[Math.round(v*144)],x=r*sin((u-.5)*PI),y=221*v;
   // Bend wire contours around orbital ridges and cheeks, following the smile.
   const a=abs(x),e=bell((a-31)/21),v1=(y-113)/14;
   const v2=(y-lipY(x))/14,m=bell(sq(a/32)),temple=bell((a-44)/17);
   const dv=.58*e*bell(v1)*v1+.66*m*bell(v2)*v2
       +(.38+.32*expr)*temple*bell((y-131)/23)
       +(.1+expr*.51)*bell((a-mouthW())/13)*bell(v2)-.62*bell((y-148)/19)*bell(x/13)
       +.73*sq(cos(u*PI))*sin(v*2*PI);
   const du=Math.sign(x)*(.42*e*bell(v1)*(a-31)/17-.46*temple*bell((y-156)/28));
   return [x,y,front(r,back,z,x,y),1,du,dv]
  },.71,1,true);
  patch(48,144,(u,v)=>{
   const [r,back,z]=profile[Math.round(v*144)],x=r*cos(u*PI);
   return [x,221*v,(back+z)/2-(z-back)*.5*sin(u*PI),1,0,.73*sin(v*2*PI)]
  },.56);
  const body=Array.from({length:61},(_,i)=>section(torso,148+194*(i/60)));
  patch(120,60,(u,v)=>{
   const y=148+194*v,[r,back,front]=body[round(v*60)],a=(u-.5)*2*PI,x=r*sin(a);
   const z=(back+front)/2+(front-back)*.5*cos(a)+3*bell((abs(x)-(250-y)*.5-9)/5);
   return [x,y,z,.45+.53*smooth((y-203)/68)]
  },.65);
  for(const sign of [-1,1]){
   patch(30,36,(u,v)=>{
    const a=u*2*PI,b=(v-.5)*PI;
    const x=sign*(73-5*sin(b)+10*cos(a)*cos(b)),y=131+24*sin(b);
    const z=5+5*sin(b)+sin(a)*cos(b)*14-8*bell((abs(x)-75)/4)*bell((y-128)/13)+3.7*bell((abs(x)-79)/2)*bell((y-126)/13);
    return [x,y,z]
   },.45,-sign)
  }
 }

 // The preceding chapter can prepare the rotating mesh while idle. Do not
 // allocate a canvas backing store, shade pixels or touch layout in this pass.
 const idle=typeof g.requestIdleCallback==='function'&&typeof g.cancelIdleCallback==='function';
 let warmJob=null,warmMesh=0,warmRow=0,warmed=false;
 function prepare(on=true){
  if(!on||!alive||enabled||document.hidden||warmed){
   if(warmJob!==null){
    if(idle)g.cancelIdleCallback(warmJob);else clearTimeout(warmJob);
    warmJob=null
   }
   return
  }
  if(warmJob===null)warmJob=idle?g.requestIdleCallback(warmSlice):setTimeout(warmSlice,36)
 }
 function warmSlice(deadline){
  warmJob=null;
  if(!alive||enabled||document.hidden||warmed)return;
  const end=performance.now()+(deadline?2:1);
  if(!meshes.length)makeMeshes();
  while(warmMesh<meshes.length&&performance.now()<end&&(!deadline||deadline.timeRemaining()>1)){
   const {d,nx,ny,pitch,init}=meshes[warmMesh];
   for(let i=0,a=warmRow*(nx+1)*pitch;i<=nx;i+=2,a+=pitch*2){
    if(!d[a+7])init(a,i,warmRow)
   }
   warmRow+=2;
   if(warmRow>ny){warmMesh++;warmRow=0}
  }
  warmed=warmMesh===meshes.length;
  if(!warmed)prepare()
 }
 function visible(p){
  const k=round((p[1]-originY)*dpr)*rowStride+round((p[0]-originX)*dpr);
  return p[2]>=depth[k]-3.6
 }
 function curve(n,fn,color,width,fill){
  if(!visible(fn(.5)))return;
  if(step!==1)n/=2;
  ctx.beginPath();
  for(let i=0;i<=n;i++){
   const p=fn(i/n);ctx.lineTo(p[0],p[1])
  }
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  if(fill){ctx.fillStyle=fill;ctx.fill()}
 }
 function oval(x,y,rx,ry,color,stroke,width=1){
  const p=onFace(x,y);if(!visible(p))return;
  ctx.beginPath();
  for(let i=0;i<=32;i+=step===1?1:2){
   const a=i*PI/16,q=onFace(x+rx*cos(a),y+ry*sin(a));ctx.lineTo(q[0],q[1])
  }
  ctx.closePath();
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
 }
 function features(){
  // All curves and landmarks follow the same rotating and deforming surface.
  const s=clamp(scale,.65,1.48);
  for(const side of [-1,1]){
   const point=(x,y)=>onFace(side*x,y);
   const eye=(u,k)=>{
    const x=31+15.5*u;
    return point(x,eyeY(x)+k*(1-u*u))
   };
   const upper=-5.8+1.4*expr,lower=4.45-1.3*expr;
   if(visible(eye(0,0))&&state.yaw*side<48){
    ctx.save();
    ctx.beginPath();
    for(let i=0;i<=48;i+=step===1?1:2){
     const p=i<=24?eye((i-12)/12,upper):eye(3-i/12,lower);
     ctx.lineTo(p[0],p[1])
    }
    ctx.closePath();
    const top=eye(0,upper),base=eye(0,lower);
    const glass=ctx.createLinearGradient(top[0],top[1],base[0],base[1]);
    glass.addColorStop(0,'#244458');glass.addColorStop(.6,'#bde9fb');glass.addColorStop(1,'#6397af');
    ctx.fillStyle=glass;ctx.fill();ctx.clip();
    const ix=31*side-1.2*sinY,iy=eyeY(abs(ix))-.4;
    oval(ix,iy,6.6,6.6,'#326685','#0d2b46',1*s);
    oval(ix,iy,3.9,4.3,'#041722','#61a6bb',.55*s);
    circle(onFace(ix+2*Lx,iy-2.2),1.34*s,'#f6ffff');
    ctx.restore();
    curve(32,t=>eye(t*2-1,upper),'#051622',1.68*s);
    curve(32,t=>eye(t*2-1,lower),'#183748',.9*s);
    curve(32,t=>eye(t*2-1,lower+2.2),'#acebff96',1.03*s);
    curve(32,t=>{const x=18+28*t;return point(x,eyeY(x)-4+upper*(1-sq((x-31)/16)))},'#102536b3',.96*s);
   }
   curve(40,t=>{
    const u=t>.5?2-2*t:2*t,x=14+39*u;
    return point(x,browY(x)+(t>.5?1:-1)*1.95*(1-u*u))
   },'#84dcff51',.9*s,'#102f4ac9');
   oval(side*9,152.5,3.8,1.85,'#041320cc');
   curve(16,t=>point(15+2.3*sin(t*PI),145+t*9),'#13324ea1',.87*s);
  }
  const lip=(u,k)=>{
   const x=u*mouthW(),top=onFace(x,lipY(x)-gap(x)),bottom=onFace(x,lipY(x)+gap(x));
   for(let i=0;i<3;i++)top[i]=blend(top[i],bottom[i],(k+1)*.5);
   return top
  };
  curve(64,t=>t<.5?lip(t*4-1,-1):lip(3-t*4,1),'#071a2c',.9*s,'#06121e');
  if(expr>.5){
   const f=smooth((expr-.5)/.5);
   const tooth=ctx.createLinearGradient(...lip(-.85,0).slice(0,2),...lip(.85,0).slice(0,2));
   tooth.addColorStop(0,'#294454');tooth.addColorStop(.5,'#b5d8e2');tooth.addColorStop(1,'#294454');
   curve(48,t=>t<.5?lip((4*t-1)*.81,-.9):lip((3-t*4)*.81,-.9+f*1.18),tooth,.18*s,tooth)
  }
  curve(36,t=>{const x=mouthW()*(2*t-1);return onFace(x,lipY(x)-gap(x)-(5.6+1.5*bell((abs(x)-6)/3))*(1-sq(2*t-1)))},'#183751aa',.96*s);
  curve(28,t=>{const x=mouthW()*(2*t-1)*.81;return onFace(x,lipY(x)+gap(x)+4.4*(1-sq(2*t-1)))},'#bdefff8c',1.15*s);
 }
 function pin(p,main=false){
  if(!visible(p))return;
  const r=clamp(scale,.71,1.26)*(main?3:1.8);
  circle(p,r,'#ff8b4b','#391f1c',.7);circle(p,r*.43,'#fff4dc');
  if(main)circle(p,r*1.83,null,'#ffb47abf',.75)
 }
 function markers(){
  for(const side of [-1,1]){
   const point=(x,y)=>onFace(x*side,y);
   const brow=point(36,browY(36)),cheek=point(43,138-8*expr);
   const mouth=point(mouthW(),lipY(mouthW()));
   const align=side<0?'right':'left';
   const target=f=>[w*(.5+.28*side),h*f];
   if(side===-1&&visible(brow))guide(brow,target(.315),t('Brow','眉弓'),heat,align);
   if(side===1){
    const p=visible(cheek)?cheek:onFace(25,141-6*expr);
    if(visible(p)){guide(p,target(.48),t('Cheek','面颊'),heat,align);if(p!==cheek)pin(p,true)}
   }
   if(side===-1&&visible(mouth))guide(mouth,target(.77),t('Lip corner','嘴角'),heat,align);
   pin(brow,side===-1);pin(cheek,side===1);pin(mouth,side===-1);
   for(const x of [16,46])pin(point(x,eyeY(x)));
   pin(point(14,150));
   pin(point(10,lipY(10)-gap(10)-4.4))
  }
  pin(onFace(0,145));pin(onFace(0,lipY(0)+gap(0)+5));pin(onFace(0,210))
 }
 function lightPath(){
  const arc=a=>[cx+scale*135*sin(a),cy+scale*(54-60*cos(a))];
  const p=arc(state.light*rad),r=clamp(scale,.72,1.2);
  const glow=ctx.createRadialGradient(...p,0,...p,scale*93);
  glow.addColorStop(0,'#86e7ff54');glow.addColorStop(.34,'#68cdff21');glow.addColorStop(1,'#58baee00');
  ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  const pts=Array.from({length:75},(_,i)=>arc(PI*(i/74-.5)));
  ctx.setLineDash([3,4]);line(pts,'#9bdcf94e',.9);ctx.setLineDash([]);
  for(const a of [-90,-60,-30,0,30,60,90])circle(arc(a*rad),1.45*r,'#8eccdfaf');
  line([p,[cx,cy+113*scale]],'#a4e0ff79',.88);
  ctx.save();ctx.shadowColor=sky;ctx.shadowBlur=8;
  circle(p,3.5*r,'#f0fcff',sky,1);circle(p,6.7*r,null,sky+'aa',.8);ctx.restore()
 }
 function paint(){
  if(w<5||h<=9)return;
  // The vector overlay stays sharp. Only rasterize the rectangle containing
  // the bust, with a bounded moving resolution and full detail once settled.
  const ratio=min(clamp(g.devicePixelRatio||1,w<450?2:1.65,2.2),1440/w,900/h);
  const cw=round(w*ratio),ch=round(h*ratio);
  if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);ctx.lineCap='round';grid();
  scale=min((h-9)/282,w/482);cx=w*.5;cy=h-273*scale;
  cosY=cos(state.yaw*rad);sinY=sin(state.yaw*rad);expr=state.smile/100;
  Lx=.848*sin(state.light*rad);Lz=.848*cos(state.light*rad);
  halfNorm=1/Math.sqrt(2+2*Lz);
  lightPath();
  dpr=step===1?ratio:min(ratio,(step===2?1.39:1.04)/scale);
  originX=Math.floor((cx-159*scale)*dpr)/dpr;
  originY=Math.floor((cy-2)*dpr)/dpr;
  W=Math.ceil((w-2*originX)*dpr);H=Math.ceil((h-originY)*dpr);
  // Grow storage in blocks. Switching quality reuses the existing allocation.
  if(!buffer||W>buffer.width||H>buffer.height){
   rowStride=max(buffer?.width||0,Math.ceil(W/32)*32);
   layer.width=rowStride;layer.height=max(buffer?.height||0,Math.ceil(H/32)*32);
   buffer=lc.createImageData(rowStride,layer.height);pixels=buffer.data;
   depth=new Float32Array(rowStride*layer.height)
  }
  pixels.fill(0,0,rowStride*H*4);depth.fill(-1e4,0,rowStride*H);
  if(!meshes.length)makeMeshes();
  for(const mesh of meshes)drawPatch(mesh);
  if(step<=2)warmed=true;
  lc.putImageData(buffer,0,0,0,0,W,H);
  ctx.drawImage(layer,0,0,W,H,originX,originY,W/dpr,H/dpr);
  used=0;features();markers()
 }
 const ro=new ResizeObserver(([entry])=>{
  if(!alive||!entry)return;
  const width=round(entry.contentRect.width),height=round(entry.contentRect.height);
  if(width===w&&height===h)return;
  w=width;h=height;
  if(!w&&!h){
   // A hidden tab keeps its sculpt, but releases the large pixel surfaces.
   canvas.width=canvas.height=layer.width=layer.height=1;
   buffer=depth=pixels=null
  }
  invalidate()
 });ro.observe(canvas);
 lang();
 return {lang,showProgress,setQuality,setVisible,flushFrame,prepare,destroy(){
  prepare(false);alive=false;cancelAnimationFrame(request);ro.disconnect();root.remove();
  points.length=meshes.length=0;pixels=buffer=depth=null;
  canvas.width=layer.width=canvas.height=layer.height=0
 }}
};
})(window);

