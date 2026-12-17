// Dates refer to the editions or performances described in each entry, not to the years depicted.
// Source abbreviations: SZD = Stefan Zweig Digital; DNB = Deutsche Nationalbibliothek.
(() => {
  const szd = (number, extra = '') => [
    'SZD 生平年表 · SZDBIO.' + number + extra,
    'https://chpollin.github.io/SZD/lebenskalender/SZDBIO.xml#SZDBIO.' + number
  ];
  const dnb = (query, detail) => [
    '德国国家图书馆 · ' + detail,
    'https://portal.dnb.de/opac/simpleSearch?query=Stefan+Zweig+' + encodeURIComponent(query).replace(/%20/g, '+')
  ];
  const early = [
    '《埃丽卡·埃瓦尔德的恋爱》卷首书目 · Gutenberg 38686',
    'https://www.gutenberg.org/cache/epub/38686/pg38686.txt'
  ];
  const amok = [
    '《Amok》莱比锡岛屿出版社 1922 年版 · Gutenberg 57850',
    'https://www.gutenberg.org/ebooks/57850'
  ];
  const entry = (year, title, de, kind, context, [source, url]) =>
    ({year, title, de, kind, context, source, url});

  window.ZWEIG_WORKS = [
    entry(1901, '银弦', 'Silberne Saiten', '诗剧',
      '第一本诗集在柏林印行，收入六十一首诗。维也纳的大学生先在另一座帝国首都找到了出版人。', szd(7)),
    entry(1903, '魏尔伦诗选', 'Gedichte von Paul Verlaine', '翻译',
      '这本在柏林出版的选集汇集了不同译者的德译。把几种德语声音放在一起，本身就是向读者介绍法国象征主义的一种方法。', early),
    entry(1904, '维尔哈伦诗选', 'Ausgewählte Gedichte von Emile Verhaeren', '翻译',
      '在布鲁塞尔结识诗人两年后，茨威格的德语译诗在柏林问世。比利时画家泰奥·凡·里塞尔贝赫参与书籍装饰，文字与图像在同一册里越过国境。', early),
    entry(1904, '保尔·魏尔伦', 'Paul Verlaine', '传记',
      '继编选德译诗之后，茨威格又用一本专论向德语读者介绍诗人。一年之隔，书页上的声音有了身世。', early),
    entry(1904, '埃丽卡·埃瓦尔德的恋爱', 'Die Liebe der Erika Ewald', '小说',
      '柏林出版的四篇小说集。同名篇里，钢琴教师与小提琴家能在乐声中配合，开口说话时却各自退缩。', szd(13)),
    entry(1906, '早年的花环', 'Die frühen Kränze', '诗剧',
      '十一月在莱比锡出版，收诗四十九首。这是茨威格交给岛屿出版社的第一本书，往后他的小说和传记也将从这里走向各地。', szd(15)),
    entry(1907, '忒耳西忒斯', 'Tersites', '诗剧',
      '这部三幕悲剧把特洛伊战争中受人轻蔑的士兵推到台前。英雄史诗里那个挨打的丑角，也有了讲述战争的资格。', dnb('Tersites 1907','初版 1003778690')),
    entry(1910, '埃米尔·维尔哈伦', 'Emile Verhaeren', '传记',
      '先译他的诗，再写他的生平。把这本书放回大战前的欧洲，便会看见，一位奥地利作家曾怎样替一位用法语写作的比利时诗人寻找德语读者。', dnb('Verhaeren 1910','《Emile Verhaeren》1910 年原版及重印说明')),
    entry(1911, '初次经历', 'Erstes Erlebnis. Vier Geschichten aus Kinderland', '小说',
      '十一月结集四篇，包括《家庭女教师》和《夜色朦胧》。儿童从大人忽然中断的谈话、关上的房门里，听懂了家庭不愿明说的事。', szd(23)),
    entry(1911, '灼人的秘密', 'Brennendes Geheimnis', '小说',
      '收入《初次经历》。疗养旅馆里，一个男孩以为自己交到了朋友，后来才发现他是陌生人接近母亲的途径。成年人的度假生活在孩子眼里变了模样。', szd(23)),
    entry(1917, '耶利米', 'Jeremias', '诗剧',
      '大战未歇，莱比锡先印出了剧本；1918 年 2 月，苏黎世市立剧院首演。被同胞指作叛徒的先知在舞台上追问：一座城被毁以后，由谁带着它的记忆活下去？', dnb('Jeremias 1917','岛屿社 1917 年版；首演见 SZDBIO.35')),
    entry(1919, '日内瓦湖畔的一个插曲', 'Episode vom Genfer See', '小说',
      '初刊于维也纳《现代世界》第十期。一个俄国士兵想从瑞士回家，却无法理解地图上那些突然不能跨越的线。湖对岸看得见，家乡却去不了。', dnb('Episode am Genfer See 1919','作品档案 1123219958 · 初刊第 9 页')),
    entry(1920, '恐惧', 'Angst', '小说',
      '德国国家图书馆把写作系于 1913 年，发表系于 1920 年。两个年份之间横着一次大战，小说里最可怕的声音却来自一个家庭的门铃。', dnb('Angst 1920','作品档案 4447445-3')),
    entry(1920, '无形的压力', 'Der Zwang', '小说',
      '征召令追到瑞士，画家费迪南得选择是否回去服役。莱比锡版配有比利时画家弗朗斯·马塞雷尔的十幅木刻，战争对个人的征用被刻进了书页。', dnb('Zwang 1920','图书记录 578532727')),
    entry(1920, '三大师传', 'Drei Meister', '传记',
      '巴尔扎克、狄更斯、陀思妥耶夫斯基在同一册里相遇。法国社会的全景、英国读者口耳相传的故事、俄国人物内心的争辩，成了三种理解欧洲的方式。1925 年起列为《世界的建筑师》首卷。', szd(41)),
    entry(1921, '罗曼·罗兰', 'Romain Rolland', '传记',
      '战时，两人曾在敌对阵营之间通信。战后，茨威格在法兰克福出版友人的传记；1926 年他又到德国多座城市演讲，把罗兰的名字带进德语听众中。', dnb('Romain Rolland 1921','法兰克福 1921 年版；巡讲见 SZDBIO.51')),
    entry(1922, '马来狂人', 'Der Amokläufer', '小说',
      '收入十月出版的《Amok》。一艘驶往欧洲的轮船上，医生在夜里讲出殖民地诊室的秘密。海路将故事带回欧洲，也把讲述权留给了医生。', szd(44)),
    entry(1922, '一个陌生女人的来信', 'Brief einer Unbekannten', '小说',
      '收入《Amok》。一个作家收到没有署名的长信，重读自己早已遗忘的生活。维也纳的一道楼梯、一次搬家，经过另一双眼睛，成了一生的分界。', amok),
    entry(1922, '奇妙的一夜', 'Phantastische Nacht', '小说',
      '收入《Amok》。赛马场上一张被留下的彩票，让一位富裕的维也纳人走进自己平日从不接近的人群。故事由一份死后留下的记录展开。', amok),
    entry(1922, '永恒的兄弟之眼', 'Die Augen des ewigen Bruders', '小说',
      '一位战士认出被自己杀死的是亲兄弟，此后不断放弃手中的权力。茨威格借印度传说式的叙事，追问一个人能否在行动和袖手旁观之间免于伤害他人。', dnb('Die Augen des ewigen Bruders 1922','莱比锡岛屿社版本，馆方推定 1922')),
    entry(1925, '与魔搏斗', 'Der Kampf mit dem Dämon', '传记',
      '《世界的建筑师》第二卷并读荷尔德林、克莱斯特和尼采。三种写作人生在这里相遇，读者也可以反问：把疾病、孤独与创造连在一起，是谁给这些经历赋予了意义？', szd(47)),
    entry(1925, '看不见的珍藏', 'Die unsichtbare Sammlung', '小说',
      '1925 年发表，后来收入《小纪事》。德国通货膨胀期间，家人陆续卖掉盲眼藏家的版画。他仍能凭指尖与记忆，一张张展示已经空了的纸页。', dnb('Die unsichtbare Sammlung 1925','作品档案 1123234353')),
    entry(1926, '一个女人一生中的二十四小时', 'Vierundzwanzig Stunden aus dem Leben einer Frau', '小说',
      '《感情的混乱》一集于 1926 年 9 月面世，初版印着 1927。旅馆餐桌上，众人轻易判定一位出走的女人有罪。一位英国老妇人却在多年后第一次向人讲述，自己也曾怎样动摇。', szd(49)),
    entry(1926, '感情的混乱', 'Verwirrung der Gefühle', '小说',
      '同名小说集实际发行于 1926 年，书印 1927。学者在纪念文集里找不到改变他一生的老师，于是自己补写了这段被体面履历隐去的感情。', szd(49)),
    entry(1926, '心的沉沦', 'Untergang eines Herzens', '小说',
      '与《一个女人一生中的二十四小时》同集，书印 1927。一个父亲在旅馆走廊偶然看见女儿，骤然察觉自己辛劳换来的生活已无法让他亲近家人。', szd(49)),
    entry(1926, '狐狸沃尔蓬', 'Volpone', '诗剧',
      '这里标记舞台首演。十一月，维也纳城堡剧院上演这部改自英国剧作家本·琼森的喜剧。文艺复兴时期的威尼斯骗术，经过英语剧本，又在德语舞台上活了一次。', szd(50)),
    entry(1927, '人类群星闪耀时', 'Sternstunden der Menschheit', '历史',
      '十月出版的岛屿丛书第 165 册只有五篇，写滑铁卢、歌德、加利福尼亚淘金潮、陀思妥耶夫斯基与南极竞逐。今天中文本收十四篇，不能把后来增入的篇章都算作 1927 年初版。', szd(52,'；对读上海译文版十四篇目录')),
    entry(1928, '三位生活的诗人', 'Drei Dichter ihres Lebens', '传记',
      '《世界的建筑师》终卷写卡萨诺瓦、司汤达和托尔斯泰。三位传主都参与了自己形象的塑造。若传主已先讲过自己的故事，传记家还可以相信哪些细节？', szd(54)),
    entry(1929, '旧书贩门德尔', 'Buchmendel', '小说',
      '维也纳咖啡馆里，一个能记住无数书名的旧书商，忘了欧洲已经开战。他照常给国外书商寄明信片，往日的生意往来竟成了可疑的越境联络。', dnb('Buchmendel 1929','作品档案 1123598665')),
    entry(1929, '约瑟夫·富歇', 'Joseph Fouché. Bildnis eines politischen Menschen', '传记',
      '从法国大革命到帝制与复辟，政权接连更替，富歇却总能再度走近权力。把这本书和《三大师传》并读，会发现传记的主角也可以是一个善于隐身的人。', szd(56)),
    entry(1931, '精神疗法', 'Die Heilung durch den Geist', '传记',
      '梅斯梅尔、玛丽·贝克·艾迪与弗洛伊德并列在同一册。三种迥异的医治叙事经过一个文学家的笔进入普通读者的生活；这也提供了一条追索精神分析传播史的途径。', szd(58)),
    entry(1932, '玛丽·安托瓦内特', 'Marie Antoinette. Bildnis eines mittleren Charakters', '传记',
      '副题把王后称作一个性格平常的人。宫廷礼法、舆论与革命的节奏怎样落到一个具体的人身上，成为这本传记的叙事起点。', szd(61)),
    entry(1934, '鹿特丹的伊拉斯谟：胜利与悲剧', 'Triumph und Tragik des Erasmus von Rotterdam', '传记',
      '维也纳先在十月私印，十二月书店版已印上 1935。宗教分裂之际，依靠书信穿行欧洲的人文学者发现，拒绝加入任何阵营也会遭到双方责难。', szd(67)),
    entry(1935, '玛丽·斯图亚特', 'Maria Stuart', '传记',
      '茨威格在伦敦着手写作，传记在维也纳问世。玛丽与伊丽莎白之间隔着边界、使节与信件，传记家也只能隔着立场相反的证词逼近这位苏格兰女王。', szd(69,'；研究起点见 SZDBIO.64')),
    entry(1935, '沉默的女人', 'Die schweigsame Frau', '诗剧',
      '六月在德累斯顿首演。茨威格据本·琼森的喜剧写脚本，理查德·施特劳斯谱曲。纳粹当局因脚本作者的犹太出身干预演出，一张节目单上的署名也成了政治问题。', szd(70)),
    entry(1936, '异端的权利', 'Castellio gegen Calvin oder Ein Gewissen gegen die Gewalt', '历史',
      '卡斯特利奥为一个遭处决的异见者发声。茨威格在欧洲独裁政治日益扩张之际，重述十六世纪日内瓦有关良心与强制的争执。', szd(72)),
    entry(1937, '被埋葬的烛台', 'Der begrabene Leuchter', '小说',
      '一盏圣殿烛台在征服者手中辗转，犹太人的记忆也随之迁徙。德文本在维也纳出版以前，茨威格已于 1936 年 8 月在里约的犹太社群中朗读这部作品。', dnb('Der begrabene Leuchter 1937','维也纳版；里约朗读见 SZDBIO.73')),
    entry(1937, '麦哲伦', 'Magellan. Der Mann und seine Tat', '传记',
      '1937 年十一月面世，书印 1938。这是他在维也纳赖希纳出版社出版的最后一本书。领航者没能走完全程，环航的故事靠别的船员带回了欧洲。', szd(75)),
    entry(1938, '心灵的焦灼', 'Ungeduld des Herzens', '小说',
      '唯一在生前出版的长篇。故事回到一战前的奥匈军官圈，德文版却由斯德哥尔摩和阿姆斯特丹的流亡出版社联合发行。1938 年十一月出版，书印 1939。', szd(80)),
    entry(1941, '巴西：未来之国', 'Brasilien. Ein Land der Zukunft', '随笔',
      '他到里约搜集资料，德文版在斯德哥尔摩印行。读他对多种族共处的热望，也可追问：一位逃离欧洲的旅人，忽略了眼前社会的哪些不平等？', szd(98,'；调研见 SZDBIO.93')),
    entry(1942, '昨日的世界', 'Die Welt von Gestern. Erinnerungen eines Europäers', '回忆',
      '1941 年夏，他在纽约州奥西宁的租屋写作。书在身后于 1942 年十月从斯德哥尔摩抵达德语读者，叙事却停在英国对德宣战的那个星期日。', szd(103,'；写作地点见 SZDBIO.95')),
    entry(1942, '象棋的故事', 'Schachnovelle', '小说',
      '二月，三份校订打字稿从彼得罗波利斯寄往纽约和布宜诺斯艾利斯。十二月，德语初版在布宜诺斯艾利斯限量印行。书中的棋局也在横渡大西洋，一端是社交游戏，一端是被隔绝的囚室。', szd(104,'；寄稿见 SZDBIO.99')),
    entry(1944, '亚美利哥：一个历史性错误的故事', 'Amerigo. Die Geschichte eines historischen Irrtums', '历史',
      '斯德哥尔摩身后版。为什么一块大陆会以亚美利哥命名？沿着航海书信、印刷品和地图追下去，读者会发现，名字有时比航海家走得更远。', dnb('Amerigo 1944','斯德哥尔摩 Bermann-Fischer 版')),
    entry(1946, '巴尔扎克传', 'Balzac', '传记',
      '理查德·弗里登塔尔整理未完成的传稿，德文初版在斯德哥尔摩问世。对照 1920 年《三大师传》中的巴尔扎克，可以看到一篇文学肖像如何长成一部传记。', szd(105)),
    entry(1982, '幻梦迷离', 'Rausch der Verwandlung', '小说',
      '身后整理出版的未完长篇。邮局女职员在瑞士大饭店短暂变成上流社会的一员。离开饭店后，二十年代奥地利的贫困才显出难以忍受的分量。', dnb('Rausch der Verwandlung 1982','费舍尔出版社遗稿版')),
    entry(1990, '克拉丽莎', 'Clarissa', '小说',
      '遗稿整理本。一个奥地利军官的女儿爱上法国人，战争却把孩子的父亲分到了敌国。把这段未竟的私人生活与战时书信并读，可以看到国界如何进入家庭。', dnb('Clarissa 1990','《Gesammelte Werke in Einzelbänden》遗稿版'))
  ];

  window.ZWEIG_ENDING = {
    de: 'Aber jeder Schatten ist im letzten doch auch Kind des Lichts, und nur wer Helles und Dunkles, Krieg und Frieden, Aufstieg und Niedergang erfahren, nur der hat wahrhaft gelebt.',
    zh: '可是，每一道影子，归根到底也是光的孩子。唯有经历过明与暗、战争与和平、兴盛与衰落的人，才算真正活过。',
    source: '斯特凡·茨威格《昨日的世界》末章〈和平的濒死状态〉（Die Agonie des Friedens）末句 · 德文电子版第 449 页（共 461 页）。据德文自译，对读徐友敬译本。',
    note: '1939 年 9 月 3 日，巴斯。听过英国对德宣战的广播，茨威格走在回家的路上。正午的阳光把影子投在他身前。他从眼前的战争里，又看见了上一次战争的影子。'
  };
})();
