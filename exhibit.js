/* Pipeline Explorer — original procedural teaching models. Requires THREE r160.
   All geometry, lettering, lighting and the environment are constructed locally. */
(function (g) {
'use strict';
g.buildRover = function(){return create(null)};
g.createExhibit = create;
function create(container,initAsset=0,initStage=2) {
 const T=g.THREE, PI=Math.PI, TAU=PI*2, {cos,sin,abs,max,min}=Math;
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Y=V(0,1,0);
 const holder=document.createElement('canvas');
 Object.assign(holder.style,{width:'100%',height:'100%',display:'block',cursor:'grab',touchAction:'none',userSelect:'none'});
 holder.setAttribute('role','img');holder.setAttribute('aria-label','Rotatable 3D model');
 let gl;
 if(container)try{
   const opts={alpha:true,antialias:true,powerPreference:'low-power'};
   const context=holder.getContext('webgl2',opts)||holder.getContext('webgl',opts);
   if(context)gl=new T.WebGLRenderer({...opts,canvas:holder,context});
 }catch(e){gl=null}
 const pen=gl||!container?null:holder.getContext('2d');
 if(container)container.appendChild(holder);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,3,-3,.05,85);
 const mat=(color,roughness=.57,metalness=.08,envMapIntensity=.43)=>new T.MeshStandardMaterial({color,roughness,metalness,envMapIntensity,side:T.DoubleSide});
 const orange=mat(0xf76918,.34,.22),rust=mat(0xbd4216,.52,.17),cream=mat(0xf3f1df,.38,.14),white=mat(0xfffef4,.32,.1);
 const carbon=mat(0x242932,.47,.27),dark=mat(0x101620,.56,.12),steel=mat(0x606e78,.35,.64,.86),silver=mat(0xc8cfd0,.29,.7,.9);
 const tire=mat(0x191e25,.89,.03),lug=mat(0x323841,.72,.05),blue=mat(0x1e3850,.35,.29),glass=mat(0x0c1c2e,.105,.67,1.32);
 const amber=mat(0xffaf35,.3,.27),aqua=mat(0x69ede6,.2,.3),cyan=mat(0x137d86,.37,.24);
 aqua.emissive.set(0x208c91);
 const double=[-1,1];
 function artwork(w,h,paint){
  const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
 }
 if(gl){
  const sky=artwork(512,256,(c,w,h)=>{
   const a=c.createLinearGradient(0,0,0,h);
   for(const [p,k] of [[0,'#f9fbff'],[.18,'#d3e0eb'],[.44,'#637890'],[.49,'#374553'],[.51,'#192636'],[.64,'#84796c'],[1,'#fbf2d5']])a.addColorStop(p,k);
   c.fillStyle=a;c.fillRect(0,0,w,h);
   for(const [x,y,ww,hh,l] of [[268,39,110,67,.91],[272,109,104,4,.83],[216,55,35,88,.79],[419,51,49,46,.78],[13,54,138,51,.96],[161,119,165,2,.31],[173,56,12,84,.93]]){
    c.fillStyle='rgba(255,255,255,'+l+')'; c.fillRect(x,y,ww,hh);
   }
  });
  sky.mapping=T.EquirectangularReflectionMapping;scene.environment=sky;
  gl.setClearColor(0,0); gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;
  // Orbiting the camera leaves the light and the static model unchanged.
  gl.shadowMap.autoUpdate=false;
  scene.add(new T.HemisphereLight(0xfffaff,0xdcc9b3,.91));
  function light(x,y,z,color,power){const o=new T.DirectionalLight(color,power);o.position.set(x,y,z);scene.add(o);return o}
  const key=light(-3,9,5,0xfff5e3,2.04);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{left:-5.7,right:5.7,top:5.7,bottom:-5.7,near:.15,far:26});
  key.shadow.camera.updateProjectionMatrix(); key.shadow.normalBias=.009;key.shadow.bias=-.00025;
  light(6,4,1,0xddeeff,.924);light(2,5,-6,0xfff7e9,1.64);
 }
 function node(parent,x=0,y=0,z=0,rigid=false){
  const obj=new T.Group();obj.position.set(x,y,z);parent.add(obj);obj.userData.joint=rigid;return obj;
 }
 function part(parent,geom,material,x,y,z){
  const m=new T.Mesh(geom,material);m.position.set(x,y,z);parent.add(m);return m
 }
 const cache=new Map();
 function cached(k,make){if(!cache.has(k))cache.set(k,make());return cache.get(k)}
 function roundBox(w,h,d,r){
  if(!r)return new T.BoxGeometry(w,h,d);
  const a=new T.BoxGeometry(1,1,1,5,5,5),pos=a.attributes.position,nor=a.attributes.normal;
  const s=[w*.5,h*.5,d*.5],p=V(),n=V(),v=[0,0,0],c=[0,0,0];r=min(r,...s)*.999;
  for(let i=0;i<pos.count;i++){
   p.fromBufferAttribute(pos,i).toArray(v);
   for(let j=0;j<3;j++){
    const k=v[j];v[j]=Math.sign(k)*(s[j]-r+r*max(0,(abs(k)-.1)*2.5));
    c[j]=max(r-s[j],min(s[j]-r,v[j]))
   }
   n.set(v[0]-c[0],v[1]-c[1],v[2]-c[2]).normalize();
   pos.setXYZ(i,c[0]+r*n.x,c[1]+r*n.y,c[2]+r*n.z);nor.setXYZ(i,n.x,n.y,n.z)
  }
  return a
 }
 function box(p,m,x,y,z,w,h,d,r=0){
  const g=cached(['b',w,h,d,r].join(':'),()=>roundBox(w,h,d,r));return part(p,g,m,x,y,z)
 }
 function ball(p,m,x,y,z,a,b=a,c=a,n=24){
  const g=cached('s'+n,()=>new T.SphereGeometry(1,n,Math.max(8,Math.round(n*.67))));
  const ob=part(p,g,m,x,y,z);ob.scale.set(a,b,c);return ob
 }
 function cylinder(p,m,x,y,z,r,h,axis='y',n=32,top=r){
  const g=cached(['c',r,h,top,n].join(':'),()=>new T.CylinderGeometry(top,r,h,n));
  const ob=part(p,g,m,x,y,z);if(axis==='x')ob.rotation.z=-PI/2;if(axis==='z')ob.rotation.x=PI/2;return ob
 }
 function hoop(p,m,x,y,z,r,wire,axis='z',n=40){
  const g=cached(['o',r,wire,n].join(':'),()=>new T.TorusGeometry(r,wire,8,n));
  const ob=part(p,g,m,x,y,z);if(axis==='x')ob.rotation.y=PI/2;if(axis==='y')ob.rotation.x=PI/2;return ob
 }
 function strut(p,m,a,b,r,n=10){
  const start=V(...a),v=V(...b).sub(start),c=start.addScaledVector(v,.5);
  const o=cylinder(p,m,c.x,c.y,c.z,r,v.length(),'y',n);o.quaternion.setFromUnitVectors(Y,v.normalize());return o
 }
 function pipe(p,m,points,r,n=24){
  const path=new T.CatmullRomCurve3(points.map(q=>V(...q)));
  return part(p,new T.TubeGeometry(path,n,r,7,false),m,0,0,0)
 }
 function plate(p,m,verts,z,depth,bevel=.025){
  const shape=new T.Shape(verts.map(q=>new T.Vector2(...q)));
  const geo=new T.ExtrudeGeometry(shape,{depth:depth-2*bevel,bevelEnabled:!!bevel,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2});
  return part(p,geo,m,0,0,z-depth/2+bevel)
 }
 function label(p,text,x,y,z,w,h,ang=0,color='#fcf9ed'){
  const tex=artwork(512,128,(ctx,W,H)=>{
   ctx.fillStyle=color;ctx.font='900 108px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.translate(W/2,H/2);ctx.scale((W-8)/ctx.measureText(text).width,1.4);ctx.fillText(text,0,4);
  });
  const m=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.16,depthWrite:false,side:T.FrontSide});
  const o=part(p,new T.PlaneGeometry(w,h),m,x,y,z);o.rotation.y=ang;return o
 }
 function band(p,x,y,z,w,h,d,axis='z',m=white){
  const o=node(p,x,y,z);if(axis==='x')o.rotation.y=PI/2;
  for(let i=0;i<3;i++)box(o,m,(i-1)*w/3,0,0,w*.17,h,d).rotation.z=-.38
 }
 // Merge the static pieces on each rigid link. Joints retain independent transforms.
 const links=[],base=[];
 function* bake(root){
  const linked=[],materials=new Map();
  function walk(o,M){
   o.updateMatrix();const a=M.clone().multiply(o.matrix);
   if(o.userData.joint){linked.push([o,a]);return}
   if(o.isMesh){if(!materials.has(o.material))materials.set(o.material,[]);materials.get(o.material).push([o.geometry,a])}
   for(const c of o.children)walk(c,a)
  }
  for(const c of root.children)walk(c,new T.Matrix4());
  root.clear();
  root.userData.meshes=[];links.push(root);
  for(const [m,items] of materials){
   let nv=0,ni=0;
   for(const [o] of items){nv+=o.attributes.position.count;ni+=o.index?o.index.count:o.attributes.position.count}
   const positions=new Float32Array(nv*3),normals=new Float32Array(nv*3),uv=new Float32Array(nv*2),ix=nv<65535?new Uint16Array(ni):new Uint32Array(ni);
   const a=V(),b=V();let off=0,f=0;
   for(const [o,M] of items){
    const N=new T.Matrix3().getNormalMatrix(M),v=o.attributes.position,normal=o.attributes.normal;
    for(let i=0;i<v.count;i++){
     a.fromBufferAttribute(v,i).applyMatrix4(M).toArray(positions,3*(i+off));
     b.fromBufferAttribute(normal,i).applyNormalMatrix(N).toArray(normals,3*(i+off))
    }
    if(o.attributes.uv)uv.set(o.attributes.uv.array,off*2);
    const id=o.index?o.index.array:null;
    for(let j=0;j<(id?id.length:v.count);j++)ix[f++]=off+(id?id[j]:j);
    off+=v.count;
   }
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.BufferAttribute(positions,3));geo.setAttribute('normal',new T.BufferAttribute(normals,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(new T.BufferAttribute(ix,1));
   const ob=part(root,geo,m,0,0,0);ob.castShadow=!m.map;ob.receiveShadow=true;
   ob.matrixAutoUpdate=false;ob.userData.finish=m;root.userData.meshes.push(ob);base.push(ob);
   yield
  }
  for(const [ob,M] of linked){M.decompose(ob.position,ob.quaternion,ob.scale);root.add(ob);yield* bake(ob)}
 }


 function rover(root){
  const wheels=[],arms=[];
  const body=node(root,0,0,0,true);
  // Recessed battery enclosure, bevelled armour, independently sprung wheel carriers.
  box(body,carbon,0,1.28,0,4.27,.54,2.02,.14);
  box(body,dark,0,1.55,0,4.62,.22,2.34,.08);
  const hull=[[-2.31,1.72],[-2.31,2.03],[-1.99,2.31],[1.78,2.31],[2.32,2.02],[2.32,1.73],[2.15,1.62],[-2.17,1.62]];
  plate(body,orange,hull,0,2.27,.065);
  box(body,carbon,-.08,2.34,0,3.67,.095,2.04,.045);
  box(body,cream,-.08,2.395,0,3.59,.055,1.97,.025);
  for(const side of double){
   const wall=node(body,0,0,0);wall.rotation.y=side===1?0:PI;
   box(wall,rust,-.12,1.974,1.136,2.95,.562,.028,.014);
   box(wall,orange,-.14,1.971,1.162,2.86,.504,.049,.023);
   box(wall,carbon,-1.23,1.969,1.194,.66,.397,.043,.021);
   for(let j=0;j<7;j++)box(wall,steel,-1.48+j*.084,1.965,1.22,.037,.302,.041).rotation.z=-.15;
   label(wall,'ARES',-.264,1.985,1.196,.88,.265);
   box(wall,cream,.475,1.978,1.192,.018,.314,.015);
   label(wall,'07',.894,1.982,1.199,.466,.331);
   for(const s of double){
    box(wall,carbon,s*1.652,1.96,1.143,.187,.583,.078,.034);
    for(const h of [1.8,2.13])cylinder(wall,silver,s*1.652,h,1.193,.047,.048,'z',6);
   }
   band(wall,1.954,1.922,1.14,.284,.207,.015);
   const z=side*1.57;
   for(let i=-1;i<2;i++){
    const x=1.985*i,carrier=node(root,x,.813,z,true),wheel=node(carrier,0,0,0,true);
    wheels.push({carrier,wheel,i,side});
    const out=node(wheel);if(side<0)out.rotation.y=PI;
    cylinder(out,tire,0,0,0,.737,.575,'z',48);
    for(const d of double)hoop(out,tire,0,0,d*.271,.638,.105,'z',52);
    for(let j=0;j<28;j++){
     const a=TAU*j/28,t=node(out,.739*cos(a),.739*sin(a),0);
     t.rotation.z=a;
     for(const s of double){
      const lugPart=box(t,lug,.017,0,s*.167,.103,.102,.345);
      lugPart.rotation.x=s*.32;
      box(t,tire,-.057,s*.027,s*.321,.16,.099,.066).rotation.x=s*.22
     }
    }
    cylinder(out,carbon,0,0,.336,.505,.074,'z',48);
    hoop(out,lug,0,0,.364,.566,.023);
    hoop(out,steel,0,0,.378,.456,.049);
    cylinder(out,dark,0,0,.38,.412,.028,'z');
    cylinder(out,orange,0,0,.395,.307,.094,'z',32,.287);
    for(let j=0;j<8;j++){
     const a=TAU*j/8;
     const spoke=box(out,steel,.347*cos(a),.347*sin(a),.407,.137,.068,.061);
     spoke.rotation.z=a;
     cylinder(out,carbon,.237*cos(a),.237*sin(a),.454,.038,.033,'z',6)
    }
    cylinder(out,silver,0,0,.457,.163,.064,'z',12);
    cylinder(out,carbon,0,0,.5,.113,.045,'z',8);
    cylinder(out,cream,0,0,.527,.049,.03,'z',8);
    const sign=i||-1;
    const pivot=x-.52*sign,axle=node(root,pivot,1.43,side*1.244,true);
    arms.push({axle,i,sign,side});
    cylinder(carrier,steel,0,0,-side*.32,.144,.52,'z',16);
    strut(axle,steel,[0,0,0],[.52*sign,-.62,0],.081);
    cylinder(axle,orange,0,0,0,.15,.14,'z',16);
    cylinder(axle,silver,0,0,side*.091,.074,.065,'z',6)
   }
  }
  for(const side of double){
   box(body,carbon,2.37,1.892,.737*side,.095,.302,.496,.046);
   box(body,white,2.427,1.904,.738*side,.045,.163,.355,.022);
   for(let j=-1;j<=1;j++)box(body,silver,2.452,1.904,.738*side+j*.107,.018,.152,.009);
   box(body,orange,2.205,1.335,.72*side,.25,.225,.253,.07);
   hoop(body,steel,2.387,1.297,.72*side,.134,.033);
   cylinder(body,carbon,-1.92,2.325,.815*side,.137,.107);
   cylinder(body,amber,-1.92,2.43,.815*side,.101,.115);
   const loop=side*.962;
   pipe(body,steel,[[-1.65,2.4,loop],[-1.58,2.56,loop],[.25,2.56,loop],[.32,2.4,loop]],.031);
  }
  box(body,dark,2.37,1.903,0,.064,.296,.86,.03);
  for(let i=-2;i<=2;i++)box(body,steel,2.408,1.903+i*.048,0,.035,.02,.758);
  box(body,carbon,2.342,1.545,0,.25,.147,2.108,.064);
  band(body,2.471,1.552,0,.433,.108,.014,'x',amber);
  // Solar bus and rear communications array.
  box(body,steel,-.407,2.451,.08,1.553,.094,1.443,.03);
  for(let i=0;i<6;i++)for(let j=0;j<4;j++)box(body,blue,-1.031+.247*i,2.504,-.428+.338*j,.23,.022,.323);
  for(let j=0;j<6;j++)box(body,silver,-1.031+.247*j,2.516,.08,.008,.009,1.334);
  cylinder(body,carbon,-1.428,2.545,-.515,.23,.282);
  cylinder(body,silver,-1.428,2.723,-.515,.157,.251);
  const dish=node(body,-1.446,2.821,-.515);dish.rotation.x=.74;dish.rotation.z=.54;
  const profile=[];for(let i=0;i<=10;i++)profile.push(new T.Vector2(i*.051,.222*(i/10)**2));
  part(dish,new T.LatheGeometry(profile,48),cream,0,0,0);hoop(dish,silver,0,.223,0,.511,.022,'y',48);
  for(let i=0;i<3;i++)strut(dish,steel,[.475*cos(i*TAU/3),.212,.475*sin(i*TAU/3)],[0,.484,0],.013);
  cylinder(dish,rust,0,.47,0,.082,.13,'y',16);
  cylinder(dish,cream,0,.556,0,.06,.05,'y',16);
  cylinder(body,carbon,-1.523,2.546,.652,.105,.289);
  cylinder(body,steel,-1.523,3.291,.652,.022,1.4,'y',12);
  for(const h of [2.842,3.682,3.947])cylinder(body,orange,-1.523,h,.652,.037,.074,'y',12);
  // Mast, cable loom, articulated stereo optics.
  const mast=node(body,1.115,2.426,0);
  cylinder(mast,carbon,0,.084,0,.409,.159);
  cylinder(mast,silver,0,.221,0,.303,.136);
  cylinder(mast,orange,0,.33,0,.267,.086);
  box(mast,cream,0,.823,0,.304,1.033,.32,.055);
  box(mast,steel,.102,.806,.167,.077,.91,.044);
  for(let j=0;j<3;j++)pipe(mast,j===1?orange:carbon,[[-.192,.265,.07*j],[-.291,.446,.07*j],[-.305,1.09,.07*j],[-.175,1.211,.07*j]],.028);
  cylinder(mast,carbon,0,1.208,0,.295,.167);
  cylinder(mast,steel,0,1.325,0,.251,.096);
  const pan=node(mast,0,1.389,0,true);
  box(pan,rust,0,.017,0,.435,.136,.938,.055);
  for(const side of double){
   box(pan,orange,0,.204,side*.404,.389,.427,.104,.048);
   cylinder(pan,carbon,0,.335,side*.47,.125,.089,'z',20);
  }
  const head=node(pan,0,.333,0,true);
  box(head,cream,.04,.091,0,.615,.605,1.252,.113);
  box(head,dark,.349,.084,0,.09,.472,1.13,.043);
  box(head,orange,.089,.37,0,.724,.112,1.28,.051);
  for(const side of double){
   const z=.302*side;
   cylinder(head,steel,.397,.088,z,.211,.092,'x',40);
   cylinder(head,carbon,.466,.088,z,.178,.118,'x',40);
   hoop(head,blue,.528,.088,z,.138,.024,'x');
   ball(head,glass,.525,.088,z,.043,.131,.131);
   cylinder(head,orange,.544,.088,z,.147,.016,'x',32);
   ball(head,glass,.553,.088,z,.032,.128,.128);
   ball(head,aqua,.584,.127,z-.042,.008,.026,.029,12);
   cylinder(head,steel,-.004,.096,.639*side,.174,.052,'z');
   cylinder(head,carbon,-.004,.096,.678*side,.123,.044,'z');
   cylinder(head,orange,-.004,.096,.705*side,.064,.031,'z')
  }
  box(head,cyan,.401,.104,0,.029,.214,.087,.014);
  for(let j=0;j<3;j++)box(head,aqua,.423,.032+j*.068,0,.026,.024,.059);
  return {root,wheels,arms,body,pan,head,yaw:.83,pitch:.375,margin:.895,shadow:[2.78,2.06],spots:wheels.map(w=>[w.i*1.985,w.side*1.57,.89,.465]),
   pose(t,on){
    const a=on?1:0;
    for(const {carrier,wheel,i,side} of wheels){
     carrier.position.y=.813+a*(.05+.05*sin(3.7*t+i*2+side));
     wheel.rotation.z=on?-t*1.54:0;
    }
    for(const {axle,i,sign,side} of arms)axle.rotation.z=a*sign*.105*sin(t*3.7+i*2+side);
    body.position.y=a*.048*sin(3.7*t);body.rotation.z=a*.039*sin(2.4*t);
    pan.rotation.y=-.575+a*.682*sin(t*1.19);
    head.rotation.z=.052+a*(.055+.174*sin(t*1.9))
   }}
 }


 function explorer(root){
  const fabric=mat(0xf67421,.67,.03),rib=mat(0x373d43,.79,.04),seal=mat(0x272e37,.56,.22);
  const visor=mat(0x101e33,.14,.63,1.05);
  function padded(p,m,x,y,z,w,h,d,e=.78){
   const front=p===head&&w>1;
   const geo=cached('pad'+e+'v'+front,()=>{
    const q=front?new T.SphereGeometry(1,72,48).rotateX(PI*.5):new T.SphereGeometry(1,48,32),v=q.attributes.position,n=q.attributes.normal;
    const power=(k,r)=>Math.sign(k)*Math.pow(abs(k),r);
    for(let i=0;i<v.count;i++){
     const a=V().fromBufferAttribute(v,i).toArray();
     v.setXYZ(i,...a.map(k=>power(k,e)));n.setXYZ(i,...V(...a.map(k=>power(k,2-e))).normalize().toArray())
    }
    return q
   });
   const o=part(p,geo,m,x,y,z);o.scale.set(w,h,d);return o
  }
  function cuff(p,m,y,r,h){return cylinder(p,m,0,y,0,r,h,'y',36)}
  // The pelvis carries both hip joints. The torso swings separately.
  const hips=node(root,0,1.445,0,true),body=node(hips,0,.112,0,true),head=node(body,0,2.27,.054,true);
  padded(hips,fabric,0,.094,0,.727,.387,.505);
  padded(body,fabric,0,.626,0,.743,.761,.529,.8);
  const pack=node(body,0,.827,-.635);
  box(pack,cream,0,0,0,1.513,1.852,.664,.197);
  box(pack,steel,0,.005,-.32,1.245,1.534,.106,.052);
  box(pack,white,0,.229,-.398,1.204,.995,.126,.059);
  label(pack,'ARES',0,.296,-.466,.828,.278,PI,'#35465a');
  box(pack,orange,0,-.318,-.4,1.132,.115,.105);
  for(let i=0;i<4;i++)box(pack,carbon,0,-.47-i*.06,-.394,.862,.035,.102);
  for(const d of double){
   const tank=node(pack,.785*d,.009,-.048);
   cylinder(tank,silver,0,0,0,.164,1.186);
   for(const k of double){
    ball(tank,cream,0,k*.584,0,.164,.162,.164);
    cuff(tank,steel,k*.45,.183,.103);cuff(tank,orange,k*.336,.178,.106);
   }
   box(tank,cream,0,0,0,.337,.491,.332,.14)
  }
  strut(pack,steel,[-.756,.697,-.092],[-.982,1.38,-.287],.031,14);
  strut(pack,orange,[-.971,1.337,-.272],[-1.008,1.448,-.303],.058,14);
  // Suit seams, harness and life-support console.
  padded(body,seal,0,.056,0,.752,.158,.513,.48);
  box(body,silver,0,.073,.546,.476,.246,.148,.055);
  box(body,carbon,0,.073,.634,.339,.122,.04,.02);
  band(body,0,.076,.658,.234,.072,.016,'z',amber);
  for(const side of double){
   const x=side*.422;
   box(body,cream,x,.19,.475,.236,.317,.172,.049);
   box(body,silver,x,.253,.585,.229,.083,.053,.022);
   pipe(body,cream,[[x*1.15,1.172,-.249],[x*1.17,1.263,.17],[x*1.23,1.045,.365],[x,.696,.458],[x,.283,.337]],.086);
   box(body,steel,side*.487,.942,.451,.209,.197,.101,.034);
   box(body,dark,side*.487,.942,.508,.153,.081,.022,.009);
   pipe(body,carbon,[[side*.425,.539,.52],[side*.673,.362,.537],[side*.724,.236,.229],[side*.766,.327,-.64]],.061);
   cylinder(body,silver,x,.563,.501,.096,.188,'x',8)
  }
  box(body,carbon,0,.694,.525,.849,.648,.223,.108);
  box(body,cream,0,.715,.603,.844,.612,.148,.068);
  box(body,blue,0,.811,.693,.638,.228,.048,.022);
  label(body,'07',-.171,.822,.726,.217,.147,0,'#e0f7fc');
  for(let j=0;j<3;j++)box(body,j===2?orange:aqua,.041+j*.085,.78,.723,.048,.051+j*.037,.026);
  for(let j=0;j<4;j++)box(body,[orange,steel,steel,amber][j],-.225+j*.147,.549,.694,.111,.089,.065,.024);
  cuff(body,cream,1.156,.624,.16);cuff(body,seal,1.252,.703,.14);
  hoop(body,silver,0,1.312,0,.706,.054,'y');
  // A convex visor set into an enamel shell, with two reflected highlights.
  padded(head,cream,0,.013,-.017,1.187,1.142,1.091,.91);
  padded(head,orange,0,.004,.279,1.179,1.032,.952,.868);
  padded(head,seal,0,-.016,.454,1.127,.906,.853,.75);
  padded(head,steel,0,-.021,.519,1.097,.868,.837,.75);
  padded(head,visor,0,-.027,.568,1.057,.833,.834,.75);
  for(const d of double){
   const ear=node(head,d*1.076,-.032,.035);
   for(const [off,r,h,m] of [[.044,.477,.207,seal],[.173,.428,.165,steel],[.274,.391,.131,cream],[.346,.299,.066,orange],[.387,.162,.048,steel],[.418,.074,.032,carbon]]){
    cylinder(ear,m,d*off,0,0,r,h,'x',40)
   }
   for(let j=0;j<4;j++)cylinder(ear,carbon,d*.378,.241*cos(j*PI/2),.241*sin(j*PI/2),.023,.036,'x',6);
   const eyep=padded(head,aqua,.339*d,-.046,1.386,.054,.158,.023,.764);
   eyep.rotation.y=.162*d
  }
  box(head,cream,0,.967,.269,.685,.267,.475,.112);
  box(head,carbon,0,.978,.529,.501,.168,.088,.041);
  box(head,white,0,.981,.582,.399,.079,.036,.016);
  for(const d of double)box(head,orange,.393*d,.952,.136,.065,.227,.591,.031).rotation.z=-.32*d;
  pipe(head,aqua,[[-.123,-.244,1.384],[0,-.283,1.38],[.123,-.244,1.384]],.017);
  const legs=[],arms=[];
  for(const side of double){
   const leg=node(hips,.371*side,0,0,true),knee=node(leg,0,-.593,0,true),boot=node(knee,0,-.563,0,true);
   legs.push({side,leg,knee,boot});
   padded(leg,fabric,0,-.262,0,.342,.381,.357);
   box(leg,rust,side*.266,-.274,.092,.17,.245,.311,.064);
   box(leg,orange,side*.294,-.248,.092,.177,.201,.311,.055);
   cuff(leg,cream,-.362,.335,.083);
   for(let j=0;j<3;j++)cuff(leg,j===1?rib:seal,-.469-j*.071,.325-j*.009,.067);
   ball(knee,seal,0,-.022,.003,.315,.211,.309);
   box(knee,cream,0,-.023,.295,.496,.349,.187,.093);
   box(knee,silver,0,-.014,.388,.294,.076,.022,.01);
   padded(knee,orange,0,-.301,-.01,.324,.316,.334);
   cuff(knee,steel,-.41,.335,.084);cuff(knee,cream,-.513,.345,.141);
   padded(boot,cream,0,-.047,.094,.344,.236,.482,.63);
   box(boot,seal,0,-.209,.102,.73,.161,1.01,.076);
   box(boot,steel,0,-.112,.394,.71,.149,.421,.067);
   box(boot,rib,0,-.101,.592,.521,.099,.058,.027);
   for(let j=-2;j<=2;j++)box(boot,carbon,0,-.28,j*.178+.098,.642,.041,.112);
   const upper=node(body,side*.74,.972,.033,true),lower=node(upper,0,-.687,0,true),hand=node(lower,0,-.554,0,true);
   arms.push({upper,lower,hand,side});
   padded(upper,fabric,0,-.268,0,.303,.48,.311);
   padded(upper,cream,0,-.056,0,.345,.314,.356);
   cuff(upper,orange,-.185,.343,.075);
   cylinder(upper,blue,side*.328,-.022,0,.157,.048,'x',36);
   cylinder(upper,amber,side*.354,-.022,0,.107,.024,'x',36);
   for(let j=0;j<3;j++)cuff(upper,rib,-.534-j*.063,.264,.056);
   ball(lower,seal,0,0,0,.266,.236,.271);
   padded(lower,fabric,0,-.241,0,.271,.316,.286);
   cuff(lower,cream,-.339,.284,.107);cuff(lower,steel,-.455,.257,.102);cuff(lower,seal,-.526,.229,.056);
   padded(hand,cream,0,-.106,0,.237,.212,.235);
   padded(hand,carbon,0,-.257,.025,.211,.167,.214);
   for(let j=0;j<4;j++)ball(hand,cream,-side*.028,-.285,-.13+j*.092,.186,.134,.056,14);
   ball(hand,cream,-side*.142,-.131,.178,.121,.163,.118,16)
  }
  return {feet:legs.map(v=>v.boot),yaw:.531,pitch:.183,margin:.89,shadow:[1.512,.994],spots:[[-.38,.096,.69,.759],[.38,.096,.69,.759]],
   pose(t,on){
    const a=on?1:0,phi=t*3.95;
    hips.position.y=on?1.355+.076*sin(phi)**2:1.462;
    hips.position.x=a*.071*sin(phi);
    body.rotation.y=.026+a*.123*sin(phi);
    head.rotation.y=.104+a*(.117+.221*sin(1.81*t));
    head.rotation.z=-.041+a*.053*cos(phi);
    for(const {leg,knee,boot,side} of legs){
     const q=phi+(side===1?0:PI);
     // Sagittal two-link IK. The support foot stays on the ground throughout stance.
     const step=.413*cos(q),height=hips.position.y-.302-.205*max(0,-sin(q));
     const angle=Math.acos(max(-1,min(1,(step*step+height*height-.593**2-.563**2)/(2*.593*.563))));
     leg.rotation.z=side*.058;
     leg.rotation.x=on?-Math.atan2(step,height)-Math.atan2(.563*sin(angle),.593+.563*cos(angle)):-.059;
     knee.rotation.x=on?angle:.121;
     boot.rotation.x=-leg.rotation.x-knee.rotation.x;
     boot.rotation.z=-leg.rotation.z;boot.rotation.y=side*.132
    }
    for(const {upper,lower,hand,side} of arms){
     const wave=side===1?a*(.5+.5*cos(t*1.41)):0;
     upper.rotation.z=side*(.195+.099*(side===1?1:.15)+.165*a+wave*1.16);
     upper.rotation.x=.072+a*.395*side*cos(phi)*(1-wave);
     lower.rotation.x=-.378-.199*a;
     lower.rotation.z=side*(-.103+wave*1.12);
     hand.rotation.z=side*.114+wave*.355*sin(7.4*t)
    }
   }}
 }


 function outpost(root){
  const coral=mat(0xb16241,.97,.01),cliff=mat(0x785044,.98,.01),shadowRock=mat(0x4d3f3a,1,.01);
  const sand=mat(0xca8762,.96,.02),blush=mat(0xab6549,.96,.01),rock=mat(0x95604a,.96,.01);
  const pane=mat(0x214356,.22,.48,1.28);
  let seed=5189;
  function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  // A continuous faceted, stratified butte. All tiers share the same rim vertices.
  const rim=[[-3.42,-.85],[-3.27,.33],[-2.77,1.39],[-2.37,2.32],[-1.18,2.53],[-.25,2.97],[.88,2.75],[1.97,2.67],[2.7,1.76],[3.52,.63],[3.18,-.73],[2.58,-2.03],[1.27,-2.54],[.43,-2.76],[-.86,-2.57],[-2.24,-2.34],[-2.92,-1.84]];
  const layers=[[0,.798],[.323,.924],[.579,.98],[.718,1],[.934,.974],[1,.914]].map(([y,s],j)=>
   rim.map(([x,z],i)=>[x*s+(j===5?0:.167*(random()-.5)),y+(j===5||!j?0:.142*(random()-.5)),z*s+(j===5?0:.154*(random()-.5))]));
  function tri(p,m,a,b,c){
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));geo.computeVertexNormals();
   part(p,geo,m,0,0,0)
  }
  for(let i=0;i<rim.length;i++){
   const j=(i+1)%rim.length;
   for(let h=0;h<5;h++){
    const a=layers[h][i],b=layers[h][j],c=layers[h+1][j],d=layers[h+1][i],m=[cliff,rock,coral,blush,sand][h];
    tri(root,m,b,a,c);tri(root,h===0?shadowRock:m,c,a,d)
   }
   tri(root,sand,[0,1,0],layers[5][i],layers[5][j]);tri(root,cliff,[0,0,0],layers[0][j],layers[0][i])
  }
  function boulder(x,z,w,h,d,m){
   const geo=new T.DodecahedronGeometry(1,0),pos=geo.attributes.position,spin=random()*TAU;
   for(let i=0;i<pos.count;i++){
    const v=V().fromBufferAttribute(pos,i);
    const l=.94+.1*sin(5*v.x+8*v.y+3*v.z+spin),k=1-.241*v.y;
    pos.setXYZ(i,(v.x*l*k-.2*v.y)*w,max(v.y*l*h,-1-.151*h),v.z*l*k*d)
   }
   geo.computeVertexNormals();
   const stone=part(root,geo,m,x,1+.151*h,z);
   stone.rotation.y=random()*.8-.4
  }
  for(const args of [[-2.24,-1.28,.854,2.47,.839,rock],[-1.53,-1.875,.735,2.98,.63,blush],[-2.765,-.522,.694,2.032,.745,coral],[-.522,-1.811,.68,1.352,.814,cliff],[1.85,-1.834,.701,2.04,.711,rock],[2.424,-1.22,.578,1.237,.659,coral],[2.555,-.83,.497,.562,.442,blush],[-2.579,.801,.521,.514,.45,rock],[-2.034,1.542,.57,.719,.414,coral],[-1.502,1.919,.529,.324,.376,blush],[1.861,1.955,.341,.436,.325,coral]])boulder(...args);
  for(let i=0;i<92;i++){
   const a=random()*TAU,r=.706+.25*random(),x=3.13*cos(a)*r,z=2.552*sin(a)*r;
   if(x>-.65&&x<1.17&&z>0)continue;
   const h=.048+.143*random()**2;
   boulder(x,z,h*1.21,h*.78,h,[rock,blush,cliff,coral][i%4])
  }
  // Main habitat on a raised service foundation. The doorway is an actual recess.
  const base=node(root,.126,1,-.405);
  box(base,carbon,0,.207,0,3.14,.413,2.47,.166);
  box(base,steel,0,.404,0,3.282,.192,2.615,.086);
  box(base,cream,0,1.404,-.197,3.032,1.928,2.011,.234);
  box(base,white,0,2.095,0,3.126,.687,2.447,.189);
  box(base,orange,0,2.31,0,3.227,.433,2.552,.137);
  box(base,cream,0,2.612,0,3.163,.226,2.486,.101);
  box(base,steel,0,2.739,0,2.816,.132,2.199,.062);
  for(const side of double){
   box(base,cream,1.122*side,1.209,1.015,.843,1.63,.451,.088);
   box(base,orange,1.376*side,.751,1.256,.268,.475,.079,.035);
   for(let j=0;j<4;j++)box(base,carbon,side*1.139,1.122+j*.094,1.25,.474,.051,.035);
   box(base,carbon,1.57*side,1.572,-.012,.174,.712,2.089,.083);
   for(let j=-1;j<=1;j++){
    box(base,pane,side*1.674,1.579,j*.648,.083,.526,.58,.04);
    box(base,cyan,side*1.721,1.391,j*.648,.025,.039,.427)
   }
   box(base,orange,side*1.582,.783,-.027,.129,.437,1.887,.058);
   box(base,cream,side*1.674,.781,-.103,.115,.345,1.198,.039);
   for(let j=0;j<8;j++)box(base,steel,side*1.74,.774,-.541+j*.12,.025,.227,.05);
   pipe(base,silver,[[side*1.156,.34,-1.19],[side*1.462,.559,-1.26],[side*1.461,1.783,-1.261],[side*1.309,2.113,-1.21]],.069)
  }
  label(base,'ARES   07',0,2.313,1.281,1.414,.246);
  band(base,1.628,2.301,.548,.572,.222,.036,'x');
  const doors=[];
  box(base,dark,0,1.172,.831,1.512,1.572,.054);
  box(base,blue,0,1.383,.872,.732,.652,.027);
  for(let j=-2;j<=2;j++)box(base,aqua,0,1.391+j*.088,.894,.473,.021,.011);
  for(const s of double){
   const door=node(base,s*.347,1.193,1.023,true);doors.push({door,s});
   box(door,orange,0,0,0,.691,1.423,.105,.044);
   box(door,rust,s*.054,0,.068,.172,1.355,.033,.016);
   box(door,blue,0,.235,.097,.448,.403,.063,.028);
   box(door,pane,0,.231,.134,.341,.287,.023);
   box(door,white,0,-.279,.117,.646,.101,.043);
   box(door,carbon,-s*.248,-.129,.154,.085,.274,.079,.027);
   box(base,carbon,s*.731,1.147,1.238,.134,1.413,.21,.064);
   box(base,amber,s*.731,1.521,1.355,.048,.292,.053,.023);
   box(base,cream,1.126*s,1.706,1.24,.443,.355,.128,.035);
   box(base,blue,s*1.126,1.722,1.318,.35,.21,.053,.023);
   box(base,aqua,s*1.126,1.711,1.353,.252,.069,.034)
  }
  box(base,carbon,0,1.939,1.214,1.576,.269,.22,.073);
  box(base,white,0,1.976,1.319,1.32,.072,.054,.022);
  box(base,carbon,0,.41,1.642,1.721,.15,1.013,.059);
  for(let i=0;i<6;i++)box(base,steel,0,.498,1.31+i*.148,1.595,.041,.118);
  for(let i=0;i<4;i++){
   box(base,carbon,0,.347-i*.112,2.159+.19*i,1.316,.134,.231,.027);
   box(base,silver,0,.417-i*.112,2.168+.19*i,1.376,.049,.201);
   box(base,orange,0,.384-i*.112,2.273+.19*i,1.278,.051,.034)
  }
  for(const s of double){
   const x=s*.716;
   for(const z of [1.441,2.028])strut(base,steel,[x,.421,z],[x,.86,z],.032);
   strut(base,steel,[x,.083,2.681],[x,.489,2.681],.031);
   pipe(base,orange,[[x,.869,1.312],[x,.899,1.934],[x,.847,2.144],[x,.482,2.706]],.039)
  }
  // Service side. The heat exchanger sits between the vertical utility runs.
  const service=node(base,0,0,-1.226);service.rotation.y=PI;
  box(service,carbon,0,1.205,.022,2.166,1.219,.158,.077);
  for(const sign of double){
   box(service,cream,sign*.52,1.194,.11,.964,1.091,.111,.05);
   box(service,steel,sign*.52,1.359,.173,.779,.523,.058,.027);
   for(let i=0;i<5;i++)box(service,carbon,sign*.52,1.19+i*.079,.211,.693,.042,.039);
   box(service,orange,sign*.52,.912,.178,.772,.211,.071,.033);
   band(service,sign*.52,.903,.22,.352,.127,.014)
  }
  box(service,cream,0,1.925,.073,1.778,.147,.166,.058);
  for(let i=-1;i<=1;i++)box(service,blue,i*.414,2.314,.059,.265,.172,.079,.039);
  // Pressure vessel, inspection ladder, external coolant plumbing.
  const tank=node(root,-1.821,.992,.355);
  cylinder(tank,cream,0,.843,0,.599,1.594,'y',32);
  ball(tank,cream,0,1.637,0,.594,.322,.594);
  for(let i=0;i<3;i++)cylinder(tank,i===1?orange:steel,0,.24+.595*i,0,.624,i===1?.245:.076);
  for(const x of [-.189,.189])strut(tank,carbon,[x,.024,.615],[x,1.744,.615],.025);
  for(let j=0;j<9;j++)strut(tank,silver,[-.19,.194*j+.134,.626],[.19,.194*j+.134,.626],.023);
  for(let j=0;j<2;j++)pipe(tank,j?orange:steel,[[.027,1.919,-.204*j],[.145,2.242,-.198*j],[.558,2.266,-.198*j],[.756,2.26,-.198*j]],.053);
  for(const d of double){
   box(base,cream,.17,2.841,d*.701,1.231,.164,.524,.063);
   for(let i=0;i<7;i++)box(base,steel,-.298+i*.144,2.929,d*.701,.08,.022,.387);
  }
  // Rotating tracking antenna and a smaller instrument mast.
  cylinder(base,carbon,.694,2.921,.061,.359,.366);
  cylinder(base,cream,.694,3.167,.061,.281,.284);
  cylinder(base,orange,.694,3.328,.061,.323,.115);
  const tracking=node(base,.694,3.416,.061,true),dish=node(tracking,0,.438,0);
  strut(tracking,steel,[0,-.04,-.14],[0,.39,-.05],.075,16);
  dish.rotation.x=.928;
  const profile=[];for(let i=0;i<=12;i++)profile.push(new T.Vector2(i*.066,.285*(i/12)**2));
  part(dish,new T.LatheGeometry(profile,56),white,0,0,0);
  hoop(dish,orange,0,.285,0,.797,.028,'y',56);
  for(let j=0;j<3;j++){
   const a=TAU*j/3;
   strut(dish,steel,[.754*sin(a),.256,.754*cos(a)],[0,.606,0],.019)
  }
  cylinder(dish,orange,0,.586,0,.107,.218);
  cylinder(dish,carbon,0,.697,0,.088,.072);
  const mast=node(base,-.969,2.792,.477);
  cylinder(mast,steel,0,.778,0,.048,1.584);
  cylinder(mast,white,0,.156,0,.208,.32);
  for(let i=0;i<4;i++)cylinder(mast,orange,0,.336+i*.272,0,.065,.134);
  for(const s of double)strut(mast,silver,[s*.268,0,-.285],[0,.936,0],.026);
  cylinder(mast,carbon,0,1.531,0,.124,.223);
  cylinder(mast,amber,0,1.69,0,.092,.157);
  box(mast,silver,0,1.169,0,.645,.074,.09);
  for(const x of [-.267,.267])box(mast,orange,x,1.244,0,.118,.151,.092);
  // Freestanding photovoltaic panels and shielded utility cable.
  for(const z of [-.22,.898]){
   const stand=node(root,2.321,1.386,z);
   cylinder(stand,steel,0,-.17,0,.069,.424);
   cylinder(stand,carbon,0,-.335,0,.226,.145);
   const panel=node(stand,0,.121,0);panel.rotation.z=-.501;
   box(panel,silver,0,0,0,1.239,.097,.963,.039);
   for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(panel,blue,-.448+i*.296,.064,-.302+.302*j,.273,.052,.283)
  }
  pipe(root,carbon,[[1.634,1.33,-.522],[1.789,1.117,-.258],[2.277,1.055,-.216],[2.378,1.022,.874]],.029);
  return {yaw:.565,pitch:.372,margin:.886,shadow:[3.806,3.021],spots:[[0,0,3.582,2.689]],
   pose(t,on){
    tracking.rotation.y=.324+(on?t*1.385:0);
    for(const {door,s} of doors)door.position.x=s*(.347+(on?.648*(.5-.5*cos(1.651*t))**.76:0))
   }}
 }


 if(!container){
  const obj=rover(new T.Group());for(const _ of bake(obj.root)){}obj.pose(0,false);obj.root.updateMatrixWorld(true);
  return obj;
 }


 // Offline Canvas2D path for WebGL-disabled machines. Reuse the same rigid links,
 // projected triangles and sampled vertices. A depth buffer removes hidden lines.
 function software(){
  const w=holder.width,h=holder.height,ctx=pen;
  cam.updateMatrixWorld();obj.root.updateMatrixWorld(true);
  const sceneToScreen=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  const zbuf=new Float32Array(w*h).fill(Infinity),im=ctx.createImageData(w,h),rgb=im.data;
  const p=V(),q=V(),color=new T.Color();
  function projection(o){
   const M=new T.Matrix4().multiplyMatrices(sceneToScreen,o.matrixWorld),geom=o.geometry,v=geom.attributes.position;
   const p3=new Float32Array(v.count*3);
   for(let j=0;j<v.count;j++){
    p.fromBufferAttribute(v,j).applyMatrix4(M);p3[j*3]=(1+p.x)*w/2;p3[j*3+1]=(1-p.y)*h/2;p3[j*3+2]=p.z;
   }
   return p3
  }
  const L=V(-.416,.807,.483).normalize(),H=V().subVectors(cam.position,obj.target).normalize().add(L).normalize();
  for(const mesh of obj.base){
   if(!mesh.visible)continue;
   const finish=mesh.userData.finish;
   const g=mesh.geometry,id=g.index.array,uv=g.attributes.uv;
   const flat=stage===1,normal=g.attributes.normal,nmat=new T.Matrix3().getNormalMatrix(mesh.matrixWorld);
   const xy=projection(mesh),tone=new Float32Array(normal.count);
   const tex=finish.map&&finish.map.image;
   if(tex&&!mesh.userData.alpha)mesh.userData.alpha=tex.getContext('2d').getImageData(0,0,tex.width,tex.height).data;
   const image=mesh.userData.alpha;
   color.copy(flat?lineFill.color:finish.color).convertLinearToSRGB();
   if(!flat&&!tex&&stage>1)for(let j=0;j<normal.count;j++){
    q.fromBufferAttribute(normal,j).applyNormalMatrix(nmat);const diffuse=max(0,q.dot(L));
    tone[j]=.603+.425*diffuse+.084*q.y+.14*max(0,q.x)+(.39-finish.roughness*.345)*Math.pow(max(0,q.dot(H)),16)
   }
   for(let k=0;k<id.length;k+=3){
    const i=id[k]*3,j=id[k+1]*3,l=id[k+2]*3;
    const x=xy[i],y=xy[i+1],z=xy[i+2],u=xy[j]-x,v=xy[j+1]-y,dz=xy[j+2]-z,a=xy[l]-x,b=xy[l+1]-y,ez=xy[l+2]-z;
    const det=u*b-v*a;
    if(abs(det)<.000001)continue;
    const x0=max(0,Math.floor(x+min(0,u,a))),x1=min(w-1,Math.ceil(x+max(0,u,a)));
    const y0=max(0,Math.floor(y+min(0,v,b))),y1=min(h-1,Math.ceil(y+max(0,v,b)));
    const I=1/det;
    for(let py=y0;py<=y1;py++){
     const fy=py+.5-y;
     for(let px=x0;px<=x1;px++){
      const fx=px+.5-x,r=(fx*b-fy*a)*I,s=(fy*u-fx*v)*I;
      if(r<0||s<0||r+s>1.000001)continue;
      const idx=py*w+px,depth=z+dz*r+ez*s;
      if(depth>=zbuf[idx])continue;
      if(tex){
       const tx=Math.floor((uv.getX(id[k])*(1-r-s)+uv.getX(id[k+1])*r+uv.getX(id[k+2])*s)*tex.width);
       const ty=Math.floor((1-uv.getY(id[k])*(1-r-s)-uv.getY(id[k+1])*r-uv.getY(id[k+2])*s)*tex.height);
       if(image[(ty*tex.width+tx)*4+3]<128)continue
      }
      zbuf[idx]=depth;if(stage===0)continue;
      const light=flat||tex?1:(tone[id[k]]*(1-r-s)+tone[id[k+1]]*r+tone[id[k+2]]*s);
      const n=idx*4;
      rgb[n]=255*light*color.r;rgb[n+1]=255*light*color.g;rgb[n+2]=255*light*color.b;rgb[n+3]=255
     }
    }
   }
  }
  function dot(x,y,z,c,r){
   const i=x|0,j=y|0;
   if(i<0||i>=w-1||j<0||j>=h-1||z>zbuf[j*w+i]+.00114)return;
   for(let dy=0;dy<=r;dy++)for(let dx=0;dx<=r;dx++){
    const n=((j+dy)*w+i+dx)*4;
    rgb[n]=c.r*255;rgb[n+1]=c.g*255;rgb[n+2]=c.b*255;rgb[n+3]=255
   }
  }
  if(stage===0)for(const link of obj.links){
   const cloud=link.userData.cloud;if(!cloud)continue;
   const C=cloud.geometry.attributes.color,pts=projection(cloud);
   for(let i=0;i<pts.length;i+=3)dot(pts[i],pts[i+1],pts[i+2],color.fromBufferAttribute(C,i/3).convertLinearToSRGB(),1)
  }
  if(stage===1)for(const ob of obj.base){
   const lines=ob.userData.edges;if(!lines)continue;
   const xy=projection(lines);color.copy(lines.material.color).convertLinearToSRGB();
   for(let i=0;i<xy.length;i+=6){
    const dx=xy[i+3]-xy[i],dy=xy[i+4]-xy[i+1],dz=xy[i+5]-xy[i+2],steps=max(1,Math.ceil(max(abs(dx),abs(dy))));
    for(let a=0;a<=steps;a++){const u=a/steps;dot(xy[i]+u*dx,xy[i+1]+u*dy,xy[i+2]+u*dz,color,0)}
   }
  }
  ctx.putImageData(im,0,0);
  if(stage!==0){
   const center=V().applyMatrix4(sceneToScreen),sz=w/(cam.right-cam.left),r=obj.shadow[0]*sz;
   ctx.save();ctx.globalCompositeOperation='destination-over';ctx.globalAlpha=.26;
   ctx.drawImage(shadeTex.image,(center.x+1)*w/2-r,(1-center.y)*h/2-r*.285,2*r,.57*r);ctx.restore()
  }
 }


 let fitDirty=true,revision=0,pending=null,compiling=false,warmed=false,waitForDetails=false;
 let asset=0,stage=2,obj=null,shades=[],visible=true,paused=!!g.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 let yaw=0,pitch=0,spin=0,clock=0,width=0,height=0,ratio=1,dirty=true,drag=null,request=0,last=0;
 const depthFill=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:3});
 const models=[], lineFill=new T.MeshBasicMaterial({color:0xf6f7f3,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1.35,polygonOffsetUnits:2});
 const ground=new T.Mesh(new T.PlaneGeometry(70,70),new T.ShadowMaterial({color:0x48433b,opacity:.036}));
 ground.rotation.x=-PI/2;ground.position.y=-.013;ground.receiveShadow=true;scene.add(ground);
 const shadeTex=artwork(128,128,(ctx,w,h)=>{
  const a=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [p,o] of [[0,1],[.37,.82],[.68,.32],[.83,.1],[1,0]])a.addColorStop(p,'rgba(37,29,19,'+o+')');
  ctx.fillStyle=a;ctx.fillRect(0,0,128,128)
 });
 function shadow(x,z,w,h,opacity){
  const ob=new T.Mesh(new T.PlaneGeometry(w*2,h*2),new T.MeshBasicMaterial({map:shadeTex,transparent:true,opacity,depthWrite:false}));
  ob.rotation.x=-PI/2;ob.position.set(x,.003,z);scene.add(ob);shades.push(ob)
 }
 const lineMat=[0x2f4651,0xce581d,0x5a8490].map(color=>new T.LineBasicMaterial({color}));
 function pointSet(link,rate){
  let rnd=35803;const random=()=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return rnd/4294967296};
  const p=[],cs=[],a=V(),b=V(),c=V(),ab=V();
  for(const ob of link.userData.meshes){
   const m=ob.userData.finish;if(m.map)continue;
   const color=m.color.clone();if(color.g>.45&&color.b>.42)color.set(0x52717d);
   const geo=ob.geometry, ix=geo.index.array,v=geo.attributes.position;
   for(let j=0;j<ix.length;j+=3){
    a.fromBufferAttribute(v,ix[j]);b.fromBufferAttribute(v,ix[j+1]).sub(a);c.fromBufferAttribute(v,ix[j+2]).sub(a);
    const num=Math.floor(ab.crossVectors(b,c).length()*.5*rate+random());
    for(let t=0;t<num;t++){
     let u=random(),w=random();if(u+w>1){u=1-u;w=1-w}
     p.push(a.x+b.x*u+c.x*w,a.y+b.y*u+c.y*w,a.z+b.z*u+c.z*w);
     const f=.62+.38*random();cs.push(color.r*f,color.g*f,color.b*f)
    }
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(cs,3));
  const pc=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:1.8,sizeAttenuation:false}));
  pc.material.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n gl_Position.z -= 0.00077*gl_Position.w;')};
  pc.frustumCulled=false;link.add(pc);link.userData.cloud=pc
 }
 // Sample the pose once. Keep a packed copy for camera fitting on drag.
 function frame(model){
  let count=0;
  const step=n=>max(1,Math.floor(n/850));
  for(const ob of model.base){
   const n=ob.geometry.attributes.position.count;count+=Math.ceil(n/step(n))
  }
  const points=new Float64Array(count*3),p=V();let at=0;
  for(const ob of model.base){
   const attr=ob.geometry.attributes.position,stride=step(attr.count);
   for(let i=0;i<attr.count;i+=stride){
    p.fromBufferAttribute(attr,i).applyMatrix4(ob.matrixWorld).toArray(points,at);at+=3
   }
  }
  return points
 }
 function reframe(){
  fitDirty=false;
  const h=V(cos(yaw),0,-sin(yaw)),v=V(-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch));
  let lo=1e5,hi=-lo,b=lo,t=-lo;
  const p=obj.points;
  for(let i=0;i<p.length;i+=3){
   const a=p[i]*h.x+p[i+2]*h.z,q=p[i]*v.x+p[i+1]*v.y+p[i+2]*v.z;
   lo=min(lo,a);hi=max(hi,a);b=min(b,q);t=max(t,q)
  }
  const aspect=width/height,H=max(t-b,(hi-lo)/aspect)/obj.margin,W=H*aspect;
  obj.target=h.multiplyScalar((lo+hi)/2).addScaledVector(v,(t+b)/2);
  const depth=V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw));
  obj.target.addScaledVector(depth,obj.center.dot(depth));
  Object.assign(cam,{left:-W/2,right:W/2,top:H/2,bottom:-H/2});cam.updateProjectionMatrix()
 }
 // Equivalent to THREE.EdgesGeometry on the baked, indexed meshes.
 // Weld once per vertex at 1e-4, then pair directed edges by integer IDs
 // instead of allocating strings and Vector3s for every triangle edge.
 function outline(geo,angle){
  const v=geo.attributes.position,ix=geo.index.array,ids=new Uint32Array(v.count);
  const verts=new Map(),edges=new Map(),out=[],limit=cos(angle*PI/180);
  for(let i=0;i<v.count;i++){
   const x=Math.round(v.getX(i)*1e4),y=Math.round(v.getY(i)*1e4),z=Math.round(v.getZ(i)*1e4);
   const key=max(abs(x),abs(y),abs(z))<65536?(x*131072+y)*131072+z:x+','+y+','+z;
   let id=verts.get(key);if(id===undefined){id=verts.size;verts.set(key,id)}
   ids[i]=id
  }
  const a=V(),b=V(),c=V(),n=V(),normals=new Float64Array(ix.length);
  function emit(i,j){out.push(v.getX(i),v.getY(i),v.getZ(i),v.getX(j),v.getY(j),v.getZ(j))}
  const next=k=>k%3===2?k-2:k+1;
  for(let i=0;i<ix.length;i+=3){
   const u=ix[i],w=ix[i+1],z=ix[i+2];
   if(ids[u]===ids[w]||ids[w]===ids[z]||ids[z]===ids[u])continue;
   T.Triangle.getNormal(a.fromBufferAttribute(v,u),b.fromBufferAttribute(v,w),c.fromBufferAttribute(v,z),n).toArray(normals,i);
   for(let k=i;k<i+3;k++){
    const from=ix[k],to=ix[next(k)],x=ids[from],y=ids[to],opposite=y*verts.size+x;
    const prev=edges.get(opposite);
    if(prev>=0){
     const j=prev-prev%3;
     if(n.x*normals[j]+n.y*normals[j+1]+n.z*normals[j+2]<=limit)emit(from,to);
     edges.set(opposite,-1)
    }else{
     const key=x*verts.size+y;if(!edges.has(key))edges.set(key,k)
    }
   }
  }
  for(const k of edges.values())if(k>=0)emit(ix[k],ix[next(k)]);
  return new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(out,3))
 }
 const yieldTask=()=>g.scheduler?.yield?.()||new Promise(resolve=>setTimeout(resolve,0));
 async function addDetails(id,model,mode){
  let start=performance.now();
  for(const link of model.links){
   if(mode===0&&!link.userData.cloud)pointSet(link,[323,626,321][asset]);
   if(mode===1)for(const ob of link.userData.meshes){
    const m=ob.userData.finish;
    if(m.map||ob.userData.edges)continue;
    const type=m===orange||m===rust?1:m===glass||m===blue?2:0;
    const lines=new T.LineSegments(outline(ob.geometry,asset===1?3.7:12),lineMat[type]);
    lines.matrixAutoUpdate=false;link.add(lines);ob.userData.edges=lines;
    if(performance.now()-start>=5){
     invalidate();await yieldTask();if(id!==revision)return;
     start=performance.now()
    }
   }
   if(mode===0&&performance.now()-start>=5){
    invalidate();await yieldTask();if(id!==revision)return;
    start=performance.now()
   }
  }
  waitForDetails=false;invalidate()
 }
 function visualize(){
  revision++;
  // The software renderer rasterizes the full scene on the CPU. Only draw
  // once the point cloud or outlines are complete on that path.
  waitForDetails=!gl&&stage<2;
  for(const link of obj.links){
   if(link.userData.cloud)link.userData.cloud.visible=stage===0;
   for(const ob of link.userData.meshes){
    const m=ob.userData.finish;
    ob.visible=stage>=2||!m.map;
    ob.renderOrder=stage===0?-1:0;
    ob.material=stage===0?depthFill:stage===1?lineFill:m;
    if(ob.userData.edges)ob.userData.edges.visible=stage===1
   }
  }
  ground.visible=stage>=2;shades.forEach(o=>o.visible=stage>=1);
  if(gl){gl.shadowMap.enabled=stage>=2;gl.shadowMap.needsUpdate=stage>=2}
  if(stage<2)addDetails(revision,obj,stage)
 }
 // Assemble the next asset off-scene. Slicing at material boundaries
 // keeps scrolling responsive and lets a newer selection cancel this job.
 async function assemble(job){
  await yieldTask();if(pending!==job)return;
  const root=new T.Group(),data=[rover,explorer,outpost][job.k](root);
  await yieldTask();if(pending!==job)return;
  links.length=0;base.length=0;
  let start=performance.now();
  for(const _ of bake(root)){
   if(performance.now()-start<5)continue;
   await yieldTask();if(pending!==job)return;
   start=performance.now()
  }
  const model=Object.assign(data,{root,links:links.slice(),base:base.slice()});
  model.pose(0,false);root.updateMatrixWorld(true);
  model.center=new T.Box3().setFromObject(root).getCenter(V());model.points=frame(model);
  scene.add(root);models[job.k]=model;
  set(job.k,job.s)
 }
 async function warm(model){
  warmed=true;compiling=true;
  try{await gl.compileAsync(model.root,cam,scene)}
  catch(e){console.warn('Compiling materials on first render.',e)}
  finally{compiling=false;invalidate()}
 }
 function set(k=asset,s=stage){
  k=min(2,max(0,k|0));s=min(3,max(0,s|0));
  if(!models[k]){
   if(pending?.k===k)pending.s=s;
   else{pending={k,s};assemble(pending)}
   return
  }
  pending=null;
  if(!obj||asset!==k){
   if(obj)obj.root.visible=false;
   for(const sh of shades){scene.remove(sh);sh.geometry.dispose();sh.material.dispose()}shades=[];
   asset=k;
   obj=models[k];obj.root.visible=true;
   shadow(0,0,...obj.shadow,.22);
   for(const [x,z,w,h] of obj.spots)shadow(x,z,w,h,.36);
   yaw=obj.yaw;pitch=obj.pitch;spin=0;drag=null;fitDirty=true
  }
  stage=s;clock=0;obj.pose(0,stage===3);visualize();
  if(!warmed&&gl?.compileAsync&&stage>=2)warm(obj);
  invalidate()
 }
 function reset(){if(!obj)return;drag=null;spin=0;clock=0;yaw=obj.yaw;pitch=obj.pitch;fitDirty=true;invalidate()}
 function pause(flag){if(paused===!!flag)return;paused=!!flag;last=0;invalidate()}
 function resize(){
  const w=max(1,holder.clientWidth),h=max(1,holder.clientHeight);
  const dpr=min(max(gl?1.3:1,g.devicePixelRatio||1),gl?1.86:1.15,Math.sqrt(1350000/(w*h)));
  if(w===width&&h===height&&dpr===ratio)return;
  width=w;height=h;ratio=dpr;
  if(gl)gl.setDrawingBufferSize(w,h,ratio);
  else{holder.width=Math.round(w*ratio);holder.height=Math.round(h*ratio)}
  fitDirty=true;invalidate()
 }
 function draw(){
  if(fitDirty)reframe();
  const a=yaw+.119*sin(spin),c=cos(pitch);
  cam.position.set(sin(a)*c,sin(pitch),cos(a)*c).multiplyScalar(18).add(obj.target);cam.lookAt(obj.target);
  if(stage===3){obj.pose(clock,true);if(gl)gl.shadowMap.needsUpdate=true}
  if(obj.feet)obj.feet.forEach((f,i)=>{const pos=f.getWorldPosition(V());shades[i+1].position.set(pos.x,.003,pos.z+.09)});
  if(gl)gl.render(scene,cam);else software()
 }
 function schedule(){
  if(visible&&!document.hidden&&!request&&!compiling&&!waitForDetails&&holder.isConnected)request=requestAnimationFrame(tick)
 }
 function invalidate(){dirty=true;schedule()}
 function tick(now){
  request=0;if(!visible||document.hidden||!holder.isConnected||!obj||compiling||waitForDetails){last=0;return}
  const animate=!paused&&(stage===3||!drag);
  const delay=gl?(stage===3?32:48):105;
  if(dirty||animate&&now-last>=delay){
   const dt=last?min(.12,(now-last)/1000):0;last=now;
   if(!paused&&!drag)spin+=dt*.555;
   if(!paused&&stage===3)clock+=dt;
   dirty=false;draw()
  }
  if(animate)schedule()
 }
 holder.addEventListener('pointerdown',e=>{
  if(drag||e.button>0||!obj)return;
  holder.setPointerCapture(e.pointerId);yaw+=.119*sin(spin);spin=0;
  drag=[e.pointerId,e.clientX,e.clientY,yaw,pitch];holder.style.cursor='grabbing'
 });
 holder.addEventListener('pointermove',e=>{
  if(!drag||drag[0]!==e.pointerId)return;
  yaw=drag[3]-(e.clientX-drag[1])*4.8/width;pitch=max(.025,min(1.39,drag[4]+(e.clientY-drag[2])*2.4/height));fitDirty=true;invalidate()
 });
 function release(e){
  if(!drag||drag[0]!==e.pointerId)return;
  drag=null;holder.style.cursor='grab';invalidate()
 }
 for(const key of ['pointerup','pointercancel','lostpointercapture'])holder.addEventListener(key,release);
 holder.addEventListener('dblclick',reset);
 const io=g.IntersectionObserver&&new IntersectionObserver(items=>{visible=items[items.length-1].isIntersecting;last=0;invalidate()});
 if(io)io.observe(container);
 const ro=g.ResizeObserver&&new ResizeObserver(resize);
 if(ro)ro.observe(container);
 g.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',invalidate);
 resize();set(initAsset,initStage);
 return {set,reset,pause}
}
})(window);
