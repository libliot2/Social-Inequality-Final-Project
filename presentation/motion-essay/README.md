# 《门后的台阶》/ Steps Behind the Gate：小组展示动态短片

第六组 · UCUG3801 · 进了精英大学，出国深造的起跑线就拉平了吗？

成员：Zebin Chen（成员 1）· Zhiwei Ma（成员 2）· Qiuyu Zhao（成员 3）· Yueyang Rao（成员 4）· Xiaoyu Fang（成员 5）

整场展示是一部为现场口播服务的连续动态短片（Interactive Motion Essay），不是翻页幻灯片：

- 17 个场景、75 拍，排在一条时间轴上。讲者每按一次翻页笔，播放一拍（1.6–3.6 秒），然后停住讲解。
- **中英文两版**共用同一套画面与动画：每句上屏文字和讲稿都写成 `L('中文', 'English')`；放映时网址加 `?lang=en` 即为英文版，放映中按 **Shift + L**（或演讲者视图顶栏语言按钮）随时切换。
- 同一份 MotionHarness 场景代码产出现场放映、整片视频和 PDF。
- 设计依据与逐镜头表见 [DESIGN.md](DESIGN.md)。第〇节记录两轮修订：
  - 第二轮：地位获得模型、BCSPS 方法与系数图、每章“社会学读法”卡；
  - 第三轮：实名、李华叙事线、英文版、时长重排。

| 产物 | 用途 | 怎么得到 |
| --- | --- | --- |
| 现场放映 `player/` | 上台：翻页笔逐拍播放；按 P 打开演讲者视图 | `python3 tools/serve.py` → <http://127.0.0.1:8766/player/>（英文版加 `?lang=en`） |
| 整片视频 `exports/essay-film-{zh,en}-*.mp4` | 备用（电脑跑不动时）、发群预览；每拍停 1 秒，约 4 分 29 秒 | 中文：`mh render exports/essay-film-zh.mp4 --json '{"quality":"balanced"}'`；英文先 `node tools/lang.mjs en`，渲染完再 `node tools/lang.mjs zh` |
| 上传版 PDF `exports/essay-scenes-{zh,en}-*.pdf` | 课前上传的 “slides”：每个场景停帧 + 关键图表拍，每页自带论断与来源（40 页） | `node tools/export-pdf.mjs exports/essay-scenes-zh.pdf --final`；英文加 `--en` |
| 逐拍 PDF `exports/essay-beats-*.pdf` | 讲义 / 排练对照：每拍一页 | `node tools/export-pdf.mjs exports/essay-beats.pdf`（英文加 `--en`） |

`exports/` 不进 git，需要时用上面的命令重新生成（导出不会覆盖同名文件，换个文件名即可）。

## 上台放映

在仓库根目录运行（需要 Python 3，不需要安装任何依赖）：

```bash
python3 presentation/motion-essay/tools/serve.py
```

用 Chrome 或 Edge 打开 <http://127.0.0.1:8766/player/>（中文）或 <http://127.0.0.1:8766/player/?lang=en>（英文）。不能直接双击 html 打开，因为浏览器不允许从本地文件加载模块。

| 按键 | 作用 |
| --- | --- |
| → / 空格 / PageDown / 翻页笔 / 点击画面 | 播放下一拍 |
| ← / PageUp | 回到上一拍（直接跳到停帧，不倒放） |
| **P** | 演讲者视图（新窗口，自动沿用当前语言） |
| **Shift + L** | 切换中文 / English：两个窗口一起重新载入，停在同一拍，演讲者计时不丢（避免误触单键退出全屏；演讲者视图顶栏也提供按钮） |
| 数字 + 回车 | 跳到第 n 个场景（画面右下角的编号） |
| Home / End | 开头 / 结论帧（Q&A 时停在这里） |
| F / B / ? | 全屏 / 黑屏 / 帮助 |

演讲者视图包括：

- 当前画面和下一拍预览；
- 本场景全部讲稿，当前一拍高亮；
- “别这样说”红线提醒；
- 本场景、本人段落和全场的计时；
- 交棒提示；
- Q&A 七题预案（按 Q 打开，可跳到相关场景）。

双屏时，观众窗口按 F 全屏放到投影，演讲者窗口留在自己屏幕，两边同步。单独打开 `player/?presenter`（英文 `?presenter&lang=en`）是排练模式。

如果教室电脑偏慢，在网址后加 `lite` 参数（`?lite` 或 `?lang=en&lite`）关闭模糊效果。再不行就播放 MP4 或用 PDF。

## 上台前必须做

1. **核对分工卡。** 五人姓名已填入 [src/essay/team.js](src/essay/team.js)。请每人核对自己那张卡上的模块、案例与核查范围。改了任何上屏文字，都要重做字体子集，否则新字会退回系统字体：

   ```bash
   python3 -m pip install fonttools brotli
   ```

   ```bash
   python3 presentation/motion-essay/tools/subset-fonts.py
   ```

   源字体不进 git（100 MB 以上），下载地址见 [assets/fonts/README.md](assets/fonts/README.md)。
2. **核对数字。** 运行 `node presentation/motion-essay/tools/check-data.mjs`，应显示 `77 values found, 0 missing`。
3. **彩排两次并计时。** 口播预算 16:00，成员 1–5 依次为 262 / 160 / 140 / 165 / 233 秒。讲稿按英文约 137 词/分钟（各场景 122–150 词/分钟，含 5 处简短课堂互动提问）、中文约 5.2 字/秒设计。计时超过 16 分钟变黄，超过 17 分钟变红。

## 改内容

每个场景是 `src/essay/scenes/` 里的一个对象：

- `beats`：每拍一项。
  - `dur`：动画秒数；
  - `note`：讲稿；
  - `src`：左下角来源；
  - `strap`：交棒名条；
  - `pdf: true`：也放进上传版 PDF。
- `redline`：“别这样说”提醒。
- `mount`：画面代码。

所有上屏文字与讲稿都写成 `L('中文', 'English')`，两版要一起改。英文排版需要不同字号时，写成 `EN ? 英文字号 : 中文字号`。

改完后按顺序运行：

1. `node tools/timeline.mjs`：同步总时长。
2. `node tools/check-data.mjs`：核对数字。
3. `mh preview --times '[…]' --contact-sheet --output-dir .tmp/previews/新目录`：看画面（英文先 `node tools/lang.mjs en`，看完切回 `zh`）。
4. 起本地服务后打开 `tools/stage-audit.html`（英文加 `?lang=en`）：逐拍检查字号分布、文字遮挡与出画。观众需要读的字不小于 20px，遮挡与出画应为 0。

也可以 `mh open` 在 Studio 里拖时间轴逐帧检查。

```
src/scene.js · scene-en.js MotionHarness 入口（中文 / 英文；整部短片 = 一个场景）
src/scene-print.js · scene-en-print.js  导出 PDF 用的入口（来源行保留全文，export-pdf.mjs 自动切换）
src/essay/lang.js         语言开关与 L('中文', 'English')
src/essay/timeline.js     场景 → 拍 → 时间轴；P('拍id') 给出该拍的动画进度
src/essay/engine.js       图层：纸面 · 场景后层 · 证据地图 · 粒子 · 场景前层 · HUD · 暗场/光圈 · 颗粒
src/essay/map.js          证据地图（一条路、五道门）：全屏 / 底部进度路 / 全景 / 模型框；证据针、案例针、李华的小纸条
src/essay/dots.js         “一个点 = 一个学生”的粒子系统：按拍变换队形，走弧线、错峰、方格 ↔ 圆点
src/essay/fx.js           上浮去模糊、柔和揭开、焦点拉远、手写擦除、打字机、计数、荧光笔、印章、箭头
src/essay/hud.js          顶部章节导航、讲者、来源（放映简写 / PDF 全文）、场景编号、进度条、交棒名条
src/essay/data.js         所有上屏数字（逐项标 Evidence ID）与参考文献
src/essay/team.js         组号、五人信息、章节名
src/essay/qa.js           Q&A 七题
src/essay/scenes/         open · intro · ch1–ch5 · finale（kit.js：社会学读法卡、系数小图）
player/                   现场放映与演讲者视图
tools/                    serve.py · timeline.mjs · check-data.mjs · export-pdf.mjs · lang.mjs · subset-fonts.py · bundle-single.mjs · stage-audit.html
assets/fonts/             子集化后的 WOFF2 字体与 OFL 许可
```

## 待小组确认

- **个人贡献。** 分工卡上的案例与核查范围按 [research-plan.md](../../research-plan.md#五人分工) 和决策包填写，请每人核对自己那一张卡。
- **中心论点与三层结论。** 片中采用 [决策包](../../analysis/group-research-synthesis.md) 的主推方案；小组签核时如有改动，需要同步改 `end` 场景与讲稿（中英两版）。
- **开篇案例。** 片中采用 C028（S 同学，贯穿全片）。若成员 1 补采精英校个案 C033，需要替换开场与终章的 S 路径。
- **李华。** 李华是高考英语作文题里的虚构人物，用来串起叙事：
  - 开场是一道作文题；
  - 每章开头有他的“小纸条”，用学生的话说出本章问题；
  - 结论帧有一句“李华是虚构的，他面前的门是真实的”。
  他不设案例号，画面上标“虚构人物 / 不作证据”。语气和用量如需调整，改 `open.js`（oL 拍）、`map.js`（`BANDS` 的 `lh`）、`finale.js`（结论带）。
- **系数小图。** f2、f3、g5 的家庭 SES 系数图按 Hu, Kao &amp; Wu (2020) Fig. 4 / Fig. 5 读图重绘，只画位置、不写数值。精确值在期刊在线附表 A4 / A5，未取得；如能取得附表，请核对 `src/essay/data.js` 中 E77 / E78 的读图近似值。
- **英文版术语。** 中国特有说法采用以下译法，请英文好的组员过目一遍：
  - 推免 → “home-school / recommended master’s place”；
  - 985/211 保留原名；
  - 干部 · 管理 · 专业家庭 → “cadre · managerial · professional”。
- **画面里的示意部分。** 开场与终章的台阶、漏斗前消散的淡青色点，都明确标注为示意、不是数据。如小组认为不妥，可以删去。
- **单文件放映版。** 仓库提供两份已打包的单文件 HTML，双击即可打开（`Shift+L` 或演讲者视图按钮仍可互切语言）：
  - 英文默认版（正式展示用）：`presentation/Steps-Behind-the-Gate-EN.html`
  - 中文默认版：`presentation/大学留学.html`

## 单文件放映版

不能起本地服务器的电脑上，可以用单文件版直接双击打开：

```bash
# 英文默认版（推荐正式展示）
node presentation/motion-essay/tools/bundle-single.mjs presentation/Steps-Behind-the-Gate-EN.html --en

# 中文默认版
node presentation/motion-essay/tools/bundle-single.mjs presentation/大学留学.html
```

## 字体与许可

- 中文：思源宋体 / 思源黑体（Noto Serif SC / Noto Sans SC）、霞鹜文楷（LXGW WenKai）；
- 英文版标题与正文衬线体：Source Serif 4；
- 数字与英文无衬线：Inter；
- 等宽：IBM Plex Mono。

以上均为 SIL Open Font License 1.1，许可文本在 [assets/fonts/licenses/](assets/fonts/licenses/)。
