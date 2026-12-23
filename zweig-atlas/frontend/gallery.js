const ratios={"alps": "1280/854", "bath-royal-crescent": "1800/1200", "bombay": "1000/792", "casa": "1280/857", "declaration": "500/697", "gorky": "330/472", "london-tower-bridge-1900": "1800/886", "opera": "1280/935", "paris": "1280/1810", "quay": "1280/942", "salzburg-kapuzinerberg": "1800/1200", "salzhill": "1280/960", "salzview": "1280/853", "salzwide": "1280/589", "ship": "960/611", "stefan-zweig-1900": "1005/1500", "stefan-zweig-1927": "1128/1700", "vienna-cafe-1900": "700/455", "villa": "1280/960", "villa2": "1280/853"};
// Each entry keeps the image, historical context and reading reference together.
const plates=[
 ['stefan-zweig-1927','人物','茨威格的三座家','1927 · 斯特凡·茨威格','塞策拍摄的茨威格肖像，1927 年','当茨威格在异乡说起「我家」，他得先弄清自己说的是哪一座。父母的维也纳住宅，萨尔茨堡的山间小楼，还是英国巴斯的房子？在序言里，这个短暂的迟疑把一生切成了几段。','›Mein Haus‹','《昨日的世界》序言 · 德文 PDF 第 5–6 页','journey'],
 ['salzwide','居所','百级石阶上的家','萨尔茨堡 · 三维漫游','萨尔茨堡老城、城堡与远山的当代全景','汽车上不去，最后一段路得自己走。百余级石阶的尽头，露台越过一片屋脊和塔尖，远处是阿尔卑斯山。茨威格称这座林木覆盖的小山为山脉的最后一道余波。','mit mehr als hundert Stufen','《昨日的世界》〈重返奥地利〉 · 德文 PDF 第 297 页','scene3d/salzburg'],
 ['paris','旅途','永葆青春的巴黎','1902 · 从布鲁塞尔到巴黎','1900 年巴黎世界博览会，埃菲尔铁塔与夏约宫旧址','在巴黎，茨威格的目光从纪念性建筑落到了街上的行人。工人、保姆和衣饰讲究的顾客共用一条林荫道。与他熟悉的维也纳相比，公共空间里的衣着和举止似乎少了一些拘束。','','〈永葆青春的城市——巴黎〉 · 德文 PDF 第 138–140 页','travels/paris1902'],
 ['vienna-cafe-1900','居所','咖啡馆里的大学','维也纳 · 1900 年以前','施瓦岑贝格咖啡馆的街角，1900 年以前','一杯咖啡的钱，换来好几个小时和一整架外地报纸。年轻人从不同城市的报刊里追逐新作，又赶回学校交流消息。照片记录了当时的街景，书中另有格林施泰德尔咖啡馆的名字。','unsere beste Bildungsstätte für alles Neue','《昨日的世界》〈上世纪的学校〉 · 德文 PDF 第 48–49、56 页','journey/vienna'],
 ['gorky','人物','莫斯科初见高尔基','1928 · 一段跨语际的友谊','高尔基，1928 年 11 月的肖像，拍摄于此次行程之后','徐友敬译本写道「我和他第一次会面是在莫斯科」。年表把赴苏联参加托尔斯泰诞辰纪念的旅程定在 1928 年 9 月。书中紧接着写到的三日做客发生在后来重逢的索伦托。读《三大师传》时，还可以对照他如何借陀思妥耶夫斯基想象俄国。','Maxim Gorkij, dem ich in Moskau zum ersten Male persönlich begegnet bin.','〈又回到世界上〉 · 德文 PDF 第 348–349 页，徐友敬译本对应段落','travels/russia1928'],
 ['quay','旅途','离开熟悉的维也纳','大学时代 · 柏林','19 世纪末维也纳弗朗茨·约瑟夫码头，出发地的历史影像','到柏林求学使他有机会走出维也纳的交际圈。翻开〈大学生活〉，学校外的文学团体占据了很大的篇幅。留意他怎样用两座城市里遇到的人来描述自己的教育。','','〈大学生活〉 · 德文 PDF 第 120–124 页','travels/berlin'],
 ['bombay','旅途','在印度回望欧洲','1908 — 1909 · 亚洲之行','孟买维多利亚车站，约 1900 年，作为时代背景','为什么不去一次印度和美国？一句谈话引出了远行。他写到初抵印度时的压抑，也暴露了自己作为欧洲旅客所处的位置。读这一章时，不妨区分他眼中的殖民地秩序和当地人的日常经验。','Warum fahren Sie nicht einmal nach Indien und nach Amerika?','〈走出欧洲〉 · 德文 PDF 第 192–194 页。年表未据此确认车站停靠。','travels/asia1908'],
 ['stefan-zweig-1900','作品','一封没有署名的信','1922 · 一个陌生女人的来信','青年茨威格与兄长阿尔弗雷德，约 1900 年','一位作家读到一封没有署名的长信。写信的人记得楼梯、房门和每一次擦肩而过。她认识他的世界，他却未能认出她。把这部小说和回忆录放在一起，记忆能为谁作证？','Dir, der Du mich nie gekannt','《茨威格作品·全5册》之《一个陌生女人的来信》 · 题辞对读 1922 年德文版','reading'],
 ['villa','居所','林间的长屋','萨尔茨堡 · 帕辛格小楼','Paschinger Schlössl，2022 年实景','远看正面很长，进去却只有九间房。茨威格写到屋顶漏雨、走廊积水和缺煤的冬天。想象一下，修屋顶的材料也要沿那一百多级台阶运上来。','','〈重返奥地利〉 · 德文 PDF 第 297–298 页','journey/salzburg'],
 ['opera','人物','在巴黎遇见罗曼·罗兰','1911 · 文学友谊','约 1900 年的巴黎歌剧院，城市背景图','1911 年 2 月，两位作家在巴黎初次会面。到 1925 年，他们又一同去魏玛，参观尼采档案馆。年表能定位这些相遇，书信本身的寄出地和寄达地还需要另查。','','Stefan Zweig Digital · SZDBIO.20、.46','travels/contact-rolland'],
 ['salzview','居所','群塔之上的欧洲之家','萨尔茨堡 · 音乐节','萨尔茨堡老城教堂穹顶与山上城堡','萨尔茨堡音乐节让小城成为艺术家相会的地方。早年为避开人群而买下的小楼，后来却迎来了欧洲各地的客人。','unser Haus auf dem Kapuzinerberg wurde ein europäisches Haus.','《昨日的世界》德文 PDF 第 357 页','scene3d/salzburg'],
 ['ship','作品','远洋船上的棋局','《象棋的故事》','纽约与波多黎各航运公司的 Coamo 号图像，作为船型参考','小说把读者带上从纽约开往布宜诺斯艾利斯的轮船。甲板上是公开的棋局，B 博士的记忆里却有另一盘在隔绝中反复进行的棋。把虚构的船程和茨威格 1936 年的南美旅程分别放回地图，路线并不相同。','','《茨威格作品·全5册》之《猩红热》所收〈象棋的故事〉','travels/southamerica1936'],
 ['london-tower-bridge-1900','居所','伦敦，暂时的落脚处','1934 · 离开萨尔茨堡','伦敦塔桥立体照片，约 1900 年','1934 年的搜查之后，茨威格离开山上的家，在伦敦租房。他却在回忆录里说，最初几年英国对他还没有流亡的意味。迁居日期与失去归属感的时刻，在这里错开了。','','〈和平的濒死状态〉 · 德文 PDF 第 401 页，SZDBIO.65','journey/london'],
 ['bath-royal-crescent','居所','战争前夕的巴斯','1939 · 英格兰西部','巴斯皇家新月楼，2014 年。茨威格居于 Rosemount House','选择巴斯时，他想找回十八世纪的宁静。1939 年八月的草地和天空越是明亮，越让他想起 1914 年那个同样晴好的夏天。两场战争在同一片风景里叠合。','','〈和平的濒死状态〉 · 德文 PDF 第 444–445 页','journey/bath'],
 ['casa','终章','彼得罗波利斯的窗','1941 — 1942 · 巴西','位于巴西彼得罗波利斯的茨威格故居','从萨尔茨堡的山坡来到巴西的山城。这里是他和洛特最后的住处，今天是纪念馆。','','Casa Stefan Zweig · Petrópolis','farewell'],
 ['declaration','终章','一页手写的声明','1942 年 2 月 22 日','茨威格手写的声明，题为 Declaração','纸页上方的题名是葡萄牙语，正文是德语。末尾留有署名、地点和日期。','','Stefan Zweig · Declaração，手稿影像','farewell/2'],
 ['salzhill','居所','从卡普齐纳山望出去','萨尔茨堡 · 当代视角','卡普齐纳山的巴伐利亚观景点，镜头朝西北','这张实景照呈现山与平原的交界。它拍自山上的公共观景点，与茨威格宅邸的露台视线有所不同。','','参读〈重返奥地利〉 · 德文 PDF 第 297 页','scene3d/salzburg'],
 ['salzburg-kapuzinerberg','作品','一堵墙如何改变历史','《人类群星闪耀时》','萨尔茨堡卡普齐纳山的防御工事，用于比较山城空间','在〈拜占庭的陷落〉中，茨威格把视线从大军收束到一扇小门。再读他的自传，山墙、阶梯和屋顶也成为讲述一个时代的入口。两段文字发生在不同城市，配图展示的是萨尔茨堡。','','《人类群星闪耀时》上海译文版〈拜占庭的陷落〉','reading'],
 ['alps','旅途','两次大战之间的风景','1914 · 从比利时返回奥地利','从萨尔茨堡僧侣山望向郊野，2023 年','第一次世界大战爆发时，茨威格从比利时赶回维也纳。后来在巴斯写起战争前夕，他记住的依旧是出奇晴好的天气。','','《昨日的世界》德文 PDF 第 444 页，SZDBIO.28–30','travels/war1914'],
 ['villa2','作品','谁还记得山上的访客','《三大师传》与回忆录','树影之间的帕辛格小楼','《三大师传》的狄更斯篇从人们怎样讲述这位作家写起。到了自传里，茨威格想列出山居的访客，又想到那本比自己记得更清楚的留言簿。两种传记写法都把记忆交给了他人。','Unser Gästebuch könnte es besser','《三大师传》〈狄更斯〉开篇，德文自传第 357 页节选','journey/salzburg']
];

const $=selector=>document.querySelector(selector);
const gallery=$('#gallery'), search=$('#find'), more=$('#more');
const src=id=>'assets/images/'+id+'.webp';
let filter='全部',limit=15,storedY=0,lastFocus;
const filterNames=['全部','居所','旅途','人物','作品','终章'];
for(const label of filterNames){
 const pill=document.createElement('button');pill.textContent=label;
 pill.onclick=()=>{filter=label;limit=15;renderCards();window.scrollTo(0,0)};
 $('.filters').append(pill);
}
function resizeCards(){
 const cards=[...gallery.children];
 const spans=cards.map(a=>Math.ceil(a.firstChild.getBoundingClientRect().height)+16);
 cards.forEach((a,i)=>{a.style.gridRowEnd='span '+spans[i];a.style.height=(spans[i]-16)+'px'});
}
function renderCards(){
 const term=search.value.trim().toLowerCase();
 const hits=plates.filter(a=>(filter==='全部'||a[1]===filter)&&a.join(' ').toLowerCase().includes(term));
 for(const b of $('.filters').children)b.setAttribute('aria-pressed',String(b.textContent===filter));
 const cards=hits.slice(0,limit).map(([key,cat,title,info,alt])=>{
  const a=document.createElement('a');a.href='#folio/'+key;a.className='item';
  a.innerHTML='<div class="tile"><div class="shot"><img loading="lazy" src="'+src(key)+'" alt="'+alt+'"></div><strong>'+title+'</strong><small>'+info+'</small></div>';
  a.querySelector('.shot').style.aspectRatio=ratios[key];a.querySelector('.shot').dataset.image=key;
  return a;
 });
 gallery.replaceChildren(...cards);resizeCards();
 $('#results').textContent='已展示 '+cards.length+' / '+hits.length+' 篇';
 $('#empty').hidden=!!hits.length;more.hidden=limit>=hits.length;
}
search.oninput=()=>{limit=15;renderCards()};
$('#empty button').onclick=()=>{search.value='';filter='全部';renderCards();search.focus()};
more.onclick=()=>{limit+=15;renderCards()};
new IntersectionObserver(([e])=>{if(e.isIntersecting&&!more.hidden)more.click()},{rootMargin:'180px'}).observe(more);
new ResizeObserver(()=>{if(gallery.clientWidth)resizeCards()}).observe(gallery);
document.fonts.ready.then(resizeCards);
const papers=[
 ['casa','山城里的最后几个月','1941 年，斯特凡·茨威格和妻子洛特·茨威格在巴西彼得罗波利斯安顿下来。他在流亡中写下欧洲的往事。这幢房子如今是纪念馆。','1942 年 2 月 22 日至 23 日间，两人在这里自杀身亡，23 日被发现。声明落款为 22 日，生平年表将死亡记在 23 日。留下的德文声明由斯特凡署名。','<a href="https://casastefanzweig.org/" target="_blank" rel="noreferrer">访问巴西故居纪念馆 ↗</a>'],
 ['declaration','声明的开头','手稿题名用葡萄牙语写作 Declaração。正文开头，茨威格向接纳他和作品的巴西致谢。','他接着写到自己的语言所及的世界已经消逝，精神上的故乡欧洲也在自我毁灭。这是他对自身处境的讲述，洛特的经历需要另从她的材料中寻找。','<a target="_blank" rel="noreferrer" href="https://commons.wikimedia.org/wiki/File:%C3%9Altima_vers%C3%A3o_da_Declara%C3%A7%C3%A3o_de_agradecimento_ao_Brasil,_que_Zweig_deixou_em_cima_da_c%C3%B4moda_antes_de_se_suicidar.jpg">查看手稿来源与原图 ↗</a>'],
 ['bath-royal-crescent','光的孩子',ZWEIG_ENDING.note,'<span lang="de">'+ZWEIG_ENDING.de+'</span><strong>'+ZWEIG_ENDING.zh+'</strong>','<small>'+ZWEIG_ENDING.source+'</small>']
];
let sheet=0,paperSound;
const rustle=$('#rustle');
function paperCue(){
 if(!paperSound)return;
 const c=paperSound,buf=c.createBuffer(1,Math.floor(c.sampleRate*.63),c.sampleRate),wave=buf.getChannelData(0);
 let v=0;
 for(let n=0;n<wave.length;n++){
  const t=n/wave.length;
  v=v*.78+(Math.random()-.5)*.34;wave[n]=v*Math.sin(t*Math.PI)**2*(.34+.23*Math.sin(t*26)+.13*Math.cos(t*9));
 }
 const noise=c.createBufferSource(),band=c.createBiquadFilter();noise.buffer=buf;
 band.type='bandpass';band.frequency.value=1150;band.frequency.exponentialRampToValueAtTime(3400,c.currentTime+.55);
 noise.connect(band).connect(c.destination);noise.start();
}
rustle.onclick=async()=>{
 try{if(paperSound){await paperSound.close();paperSound=null}else{paperSound=new AudioContext();await paperSound.resume();paperCue()}
 rustle.setAttribute('aria-pressed',String(!!paperSound));rustle.textContent=paperSound?'关闭翻页声':'开启翻页声'}
 catch{rustle.disabled=true;paperSound=null;$('#paper-status').textContent='当前设备未能播放翻页声。'}
};
function turnPage(i,animate=false){
 if(i<0||i>=papers.length)return;
 const reverse=i<sheet;sheet=i;
 const [pic,title,text,end,link]=papers[i],alt=plates.find(a=>a[0]===pic)[4];
 $('#leaves').innerHTML='<figure><a href="'+src(pic)+'" target="_blank"><img alt="'+alt+'" src="'+src(pic)+'"></a><figcaption>'+alt+' · 点击放大</figcaption></figure><article><h3>'+title+'</h3><p>'+text+'</p><p>'+end+'</p>'+link+'</article>';
 $('#last-title').textContent=i===2?'回到巴斯，自传的最后一页':'彼得罗波利斯，最后的住处';
 $('#farewell .eyebrow').textContent=i===2?'BATH　/　1939 · 回忆录中的时间':'PETRÓPOLIS　/　1942';
 $('#leaf-num').textContent=(i+1)+' / '+papers.length;
 $('#back-page').disabled=i===0;$('#next-page').disabled=i===papers.length-1;
 if(animate){
  paperCue();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const leaf=$('.leaf');leaf.getAnimations().forEach(a=>a.cancel());
   leaf.animate([{transform:'rotateY(0deg)',opacity:0},{opacity:.97,offset:.12},{transform:'rotateY(-85deg)',opacity:1,offset:.5},{opacity:.93,offset:.8},{transform:'rotateY(-180deg)',opacity:0}],{duration:780,direction:reverse?'reverse':'normal',easing:'ease-in-out'});
  }
 }
}
$('#back-page').onclick=()=>turnPage(sheet-1,true);$('#next-page').onclick=()=>turnPage(sheet+1,true);
const names={top:'序幕',era:'欧洲编年',people:'友人网络',letters:'通信档案',books:'作品年表',reading:'作品选读',scene3d:'四城光影',journey:'四座居所',travels:'旅行地图',archive:'图志',farewell:'终章',sources:'史料与来源',method:'阅读方法',folio:'图文选页'};
let currentPanel='';
history.scrollRestoration='manual';
function routePanel(){
 let [key,arg]=location.hash.slice(1).split('/');
 if(!Object.hasOwn(names,key))key='top';
 if(currentPanel==='archive'){storedY=window.scrollY;lastFocus=document.activeElement}
 if(playing)resetRead();
 if(playTimer)playButton.click();
 if(currentPanel==='scene3d'&&$('#rotate-toggle').getAttribute('aria-pressed')==='true')$('#rotate-toggle').click();
 for(const section of document.querySelectorAll('main>section'))section.hidden=section.id!==key;
 for(const a of document.querySelectorAll('nav a'))a.setAttribute('aria-current',a.hash==='#'+key?'page':'false');
 $('#section-nav').hidden=key==='top';
 const next=key==='farewell'?'sources':Object.keys(names)[Object.keys(names).indexOf(key)+1]||'top';
 $('#continue').href='#'+next;$('#continue').textContent=names[next]+' →';
 if(key==='sources'){$('#continue').href='#top';$('#continue').textContent='回到封面 →'}
 if(key==='folio'){
  const record=plates.find(a=>a[0]===arg)||plates[0];
  const [pic,cat,title,info,alt,txt,de,ref,dest]=record;
  $('#folio figure').innerHTML='<a target="_blank" href="'+src(pic)+'"><img src="'+src(pic)+'" alt="'+alt+'"></a><figcaption>'+alt+' · 点击放大</figcaption>';
  $('#essay').innerHTML='<p class="eyebrow">'+info+'</p><h2>'+title+'</h2>'+(de?'<blockquote lang="de">'+de+'</blockquote>':'')+'<p>'+txt+'</p><small>'+ref+'</small><a class="action" href="#'+dest+'">进入'+names[dest.split('/')[0]]+' →</a>';
  $('#continue').href='#folio/'+plates[(plates.indexOf(record)+1)%plates.length][0];$('#continue').textContent='下一篇 →';
 }
 if(key==='journey'||key==='scene3d'){
  const city=arg&&Object.hasOwn(cities,arg)?arg:$('.city-tab.active')?.dataset.city||'salzburg';
  selectCity(city);
 }
 if(key==='travels'&&arg){const group=Object.keys(groups).find(k=>groups[k].includes(arg));if(group)setTripGroup(group,arg)}
 if(key==='era')showEra(arg);
 if(key==='people')showPeople(arg);
 if(key==='books')showBooks(arg);
 if(key==='letters')showLetters(arg);
 chooseScore(key,arg);
 if(key==='farewell')turnPage(arg==='3'?2:arg==='2'?1:0);
 if(key==='folio')$('#section-nav a').href='#archive';else $('#section-nav a').href='#top';
 $('#section-nav a').textContent=key==='folio'?'← 返回图志':'← 返回序幕';
 const panel=document.getElementById(key);panel.tabIndex=-1;
 document.title=(key==='top'?'战火中的欧洲':key==='folio'?$('#essay h2').textContent:names[key])+'｜茨威格的世界';
 if(key==='archive'){resizeCards();lastFocus?.focus({preventScroll:true})}else panel.focus({preventScroll:true});
 window.scrollTo(0,key==='archive'?storedY:0);currentPanel=key;
}
window.addEventListener('hashchange',routePanel);
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return;
 if(e.key==='Escape'&&currentPanel!=='top')location.hash='top';
 if(currentPanel==='farewell'&&['ArrowLeft','ArrowRight'].includes(e.key))turnPage(sheet+(e.key==='ArrowRight'?1:-1),true);
});
renderCards();routePanel();
