/* Standalone citation browser. Search and pagination run entirely in memory. */
(() => {
  'use strict';

  function start() {
    const host = document.getElementById('library-ui');
    const data = window.SURVEY_DATA;
    if (!host || !data || host.querySelector('.lib-root')) return;
    const rows = data.references;
    const size = 6;
    let zh = document.documentElement.lang === 'zh';
    let page = 1;
    let pool = rows, hits = rows, savedOnly = false;
    // Store citation keys, not row numbers, so a future renumbering preserves bookmarks.
    const storageKey = '3dgen-survey.reading.v1';
    const saved = new Set();
    let persistent = true;
    try {
      const keys = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
      for (const r of rows) if (keys.has(r.bibkey)) saved.add(r.bibkey);
    } catch { persistent = false; }
    function persist() {
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); persistent = true; }
      catch { persistent = false; }
    }
    const open = new Set();
    const t = (en, cn) => zh ? cn : en;
    const sectionsCN = ['引言', '三维表示与生成范式', '数据基础与基准', '通用物体与道具',
      '角色与虚拟人', '场景与环境', '评估指标与协议', '开放挑战与未来方向', '结论'];
    const types = {
      'Conference paper': '会议论文', 'Journal article': '期刊论文', 'Preprint': '预印本',
      'Project or standard': '项目与规范', 'Technical report': '技术报告',
      'Workshop paper': '研讨会论文', 'Conference poster': '会议海报'
    };
    const kind = k => zh ? (types[k] || k) : k;
    const year = y => y === 'n.d.' ? t('Undated', '未标年') : y;
    const sections = data.sections.filter(s => rows.some(r => r.sections.includes(s.id)));
    const kinds = Object.keys(types).filter(k => rows.some(r => r.kind === k));
    const years = Array.from(new Set(rows.map(r => r.year))).sort((a, b) => (+b || 0) - (+a || 0));
    const shortTitles = ['Introduction', 'Representations', 'Data & benchmarks', 'Objects & props',
      'Characters', 'Scenes', 'Evaluation', 'Open challenges'];
    // Short labels track the numbered subsections in the accompanying manuscript.
    const topics = {
      2: [['3D representations','三维表示'],['Generative paradigms','生成范式']],
      3: [['Objects','通用物体'],['Characters','角色'],['Scenes','场景'],['Data gaps','数据缺口']],
      4: [['Geometry','几何生成'],['Topology','拓扑生成'],['Appearance','外观生成']],
      5: [['Structural priors','结构先验'],['Full body','全身建模'],['Head & face','头部与面部'],['Rigging & skinning','绑定与蒙皮']],
      6: [['Layout','布局生成'],['Asset placement','资产放置'],['Terrain & sky','地形与天空'],['World models','世界模型']],
      7: [['Fidelity','保真度'],['Asset usability','资产可用性'],['Scene & human evaluation','场景与人工评测']],
      8: [['Data & control','数据与可控性'],['Physical grounding','物理约束'],['Persistent worlds','持久世界'],['Scaling & impact','规模与影响']]
    };
    const sectionName = s => t(s.name, sectionsCN[s.id - 1]);
    const normalize = value => String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[‐‑‒–—]/g, '-').trim();
    const index = new Map(rows.map(r => [r.id, normalize([
      r.title, r.alias, r.authors, r.year, r.kind, types[r.kind], r.venue, r.loc,
      r.bibkey, r.doi, r.link, r.note,
      ...sections.filter(s => r.sections.includes(s.id)).map(s => s.name + ' ' + sectionsCN[s.id - 1])
    ].join(' '))]));

    function node(tag, cls, text) {
      const n = document.createElement(tag);
      if (cls) n.className = 'lib-' + cls;
      if (text != null) n.textContent = text;
      return n;
    }
    function icon(key) {
      const paths = {
        search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Zm-2 4.6 5.5 5.4',
        bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z',
        download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
        clear: 'm6 6 12 12M6 18 18 6',
        down: 'm6 9 6 6 6-6', order: 'M4 6h16M4 12h11M4 18h6',
        link: 'M5 19 19 5M6 5h13v13', next: 'M4 12h16m-7-7 7 7-7 7',
        prev: 'M20 12H4m7-7-7 7 7 7', plus: 'M5 12h14M12 5v14', minus: 'M5 12h14'
      };
      const ns = 'http://www.w3.org/2000/svg';
      const s = document.createElementNS(ns, 'svg');
      s.setAttribute('viewBox', '0 0 24 24');
      s.setAttribute('aria-hidden', 'true');
      s.setAttribute('class', 'lib-icon');
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', paths[key]);
      s.append(path);
      return s;
    }
    function button(cls, text) {
      const b = node('button', cls, text);
      b.type = 'button';
      return b;
    }
    function name(el, label) {
      el.setAttribute('aria-label', label);
      el.title = label;
    }
    function link(href, label, cls) {
      const a = node('a', cls, label);
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return a;
    }
    function safeURL(raw) {
      try {
        const u = new URL(raw);
        if (u.protocol === 'https:' && !u.username && !u.password) return u.href;
      } catch (_) { /* Leave malformed or absent source links inactive. */ }
      return '';
    }
    function paperPage(p, text) {
      const a = link('downloads/paper.pdf#page=' + Number(p), text, 'paper');
      name(a, t('Open survey PDF, page ' + p, '打开综述 PDF 第 ' + p + ' 页'));
      a.append(icon('link'));
      return a;
    }

    const root = node('div', 'root');
    // Each bar is one year represented in the index. Its count respects the other filters.
    const panel = node('div', 'histogram');
    const caption = node('div', 'caption');
    const countLabel = node('span', 'count-label');
    const readout = node('strong', 'count');
    const context = node('span', 'context');
    caption.append(countLabel, readout, context);
    const chartScroll = node('div', 'chart-scroll');
    const chart = node('div', 'chart');
    chart.setAttribute('role', 'group');
    const dates = years.filter(y => y !== 'n.d.').reverse();
    const bins = dates.concat(years.includes('n.d.') ? ['n.d.'] : []).map((y,i) => {
      const b = button('bar');
      if (i && (y === 'n.d.' || +y !== +dates[i - 1] + 1)) b.classList.add('lib-gap');
      const value = node('span', 'bar-value');
      const fill = node('span', 'bar-fill');
      const label = node('span', 'bar-label');
      const compact = node('span', 'bar-compact');
      b.dataset.date = y;
      b.append(value, fill, label, compact);
      b.onclick = () => {
        date.select.value = date.select.value === y ? '' : y;
        applyFilters();
      };
      chart.append(b);
      return {y, b, value, fill, label, compact};
    });
    chart.style.setProperty('--years', bins.length);
    chartScroll.append(chart);
    panel.append(caption, chartScroll);
    const toolbar = node('div', 'toolbar');
    toolbar.setAttribute('role', 'search');
    const field = node('label', 'field');
    const query = node('input', 'search');
    query.type = 'search';
    query.autocomplete = 'off';
    query.spellcheck = false;
    field.append(icon('search'), query);
    function filter(cls) {
      const box = node('label', cls);
      box.classList.add('lib-filter');
      const select = node('select', 'select');
      if (cls === 'order') box.append(icon('order'));
      box.append(select, icon('down'));
      return {box, select};
    }
    const sec = filter('section');
    const type = filter('kind');
    const date = filter('year');
    const order = filter('order');
    toolbar.append(field, sec.box, type.box, date.box);
    let topic = '';
    const topicBar = node('div', 'topics');
    topicBar.setAttribute('role','group');
    function populateTopics() {
      const secId = sec.select.value;
      const entries = topics[secId];
      topicBar.hidden = !entries;
      topicBar.replaceChildren();
      if (!entries) return;
      name(topicBar,t('Subsections in §' + secId, '第 ' + secId + ' 节的小节'));
      const pick = (key, label) => {
        const b = button('topic');
        if (key) b.append(node('span','topic-id',key));
        b.append(node('span','topic-name',label));
        b.dataset.topic = key;
        b.onclick = () => {
          topic = key === topic ? '' : key;
          applyFilters();
        };
        topicBar.append(b);
      };
      pick('', t('Whole section','全节'));
      entries.forEach((labels, i) => pick('§' + secId + '.' + (i+1), t(...labels)));
    }
    const meta = node('div', 'meta');
    const status = node('span', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');
    const clear = button('clear');
    const savedFilter = button('saved-filter');
    const savedLabel = node('span', 'saved-label');
    const savedCount = node('span', 'saved-count');
    savedFilter.append(icon('bookmark'), savedLabel, savedCount);
    const download = button('download');
    download.append(icon('download'), node('span', 'download-label', 'CSV'));
    const resetLabel = node('span', 'reset-label');
    clear.append(icon('clear'), resetLabel);
    meta.append(status, clear, savedFilter, download, order.box);
    const list = node('ul', 'list');
    const nav = node('nav', 'nav');
    const prev = button('turn');
    const next = button('turn');
    prev.append(icon('prev'));
    next.append(icon('next'));
    const jump = node('select', 'jump');
    const pos = node('label', 'position');
    const posText = node('span', 'position-text');
    posText.setAttribute('aria-hidden', 'true');
    pos.append(posText, icon('down'), jump);
    nav.append(prev, pos, next);
    root.append(panel, toolbar, topicBar, meta, list, nav);
    host.append(root);

    function setOptions(el, opts, label) {
      const old = el.value;
      el.replaceChildren(...opts.map(([v, txt]) => new Option(txt, v)));
      if (opts.some(([v]) => String(v) === old)) el.value = old;
      name(el, label);
    }
    function localize() {
      zh = document.documentElement.lang === 'zh';
      root.lang = zh ? 'zh' : 'en';
      name(toolbar, t('Search references', '检索文献'));
      name(query, t('Search by title, author, keyword, DOI or citation number', '按标题、作者、关键词、DOI 或引用编号检索'));
      query.placeholder = t('Title, author, keyword or [number]', '标题、作者、关键词或 [编号]');
      name(list, t('References', '参考文献'));
      countLabel.textContent = t('References', '参考文献');
      name(chart, t('References by publication year. Select a year to filter, select again to clear.',
        '按发表年份统计。点击年份筛选，再次点击取消。'));
      resetLabel.textContent = t('Reset', '重置');
      name(clear, t('Clear all filters', '清除全部筛选条件'));
      savedLabel.textContent = t('Saved', '已收藏');
      setOptions(sec.select, [['', t('All sections', '全部章节')], ...sections.map(s =>
        [s.id, '§' + s.id + '  ' + t(shortTitles[s.id - 1] || s.name, sectionName(s))])], t('Survey section', '综述章节'));
      setOptions(type.select, [['', t('All types', '全部类型')], ...kinds.map(k => [k, kind(k)])], t('Publication type', '文献类型'));
      setOptions(date.select, [['', t('All years', '全部年份')], ...years.map(y => [y, year(y)])], t('Publication year', '年份'));
      setOptions(order.select, [['', t('Citation order', '引用编号')], ['desc', t('Newest first', '最新优先')], ['asc', t('Oldest first', '最早优先')]], t('Sort by', '排序方式'));
      name(nav, t('Reference pages', '参考文献分页'));
      name(prev, t('Previous page', '上一页'));
      name(next, t('Next page', '下一页'));
      populateTopics();
      render();
    }

    function details(r) {
      const panel = node('div', 'details');
      const info = node('dl', 'info');
      function line(label, ...values) {
        const dd = node('dd', 'value');
        dd.append(...values);
        info.append(node('dt', 'key', label), dd);
      }
      line(t('Authors', '作者'), r.authors);
      if (r.bibkey) line(t('BibTeX key', '引文键'), node('code', 'bibkey', r.bibkey));
      line(t('Publication', '出处'), r.venue);
      if (r.doi && /^10\.\d{4,9}\/\S+$/.test(r.doi)) {
        const doi = link('https://doi.org/' + r.doi, r.doi, 'doi');
        doi.append(icon('link'));
        line('DOI', doi);
      }
      const loc = zh ? r.loc.replace(/Table /g, '表 ').replace(/Figure /g, '图 ').replace(/, /g, '、') : r.loc;
      const citations = node('div', 'pages');
      citations.append(node('span', 'location', loc));
      r.pages.forEach(p => citations.append(paperPage(p, t('p. ' + p, '第 ' + p + ' 页'))));
      line(t('Cited in', '正文引用'), citations);
      line(t('Bibliography', '文献表'), paperPage(r.refPage, t('p. ' + r.refPage, '第 ' + r.refPage + ' 页')));
      if (zh && r.note) line('核验要点', r.note);
      panel.append(info);
      return panel;
    }
    function item(r) {
      const li = node('li', 'entry');
      const head = node('div', 'entry-head');
      const toggle = button('toggle');
      const nr = node('span', 'number', '[' + r.id + ']');
      const main = node('span', 'main');
      const authors = r.authors.split(', ');
      const byline = authors.length > 4 ? authors.slice(0, 3).join(', ') + t(', et al.', ' 等') : r.authors;
      main.append(node('span', 'title', r.title), node('span', 'byline', byline));
      const yearType = node('span', 'year-type');
      yearType.append(node('span', 'date', year(r.year)), node('span', 'type', kind(r.kind)));
      const expand = node('span', 'expand');
      toggle.append(nr, main, yearType, expand);
      const mark = button('mark');
      mark.append(icon('bookmark'));
      function updateMark() {
        const chosen = saved.has(r.bibkey);
        mark.setAttribute('aria-pressed', String(chosen));
        name(mark, (chosen ? t('Remove bookmark', '取消收藏') : t('Save reference', '收藏文献')) + ' [' + r.id + ']');
      }
      mark.onclick = () => {
        if (saved.has(r.bibkey)) saved.delete(r.bibkey);
        else saved.add(r.bibkey);
        persist();
        if (savedOnly) {
          const slot = [...list.children].indexOf(li);
          applyFilters(true);
          const target = list.children[Math.min(slot, list.children.length - 1)]?.querySelector('.lib-mark');
          (target || savedFilter).focus({preventScroll:true});
        } else {
          updateMark();
          updateSaved();
        }
      };
      updateMark();
      head.append(toggle, mark);
      const url = safeURL(r.link);
      if (url) {
        const source = link(url, '', 'source');
        name(source, t('Open source', '打开原文') + ' [' + r.id + '] ' + r.title);
        source.append(icon('link'));
        head.append(source);
      }
      const panel = node('div', 'panel');
      panel.id = 'lib-ref-' + r.id;
      toggle.setAttribute('aria-controls', panel.id);
      function sync() {
        const shown = open.has(r.id);
        if (shown && !panel.firstChild) panel.append(details(r));
        panel.hidden = !shown;
        li.classList.toggle('lib-open', shown);
        toggle.setAttribute('aria-expanded', String(shown));
        expand.replaceChildren(icon(shown ? 'minus' : 'plus'));
      }
      toggle.addEventListener('click', () => {
        if (open.has(r.id)) open.delete(r.id);
        else open.add(r.id);
        sync();
      });
      li.addEventListener('keydown', e => {
        if (e.key === 'Escape' && open.delete(r.id)) {
          sync();
          toggle.focus();
        }
      });
      li.append(head, panel);
      sync();
      return li;
    }

    function updateSaved() {
      savedFilter.setAttribute('aria-pressed', String(savedOnly));
      savedCount.textContent = saved.size;
      name(savedFilter, (savedOnly ? t('Show all references', '显示全部文献') : t('Show saved references', '只看收藏')) +
        ' · ' + (persistent ? t('Saved in this browser', '保存在当前浏览器') : t('Saved for this visit', '本次浏览有效')));
    }
    function updateChart() {
      const key = date.select.value;
      const counts = new Map();
      for (const r of pool) counts.set(r.year, (counts.get(r.year) || 0) + 1);
      const peak = Math.max(1, ...counts.values());
      const available = dates.filter(y => counts.has(y));
      const span = available.length > 1 ? available[0] + ' – ' + available.at(-1) :
        available[0] || (pool.length ? year('n.d.') : '—');
      readout.textContent = hits.length;
      context.textContent = key ? year(key) : span;
      for (const {y, b, value, fill, label, compact} of bins) {
        const n = counts.get(y) || 0;
        b.setAttribute('aria-pressed', String(y === key));
        b.classList.toggle('lib-dim', Boolean(key && key !== y));
        b.disabled = !n && y !== key;
        value.textContent = n || '–';
        label.textContent = y === 'n.d.' ? t('n.d.', '未标年') : y;
        compact.textContent = y === 'n.d.' ? '—' : y.slice(-2);
        fill.style.height = (n / peak * 100) + '%';
        name(b, year(y) + ' · ' + t(n + (n === 1 ? ' reference' : ' references'), n + ' 条') +
          (y === key ? t(' · Clear year', ' · 取消年份') : ''));
      }
    }
    function render() {
      updateSaved();
      updateChart();
      for (const b of topicBar.children) b.setAttribute('aria-pressed',String(b.dataset.topic === topic));
      const total = hits.length;
      const count = Math.ceil(total / size);
      const from = size * (page - 1);
      const to = Math.min(total, from + size);
      const range = total ? (from + 1) + '–' + to : '0';
      status.textContent = t(range + ' of ' + total + (total === 1 ? ' reference' : ' references'),
        total ? '第 ' + range + ' 条，共 ' + total + ' 条' : '共 0 条');
      clear.hidden = !savedOnly && ![query, sec.select, type.select, date.select, order.select].some(el => el.value);
      name(download, t('Export all ' + total + ' results to CSV', '将全部 ' + total + ' 条结果导出为 CSV'));
      download.disabled = !total;
      list.replaceChildren(...hits.slice(from, to).map(item));
      if (!total) {
        const empty = node('li', 'empty');
        const blank = savedOnly && !saved.size;
        empty.append(node('strong', 'empty-title', blank ? t('No saved references yet', '还没有收藏文献') :
          t('No matching references', '未找到匹配的文献')), node('span', 'empty-copy', blank ?
          t('Choose the bookmark beside a paper to add it here.', '点击标题旁的书签，即可将文献加入收藏。') :
          t('Try a shorter search or clear the filters.', '请尝试更短的关键词或清除筛选条件。')));
        const remove = button('restore', t('Show all references', '查看全部文献'));
        remove.onclick = () => clear.click();
        empty.append(remove);
        list.append(empty);
      }
      prev.disabled = page <= 1;
      next.disabled = page >= count;
      nav.hidden = count <= 1;
      if (count > 1) {
        setOptions(jump, Array.from({length: count}, (_, i) => [i + 1, t('Page ' + (i + 1), '第 ' + (i + 1) + ' 页')]),
          t('Go to page', '跳转至'));
        jump.value = String(page);
        posText.textContent = t('Page ' + page + ' of ' + count, '第 ' + page + ' 页，共 ' + count + ' 页');
      }
    }
    function applyFilters(keepPage = false) {
      const words = normalize(query.value).split(/\s+/).filter(Boolean);
      pool = rows.filter(r => (!savedOnly || saved.has(r.bibkey)) && (!sec.select.value || r.sections.includes(+sec.select.value))
        && (!topic || r.loc.split(', ').includes(topic))
        && (!type.select.value || r.kind === type.select.value)
        && words.every(word => {
          const id = /^(?:\[(\d+)\]|#(\d+)|(\d{1,3}))$/.exec(word);
          return id ? r.id === Number(id[1] || id[2] || id[3]) : index.get(r.id).includes(word);
        }));
      hits = pool.filter(r => !date.select.value || r.year === date.select.value);
      const by = order.select.value;
      if (by) hits.sort((a, b) => {
        const x = +a.year, y = +b.year;
        if (!x || !y) return Number(!x) - Number(!y) || a.id - b.id;
        return (by === 'desc' ? y - x : x - y) || a.id - b.id;
      });
      page = keepPage === true ? Math.max(1, Math.min(page, Math.ceil(hits.length / size))) : 1;
      if (keepPage !== true) open.clear();
      render();
    }
    function turn(to) {
      if (to === page || to < 1 || to > Math.ceil(hits.length / size)) return;
      page = to;
      render();
      if (root.getBoundingClientRect().top < 0) {
        root.scrollIntoView({block: 'start', behavior: 'instant'});
      }
    }
    // Export the full filtered list in the current sort order, not just the visible page.
    download.onclick = () => {
      if (!hits.length) return;
      const header = t(['PDF ID','BibTeX key','Title','Authors','Year','Type','Venue','Cited in','PDF pages','DOI','Source'],
        ['PDF 编号','BibTeX 键','标题','作者','年份','类型','出处','综述引用处','综述引用页','DOI','原文链接']);
      const csv = [header, ...hits.map(r => [r.id, r.bibkey, r.title, r.authors, r.year, kind(r.kind), r.venue,
        r.loc, r.pages.join(', '), r.doi, safeURL(r.link)])].map(line =>
        line.map(x => '"' + String(x ?? '').replace(/^[=+@\-\t\r]/, "'$&").replace(/"/g, '""') + '"').join(',')).join('\r\n');
      const url = URL.createObjectURL(new Blob(['\ufeff', csv], {type:'text/csv;charset=utf-8'}));
      const a = document.createElement('a');
      a.href = url;
      a.download = '3DGen-' + (savedOnly ? 'saved' : 'references') + '-' + hits.length + '.csv';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    };
    savedFilter.onclick = () => { savedOnly = !savedOnly; applyFilters(); };
    window.openSurveyLibrary = ({section = '', query: text = '', year = '', type: kindFilter = '', saved = false} = {}) => {
      const id = String(section).replace(/^§/, '');
      const [chapter, sub] = id.split('.');
      sec.select.value = sections.some(s => String(s.id) === chapter) ? chapter : '';
      topic = topics[chapter]?.[+sub - 1] ? '§' + chapter + '.' + sub : '';
      if (!topic && topics[chapter] && topics[chapter].some((_, i) => text === '§' + chapter + '.' + (i + 1))) {
        topic = text;
        text = '';
      }
      populateTopics();
      query.value = text;
      order.select.value = '';
      type.select.value = kinds.includes(kindFilter) ? kindFilter : '';
      date.select.value = years.includes(String(year)) ? year : '';
      savedOnly = Boolean(saved);
      applyFilters();
      sec.select.focus({preventScroll:true});
      const library=document.getElementById('library');
      const nearby=Math.abs(library.getBoundingClientRect().top)<innerHeight*1.8;
      library.scrollIntoView({
        block: 'start', behavior: nearby&&!matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
      });
    };
    query.addEventListener('input', applyFilters);
    sec.select.addEventListener('change', () => {
      topic = '';
      populateTopics();
      applyFilters();
    });
    [type, date, order].forEach(f => f.select.addEventListener('change', applyFilters));
    clear.addEventListener('click', () => {
      savedOnly = false;
      topic = query.value = sec.select.value = type.select.value = date.select.value = order.select.value = '';
      populateTopics();
      applyFilters();
      query.focus();
    });
    prev.addEventListener('click', () => turn(page - 1));
    next.addEventListener('click', () => turn(page + 1));
    jump.addEventListener('change', () => turn(+jump.value));
    document.addEventListener('survey-lang', localize);
    localize();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
})();
