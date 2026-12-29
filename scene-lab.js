/* Scene inspection • Axonometric projection of an editable room and a procedural terrain patch.
   The chair and drawer use explicit footprints; the clearance checks are illustrative. */
(function(g){
'use strict';
g.createSceneLab=function(host){
 const $=sel=>host.querySelector(sel), langText=(en,cn)=>document.documentElement.lang==='zh'?cn:en;
 host.innerHTML=`<div class="sspace">
 <style>
 .sspace{position:relative;isolation:isolate;width:100%;height:100%;container-type:inline-size;overflow:hidden;background:radial-gradient(ellipse at 49% 43%,#172d43,transparent 67%),#07111c;color:#edf5ff;font:500 13px/1.25 Inter,"Microsoft YaHei",sans-serif}
 .sspace canvas{display:block;width:100%;height:calc(100% - 54px);touch-action:pan-y;cursor:grab;outline-offset:-4px}
 .sspace canvas:active{cursor:grabbing}
 .sspace .ss-panel{position:absolute;inset:auto 13px 11px;min-height:40px;display:flex;justify-content:center;align-items:center;gap:11px;border-top:1px solid #aac8e020;padding-top:10px}
 .sspace .ss-panel button{color:#d0dfeb;white-space:nowrap;font-size:12px;background:#162638a6;padding:7px 13px;border-radius:7px;line-height:1.15;border:1px solid #cedef434;min-height:32px;transition:.23s}
 .sspace .ss-panel [data-name=move]{min-width:8.45em}
 :lang(zh) .sspace .ss-panel [data-name=move]{min-width:6em}
 .sspace .ss-panel output{min-width:5ch;text-align:end}
 .sspace .ss-panel button:hover,.sspace .ss-panel button[aria-pressed=true]{border-color:#ff99549c;color:#ffc09b;background:#ff8a5012}
 .sspace .ss-panel label{display:flex;align-items:center;gap:10px;color:#e5edf5;font-size:12px;white-space:nowrap;flex:1;max-width:395px}
 .sspace .ss-panel input{height:25px;appearance:none;accent-color:#ff8a50;background:linear-gradient(90deg,#ff9c69 var(--p),#405469 var(--p)) center/100% 3px no-repeat;cursor:ew-resize;margin:0;min-width:38px;flex:1}
 .sspace .ss-panel input::-webkit-slider-thumb{appearance:none;width:13px;height:13px;border-radius:50%;background:#ff995f;box-shadow:0 0 0 4px #ff8a5018}
 .sspace .ss-panel output,.sspace .ss-note{font:12px var(--mono,Consolas,"Microsoft YaHei",monospace);color:#8ad9ef;white-space:nowrap}
 .sspace .ss-note{position:absolute;top:12px;left:14px;font-size:11px;line-height:1.3;display:flex;align-items:center;gap:7px;color:#8fe6f6;background:#071321bc;border-radius:4px;padding:5px 8px;pointer-events:none}
 .sspace .ss-note:before{content:'';border-radius:50%;background:currentColor;width:5px;height:5px}
 .sspace[data-risk="yes"] .ss-note{color:#ffaa79}
 .sspace .ss-recenter{position:absolute;top:10px;right:11px;width:30px;height:30px;border:1px solid #bdd5ea38;background:#081522b0;border-radius:50%;display:grid;place-items:center;color:#c3dae9}
 .sspace .ss-recenter:hover{color:#ff995f}
 @container (max-width:470px){.sspace .ss-panel{inset:auto 9px 9px;gap:6px}.sspace .ss-panel button{font-size:11px;padding:6px 8px;min-height:30px}.sspace .ss-panel label,.sspace .ss-panel output{gap:7px;font-size:11px}.sspace .ss-note{left:8px;top:7px;font-size:10px}.sspace .ss-recenter{top:6px;right:8px;width:27px;height:27px}}
 @container (max-width:320px){.sspace .ss-panel label span{display:none}.sspace .ss-panel button{padding-inline:6px}}
 </style>
 <canvas tabindex="0" role="img"></canvas><div class="ss-note" aria-live="polite"></div>
 <button class="ss-recenter" type="button"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg></button>
 <div class="ss-panel"></div></div>`;
 const ui=$('.sspace'),C=$('.sspace canvas'),ctx=C.getContext('2d'),note=$('.ss-note'),bar=$('.ss-panel');
 const {sin,cos,abs,round,min,max,pow,sqrt,hypot,floor,PI}=Math,clamp=(n,a=0,b=1)=>max(a,min(b,n)),mix=(a,b,t)=>a+(b-a)*t;
 const turn=PI*2,screen=matchMedia('(prefers-reduced-motion: reduce)');
 const cold='#83e5f9',hot='#ff9253',alloy='#d2deea',carbon='#1e2d40';
 let phase=0,slide=.13,swap=false,pull=.8,parts=false,day=.18,mesh=false,view=[.34,.57,.48,.62],chair=.13,offset=0,req=0,dead=false;
 let W=0,H=0,S,sa,ca,se,ce,X,Y,quality='still';
 // Timing belongs to the page. Changing quality never changes the simulation,
 // camera transform, form controls, or the current point on the timeline.
 function setQuality(mode){
  const next=mode==='drag'||mode==='auto'?mode:'still';
  if(dead||next===quality)return;
  quality=next;invalidate()
 }
 const palette=new Map();
 function tint(hex,light=1){
  const k=hex+':'+light;if(palette.has(k))return palette.get(k);
  const out='#'+[1,3,5].map(i=>clamp(round(parseInt(hex.slice(i,i+2),16)*light),0,255).toString(16).padStart(2,'0')).join('');
  if(palette.size<900)palette.set(k,out);return out
 }
 const pt=(x,y,z=0)=>[X+S*(x*ca-y*sa),Y+S*((x*sa+y*ca)*se-z*ce)];
 function path(a,f,b,w=1,close=true,world=false){
  ctx.beginPath();
  // Project into the current path without allocating an array per vertex.
  for(let i=0;i<a.length;i++){
   const p=a[i];
   const x=world?X+S*(p[0]*ca-p[1]*sa):p[0];
   const y=world?Y+S*((p[0]*sa+p[1]*ca)*se-(p[2]||0)*ce):p[1];
   if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)
  }
  if(close)ctx.closePath();
  if(f){ctx.fillStyle=f;ctx.fill()}
  if(b&&w){ctx.lineWidth=w;ctx.strokeStyle=b;ctx.stroke()}
 }
 const poly=(a,f,b,w)=>path(a,f,b,w,true,true);
 const line=(a,b,c,w=1)=>path([a,b],null,c,w,false,true);
 function quad(x,y,z,w,h,f,b,l){poly([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]],f,b,l)}
 function glow(x,y,size,c){
  let r=ctx.createRadialGradient(x,y,0,x,y,size);r.addColorStop(0,c+'a0');r.addColorStop(.33,c+'40');r.addColorStop(1,c+'00');
  ctx.fillStyle=r;ctx.fillRect(x-size,y-size,2*size,2*size)
 }
 // Adjacent faces of a box share corners, outlines and a material. Project
 // each corner once instead of building twelve world-space vertex arrays.
 const materials=new Map();
 function box(x,y,z,w,d,h,c,edge=quality==='drag'?null:'#d7eeff44'){
  let faces=materials.get(c);
  if(!faces){
   faces=[tint(c,.76),tint(c,.53),tint(c,1.12)];materials.set(c,faces)
  }
  const u=x+w,v=y+d,base=z*ce,top=(z+h)*ce;
  const x0=X+S*(x*ca-v*sa),x1=X+S*(u*ca-v*sa),x2=X+S*(u*ca-y*sa),x3=X+S*(x*ca-y*sa);
  const a=(x*sa+v*ca)*se,b=(u*sa+v*ca)*se,p=(u*sa+y*ca)*se;
  const bottom=Y+S*(b-base),y0=Y+S*(a-top),y1=Y+S*(b-top),y2=Y+S*(p-top);
  ctx.beginPath();ctx.moveTo(x0,Y+S*(a-base));ctx.lineTo(x1,bottom);ctx.lineTo(x1,y1);ctx.lineTo(x0,y0);ctx.closePath();
  ctx.fillStyle=faces[0];ctx.fill();
  if(edge){ctx.lineWidth=.55;ctx.strokeStyle=edge;ctx.stroke()}
  ctx.beginPath();ctx.moveTo(x1,bottom);ctx.lineTo(x2,Y+S*(p-base));ctx.lineTo(x2,y2);ctx.lineTo(x1,y1);ctx.closePath();
  ctx.fillStyle=faces[1];ctx.fill();
  if(edge)ctx.stroke();
  ctx.beginPath();ctx.moveTo(x3,Y+S*((x*sa+y*ca)*se-top));ctx.lineTo(x2,y2);ctx.lineTo(x1,y1);ctx.lineTo(x0,y0);ctx.closePath();
  ctx.fillStyle=faces[2];ctx.fill();
  if(edge){ctx.lineWidth=.62;ctx.stroke()}
 }
 function shade(x,y,w,d,alpha=.66,z=.004){
  const p=pt(x,y,z),a=ctx.createRadialGradient(0,0,0,0,0,1);
  a.addColorStop(0,'rgba(0,4,14,'+alpha+')');a.addColorStop(.7,'rgba(0,5,16,'+(alpha*.47)+')');a.addColorStop(1,'rgba(0,0,0,0)');
  ctx.save();ctx.transform(ca*S*w,sa*se*S*w,-sa*S*d,ca*se*S*d,...p);ctx.fillStyle=a;ctx.fillRect(-1,-1,2,2);ctx.restore()
 }
 function fit(a,e,w,d,h,drop=0){
  sa=sin(a);ca=cos(a);se=sin(e);ce=cos(e);
  S=min((W-26)/(w*ca+d*sa),(H-21)/((w*sa+d*ca)*se+(h+drop)*ce));
  X=W*.5;Y=H*.51+S*(h-drop)*ce*.49
 }
 function circle(x,y,z,r,c,w=1,fill=null){
  const p=pt(x,y,z);ctx.beginPath();ctx.ellipse(...p,r*S,r*se*S,0,0,turn);
  if(fill){ctx.fillStyle=fill;ctx.fill()}
  if(c){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
 }
 function callout(text,x,y,z,dir,color){
  const p=pt(x,y,z);ctx.save();ctx.font='500 '+(W<410?10:11)+'px Inter, "Microsoft YaHei", sans-serif';
  const m=ctx.measureText(text).width+16,edge=clamp(p[0]+dir*49,dir>0?6:6+m,dir>0?W-6-m:W-6),ey=clamp(p[1]-24,40,H-22);
  path([p,[mix(p[0],edge,.5),ey],[edge,ey]],null,color+'aa',.8,false);
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(...p,2.2,0,turn);ctx.fill();
  const left=edge-(dir<0?m:0);ctx.beginPath();ctx.roundRect(left,ey-10,m,20,4);ctx.fillStyle='#081523ee';ctx.fill();
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(text,left+m*.5,ey+.5);ctx.restore()
 }
 const chairX=()=>mix(-.63,1.53,chair);
 const inLane=()=>chairX()+.365>1.09;
 const drawMax=()=>inLane() ? .27 : 1;
 let gridPath,gridColor;
 function grid(){
  if(!gridPath){
   gridColor=ctx.createRadialGradient(W/2,H/2,0,W/2,H/2,W*.59);
   gridColor.addColorStop(0,'#88c9ff26');gridColor.addColorStop(1,'#8ec3ff00');
   gridPath=new Path2D();
   const n=min(W,H)/13;
   for(let y=0;y<H;y+=n){gridPath.moveTo(0,y);gridPath.lineTo(W,y)}
   for(let x=W/2%n;x<W;x+=n){gridPath.moveTo(x,0);gridPath.lineTo(x,H)}
  }
  ctx.lineWidth=.5;ctx.strokeStyle=gridColor;ctx.stroke(gridPath)
 }

 function backdrop(){
  const z=2.58;
  box(-3.08,-2.17,0,6.16,.14,z,'#42536a');box(-3.08,-2.06,0,.15,4.13,z,'#506478');
  box(-3.09,-2.18,z,6.18,.16,.046,alloy);box(-3.11,-2.04,z,.18,4.15,.046,alloy);
  for(let i=0;i<15;i++)box(-2.94,-1.99+i*.12,.04,.09,.038,2.50,i%2?'#b49c86':'#c8b1a0');
  for(let i=0;i<4;i++)box(-2.94,-.15+i*.58,.08,.035,.55,2.4,'#465a70');
  box(-2.92,-.19,2.31,.045,2.29,.028,cold);line([-2.875,-.18,2.31],[-2.875,2.08,2.31],'#bbfaff',1.3);
  box(-2.47,-2.01,.66,4.77,.07,1.68,'#091c30');
  const a=pt(-.31,-1.93,2.32),b=pt(-.31,-1.93,.7);
  const gradient=ctx.createLinearGradient(...a,...b);
  gradient.addColorStop(0,'#5799bf');gradient.addColorStop(.48,'#d9dbe2');gradient.addColorStop(.68,'#ffb775');gradient.addColorStop(1,'#7e9bbd');
  const pano=[[-2.38,-1.9,.73],[2.2,-1.9,.73],[2.2,-1.9,2.25],[-2.38,-1.9,2.25]];
  poly(pano,gradient);ctx.save();ctx.clip();
  const sun=pt(1.5,-1.9,1.76);glow(...sun,S*.93,'#ffc88b');ctx.beginPath();ctx.arc(...sun,.26*S,0,turn);ctx.fillStyle='#fff8dd';ctx.fill();
  for(let k=0;k<3;k++){
   let last=[[-2.44,-1.9,.7]];for(let i=0;i<=36;i++){
    let x=-2.44+i*.13;last.push([x,-1.9,1.6-.17*k+.17*cos(x*3+k)+.11*cos(x*6.2-k)+.052*sin(147*i)])
   }last.push([2.3,-1.9,.7]);poly(last,['#718ba9','#56768e','#334d68'][k])
  }
  for(let j=0;j<20;j++){
   const x=j*.232-2.36,h=.9+.14*cos(j*1.2)+.25*abs(sin(j*4.2));
   poly([[x,-1.9,.72],[x+.18,-1.9,.72],[x+.18,-1.9,h],[x,-1.9,h]],j%2?'#28435b':'#33495c');
   for(let k=.82;k<h;k+=(quality==='still' ? .097 : .194))line([x+.02,-1.9,k],[x+.09,-1.9,k],k>.92?'#ffe6b5':'#80bad9',.75)
  }
  ctx.restore();
  for(let j=0;j<5;j++)box(-2.41+j*1.15,-1.89,.71,.036,.05,1.57,'#182b42');
  box(-2.44,-1.88,.69,4.71,.16,.045,'#90abbc');
  for(let i=0;i<4;i++)box(-2.42,-1.91,2.23-i*.059,4.66,.11,.024,'#c1ced6');
  for(let i=0;i<8;i++)box(2.37+i*.08,-2.01,.06,.033,.045,2.41,'#628399');
  box(.26,-1.95,2.41,1.02,.045,.035,hot);line([.26,-1.90,2.425],[1.28,-1.90,2.425],'#fff5ca',1.4);
  // Side shelving and wall print
  box(-2.91,.2,1.03,.051,1.23,1.02,'#172734');
  poly([[-2.85,.25,1.09],[-2.85,1.38,1.09],[-2.85,1.38,1.99],[-2.85,.25,1.99]],'#c4deeb');
  poly([[-2.84,.25,1.09],[-2.84,1.38,1.09],[-2.84,.89,1.71],[-2.84,.67,1.5]],'#385973');
  poly([[-2.83,.65,1.09],[-2.83,1.38,1.09],[-2.83,1.2,1.49]],'#ec7950');
  for(let j=0;j<3;j++)box(-2.88,-1.64,.7+j*.64,.38,1.16,.05,'#ad8f79');
  for(let i=0;i<8;i++)box(-2.77,-1.58+i*.082,.75,.23,.074,.25+.2*abs(cos(i)),[alloy,hot,'#324457','#89bccc'][i%4]);
 }
 function plant(x,y,z,s){
  shade(x,y,s*.6,s*.56,.63,z+.004);box(x-s*.27,y-s*.27,z,s*.54,s*.54,s*.56,alloy);
  box(x-s*.22,y-s*.22,z+s*.56,s*.44,s*.44,.015,'#212e36');
  for(let j=0;j<16;j+=(quality==='still'?1:2)){
   const a=turn*j/16,X=s*.50*sin(a),Y=s*.50*cos(a),h=z+s*(.95+.61*abs(cos(j*6.87)));
   const p=[x,y,z+.55*s],tip=[x+X,y+Y,h];
   poly([p,[x+.6*X-.11*s,y+.7*Y,h-.32*s],tip,[x+.79*X+.09*s,y+.8*Y,h-.17*s]],['#44877d','#4eb8a1','#276159','#519a8b'][j%4]);
   if(quality!=='drag')line(p,tip,'#b9e9b5a3',.45)
  }
 }
 function furniture(){
  // Reading nook and book covers
  shade(-2.18,.89,1.02,1.37);
  for(const v of [.15,1.57])for(const x of [-2.62,-1.95])box(x,v,.01,.07,.07,.16,'#273449');
  box(-2.77,-.02,.16,1.04,1.86,.24,'#253e5d');
  box(-2.78,.04,.38,.21,1.74,.46,'#5d7d94');
  for(let v=0;v<2;v++)box(-2.52,.07+v*.84,.39,.80,.815,.138,'#96b4c0');
  for(let v of [-.03,1.68])box(-2.75,v,.34,1.03,.15,.27,'#516e87');
  box(-2.50,1.23,.52,.28,.36,.27,hot);
  plant(-2.38,-1.47,.006,.6);
  // Low bench on the room's right
  shade(2.54,-1.35,.65,.77);box(2.36,-1.81,.01,.54,.79,.63,'#55738d');
  box(2.31,-1.87,.64,.64,.91,.06,'#becfda');plant(2.67,-1.5,.705,.38)
 }
 function chairModel(x){
  shade(x,-.44,.63,.58);
  for(let i=0;i<5;i++){
   let dx=.39*cos(turn*i/5),dy=.39*sin(turn*i/5);
   line([x,-.44,.145],[x+dx,-.44+dy,.07],carbon,2.7);
   circle(x+dx,-.44+dy,.055,.057,carbon,1.2,'#122536')
  }
  box(x-.067,-.51,.10,.13,.13,.395,'#697e92');
  box(x-.366,-.82,.46,.73,.73,.111,'#233d53');box(x-.35,-.82,.565,.70,.69,.076,'#ef8656');
  for(const a of [-.37,.32]){
   box(x+a,-.49,.55,.046,.05,.20,carbon);box(x+a-.01,-.71,.74,.075,.42,.054,'#516782')
  }
  box(x-.36,-.15,.58,.72,.12,.64,'#2b4355');box(x-.325,-.024,.64,.65,.03,.51,'#e47746');
  for(let i=1;i<7;i++)line([x-.28,.01,.65+.069*i],[x+.28,.01,.65+.069*i],'#fbac7a',.75);
  box(x-.05,.025,.47,.10,.06,.59,'#375066')
 }
 function desk(extension){
  const top=.87+offset*.51;
  shade(.61,-1.57,2.08,.88,.77);
  for(let x of [-.85,1.99]){
   box(x,-1.91,0,.084,.81,.06,carbon);box(x,-1.90,.07,.09,.08,.82,'#89aaba');
   box(x,-1.25,.07,.09,.085,.82,'#89aaba');box(x,-1.92,.79,.086,.82,.09,'#677888')
  }
  box(.99,-1.96,.44,.057,.83,.44,'#42546b');box(1.96,-1.96,.44,.052,.83,.44,'#42546b');
  box(1.04,-1.96,.44,.92,.84,.04,'#35495b');
  const face=-1.06+extension*.74;
  box(1.095,face-.84,.505,.82,.802,.05,'#526178');
  for(let u of [1.092,1.857])box(u,face-.84,.55,.058,.82,.19,'#9b775a');
  box(1.138,face-.62,.557,.38,.5,.043,'#f9e8ca');
  box(1.09,face-.057,.5,.83,.06,.287,hot);
  box(1.31,face,.642,.37,.036,.034,'#172231');
  box(-.98,-2.02,top,3.15,.982,.093,'#ebca9e');
  box(-.958,-1.045,top,.38,.022,.095,'#fe9354');
  const z=top+.1, z1=z+offset*.39;
  if(!swap){
   shade(.69,-1.66,.68,.35,.38,z);box(.20,-1.86,z,.73,.36,.038,carbon);box(.51,-1.77,z,.092,.07,.33,'#51687d');
   box(-.30,-1.75,z1+.236,1.69,.072,.818,'#0b1c31');
   const screen=pt(.56,-1.66,z1+.946),bt=pt(.56,-1.66,z1+.33);
   const grad=ctx.createLinearGradient(...screen,...bt);grad.addColorStop(0,'#1d3b58');grad.addColorStop(1,'#0c192d');
   poly([[-.256,-1.67,z1+.28],[1.34,-1.67,z1+.28],[1.34,-1.67,z1+1.01],[-.256,-1.67,z1+1.01]],grad);
   for(let j=0;j<8;j+=(quality==='still'?1:2)){
    const vv=z1+.32+j*.086;
    line([-.23,-1.66,vv],[.047,-1.66,vv],j%4===3?hot:'#95c0e6',.72);
    const wave=(s)=>z1+.57+.15*sin(s*3+j*.42)+.026*j;
    for(let i=0;i<12;i++){
     let t=.17+i*.091;
     line([t,-1.66,wave(t)],[t+.091,-1.66,wave(t+.091)],j===0?hot:'#87def4b2',.72)
    }
   }
   box(.07,-1.43,z,.89,.278,.04,'#526278');
   for(let j=0;j<3;j++)line([.11,-1.38+j*.08,z+.046],[.88,-1.38+j*.08,z+.046],'#a6c9d5',1);
   box(1.12,-1.36,z,.13,.21,.06,carbon);
  }else{
   const a=(x,y)=>[x,y,z1+.04-(y+1.13)*.78];
   poly([a(-.37,-1.87),a(1.28,-1.87),a(1.28,-1.15),a(-.37,-1.15)],'#1c4f78',alloy,2);
   for(let i=0;i<6;i++)line(a(-.30+i*.18,-1.80),a(-.30+i*.18,-1.22),cold,.6);
   for(let i=0;i<4;i++)line(a(-.30,-1.80+i*.17),a(1.18,-1.80+i*.17),cold,.6);
   line(a(-.30,-1.30),a(1.14,-1.73),hot,2.7)
  }
  plant(1.88,-1.72,z,.33);
  box(-.85,-1.82,z,.20,.25,.34,carbon);
  line([-.73,-1.75,z+.28],[-.55,-1.57,z+.93],alloy,2);
  line([-.55,-1.57,z+.93],[-.38,-1.37,z+.73],alloy,2);
  box(-.47,-1.49,z+.68,.21,.22,.115,'#ed8550');glow(...pt(-.37,-1.36,z+.675),.29*S,'#ffaf63')
 }


 function room(){
  const plan=phase===0,active=phase===3;
  const z=plan?.13:2.58;
  fit(view[phase],plan?1.10:active?.644:.538,6.23,4.37,z,.29);
  // Cutaway section, recessed light strip and a dashed 50 cm planning grid.
  shade(.23,.18,4.42,3.04,.72,-.31);
  box(-3.05,-2.10,-.29,6.1,4.2,.14,'#122638','#385574');
  box(-3.03,-2.08,-.15,6.06,4.16,.031,cold,'#9fefff60');
  box(-3.08,-2.12,-.12,6.16,4.24,.12,plan?'#173653':'#576779','#adc3d788');
  for(let j=0;j<13;j++){
   const u=-3+j*.5;
   line([u,-2.05,.004],[u,2.05,.004],plan?'#86ebff36':'#d2dce52d',.7)
  }
  for(let j=0;j<10;j++){
   let v=-2+j*.445;line([-3,v,.007],[3,v,.007],plan?'#83dfff36':'#d0e1f82d',.7)
  }
  const chairPos=chairX(),blocked=inLane(),color=blocked?hot:cold;
  if(plan){
   box(-3,-2.08,.001,6,.11,.13,'#a2c9d9');box(-3,-2,.001,.1,4.08,.13,'#a2c9d9');
   box(2.91,-2,.001,.09,4.08,.13,'#a2c9d9');
   for(const [x,w] of [[-3,3.99],[2.01,.99]])box(x,1.995,.001,w,.09,.13,'#a2c9d9');
   quad(-2.77,-.03,.005,1.05,1.87,'#416983',cold,1);
   quad(-2.7,.1,.01,.19,1.55,'#11293b',cold,.54);
   for(const v of [.11,.94])quad(-2.44,v,.01,.63,.73,'#2c4b69',cold,.55);
   quad(-.98,-1.965,.01,3.15,.935,'#2b4c67',cold,1.2);
   quad(1.09,-1.88,.012,.83,.82,hot+'36',hot,.85);
   quad(.07,-1.43,.012,.89,.27,'#152b44','#b9e6ef',.64);
   quad(-.30,-1.75,.012,1.69,.084,'#4a81a1',cold,.7);
   quad(2.31,-1.87,.012,.64,.91,'#416983',cold,.8);
   for(const [x,y,r] of [[-2.28,-1.43,.36],[2.6,-1.41,.20],[1.91,-1.58,.13]])circle(x,y,.024,r,cold,1,'#346e83');
   for(let i=0;i<3;i++){
    const k=i*.135;line([1.25,1.76-k,.036],[1.5,1.59-k,.036],cold,1.2);line([1.75,1.76-k,.036],[1.5,1.59-k,.036],cold,1.2)
   }
   for(let j=0;j<=60;j++){
    let x=-3+j*.1;line([x,-2.36,.01],[x,-2.36-(j%10?.06:.16),.01],'#9acddd77',.74)
   }
   for(let j=0;j<=40;j++){
    let y=-2+j*.1;line([-3.28,y,.01],[-3.28-(j%10?.06:.16),y,.01],'#9acddd77',.74)
   }
  }else{
   backdrop();
   // Cast light through the window onto the floor.
   ctx.save();quad(-2.9,-2.015,0,5.87,4.067,'#00000000');ctx.clip();
   for(let j=0;j<4;j++){
    const x=-2.58+j*1.22;
    poly([[x,-.85,0],[x+1.01,-.85,0],[x+.24,2.2,0],[x-.77,2.2,0]],'#ffbf832a')
   }
   ctx.restore();
   quad(-1.46,-.95,.005,3.86,2.02,'#223f59','#8caabc',1);
   quad(-1.38,-.87,.007,3.70,1.86,null,'#7291a7',.8);
   if(quality!=='drag')for(let j=0;j<35;j+=(quality==='still'?1:2))line([-1.34+j*.10,-.83,.01],[-1.34+j*.10,.96,.01],'#8baabe25',.48);
   furniture();
  }
  if(plan||active){
   // A fixed approach corridor. The collision condition compares the actual horizontal spans.
   ctx.setLineDash([4,3]);quad(1.09,-1.055,.024,.83,3.08,color+'24',color,1);
   ctx.setLineDash([]);quad(1.09,-1.05,.028,.83,.74,hot+'28',hot,1.14);
   if(plan){
    line([1.5,1.32,.04],[1.5,blocked?-.03:-.65,.04],color,1.5);
    circle(1.50,blocked?-.03:-.65,.04,.12,color,1.2,color+'22')
   }else{
    for(let i=0;i<5;i++){
     const y=.3+i*.33;
     line([1.40,y,.038],[1.50,y-.08,.038],color,1.3);line([1.6,y,.038],[1.50,y-.08,.038],color,1.3)
    }
   }
  }
  if(plan){
   circle(chairPos,-.42,.04,.52,hot,1,hot+'19');quad(chairPos-.365,-.82,.055,.73,.79,'#d0653a',hot,1.3);
   quad(chairPos-.325,-.78,.06,.65,.56,'#774332','#ffbf88',.9);
   callout(langText('Chair','座椅'),chairPos,-.29,.07,-1,hot);
   callout(langText('Approach','通道'),1.5,1.17,.04,1,color);
   if(W>380)callout(langText('Desk','书桌'),-.39,-1.46,.05,-1,cold)
  }else{
   desk(active?min(drawMax(),pull):0);chairModel(chairPos);
   if(phase===1){
    if(parts){
     for(const x of [-.81,2.0])line([x,-1.08,.875],[x,-1.08,.875+offset*.51],hot,1.3);
     callout(langText('Top','桌面'),2.12,-1.31,.98+offset*.51,1,cold)
    }
    callout(swap?langText('Drafting board','制图板'):langText('Display','显示器'),1.09,-1.72,1.57+.90*offset,1,cold)
   }else{
    const handleY=-1.03+min(drawMax(),pull)*.74;
    callout(blocked&&pull>=drawMax()?langText('Contact','接触'):langText('Drawer','抽屉'),1.9,handleY,.71,1,color);
    if(blocked&&pull>=drawMax())glow(...pt(1.9,handleY,.68),S*.26,hot)
   }
  }
 }
 // Terrain sampled in world coordinates with a river corridor and a road across it.
 const river=y=>.70*sin(1.39*y+.53)+.18*cos(2.64*y-1.1)-.16;
 const bumps=(x,y)=>.49*sin(2.05*x+y*2.1)+.32*sin(4.35*x-.82*y)+.16*sin(7.7*y+x*3.6)+.099*cos(11.2*x-7.3*y)+.047*sin(x*23+y*21);
 const height=(x,y)=>{
  const d=abs(x-river(y));
  const ridge=1.3*Math.exp(-((x+1.86)**2+(y+1.15)**2)*.74)+.95*Math.exp(-((x-2.23)**2+(y+1.34)**2)*1.33)+.42*Math.exp(-((x+1.73)**2+(y-1.46)**2)*1.37);
  let h=clamp((d-.2)/.70)*(.32+ridge+.38*bumps(x,y))-.035;
  const road=clamp((abs(y-.24)-.14)/.32);
  return d<.83?h*road:mix(.41,max(.04,h),road)
 };
 const levels=new Map(),lights=[],treeLine=[];
 const rocks=['#278cb0','#91b5ae','#498483','#637980','#798591','#d0e3ea'];
 // Share one palette across detail levels and reuse static tree positions.
 function forest(){
  if(treeLine.length)return;
  for(let k=0;k<264;k++){
   const x=2.91*sin(2.19*k),y=2.016*cos(k*53.05),z=height(x,y);
   if(abs(y-.24)<.27||z<.125||z>.655||abs(x)<.5)continue;
   const h=.067+.16*abs(cos(k*2.17)),stem=[x,y,z];
   const left=[x-.042,y,z],tip=[x,y,z+h];
   treeLine.push({stem,h,dark:[left,[x+.042,y,z],tip],light:[left,stem,tip],color:k%2?'#15394a':'#103144'})
  }
 }
 // Heights and normals do not depend on the camera or hour. Build once,
 // then project each vertex just once per frame even where six faces meet.
 function terrain(nx,ny){
  const dx=6/(nx-1),dy=4.24/(ny-1),rows=[],faces=[];
  function facet(a,b,c){
   const dzdx=(b[2]-a[2])/(b[0]-a[0]),dzdy=(c[2]-a[2])/(c[1]-a[1]);
   const h=(a[2]+b[2]+c[2])/3;
   const base=h<.012?0:h<.08?1:h<.47?2:h<.75?3:h<1.12?4:5;
   const m=1/sqrt(1+dzdx*dzdx+dzdy*dzdy);
   faces.push({a,b,c,h,base,nx:-dzdx*m,ny:-dzdy*m,nz:m})
  }
  for(let j=0;j<ny;j++){
   const y=-2.12+j*dy,row=[];rows.push(row);
   for(let i=0;i<nx;i++){
    const x=-3+i*dx;
    row.push([x,y,height(x,y),0,0]);
    if(j&&i){
     const a=rows[j-1][i-1],b=rows[j-1][i],c=row[i-1],d=row[i];
     facet(a,b,c);facet(d,c,b)
    }
   }
  }
  return {nx,ny,rows,faces,dy}
 }
 function land(){
  fit(view[2],.53,6.22,4.45,1.78,.51);
  // Bound the cache to one mesh per quality and viewport class. The camera,
  // river, bridge and sample coordinates stay in world space at all levels.
  const small=W<445;
  const nx=quality==='still'?(small?43:53):quality==='auto'?(small?29:33):(small?21:25);
  const ny=quality==='still'?(small?31:37):quality==='auto'?(small?21:23):(small?15:17);
  if(!levels.has(nx))levels.set(nx,terrain(nx,ny));
  const {rows,faces,dy}=levels.get(nx);
  for(const row of rows)for(const v of row){
   v[3]=X+S*(v[0]*ca-v[1]*sa);v[4]=Y+S*((v[0]*sa+v[1]*ca)*se-v[2]*ce)
  }
  const a=(day-.5)*2.4;
  const sun=[.52*sin(a*1.8),-.88*cos(a*.72),.22+.69*cos(a*1.5)];
  const warm=abs(day-.5)*2,glint=pt(1.77*sin(a*1.5),-2.1,1.05+sun[2]*.7);
  glow(...glint,S*1.6,'#eba278');
  shade(.35,.42,4.45,2.94,.84,-.6);
  box(-3.03,-2.15,-.57,6.06,4.3,.12,'#23455e',cold+'7f');
  box(-3.015,-2.135,-.47,6.03,4.27,.05,'#82ccd9',cold);
  function cliff(a,b,col){
   const [x,y,h]=a,[x1,y1,h1]=b;
   poly([[x,y,-.42],[x1,y1,-.42],b,a],col,col,.7);
   line([x,y,h*.42-.11],[x1,y1,h1*.42-.11],'#7c94a350',.84)
  }
  for(let i=0;i<nx-1;i++)cliff(rows[ny-1][i],rows[ny-1][i+1],'#21374a');
  for(let j=0;j<ny-1;j++)cliff(rows[j][nx-1],rows[j+1][nx-1],'#172b40');
  const warmth=warm>.1?round(14*warm):0;
  let lastColor=null;
  function face(f){
   const {a,b,c,h,base}=f;
   let color;
   if(mesh)color=h<.01?'#336780':'#173453';
   else{
    const d=sun[0]*f.nx+sun[1]*f.ny+sun[2]*f.nz;
    const level=round(19*(h<.02?1.04:.74+.59*d));
    const heat=h>.02&&d>.02?warmth:0;
    const key=((base*40+level+4)*16)+heat;
    color=lights[key];
    if(!color){
     color=tint(rocks[base],level/19);
     if(heat){
      const shift=heat/14*max(0,(level/19-.74)/.59);
      color='rgb('+[1,3,5].map((i,k)=>round(parseInt(color.slice(i,i+2),16)*(1+shift*[1.58,.30,-.22][k]))).join(',')+')'
     }
     lights[key]=color
    }
   }
   ctx.beginPath();ctx.moveTo(a[3],a[4]);ctx.lineTo(b[3],b[4]);ctx.lineTo(c[3],c[4]);ctx.closePath();
   if(color!==lastColor){
    ctx.fillStyle=color;if(!mesh)ctx.strokeStyle=color;
    lastColor=color
   }
   ctx.fill();ctx.stroke();
  }
  let index=0;
  if(mesh)ctx.strokeStyle='#86def878';
  for(let j=0;j<ny-1;j++){
   const y=-2.12+j*dy;
   ctx.lineWidth=mesh?.46:.72;
   for(let i=0;i<nx-1;i++){
    face(faces[index++]);face(faces[index++])
   }
   if(mesh)continue;
   lastColor=null;
   const x=river(y),u=x+.12*sin(j*53.85),l=.037+.024*cos(j*32.7);
   line([u-l,y,-.013],[u+l,y,-.01],cold+'96',.93);
   if(j%3===0)line([x-.10,y,-.01],[x+.05,y+.025,-.01],'#efffff86',.75)
  }
  // Small conifers at deterministic positions. Keep the road and the river clear.
  if(!mesh){
   forest();
   for(let k=0;k<treeLine.length;k+=(quality==='drag'?2:1)){
    const {stem,h,dark,light,color}=treeLine[k];
    if(quality!=='drag')line(stem,[stem[0]+sun[0]*h,stem[1]-sun[1]*h,stem[2]+.01],'#06112069',1.3);
    poly(dark,color);poly(light,'#378574')
   }
  }
  for(let x of [-.25,.46,1.07])box(x,.17,-.024,.063,.15,.448,'#bad3d6');
  box(-3,.1,.42,6,.28,.053,'#3b4659');
  for(const y of [.106,.373])line([-3,y,.48],[3,y,.48],hot,1.85);
  for(let x=-2.99;x<2.95;x+=.25)line([x,.24,.48],[x+.105,.24,.48],'#e4fbff',.8);
  box(.85,.265,.484,.22,.088,.057,hot,'#ffbd8c');
  box(.891,.268,.541,.102,.078,.031,'#173f54');
  callout(langText('Bridge','桥梁'),.94,.27,.582,1,hot);
  callout(langText('Ridgeline','山脊'),-1.83,-1.13,height(-1.83,-1.13),-1,cold);
 }

 function draw(){
  if(dead)return;
  if(W<2||H<2)return;
  const ratio=quality==='still'?min(2.5,max(1.6,devicePixelRatio||1)):
   quality==='drag'?1:min(W<445?1.4:1.25,devicePixelRatio||1);
  if(C.width!==round(W*ratio)||C.height!==round(H*ratio)){
   C.width=round(W*ratio);C.height=round(H*ratio);gridPath=null
  }
  ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,W,H);
  ctx.lineJoin='round';ctx.lineCap='round';
  grid();if(phase===2)land();else room();
  const blocked=inLane(),warn=blocked&&(phase===0||phase===3);
  if(ui.dataset.risk!==(warn?'yes':'no'))ui.dataset.risk=warn?'yes':'no';
  const label=[
   blocked?langText('Approach obstructed','通道受阻'):langText('Approach clear','通道畅通'),
   swap?langText('Drafting desk','制图桌'):langText('Workstation','电脑工作台'),
   mesh?langText('Terrain mesh','地形网格'):langText('River valley','河谷地貌'),
   blocked?langText('Chair in the way','椅子挡住抽屉'):langText('Drawer path clear','抽屉前方无障碍')
  ][phase];
  if(note.textContent!==label)note.textContent=label;
  const p=bar.querySelector('output');
  if(p){
   const value=phase===3?round(100*min(pull,drawMax()))+'%':round(day*12+6)+':00';
   if(p.textContent!==value)p.textContent=value
  }
  if(guided)syncPanel()
 }
 // The page owns the timeline. A manual edit takes precedence over this
 // demonstration and persists when the reader leaves and revisits the room.
 const home=[.34,.57,.48,.62],fixedView=[false,false,false,false];
 let seatFixed=false,drawerFixed=false,partsFixed=false,dayFixed=false;
 let guided=false,lastProgress=-1;
 function resume(){
  lastProgress=-1;fixedView[phase]=false;
  if(phase===0||phase===3)seatFixed=false;
  if(phase===1)partsFixed=false;
  if(phase===2)dayFixed=false;
  if(phase===3)drawerFixed=false
 }
 function showProgress(progress){
  if(dead||!Number.isFinite(progress))return;
  const p=clamp(progress);
  if(lastProgress===p)return;
  lastProgress=p;guided=true;
  const smooth=(start,end)=>{
   const t=clamp((p-start)/(end-start));return t*t*(3-2*t)
  };
  const windowed=(a,b,c,d)=>smooth(a,b)-smooth(c,d);
  const arc=(1-cos(turn*p))*.5;
  let changed=false;
  if(!fixedView[phase]){
   const a=home[phase]+[.095,-.215,.34,-.24][phase]*arc+[.046,.085,-.18,.05][phase]*sin(turn*p);
   if(abs(a-view[phase])>.0005||p===0||p===1){view[phase]=a;changed=true}
  }
  if(phase===0&&!seatFixed){
   slide=chair=.13+.87*windowed(.025,.37,.54,.895);
   changed=true
  }
  if(phase===1&&!partsFixed){
   offset=windowed(.05,.42,.55,.945);
   parts=offset>.18;
   changed=true
  }
  if(phase===2&&!dayFixed){
   const newDay=.18+.735*arc;
   if(abs(day-newDay)>.001||!p||p===1){day=newDay;changed=true}
  }
  if(phase===3&&!drawerFixed){
   if(!seatFixed)slide=chair=.13+.87*windowed(.02,.21,.44,.62);
   // Try the handle, return it before moving the chair, then pull fully.
   const reach=seatFixed?windowed(.03,.44,.64,.97):
    .27*windowed(.2,.31,.37,.46)+windowed(.595,.775,.872,.995);
   pull=min(drawMax(),reach);changed=true
  }
  if(changed)invalidate()
 }
 function syncPanel(){
  const input=bar.querySelector('input');
  if(input){
   const n=round(100*(phase===0?chair:phase===2?day:min(pull,drawMax())));
   if(+input.value!==n){input.value=n;input.style.setProperty('--p',n+'%')}
  }
  const move=bar.querySelector('[data-name=move]');
  if(move){
   const blocked=slide>.627;
   const caption=phase===0?
    (blocked?langText('Clear route','让出通道'):langText('Block route','挡住通道')):
    (blocked?langText('Move aside','移开椅子'):langText('Block drawer','挡住抽屉'));
   if(move.textContent!==caption)move.textContent=caption
  }
  const explode=bar.querySelector('[data-name=parts]');
  if(explode&&explode.getAttribute('aria-pressed')!==String(parts))explode.setAttribute('aria-pressed',String(parts))
 }
 function manualPosition(){
  if(phase===0)seatFixed=true;
  if(phase===2)dayFixed=true;
  if(phase===3)seatFixed=drawerFixed=true
 }
 bar.onpointerdown=e=>{
  if(e.target.matches('input,[data-name="move"]'))manualPosition();
  if(e.target.matches('[data-name="parts"]'))partsFixed=true
 };
 function tick(){
  const damp=(n,target)=>screen.matches||abs(n-target)<.003?target:mix(n,target,.26);
  chair=damp(chair,slide);
  const target=phase===1?(guided&&!partsFixed?offset:parts?1:0):0;
  offset=damp(offset,target);
  draw();
  if(chair!==slide||offset!==target)invalidate()
 }
 // The page can consume a queued draw in its own animation frame. Standalone
 // controls still coalesce pointer events, and hidden views retain only state.
 let enabled=true,pending=false;
 function invalidate(){
  if(dead)return;
  pending=true;
  if(enabled&&!req&&!(W<2||H<2))req=requestAnimationFrame(frame)
 }
 function frame(){
  req=0;
  if(!enabled||!pending||dead)return;
  pending=false;tick()
 }
 function flushFrame(){
  if(!req)return;
  cancelAnimationFrame(req);frame()
 }
 function setVisible(on){
  if(dead||enabled===on)return;
  enabled=on;
  if(!enabled){cancelAnimationFrame(req);req=0}
  else if(pending)invalidate()
 }
 let drag=null;
 C.onpointerdown=e=>{
  if(e.button!==0||drag)return;
  C.setPointerCapture(e.pointerId);drag={i:e.pointerId,x:e.clientX,a:view[phase]}
 };
 C.onpointermove=e=>{
  if(drag&&drag.i===e.pointerId&&W>=2){
   fixedView[phase]=true;
   const angle=clamp(drag.a+(e.clientX-drag.x)/W*1.89,.08,1.36);
   if(angle!==view[phase]){view[phase]=angle;invalidate()}
  }
 };
 C.onpointerup=C.onpointercancel=C.onlostpointercapture=()=>{drag=null};
 C.onkeydown=e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();fixedView[phase]=true;view[phase]=clamp(view[phase]+(e.key==='ArrowLeft'?-.10:.10),.08,1.36);invalidate()
 };
 const reset=$('.ss-recenter');
 reset.onclick=()=>{
  view[phase]=home[phase];fixedView[phase]=true;
  manualPosition();if(phase===1)partsFixed=true;
  if(phase===0||phase===3){slide=.13;pull=.80}
  if(phase===1){swap=false;parts=false}
  if(phase===2){day=.18;mesh=false}controls();invalidate()
 };
 function controls(){
  reset.title=langText('Reset this view','复位当前视图');
  reset.setAttribute('aria-label',reset.title);
  C.setAttribute('aria-label',[langText('Office plan','办公室平面图'),langText('Furnished office','办公室场景'),langText('River valley','河谷地形'),langText('Desk drawer and chair','书桌抽屉和椅子')][phase]+langText('. Drag or use arrow keys to rotate.','。拖动或按方向键旋转。'));
  C.title=langText('Drag to rotate','拖动旋转');
  function btn(k,t,pressed){return '<button type="button" data-name="'+k+'"'+(pressed===undefined?'':' aria-pressed="'+pressed+'"')+'>'+t+'</button>'}
  function range(t,v,out){
   const n=round(v*100);
   return '<label><span>'+t+'</span><input type="range" aria-label="'+t+'" min="0" max="100" value="'+n+'" style="--p:'+n+'%">'+(out?'<output aria-live="off"></output>':'')+'</label>'
  }
  if(phase===0)bar.innerHTML=range(langText('Chair position','座椅位置'),slide,false)+btn('move',slide>.627?langText('Clear route','让出通道'):langText('Block route','挡住通道'));
  if(phase===1)bar.innerHTML=btn('work',langText('Workstation','工作台'),!swap)+btn('draft',langText('Drafting','制图桌'),swap)+btn('parts',langText('Explode','拆解'),parts);
  if(phase===2)bar.innerHTML=range(langText('Sunlight','日照'),day,true)+btn('mesh',langText('Wireframe','网格'),mesh);
  if(phase===3)bar.innerHTML=range(langText('Drawer','抽屉行程'),pull,true)+btn('move',slide>.627?langText('Move aside','移开椅子'):langText('Block drawer','挡住抽屉'));
 }
 bar.oninput=e=>{
  if(e.target.tagName!=='INPUT')return;
  manualPosition();let n=+e.target.value;
  if(phase===0){
   slide=chair=n/100;
   bar.querySelector('button').textContent=slide>.627?langText('Clear route','让出通道'):langText('Block route','挡住通道')
  }
  if(phase===2)day=n/100;
  if(phase===3){pull=min(n/100,drawMax());n=round(pull*100);e.target.value=n}
  e.target.style.setProperty('--p',n+'%');invalidate()
 };
 bar.onclick=e=>{
  const b=e.target.closest('[data-name]');if(!b)return;
  const k=b.dataset.name;
  if(k==='move'){
   manualPosition();
   slide=slide>.627?.08:1;
   if(phase===3&&slide>.627)pull=min(pull,.27);
  }
  if(k==='mesh')mesh=!mesh;
  if(k==='parts'){partsFixed=true;parts=!parts}
  if(k==='work'||k==='draft')swap=k==='draft';
  const hadFocus=document.activeElement===b;controls();
  if(hadFocus)bar.querySelector('[data-name="'+k+'"]').focus({preventScroll:true});
  invalidate()
 };
 function set(i,leaving=false){
  const next=clamp(round(+i||0),0,3);
  if(leaving&&phase===3)seatFixed=drawerFixed=true;
  if(next!==phase){
   drag=null;lastProgress=-1;
   if(guided&&!seatFixed)chair=slide=.13;
   if(guided&&!partsFixed)parts=false;
   if(guided&&!drawerFixed)pull=.8;
   guided=false;offset=0
  }
  phase=next;
  if(phase===3&&slide>.627)pull=min(pull,.27);
  controls();invalidate()
 }
 function lang(){controls();invalidate()}
 const resize=new ResizeObserver(entries=>{
  const r=entries[0].contentRect;
  if(W===r.width&&H===r.height)return;
  W=r.width;H=r.height;gridPath=null;invalidate()
 });resize.observe(C);
 function destroy(){dead=true;resize.disconnect();cancelAnimationFrame(req);ui.remove()}
 set(0);
 return {set,lang,destroy,showProgress,resume,setQuality,setVisible,flushFrame}
};
})(window);
