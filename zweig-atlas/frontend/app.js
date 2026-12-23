const cities={
  vienna:{name:'维也纳',period:'1881 — 1919',number:'STATION 01 / 04',kicker:'起点与归属',text:'1881 年，茨威格出生于维也纳一个犹太资产阶级家庭。青年时代的城市属于哈布斯堡帝国的文化中心：多种语言、剧院、咖啡馆与出版生活交叠其间。后来写下的《昨日的世界》，回望着这个已经消失的欧洲。',source:'资料线索：SZD 生平年表；《昨日的世界》｜城市级位置示意',scene:`<img src="assets/images/vienna-cafe-1900.webp" alt="1900 年以前的维也纳施瓦岑贝格咖啡馆">`},
  salzburg:{name:'萨尔茨堡',period:'1919 — 1934',number:'STATION 02 / 04',kicker:'写作与安居',text:'回家要爬一百多级石阶。木料、食物，样样都得运上山。茨威格从露台望出去，塔楼与山墙之后，阿尔卑斯山横贯天际。站在屋里，长长的正面却只藏着九个房间，雨雪一来，走廊就积了水。',source:'《昨日的世界》〈重返奥地利〉 · 德文 PDF 第 297–298 页',scene:`<img src="assets/images/salzwide.webp" alt="萨尔茨堡老城与远山全景">`},
  london:{name:'伦敦',period:'1934 — 1939',number:'STATION 03 / 04',kicker:'在英国落脚',text:'1934 年离开奥地利后，茨威格以英国为新的落脚地之一。伦敦的生活并没有让流亡停止：语言、出版、身份与欧洲局势，都在他与旧日生活之间划出新的距离。此处呈现的是流亡经历中的英国阶段，而非完整迁徙路线。',source:'资料线索：SZD 生平年表；《昨日的世界》｜阶段日期待以传记资料校订',scene:`<img src="assets/images/london-tower-bridge-1900.webp" alt="约 1900 年的伦敦塔桥立体照片">`},
  bath:{name:'巴斯',period:'1939 — 1940',number:'STATION 04 / 04',kicker:'英格兰的最后居所',text:'茨威格和妻子洛特在 1939 年迁居巴斯。乔治亚式街道与新古典主义建筑带来一种安静的英格兰日常，但战争阴影仍在逼近。1940 年离开英国后，他继续辗转海外；巴斯因此成为这条欧洲居住路线的终点，而不是流亡旅程的终点。',source:'资料线索：SZD 生平年表；《昨日的世界》｜具体迁居月份待核',scene:`<img src="assets/images/bath-royal-crescent.webp" alt="2014 年的巴斯皇家新月楼">`}
};
const tabs=[...document.querySelectorAll('.city-tab')], markers=[...document.querySelectorAll('.map-city')];
function selectCity(id,syncScene=true){const c=cities[id];if(!c)return;tabs.forEach(b=>{const active=b.dataset.city===id;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});markers.forEach(m=>m.classList.toggle('selected',m.dataset.city===id));document.querySelector('#feature-period').textContent=c.period;document.querySelector('#feature-number').textContent=c.number;document.querySelector('#feature-kicker').textContent=c.kicker;document.querySelector('#feature-title').textContent=c.name;document.querySelector('#feature-text').textContent=c.text;document.querySelector('#feature-source').textContent=c.source;document.querySelector('#scene').innerHTML=c.scene;if(id==='salzburg')document.querySelector('#scene').insertAdjacentHTML('beforeend','<a class="villa-inset" href="#folio/villa"><img src="assets/images/villa.webp" alt="查看林间的茨威格故居"></a>');if(syncScene)document.querySelector(`.scene-button[data-scene="${id}"]`)?.click()}
tabs.forEach(b=>b.addEventListener('click',()=>selectCity(b.dataset.city)));
markers.forEach(m=>{m.addEventListener('click',()=>{selectCity(m.dataset.city);document.querySelector('#journey').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})});m.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();m.dispatchEvent(new MouseEvent('click'))}})});
selectCity('salzburg',false);
window.addEventListener('city-3d-selected',event=>selectCity(event.detail,false));

const travelData=JSON.parse(document.querySelector('#travel-data').textContent);
const groups={
  studies:['berlin','paris1902','britain1906','asia1908','rolland1911','americas1911'],
  encounters:['zurich1917','italy1921','paris1922','germany1925','russia1928','london1933'],
  exile:['america1935','southamerica1936','last-austria1937','northamerica1938','paris1940'],
  history:['contact-verhaeren','contact-rolland','war1914','war1915','war1918','move1934','annexation1938','broadcast1939','war1939','leave1940']
};
const tripTabs=[...document.querySelectorAll('.trip-tab')];
const placePoints=[...document.querySelectorAll('.travel-point')];
let activeGroup='studies',playTimer=null;
function showTrip(id){
  const trip=travelData.find(t=>t.id===id);if(!trip)return;
  document.querySelectorAll('.trip-event').forEach(b=>{const on=b.dataset.event===id;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
  const index=Math.max(0,groups[activeGroup].indexOf(id));
  document.querySelector('#journey-count').textContent=String(index+1).padStart(2,'0')+' / '+String(groups[activeGroup].length).padStart(2,'0');
  const slider=document.querySelector('#event-slider');slider.max=String(groups[activeGroup].length-1);slider.value=String(index);
  document.querySelector('#event-year').textContent=trip.period.match(/\d{4}/)?.[0]||'—';
  const route=document.querySelector('#active-route');route.setAttribute('d',trip.path||'');route.classList.toggle('visible',Boolean(trip.path));
  route.classList.remove('contact','war','displacement');if(trip.type)route.classList.add(trip.type);
  placePoints.forEach(p=>p.classList.toggle('active',trip.places.includes(p.dataset.place)));
  const detail=document.querySelector('#trip-detail');detail.replaceChildren();
  const meta=document.createElement('p');meta.className='trip-detail-meta';meta.textContent=trip.period+'  /  '+trip.route;
  const heading=document.createElement('h3');heading.textContent=trip.title;
  const copy=document.createElement('p');copy.className='trip-detail-copy';copy.textContent=trip.text;
  const citation=document.createElement('a');citation.className='trip-source';citation.href=trip.url;citation.target='_blank';citation.rel='noreferrer';citation.textContent=trip.source+' ↗';
  detail.append(meta,heading,copy,citation);
  slider.setAttribute('aria-valuetext',trip.period+' '+trip.title);
  route.closest('svg').dataset.kind=trip.type||'travel';
  document.querySelector('.world-map-head span').textContent=trip.period;
  document.querySelector('#selected-places').textContent=trip.places.map(id=>placePoints.find(p=>p.dataset.place===id)?.dataset.name).join(' · ')||'此事件未标注地点';
  if(trip.places.some(id=>{const point=placePoints.find(p=>p.dataset.place===id);return !point||!inEurope(point)}))zoom(false);
  if(trip.path&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&trip.type!=='contact'){
    const distance=route.getTotalLength();
    route.animate([{strokeDasharray:distance,strokeDashoffset:distance},{strokeDasharray:distance,strokeDashoffset:0}],{duration:1100})
  }
  cue(trip.type);
}
function setTripGroup(id,eventId=null){
  if(!groups[id])return;activeGroup=id;
  tripTabs.forEach(b=>{const selected=b.dataset.trip===id;b.classList.toggle('active',selected);b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;if(selected)document.querySelector('#trip-events').setAttribute('aria-labelledby',b.id)});
  const list=document.querySelector('#trip-events');list.replaceChildren();
  groups[id].forEach((eventId,index)=>{
    const trip=travelData.find(t=>t.id===eventId);if(!trip)return;
    const button=document.createElement('button');button.type='button';button.className='trip-event';button.dataset.event=trip.id;button.dataset.type=trip.type||'travel';button.setAttribute('aria-pressed','false');
    const num=document.createElement('span');num.className='trip-event-no';num.textContent=String(index+1).padStart(2,'0');
    const title=document.createElement('span');title.className='trip-event-title';title.textContent=trip.title;
    const date=document.createElement('span');date.className='trip-event-date';date.textContent=trip.period.split('·')[0].trim();
    button.append(num,title,date);button.addEventListener('click',()=>showTrip(trip.id));list.append(button);
  });
  showTrip(groups[id].includes(eventId)?eventId:groups[id][0]);
}
tripTabs.forEach(b=>b.addEventListener('click',()=>setTripGroup(b.dataset.trip)));
const slider=document.querySelector('#event-slider');
slider.addEventListener('input',()=>showTrip(groups[activeGroup][Number(slider.value)]));
const playButton=document.querySelector('#event-play');
playButton.addEventListener('click',()=>{
  if(playTimer){clearInterval(playTimer);playTimer=null;playButton.textContent='▶ 播放时间层';playButton.setAttribute('aria-pressed','false');return}
  playButton.textContent='Ⅱ 暂停时间层';playButton.setAttribute('aria-pressed','true');
  playTimer=setInterval(()=>{const items=groups[activeGroup],next=(items.indexOf(document.querySelector('.trip-event.active')?.dataset.event)+1)%items.length;showTrip(items[next])},2100);
});
tripTabs.forEach(b=>b.addEventListener('click',()=>{if(playTimer){clearInterval(playTimer);playTimer=null;playButton.textContent='▶ 播放时间层';playButton.setAttribute('aria-pressed','false')}}));
placePoints.forEach(p=>{
  p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label','地图地点：'+p.dataset.name);
  const locate=()=>{
    let trip=travelData.find(t=>groups[activeGroup].includes(t.id)&&t.places.includes(p.dataset.place));
    if(!trip)trip=travelData.find(t=>t.places.includes(p.dataset.place));
    if(trip){const group=Object.keys(groups).find(k=>groups[k].includes(trip.id));setTripGroup(group,trip.id)}
  };
  p.addEventListener('click',locate);p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();locate()}});
});
const zoomButton=document.querySelector('#map-zoom'),world=document.querySelector('.world-map');
function inEurope(point){
  const {e:x,f:y}=point.transform.baseVal.getItem(0).matrix;
  return x>409&&x<557&&y>67&&y<132
}
function zoom(on){
  zoomButton.setAttribute('aria-pressed',String(on));zoomButton.textContent=on?'返回世界':'放大欧洲';
  world.setAttribute('viewBox',on?'409 67 148 65':'0 0 900 390');world.classList.toggle('zoomed',on);
  placePoints.forEach(p=>p.setAttribute('tabindex',on&&!inEurope(p)?'-1':'0'));
}
zoomButton.onclick=()=>zoom(!world.classList.contains('zoomed'));
const statusSound=document.querySelector('#sound-state');
let sound=null;
function cue(kind){
  if(!sound)return;
  const notes={war:[82,77],contact:[523,659,784],displacement:[330,247,165]}[kind]||[220,330,440];
  notes.forEach((hz,i)=>{
    const osc=sound.createOscillator(),gain=sound.createGain(),start=sound.currentTime+i*(kind==='contact'?.12:.24);
    osc.type=kind==='war'?'triangle':'sine';osc.frequency.value=hz;
    gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(.055,start+.035);
    gain.gain.exponentialRampToValueAtTime(.0001,start+(kind==='contact'?.6:1.6));
    osc.connect(gain).connect(sound.destination);osc.start(start);osc.stop(start+1.7);
  });
}
const switches=[...document.querySelectorAll('.listen')];
switches.forEach(b=>b.onclick=async()=>{
  try{
    if(sound){await sound.close();sound=null}
    else{sound=new AudioContext();await sound.resume();cue(document.querySelector('.trip-event.active')?.dataset.type)}
    statusSound.textContent=sound?'已开启 · 切换事件可听声景':'声景已关闭';
    switches.forEach(x=>{x.textContent=sound?'关闭声景':'开启声景';x.setAttribute('aria-pressed',String(!!sound))})
  }catch{sound=null;switches.forEach(x=>{x.textContent='声景不可用';x.disabled=true});statusSound.textContent='浏览器未能播放音效'}
});
const speak=document.querySelector('#speak'),msg=document.querySelector('#speech-state');
const recording=new Audio();
let playing=false;
function resetRead(note=''){
  playing=false;recording.pause();speak.textContent='朗读两段德文';speak.setAttribute('aria-pressed','false');msg.textContent=note;
}
function readPart(index){
  recording.src='assets/reading-'+index+'.wav';
  recording.onended=()=>index===0?readPart(1):resetRead();
  recording.onplaying=()=>{msg.textContent=index===0?'正在朗读《一个陌生女人的来信》':'正在朗读《昨日的世界》'};
  recording.play().catch(e=>{if(playing&&e.name!=='AbortError')resetRead('音频无法加载，请重试。')});
}
speak.onclick=()=>{
  if(playing)return resetRead();
  playing=true;speak.textContent='停止朗读';speak.setAttribute('aria-pressed','true');msg.textContent='正在载入…';readPart(0)
};
tripTabs.forEach((b,i)=>{
  b.id='tab-'+i;b.setAttribute('aria-controls','trip-events');
  b.onkeydown=e=>{
    const pos={ArrowLeft:(i+3)%4,ArrowRight:(i+1)%4,Home:0,End:3}[e.key];
    if(pos!==undefined){e.preventDefault();tripTabs[pos].focus();tripTabs[pos].click()}
  }
});
document.addEventListener('error',e=>{
  if(e.target.tagName==='IMG')e.target.replaceWith(document.createTextNode('照片暂不可用 · '+e.target.alt))
},true);
if(travelData.length)setTripGroup('studies','asia1908');
else{document.querySelector('#trip-detail').textContent='暂无行程资料';document.querySelectorAll('.trip-panel button,#event-slider').forEach(b=>b.disabled=true)}

