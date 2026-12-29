(() => {
'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const D=window.SURVEY_DATA, html=document.documentElement;
const defs={
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>',
 down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/>',
 quote:'<path fill="currentColor" stroke="none" d="M10.6 4v5.2c-2.7.3-3.8 1.7-3.9 3.5h3.8V20H2.6v-6.4C2.6 7.9 5.3 4.7 10.6 4Zm10.9 0v5.2c-2.7.3-3.8 1.7-3.9 3.5h3.8V20h-7.9v-6.4c0-5.7 2.7-8.9 8-9.6Z"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 file:'<path d="M6 2.5h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1ZM14 3v5h5M9 12h6m-6 4h5"/>',
 ne:'<path d="M5 19 19 5M6 5h13v13"/>',
 play:'<path fill="currentColor" stroke="currentColor" stroke-width="2.2" d="M5 3.5 20 12 5 20.5z"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',up:'<path d="M12 21V3m-7 7 7-7 7 7"/>',plus:'<path d="M12 4v16M4 12h16"/>',
 orbit:'<path d="M5 8c-6 3-4 9 7 9 15 0 13-11 1-11H8m3-3L8 6l3 3"/><circle cx="12" cy="12" r="1"/>',
 pause:'<path stroke-width="3" d="M8 5v14m8-14v14"/>',reset:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 15H3V3h12v1"/>'
};
const svg=k=>'<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+defs[k]+'</svg>';
const icon=k=>'<i data-icon="'+k+'">'+svg(k)+'</i>';
all('i[data-icon]').forEach(i=>i.innerHTML=svg(i.dataset.icon));
const bilingual=all('[data-zh]').map(el=>[el,el.innerHTML,el.dataset.zh]);
const motionOK=matchMedia('(prefers-reduced-motion: no-preference)').matches;
const tr=(en,zh)=>html.lang==='zh'?zh:en, say=pair=>tr(...pair);
const title=[['Objects','物体'],['Characters','角色'],['Scenes','场景']];
const chosen=[['Rover','探测车'],['Astronaut','宇航员'],['Outpost','前哨站']];
const stepNames=[['Point cloud','点云'],['Mesh topology','网格拓扑'],['Materials','材质'],['Motion','运动']];
const info=[
 [
 ['Samples reveal the shape of the wheels and sensor mast. Without edges, a point alone says little about which surface it belongs to.','采样点勾勒出车轮和传感器支架的形状。单看一个没有连边的点，很难判断它属于哪个表面。'],
 ['Trace the tire tread and the gaps around each hub. Separate wheel meshes allow each wheel to turn independently.','沿轮胎花纹观察轮毂周围的间隙。车轮采用独立网格，才能分别绕轴转动。'],
 ['Watch how the light moves across the rubber tires, painted panels and reflective sensor glass as you turn the rover.','转动探测车，观察光线在橡胶轮胎、漆面外壳和传感器玻璃上呈现的不同反射。'],
 ['The wheel hubs spin, the suspension rises and the sensor pans. Watch how the camera stays attached to the mast through each turn.','轮毂转动、悬挂起伏，传感器左右摆动。观察相机转向时与支架的连接。']
 ],[
 ['Orbit the scan to see where the arms meet the torso. The gaps under the arms are hard to recover from one view.','旋转点云，查看手臂与躯干的交接处。腋下空隙很难仅用一个视角还原。'],
 ['Look at the joints between the rigid suit segments. These edges define where one part ends and another can rotate.','观察航天服硬质部件之间的关节。边界决定了相邻部件在哪里分开和旋转。'],
 ['The dark visor reflects the environment. The fabric and rigid shell scatter light differently as the view changes.','深色面罩映出周围环境。改变视角，观察织物和硬质外壳对光线的不同反应。'],
 ['Follow one foot through a stride. Its path combines the rotation of the hip, knee and ankle with the rise of the pelvis.','跟踪迈步时一只脚的轨迹，观察髋、膝、踝的转动如何与骨盆起伏相配合。']
 ],[
 ['The sample cloud shows the station’s footprint and the space above the roof. Rotate it to separate the antenna from the buildings.','点云展示了前哨站的占地范围和屋顶上方的空间。旋转模型，分辨天线与建筑的轮廓。'],
 ['Follow the edges of the doorway. Sliding panels need a gap in the wall and space on either side to open.','沿舱门边缘查看网格。滑动门需要墙体留出开口，两侧也要留出收纳门板的空间。'],
 ['The glazed openings and painted wall panels share the same lighting. Orbit the station to compare their reflections.','观察同一光照下的玻璃和涂装墙板。绕前哨站旋转，对比两种表面的反射。'],
 ['Track the moving antenna and the sliding doors. Each part needs an unobstructed path through the surrounding structure.','观察天线旋转和舱门开合。每个活动部件的运动路径都要避开周围结构。']
 ]
];
let current=0, asset=3,stage=2,view=null,paused=!motionOK;
const menu=$('#menu'), header=$('#header');
function toggleNav(flag){header.classList.toggle('open',flag);$('#nav-toggle').setAttribute('aria-expanded',String(flag));$('#nav-toggle i').innerHTML=svg(flag?'close':'menu')}
$('#nav-toggle').onclick=()=>toggleNav(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(header.classList.contains('open')&&!e.composedPath().includes($('#nav-toggle')))toggleNav(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
const links=all('#menu a'),sections=links.map(el=>$(el.hash));
// Long fragment jumps should not start every demonstration en route.
// Leave navigation, focus, history and the URL to the browser.
let smoothTimer;
function directJump(target){
 if(!target||Math.abs(target.getBoundingClientRect().top)<innerHeight*1.8)return;
 html.style.scrollBehavior='auto';
 clearTimeout(smoothTimer);
 smoothTimer=setTimeout(()=>html.style.removeProperty('scroll-behavior'),180)
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]');
 if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)directJump(document.getElementById(link.hash.slice(1)))
},true);
const progressBar=$('.progress');
let queued=false,activeLink=-1,sectionTops=null,scrollRange=1;
function onScroll(){
 queued=false;
 if(!sectionTops){
  sectionTops=sections.map(s=>s.getBoundingClientRect().top+scrollY);
  scrollRange=Math.max(1,html.scrollHeight-innerHeight)
 }
 const f=scrollY/scrollRange;
 const idx=f>.998?links.length-1:Math.max(0,sectionTops.findLastIndex(y=>y<scrollY+Math.max(110,innerHeight*.3)));
 header.classList.toggle('scrolled',scrollY>25);
 progressBar.style.transform='scaleX('+Math.min(1,f)+')';
 if(idx!==activeLink){
  (links[activeLink]||links[0]).removeAttribute('aria-current');
  links[idx].setAttribute('aria-current','location');activeLink=idx;
 }
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(onScroll)}}
function updateOffsets(){sectionTops=null;schedule()}
const sectionSizes=new ResizeObserver(updateOffsets);
for(const section of [...sections,document.body])sectionSizes.observe(section);
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',updateOffsets);onScroll();
const cover=$('#cover'), coverControl=$('#cover-control'), movie=$('#movie');
// The PDF outline sets the page destinations. Counts use unique records per chapter.
const topicsBySection={
 2:[[4,'3D representations','三维表示'],[4,'Generative paradigms','生成范式']],
 3:[[6,'Objects','物体数据'],[6,'Avatars','角色数据'],[6,'Scenes','场景数据'],[7,'Data gaps','结构性缺口']],
 7:[[20,'Fidelity','几何与外观保真度'],[20,'Usability','可用性与部署'],[21,'Scene & human evaluation','场景与人工评测']],
 8:[[22,'Data & control','数据与可控性'],[22,'Physics','物理约束'],[22,'Persistent state','持久状态'],[23,'Scale, cost & society','规模、效率与社会影响']]
};
const chaptersIndex=[
 [['Introduction','引言'],['What makes a model <em>usable?</em>','模型何时可以交付？'],['A render shows the shape. Try opening a drawer or closing a pair of scissors and the hidden structure starts to matter. The survey follows three asset types from data to use in a scene.','抽屉能否拉开，剪刀能否合拢？这些操作能暴露静态渲染看不见的结构问题。综述从数据出发，追踪物体、角色与场景如何进入实际应用。']],
 [['Representations','表示与生成'],['How is shape <em>stored?</em>','如何描述形状？'],['A point cloud samples a surface. A mesh records how those samples connect. The representation controls what an artist can edit, while the learning objective shapes what the model preserves.','点云对表面采样，网格还记录点之间的连接。三维表示决定了艺术家可以编辑哪些信息，学习目标则影响模型会保留哪些特征。']],
 [['Data & benchmarks','数据与基准'],['What do datasets <em>capture?</em>','数据覆盖了什么？'],['Compare part labels, captured motion and room layouts. Which datasets record how parts move, how clothes deform or whether a room is traversable?','对照物体部件、角色动作与室内布局的标注。哪些数据集记录部件怎样运动、衣物如何变形，或房间能否通行？']],
 [['Objects & props','通用物体与道具'],['From surface to <em>asset</em>','从表面到资产'],['Follow one object through geometry, topology and appearance. The car in the studio lets you trace a stripe from its flat texture map onto the curved body.','沿几何、拓扑与外观三条路线观察同一个物体。在工坊里，可以追踪平面贴图上的条纹如何贴合弯曲的车身。']],
 [['Characters & avatars','角色与化身'],['Where does a limb <em>bend?</em>','关节如何弯曲？'],['Start with a body template, then compare full-body synthesis with head and face models. A moving elbow shows how bone placement and skin weights affect the surface.','从人体模板出发，对照全身合成与头部、面部建模。弯曲手肘，观察骨骼位置与蒙皮权重如何影响皮肤表面。']],
 [['Scenes & environments','场景与环境'],['From props to <em>places</em>','从物体到场景'],['Layout gives objects a place and a relationship to their surroundings. Trace the path from populating a room to building terrain and interactive worlds.','布局决定物体的位置及其与周围环境的关系。从室内物体摆放出发，进一步看地形、远景与可交互世界的生成。']],
 [['Evaluation','评测协议'],['Does it <em>work?</em>','资产能正常使用吗？'],['Compare geometry and appearance, then test the exported asset. Ask several people to carry out the same interaction in the scene and report where the task fails.','先衡量几何和外观的保真度，再测试导出后的资产。让不同使用者在场景中完成同一项交互，记录任务在哪一步失败。']],
 [['Open challenges','开放挑战'],['What persists <em>after an edit?</em>','编辑后还剩下什么？'],['Can generated worlds preserve edits, respect physical constraints and remember actions? Scaling up also raises questions about computation, data rights and consent.','生成的世界如何保留编辑、遵守物理约束并记住操作结果？扩大规模还涉及算力成本、数据权利与使用授权。']],
 [['Conclusion','结论'],['From a render to <em>interaction</em>','从渲染走向交互'],['The next test depends on the task. Look for editable surfaces on an object, joint deformation on a character and navigable space in a scene.','验证方法取决于资产的用途。物体要看表面是否可编辑，角色要看关节如何变形，场景则要检查通行空间。']]
];
let pageIndex=0;
const pad=x=>String(x).padStart(2,'0');
function refs(section,query=''){
 if(window.openSurveyLibrary)window.openSurveyLibrary({section,query});
 else location.hash='library'
}
function showGuide(n=pageIndex,byKey=false){
 pageIndex=(n+9)%9;
 const entry=D.sections[pageIndex],sec=entry.id;
 const papers=D.references.filter(r=>r.sections.includes(sec));
 const index=$('.folio-index');
 index.setAttribute('aria-label',tr('Survey chapters','论文章节'));
 if(!index.children.length ||index.lang!==html.lang){
  index.lang=html.lang;
  index.innerHTML=chaptersIndex.map(([label],i)=>'<button type="button" data-page="'+i+'"><small>'+pad(i+1)+'</small>'+say(label)+icon('arrow')+'</button>').join('');
  [...index.children].forEach((b,i)=>b.onclick=()=>showGuide(i))
 }
 [...index.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(pageIndex===i)));
 const active=index.children[pageIndex];
 if(byKey)active.focus({preventScroll:true});
 if(index.scrollWidth>index.clientWidth+1)index.scrollLeft=active.offsetLeft-(index.clientWidth-active.clientWidth)/2;
 const href='downloads/paper.pdf#page='+entry.page;
 const part=chaptersIndex[pageIndex];
 const annotation=tr('Section ','第 ')+pad(sec)+tr('',' 节')+' <i></i> '+tr('Page ','第 ')+pad(entry.page)+tr('',' 页');
 const link=papers.length?'<button class="ref-link" type="button">'+tr(papers.length+' cited papers',papers.length+' 篇引用文献')+icon('arrow')+'</button>':'<button class="ref-link" type="button">'+tr('Cite this survey','引用本文')+icon('quote')+'</button>';
 $('.folio-text').innerHTML='<div class="folio-copy"><small>'+annotation+'</small><h2>'+say(part[1])+'</h2><p>'+say(part[2])+'</p><div><a href="'+href+'" class="pill watch" target="_blank" rel="noopener">'+tr('Read section','阅读本节')+icon('ne')+'</a>'+link+'</div></div>';
 if(topicsBySection[sec]){
  const ul=document.createElement('ul');ul.className='guide-topics';
  ul.innerHTML=topicsBySection[sec].map(([pg,en,cn],i)=>'<li><a href="downloads/paper.pdf#page='+pg+'" target="_blank" rel="noopener">§'+sec+'.'+(i+1)+' '+tr(en,cn)+' ↗</a></li>').join('');
  $('.folio-copy p').after(ul)
 }
 if(sec>=4 && sec<=6){
  const a=document.createElement('a');a.className='folio-jump';a.href='#'+['objects','avatars','scenes'][sec-4];
  a.innerHTML=tr('Explore '+(sec===4?3:4)+' topics','进入本章 '+(sec===4?3:4)+' 个小节')+icon('down');
  $('.folio-copy').append(a)
 }
 $('.folio-text button').onclick=()=>papers.length?refs(sec):openDialog('cite');
 const a=$('.paper-stack');a.href=href;a.setAttribute('aria-label',tr('Read PDF page ','阅读 PDF 第 ')+entry.page+tr('',' 页'));
 const sheet=$('.sheet');
 sheet.src='assets/edition/page-'+entry.page+'.webp';
 $('.sheet-back').src='assets/edition/page-'+D.sections[(pageIndex+1)%9].page+'.webp';
 if(motionOK && sheet.animate)sheet.animate([{transform:'translateX(-9%) rotate(-8deg)',opacity:.4},{transform:'rotate(-4deg)',opacity:1}],{duration:430,easing:'cubic-bezier(.16,.8,.37,1)'});
 $('.turn-pages span').textContent=pad(sec)+' / 09';
 buttonLabel($('#prior-page'),tr('Previous section','上一节'));
 buttonLabel($('#next-page'),tr('Next section','下一节'));
 $('.ref-link[href="#library"] span').textContent=tr('All '+D.references.length+' papers','全部 '+D.references.length+' 篇文献');
}
$('#prior-page').onclick=()=>showGuide(pageIndex-1);
$('#next-page').onclick=()=>showGuide(pageIndex+1);
$('.folio-index').onkeydown=e=>{
 const k=['ArrowUp','ArrowLeft'].includes(e.key)?-1:['ArrowDown','ArrowRight'].includes(e.key)?1:0;
 if(k){e.preventDefault();showGuide(pageIndex+k,true)}
};
$('.ref-link[href="#library"]').onclick=e=>{if(window.openSurveyLibrary){e.preventDefault();window.openSurveyLibrary({})}};

function alignGuide(){
 const rail=$('.folio-index'),active=rail.querySelector('[aria-pressed=true]');
 if(active&&rail.clientWidth<rail.scrollWidth)rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2;
}
if(window.ResizeObserver)new ResizeObserver(alignGuide).observe($('.folio-index'));
function sourcesForStudies(){
 for(const [id,sec] of [['compare','7.1'],['motion','7.2']]){
  const headline=$('#'+id+' .overline');
  let row=headline.parentElement;
  if(!row.classList.contains('context-head')){
   const box=document.createElement('div');box.className='context-head';row.insertBefore(box,headline);
   box.append(headline);row=box;
  }
  row.querySelector('.study-link')?.remove();
  row.insertAdjacentHTML('beforeend','<div class="study-link"><a href="downloads/paper.pdf#page=20" target="_blank" rel="noopener">'+tr('Read §','阅读 §')+sec+icon('ne')+'</a><button>'+tr('Related papers','相关文献')+icon('arrow')+'</button></div>');
  row.querySelector('.study-link button').onclick=()=>refs(7,'§'+sec)
 }
}
if(motionOK&&'IntersectionObserver' in window){
 const lift=new IntersectionObserver(items=>{
  for(const item of items)if(item.isIntersecting){
   lift.unobserve(item.target);
   if(item.target.animate)item.target.animate([{opacity:.18,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.16,.76,.27,1)'});
  }
 },{rootMargin:'0px 0px 25px 0px'});
 all('.section-intro,.guide-header').forEach(e=>lift.observe(e))
}

const garage=[
 {
  id:'parallax',title:['Supercar','时空超跑'],
  full:['A silver track car accelerates through a tunnel into a city at sunrise','银钛超跑穿过光环隧道，驶入日出时的城市高架'],
  heading:['Through the <em>light gate</em>','穿越光门的时空超跑'],
  lead:['Follow a titanium body shell through the paint shop. Watch the wheel assemblies lock into place before the car accelerates through the light gate.','观察银钛车壳的成形、展开与涂装。轮组装配完成后，跟随超跑冲出隧道，穿过光门驶向日出的城市。'],
  credit:['An original Blender film. The two main body panels illustrate Sections 4.1–4.3. A shader traces the mesh patterns. Wheel rotation follows a keyframed path.','原创建模与 Blender 动画。两片主车壳演示第 4.1 至 4.3 节的制作流程。网格线由着色器绘制，车轮按关键帧路径的里程转动。'],
  times:[0,5,9,12,16,20,26,34],
  labels:[['Geometry','几何生成'],['Topology','网格拓扑'],['UV unwrap','UV 展开'],['Paint','材质涂装'],['Assembly','轮组装配'],['Launch','隧道加速'],['Daybreak','穿越光门']],
  notes:[
   ['A beam moves from nose to tail. It traces the fenders and reveals the surface between the profile curves.','扫描光从车头移向车尾，勾出翼子板的轮廓，曲线之间逐渐显出车身表面。'],
   ['The scan compares a triangular pattern with the flow of the quad grid. The two body panels contain 16,192 quads.','扫描线掠过前舱，比较三角形线网与沿车身转折的四边网格。两片主车壳共含 16,192 个四边面。'],
   ['The two body panels lift away and flatten into UV islands. Follow the checker pattern around the wheel arches.','左右车壳升起，展开为两个 UV 岛。轮拱附近棋盘格的变化显示曲面与平面之间的尺度差异。'],
   ['Orange stripes travel along the panels. Roughness controls the reflections and a normal map adds fine detail to the surface.','橙黑条纹沿车壳铺开。粗糙度控制反射的锐利程度，法线贴图呈现细小的表面纹理。'],
   ['The ceramic brake discs, rims, spokes and center locks line up on each axle. The calipers stay on their carriers as the wheels begin to turn.','陶瓷刹车盘、轮圈、辐条和中心锁沿轮轴归位。车轮转动时，卡钳留在支架上。'],
   ['The camera pulls back from the spinning front wheel. Watch the overhead lights pass across the roof and travel down the door.','镜头从旋转的前轮拉远，隧道灯光掠过车顶和车门，车尾的光迹逐渐拉长。'],
   ['Concentric rings give way to a sunlit viaduct. The camera circles the car and rises above the skyline.','同心光环过后，阳光照亮高架桥面。镜头绕过车身，从上方看超跑驶向城市深处。']
  ]
 },
 {
  id:'morpho',title:['Mechanical butterfly','机械蝶'],
  full:['From a silver drop to a mechanical butterfly in flight','一滴银液化为机械蝶，飞入月下莲池'],
  heading:['The making of <em>a butterfly</em>','机械蝶的第一次飞行'],
  lead:['Follow four wings from bare geometry to a first flight over a lotus pond. Select a chapter to examine the mesh, its materials or the moving parts.','银滴落入水中，涟漪间升起一只机械蝶。点击章节，查看四片翅面如何成形、展开、着色并开始运动。'],
  credit:['An original Blender animation connecting geometry, topology and appearance in Section 4 with articulation and scene integration in Sections 5–7.','这部原创 Blender 动画用同一只机械蝶演示第 4 节的几何、拓扑与外观，并串联第 5 至 7 节的关节运动与场景应用。'],
  times:[0,5,9,13,19,22,31],labels:[
 ['Geometry','几何生成'],['Topology','网格拓扑'],['UV unwrap','UV 展开'],
 ['Materials','材质贴图'],['Articulation','翼根装配'],['Flight','飞入场景']
],
  notes:[
 ['A drop strikes the surface. Samples gather into four curved wings around the central movement.','银滴触水，采样点向中央机芯聚拢，逐渐形成四片弧形翅面。'],
 ['A sweep across the same wing compares dense triangles with a grid of 450 quads per wing.','沿同一片翅面观察密集三角网和有序四边网格的区别。每片翅面有 450 个四边面。'],
 ['The edges light up. The four wings flatten into separate UV islands. A checker pattern reveals how they use the texture space.','翼缘亮起，四片翅面展开成互不重叠的 UV 岛。观察棋盘格，检查纹理在各处的尺度。'],
 ['Base color supplies the pattern. Roughness controls the spread of highlights. The normal map catches light on the tiny scales.','底色描绘翅纹，粗糙度控制高光的宽窄，法线贴图让细小的鳞片在光下显形。'],
 ['The pins slide into the wing roots. Forewings and hindwings turn about separate pivots, slightly out of phase.','销轴嵌入翼根。前后翅绕独立的转轴先后摆动，带动双翼扇起。'],
 ['The butterfly banks over a lotus pond. Petals pass in front of it as the reflections move across its wings.','机械蝶侧身掠过莲池。花瓣从镜头前经过，水面与灯火的光在翅面上移动。']
]
 }
];
let selected=0,carousel=0,{times,labels,notes}=garage[0];
const stamp=[{cover:0,movie:0},{cover:0,movie:0}];
const chapterAt=t=>Math.max(0,Math.min(labels.length-1,times.findLastIndex(x=>x<=t)));
const quality=$('#quality');
let fullQuality=false,qualityChosen=false;
const sourceToggle=$('#cover-source');
let useSource=false;
const coverPath=id=>useSource?'assets/'+id+'.mp4':window.previewFilm(id);
function labelSource(){
 sourceToggle.setAttribute('aria-pressed',String(useSource));
 buttonLabel(sourceToggle,useSource?tr('Return to adaptive video','恢复自动画质'):tr('Play the original 1600 × 800 film','播放 1600 × 800 原片'))
}
sourceToggle.onclick=()=>{
 const at=cover.currentTime,running=!cover.paused,film=garage[selected].id;
 // Keep the current shot visible while a native range seek is pending.
 if(cover.readyState>=2&&cover.videoWidth){
  try{
   const still=document.createElement('canvas');
   still.width=cover.videoWidth;still.height=cover.videoHeight;
   still.getContext('2d').drawImage(cover,0,0);
   cover.poster=still.toDataURL('image/jpeg',.94);
  }catch{}
 }
 window.firstShot?.dispose();
 useSource=!useSource;labelSource();
 cover.pause();cover.loop=true;cover.preload='auto';
 cover.src=coverPath(film);cover.currentTime=at;
 allowCover=running;syncCover()
};
const filmPath=id=>fullQuality?'assets/'+id+'.mp4':window.previewFilm(id);
movie.src=filmPath('parallax');
function qualityLabel(){
 quality.setAttribute('aria-pressed',String(fullQuality));
 buttonLabel(quality,fullQuality?tr('Use the lighter video','切换到流畅版'):tr('Play the full-resolution film','播放高清原片'));
}
quality.onclick=()=>{
 qualityChosen=true;
 const t=movie.currentTime,rate=movie.playbackRate,playing=!movie.paused;
 fullQuality=!fullQuality;qualityLabel();
 movie.pause();movie.src=filmPath(garage[selected].id);
 movie.defaultPlaybackRate=movie.playbackRate=rate;
 if(t>0)movie.currentTime=t;
 if(playing)playFilm();else movie.preload='metadata';
};
function audioControl(){
 const on=!movie.muted&&movie.volume>0;
 const b=$('#fx');
 b.hidden=selected!==0;
 b.setAttribute('aria-pressed',String(on));
 b.querySelector('span').textContent=on?tr('Sound on','有声'):tr('Sound off','静音');
 buttonLabel(b,on?tr('Mute sound effects','关闭音效'):tr('Play with sound effects','开启音效'));
}
movie.addEventListener('volumechange',audioControl);
$('#fx').onclick=()=>{
 const enable=movie.muted||movie.volume===0;
 if(enable&&!movie.volume)movie.volume=.7;
 movie.muted=!enable;
 if(enable&&movie.paused)playFilm();
 audioControl()
};
function updateFilm(){
 audioControl();qualityLabel();labelSource();
 const clip=garage[selected], length=times.at(-1);
 home.dataset.film=clip.id; $('#film').dataset.film=clip.id;
 $('.duration').textContent='0:'+length;
 $('#film .section-intro h2').innerHTML=say(clip.heading);
 $('#film .section-intro p').textContent=say(clip.lead);
 $('#film .credit').textContent=say(clip.credit);
 seq.setAttribute('aria-label',say(clip.full));
 for(const el of [cover,movie])el.setAttribute('aria-label',say(clip.full));
 all('.film-pick').forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===selected));
  b.querySelector('span').textContent=say(garage[i].title);
 });
 $('.film-choices').setAttribute('aria-label',tr('Select a film','选择影片'));
 $('.switcher').setAttribute('aria-label',tr('Films and artwork','影片与场景'));
}
function swapFilm(i,fromPlayer){
 if(i===selected)return;
 window.firstShot?.dispose();
 cover.loop=true;
 stamp[selected]={cover:cover.currentTime||0,movie:movie.currentTime||0};
 const wasPlaying=!movie.paused;
 movie.pause();cover.pause();selected=i;sampleTime=-1;
 ({times,labels,notes}=garage[selected]);
 const next=garage[i].id;
 for(const el of [cover,movie]){
  el.poster='assets/preview/'+next+'-poster.webp';
  el.preload='none';
  el.src=el===cover?coverPath(next):filmPath(next);
  const resume=stamp[i][el.id];
  if(resume>0&&resume<times.at(-1)-.15)el.currentTime=resume;
 }
 movie.defaultPlaybackRate=movie.playbackRate=1;
 $('#slow').textContent='1×';$('#slow').setAttribute('aria-pressed','false');
 $('.film-start').hidden=false;
 makeCuts();chapters();
 if(fromPlayer&&(wasPlaying||motionOK))playFilm();
}

const home=$('#home'), cuts=$('.cuts'), seq=$('.sequence'), expand=$('.expand-cover');
let background=false,coverPaint=-1;
window.coverBound=true;
let allowCover=motionOK&&!navigator.connection?.saveData&&!window.coverPausedEarly,coverInView=!location.hash||location.hash==='#home',coverFrame=0,lastCut=-1,steps=[];
const pinList=[[],[[.714,.631,2],[.846,.261,1]],[[.749,.27,1],[.792,.679,3]]];
// Direct manipulation of the hero film with a pre-rendered preview every half second.
const seek=$('#seek'),zone=$('.seek-zone'),pop=$('.seek-pop'),now=$('.now');
const frameLabel=t=>'00:'+String(Math.floor(t)).padStart(2,'0');
let scrubbing=false,resumeScrub=false;
function setRail(){
 seek.max=times.at(-1);seek.setAttribute('aria-label',tr('Scrub the opening film','拖动观看首屏影片'));
 $('.seek-reel i').innerHTML=times.slice(1,-1).map(t=>'<b style="left:'+t/times.at(-1)*100+'%"></b>').join('');
 if(pop.dataset.film!==garage[selected].id)pop.firstElementChild.style.backgroundImage='';
 $('#film-name').textContent=selected?'Morpho':'Parallax';
 $('.match-3d').hidden=!!selected;
}
function railAt(t){
 const txt=frameLabel(t);
 if(now.textContent!==txt)now.textContent=txt;
 const p=Math.min(1,t/times.at(-1));
 if(!scrubbing&&Math.abs(seek.valueAsNumber-t)>=.035)seek.value=String(t);
 zone.style.setProperty('--progress',p*100+'%');
}
function loadPreview(){
 const id=garage[selected].id;
 if(pop.dataset.film===id)return;
 pop.dataset.film=id;
 pop.firstElementChild.style.backgroundImage='url(assets/edition/'+id+'-seek.webp)';
}
seek.addEventListener('pointerenter',loadPreview,{passive:true});
seek.addEventListener('focus',loadPreview);
function previewAt(t){
 loadPreview();
 const ix=Math.max(0,Math.min(Math.floor(t*2),times.at(-1)*2-1));
 pop.firstElementChild.style.backgroundPosition=(ix%10*100/9)+'% '+(Math.floor(ix/10)*100/6)+'%';
 pop.lastElementChild.textContent=frameLabel(t)+'  ·  '+say(labels[chapterAt(t)]);
 const x=zone.clientWidth*t/times.at(-1);
 pop.style.left=Math.max(48,Math.min(zone.clientWidth-48,x))+'px'
}
function finishScrub(){
 if(!scrubbing)return;
 scrubbing=false;zone.classList.remove('scrub');
 allowCover=resumeScrub;syncCover()
}
seek.addEventListener('pointerdown',()=>{
 scrubbing=true;resumeScrub=!cover.paused;allowCover=false;cover.pause();
 zone.classList.add('scrub')
});
for(const event of ['pointerup','pointercancel','blur','lostpointercapture'])seek.addEventListener(event,finishScrub);
window.addEventListener('pointerup',finishScrub);
seek.addEventListener('pointermove',e=>{
 const rect=seek.getBoundingClientRect();
 previewAt(Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))*times.at(-1))
});
seek.oninput=()=>{
 let t=Math.min(Number(seek.value),times.at(-1)-1/24);
 previewAt(t);seekCover(t);trackFrame()
};
const filmSource=[
 [['4.1',8],['4.2',10],['4.3',11],['4.3',11],['7.2',20],['6.2',18],['6.3',18]],
 [['4.1',8],['4.2',10],['4.3',11],['4.3',11],['7.2',20],['6.2',18]]
];
function filmLinks(i){
 const [sec,p]=filmSource[selected][i];
 $('#related-page').href='downloads/paper.pdf#page='+p;
 $('#related-page span').textContent=tr('Read §','阅读 §')+sec;
 $('.cinema-refs span').textContent=tr('Related papers','相关文献');
 $('.cinema-refs').onclick=()=>{movie.pause();refs(+sec[0],'§'+sec)};
 $('.match-3d span').textContent=tr('Inspect in 3D','三维拆解')
}
function openStudioFor(i){
 if(current)return inspect(current);
 if(selected)return;
 inspect(3,[0,1,1,2,3,2,2][i]??2,i===2)
}
$('#into-studio').onclick=()=>{if(current){
 const id=current===1?'avatars':'scenes';directJump($('#'+id));location.hash=id
}else openStudioFor(chapterAt(cover.currentTime))};
$('.match-3d').onclick=()=>inspect(3,[0,1,1,2,3,2,2][chapterAt(movie.currentTime)],chapterAt(movie.currentTime)===2);

function seekCover(t){
 // A jump ahead of the streamed data should use native byte-range seeking.
 if(window.firstShot){
  const b=cover.buffered;
  if(!b.length||t>b.end(b.length-1)-.05){window.firstShot.exit(t,!cover.paused);return}
 }
 if(!cover.readyState)cover.preload='auto';
 cover.currentTime=t
}
function makeCuts(){
 cuts.innerHTML=labels.map((r,i)=>'<button class="cut" data-ch="'+i+'"><span class="cut-line"></span><span class="cut-name"><b>0'+(i+1)+'</b>'+say(r)+'</span></button>').join('');
 steps=all('.cut');
 steps.forEach((b,i)=>{
  buttonLabel(b,say(labels[i])+' · 0:'+String(times[i]).padStart(2,'0')+' · '+say(notes[i]));
  b.onclick=()=>{if(current!==0)slide(selected);seekCover(times[i]+.01);allowCover=true;movie.pause();syncCover()}
 });
 lastCut=-1;
 buttonLabel(expand,tr('Play in full screen','全屏观看'));
 cuts.setAttribute('aria-label',tr('Choose a stage','选择制作阶段'));
 updateFilm();setRail();
}
function reflectCover(){
 coverControl.hidden=!!cover.error;
 coverControl.querySelector('i').innerHTML=svg(cover.paused?'play':'pause');
 buttonLabel(coverControl,cover.paused?tr('Play animation','播放首屏动画'):tr('Pause animation','暂停首屏动画'));
}
// Low-resolution light spill. Draw only while the opening is visible.
const spill=document.createElement('canvas');
spill.setAttribute('aria-hidden','true');
spill.className='light-spill';
spill.width=26;spill.height=13;
cover.before(spill);
const blur2D=spill.getContext('2d',{alpha:false});
// Apply the light spill on a tiny surface instead of blurring the entire hero.
if(blur2D && 'filter' in blur2D)blur2D.filter='blur(1.4px) saturate(1.4)';
let sampleTime=-1;
function edgeLight(t){
 if(!blur2D||selected!==0||cover.readyState<2||cover.seeking||!coverInView||
 document.hidden||document.fullscreenElement||innerWidth<=900)return;
 if(Math.abs(t-sampleTime)<.2&&!cover.paused)return;
 blur2D.globalAlpha=(cover.paused||Math.abs(t-sampleTime)>1) ? .97 : .46;
 blur2D.drawImage(cover,0,0,spill.width,spill.height);
 sampleTime=t
}
const nextCoverFrame=cover.requestVideoFrameCallback?.bind(cover)||requestAnimationFrame;
const stopCoverFrame=cover.cancelVideoFrameCallback?.bind(cover)||cancelAnimationFrame;
function trackFrame(){
 if(coverFrame)stopCoverFrame(coverFrame);
 coverFrame=0;
 if(current!==0)return;
 const t=cover.currentTime,k=chapterAt(t);
 if(!cover.paused&&coverInView&&!document.hidden&&!background&&lastCut===k&&t>=coverPaint&&t-coverPaint<.038){
  coverFrame=nextCoverFrame(trackFrame);return
 }
 coverPaint=t;
 edgeLight(t);railAt(t);
 if(k!==lastCut){
  lastCut=k;home.dataset.cut=k;
  $('#take-name').textContent=pad(k+1)+'  '+say(labels[k]);
  steps.forEach((b,i)=>{
   if(i===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
   b.style.setProperty('--done',i<k?'100%':'0%');
  })
 }
 if(steps[k])steps[k].style.setProperty('--done',Math.min(100,(t-times[k])/(times[k+1]-times[k])*100)+'%');
 coverControl.style.setProperty('--progress',String(100-100*t/times.at(-1)));
 if(!cover.paused&&coverInView&&!document.hidden)coverFrame=nextCoverFrame(trackFrame)
}
function syncCover(){
 const wanted=!background&&allowCover&&current===0&&(coverInView||document.fullscreenElement===cover)&&!document.hidden&&movie.paused;
 if(wanted&&cover.paused){const p=cover.play();if(p)p.catch(reflectCover)}
 else if(!wanted&&!cover.paused)cover.pause();
 reflectCover();trackFrame()
}
cover.muted=cover.defaultMuted=true;
cover.addEventListener('click',()=>{
 if(!cover.controls&&document.fullscreenElement!==cover)coverControl.click()
});
cover.addEventListener('playing',()=>{reflectCover();trackFrame()});
cover.addEventListener('pause',()=>{reflectCover();trackFrame()});
cover.addEventListener('loadeddata',trackFrame);cover.addEventListener('seeked',trackFrame);
cover.addEventListener('error',()=>{coverControl.hidden=!!cover.error});
coverControl.addEventListener('click',()=>{allowCover=cover.paused;movie.pause();syncCover()});
expand.onclick=async()=>{
 if(current!==0)slide(selected);
 movie.pause();allowCover=true;syncCover();
 try{
  if(cover.requestFullscreen){await cover.requestFullscreen();cover.controls=true}
  else if(cover.webkitEnterFullscreen)cover.webkitEnterFullscreen();
  else throw new Error('inline');
 }catch(e){movie.currentTime=cover.currentTime;playFilm();watchPosition()}
};
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement!==cover&&cover.controls){cover.controls=false;cover.muted=true;allowCover=!cover.paused;syncCover()}});
document.addEventListener('visibilitychange',syncCover);
// The fixed header can leave a thin strip of the hero intersecting
// above Guide. Do not start a full download underneath the header.
const coverWatcher=new IntersectionObserver(entries=>{
 const e=entries.at(-1);
 coverInView=e.isIntersecting&&e.intersectionRatio>=.13;
 syncCover()
},{threshold:[0,.13]});
if(coverInView)coverWatcher.observe(home);
else{
 // Let native fragment navigation settle before observing the hero.
 html.style.scrollBehavior='auto';
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  html.style.removeProperty('scroll-behavior');
  coverWatcher.observe(home)
 }))
}
function slide(n,fromPlayer=false){
 carousel=(n+4)%4;
 current=Math.max(0,carousel-1);
 if(current===0)swapFilm(carousel,fromPlayer);
 home.classList.toggle('morpho',current===0);
 home.dataset.slide=String(carousel);
 $('#into-studio').hidden=selected===1&&!current;
 $('#into-studio span').textContent=current===1?tr('Explore characters','查看角色'):current===2?tr('Explore scenes','查看场景'):tr('Inspect in 3D','三维拆解');
 $('.take').hidden=!!current;
 header.classList.toggle('night',current===0);
 seq.hidden=current!==0;
 all('.land').forEach((a,i)=>{
  if(i===current&&a.dataset.full&&!a.src)a.src=a.dataset.full;
  a.classList.toggle('active',i===current)
 });
 all('.thumb').forEach((a,i)=>{a.setAttribute('aria-pressed',String(i===carousel));buttonLabel(a,say(i<2?garage[i].title:title[i-1]));a.querySelector('span').textContent=i===0?tr('Supercar','时空超跑'):i===1?tr('Butterfly','机械蝶'):say(title[i-1])});
 $('#slide-name').textContent=say(current===0?garage[selected].title:title[current]);$('#slide-count').textContent='0'+(carousel+1);
 $('.pin-layer').innerHTML=pinList[current].map(([x,y,k])=>{
  const text=say(title[current])+' · '+say(stepNames[k]);
  return '<button class="pin" style="left:'+x*100+'%;top:'+y*100+'%" aria-label="'+text+'" data-k="'+k+'">'+icon('plus')+'<span class="pin-label">'+text+' ↗</span></button>';
 }).join('');
 all('.pin').forEach(p=>p.onclick=()=>{
  inspect(current,+p.dataset.k)
 });
 syncCover();
}
all('.thumb').forEach((b,i)=>{
 const ready=()=>{
  const full=all('.land')[i-1];
  if(full?.dataset.full&&!full.src)full.src=full.dataset.full
 };
 b.addEventListener('pointerenter',ready,{passive:true});
 b.addEventListener('focus',ready);
 b.onclick=()=>slide(i)
});
all('.film-pick').forEach((b,i)=>b.onclick=()=>{if(selected!==i)slide(i,true);else if(movie.paused)playFilm()});
$('#prev').onclick=()=>slide(carousel-1);$('#next').onclick=()=>slide(carousel+1);
$('.switcher').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(carousel+(e.key==='ArrowRight'?1:-1));all('.thumb')[carousel].focus()}};
let touch;
$('.art').addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true});
$('.art').addEventListener('touchend',e=>{if(!touch)return;const f=e.changedTouches[0],dx=f.clientX-touch.clientX;if(Math.abs(dx)>Math.max(46,Math.abs(f.clientY-touch.clientY)*1.8))slide(carousel+(dx<0?1:-1));touch=null});

const names=D.authors.map(a=>'<span>'+a.name+'<sup>'+a.affiliations.join(',')+a.marks+'</sup></span>');
$('.byline').innerHTML=names.join('');
function watchPosition(){
 const player=$('.film-player').getBoundingClientRect(), intro=$('#film .film-selector').getBoundingClientRect(), nav=header.offsetHeight;
 const y=player.bottom-intro.top+nav+105<=innerHeight?intro.top-nav-22:player.top-nav-Math.max(8,(innerHeight-nav-player.height)/2);
 window.scrollBy({top:y,behavior:motionOK&&Math.abs(y)<innerHeight*1.8?'smooth':'instant'})
}
function playFilm(){
 const p=movie.play();
 if(p)p.catch(()=>{$('.film-start').hidden=false});
}
function chapters(){
 $('.chapters').innerHTML=labels.map((label,i)=>'<button data-sec="'+times[i]+'"><img src="assets/edition/'+garage[selected].id+i+'.webp" alt="" loading="lazy"><span>'+say(label)+'</span><small>0:'+pad(times[i])+'</small></button>').join('');
 $('#film-script ol').innerHTML=notes.map(n=>'<li>'+say(n)+'</li>').join('');
 all('.chapters button').forEach(b=>b.onclick=()=>{movie.currentTime=+b.dataset.sec;playFilm()});chapterBar();
}
function chapterBar(){
 const t=movie.currentTime, n=chapterAt(t);
 const key=selected+'-'+html.lang+'-'+n;
 if(movie.dataset.scene!==key){movie.dataset.scene=key;filmLinks(n);
 $('.shot-index').textContent='0'+(n+1);
 $('.shot-text').textContent=say(notes[n]);
 $('#slow').title=tr('Change playback speed','切换播放速度');
 $('#slow').setAttribute('aria-label',$('#slow').title);
 }
 all('.chapters button').forEach((b,i)=>{
 const on=t>=times[i]&&(t<times[i+1]||i===labels.length-1);if(on)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 b.style.setProperty('--played',Math.max(0,Math.min(100,(t-times[i])/(times[i+1]-times[i])*100))+'%')
 })
}
$('#slow').onclick=()=>{
 movie.playbackRate=movie.playbackRate===1 ? .5 : movie.playbackRate===.5 ? .25 : 1;
 $('#slow').textContent=movie.playbackRate+'×';
 $('#slow').setAttribute('aria-pressed',String(movie.playbackRate!==1));
};
movie.addEventListener('play',()=>{$('.film-start').hidden=true;syncCover()});
movie.addEventListener('pause',syncCover);
movie.addEventListener('ended',()=>$('.film-start').hidden=false);
movie.addEventListener('timeupdate',chapterBar);
$('.film-start').onclick=playFilm;
$('#watch').onclick=e=>{
 e.preventDefault();
 if(movie.ended)movie.currentTime=0;
 if(!qualityChosen&&!fullQuality&&!navigator.connection?.saveData)quality.click();
 playFilm();watchPosition()
};
const watchObserver=new IntersectionObserver(events=>{if(events[0].isIntersecting)movie.dataset.inview='1';else if(movie.dataset.inview){movie.pause();delete movie.dataset.inview}});
watchObserver.observe(movie);
// Let readers see the film as they reach it. Respect explicit playback and sound choices.
let filmStarted=false,filmCue=0,autoFilm=false;
const quietFilms=matchMedia('(prefers-reduced-motion: reduce)');
const cancelFilmCue=()=>{filmStarted=true;autoFilm=false;clearTimeout(filmCue)};
for(const ev of ['pointerdown','keydown'])$('#film').addEventListener(ev,cancelFilmCue,{capture:true,passive:true});
movie.addEventListener('play',()=>{filmStarted=true});
quietFilms.addEventListener('change',()=>{if(autoFilm&&quietFilms.matches)movie.pause()});
new IntersectionObserver(([entry])=>{
 clearTimeout(filmCue);
 if(filmStarted||entry.intersectionRatio<.4||quietFilms.matches||navigator.connection?.saveData)return;
 filmCue=setTimeout(()=>{
  if(!background&&!filmStarted&&movie.paused&&movie.muted&&!movie.ended&&!document.hidden&&!quietFilms.matches){
   autoFilm=true;playFilm()
  }
 },290)
},{threshold:[0,.4]}).observe(movie);
const carStages=[['Body shape','车身几何'],['Topology & UV','拓扑与 UV'],['Material maps','材质贴图'],['Wheel assembly','轮组装配']];
const carNotes=[
 ['Look along the unpainted fender. The curved shoulder has to meet the hood while leaving room for a wheel to turn.','沿着未上漆的翼子板观察，弧形肩线与前舱盖衔接的同时还要留出轮拱空间。'],
 ['The two shells have 16,192 quads in total. Flatten them into two UV islands. The checker pattern makes changes in scale visible.','两片车壳共有 16,192 个四边面。将它们展开成两个 UV 岛，观察棋盘格在曲面与平面上的尺度变化。'],
 ['The orange stripe follows the body panels. Switch maps to see which channel carries the color, controls reflections or adds fine surface detail.','沿车壳观察橙色拉花。切换贴图，分辨哪些信息决定底色、控制反射或呈现细微的表面起伏。'],
 ['Pull the wheels away from the body along their axles. Follow the brake assembly and the parts that rotate with the rim.','让轮组沿车轴离开车身。观察制动组件，找出随轮圈一起旋转的部件。']
];
const host=$('#vehicle'),exhibit=$('#exhibit');
let carView=null,shownStage=-1,shownAsset=-1,uv=0,channel='paint',spread=0,angle=null;
const studioPapers=[
 [['4.1',8],['4.2',10],['4.3',11],['7.2',20]],
 [['5.2',12],['5.1',12],['5.2',12],['5.4',15]],
 [['6.1',17],['6.2',18],['6.2',18],['6.4',19]]
];
const carShown=()=>asset===3;
// Download the renderer, geometry and maps in parallel. Create the
// graphics context only on approach, or when a reader asks to inspect.
let loaded=false,live,loadingThree=false,studioTimer=0,warmTimer=0,viewerWanted=false;
const pipeline=$('#pipeline'),surface=$('#pipeline .view');
function prepareViewer(){
 clearTimeout(warmTimer);
 pipeline.classList.add('nearby');
 if(carShown()&&!carView)window.preloadCarView?.();
 if(loadingThree||window.THREE)return;
 loadingThree=true;
 const script=document.createElement('script');
 script.src='assets/vendor/three.min.js';
 script.onload=()=>{
  if(!window.THREE)return script.onerror();
  loadingThree=false;
  if(viewerWanted)startViewer()
 };
 script.onerror=()=>{
  loadingThree=false;surface.removeAttribute('aria-busy');script.remove();
  if(viewerWanted&&!carView&&carShown())carView=window.createCarView(host)
 };
 document.head.append(script)
}
function startViewer(){
 clearTimeout(studioTimer);viewerWanted=true;
 if(!window.THREE){
  surface.setAttribute('aria-busy','true');
  prepareViewer();return
 }
 surface.removeAttribute('aria-busy');
 loaded=true;
 if(carShown()){
  if(view)view.pause(true);
  if(!carView&&window.createCarView)carView=window.createCarView(host);
  if(carView){
   if(shownStage!==stage||shownAsset!==asset){
    carView.set(stage);
    if(stage===1&&uv)carView.setUnwrap(uv);
    if(stage===2)carView.setChannel(channel);
    if(stage===3&&paused)carView.setExplode(spread);
    if(angle!==null)carView.setAngle(angle)
   }
   carView.pause(paused||background)
  }
 }else{
  if(carView)carView.pause(true);
  if(!view)view=window.createExhibit(exhibit,asset,stage);
  else if(shownStage!==stage||shownAsset!==asset)view.set(asset,stage);
  view.pause(paused||background)
 }
 shownStage=stage;shownAsset=asset
}
const economize=()=>navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');
const approaching=new IntersectionObserver(entries=>{
 clearTimeout(warmTimer);
 if(entries.at(-1).isIntersecting&&!loaded&&!economize()&&!document.hidden)
  warmTimer=setTimeout(prepareViewer,90)
},{rootMargin:'0px 0px 1900px'});
approaching.observe(pipeline);
const lazyViewer=new IntersectionObserver(entries=>{
 clearTimeout(studioTimer);
 const near=entries.at(-1).isIntersecting;
 if(near&&!loaded)studioTimer=setTimeout(startViewer,35);
 if(!near&&!loaded){viewerWanted=false;surface.removeAttribute('aria-busy')}
},{rootMargin:'0px 0px 660px'});
lazyViewer.observe(pipeline);
for(const type of ['pointerover','focusin','pointerdown']){
 document.addEventListener(type,e=>{
  if(loaded||loadingThree||window.THREE||economize())return;
  if(e.target.closest('a[href="#pipeline"],.match-3d,#objects [data-inspect]')||
     (!current&&e.target.closest('#into-studio')))prepareViewer()
 },{passive:true})
}
pipeline.addEventListener('pointerdown',()=>{if(!loaded)startViewer()},{passive:true});
pipeline.addEventListener('focusin',()=>{if(!loaded)startViewer()});
function buttonLabel(el,v){el.setAttribute('aria-label',v);el.title=v}
function updatePlayback(){
 const b=$('#still');b.innerHTML=icon(paused?'play':'pause');
 buttonLabel(b,paused?tr('Play','播放'):tr('Pause','暂停'));
 const v=carShown()?carView:view;
 if(v)v.pause(paused||background)
}
function studioControls(){
 if(!carShown())return '';
 if(stage===2)return '<div class="layers" role="group" aria-label="'+tr('Material channel','材质通道')+'">'+Object.entries({paint:['Paint','成品'],base:['Base color','底色'],roughness:['Roughness','粗糙度'],normal:['Normal','法线']}).map(([key,val])=>'<button type="button" class="layer" aria-pressed="'+(channel===key)+'" data-map="'+key+'"><i></i>'+say(val)+'</button>').join('')+'</div>';
 if(stage!==1&&stage!==3)return '';
 const unwrap=stage===1,label=unwrap?tr('UV unwrap','UV 展开'):tr('Wheel separation','轮组间距');
 const v=Math.round(100*(unwrap?uv:spread));
 return '<div class="isolate"><label for="isolate">'+label+'</label><output for="isolate" aria-live="off">'+v+'%</output><input id="isolate" type="range" min="0" max="100" step="1" value="'+v+'" style="--pos:'+v+'%"></div>'
}
function pickAngle(y){
 if(live===false||stage===1&&uv>=.995)return;
 angle=y;if(!carView)startViewer();carView?.setAngle(y);paused=true;updatePlayback();
 all('.view-presets button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.deg===angle)))
}
const modelLead=[
 ['Follow the rover’s wheel hubs from isolated samples to moving parts. Rotate the model to see how the suspension connects to the chassis.','从点云看到活动轮毂。旋转探测车，观察悬挂与底盘的连接方式。'],
 ['Examine how the suit joins at the knee. Switch to motion and follow the same limb through a stride.','先查看航天服膝部的结构，再切到运动模式，跟踪同一条腿迈步时的变化。'],
 ['Inspect the spaces between buildings and the clearance around the doors. Watch how the entrance opens as the antenna turns.','检查建筑之间的空间与舱门两侧的间隙，看看天线转动时入口如何打开。'],
 ['Orbit the car from the film. Unwrap the body panels, isolate a material map or slide the wheels off their axles.','拖动超跑，换个角度看车身。展开曲面、切换材质通道，或把轮组从车轴上拆开。']
];
function updateStudioBadge(){
 const flat=carShown()&&stage===1&&uv>=.995;
 const still=carShown()&&live===false;
 $('.studio-mode').classList.toggle('is-still',still);
 $('#pipeline .section-intro p').textContent=still?tr('Explore the car with stills from the film. Use the sliders to unfold the panels or separate the wheels.','本设备使用影片选帧展示超跑。切换制作阶段，拖动滑杆查看车壳展开和轮组拆解。'):say(modelLead[asset]);
 $('#still').hidden=flat||(still&&stage!==3);
 $('#reset').hidden=still&&stage===0;
 $('.studio-mode').textContent=carShown()&&live===false?tr('Film stills','影片选帧'):carShown()?'PARALLAX':say(chosen[asset]);
 $('.view-presets').hidden=!carShown()||live===false||flat;
 const hint=flat?tr('Flat UV layout','UV 平面图'):still?tr('Choose a stage to inspect','切换阶段查看'):tr('Drag to rotate','拖动旋转');
 $('.canvas-actions>span span').textContent=hint;
 host.tabIndex=still||flat?-1:0;
 host.setAttribute('aria-label',still||flat?hint:tr('Supercar. Use left and right arrow keys to turn.','超跑。按左右方向键旋转。'))
}
function drawStage(change){
 const isCar=carShown(),list=isCar?carStages:stepNames;
 if(change){uv=0;channel='paint';angle=null;spread=0;shownStage=-1}
 host.hidden=!isCar;exhibit.hidden=isCar;
 $('.view').dataset.stage=stage;$('.view').dataset.model=asset;
 $('.asset-tabs').innerHTML=[3,0,1,2].map(i=>'<button data-model="'+i+'" aria-pressed="'+(i===asset)+'">'+(i===3?tr('Supercar','超跑'):say(chosen[i]))+'</button>').join('');
 const [sec,pg]=isCar&&stage===1&&uv>0?['4.3',11]:studioPapers[isCar?0:asset][stage];
 $('.stages').innerHTML=list.map((name,i)=>'<button type="button" class="stage-select" aria-expanded="'+(stage===i)+'" aria-controls="stage-'+i+'"><span>'+pad(i+1)+'</span>'+say(name)+icon('plus')+'</button><div class="stage-body" id="stage-'+i+'" '+(stage===i?'':'hidden')+'><p>'+say((isCar?carNotes:info[asset])[i])+'</p>'+(stage===i?studioControls():'')+'</div>').join('');
 $('.view-presets').innerHTML=[[0,['Front','正面']],[90,['Side','侧面']],[180,['Rear','车尾']]].map(([a,t])=>'<button data-deg="'+a+'" aria-pressed="'+(a===angle)+'">'+say(t)+'</button>').join('');
 $('.studio-related').innerHTML='<a target="_blank" rel="noopener" href="downloads/paper.pdf#page='+pg+'">'+icon('file')+tr('Read §','阅读 §')+sec+icon('ne')+'</a><button class="ref-link">'+tr('Related papers','相关文献')+icon('arrow')+'</button>';
 $('.studio-related button').onclick=()=>refs(+sec[0],'§'+sec);
 if(isCar){
  const replay=document.createElement('button');replay.type='button';replay.className='replay';
  replay.innerHTML=icon('play')+tr('See in film','回看镜头');
  replay.onclick=()=>{
   if(selected!==0||current!==0)slide(0);
   movie.currentTime=times[[0,uv>.01?2:1,3,4][stage]]+.06;
   playFilm();watchPosition()
  };
  $('.studio-related').append(replay)
 }
 all('.asset-tabs button').forEach((b,i)=>b.onclick=()=>{if(+b.dataset.model===asset)return;asset=+b.dataset.model;drawStage(true);all('.asset-tabs button')[i].focus({preventScroll:true})});
 all('.stage-select').forEach((b,i)=>b.onclick=()=>{if(i===stage){
   const body=$('#stage-'+i);body.hidden=!body.hidden;
   b.setAttribute('aria-expanded',String(!body.hidden));return
  }stage=i;if(i===3)paused=!motionOK;drawStage(true);all('.stage-select')[i].focus({preventScroll:true})});
 all('.view-presets button').forEach(b=>b.onclick=()=>pickAngle(+b.dataset.deg));
 all('.layer').forEach(b=>b.onclick=()=>{
  channel=b.dataset.map;
  all('.layer').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  if(!carView)startViewer();carView?.setChannel(channel);
 });
 const range=$('#isolate');
 if(range)range.oninput=()=>{
  if(!carView)startViewer();
  const v=+range.value/100;
  reflectRange(v);
  if(stage===1){
   uv=v;carView?.setUnwrap(v);updateStudioBadge();
   const [sec,pg]=studioPapers[0][v>0?2:1],source=$('.studio-related a');
   source.href='downloads/paper.pdf#page='+pg;
   source.innerHTML=icon('file')+tr('Read §','阅读 §')+sec+icon('ne');
   $('.studio-related button').onclick=()=>refs(sec)
  }
  else {spread=v;carView?.setExplode(v);paused=true;updatePlayback()}
 };
 updateStudioBadge();if(change)startViewer();updatePlayback()
}
function reflectRange(v){
 const bar=$('#isolate');
 if(!bar)return;
 const p=String(Math.round(v*100));bar.value=p;
 bar.style.setProperty('--pos',p+'%');$('.isolate output').textContent=p+'%'
}
host.addEventListener('carspread',e=>{if(carShown()&&stage===3){spread=e.detail;reflectRange(spread)}});
host.addEventListener('carready',e=>{live=e.detail.live;updateStudioBadge()});
host.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pickAngle(((angle??35)+(e.key==='ArrowLeft'?345:15))%360)}});
host.addEventListener('pointerdown',()=>{angle=null;all('.view-presets button').forEach(x=>x.setAttribute('aria-pressed','false'))});
$('#still').onclick=()=>{
 if(!loaded)startViewer();
 paused=!paused;
 if(!paused&&carShown()&&stage===3)carView?.set(3);
 if(!paused){angle=null;all('.view-presets button').forEach(x=>x.setAttribute('aria-pressed','false'))}
 updatePlayback()
};
$('#reset').onclick=()=>{drawStage(true);if(!loaded)startViewer();(carShown()?carView:view)?.reset()};
document.addEventListener('survey-inspect',e=>inspect(...e.detail));
function inspect(j,s=2,unfold=false){
 asset=j;stage=s;paused=!motionOK;movie.pause();drawStage(true);
 if(!loaded)startViewer();
 if(unfold&&$('#isolate')){$('#isolate').value=100;$('#isolate').dispatchEvent(new Event('input'))}
 directJump(pipeline);location.hash='pipeline'
}

window.addEventListener('blur',()=>{
 background=true;syncCover();
 if(autoFilm&&movie.muted&&!document.fullscreenElement)movie.pause();
 (carShown()?carView:view)?.pause(true)
});
window.addEventListener('focus',()=>{
 background=false;syncCover();
 (carShown()?carView:view)?.pause(paused)
});
const modal=$('#modal'),content=$('.dialog-content');
const secCN=['引言','三维表示与生成范式','数据基础与基准','通用物体和道具','角色与化身','场景与环境','评测指标与协议','开放挑战与未来方向','结论'];
const abstractCN='渲染效果出色的三维模型，在编辑或动画制作时仍可能遇到困难。我们按资产类型和制作阶段梳理三维生成研究，跟踪物体、角色和场景从训练数据到游戏及模拟器应用的过程。综述分析了网格拓扑如何影响形变、材质贴图如何支持重新打光，以及场景布局如何约束交互。这些依赖关系也提示了模型导出后应做哪些测试。在同一把剪刀的四个重建结果中，刀片运动时均未互相穿过，但其中两例出现了指环穿插。';
function openDialog(kind){
 if(kind==='cite'){
 content.innerHTML='<h2 id="modal-title">'+tr('Cite this survey','引用本文')+'</h2><p>'+tr('The citation points to the arXiv preprint. The PDF on this site includes the updated experiments.','以下条目引用 arXiv 预印本。本站 PDF 包含更新后的实验。')+'</p><pre></pre><button id="copy" class="pill black">'+icon('copy')+'<span>'+tr('Copy BibTeX','复制 BibTeX')+'</span></button><a class="pill watch" id="bib" download="3DGen-Survey.bib">'+icon('download')+tr('Save .bib','下载 .bib')+'</a>';
 content.querySelector('pre').textContent=D.bibtex;
 $('#bib').href='data:text/plain;charset=utf-8,'+encodeURIComponent(D.bibtex+'\n');
 $('#copy').onclick=async()=>{
  let done=false;try{await navigator.clipboard.writeText(D.bibtex);done=true}catch{
   const selection=getSelection();selection.selectAllChildren(content.querySelector('pre'));
   try{done=document.execCommand('copy')}catch{}if(done)selection.removeAllRanges()
  }
  if($('#copy span'))$('#copy span').textContent=done?tr('Copied','已复制'):tr('Select and copy','请选中复制');
 };
 }else{
 const toc=D.sections.map((s,i)=>'<a href="downloads/paper.pdf#page='+s.page+'" target="_blank" rel="noopener"><span>0'+s.id+'</span>'+tr(s.name,secCN[i])+icon('ne')+'</a>').join('');
 const foot=tr('† Equal contribution　‡ Internship at HKUST　§ Project lead　¶ Corresponding author','† 共同贡献　‡ 香港科技大学实习期间完成　§ 项目负责人　¶ 通讯作者');
 content.innerHTML='<h2 id="modal-title">'+tr('About the survey','关于综述')+'</h2><p class="names">'+names.join('　')+'</p><p class="details">'+D.affiliations.map((v,i)=>(i+1)+'　'+v).join('<br>')+'<br><br>'+foot+'</p><h3>'+tr('Abstract','摘要')+'</h3><p>'+tr(D.abstract,abstractCN)+'</p><h3>'+tr('Chapters','章节')+'</h3><div class="toc">'+toc+'</div>';
 }
 modal.showModal();modal.scrollTop=0;
}
all('[data-dialog]').forEach(b=>b.onclick=()=>openDialog(b.dataset.dialog));
$('.close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
function language(){
 bilingual.forEach(([node,en,zh])=>node.innerHTML=tr(en,zh));
 for(const [s,en,zh] of [['#prev','Previous','上一张'],['#next','Next','下一张'],['#nav-toggle','Menu','导航菜单'],['#reset','Reset view','复位视角'],['.byline','Authors and affiliations','作者和机构'],['.close','Close','关闭'],['.film-start','Play film','播放影片'],['#language','中文','English']])buttonLabel($(s),tr(en,zh));
 showGuide();sourcesForStudies();makeCuts();slide(carousel);chapters();drawStage(false);
 $('#menu').setAttribute('aria-label',tr('Main','主导航'));
 $('.asset-tabs').setAttribute('role','group');
 $('.asset-tabs').setAttribute('aria-label',tr('Select a model','选择模型'));
 $('.view-presets').setAttribute('aria-label',tr('Camera presets','相机预设'));
 $('footer .outline-round').setAttribute('aria-label',tr('Back to top','回到顶部'));
 document.dispatchEvent(new CustomEvent('survey-lang',{detail:{lang:html.lang}}));schedule()
}
$('#language').onclick=()=>{
 const focus=[...sections,$('.film-player'),$('.studio'),$('#compare-ui'),$('#motion-lab'),$('#library-ui')].filter(e=>e.getBoundingClientRect().top<=innerHeight*.4).sort((a,b)=>b.getBoundingClientRect().top-a.getBoundingClientRect().top)[0];
 const top=focus?.getBoundingClientRect().top;
 html.lang=tr('zh','en');language();
 if(focus)scrollBy({top:focus.getBoundingClientRect().top-top,behavior:'instant'})
};
language()
})();
