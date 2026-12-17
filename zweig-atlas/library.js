(() => {
  'use strict';
  const root = document.querySelector('#books');
  if (!root || !Array.isArray(window.ZWEIG_WORKS)) return;
  const works = [...window.ZWEIG_WORKS].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'zh-CN'));
  const kinds = ['全部', ...new Set(works.map(w => w.kind))];
  const state = {year: 1927, kind: '全部', query: ''};
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const years = [...new Set(works.map(w => Number(w.year)))];
  const yearNav = years.map(year => `<a class="lib-year${year === state.year ? ' is-active' : ''}" href="#books/${year}" data-year="${year}">${year}</a>`).join('');
  root.classList.add('zweig-library');
  root.innerHTML = `<header class="lib-heading"><div><p class="lib-kicker">WERKCHRONIK · 1901—1990</p><h2>写作穿过时代</h2><p class="lib-deck">诗、小说、传记与回忆录沿着欧洲历史展开。选择年份，看作品如何诞生、流传，又在后世重现。</p></div><div class="lib-total"><strong>${works.length}</strong><span>项作品与版本</span></div></header>
    <div class="lib-controls"><label class="lib-search"><span aria-hidden="true">⌕</span><input id="lib-search" type="search" placeholder="搜索中德文篇名与主题" aria-label="搜索作品"></label><div class="lib-kinds" role="group" aria-label="按作品类型筛选">${kinds.map(k => `<button type="button" class="lib-kind${k === '全部' ? ' is-active' : ''}" data-kind="${esc(k)}" aria-pressed="${k === '全部'}">${esc(k)}</button>`).join('')}</div></div>
    <div class="lib-timeline"><div class="lib-timeline-label"><span>作品年代</span><span id="lib-year-label">${state.year}</span></div><div class="lib-years" aria-label="作品出版年份">${yearNav}</div></div>
    <div class="lib-results" aria-live="polite"><div class="lib-era-mark" aria-hidden="true">${state.year}</div><div class="lib-work-list" id="lib-work-list"></div></div><p class="lib-empty" hidden>没有找到匹配作品。请尝试其他年份、类型或关键词。</p>
    <footer class="lib-footnote"><span>版次与年代依据逐项标注的书目、年表及馆藏记录</span><span><a href="#reading">德语选读与朗读 →</a></span></footer>`;
  const list = root.querySelector('#lib-work-list');
  function render() {
    const q = state.query.trim().toLocaleLowerCase();
    const allYears = q || state.kind !== '全部';
    const matches = works.filter(w => (allYears || Number(w.year) === state.year) && (state.kind === '全部' || w.kind === state.kind) && (!q || `${w.title} ${w.de} ${w.kind} ${w.context} ${w.source}`.toLocaleLowerCase().includes(q)));
    root.querySelector('#lib-year-label').textContent = allYears ? '跨年检索' : state.year;
    root.querySelectorAll('.lib-year').forEach(a => { const active = !allYears && Number(a.dataset.year) === state.year; a.classList.toggle('is-active', active); if(active) a.setAttribute('aria-current','date'); else a.removeAttribute('aria-current'); });
    list.innerHTML = matches.map((w, i) => `<article class="lib-work" id="work-${esc(w.year)}-${i}"><div class="lib-work-year">${esc(w.year)}<span>${esc(w.kind)}</span></div><div class="lib-work-main"><h3><a href="#era/${encodeURIComponent(w.year)}">${esc(w.title)} <span aria-hidden="true">↗</span></a></h3><p class="lib-original" lang="de">${esc(w.de)}</p><p class="lib-context">${esc(w.context)}</p><div class="lib-cite"><span>${esc(w.source)}</span>${w.url ? ` <a href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">核对出处 ↗</a>` : ''}<a class="lib-era-link" href="#era/${encodeURIComponent(w.year)}">进入 ${esc(w.year)} 年 →</a></div></div></article>`).join('');
    root.querySelector('.lib-empty').hidden = matches.length !== 0;
    root.classList.toggle('has-results', matches.length !== 0);
    root.querySelector('.lib-era-mark').textContent = allYears ? '' : state.year;
    root.querySelector('.lib-results').setAttribute('aria-label', `${allYears?'历年':state.year+' 年'}作品，${matches.length} 项`);
    root.querySelectorAll('.lib-kind').forEach(b => {const active = b.dataset.kind === state.kind; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active));});
  }
  root.querySelector('#lib-search').addEventListener('input', e => {state.query = e.target.value; render();});
  root.querySelectorAll('.lib-kind').forEach(b => b.addEventListener('click', () => {state.kind = b.dataset.kind; render();}));
  root.querySelectorAll('.lib-year').forEach(a => a.addEventListener('click', e => {e.preventDefault(); window.showBooks(a.dataset.year); window.location.hash = `books/${a.dataset.year}`}));
  window.showBooks = arg => { const requested = Number(arg); state.year = years.includes(requested) ? requested : 1927;
    state.kind='全部'; state.query=''; root.querySelector('#lib-search').value=''; render();
    const active=root.querySelector('.lib-year.is-active');
    if(active)active.scrollIntoView({block:'nearest',inline:'center'}); };
  window.showBooks(1927);
})();
