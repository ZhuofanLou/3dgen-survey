// Static geometry comparison. The archived render orientation and the common
// orientation used to score all six models are independent choices.
(() => {
  'use strict';
  const root = document.getElementById('compare-ui');
  const cases = window.STATIC_CASES;
  if (!root || !cases?.length || root.dataset.compareReady) return;
  root.dataset.compareReady = '1';

  const find = selector => root.querySelector(selector);
  const all = selector => root.querySelectorAll(selector);
  const t = (en, cn) => document.documentElement.lang === 'zh' ? cn : en;
  const text = (el, value) => { el.textContent = value; };
  const active = (el, yes) => el.setAttribute('aria-pressed', String(yes));
  const label = (el, value) => el.setAttribute('aria-label', value);
  const icons = {
    input:'M3 5h18v14H3ZM3 16l5-5 4 4 3-3 6 6M15 9h.01',
    left:'M3 5h18v14H3ZM12 5v14M9 12H5m2-2-2 2 2 2',
    split:'M12 3v18M8 12H2m3-3-3 3 3 3m11-3h6m-3-3 3 3-3 3',
    right:'M3 5h18v14H3ZM12 5v14m3-7h4m-2-2 2 2-2 2',
    pair:'M2 5h8v14H2ZM14 5h8v14h-8Z',
    raw:'M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 1 0 0-19ZM12 2.5v19M12 6l2-2m-2 6 5-5m-5 9 7-7m-7 11 9-9m-6 10 6-6',
    sort:'M8 20V4L4 8m12-4v16l4-4',
    descend:'M12 4v16m-6-6 6 6 6-6',
    down:'M5 12h14M12 5l7 7-7 7',
    arrow:'m6 9 6 6 6-6',
    handle:'m8 7-5 5 5 5M16 7l5 5-5 5'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
  let item=cases[0], lhs='REF', rhs=item.models[0].id;
  let protocol='display', second=false, mode='split', split=50, raw=false, order='';
  const model = key => item.models.find(m=>m.id===key);
  const name = key => key==='REF' ? t('Reference','参考模型') : model(key).name;
  const picture = key => key==='REF'
    ? (second ? item.inspectReference : item.reference)
    : (second ? model(key).inspectSrc : model(key).src);
  const subject = () => t(item.name,item.nameZh);
  const view = () => second?t(item.inspectName,item.inspectNameZh):t('Main view','主视角');

  // Remove near-white matte only for the optional studio view. Files and scoring stay intact.
  root.innerHTML =
    '<svg class="cmp-filter" width="0" height="0" aria-hidden="true"><defs><filter id="cmp-cutout" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -7 -7 -7 21 0"/></filter></defs></svg>'+
    '<div class="cmp-cases" role="group"></div>'+
    '<div class="cmp-layout">'+
      '<div class="cmp-viewer">'+
        '<div class="cmp-top">'+
          '<div class="cmp-pick"><select class="cmp-select"></select>'+icon('arrow')+'</div>'+
          '<div class="cmp-angles" role="group">'+
            '<button type="button" data-view="front"></button>'+
            '<button type="button" data-view="inspect"></button>'+
          '</div>'+
          '<div class="cmp-pick cmp-target"><select class="cmp-select"></select>'+icon('arrow')+'</div>'+
        '</div>'+
        '<div class="cmp-stage">'+
          '<div class="cmp-layer"><img loading="lazy" class="cmp-img cmp-b" draggable="false" decoding="async" alt=""></div>'+
          '<div class="cmp-layer"><img loading="lazy" class="cmp-img cmp-a" draggable="false" decoding="async" alt=""></div>'+
          '<img loading="lazy" class="cmp-img cmp-input" draggable="false" decoding="async" alt="" hidden>'+
          '<div class="cmp-rule" aria-hidden="true"><span>'+icon('handle')+'</span></div>'+
          '<input class="cmp-split" type="range" min="0" max="100" step="0.1" value="50">'+
        '</div>'+
        '<div class="cmp-tools"><div class="cmp-modes" role="group">'+['input','left','split','pair','right'].map(k=>
          '<button type="button" data-mode="'+k+'">'+icon(k)+'<span></span></button>').join('')+'</div>'+
          '<button class="cmp-raw" type="button">'+icon('raw')+'<span></span></button></div>'+
      '</div>'+
      '<div class="cmp-scores">'+
        '<div class="cmp-scorebar"><strong></strong><div class="cmp-options" role="group">'+
          '<button type="button" data-score="display"></button>'+
          '<button type="button" data-score="rot24"></button>'+
        '</div></div>'+
        '<div class="cmp-caption"><span></span>'+['F1','F2'].map((key,i)=>'<button type="button" data-metric="'+key+'">F@'+(i+1)+'%<i></i></button>').join('')+'</div>'+
        '<div class="cmp-list" role="group"></div>'+
        '<div class="cmp-method"></div>'+
      '</div>'+
    '</div>'+
    '<div class="cmp-meta"><div class="cmp-source"></div><div class="cmp-orientation"></div>'+
      '<a class="cmp-link" href="#motion" hidden><span></span>'+icon('down')+'</a></div>';

  const selector=find('.cmp-select'),target=find('.cmp-target select'), range=find('.cmp-split'), stage=find('.cmp-stage');
  const leftImage=find('.cmp-a'), rightImage=find('.cmp-b'), inputImage=find('.cmp-input');
  const rule=find('.cmp-rule');
  // Decode only the requested pair in advance. Keep a small working set,
  // not all six models, both viewpoints, and every object.
  const images=new Map();
  function prepare(...urls){
    if(document.hidden||navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||''))return;
    for(const src of urls){
      if(!src||images.has(src))continue;
      const img=new Image();img.decoding='async';img.fetchPriority='low';
      images.set(src,img);img.src=src;
      img.decode?.().catch(()=>images.delete(src));
      if(images.size>4)images.delete(images.keys().next().value);
    }
  }
  function intent(b,fn){
    b.addEventListener('pointerenter',fn,{passive:true});
    b.addEventListener('focus',fn);
  }
  const thumbs=cases.map(c=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cmp-case';
    button.dataset.case=c.id;
    button.innerHTML='<img loading="lazy" alt="" width="64" height="64"><span></span>';
    button.querySelector('img').src='assets/static/'+c.id+'-thumb.webp';
    intent(button,()=>{
      if(c===item)return;
      const alt=second&&c.inspectReference;
      const src=id=>{
        if(id==='REF')return alt||c.reference;
        const entry=c.models.find(m=>m.id===id);
        return alt?entry.inspectSrc:entry.src
      };
      prepare(src(lhs),src(rhs))
    });
    button.addEventListener('click',()=>{
      if(item===c)return;
      item=c;
      if(!c.inspectReference)second=false;
      render();
    });
    find('.cmp-cases').append(button);
    return button;
  });
  const scoreButtons=item.models.map(m=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='cmp-row';
    button.dataset.id=m.id;
    button.innerHTML='<span class="cmp-model"><i></i><span><em></em><small></small></span></span>'+
      '<span class="cmp-score"><b></b><i></i></span>'.repeat(2);
    intent(button,()=>prepare(picture(m.id)));
    button.addEventListener('click',()=>pickRight(m.id));
    find('.cmp-list').append(button);
    return button;
  });
  function pickRight(id){
    if(lhs===id)lhs=rhs;
    rhs=id;
    if(mode==='input'||mode==='left')mode='split';
    if(mode==='split'&&split===100)split=50;
    render();
  }
  function setSource(){
    const holder=find('.cmp-source'), source=t(item.source,item.sourceZh);
    holder.replaceChildren();
    const addLink=(caption,url)=>{
      const a=document.createElement('a');
      a.href=url; a.target='_blank'; a.rel='noopener noreferrer';
      text(a,caption); holder.append(a);
    };
    if(!item.sourceUrl) {
      text(holder,source);
      return;
    }
    const [prefix,tail]=source.split('CAS-Bench');
    const [mid,suffix]=tail.split('CC BY 4.0');
    holder.append(prefix);
    addLink('CAS-Bench',item.sourceUrl);
    holder.append(mid);
    addLink('CC BY 4.0',item.licenseUrl);
    holder.append(suffix);
  }
  function scores(){
    text(find('.cmp-scorebar strong'), t('F-score (%)','F 分数（%）'));
    text(find('.cmp-caption span'), t('Select a model','选择对比模型'));
    label(find('.cmp-options'),t('Alignment for scoring','评分时的朝向'));
    label(find('.cmp-list'),t('Right-hand model and scores','右侧模型与分数'));
    all('[data-score]').forEach(b=>{
      const key=b.dataset.score;
      text(b,key==='display'?t('Original','原始朝向'):t('24 rotations','24 向对齐'));
      active(b,protocol===key);
    });
    const dataFields=[protocol+'F1',protocol+'F2'];
    for(const b of scoreButtons){
      const m=model(b.dataset.id);
      const selected=m.id===rhs;
      active(b,selected);
      text(b.querySelector('.cmp-model em'),m.name);
      const faces=m.faces.toLocaleString('en-US')+t(' faces',' 个面');
      text(b.querySelector('.cmp-model small'),faces);
      b.classList.toggle('cmp-left',m.id===lhs);
      const values=dataFields.map(k=>m[k]);
      b.querySelectorAll('.cmp-score').forEach((el,i)=>{
        text(el.querySelector('b'),values[i].toFixed(1));
        el.style.setProperty('--cmp-value',values[i]+'%');
      });
      const desc=m.name+', F@1% '+values[0].toFixed(1)+'%, F@2% '+values[1].toFixed(1)+'%';
      label(b,desc+', '+faces);
      b.title=t('Show on the right','在右侧显示')+' · '+desc;
    }
    const list=find('.cmp-list');
    const ranked=[...scoreButtons];
    if(order)ranked.sort((a,b)=>model(b.dataset.id)[protocol+order]-model(a.dataset.id)[protocol+order]);
    if(ranked.some((b,i)=>list.children[i]!==b))list.append(...ranked);
    all('[data-metric]').forEach(b=>{
      const selected=order===b.dataset.metric;
      active(b,selected);
      b.querySelector('i').innerHTML=icon(selected?'descend':'sort');
      b.title=selected?t('Restore model order','恢复模型顺序'):t('Sort highest first','按分数从高到低排序');
      label(b,b.textContent+' · '+b.title);
    });
    const method=protocol==='display'
      ?t('Each prediction keeps its original orientation.','保留各模型输出的原始朝向。')
      :t('Of 24 axis rotations, we use the one with the lowest Chamfer distance to the reference.','对照参考几何，从 24 种轴旋转中选取 Chamfer 距离最小的朝向进行评分。');
    text(find('.cmp-method'),method+t(' Scores average five sampling runs. Tolerances are 1% and 2% of the longest bounding-box edge.','以包围盒最长边的 1% 和 2% 为容差，取五轮表面采样的均值。'));
    text(find('.cmp-orientation'),t('Alignment changes scores only. Code-Any-Shape and Dust renders use reference-assisted alignment.','切换朝向仅更新分数。Code-Any-Shape 和 Dust 的展示图采用参考辅助对齐。'));
  }
  function setSplit(value){
    split=Math.max(0,Math.min(100,value));
    const x=+split.toFixed(1);
    if(+range.value!==x)range.value=x;
    rule.style.setProperty('--cmp-split',x+'%');
    if(mode==='split'){
      rightImage.parentNode.style.clipPath='inset(0 0 0 '+x+'%)';
      leftImage.parentNode.style.clipPath='inset(0 '+(100-x)+'% 0 0)';
    }
    const label=name(lhs)+' '+Math.round(x)+'%, '+name(rhs)+' '+Math.round(100-x)+'%';
    if(range.getAttribute('aria-valuetext')!==label)range.setAttribute('aria-valuetext',label);
  }
  function showMode(){
    const both=mode==='split', paired=mode==='pair';
    range.hidden=!both;
    find('.cmp-rule').hidden=!both;
    leftImage.hidden=!(both||paired||mode==='left');
    rightImage.hidden=!(both||paired||mode==='right');
    inputImage.hidden=mode!=='input';
    stage.dataset.mode=mode;
    stage.classList.toggle('cmp-original',raw||mode==='input');
    stage.classList.toggle('cmp-black',mode==='input'&&item.input!==item.reference);
    const toggle=find('.cmp-raw');
    toggle.disabled=mode==='input';
    active(toggle,raw||mode==='input');
    text(toggle.querySelector('span'),t('Backdrop','原底色'));
    toggle.title=mode==='input'?t('Unmodified input image','原始输入图'):raw?t('Isolate the shapes on a dark background','在暗色背景中查看模型'):t('View the original renders with white backgrounds','查看白色背景的原始渲染图');
    label(toggle,toggle.title);
    if(!both)rightImage.parentNode.style.clipPath=leftImage.parentNode.style.clipPath='none';
    const captions={
      input:t('Input','输入图'),left:t('Left','左图'),split:t('Split','滑动'),pair:t('Pair','并排'),right:t('Right','右图')
    };
    all('.cmp-modes button').forEach(b=>{
      const id=b.dataset.mode;
      text(b.querySelector('span'),captions[id]);
      const detail=id==='pair'?t('Side by side','并排对比'):id==='left'?name(lhs):id==='right'?name(rhs):id==='split'?t('Drag to compare','拖动分隔线对比'):subject();
      b.title=captions[id]+' · '+detail;
      label(b,b.title);
      active(b,mode===id);
    });
    all('[data-view]').forEach(b=>active(b,mode!=='input'&&second===(b.dataset.view==='inspect')));
    setSplit(split);
  }
  function setImage(img,url,caption){
    if(img.getAttribute('src')!==url)img.src=url;
    img.alt=caption;
  }
  function render(){
    thumbs.forEach((b,i)=>{
      active(b,cases[i].id===item.id);
      text(b.querySelector('span'),t(cases[i].name,cases[i].nameZh));
    });
    label(find('.cmp-cases'),t('Choose an object','选择物体'));
    label(find('.cmp-angles'),t('Rendering angle','渲染角度'));
    label(find('.cmp-modes'),t('Viewing mode','显示方式'));
    label(range,t('Drag to compare the two renders','拖动分隔线比较两张渲染图'));
    label(selector,t('Left-hand reference or model','左侧参考模型或生成模型'));
    selector.replaceChildren();
    for(const id of ['REF',...item.models.map(m=>m.id)]){
      const opt=new Option(name(id),id,false,id===lhs);
      selector.add(opt);
    }
    selector.title=t('Left','左图')+' · '+name(lhs);
    target.replaceChildren(...item.models.map(m=>new Option(m.name,m.id,false,m.id===rhs)));
    target.title=t('Right','右图')+' · '+name(rhs);
    label(target,t('Right-hand model','右侧模型'));
    const route=item.id==='garlic-press'?'garlic-press':item.id.startsWith('case-')?'drawer':'';
    const link=find('.cmp-link');
    link.hidden=!route;
    link.dataset.route=route;
    text(link.querySelector('span'),route==='drawer'?t('Drawer motion','抽屉运动实验'):t('Garlic press motion','压蒜器运动实验'));
    link.title=t('Open the separate motion experiment for this object','打开该物体单独进行的运动实验');
    text(find('[data-view="front"]'),t('Main view','主视角'));
    const alt=find('[data-view="inspect"]');
    alt.hidden=!item.inspectReference;
    text(alt,t(item.inspectName,item.inspectNameZh)||'');
    find('.cmp-angles').hidden=!item.inspectReference;
    const prefix=subject()+' · '+view()+' · ';
    setImage(leftImage,picture(lhs),prefix+name(lhs));
    setImage(rightImage,picture(rhs),prefix+name(rhs));
    setImage(inputImage,item.input,subject()+' · '+t('Original input image','原始输入图'));
    showMode(); scores(); setSource();
  }

  for(const b of all('[data-view]'))intent(b,()=>{
    if(second===(b.dataset.view==='inspect'))return;
    const other=id=>id==='REF'?(second?item.reference:item.inspectReference):(second?model(id).src:model(id).inspectSrc);
    prepare(other(lhs),other(rhs))
  });
  intent(find('[data-mode="input"]'),()=>prepare(item.input));
  target.addEventListener('change',()=>pickRight(target.value));
  find('.cmp-link').addEventListener('click',e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)document.dispatchEvent(new CustomEvent('survey-motion',{detail:e.currentTarget.dataset.route}));
  });
  find('.cmp-raw').addEventListener('click',()=>{raw=!raw;showMode()});
  all('[data-metric]').forEach(b=>b.addEventListener('click',()=>{
    order=order===b.dataset.metric?'':b.dataset.metric;
    scores();
  }));
  selector.addEventListener('change',()=>{
    const next=selector.value;
    if(next===rhs){
      if(lhs!=='REF')rhs=lhs;
      else rhs=item.models.find(m=>m.id!==next).id;
    }
    lhs=next;
    if(mode!=='left'&&mode!=='pair')mode='split';
    if(split===0)split=50;
    render();
  });
  range.addEventListener('input',()=>setSplit(+range.value));
  range.addEventListener('keydown',event=>{
    const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
    if(delta){event.preventDefault();setSplit(split+delta*(event.shiftKey?10:1));}
  });
  range.addEventListener('dblclick',()=>setSplit(50));
  all('.cmp-modes button').forEach(b=>b.addEventListener('click',()=>{
    mode=b.dataset.mode;
    if(mode==='split'&&(split===0||split===100))split=50;
    showMode();
  }));
  all('[data-view]').forEach(b=>b.addEventListener('click',()=>{
    second=b.dataset.view==='inspect';
    if(mode==='input')mode='split';
    render();
  }));
  all('[data-score]').forEach(b=>b.addEventListener('click',()=>{
    protocol=b.dataset.score;
    scores();
  }));
  // A silent first pass shows the difference even before the divider is touched.
  // Once the reader takes the controls, keep their chosen framing.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let touched=false,when=0,anim=0,entered=false;
  function stopPreview(){
    touched=true;cancelAnimationFrame(anim);anim=0;
  }
  function preview(){
    if(anim||!entered||touched||document.hidden||mode!=='split'||reduced.matches)return;
    if([leftImage,rightImage].every(img=>img.complete&&img.naturalWidth))anim=requestAnimationFrame(sweep);
  }
  for(const img of [leftImage,rightImage])img.addEventListener('load',preview);
  function sweep(time){
    anim=0;
    if(touched||document.hidden||!entered||reduced.matches||mode!=='split')return;
    if(!when)when=time;
    const f=Math.min((time-when)/4290,1);
    setSplit(50+34*Math.sin(f*Math.PI*2)*Math.sin(Math.PI*f)**.62);
    if(f<1)anim=requestAnimationFrame(sweep);
    else {setSplit(50);stopPreview()}
  }
  for(const ev of ['pointerdown','keydown','input','click'])root.addEventListener(ev,stopPreview,{capture:true,once:true,passive:true});
  new IntersectionObserver(([entry])=>{
    entered=entry.intersectionRatio>=.35;
    stage.classList.toggle('in-view',entered);
    if(!entered){
      cancelAnimationFrame(anim);anim=0;when=0;
      if(!touched&&mode==='split')setSplit(50)
    }else preview()
  },{threshold:[0,.35]}).observe(stage);
  document.addEventListener('visibilitychange',preview);
  document.addEventListener('survey-lang',render);
  render();
})();
