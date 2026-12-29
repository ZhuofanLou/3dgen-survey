// Section 7.1. Keep the original model input visible in every inspection view.
// The archived images, the reference geometry and the scoring protocol are distinct.
(() => {
  'use strict';
  const root=document.getElementById('compare-ui'),cases=window.STATIC_CASES;
  if(!root||!cases?.length)return;
  const find=selector=>root.querySelector(selector);
  const all=selector=>[...root.querySelectorAll(selector)];
  const t=(en,zh)=>document.documentElement.lang==='zh'?zh:en;
  const pressed=(button,on)=>button.setAttribute('aria-pressed',String(on));
  const svg=d=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
  const expand=svg('M14 4h6v6M20 4l-7 7M4 14v6h6m-6 0 7-7');
  let item=cases[0],second=false,protocol='display',sort='',selected=0;
  const label=()=>t(item.name,item.nameZh);
  const view=()=>second?t(item.inspectName,item.inspectNameZh):t('Main view','主视角');
  const tile=(index,kind)=>'<button type="button" class="cmp-tile '+kind+'" data-photo="'+index+'" aria-haspopup="dialog">'+
    '<span class="cmp-render"><img loading="lazy" decoding="async" alt=""></span>'+
    '<span class="cmp-title"></span><span class="cmp-enlarge">'+expand+'</span></button>';
  root.innerHTML=
    '<div class="cmp-toolbar">'+
     '<div class="cmp-cases" role="group">'+cases.map(c=>'<button type="button" class="cmp-case" data-case="'+c.id+'"><img loading="lazy" width="32" height="32" src="assets/static/'+c.id+'-thumb.webp" alt=""><span></span></button>').join('')+'</div>'+
     '<div class="cmp-angles" role="group"><button data-view="front"></button><button data-view="inspect"></button></div>'+
    '</div>'+
    '<div class="cmp-board">'+tile(0,'cmp-input')+
     '<div class="cmp-results" role="group">'+cases[0].models.map((m,i)=>tile(i+1,'cmp-output')).join('')+'</div>'+
    '</div>'+
    '<div class="cmp-info">'+
     '<details class="cmp-data"><summary>'+svg('M3 5h18v14H3zM3 10h18M10 10v9m5-9v9')+'<span></span>'+svg('m6 9 6 6 6-6')+'</summary>'+
      '<div class="cmp-scores">'+
       '<div class="cmp-settings"><div class="cmp-options" role="group"><button data-score="display"></button><button data-score="rot24"></button></div><button class="cmp-reference" aria-haspopup="dialog"></button></div>'+
       '<table><thead><tr><th scope="col"></th><th scope="col"></th><th scope="col"><button data-metric="F1">F@1%</button></th><th scope="col"><button data-metric="F2">F@2%</button></th></tr></thead><tbody></tbody></table>'+
       '<p class="cmp-method"></p></div>'+
     '</details>'+
     '<a class="cmp-link" href="#motion"><span></span>'+svg('M12 4v16m-6-6 6 6 6-6')+'</a>'+
    '</div>'+
    '<div class="cmp-credit"><span class="cmp-source"></span> <span class="cmp-alignment"></span></div>'+
    '<dialog class="cmp-lightbox" aria-labelledby="cmp-photo-title"><div class="cmp-zoom-head"><strong id="cmp-photo-title"></strong><button class="cmp-close" autofocus>'+svg('m6 6 12 12M6 18 18 6')+'</button></div>'+
     '<div class="cmp-zoom-photo"><img alt=""></div>'+
     '<div class="cmp-zoom-foot"><button class="cmp-prev">'+svg('M20 12H4m7-7-7 7 7 7')+'</button><span aria-live="polite"></span><button class="cmp-next">'+svg('M4 12h16m-7-7 7 7-7 7')+'</button></div></dialog>';

  const tiles=all('.cmp-tile'),switches=all('.cmp-case'),dialog=find('dialog');
  const zoom=find('.cmp-zoom-photo img');
  function photo(i){
    if(i===0)return [item.input,t('Input image','输入图')];
    if(i<0)return [second?item.inspectReference:item.reference,t('Reference geometry','参考几何')];
    const model=item.models[i-1];
    return [second?model.inspectSrc:model.src,model.name]
  }
  function image(img,i){
    const [src,name]=photo(i);
    // Give a new case its own image element so a previous render cannot
    // remain under a different label while the network is busy.
    if(img.getAttribute('src')!==src){
      const next=img.cloneNode(false);
      next.src=src;img.replaceWith(next);img=next
    }
    img.alt=label()+' · '+name+(i?' · '+view():'');
    return name
  }
  function show(i){
    selected=i;
    const [src,name]=photo(i);
    if(zoom.getAttribute('src')!==src){
      zoom.removeAttribute('src');zoom.src=src
    }
    zoom.alt=label()+' · '+name;
    find('#cmp-photo-title').textContent=name;
    find('.cmp-zoom-foot span').textContent=label()+(i?' · '+view():'');
    find('.cmp-prev').hidden=find('.cmp-next').hidden=i<0;
    if(!dialog.open)dialog.showModal()
  }
  function step(delta){if(selected>=0)show((selected+tiles.length+delta)%tiles.length)}
  tiles.forEach((tile,i)=>tile.onclick=()=>show(i));
  find('.cmp-reference').onclick=()=>show(-1);
  find('.cmp-next').onclick=()=>step(1);
  find('.cmp-prev').onclick=()=>step(-1);
  find('.cmp-close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
  };
  dialog.onclose=()=>zoom.removeAttribute('src');

  function scores(){
    const table=find('table'),heads=table.tHead.rows[0].cells;
    table.setAttribute('aria-label',label()+' · '+t('F-scores (%)','F 分数（%）'));
    heads[0].textContent=t('Model','模型');heads[1].textContent=t('Faces','面数');
    find('.cmp-options').setAttribute('aria-label',t('Alignment for scoring','评分时的朝向'));
    all('[data-score]').forEach(b=>{
      const id=b.dataset.score;
      b.textContent=id==='display'?t('Original pose','原始朝向'):t('24 rotations','24 向对齐');
      pressed(b,id===protocol)
    });
    all('[data-metric]').forEach(b=>{
      const on=sort===b.dataset.metric;
      b.parentNode.setAttribute('aria-sort',on?'descending':'none');
      b.title=on?t('Restore model order','恢复模型顺序'):t('Sort by score','按分数降序排列')
    });
    const rows=[...item.models];
    if(sort)rows.sort((a,b)=>b[protocol+sort]-a[protocol+sort]);
    table.tBodies[0].innerHTML=rows.map(m=>'<tr><th scope="row">'+m.name+'</th><td>'+m.faces.toLocaleString('en-US')+'</td>'+
      ['F1','F2'].map(k=>'<td>'+m[protocol+k].toFixed(1)+'%</td>').join('')+'</tr>').join('');
    find('.cmp-reference').innerHTML=t('Reference geometry','参考几何')+' '+expand;
    const reference=item.sourceUrl?t(' The reference mesh was rendered under shared lighting.','参考网格采用统一光照渲染。'):'';
    const pose=protocol==='display'
      ?t('Scores use the original orientation of each prediction.','采用模型输出的原始朝向评分。')
      :t('Of 24 axis rotations, we score the one with the lowest Chamfer distance to the reference.','在 24 种轴向旋转中，选取与参考几何的 Chamfer 距离最小的一种评分。');
    find('.cmp-method').textContent=t('F-scores average five runs. The distance thresholds are 1% and 2% of the longest bounding-box edge. ',
      'F 分数取五次采样的均值。距离阈值分别为包围盒最长边的 1% 和 2%。')+pose+t(' Changing alignment affects only the scores.','切换对齐方式只影响评分。')+reference
  }
  function credit(){
    const source=find('.cmp-source');
    const link=(title,url)=>{
      const a=document.createElement('a');a.textContent=title;a.href=url;
      a.target='_blank';a.rel='noopener noreferrer';return a
    };
    if(item.sourceUrl)source.replaceChildren(link('CAS-Bench',item.sourceUrl),' · Zehan Zheng '+t('et al.','等')+', Code Any Shape (2026) · ',link('CC BY 4.0',item.licenseUrl),'.');
    else source.textContent=t(item.source,item.sourceZh);
    find('.cmp-alignment').textContent=t('Code-Any-Shape and Dust renders use reference-assisted alignment.','Code-Any-Shape 和 Dust 的展示图借助参考几何对齐。')
  }
  function render(){
    find('.cmp-cases').setAttribute('aria-label',t('Choose an object','选择物体'));
    switches.forEach((b,i)=>{
      b.querySelector('span').textContent=t(cases[i].name,cases[i].nameZh);
      pressed(b,cases[i]===item)
    });
    find('.cmp-angles').hidden=!item.inspectReference;
    find('.cmp-angles').setAttribute('aria-label',t('View of the six reconstructions','六个重建结果的视角'));
    all('[data-view]').forEach(b=>{
      const alt=b.dataset.view==='inspect';
      b.textContent=alt?t(item.inspectName,item.inspectNameZh):t('Main view','主视角');pressed(b,alt===second)
    });
    find('.cmp-results').setAttribute('aria-label',label()+' · '+view());
    tiles.forEach((tile,i)=>{
      const name=image(tile.querySelector('img'),i);
      tile.querySelector('.cmp-title').textContent=name;
      tile.setAttribute('aria-label',t('Enlarge ','放大查看')+label()+' · '+name+(i?' · '+view():''))
    });
    find('.cmp-input').classList.toggle('black',item.input!==item.reference);
    find('summary span').textContent=t('Model scores','查看模型评分');
    find('.cmp-prev').setAttribute('aria-label',t('Previous image','上一张'));
    find('.cmp-next').setAttribute('aria-label',t('Next image','下一张'));
    find('.cmp-close').setAttribute('aria-label',t('Close','关闭'));
    const route=item.id==='garlic-press'?'garlic-press':item.id.startsWith('case-')?'drawer':'';
    const link=find('.cmp-link');link.hidden=!route;link.dataset.route=route;
    link.querySelector('span').textContent=route==='drawer'?t('Drawer motion','抽屉运动实验'):t('Garlic press motion','压蒜器运动实验');
    credit();scores()
  }
  switches.forEach((b,i)=>b.onclick=()=>{
    if(item===cases[i])return;
    item=cases[i];second=false;render()
  });
  all('[data-view]').forEach(b=>b.onclick=()=>{second=b.dataset.view==='inspect';render()});
  all('[data-score]').forEach(b=>b.onclick=()=>{protocol=b.dataset.score;scores()});
  all('[data-metric]').forEach(b=>b.onclick=()=>{sort=sort===b.dataset.metric?'':b.dataset.metric;scores()});
  find('.cmp-link').onclick=e=>{
    if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)
      document.dispatchEvent(new CustomEvent('survey-motion',{detail:e.currentTarget.dataset.route}))
  };
  document.addEventListener('survey-lang',render);
  render();
})();
