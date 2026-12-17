# 昨日世界的地图｜茨威格欧洲流亡图志

一个以《昨日的世界》为阅读入口，把茨威格的四段欧洲居住经历与大学求学、远途旅行、会友讲学和流亡返欧并置的数字人文课程原型。

## 打开作品

直接在浏览器打开 `index.html` 即可。字体从 Google Fonts 加载；离线时页面会回退到本机衬线与无衬线字体。地图、城市插画和交互不依赖外部地图 API。

## 研究边界

- 城市列表记录的是人生阶段与居住路线的**初步编辑性编排**，不是完整旅行史。
- 城市位置在地图上作示意表达，不是精确路线或街道级导航。
- 四幅建筑图景为本项目原创矢量氛围插画，不是历史照片、档案图像或住所复原图。
- 城市叙述是对生平资料与《昨日的世界》的概括；本版未引用长段原文。事件日期、迁居月份和住所详情仍须逐项对照可靠传记与档案。
- SZD / Zenodo 页面只作为继续查证入口。此原型没有下载、复制或重新发布其书信影像；开展更深入的数据处理前，需检查具体记录的版权、馆藏条款和再利用许可。
- 页面没有把书信总量、人物中心性或中外传播因果作为研究结论。

## 文件

- `index.html`：完整叙事页面及来源入口。
- `styles.css`：排版、响应式布局与地图视觉风格。
- `app.js`：城市点选、路线标记与插画切换。
- `data/places.json`：城市节点的结构化研究草表，含坐标精度、日期状态与核验备注。
- `data/travel-events.json`：从 SZD 生平年表摘录并转述的精选旅行事件，保留 TEI 事件编号与逐条链接。
- `data/source-register.csv`：来源登记表。
- `assets/world-land.svg`：基于 Natural Earth 1:110m 陆地数据生成的简化世界底图；标注与路线另在页面 SVG 中。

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
4. 若要加入“中国接受路径”，另建译本、译者、出版社与出版年份的来源表；不把它与欧洲通信网络预设为因果关系。

## 许可

本项目页面、结构化编辑草表和原创城市 SVG 插画按 CC BY 4.0 发布。旅行事件为对 Oliver Matuschek / Literaturarchiv Salzburg 的 SZDBIO 生平年表的归纳与转述，依 CC BY 4.0 保留署名与来源；世界底图取自 Natural Earth 公有领域数据。外部机构页面和档案材料分别遵从其来源许可。复用者需保留来源署名并自行核对外部材料的授权范围。
