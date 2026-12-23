// Both the independent API and the published snapshot implement the same contract.
(() => {
  'use strict';
  const root = document.querySelector('#letters');
  const names = {rolland:'罗曼·罗兰', zweig:'斯特凡·茨威格'};
  const kinds = {study:'研究文献转引',catalogue:'馆藏目录',edition:'书信集核读',memoir:'回忆录线索'};
  const first = 'rz-19140928-r';
  const safe = value => String(value??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
  const url = s => /^https:\/\//.test(s) ? safe(s) : '';
  const q = s => root.querySelector(s);
  const wartime = d => d?.length===10 && d>='1914-07-28' && d<='1918-11-11';
  const options = obj => Object.entries(obj).map(([k,v])=>`<option value="${safe(k)}">${safe(v)}</option>`).join('');
  const values = list => options(Object.fromEntries([...new Set(list.filter(Boolean))].sort().map(v=>[v,v])));
  let data, live, pending, selected;
  async function get(endpoint) {
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),4500);
    try {
      const r = await fetch(endpoint,{signal:controller.signal,cache:'no-store'});
      if(!r.ok) throw Error('无法读取');
      const json = await r.json();
      if(!Array.isArray(json.items) || json.total!==json.items.length) throw Error('目录不完整');
      return json.items;
    } finally {clearTimeout(timer)}
  }
  async function load() {
    const local = ['127.0.0.1','localhost'].includes(location.hostname) && location.port==='8765';
    if(local){
      try{
        const records = await get('http://127.0.0.1:8766/api/v1/letters');
        live=true;return records;
      }catch{ /* Local preview also works without the separate API. */ }
    }
    live=false;
    return get('data/letters.json');
  }
  const compare = `<div class="rz-parallel">
    <div><small>法文书信集 · 第 46 封，研究文献转引</small>
    <q lang="fr">Je suis plus fidèle que vous à notre Europe, cher Stefan Zweig, et je ne dis adieu à aucun de mes amis.</q>
    <p>亲爱的斯特凡·茨威格，我比您更忠于我们的欧洲，我不向任何一位朋友告别。</p></div>
    <div><small>《昨日的世界》· 德文电子版第 247 页</small>
    <q lang="fr">Non, je ne quitterai jamais mes amis.</q>
    <p>不，我永远不会离开我的朋友们。</p></div>
    <small>两句均为本展试译。回忆里，「比您更忠于我们的欧洲」消失了。再读那句承诺时，你听见的是安慰，还是一次争辩？</small>
    </div>`;
  function mount(){
    root.innerHTML=`<div class="rz-heading"><div><div class="rubric">CORRESPONDANCE　 /　 ROLLAND & ZWEIG</div>
      <h2>来信与回声</h2><p>从一场关于友谊的争辩，到一份登上异国报纸的声明。循着日期，读两位作家怎样在战争中一起做事。</p></div>
      <aside><span class="rz-n">${data.length}</span> 条通信材料　·　${data.filter(d=>d.shelfmark).length} 条有原档号
      <small>${live?'本地数据库':'公开快照'}　/　样本条数不代表通信总量</small></aside></div>
      <div class="rz-trails" aria-label="研究专题">
        <button data-path="war">一战期间 · ${data.filter(d=>wartime(d.date)).length}</button>
        <button data-path="施尼茨勒">一篇声明的旅程</button><button data-path="里尔克">抢救里尔克的书信</button>
        <button data-path="耶利米">《耶利米》的诞生</button><button data-path="思想分歧">朋友之间的分歧</button>
        <button data-path="catalogue">查看原档号</button>
      </div>
      <form class="rz-tools" role="search" aria-label="通信检索">
        <input type="search" name="query" aria-label="检索通信" placeholder="人名、地点、主题或档号">
        <select name="year" aria-label="通信年份"><option value="">全部年份</option><option value="war">一战时期</option>${values(data.map(d=>d.date?.slice(0,4)))}</select>
        <select name="sender" aria-label="寄件人"><option value="">双方来往</option>${options(names)}</select>
        <select name="topic" aria-label="主题"><option value="">全部主题</option>${values(data.flatMap(d=>d.topics))}</select>
        <select name="kind" aria-label="证据"><option value="">全部来源</option>${options(Object.fromEntries(Object.entries(kinds).filter(([k])=>data.some(d=>d.evidence===k))))}</select>
        <button type="reset">重置</button>
      </form>
      <div class="rz-layout"><div class="rz-index"><div class="rz-bar"><span role="status"></span><button id="rz-export">导出所选 CSV ↓</button></div>
      <div id="rz-list" aria-label="匹配的通信"></div></div>
      <article id="rz-item" tabindex="-1"></article></div>
      <details class="rz-guide"><summary>如何读这些编号？哪些材料没有计入？</summary>
      <p>日期按单件目录或研究者所引信件日期著录，未逐件核邮戳。「未载」指所据材料没有提供，不能据此断定原信缺失。主题为编者标注，正文未见时留空。一战范围为 1914 年 7 月 28 日至 1918 年 11 月 11 日，仅纳入精确到日的条目。</p>
      <p>法文通信集由 Jean-Yves Brancy 编注，数字表示印本信序或页码：<a href="https://catalogue.bnf.fr/ark:/12148/cb43769920m">卷一 1910–1919</a> · <a href="https://catalogue.bnf.fr/ark:/12148/cb44404104b">卷二 1920–1927</a> · <a href="https://catalogue.bnf.fr/ark:/12148/cb45114458x">卷三 1928–1940</a>。这些编号与本展的 rz 编号都不能充当馆藏号。</p>
      <p><a href="https://kalliope-verbund.info/DE-2498-HS00873419">马尔巴赫，1915 年日内瓦</a>：两封信的抄件合编为一条目录，无法逐封配日。<a href="https://github.com/chpollin/SZD/blob/bafccc1a01c3154a92459eaf84e3f10c19e20b3b/data/Correspondence/konvolute/szd.korrespondenzen.rolland-romain.xml">萨尔茨堡 SZ-SAM/B5</a>：收发方向有冲突，无法排除与另一卷重合。两组都不计入上表。</p>
      <p>最适合从 <a href="#letters/${first}">1914 年 9 月 28 日的两种说法</a> 开始。也可回到 <a href="#people/rolland">回忆录里的六段纪事</a>，对照当年的争论和事后的记忆。</p></details>
      <div class="rz-files"><a href="data/letters.json" download>公开数据 JSON ↓</a><a href="data/letters.csv" download>全部记录 CSV ↓</a><a href="#people/rolland">一战通信纪事 →</a></div>`;
    const form=q('form');
    form.onsubmit=e=>e.preventDefault();
    form.oninput=()=>render();
    form.onreset=()=>requestAnimationFrame(()=>render(first));
    root.querySelectorAll('[data-path]').forEach(btn=>btn.onclick=()=>{
      for(const el of form.querySelectorAll('input,select'))el.value='';
      const path=btn.dataset.path;
      form.elements[path==='war'?'year':path==='catalogue'?'kind':'topic'].value=path;
      render();
    });
    q('#rz-list').onclick=e=>{
      const link=e.target.closest('a');
      if(!link||e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault();
      select(link.dataset.id,true);
    };
  }
  function show(item) {
    const info = [
      ['寄信地',item.origin],['收信地',item.destination],
      ['馆藏机构',item.holding],['原始馆藏号',item.shelfmark],
    ].map(([k,v])=>`<div><dt>${k}</dt><dd>${safe(v)||'未载'}</dd></div>`).join('');
    const stamp = item.date_label!==item.date ? ' · '+safe(item.date_label) : '';
    q('#rz-item').innerHTML=`<div class="rz-date">${safe(item.date||'日期未详')}${stamp}</div>
      <h3>${names[item.sender]} <span>→</span> ${names[item.recipient]}</h3>
      <small>${kinds[item.evidence]}　/　${safe(item.topics.join(' · ')||'主题待核')}</small>
      <p class="rz-abstract">${safe(item.summary)}</p>
      ${item.id===first?compare:''}
      <dl>${info}</dl><div class="rz-ref"><small>来源与定位　/　${safe(item.id)}</small>
      <p>${safe(item.source)}<br>${safe(item.locator)}</p>
      ${item.note?'<p>'+safe(item.note)+'</p>':''}
      ${url(item.url)?`<a href="${url(item.url)}" target="_blank" rel="noopener noreferrer">核对${item.evidence==='catalogue'?'馆藏目录':'文献'} ↗</a>`:''}
      ${item.date?'　<a href="#era/'+safe(item.date.slice(0,4))+'">回到欧洲编年 →</a>':''}</div>`;
  }
  function select(id,focus=false) {
    selected=data.find(d=>d.id===id);
    if(!selected)return;
    const box=q('#rz-list');
    for(const a of box.querySelectorAll('a'))a.setAttribute('aria-current',String(a.dataset.id===id));
    const current=q('[aria-current="true"]');
    if(current) {
      const top=current.getBoundingClientRect().top-box.getBoundingClientRect().top;
      if(top<0||top+current.offsetHeight>box.clientHeight)box.scrollTop+=top-box.clientHeight/3;
    }
    show(selected);
    history.replaceState(null,'','#letters/'+id);
    if(focus && matchMedia('(max-width:760px)').matches)q('#rz-item').focus();
  }
  function render(requested){
    const {query,year,sender,topic,kind}=Object.fromEntries(new FormData(q('form')));
    const term=query.trim().toLowerCase();
    const results=data.filter(d=>(!sender||sender===d.sender)&&(!topic||d.topics.includes(topic))&&
      (!kind||kind===d.evidence)&&(!year||(year==='war'?wartime(d.date):d.date?.startsWith(year)))&&
      (!term||[names[d.sender],names[d.recipient],...Object.values(d)].join(' ').toLowerCase().includes(term)));
    q('.rz-bar span').textContent=results.length+' / '+data.length+' 条';
    q('#rz-export').disabled=!results.length;
    q('#rz-export').onclick=()=>download(results);
    q('#rz-list').innerHTML=results.map(d=>`<a href="#letters/${safe(d.id)}" data-id="${safe(d.id)}">
      <span>${safe(d.date||d.date_label)}</span><b>${d.sender==='rolland'?'罗兰 → 茨威格':'茨威格 → 罗兰'}</b>
      <small>${safe(d.topics.join(' · ')||d.shelfmark||'主题待核')}</small></a>`).join('');
    if(!results.length){
      q('#rz-item').innerHTML='<p>没有符合条件的记录。请减少筛选条件，或重置查询。</p>';
      history.replaceState(null,'','#letters');
      return;
    }
    select(results.find(d=>d.id===requested)?.id||results[0].id);
  }
  function download(rows){
    const fields=Object.keys(rows[0]);
    const cell=v=>'"'+(Array.isArray(v)?JSON.stringify(v):String(v??'')).replaceAll('"','""')+'"';
    const csv=[fields.join(','),...rows.map(d=>fields.map(k=>cell(d[k])).join(','))].join('\r\n');
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
    link.download='Rolland-Zweig-'+rows.length+'.csv';link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),2000);
  }
  window.showLetters=async arg=>{
    try{
      if(!data){
        root.innerHTML='<p role="status">正在查阅通信目录…</p>';
        pending ||= load();
        data=await pending;
      }
      if(root.hidden)return;
      mount();render(arg||first);
    }catch{
      data=pending=null;
      root.innerHTML='<p role="alert">通信目录暂时无法打开。请检查连接，或使用本地预览服务。</p><button>重新读取</button>';
      q('button').onclick=()=>window.showLetters(arg);
    }
  };
})();
