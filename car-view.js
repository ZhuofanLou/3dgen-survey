/* Parallax. Browser rendering of the film vehicle, exported from Foundry.blend.
 * Coordinates in metres. A single front hub supplies all four wheel assemblies.
 * Local scripts keep both mesh and maps usable in a file:// preview. */
(function (g) {
'use strict';
const dir=new URL('assets/coachwork/',document.currentScript.src);
const url=f=>new URL(f,dir).href;
const clamp=(v,l=0,h=1)=>Math.max(l,Math.min(h,v));
const mix=(a,b,t)=>a*(1-t)+b*t;
const radians=Math.PI/180;
const layers=['paint','base','roughness','normal'];
const samples=[[106],[184,213,224,232,239,248,258],[452,'base','rough','normal'],[429,420,415,412,408,404,398]];
const promises=new Map();
function load(name){
 if(!promises.has(name)){
  promises.set(name,new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.onload=()=>{s.remove();resolve()};
   s.onerror=()=>{s.remove();promises.delete(name);reject(Error('Asset unavailable'))};
   s.src=url(name);document.head.append(s)
  }))
 }
 return promises.get(name)
}
const yieldTask=()=>g.scheduler?.yield?.()||new Promise(resolve=>setTimeout(resolve,0));
async function packedGeometry(){
 const response=await fetch(url('vehicle.bin'));
 if(!response.ok||!response.body)throw Error('Vehicle pack unavailable');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 const start=4+new DataView(bytes.buffer).getUint32(0,true);
 const meta=JSON.parse(new TextDecoder().decode(bytes.subarray(4,start)));
 const data=new ArrayBuffer(bytes.length-start),out=new Uint16Array(data);
 let cursor=start,pos=0,budget=performance.now();
 for(const [part,mat,grid,count,n] of meta){
  for(const [stride,num] of [[8,count],[1,n]]){
   for(let k=0;k<stride;k++){
    let prev=0;
    for(let i=0;i<num;i++){
     const z=bytes[cursor+i]|(bytes[cursor+i+num]<<8);
     const dest=pos+i*stride+k;
     if(stride===1&&z<8){
      if(z>=i)throw Error('Invalid index reference');
      out[dest]=out[dest-z-1]
     }else{
      const d=stride===1?z-8:z;
      prev=(prev+((d>>>1)^-(d&1)))&65535;
      out[dest]=prev
     }
    }
    cursor+=num*2;
    if(performance.now()-budget>5){await yieldTask();budget=performance.now()}
   }
   pos+=num*stride
  }
 }
 if(cursor!==bytes.length)throw Error('Unexpected vehicle size');
 return {meta,data}
}
async function geometry(){
 // Older deployments and file:// previews retain the original script path.
 if(dir.protocol!=='file:'&&g.fetch){
  try{return await packedGeometry()}catch{}
 }
 await load('vehicle.js');
 const [meta,payload]=g.coachwork;
 let bytes;
 if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(payload);
 else{
  const raw=atob(payload);
  bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++){
   bytes[i]=raw.charCodeAt(i);
   if((i&524287)===524287)await yieldTask()
  }
 }
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return {meta,data:await new Response(stream).arrayBuffer()}
}
async function surfaces(){
 await load('surfaces.js');
 return Promise.all(g.coachcoat.map(async src=>{
  const img=new Image();img.decoding='async';
  if(img.decode){img.src=src;await img.decode()}
  else await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=src});
  return img
 }))
}
// Start loading before THREE arrives. Both the warm-up and the live viewer
// share one request per asset. Failed requests can be retried on entry.
let prepared,still,requestedStill=false;
function prepare(){
 if(!prepared)prepared=Promise.all([geometry(),surfaces()]).catch(e=>{prepared=null;throw e});
 return prepared
}
g.preloadCarView=function(){
 if(!requestedStill){
  requestedStill=true;still=new Image();still.decoding='async';
  still.onerror=()=>{still=null};still.src=url('452.webp')
 }
 return g.DecompressionStream?prepare().then(()=>true,()=>false):Promise.resolve(false)
};
async function decode(T){
 const [{meta,data},images]=await prepare();
 const maps=images.map(img=>{const tex=new T.Texture(img);tex.needsUpdate=true;return tex});
 const blocks=[];let at=0;
 for(const [part,mat,grid,count,n] of meta){
  // Keep the export's interleaved 16-bit vertices on the GPU. The shader
  // applies the original scale factors, including for the UV animation.
  const src=new T.InterleavedBuffer(new Int16Array(data,at,count*8),8);at+=count*16;
  const idx=new Uint16Array(data,at,n);at+=n*2;
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.InterleavedBufferAttribute(src,3,0));
  geo.setAttribute('normal',new T.InterleavedBufferAttribute(src,3,3));
  geo.setAttribute('uv',new T.InterleavedBufferAttribute(src,2,6));
  geo.setIndex(new T.BufferAttribute(idx,1));
  blocks.push({part,mat,grid,geo})
 }
 return {blocks,maps}
}
// Seam, livery and UV layout from the original panel's Paint shop coordinates.
// Analytic softboxes form the light tent, including the two coloured rim lights.
const vertexShader=`
 uniform float gridType,unfold;
 varying vec3 pt,nn;
 varying vec2 st;
 void main(){
  st=uv/60000.+.5;
  mat4 model=modelMatrix*instanceMatrix;
  pt=(model*vec4(position/12000.,1.)).xyz;
  nn=normalize(mat3(model)*(normal/24000.));
  if(gridType==1.){
   vec3 flatPt=vec3((st.x-.5)*5.36,.575+(st.y-.5)*4.02,0.);
   pt=mix(pt,flatPt,unfold);
   pt.z+=sin(unfold*3.14159265)*(.12+.16*cos(st.x*6.283));
   nn=mix(nn,vec3(0.,0.,1.),unfold);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);
 }`;
const fragmentShader=`
 varying vec3 pt,nn;
 varying vec2 st;
 uniform vec3 color;
 uniform float metal,blur,glow,kind,gridType,stage,unfold,layer;
 uniform sampler2D paint,roughness,grain;
 float band(float coord,float width,float feather){return 1.-smoothstep(width,width+feather,abs(coord));}
 float gridAlpha(vec2 uv,float thick){
  vec2 d=abs(fract(uv-.5)-.5)/max(fwidth(uv),vec2(.0001));
  return 1.-smoothstep(thick*.2,thick*1.37,min(d.x,d.y));
 }
 vec3 lightTent(vec3 r,float b){
  float y=r.y;
  vec3 sky=vec3(.011,.026,.047)+vec3(.12,.19,.29)*smoothstep(-.08,.18,y);
  sky*=1.-.88*smoothstep(.23,.84,y);
  sky+=vec3(.11,.19,.24)*band(y+.34,.075,.31);
  float f=.012+b*b*.94;
  float white=band(y-.42+.25*r.z,.058,f)*smoothstep(.01,.4,r.x);
  float spine=band(y-.72-.18*r.x,.067,f)*smoothstep(-.18,.24,-r.z);
  float seam=band(y-.23+.22*r.x,.019,f)*smoothstep(.02,.2,r.z);
  float amber=band(y-.30-.33*r.z,.044,f)*smoothstep(-.06,.55,-r.x);
  float rim=band(y-.02-.051*r.x,.016,f*.9)*smoothstep(-.2,.14,-r.z);
  float wall=band(r.z+.67,.029,f)*smoothstep(-.35,.15,y)*smoothstep(-.05,.29,r.x);
  sky+=vec3(4.2,4.9,5.4)*(white+spine*.68);
  sky+=vec3(2.,4.,6.)*(seam*.36+rim*.68+wall*.5);
  sky+=vec3(6.,1.75,.65)*amber;
  sky+=vec3(.94,.72,.61)*smoothstep(.3,.9,y)*smoothstep(-.92,.6,r.z);
  sky+=vec3(1.5,.58,.17)*band(r.z-.51,.025,f)*smoothstep(.29,.68,-r.x);
  return mix(sky,vec3(.16,.23,.30),smoothstep(.09,.64,b)*.94);
 }
 vec3 display(vec3 x){
  vec3 c=max(vec3(0.),x);
  c=clamp(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),0.,1.);
  return pow(c,vec3(.45455));
 }
 void main(){
  vec3 n=normalize(nn),v=normalize(cameraPosition-pt);
  if(dot(n,v)<0.)n=-n;
  float rough=blur,m=metal;
  vec3 pigment=color;
  bool surface=gridType==1.;
  bool clay=stage==0.;
  bool mesh=stage==1.;
  bool inspect=stage==2.&&layer>0.;
  if(surface&&stage>=2.){
   vec3 p=texture2D(paint,st).rgb;
   float r=texture2D(roughness,st).r;
   vec3 delta=texture2D(grain,st).rgb;
   if(inspect){
    vec3 shown=layer==1.?p:layer==2.?vec3(r):delta;
    gl_FragColor=vec4(shown,1.);return;
   }
   pigment=pow(p,vec3(2.2));
   vec2 dX=dFdx(st),dY=dFdy(st);
   vec3 t=normalize(dFdx(pt)*dY.y-dFdy(pt)*dX.y);
   if(dX.x*dY.y-dY.x*dX.y<0.)t=-t;
   vec3 bit=normalize(cross(n,t));
   n=normalize(n+.44*((delta.x*2.-1.)*t+(delta.y*2.-1.)*bit));
   rough=clamp(r,.125,.415);
  }
  if(clay){
   if(kind<3.||kind==5.)pigment=vec3(.49,.554,.615);
   else if(kind==3.||kind>=9.)pigment=vec3(.22,.256,.285);
   else pigment=vec3(.078,.106,.14);
   m=.205;rough=.46;
  }
  float fres=pow(1.-max(dot(v,n),0.),4.);
  vec3 refl=reflect(-v,n);
  float ao=smoothstep(-.036,.44,pt.y);
  float key=max(dot(n,normalize(vec3(.35,.68,.83))),0.);
  float warm=max(dot(n,normalize(vec3(-.5,.38,.28))),0.);
  float side=max(dot(n,normalize(vec3(.8,.42,-.75))),0.);
  vec3 fill=vec3(.10,.16,.23)*(.9+n.y*.75)+vec3(.69,.81,.96)*key+vec3(1.1,.55,.36)*warm+vec3(.17,.55,.88)*side;
  vec3 bounce=lightTent(refl,rough);
  vec3 f0=mix(vec3(.042),pigment,m);
  vec3 c=pigment*fill*(1.-m*.885)+bounce*mix(f0,vec3(.93),fres)*(.96-.73*rough);
  if(!clay&&kind<2.)c+=bounce*(.052+fres*.1);
  if(!clay&&glow>0.)c+=pigment*glow;
  c*=mix(.20,1.,ao);
  if(!surface&&inspect)c*=.28;
  c=display(c);
  if(mesh){
   if(gridType>0.){
    vec2 uv=st;
    if(surface)uv=vec2((st.x-.04)/.92,(st.y>.5 ? .965-st.y : st.y-.035)/.40);
    vec2 ratio=surface?vec2(46.,11.):gridType==2.?vec2(18.5,9.):gridType==3.?vec2(13.,6.):vec2(9.,4.);
    float line=gridAlpha(uv*ratio,.74);
    float seam=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
    float s=surface?1.-smoothstep(0.,max(fwidth(seam)*1.65,.0005),seam):0.;
    vec3 blue=vec3(.03,.12,.18)*(.72+key+fres*.25)+c*.12;
    vec3 net=mix(blue,vec3(.38,.83,.995),line*(surface ? .95 : .78));
    vec2 tile=st*vec2(32.,24.);
    float checker=mod(floor(tile.x)+floor(tile.y),2.);
    vec3 board=mix(vec3(.07,.23,.34),vec3(.64,.83,.91),checker);
    c=mix(net,board,smoothstep(.15,.87,unfold));
    c=mix(c,vec3(1.,.56,.19),s);
   }else if(glow==0.)c=vec3(.015,.046,.075)+c*vec3(.25,.51,.58);
  }
  gl_FragColor=vec4(c,1.);
 }`;
// Linear RGB / metalness / roughness / emission.
const palette=[
 [.47,.50,.52,.735,.202,0],[.412,.479,.525,.81,.191,0],[.58,.621,.667,.9,.19,0],
 [.075,.092,.113,.81,.235,0],[.014,.019,.026,.55,.237,0],[.009,.022,.035,.68,.104,0],
 [.0025,.004,.007,.14,.49,0],[.007,.009,.012,.05,.51,0],[.0015,.002,.0028,.05,.6,0],
 [.49,.225,.051,.85,.225,0],[.90,.087,.016,.42,.29,.27],[.38,.867,1,.08,.165,6.],
 [1,.188,.018,.12,.19,2.2],[.99,.01,.012,.1,.19,2.8]
];
function build(T,renderer,scene,maps,blocks){
 const paint={value:maps[0]},roughness={value:maps[1]},grain={value:maps[2]};
 maps.forEach(m=>m.anisotropy=Math.min(6,renderer.capabilities.getMaxAnisotropy()));
 const stage={value:2},layer={value:0},unfold={value:0};
 const runningGear=new T.Group();scene.add(runningGear);
 // A single instanced shader covers both single panels and four identical
 // corners. Only the hub transforms change when the wheels turn or separate.
 const wheels=[],parts=Array.from({length:6},()=>[]),materials=new Map();
 for(const sign of [-1,1])for(const front of [true,false]){
  const axle=new T.Group();axle.rotation.y=sign===1?0:Math.PI;runningGear.add(axle);
  wheels.push({sign,front,axle})
 }
 for(const {part,grid,mat,geo} of blocks){
  const key=mat+':'+grid;
  if(!materials.has(key)){
   const [r,g,b,m,q,l]=palette[mat];
   materials.set(key,new T.ShaderMaterial({
    vertexShader,fragmentShader,side:T.DoubleSide,extensions:{derivatives:true},
    uniforms:{paint,roughness,grain,stage,layer,unfold,color:{value:new T.Vector3(r,g,b)},metal:{value:m},blur:{value:q},glow:{value:l},kind:{value:mat},gridType:{value:grid}}
   }))
  }
  const mesh=new T.InstancedMesh(geo,materials.get(key),part<0?1:4);
  // Bounds are in metres, not the encoded units stored in the buffer.
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,.55,0),4);
  mesh.matrixAutoUpdate=false;
  if(part>=0){parts[part].push(mesh);mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)}
  (grid===1?scene:runningGear).add(mesh)
 }
 const floor=new T.Mesh(new T.PlaneGeometry(9,9),new T.ShaderMaterial({
  transparent:true,depthWrite:false,extensions:{derivatives:true},uniforms:{spread:{value:0}},
  vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;uniform float spread;
   void main(){
    float r=length(p);
    vec2 d=abs(p)-vec2(.91+.96*spread,1.49);
    float tire=exp(-dot(d*d,vec2(13.,19.)));
    float body=1.-smoothstep(.51,1.45,length(pow(abs(p)/vec2(1.20,2.51),vec2(3.))));
    float shadow=max(tire,body);
    float line=abs(r-3.068);
    float w=max(.001,fwidth(r));
    float ring=1.-smoothstep(0.,1.2*w,line);
    float theta=atan(p.x,p.y);
    float dash=abs(fract(theta*22.91831)-.5)*6.28;
    float ticks=(1.-smoothstep(0.,.42,dash))*(1.-smoothstep(.012,.045,abs(r-3.135)));
    float bloom=exp(-18.*line);
    vec3 c=mix(vec3(.24,.62,.82),vec3(1.,.49,.21),smoothstep(.3,.8,sin(theta*3.+.7)));
    float factor=clamp(.91*shadow+.34*ring+.048*bloom+.35*ticks,0.,1.);
    gl_FragColor=vec4(mix(c,vec3(.002,.008,.014),smoothstep(.0,.48,shadow)),factor);
   }`
 }));
 floor.rotation.x=-Math.PI/2;floor.position.y=-.008;runningGear.add(floor);
 // Light spill on the front running lights and a thin trace over the tail.
 const light=document.createElement('canvas');light.width=240;light.height=120;
 const ctx=light.getContext('2d');
 const gradient=ctx.createRadialGradient(120,60,0,120,60,60);
 for(const [stop,alpha] of [[0,1],[.12,.49],[.38,.2],[.66,.07],[1,0]])gradient.addColorStop(stop,'rgba(255,255,255,'+alpha+')');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,240,120);
 const haloMap=new T.CanvasTexture(light);
 const lamps=[];
 for(const s of [-1,1])for(const tail of [false,true]){
  const light=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,blending:T.AdditiveBlending,depthWrite:false,color:tail?0xff3c1a:0x57c6ff}));
  if(tail)light.position.set(.71*s,.67,-2.34);
  else light.position.set(.622*s,.518,2.28);
  light.scale.set(1.6,.218,1);runningGear.add(light);lamps.push({tail,light})
 }
 const pinMaterial=new T.LineDashedMaterial({color:0xff924e,dashSize:.089,gapSize:.038,opacity:.84,transparent:true});
 for(const wh of wheels){
  const axis=new T.BufferGeometry().setFromPoints([new T.Vector3(-1.91,0,0),new T.Vector3(1.36,0,0)]);
  const axisLine=new T.Line(axis,pinMaterial);axisLine.computeLineDistances();wh.axle.add(axisLine);wh.line=axisLine;
 }
 const offsets=[-.42,-.42,0,.26,.523,.816],local=new T.Matrix4(),spin=new T.Matrix4();
 let lastSpread,lastRotation;
 function update(s,u,p,t,rotation,angle){
  stage.value=s;unfold.value=u;layer.value=p;
  runningGear.position.y=-5*clamp(u*3)**1.2;
  runningGear.visible=u<.29;
  floor.material.uniforms.spread.value=t;
  const face=Math.cos(angle);
  for(const {light,tail} of lamps){
   light.visible=s>=2&&p===0;
   light.material.opacity=.64*clamp(.5+(tail?-.86:.86)*face)
  }
  if(t===lastSpread&&rotation===lastRotation)return;
  lastSpread=t;lastRotation=rotation;
  for(let i=0;i<wheels.length;i++){
   const {axle,front,sign,line}=wheels[i];
   axle.position.set(sign*((front ? .875 : .92)+t*(front ? 1.02 : .87)),.386+.13*t,front ? 1.52 : -1.46);
   axle.updateMatrix();line.visible=t>.28;
   spin.makeRotationX(sign*rotation);
   for(let j=0;j<parts.length;j++){
    local.copy(axle.matrix);if(j!==0)local.multiply(spin);
    local.elements[12]+=sign*t*offsets[j];
    for(const mesh of parts[j])mesh.setMatrixAt(i,local)
   }
  }
  for(const group of parts)for(const mesh of group)mesh.instanceMatrix.needsUpdate=true
 }
 // Fit a perspective frustum to a sparse set of actual body vertices and the wheel envelopes.
 // Offsetting the look-at target removes the usual close-up clipping at 3/4 views.
 const hull=[];
 for(const b of blocks){
  if(b.part>=0)continue;
  const p=b.geo.attributes.position.array;
  for(let i=0;i<p.length;i+=49*8)hull.push(p[i]/12000,p[i+1]/12000,p[i+2]/12000,0,0);
 }
 for(const sign of [-1,1])for(const front of [true,false]){
  const dx=front ? 1.02 : .87;
  for(const [offset,radius,slide] of [[-.15,.385,0],[.15,.385,0],[.16,.30,.26],[.16,.28,.523],[.18,.068,.816]]){
   const x=(front ? .875 : .92)+offset;
   for(let k=0;k<12;k++){
    const phi=Math.PI*k/6;
    hull.push(sign*x,.386+radius*Math.sin(phi),(front ? 1.52 : -1.46)+radius*Math.cos(phi),sign*(slide+dx),.13)
   }
  }
 }
 const points=new Float32Array(hull);
 function aim(cam,a,pitch,spread,unwrap,zoom){
  const ca=Math.cos(a),sa=Math.sin(a),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const k=Math.tan(cam.fov*Math.PI/360),kx=k*cam.aspect*.906,ky=k*.84;
  let left=10,right=-10,up=-10,down=10;
  for(let i=0;i<points.length;i+=5){
   const x=points[i]+points[i+3]*spread,y=points[i+1]+points[i+4]*spread-.55,z=points[i+2];
   const horizontal=x*ca-z*sa,depth=x*sa+z*ca;
   const vertical=y*cp-depth*sp,along=depth*cp+y*sp;
   left=Math.min(left,horizontal-kx*along);right=Math.max(right,horizontal+kx*along);
   down=Math.min(down,vertical-ky*along);up=Math.max(up,vertical+ky*along)
  }
  const cx=.5*(left+right)*(1-unwrap),cy=.5*(down+up)*(1-unwrap);
  const distance=Math.max(6.10,(right-left)/(2*kx),(up-down)/(2*ky));
  const d=mix(distance,Math.max(8.42,11.84/cam.aspect),unwrap)/mix(zoom,1,unwrap);
  const x=cx*ca-cy*sa*sp,z=-cx*sa-cy*ca*sp,y=cy*cp+mix(.55,.575,unwrap);
  cam.position.set(x+d*sa*cp,y+d*sp,z+d*ca*cp);
  cam.lookAt(x,y,z)
 }
 function dispose(){
  const drop=new Set([haloMap,...maps]);
  scene.traverse(mesh=>{
   if(mesh.isInstancedMesh)drop.add(mesh);
   if(mesh.material&&!mesh.isSprite)drop.add(mesh.geometry);
   if(mesh.material)drop.add(mesh.material)
  });
  drop.forEach(x=>x.dispose())
 }
 return {update,dispose,aim}
}
g.createCarView=function(host){
 const T=g.THREE,canvas=document.createElement('canvas');
 const front=still||document.createElement('img');
 if(still){front.onerror=null;front.dataset.photo='452';still=null}
 requestedStill=true;front.decoding='async';
 const initial=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const css='width:100%;height:100%;display:block;object-fit:contain;';
 canvas.style.cssText=css+'cursor:grab;touch-action:pan-y;outline-offset:-4px;';
 front.style.cssText=css+'pointer-events:none;mask-image:linear-gradient(transparent,#000 9%,#000 89%,transparent),linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-composite:intersect;';
 front.alt='';front.draggable=false;
 let s=2,u=0,channel=0,t=0,hold=false,auto=0,wheel=2.5,theta=0,phi=0,zoom=1;
 let camera,renderer,scene,rig,drag=null,ready=false,live=false,seen=true,gone=false,paused=initial;
 let dirty=true,request=0,wake=0,width=0,height=0,ratio=0,previous=0,nextSpin=0,renderTime=0,lastReport=-1,orbit=0;
 const event=(name,detail)=>host.dispatchEvent(new CustomEvent(name,{detail}));
 const fromFrame=()=>{
  const arr=samples[s];
  let i=s===2?channel:Math.round((arr.length-1)*(s===1?u:t));
  const item=arr[i]||arr[0];
  if(front.dataset.photo!==String(item)){front.src=url(item+'.webp');front.dataset.photo=String(item)}
 };
 fromFrame();host.append(front);
 function announce(active){
  ready=true;live=active;host.dataset.render=active?'3d':'stills';
  event('carready',{live});invalidate();
 }
 function fallback(){
  if(gone)return;
  fromFrame();canvas.remove();if(!front.isConnected)host.append(front);
  if(rig)rig.dispose();rig=null;
  if(renderer)renderer.dispose();renderer=null;
  announce(false)
 }
 async function create(){
  await yieldTask();
  if(gone||!T||!g.DecompressionStream){fallback();return}
  try{
   const context=canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'low-power'});
   if(!context||gone)return fallback();
   renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
   renderer.setClearColor(0,0);scene=new T.Scene();
   camera=new T.PerspectiveCamera(29,1,.15,50);
   const {maps,blocks}=await decode(T);
   if(gone||!renderer)return;
   rig=build(T,renderer,scene,maps,blocks);
   // Keep the film still on screen while drivers link shaders in parallel.
   if(renderer.compileAsync)await renderer.compileAsync(scene,camera);
   if(gone||!renderer)return;
   measure();announce(true)
  }catch(e){console.warn('Using the film stills for this preview.',e);fallback()}
 }
 function measure(){
  if(!host.isConnected||gone)return;
  const w=host.clientWidth,h=host.clientHeight;
  const dpr=Math.min(Math.max(1.07,g.devicePixelRatio||1),1.85,Math.sqrt(1450000/(w*h)));
  if(width===w&&height===h&&ratio===dpr)return;
  width=w;height=h;
  if(renderer&&w&&h){
   ratio=dpr;renderer.setDrawingBufferSize(w,h,dpr);
   camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  invalidate()
 }
 function render(){
  if(s===3){
   if(!hold)t=.5+.5*Math.sin(auto*.84+.53);
   const amount=Math.round(t*1000)/1000;
   if(lastReport!==amount){lastReport=amount;event('carspread',amount)}
  }
  if(!live){fromFrame();return}
  const spread=s===3?t:0,unwrap=s===1?u:0;
  const ease=unwrap*unwrap*(3-2*unwrap);
  const base=theta+.36*Math.sin(orbit);
  const a=Math.atan2(Math.sin(base),Math.cos(base))*(1-ease),pitch=phi*(1-ease);
  rig.aim(camera,a,pitch,spread,ease,zoom);
  rig.update(s,unwrap,s===2?channel:0,spread,wheel,a);
  renderer.render(scene,camera);
  if(front.isConnected)front.replaceWith(canvas)
 }
 function schedule(){
  if(!gone&&ready&&!request&&seen&&width&&height&&!document.hidden&&host.isConnected)request=requestAnimationFrame(tick)
 }
 function invalidate(){if(wake){clearTimeout(wake);wake=0}dirty=true;schedule()}
 function tick(now){
  request=0;
  if(gone||document.hidden||!seen||!width||!height||!host.isConnected){previous=0;return}
  const animate=!paused&&!drag&&((live&&!(s===1&&u>.999))||(s===3&&!hold));
  if(dirty||animate&&now-renderTime>=(live?32:120)){
   const dt=previous?Math.min((now-previous)/1000,.080):0;previous=renderTime=now;
   if(animate&&now>=nextSpin){
    orbit+=dt*.29;
    if(s===3){if(!hold)auto+=dt;wheel+=dt*.47}
   }
   dirty=false;render()
  }
  if(animate&&now<nextSpin){
   previous=0;wake=setTimeout(()=>{wake=0;schedule()},nextSpin-now)
  }else if(animate)schedule()
 }
 function reset(){
  drag=null;zoom=1;orbit=0;nextSpin=0;auto=0;wheel=2.5;hold=false;
  theta=(s===3?35:52)*radians;phi=(s===3?19:14)*radians;
  invalidate()
 }
 function set(stage){
  s=clamp(Math.floor(Number(stage)||0),0,3);
  u=0;channel=0;hold=false;t=0;
  canvas.style.cursor='grab';lastReport=-1;
  reset();if(!live)fromFrame()
 }
 function setExplode(v){
  t=clamp(Number(v)||0);hold=true;invalidate()
 }
 function setUnwrap(v){
  u=clamp(Number(v)||0);canvas.style.cursor=u>.995?'default':'grab';invalidate()
 }
 function setChannel(name){
  channel=Math.max(0,layers.indexOf(name));invalidate()
 }
 function setAngle(deg){
  theta=(Number(deg)||0)*radians;phi=(s===3?19:14)*radians;zoom=1;orbit=0;nextSpin=performance.now()+2300;invalidate()
 }
 function pause(state){
  if(paused===!!state)return;
  paused=!!state;previous=0;invalidate()
 }
 function release(e){
  if(drag&&e.pointerId===drag.id){drag=null;canvas.style.cursor='grab';nextSpin=performance.now()+3100;invalidate()}
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||drag||u>.995)return;
  canvas.setPointerCapture(e.pointerId);
  theta+=.36*Math.sin(orbit);orbit=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:theta,b:phi};
  canvas.style.cursor='grabbing'
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  theta=drag.a-(e.clientX-drag.x)*5/width;
  phi=clamp(drag.b+(e.clientY-drag.y)*2.65/height,.043,1.47);
  invalidate()
 });
 for(const name of ['lostpointercapture','pointerup','pointercancel'])canvas.addEventListener(name,release);
 canvas.addEventListener('dblclick',reset);
 canvas.addEventListener('wheel',e=>{
  if((!e.altKey&&!e.ctrlKey)||u>.995)return;
  e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.0016),.72,1.70);invalidate()
 },{passive:false});
 canvas.addEventListener('webglcontextlost',fallback);
 const io=new IntersectionObserver(items=>{seen=items[items.length-1].isIntersecting;previous=0;invalidate()});
 io.observe(host);
 const ro=new ResizeObserver(measure);ro.observe(host);
 document.addEventListener('visibilitychange',invalidate);
 function destroy(){
  gone=true;ro.disconnect();io.disconnect();cancelAnimationFrame(request);clearTimeout(wake);
  document.removeEventListener('visibilitychange',invalidate);
  if(rig)rig.dispose();if(renderer)renderer.dispose();
  canvas.remove();front.remove()
 }
 reset();measure();create();
 return {set,pause,reset,setUnwrap,setChannel,setExplode,setAngle,destroy,get live(){return live}}
};
})(window);
