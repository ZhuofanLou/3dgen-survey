(() => {
'use strict';
const $=(s,n=document)=>n.querySelector(s);
const text=(en,zh)=>document.documentElement.lang==='zh'?zh:en;
const records=window.SURVEY_DATA.references;
const sources=new Map(records.map(r=>[r.id,r]));
const link=(page,label,cls='')=>'<a class="'+cls+'" target="_blank" rel="noopener" href="downloads/paper.pdf#page='+page+'">'+label+' <span aria-hidden="true">↗</span></a>';
// Bibliography numbers refer to the PDF shipped with this edition.
function cites(str){
 return str.replace(/\[(\d+)\]/g,(s,id)=>{
  const r=sources.get(+id),label=(s+' '+r.title).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
  return '<a class="refno" title="'+label+'" aria-label="'+label+'" href="downloads/paper.pdf#page='+r.refPage+'" target="_blank" rel="noopener">'+s+'</a>';
 });
}
const trees=()=>{
 const t=text;
 return [
 {id:'objects',title:t('General objects <em>&amp; props</em>','通用物体<em>与道具</em>'),pages:'8–12',
 lead:t('Can you reshape a wheel arch without breaking the mesh or stretching the paint?','修改轮拱的形状后，网格还能保持连贯吗？车漆上的条纹会不会被拉伸？'),
 data:t('Objaverse [53] covers diverse shapes. PartNet-Mobility [252] adds part boundaries and joint motion.','Objaverse [53] 覆盖多种形状。PartNet-Mobility [252] 还标注了部件边界与关节运动。'),
 check:t('Inspect the wheel opening from another view. Then turn the wheel and check for contact with the body.','换个角度看轮拱是否完整，再转动车轮，检查它会不会与车身相交。'),
 studio:t('Inspect the supercar','拆解超跑'),topics:[
 [t('Geometry','几何生成'),8,t('Geometry generation','几何生成'),
 t('A single view hides the back of a wheel and the space behind a wing. What fills in those gaps depends on how a model learns shape.','单张图像看不到车轮背面，也看不清尾翼下方的空隙。模型如何学习形状，决定它怎样补全这些遮挡区域。'),
 t('Models can generate shape directly, decode a 3D latent as in TRELLIS.2 [253], or optimize renders against a 2D prior as in DreamFusion [180].','模型可以直接生成形状，也可以像 TRELLIS.2 [253] 那样解码三维潜变量，或像 DreamFusion [180] 那样借助二维先验优化渲染结果。'),
 t('Feed-forward models favor speed. Part-aware methods separate the wheel from the chassis. From Parts to Sim [131] groups parts into links and assigns joints.','前馈模型侧重重建速度。部件感知方法能把车轮与底盘分开。From Parts to Sim [131] 将部件组合为连杆并分配关节。'),[2,9]],
 [t('Topology','拓扑生成'),10,t('Topology generation','拓扑生成'),
 t('Two meshes can share the same silhouette but respond differently to an edit. Follow the edges around the wheel arch as the grid changes.','两张网格的轮廓可以相同，编辑时的表现却可能不同。切换网格时，沿轮拱观察边线如何延伸。'),
 t('Instant Meshes [104] takes an existing surface and rebuilds its edge flow. This is a separate retopology step.','Instant Meshes [104] 从已有表面出发，重新组织边线的走向，这就是独立的重拓扑步骤。'),
 t('MeshGPT [212] generates triangle meshes as sequences. QuadGPT [139] generates quads directly. Both must keep neighboring faces connected.','MeshGPT [212] 用序列生成三角网格，QuadGPT [139] 直接生成四边面。两者都要处理相邻面的连接关系。')],
 [t('UV & materials','UV 与材质'),11,t('Appearance generation','外观生成'),
 t('Unwrapping the body puts neighboring surface points on separate UV islands. A painted stripe should meet itself at the seam, even under new lighting.','车身展开后，曲面上相邻的点可能落在不同的 UV 岛。重新打光时，车漆条纹仍应在接缝处对齐。'),
 t('DirectUV [134] uses positions on the 3D surface to relate texels separated by a cut in the atlas.','DirectUV [134] 利用三维表面位置，把贴图中被切缝分开的纹素关联起来。'),
 t('MaterialMVP [90] estimates material properties across views. Separate maps let lighting change while the base color stays fixed.','MaterialMVP [90] 从多视图估计材质属性。把基础色与粗糙度等通道分开，换光时才能保留原有底色。')]
 ]},
 {id:'avatars',title:t('Characters <em>&amp; avatars</em>','角色<em>与化身</em>'),pages:'12–16',
 lead:t('What keeps a face recognizable and a sleeve attached when the character moves?','角色动起来时，怎样保持面部身份，让衣袖跟着手臂自然弯曲？'),
 data:t('Human-Mix [35] contains 38,088 characters. Only 7,824 include auxiliary bones for details such as moving skirts.','Human-Mix [35] 的 38,088 个角色中，只有 7,824 个带辅助骨骼，这类骨骼可以控制裙摆等细节。'),
 check:t('Hold the skeleton fixed and vary the weights. Then try an unseen pose and inspect the elbow for pinching or self-intersection.','固定骨架，只调整权重。再换一个训练中未见的姿态，检查肘部是否塌陷或自交。'),
 studio:t('Inspect the astronaut','拆解宇航员'),topics:[
 [t('Body priors','结构先验'),12,t('Structural priors for animation','可动画角色的结构先验'),
 t('A rig needs to know which points belong to the same elbow across bodies and poses. A shared template gives these points a consistent identity.','角色换体型或姿态后，绑定系统仍要知道哪些点属于同一个肘部。共享模板为这些点建立稳定的对应关系。'),
 t('SMPL [147] separates body shape from pose. SMPL-X [177] adds articulated hands and expressive faces.','SMPL [147] 将体型与姿态分开建模。SMPL-X [177] 进一步加入手部关节与面部表情。'),
 t('In a moving sequence, correspondence must also hold over time. Loose fabric can move independently of the body underneath.','进入连续动作后，表面对应还要跨帧保持一致。宽松衣物有自己的运动轨迹，可能偏离下方的人体表面。')],
 [t('Full body','全身生成'),12,t('Full-body geometry and appearance','全身几何与外观合成'),
 t('Watch the legs move through a stride, then follow the hem. A template transfers the pose, while the skirt needs a separate surface to flare away from the legs.','观察迈步时双腿的姿态，再看裙摆的变化。人体模板可以传递姿态，裙摆则需要独立表面，才能在迈步时向外展开。'),
 t('TADA! [132] displaces and textures a body mesh. LHM [189] reconstructs a deformable Gaussian avatar from one image.','TADA! [132] 在人体网格上生成几何位移与纹理。LHM [189] 从单张图像重建可变形的高斯化身。'),
 t('AvatarAnyone [160] separates the body, garments and hair in video. This makes each layer available for editing.','AvatarAnyone [160] 从视频中分离身体、服装和头发，使不同层可以单独编辑。'),[3,13]],
 [t('Head & face','头部与面部'),15,t('Head and face synthesis','头部与面部合成'),
 t('Follow the landmarks around the mouth as the expression changes. Move the light across the same face to separate changes in shape from changes in shading.','改变表情，观察嘴角周围的标记点。再让光源扫过同一张脸，分辨面部几何变化与明暗变化。'),
 t('FLAME [126] separates shape, pose and expression. GaussianAvatars [184] attaches Gaussians to its triangles so they follow facial motion.','FLAME [126] 分别控制形状、姿态与表情。GaussianAvatars [184] 把高斯绑定到模板三角面，使其跟随面部运动。'),
 t('TOPOS [260] maintains a fixed topology and UV layout. HRAvatar [296] also lets the user change the lighting.','TOPOS [260] 保留固定拓扑与 UV 布局。HRAvatar [296] 还支持对头部重新打光。'),[4,14]],
 [t('Rig & skin','绑定与蒙皮'),15,t('Automatic rigging and skinning','自动骨骼绑定与蒙皮'),
 t('The skeleton defines where a limb bends. Skin weights determine how far each vertex follows the upper arm and forearm.','骨架定义手臂绕哪里弯曲。蒙皮权重决定每个顶点在多大程度上跟随上臂与前臂运动。'),
 t('A template can pass on its rig. For an unfamiliar mesh, RigNet [267] predicts the joints, their hierarchy and skin weights.','模板可以直接传递骨架。面对陌生网格，RigNet [267] 会预测关节、层级关系与蒙皮权重。'),
 t('TailorRig [35] assigns regions to bone chains before refining weights. This helps a sleeve follow the arm even when it touches the torso.','TailorRig [35] 先为区域分配骨骼链，再细化权重，让靠近躯干的衣袖仍能跟随手臂。')]
 ]},
 {id:'scenes',title:t('Scenes <em>&amp; environments</em>','场景<em>与环境</em>'),pages:'16–20',
 lead:t('Can you reach the desk, pull the drawer open and find it in the same state when you return?','能走到桌前、拉开抽屉，并在离开又返回后看到它仍然开着吗？'),
 data:t('ScanNet [50] captures real interiors. 3D-FRONT [65] records furniture arrangements. ProcTHOR [54] generates controllable spaces.','ScanNet [50] 记录真实室内环境，3D-FRONT [65] 提供家具布局，ProcTHOR [54] 生成可控空间。'),
 check:t('Trace a route to the handle, test the drawer’s swept space, then revisit the room. Each step probes a different failure.','先检查走到把手前的路径，再检查抽屉拉出时扫过的空间，最后返回房间核对状态。'),
 studio:t('Inspect the outpost','拆解前哨站'),topics:[
 [t('Layout','布局生成'),17,t('Layout as the structural foundation','场景布局与空间关系'),
 t('A room can look well furnished and still leave no path to the desk. Move the chair to see how a single placement changes the route.','一间家具齐全的房间，也可能没有通往书桌的路。移动椅子，观察一件家具怎样改变通行空间。'),
 t('ATISS [175] models furniture as a set conditioned on a floor plan. Pose2Room [169] uses human motion to infer where furniture belongs.','ATISS [175] 在平面图条件下生成家具集合。Pose2Room [169] 从人的运动反推家具应在何处。'),
 t('PhyScene [276] accounts for physical interactions, including the space a person or agent needs to reach an object.','PhyScene [276] 将物理交互纳入布局，考虑人或智能体接近物体所需的空间。'),[5,17]],
 [t('Asset placement','资产落位'),18,t('Scene population and asset grounding','场景填充与资产落位'),
 t('A layout gives the chair a footprint. Replacing that placeholder with a particular model introduces a seat height, a backrest and new contact surfaces.','布局先给椅子预留一块区域。替换成具体模型后，座高、靠背与接触面都可能改变周围的可用空间。'),
 t('Open-Universe [2] retrieves assets and fits them to spatial constraints. Change the furniture and check the clearances again.','Open-Universe [2] 检索与空间约束相符的资产。替换家具后，需要重新检查周围间距。'),
 t('SceneCraft [98] generates Blender scripts. SceneCode [236] expresses a scene as editable parts and their relationships.','SceneCraft [98] 生成 Blender 脚本。SceneCode [236] 用程序描述场景中可编辑的部件及其关系。'),[5,17]],
 [t('Terrain & sky','地形与天空'),18,t('Terrain, skyboxes and large worlds','地形、天空盒与大尺度环境'),
 t('As the camera moves, nearby ridges shift against distant peaks. The terrain needs continuous geometry, while a sky map can supply distant light.','移动视点时，近处山脊相对远峰产生视差。地形需要连续的几何，远处的照明则可以来自天空贴图。'),
 t('Infinigen [191] builds terrain procedurally. CityDreamer [257] separates foreground buildings from the larger urban background.','Infinigen [191] 以程序生成地形。CityDreamer [257] 将前景建筑与大范围城市背景分开建模。'),
 t('Text2Light [42] produces HDR environment maps. LayerPano3D [273] adds depth layers to support parallax.','Text2Light [42] 生成高动态范围环境贴图。LayerPano3D [273] 加入多层深度，支持视点移动时的视差。'),[5,17]],
 [t('Interactive worlds','交互世界'),19,t('Playable and interactive worlds','可玩与可交互的世界模型'),
 t('Pull the drawer open, leave the room and return. Did it stay open? Can you close it again? This illustration keeps the drawer position in local memory.','拉开抽屉，离开房间，再返回书桌。抽屉是否仍然开着？它还能关上吗？演示用页面内存保存抽屉位置。'),
 t('SceneSmith [178] checks collisions and stability. A scene intended for simulation needs contact geometry that behaves consistently.','SceneSmith [178] 检查碰撞与稳定性。用于仿真的场景需要行为一致的接触几何。'),
 t('Atlas [179] stores appearance in a map. EverWorld [281] links actions to object states when selecting reference views.','Atlas [179] 在地图中保存外观。EverWorld [281] 在选择参考视图时，把交互动作与物体状态关联起来。'),[5,17]]
 ]}
 ];
};
const map={
 1:[2,'A taxonomy of production-ready 3D assets','面向生产的三维资产分类框架'],
 4:[10,'Single-image geometry generation','单图几何生成对比']
};
const dialog=$('#originalFigure');
function openFig(n){
 const [p,en,zh]=map[n],title=text('Fig. ','图 ')+n+'  ·  '+text(en,zh),img=$('img',dialog);
 $('#figTitle').textContent=img.alt=title;
 img.src='assets/chapters/figure'+n+'.jpg';
 const a=$('a',dialog);
 a.href='downloads/paper.pdf#page='+p;
 a.textContent=text('PDF page '+p,'PDF 第 '+p+' 页')+' ↗';
 const zoom=$('[data-zoom]',dialog);
 function size(flag){
  dialog.classList.toggle('zoom',flag);
  zoom.textContent=flag?text('Fit to window','适应窗口'):text('Zoom in','放大查看');
  zoom.setAttribute('aria-pressed',String(flag));
  $('.fig-scroll',dialog).scrollTo(0,0);
 }
 size(false);
 zoom.onclick=img.onclick=()=>size(!dialog.classList.contains('zoom'));
 $('[data-dismiss]',dialog).setAttribute('aria-label',text('Close','关闭'));
 dialog.showModal();
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
$('[data-dismiss]',dialog).onclick=()=>dialog.close();
document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b)openFig(+b.dataset.figure)});
const racers=[['TRELLIS.2',253],['SF3D',13],['InstantMesh',266],['TripoSG',130],['Rodin Gen 1.5',51],['Tripo V2.5',227],['Hunyuan3D 3.1',225],['Meshy 5',157]];

// The scroll position selects a topic. Its illustration has a separate, pausable clock.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const book=['objects','avatars','scenes'].map((key,g)=>({
 root:$('#'+key),g,i:0,saved:[],sel:0,held:new Set(),paused:false,optIn:false,away:false,
 visible:false,phase:0,last:0,played:false,mode:'tabs',demo:null
}));
const filmTopic=s=>s.g===0&&s.i>0;
const auto=s=>!s.rest&&!s.paused&&!s.held.has(s.i)&&!s.away&&(!reduced.matches||s.optIn);
// Keep each short, silent extract seekable without reopening the feature film.
// Controls and saved positions use the original film's 24 fps timeline.
const clips=[],conserve=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
const clipPath=(i,light=conserve())=>'assets/chapters/'+(i===1?'mesh':'unwrap')+(light?'':'-hd')+'.mp4';
function clip(i){
 if(clips[i]){
  const cached=clips[i];
  if(!cached.hasAttribute('src')&&!cached.isConnected)cached.src=clipPath(i);
  return cached
 }
 const v=clips[i]=document.createElement('video');
 v.playsInline=v.muted=v.defaultMuted=v.disablePictureInPicture=true;
 v.preload='auto';v.loop=true;
 v.src=clipPath(i);
 return v
}
function releaseClips(){
 const s=book[0];
 if(s.visible||s.near)return;
 // Drop decoder surfaces after leaving Objects. The network cache can
 // retain the short files. Saved film times and manual control survive.
 for(const [i,v] of clips.entries()){
  if(!v)continue;
  v.pause();v.removeAttribute('src');v.load();
  if(!v.isConnected)clips[i]=null
 }
}
function prime(i){
 if(i===1&&location.hash==='#objects-3'&&!book[0].mounted)i=2;
 if(i&&!document.hidden&&!conserve()&&!reduced.matches)clip(i)
}
function gallery(container,s){
 const t=text;
 container.innerHTML='<div class="plate"><div class="plate-pics"><div class="pair"><div><span>'+t('Input','输入图')+'</span><img src="assets/chapters/input.jpg" alt="'+t('Reference photograph of the race car','赛车参考图')+'"></div><div class="race-out"><span></span><img></div></div><p></p></div><div class="plate-pager"><button data-dir="-1" aria-label="'+t('Previous panel','上一幅')+'">←</button><select aria-label="'+t('Method in figure','选择图中方法')+'">'+racers.map(([title],k)=>'<option value="'+k+'">'+(k+1)+' / '+racers.length+'　'+title+'</option>').join('')+'</select><button data-dir="1" aria-label="'+t('Next panel','下一幅')+'">→</button></div></div>';
 const list=$('select',container),out=$('.race-out',container),photo=$('img',out);
 function panel(k){
  const j=s.sel=(racers.length+k)%racers.length;s.elapsed=0;
  list.value=String(j);
  const [name,id]=racers[j];
  $('span',out).textContent=photo.alt=name;
  photo.src='assets/chapters/race'+j+'.jpg';
  if(!conserve()&&auto(s)){
   const next=new Image();next.decoding='async';next.fetchPriority='low';
   next.src='assets/chapters/race'+((j+1)%racers.length)+'.jpg';
   next.decode?.().catch(()=>{})
  }
  if(!reduced.matches&&photo.animate)photo.animate([{opacity:.5},{opacity:1}],{duration:270});
  $('.plate-pics p',container).innerHTML=cites(t('Compare the wheels and rear wing','对照车轮和尾翼的形状')+' ['+id+']');
 }
 panel(s.sel);
 list.onchange=()=>panel(+list.value);
 container.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>panel(+list.value+Number(b.dataset.dir)));
 s.demo={tick(dt,delta){
  s.elapsed+=dt+delta*2400;
  out.style.setProperty('--race',clamp(s.elapsed/2500));
  if(s.elapsed>=2500){s.elapsed=0;panel(s.sel+1)}
 },pause(){out.style.setProperty('--race',0)}};
 return '<button type="button" data-figure="4">'+t('Survey Fig. 4 · View full figure','原文图 4 · 查看完整插图')+' ↗</button>';
}
function scrub(parent,s){
 const t=text,i=s.i,mesh=i===1,lo=mesh?4.46:9,hi=mesh?8.92:15.92;
 const stops=mesh?[[4.46,t('Surface','曲面')],[5.96,t('Triangles','三角网')],[7.62,t('Quads','四边网')]]:[[9.85,t('Unwrap','展开')],[11.52,t('UV islands','UV 岛')],[12.6,t('PBR maps','材质通道')],[15.82,t('Paint','涂装')]];
 const origin=mesh?107/24:9;
 parent.innerHTML='<div class="chapter-shot" data-loading><div class="shot-film"><button class="shot-retry" hidden></button></div><div class="shot-rail"><input aria-label="'+t('Scrub film detail','逐帧查看本段镜头')+'" type="range" step="0.01" min="'+lo+'" max="'+hi+'"><div class="shot-marks">'+stops.map(([,tag])=>'<button type="button">'+tag+'</button>').join('')+'</div></div></div>';
 const v=clip(i),shot=parent.firstElementChild,input=$('input',shot),buttons=[...shot.querySelectorAll('.shot-marks button')];
 const retry=$('.shot-retry',shot);
 v.setAttribute('aria-label',mesh?t('Surface, triangles and quads','从曲面到三角网和四边网'):t('UV unwrapping and materials','UV 展开和材质贴图'));
 $('.shot-film',shot).prepend(v);
 let pending=false,marked=-1,requested=0,queued=true,dragging=false,alive=true;
 const running=()=>alive&&s.visible&&auto(s)&&!dragging&&!document.hidden&&!document.querySelector('dialog[open]')&&!document.fullscreenElement;
 function reflect(time){
  const at=clamp(time,lo,hi);
  s.saved[i]=at;input.value=at;
  input.style.setProperty('--played',(100*(at-lo)/(hi-lo)).toFixed(2)+'%');
  const nearest=stops.reduce((best,[x],k)=>Math.abs(x-at)<Math.abs(stops[best][0]-at)?k:best,0);
  if(marked!==nearest){
   marked=nearest;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===nearest)))
  }
 }
 function apply(){
  requested=0;
  if(!queued||!v.readyState||v.seeking)return;
  queued=false;
  const pos=clamp(s.saved[i]-origin,0,v.duration-1/48);
  if(Math.abs(v.currentTime-pos)>.005)v.currentTime=pos
 }
 function seek(time){
  reflect(time);queued=true;
  if(!requested)requested=requestAnimationFrame(apply)
 }
 function pause(){v.autoplay=false;v.pause()}
 function play(){
  if(!running()||pending||!v.paused||!v.hasAttribute('src')||v.error)return;
  v.muted=true;v.autoplay=true;pending=true;
  v.play().catch(err=>{
   if(alive&&running()&&err.name==='NotAllowedError'){
    s.held.add(i);indicator(s)
   }
  }).finally(()=>{
   pending=false;
   if(alive&&running()&&v.paused&&!v.error&&v.readyState>=3&&!v.seeking)wake()
  })
 }
 // Give the playing clip the available bandwidth until it is buffered.
 function ahead(){
  if(!mesh||!s.visible||clips[2]?.hasAttribute('src')||!v.buffered.length)return;
  if(v.buffered.end(v.buffered.length-1)>=v.duration-.1)prime(2)
 }
 function ready(){
  if(v.readyState>=2){
   shot.removeAttribute('data-loading');
   ahead()
  }
  play()
 }
 // Playback is native and loops only while this panel is visible.
 // Markers seek without latching pause. Dragging keeps a manual pause intact.
 input.onpointerdown=e=>{
  if(e.button!==0)return;
  input.setPointerCapture(e.pointerId);dragging=true;pause()
 };
 input.oninput=()=>seek(+input.value);
 input.onlostpointercapture=input.onpointerup=input.onpointercancel=()=>{dragging=false;play()};
 buttons.forEach((b,k)=>b.onclick=()=>{seek(stops[k][0]);play()});
 v.onclick=()=>$('.flow-play',s.root).click();
 v.onloadedmetadata=v.onseeked=()=>{if(!requested)apply();ready()};
 v.onprogress=ahead;
 v.onloadeddata=v.oncanplay=v.onplaying=ready;
 v.onwaiting=()=>{if(!v.readyState)shot.setAttribute('data-loading','')};
 v.ontimeupdate=()=>{
  if(!dragging&&!v.seeking&&!queued&&v.readyState>=2)reflect(origin+v.currentTime);
  ahead()
 };
 v.onerror=()=>{
  if(v.src.endsWith('-hd.mp4')){
   queued=true;v.src=clipPath(i,true);play();return
  }
  shot.removeAttribute('data-loading');retry.hidden=false;
  retry.textContent=t('Retry video','重新加载视频');
  s.held.add(i);indicator(s)
 };
 function restore(){
  if(v.hasAttribute('src')&&!v.error)return;
  queued=true;retry.hidden=true;shot.setAttribute('data-loading','');
  v.src=clipPath(i)
 }
 retry.onclick=()=>{restore();s.held.delete(i);s.optIn=true;indicator(s)};
 reflect(s.saved[i]??(auto(s)?lo:stops[1][0]));
 restore();apply();
 s.demo={
  play,pause,restore,
  resume(){restore();play()},
  destroy(){
   alive=false;cancelAnimationFrame(requested);pause();
   v.onloadedmetadata=v.onseeked=v.onloadeddata=v.oncanplay=v.onplaying=null;
   v.ontimeupdate=v.onwaiting=v.onerror=v.onclick=null
  }
 };
 ready();
 return '<span>'+t('Looping clip','循环短片')+' · '+(mesh?'4.5':'7')+' s</span>';
}
function focusDemo(s){
 const {root,g,i}=s,t=text;
 clearTimeout(s.finish);
 if(!g)s.demo?.destroy?.();
 else s.demo?.setVisible?.(false);
 s.rest=false;s.elapsedActive=0;s.travel=0;s.grab=false;
 s.demo=null;s.boost=0;s.elapsed=0;s.phase=0;s.last=0;
 const demo=$('.branch-demo',root),face=$('.branch-face',root),stills=$('.branch-stills',root);
 const isFace=g===1&&i===2;
 demo.hidden=!g||isFace;face.hidden=!isFace;stills.hidden=g!==0;
 stills.replaceChildren();
 root.querySelectorAll('.revisit,.travel-status').forEach(e=>e.remove());
 if(i!==3)s.away=false;
 let tag;
 if(g){
  if(isFace){
   if(!s.face)s.face=window.createFaceLab(face);
   s.face.lang();s.demo=s.face
  }else{
   if(!s.lab)s.lab=(g===1?window.createAvatarLab:window.createSceneLab)(demo);
   s.lab.set(i);s.demo=s.lab
  }
  const labelDemo=g===1?[t('Joint chain','关节链'),t('Body & garment','人体与服装'),t('Expression & light','表情与光照'),t('Two-bone skinning','双骨骼蒙皮')][i]:[t('Route clearance','路径通行'),t('Furniture assembly','家具装配'),t('Procedural terrain','程序化地形'),t('Drawer clearance','抽屉间隙')][i];
  tag='<span>'+t('Demo · ','演示 · ')+labelDemo+'</span>';
 }else tag=i?scrub(stills,s):gallery(stills,s);
 $('.flow-caption',root).innerHTML=tag;
 const inspect=$('[data-inspect]',root);
 inspect.textContent=(!g&&!i?t('Inspect wheel assembly','查看轮组装配'):s.ch.studio)+' →';
 inspect.onclick=()=>document.dispatchEvent(new CustomEvent('survey-inspect',{detail:[
  [[3,3],[3,1],[3,1,true]],[[1,1],[1,2],[1,2],[1,3]],[[2,0],[2,1],[2,2],[2,3]]
 ][g][i]}));
 if(g===2&&i===3){
  const swap=document.createElement('button');swap.className='revisit';
  const area=$('.branch-window',root),status=document.createElement('span');
  status.className='travel-status';status.setAttribute('role','status');
  area.append(swap,status);
  const atDesk=()=>t('Leave the room','离开房间')+' ↗';
  const travel=out=>{
   s.away=out;
   if(out){
    s.lab.set(2,true);swap.textContent='↙ '+t('Return to desk','返回书桌');
    status.textContent=t('Outside the room','房间外');
   }else{
    s.lab.set(3);swap.textContent=atDesk();
    const position=$('.ss-panel input',demo).value;
    status.textContent=t('Drawer on return · ','返回时的抽屉行程 · ')+position+'%';
   }
   status.classList.add('shown');indicator(s);
   clearTimeout(s.fade);s.fade=setTimeout(()=>status.classList.remove('shown'),2600);
  };
  swap.textContent=atDesk();swap.onclick=()=>travel(!s.away);
  if(s.away)travel(true);
 }
 indicator(s);
 visibleDemo(s);
 const active=isFace?face:g?demo:stills;
 if(!reduced.matches&&active.animate)active.animate([{opacity:.42,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
}
function visibleDemo(s){
 const on=s.visible&&!document.hidden&&(!inBackground||filmTopic(s));
 s.demo?.setVisible?.(on);
 if(filmTopic(s)&&on){s.demo?.restore?.();s.demo?.play?.()}
 if(!s.g&&on&&s.i===0)prime(1);
 if(s.g!==1)return;
 const warm=on&&s.i<2;
 if(warm&&!s.face){
  s.face=window.createFaceLab($('.branch-face',s.root));
  s.face.setVisible(false)
 }
 s.face?.prepare?.(warm)
}
function indicator(s){
 const b=$('.flow-play',s.root),running=auto(s);
 b.dataset.playing=running;b.disabled=s.away;
 b.title=s.away?text('Return to the desk to resume','回到书桌后可继续演示'):running?text('Pause demo','暂停演示'):text('Play demo','播放演示');
 b.setAttribute('aria-label',b.title);
 if(!running)s.demo?.pause?.();
 if(s.g)s.demo?.setQuality?.(s.grab?'drag':running?'auto':'still');
 s.last=0;
 wake()
}
function hold(s){if(!s.held.has(s.i)){s.held.add(s.i);indicator(s)}}
function create(s){
 const {root,g}=s,ch=s.ch;
 root.innerHTML='<div class="wrap"><div class="branch-run"><div class="branch-focus"><div class="branch-header"><div><a class="overline" target="_blank" rel="noopener" href="downloads/paper.pdf#page='+ch.pages.split('–')[0]+'"></a><h2 id="'+ch.id+'-title"></h2></div><p></p></div><div class="branch-deck"><div class="branch-nav" role="tablist" aria-labelledby="'+ch.id+'-title"></div><div class="branch-panel" id="'+ch.id+'-panel"><div class="branch-stage"><div class="branch-window"><div class="branch-demo" hidden></div><div class="branch-face" hidden></div><div class="branch-stills" hidden></div></div><div class="branch-label"><button class="flow-play" type="button"></button><div class="flow-caption"></div><button data-inspect></button></div></div><div class="branch-notes"></div></div></div></div></div><div class="branch-foot"></div></div>';
 s.rail=$('.branch-nav',root);s.stage=$('.branch-stage',root);s.wrap=$('.branch-run',root);
 s.deck=$('.branch-deck',root);s.focus=$('.branch-focus',root);s.notes=$('.branch-notes',root);s.viewport=$('.branch-window',root);
 s.rail.onkeydown=e=>{
  const max=s.ch.topics.length;
  const to={ArrowLeft:(s.i+max-1)%max,ArrowRight:(s.i+1)%max,End:max-1,Home:0}[e.key];
  if(to===undefined)return;
  e.preventDefault();jump(s,to);s.rail.children[to].focus({preventScroll:true})
 };
 $('.flow-play',root).onclick=()=>{
  if(auto(s)){
   if(!s.g)s.held.add(s.i);else s.paused=true
  }
  else{s.paused=false;s.rest=false;s.elapsedActive=0;s.travel=0;const edited=s.held.delete(s.i);s.optIn=true;if(edited)s.demo?.resume?.()}
  indicator(s)
 };
 const take=e=>{
  if(!filmTopic(s)&&e.target.closest('canvas,input,button,select'))hold(s);
 };
 s.viewport.addEventListener('pointerdown',e=>{
  if(!filmTopic(s)&&e.target.closest('input,canvas')&&e.button===0){
   clearTimeout(s.finish);
   s.grab=true;s.demo?.setQuality?.('drag')
  }
  if(e.pointerType==='touch'&&e.target.closest('canvas')){s.touch=[e.clientX,e.clientY];return}
  take(e)
 },{capture:true,passive:true});
 s.viewport.addEventListener('pointermove',e=>{
  if(!s.touch||e.pointerType!=='touch')return;
  if(Math.abs(e.clientX-s.touch[0])>Math.max(4,Math.abs(e.clientY-s.touch[1])))hold(s)
 },{passive:true});
 const endGrab=()=>{
  s.touch=null;
  if(!s.grab)return;
  s.grab=false;clearTimeout(s.finish);
  s.finish=setTimeout(()=>{if(!s.grab)s.demo?.setQuality?.(auto(s)?'auto':'still')},150);
 };
 for(const kind of ['pointerup','pointercancel','lostpointercapture','blur'])window.addEventListener(kind,endGrab,true);
 for(const kind of ['input','change','click','keydown'])s.viewport.addEventListener(kind,take,true);
}
function paint(ch,g){
 const s=book[g],{root}=s,num=g+4,t=text;s.ch=ch;
 if(!s.rail){
  create(s);
  illustrations.observe(s.wrap);
  s.rail.addEventListener('focusin',()=>mount(s));
  if(!g)for(const type of ['pointerover','focusin']){
   s.rail.addEventListener(type,e=>{
    const i=[...s.rail.children].indexOf(e.target.closest('button'));
    if(i>0)prime(i)
   },{passive:true})
  }
 }
 const header=$('.branch-header',root);
 $('.overline',header).textContent='§0'+num+'　/　'+t('Pages '+ch.pages,'第 '+ch.pages+' 页')+' ↗';
 $('h2',header).innerHTML=ch.title;$('p',header).textContent=ch.lead;
 s.rail.innerHTML=ch.topics.map(([title],k)=>'<button type="button" role="tab" aria-controls="'+ch.id+'-note-'+k+'" id="'+ch.id+'-'+(k+1)+'"><small>§'+num+'.'+(k+1)+'</small>'+title+'</button>').join('');
 [...s.rail.children].forEach((b,k)=>b.onclick=()=>jump(s,k));
 s.notes.innerHTML=ch.topics.map(([,page,title,summary,one,two,table],k)=>{
  const section=num+'.'+(k+1);
  const count=records.filter(r=>r.sections.includes(num)&&r.loc.split(', ').includes('§'+section)).length;
  return '<article data-no="§'+section+'" role="tabpanel"  aria-labelledby="'+ch.id+'-'+(k+1)+'" id="'+ch.id+'-note-'+k+'"><h3 data-no="§'+section+'">'+title+'</h3><p>'+summary+'</p><ul><li>'+cites(one)+'</li><li>'+cites(two)+'</li></ul><div class="paper-rail">'+link(page,t('Read ','阅读 ')+'§'+section)+(table?link(table[1],t('Table ','表 ')+table[0]):'')+'<button data-library="'+section+'">'+t(count+' papers',count+' 篇文献')+' →</button></div></article>'
 }).join('');
 s.articles=[...s.notes.children];
 s.notes.querySelectorAll('[data-library]').forEach(b=>b.onclick=()=>window.openSurveyLibrary({section:b.dataset.library}));
 $('.branch-foot',root).innerHTML='<div>'+link(6,'§3.'+(g+1)+'　'+t('Data','数据基础'))+'<p>'+cites(ch.data)+'</p></div><div>'+link(g===2?21:20,'§7.'+(g===2?3:2)+'　'+t('What to test','如何检验'))+'<p>'+ch.check+'</p></div>';
 s.lab?.lang();select(s,s.i,true)
}
function select(s,k,force=false){
 if(s.i===k&&!force)return;
 if(!s.g&&reduced.matches&&s.i!==k)s.optIn=false;
 s.i=k;
 [...s.rail.children].forEach((b,j)=>{
  if(s.mode==='read'){
   b.removeAttribute('aria-selected');b.tabIndex=0;
   if(k===j)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
  }else{b.setAttribute('aria-selected',String(k===j));b.tabIndex=k===j?0:-1}
  s.articles[j].classList.toggle('active',k===j);
 });
 s.demo?.pause?.();
 if(s.mounted)focusDemo(s)
}
// Keep the text and sticky geometry in the document. Defer the illustration.
function mount(s){
 if(s.mounted)return;
 s.mounted=true;focusDemo(s)
}
const illustrations=new IntersectionObserver(entries=>{
 for(const entry of entries){
  const s=book.find(item=>item.wrap===entry.target);
  clearTimeout(s.mountTimer);
  s.near=entry.isIntersecting;
  if(!s.g){
   clearTimeout(s.releaseTimer);
   if(!s.near)s.releaseTimer=setTimeout(releaseClips,4500);
   else if(!conserve())s.demo?.restore?.()
  }
  if(!s.near||(!scrollY&&(!location.hash||location.hash==='#home')))continue;
  s.mountTimer=setTimeout(()=>{
   if(!s.g)prime(s.i||1);
   if(!s.mounted)mount(s)
  },60)
 }
},{rootMargin:'0px 0px 820px'});
// On short layouts the first illustration may already be within the
// look-ahead distance at page load. Keep the opening's network budget.
function beginReading(){
 if(scrollY<32)return;
 window.removeEventListener('scroll',beginReading);
 const s=book[0];
 if(s.near&&!s.mounted&&s.wrap.getBoundingClientRect().bottom>0){
  prime(1);s.mountTimer=setTimeout(()=>{if(s.near)mount(s)},60)
 }
}
window.addEventListener('scroll',beginReading,{passive:true});

// Wide views hold the illustration and description side by side. On phones the
// descriptions stay in normal reading order and pass under the pinned model.
let ticking=0,layoutTask=0,dirty=true,prevY=scrollY;
let sleepTimer=0,inBackground=false,scrollUntil=0;
function measure(){
 layoutTask=0;
 const nav=$('#header').offsetHeight;
 const room=innerHeight-nav;
 for(const s of book){
  const {root,rail,wrap,articles}=s;
  let mode='tabs';
  s.top=nav+12;
  s.step=clamp(innerHeight*.64,365,620);
  const foot=$('.branch-foot',root);
  if(s.focus.contains(foot))s.wrap.after(foot);
  if(!reduced.matches){
   if(innerWidth>940){
    root.dataset.flow='pin';
    if(s.focus.offsetHeight<=room-26)mode='pin';
    else if(s.deck.offsetHeight<=room-26)mode='compact';
   }else{
    root.dataset.flow='read';
    if(room-s.stage.offsetHeight-rail.offsetHeight>=142)mode='read'
   }
  }
  if(mode==='pin'){
   if(s.focus.offsetHeight+foot.offsetHeight+parseFloat(getComputedStyle(foot).marginTop)<room-40)s.focus.append(foot);
   s.top=nav+clamp((room-s.focus.offsetHeight)*.4,12,56);
  }
  root.style.setProperty('--top',s.top+'px');
  s.mode=root.dataset.flow=mode;
  const amount=mode==='pin'||mode==='compact'?s.step*(articles.length-1):0;
  root.style.setProperty('--extra',amount+'px');
  root.style.setProperty('--rail-h',rail.offsetHeight+'px');
  if(mode==='read'){
   s.below=nav+rail.offsetHeight+s.stage.offsetHeight+8;
   root.style.setProperty('--read-h',Math.max(150,innerHeight-s.below)+'px')
  }
  s.rail.setAttribute('role',mode==='read'?'navigation':'tablist');
  s.articles.forEach((el,k)=>{
   const b=rail.children[k];
   if(mode==='read'){
    el.removeAttribute('role');b.removeAttribute('role');b.removeAttribute('aria-selected');b.tabIndex=0;
    if(k===s.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')
   }else{
    el.setAttribute('role','tabpanel');b.setAttribute('role','tab');b.removeAttribute('aria-current');
    b.setAttribute('aria-selected',String(k===s.i));b.tabIndex=k===s.i?0:-1
   }
  });
 }
 dirty=true;wake()
}
function layout(){
 if(!layoutTask)layoutTask=requestAnimationFrame(measure)
}
function jump(s,k){
 const focused=s.rail.children[k];
 let offset;
 if(s.mode==='pin'||s.mode==='compact'){
  const box=s.wrap;
  offset=(s.mode==='pin'?box.getBoundingClientRect().top:$('.branch-header',s.root).getBoundingClientRect().bottom)-s.top+s.step*k;
 }else if(s.mode==='read'){
  offset=s.articles[k].getBoundingClientRect().top-s.below;
 }
 select(s,k);mount(s);
 if(offset!==undefined&&Math.abs(offset)>2){
  window.scrollTo({top:scrollY+offset,behavior:'instant'});
  prevY=scrollY
 }
 if(focused===document.activeElement)focused.focus({preventScroll:true});
 dirty=true;wake()
}
// Take one snapshot before changing any tab, sticky content or canvas.
function position(s){
 const area=s.wrap.getBoundingClientRect();
 if(area.bottom<=0||area.top>innerHeight+16){
  return null
 }
 let k=s.i;
 if(s.mode==='pin'||s.mode==='compact'){
  const top=s.mode==='pin'?area.top:$('.branch-header',s.root).getBoundingClientRect().bottom;
  k=clamp(Math.floor((s.top-top)/s.step+.5),0,s.articles.length-1)
 }else if(s.mode==='read'){
  const at=s.below+Math.min(110,(innerHeight-s.below)*.25);
  k=Math.max(0,s.articles.findLastIndex(a=>a.getBoundingClientRect().top<=at))
 }
 const rect=s.viewport.getBoundingClientRect();
 const visibleHeight=Math.min(innerHeight,rect.bottom)-Math.max(s.top,rect.top);
 const on=visibleHeight>Math.min(95,rect.height*.23);
 return {k,on}
}
function syncPosition(s,pos,delta){
 const on=pos?.on||false,was=s.visible;
 if(pos){
  if(pos.k!==s.i)select(s,pos.k);
  if(!s.mounted)mount(s)
 }
 if(on&&s.rest){
  s.travel+=Math.abs(delta);
  if(!s.visible||s.travel>=72){
   s.rest=false;s.elapsedActive=0;s.travel=0;indicator(s)
  }
 }
 if(!on&&s.visible){s.demo?.pause?.();s.last=0}
 if(on&&s.visible&&Math.abs(delta)<innerHeight*.65&&auto(s)){
  s.boost=clamp((s.boost||0)+Math.abs(delta)/s.step,0,.42)
 }
 s.visible=on;
 if(was!==on||(!inBackground&&s.resumeDrawing)){s.resumeDrawing=false;visibleDemo(s)}
}
function wake(){
 clearTimeout(sleepTimer);sleepTimer=0;
 if(!ticking&&!document.hidden)ticking=requestAnimationFrame(tick)
}
function suspend(){
 cancelAnimationFrame(ticking);ticking=0;
 clearTimeout(sleepTimer);sleepTimer=0;
 book.forEach(s=>{
  s.demo?.pause?.();s.demo?.setVisible?.(false);s.face?.prepare?.(false);
  s.last=0;s.grab=false;s.visible=false
 })
}
function resume(){inBackground=false;dirty=true;wake()}
window.addEventListener('blur',()=>{
 if(document.hidden){suspend();return}
 // Keep an on-screen native clip running in a visible, unfocused pane.
 inBackground=true;
 for(const s of book)if(!filmTopic(s)){
  s.demo?.pause?.();s.demo?.setVisible?.(false);s.face?.prepare?.(false);
  s.visible=false;s.last=0;s.grab=false;s.resumeDrawing=true
 }
});
window.addEventListener('focus',resume);
window.addEventListener('pagehide',suspend);
window.addEventListener('pageshow',resume);

function tick(now){
 ticking=0;
 if(dirty){
  dirty=false;
  const delta=scrollY-prevY;prevY=scrollY;
  const positions=book.map(position);
  book.forEach((s,i)=>syncPosition(s,positions[i],delta))
 }
 if(document.hidden||document.querySelector('dialog[open]')||document.fullscreenElement){
  suspend();return
 }
 let next=Infinity;
 for(const s of book){
  if(!s.visible||!s.demo||!auto(s))continue;
  // A video has its own clock. Only the procedural demos and gallery
  // use this frame budget and settle after one pass.
  if(filmTopic(s)){s.demo.play();continue}
  if(inBackground)continue;
  const frame=s.g?clamp((s.cost||0)*2.4,32,65):80;
  const age=now-s.last;
  if(s.last&&age<frame){next=Math.min(next,frame-age);continue}
  const dt=clamp(s.last?age:34,1,145);s.last=now;
  s.elapsedActive+=dt;
  const limit=s.g===1?[8050,8500,8900,8800][s.i]:s.g===2?[6850,7100,11000,9300][s.i]:20000;
  if(s.elapsedActive>limit+140&&now>scrollUntil){
   s.rest=true;s.travel=0;indicator(s);continue
  }
  next=Math.min(frame,next);
  const delta=Math.min((s.boost||0)*.24,dt*.00096);
  s.boost=Math.max(0,(s.boost||0)-delta);
  if(!s.g)s.demo?.tick?.(dt,delta);
  else{
   const period=limit;
   s.phase=(s.phase+dt/period+delta*(s.g===1?.34:.56))%1;
   const t=(s.phase+.075)%1;
   const start=performance.now();
   s.demo.showProgress(s.g===1?1-Math.abs(1-2*t):t);
   s.demo.flushFrame?.();
   s.cost=.75*(s.cost||0)+.25*(performance.now()-start)
  }
 }
 if(!ticking&&Number.isFinite(next)){
  const remaining=next-(performance.now()-now);
  if(remaining<=34)wake();
  else sleepTimer=setTimeout(wake,remaining-15)
 }
}
function render(){trees().forEach(paint);measure()}
window.addEventListener('scroll',()=>{scrollUntil=performance.now()+135;dirty=true;wake()},{passive:true});
// Mobile address-bar animation fires many height-only resize events.
let screenWidth=innerWidth,settle=0;
window.addEventListener('resize',()=>{
 clearTimeout(settle);
 if(innerWidth!==screenWidth){screenWidth=innerWidth;layout()}
 else settle=setTimeout(layout,115)
});
document.fonts.ready.then(layout);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)suspend();
 else resume()
});
document.addEventListener('fullscreenchange',()=>{dirty=true;wake()});
document.querySelectorAll('dialog').forEach(d=>{
 d.addEventListener('toggle',()=>{if(d.open)suspend()});
 d.addEventListener('close',()=>{dirty=true;wake()})
});
reduced.addEventListener('change',()=>{book.forEach(s=>s.optIn=false);render()});
document.addEventListener('survey-lang',render);
render();
// A shared link to a film must select the matching sticky scroll step,
// even though the two tab buttons themselves are at the same height.
function linkedClip(){
 const id=location.hash;
 if(id!=='#objects-2'&&id!=='#objects-3')return;
 const s=book[0],k=id==='#objects-2'?1:2;
 requestAnimationFrame(()=>{
  if(location.hash!==id)return;
  if(s.mode==='tabs')s.deck.scrollIntoView({block:'start',behavior:'instant'});
  jump(s,k)
 })
}
window.addEventListener('hashchange',linkedClip);
window.addEventListener('load',linkedClip,{once:true});
linkedClip();
})();
