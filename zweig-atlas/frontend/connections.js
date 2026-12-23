(() => {
  'use strict';
  const {people, letters} = window.ZWEIG_NETWORK;
  const fields = ['全部', ...new Set(people.map(p => p.field))];
  const byId = id => people.find(p => p.id === id);
  const escape = s => String(s).replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
  const links = [
    ['rolland','rilke','巴黎藏书的求助'],
    ['rolland','jouve','日内瓦反战写作圈'],
    ['rolland','arcos','日内瓦反战写作圈'],
    ['rolland','masereel','日内瓦反战写作圈'],
    ['rolland','rathenau','瑞士会议的转询'],
    ['freud','dali','伦敦速写'],
    ['freud','wells','茨威格引见'],
    ['freud','rolland','拜访弗洛伊德']
  ];
  let field = '全部', stop = 1;
  const number = i => String(i+1).padStart(2,'0');
  const related = id => links.filter(([a,b]) => a===id || b===id)
    .map(([a,b,label]) => ({person:byId(a===id?b:a), label}));
  function graph(list, selected) {
    const split = Math.ceil(list.length/2);
    const points = list.map((p,i) => {
      const side = i<split ? -1 : 1;
      const n = side<0 ? split : list.length-split;
      const u = n===1 ? 0 : (i%split)/(n-1)*2-1;
      return {...p, x:320+side*(113+67*Math.cos(u*1.57)), y:247+u*210, side};
    });
    const rays = points.map(p => `<path class="zn-ray ${selected===p.id?'zn-on':''}" d="M320 247 Q${p.x} 247 ${p.x} ${p.y}"/>`).join('');
    const paths = related(selected).map(({person}) => {
      const a=points.find(p=>p.id===selected), b=points.find(p=>p.id===person.id);
      return b ? `<path class="zn-arc" d="M${a.x} ${a.y} Q320 8 ${b.x} ${b.y}"/>` : '';
    }).join('');
    const names = points.map(p => `<a href="#people/${p.id}" aria-label="${escape(p.name+'，'+p.relation)}" aria-current="${selected===p.id}" transform="translate(${p.x} ${p.y})">
      <title>${escape(p.name+' · '+p.relation)}</title>
      <rect x="${p.side<0?-136:-9}" y="-17" width="145" height="34" fill="transparent"/>
      <circle r="4"/><text x="${p.side*13}" y="6" text-anchor="${p.side<0?'end':'start'}">${escape(p.name.split('·').pop())}</text></a>`).join('');
    return `<svg class="zn-graph" viewBox="0 0 640 494" role="group" aria-label="茨威格的交往网络">
      <g class="zn-rings">${[76,135,193,231].map(r=>`<circle cx="320" cy="247" r="${r}"/>`).join('')}</g>${rays}${paths}
      <clipPath id="zn-portrait"><circle cx="320" cy="247" r="58"/></clipPath>
      <image href="assets/images/stefan-zweig-1927.webp" x="262" y="189" width="116" height="116" preserveAspectRatio="xMidYMin slice" clip-path="url(#zn-portrait)"/>
      <circle cx="320" cy="247" r="63" fill="none" stroke="#bd9c70"/>
      <text class="zn-hub" x="320" y="337" text-anchor="middle">Stefan Zweig</text>${names}</svg>`;
  }
  function letter() {
    const e = letters[stop];
    return `<div class="zn-index" aria-label="通信纪事选页">${letters.map((l,i)=>`<button data-stop="${i}" aria-label="${escape(l.date)}" aria-pressed="${i===stop}">${number(i)}</button>`).join('')}</div>
      <div aria-live="polite"><div class="zn-meta">${escape(e.date)}</div>
      <div class="zn-pair">${escape(e.from)} ${stop===5?'与':'→'} ${escape(e.to)}</div>
      ${stop===1?'<blockquote lang="fr">Non, je ne quitterai jamais mes amis.</blockquote>':''}
      <p>${escape(stop===1?e.story.split('」').pop():e.story)}</p><small>${escape(e.source)}</small></div>
      <div class="zn-turn"><button data-stop="${stop-1}" ${stop===0?'disabled':''}>← 上一页</button>
      <span>${number(stop)} / ${letters.length}</span><button data-stop="${stop+1}" ${stop===letters.length-1?'disabled':''}>下一页 →</button></div>`;
  }
  window.showPeople = function(arg) {
    const root = document.getElementById('people');
    const person = byId(arg) || byId('rolland');
    if (!arg || (field!=='全部' && field!==person.field)) field='全部';
    const list = people.filter(p => field==='全部'||field===p.field);
    const peers = related(person.id);
    const isRolland = person.id==='rolland';
    root.innerHTML = `<div class="zn-wrap">
      <div class="zn-meta">BEGEGNUNGEN　 /　1901 — 1939</div>
      <h2>国境线两边的朋友</h2>
      <div class="zn-filter" role="group" aria-label="按交往领域筛选">${fields.map((f,i)=>`<button data-field="${i}" aria-pressed="${f===field}">${f}</button>`).join('')}</div>
      <div class="zn-layout"><div class="zn-map">${graph(list,person.id)}
      <label class="zn-picker">选择人物 · ${list.length} 人<select>${list.map(p=>`<option value="${p.id}" ${p.id===person.id?'selected':''}>${escape(p.name)}</option>`).join('')}</select></label>
      <small class="zn-key">实线表示与茨威格的交往，虚线标出共同事件或引荐。年份取自所述片段，线条长短不表示亲疏。</small></div>
      <article class="zn-sheet"><div class="zn-meta">${person.field}　/　${person.year} 年前后　·　${escape(person.relation)}</div>
      <h3>${escape(person.name)}</h3><i>${escape(person.latin)}</i>
      ${isRolland?'<a class="zn-peer" href="#letters">进入逐件通信档案<span>日期与出处 ↗</span></a><h4>一战通信纪事　·　1914 — 1917</h4><div class="zn-letter">'+letter()+'</div>':''}
      <p>${escape(person.story)}</p><small>${escape(person.source)}
      ${person.url.startsWith('https://')?` <a href="${escape(person.url)}" target="_blank" rel="noopener noreferrer">查阅档案 ↗</a>`:''}</small>
      ${peers.length?'<h4>循着这段交往</h4>'+peers.map(({person:p,label})=>`<a class="zn-peer" href="#people/${p.id}">${escape(p.name)}<span>${label} ↗</span></a>`).join(''):''}
      ${isRolland?'':'<a class="zn-peer" href="#people/rolland">重读罗兰的一战通信纪事 →</a>'}</article></div></div>`;
    const open = id => {
      if (location.hash==='#people/'+id) window.showPeople(id);
      else location.hash='people/'+id;
    };
    root.querySelector('select').onchange = e => open(e.target.value);
    root.onclick = e => {
      const button = e.target.closest('button');
      if (!button || button.disabled) return;
      if ('field' in button.dataset) {
        field = fields[Number(button.dataset.field)];
        open(field==='全部'||person.field===field ? person.id : people.find(p=>p.field===field).id);
      } else if ('stop' in button.dataset) {
        stop = Number(button.dataset.stop);
        const page = root.querySelector('.zn-letter');
        page.innerHTML = letter();
        page.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
      }
    };
  };
})();
