# 战火中的欧洲｜茨威格的世界

一个以《昨日的世界》为阅读入口，把茨威格的四段欧洲居住经历与大学求学、远途旅行、会友讲学和流亡返欧并置的数字人文课程原型。

## 0.7 版 · 来信与回声

[在线查阅通信档案](https://lyqq150328.github.io/Stefan-Zweig/zweig-atlas/frontend/#letters) · [工程说明书 PDF](docs/工程说明.pdf) · [可编辑说明](docs/工程说明.md) · [研究数据](research/letters.json) · [待核与排除](research/review.json)

在本目录执行 `python dev.py`。启动器读取唯一编目源 research/letters.json，重建 SQLite 和静态快照，然后分别在 8765、8766 端口运行前端与只读 API。可直接使用 Python 3.11+（带 SQLite JSON 函数），无第三方依赖。只想预览静态版本时用 `python serve.py`。

本版有 43 条通信材料，涉及 1910 至 1937 年。40 条由研究文献定位，另有 3 条据萨尔茨堡单件目录，不能视作完整往来或 43 件原信手稿。应用的 CSS、JS、素材与静态数据现均放在 frontend/ 下。公开站点读导出快照，不运行 Python。

## 打开作品

建议先在 PowerShell 进入本目录并运行 `python serve.py`，然后打开 `http://127.0.0.1:8765/`。该预览脚本会以浏览器需要的 MIME 类型提供 JavaScript 模块。照片、音频、地图、Three.js 0.169.0 和 OrbitControls 均随站点提供，使用随站点提供的 Inter 和系统中文字体。通过本地服务器可断网演示，外部档案链接需要联网。WebGL 2 不可用时请使用四城照片。

## 研究边界

- 城市列表记录的是人生阶段与居住路线的**初步编辑性编排**，不是完整旅行史。
- 城市位置在地图上作示意表达，不是精确路线或街道级导航。
- 四城采用年代不同的实景图，另有两幅作家史料照片。地点照片不能证明作家在该建筑居住过。
- 城市叙述是对生平资料与《昨日的世界》的概括；本版未引用长段原文。事件日期、迁居月份和住所详情仍须逐项对照可靠传记与档案。
- 旅行与时代区共含 27 条精选节点：年表中的求学、旅行、相遇、广播、战事与迁居事件。动态线条分别代表年表记载的旅程、人物相遇、冲突背景或短波广播；没有信件证据的线路不会标作真实通信线路。
- 1928 年苏联行程见 SZDBIO.53。莫斯科初见高尔基见德文 PDF 第 348 页及徐友敬译本〈又回到世界上〉，具体会面日期未见于所核段落。索伦托为后来的重逢。
- 四城六景由 Three.js 加载照片和估计深度图。小幅移动视点可观察前景与背景的相对位置，景深不具有测绘精度。
- 第一次世界大战、加利西亚战区、奥地利被吞并、焚书和第二次世界大战等节点依据 SZD 年表。相关地图线条显示背景关系，不描绘未见于材料的军队行动或战役路线。
- SZD / Zenodo 页面只作为继续查证入口。此原型没有下载、复制或重新发布其书信影像；开展更深入的数据处理前，需检查具体记录的版权、馆藏条款和再利用许可。
- 页面没有把书信总量、人物中心性或中外传播因果作为研究结论。

## 文件

- `index.html`：完整叙事页面及来源入口。
- `styles.css`：排版、响应式布局与地图视觉风格。
- `app.js`：城市点选、路线标记、照片切换、时间层播放和声景控制。
- `scene3d.js`：Three.js 摄影浮雕、视点控制与缓慢环视。
- `serve.py`：本地预览服务器（为 `.js` 模块设定浏览器可识别的 MIME 类型）。
- `data/places.json`：城市节点的结构化研究草表，含坐标精度、日期状态与核验备注。
- `data/travel-events.json`：从 SZD 生平年表摘录并转述的旅行、通信关系、战事与流亡事件，保留 TEI 事件编号与逐条链接。
- `data/map-locations.json`：地图点位及城市/区域精度说明。
- `data/source-register.csv`：来源登记表。
- `assets/world-land.svg`、`assets/europe-land.svg`：基于 Natural Earth 1:110m 陆地数据生成的简化世界与欧洲底图；标注与路线另在页面 SVG 中。

## 参考与数据线索

- [Stefan Zweig Digital — Lebenskalender](https://chpollin.github.io/SZD/lebenskalender/)
- [SZDBIO — TEI/XML biography](https://chpollin.github.io/SZD/lebenskalender/SZDBIO.xml) — 本版行程的主要事件来源。XML 署名 Oliver Matuschek，馆藏机构为 Literaturarchiv Salzburg，项目页标注 CC BY 4.0。可逐项用 `SZDBIO` 事件编号打开原始条目。
- [Stefan Zweig Digital — Project](https://chpollin.github.io/SZD/project/)
- [SZD source repository](https://github.com/chpollin/SZD)
- [SZD Zenodo record](https://zenodo.org/records/17421555)
- [Fredonia student digital humanities projects](https://www.fredonia.edu/news/articles/english-students-create-stefan-zweig-digital-humanities-projects)
- [Stefan Zweig Centre Salzburg](https://stefan-zweig-zentrum.at/)
- [Natural Earth — world land GeoJSON](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson) — 用于生成简化世界底图；Natural Earth 数据为公有领域。
- Zweig, Stefan. *Die Welt von Gestern: Erinnerungen eines Europäers*. Stockholm: Bermann-Fischer, 1942. 本项目将回忆录视为带有事后叙述视角的第一人称材料，不把记忆叙述直接等同于完整档案记录。

## 下一轮最有价值的工作

1. 从 SZD 生平年表逐条摘录四座城市的时间节点，登记原文、网页标题、访问日期和对应人物/地点标识。
2. 对每一段迁居日期与住所细节查找第二个独立可靠来源，并在页面上补入可追踪引注。
3. 从馆藏/机构取得可公开引用的街景或住所影像，逐图核对许可并保留本页原创插画作为备用视觉。
4. 从 SZD 通信集合逐条确认书信发件人、收件人、日期和许可，再将“相遇关系”扩展成有档案依据的通信网络。
5. 若要加入“中国接受路径”，另建译本、译者、出版社与出版年份的来源表；不把它与欧洲通信网络预设为因果关系。

## 许可

本项目页面、结构化编辑草表和原创城市 SVG 插画按 CC BY 4.0 发布。旅行事件为对 Oliver Matuschek / Literaturarchiv Salzburg 的 SZDBIO 生平年表的归纳与转述，依 CC BY 4.0 保留署名与来源；世界底图取自 Natural Earth 公有领域数据。外部机构页面和档案材料分别遵从其来源许可。复用者需保留来源署名并自行核对外部材料的授权范围。

## 0.6 版 · 课堂演示

从序幕进入罗兰的战时来信。六个阅读节点取材于回忆录，涵盖文章、通信、倡议和会面。网络选取 23 人，不以连线数量估算亲密程度。欧洲编年串联八个历史阶段。作品年表按版本或演出年份排列 46 项，支持跨年份检索。终章将 1942 年声明与自传叙述的 1939 年巴斯场景分开，末句中文为据德文自译。

三段钢琴配乐均为当代编配，参见[声音、图像与字体署名](frontend/assets/exhibit/CREDITS.md)。

## 0.5 版 · 历史演示记录

首页展示 20 篇图文，首批 15 篇。输入人物、城市或篇名检索。顶部导航可单独进入居所、三维、地图、选读、终章和史料。按 Esc 返回总览，终章支持左右方向键。页面朗读、事件声景与翻页声各自控制，默认静音。

- `gallery.js` 管理读本、图文来源、筛选、翻页与页面切换。
- 中德文自传对读使用读者提供的 461 页德文 PDF 及徐友敬译本。PDF 页码仅适用于这一文件。另参读《三大师传》〈狄更斯〉、上海译文版《人类群星闪耀时》及《茨威格作品·全5册》。项目包不包含这些电子书。
- 萨尔茨堡模型把第 297–298 页的文字线索与当代风景照片并置，108 级台阶只为表现“百余级”。楼房比例、林木、视线均为设计选择。背景图来自 Uoaei1 的萨尔茨堡全景，CC BY-SA 4.0，经过缩放和取景。
- 终章收录彼得罗波利斯故居照片和署期 1942 年 2 月 22 日的 Declaração 手稿影像。手稿旁的文字为节选释读。翻页音由 Web Audio 实时合成。



1. 从总览进入「居所」，依次切换维也纳与巴斯。对照城市照片与下方可拖动的解释性模型。
2. 进入「旅行地图」，在 1908 年印度之旅开启声景，再选「会友与讲学」中的 1928 年苏联之行。留意年表提供的地点精度。
3. 选择「通信与战事」，播放时间层，比较 1914 年背景线与 1939 年短波广播。音效分别为低音、短促高音等项目创作的提示音，不是历史录音。
4. 在「作品选读」听两段德语，进入「终章」翻阅手稿，然后从「史料」展开影像署名。若要部署静态网站，请保留目录结构，以 index.html 为主页。

## 媒体、版本与许可

- [20 幅影像的逐项署名及许可](frontend/data/image-credits.json)也可从页面「史料」展开查阅。网页使用经缩放、裁切和转码的 WebP 图片。要求相同方式共享的衍生图像分别沿用原许可。
- Stefan Zweig, “Brief einer Unbekannten”, in *Amok. Novellen einer Leidenschaft*, Leipzig: Insel-Verlag, 1922，正文第 209 页起，信首题辞核对自 [Project Gutenberg 57850](https://www.gutenberg.org/ebooks/57850)。回忆录引文定位为 1942 年版第一章首段句末，未逐页对勘初版影印本。译文为项目试译。
- assets/reading-0.wav 与 reading-1.wav 为 [Piper de_DE-thorsten-medium](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/thorsten/medium) 合成的德语选读，模型卡标注语音数据集 CC0。页面默认静音；朗读与事件提示音独立控制。
- Three.js r169 与 OrbitControls 的 MIT 许可见 [assets/LICENSE](frontend/assets/LICENSE)，后者已改用本地相对路径。
- Inter 字体采用 [SIL OFL](frontend/assets/inter-OFL.txt)。版式依据 [StyleKit Masonry Flow](https://www.stylekit.top/api/design/masonry-flow/design.md?locale=zh)。检查结果见 [验收记录](验收记录.md)。
