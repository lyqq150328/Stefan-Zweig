(() => {
const eras = [
 [1881,'帝国的报纸','一杯咖啡，能读到多远？','vienna-cafe-1900','维也纳施瓦岑贝格咖啡馆，1900 年以前',
 '1867 年的奥匈妥协把哈布斯堡君主国改组为二元君主国。维也纳的报架上摆着来自各地的报纸。对一个有钱、有闲、读德语的中学生而言，花一杯咖啡的钱，就可以知道柏林和巴黎刚刚上演了什么。',
 '1901 年，赫茨尔把青年的稿件送进《新自由报》副刊。诗集则在柏林印行。茨威格回忆的「安定」有它的门槛。谁能每天坐下来读报，谁又能让自己的名字印上去？','48–49、110–115','herzl','berlin',1901],
 [1902,'翻译与远航','从布鲁塞尔带回一位诗人','bombay','孟买维多利亚车站，约 1900 年，殖民时代的交通建筑',
 '巴黎的书店、布鲁塞尔的会面、莱比锡的出版商，把不同语言的读者连在一起。茨威格见到比利时诗人维尔哈伦后，陆续译诗、写传、巡讲。一位法语诗人的德语读者群，是这样一点点形成的。',
 '1908 年底，茨威格踏上亚洲航程。蒸汽轮船与铁路也服务于欧洲的殖民统治。在英属印度，他可以随时买票离去。读他笔下的拥挤与压抑，还得追问，站在月台上的当地人能否同样自由地远行？','129–134、192–197','verhaeren','asia1908',1904],
 [1914,'战时邮路','一封盖着审查戳的信','opera','巴黎歌剧院，约 1900 年。这里是罗兰与茨威格相识的城市',
 '萨拉热窝刺杀事件后，奥匈帝国在 7 月 28 日向塞尔维亚宣战。到 8 月，法国和奥匈已处于交战状态。茨威格寄给报纸的文章中，连「无论哪一方获胜」也被删去了。',
 '一封贴着瑞士邮票的信穿过审查。罗兰没有放弃朋友。两人想在中立国召集各国作家，托友人探询意愿，却接连碰壁。到 1917 年，他们终于在日内瓦握手。那场没能召开的会，比一份顺利签署的宣言更能让人感到战争的压力。','246–252、273–274','rolland','war1914',1917],
 [1918,'帝国解体','边境出现了，书还过得去吗？','villa','卡普齐纳山上的帕辛格小楼，2022 年',
 '1918 年秋，哈布斯堡帝国解体。次年的《圣日耳曼条约》确认了战后奥地利的疆域安排。从前在同一个国家内往来的城市，忽然分在国界两边。茨威格回到萨尔茨堡，先得设法找到煤，把漏雨的房子修好。',
 '1920 年，《三大师传》把法国的巴尔扎克、英国的狄更斯与俄国的陀思妥耶夫斯基放进同一本德语书。同年萨尔茨堡音乐节开幕。书页与舞台各自给刚刚交战过的欧洲人安排了一次相遇。','297–298、357','friderike','war1918',1920],
 [1925,'跨语际出版','俄文序言比握手更早','gorky','高尔基，1928 年 11 月，摄于莫斯科会面之后',
 '1920 年代，翻译、出版和作家纪念活动把苏联与西欧文坛重新接在一起。1928 年，托尔斯泰诞辰百年，茨威格赴苏联参加纪念。他第一次见到高尔基时，对方已经为俄文版茨威格作品集写过序。',
 '两人后来在索伦托长谈，布德贝格居中传译。把译者放回房间，所谓两位大师的对话才完整。再看《人类群星闪耀时》，1927 年德文初集只有五篇。今天熟悉的十四篇，也是作品在传播途中不断改变的结果。','331、338、348–349','gorky','russia1928',1927],
 [1933,'焚书与禁演','剧单上还能印谁的名字？','london-tower-bridge-1900','伦敦塔桥，约 1900 年，迁居城市的早期影像',
 '1933 年 5 月，纳粹德国多座大学城举行焚书活动。犹太作家遭到排斥，德语作者与德国读者之间的通道逐渐被切断。1934 年，奥地利国内冲突期间，警方搜查了山居。茨威格随后到伦敦租房。',
 '理查德·施特劳斯仍坚持与他合作。1935 年《沉默的女人》在德累斯顿首演，剧单上保留了脚本作者的名字，演出却很快中止。权力能左右一本书的流通，也能左右剧院里观众看见的那一行小字。','379–388、401','strauss','move1934',1935],
 [1938,'失去国籍','从一本护照到一盘棋','ship','Coamo 号，远洋船型参照，非小说原船',
 '1938 年 3 月，纳粹德国吞并奥地利。护照上的国家消失了。1939 年 9 月 1 日德国入侵波兰，3 日英国对德宣战。茨威格在巴斯听到了广播。次年，他和洛特离开英国，后来辗转至巴西。',
 '《象棋的故事》里，乘客们只看见一场精彩的对局，读者却知道，棋谱曾是一个被盖世太保隔离审讯的人手里唯一的书。欧洲的暴力也登上了开往南美的船。','435–436、444–449','freud','broadcast1939',1942],
 [1942,'身后的书','作者离去，版本继续旅行','casa','巴西彼得罗波利斯故居，今为纪念馆',
 '1942 年 2 月，茨威格与洛特在彼得罗波利斯去世。回忆录的叙事停在 1939 年的巴斯，德文书却在 1942 年由斯德哥尔摩的贝尔曼－费舍尔出版社出版。书稿的目的地和作者最后的居所隔着大西洋。',
 '编辑与译者继续决定读者看见怎样的茨威格。未完的《巴尔扎克传》在 1946 年问世，《克拉丽莎》到 1990 年才以遗稿本出版。把出版年和写作年分开，才能看见一部作品在作者身后的生活。','449','rolland','leave1940',1942]
];
const rail=i=>eras.map(([year,name],j)=>`<a href="#era/${year}" ${i===j?'aria-current="step"':''}><b>${year}</b>${name}</a>`).join('');
document.querySelector('#dates').innerHTML=rail(-1);
const index=y=>Math.max(0,eras.findLastIndex(e=>e[0]<=Number(y)));
window.showEra=arg=>{
 const i=index(arg),[year,,title,img,alt,a,b,pages,id,event,work]=eras[i];
 const person=ZWEIG_NETWORK.people.find(p=>p.id===id);
 const focus=ZWEIG_WORKS.some(w=>w.year===+arg)?+arg:work;
 document.querySelector('#era').innerHTML=`<div class="years">${rail(i)}</div>
 <div class="epoch"><figure><img src="assets/images/${img}.webp" alt="${alt}"><figcaption>${alt}</figcaption></figure><article>
 <div class="rubric">EUROPA　 /　 ${year} — ${(eras[i+1]?.[0]||1991)-1}</div><h2>${title}</h2>
 <p>${a}</p><p>${b}</p><small>对读《昨日的世界》德文版，第 ${pages} 页 · <a href="#sources">史料索引 ↗</a></small>
 <div class="cross"><a href="#people/${id}">${person.name} ↗</a><a href="#travels/${event}">地图现场 ↗</a><a href="#books/${focus}">${focus} 年作品 ↗</a></div>
 <a class="further" href="${i===7?'#farewell':'#era/'+eras[i+1][0]}">${i===7?'翻开终章':eras[i+1].slice(0,2).join('　')}　→</a></article></div>`;
};
const audio=new Audio(), control=document.querySelector('#score'), label=control.querySelector('span');
audio.volume=.45;
let track='',enabled=false;
const titles={vienna:'亲爱的奥古斯丁',freude:'欢乐颂',ocean:'自新大陆·广板'};
function update(){control.setAttribute('aria-pressed',enabled);label.textContent=enabled?'暂停 · '+titles[track]:'聆听配乐'}
function play(){audio.play().catch(e=>{if(e.name!=='AbortError'){enabled=false;update();label.textContent='重试播放'}})}
window.chooseScore=(key,arg)=>{
 const name=key==='farewell'||key==='travels'||(key==='era'&&+arg>=1933)?'ocean':key==='people'||key==='letters'||key==='books'||(key==='era'&&+arg>=1914)?'freude':'vienna';
 if(name===track)return;
 track=name;audio.src='assets/exhibit/'+track+'.mp3';control.title=titles[track]+' · 当代采样钢琴编配';update();if(enabled)play();
};
audio.onended=()=>{enabled=false;update()};
control.onclick=()=>{enabled=!enabled;update();if(enabled)play();else audio.pause()};
})();
