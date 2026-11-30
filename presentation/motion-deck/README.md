# 展示动画演示（MotionHarness MVP）

整套展示是**一个 MotionHarness 工程**：18 页、68 个动画步骤排在同一条时间轴上，每个画面只由时间决定。同一份场景代码同时产出三种东西：

| 产物 | 用途 | 怎么得到 |
| --- | --- | --- |
| 实时放映（`player/`） | 上台演讲：翻页笔逐步播放，按 P 打开演讲者视图（讲稿、计时、Q&A） | 本地服务器打开 `player/` |
| 整片视频 `exports/deck-full-*.mp4` | 备用（电脑跑不动实时动画时）、发群里预览 | `mh render exports/deck-full-v2.mp4` |
| PDF `exports/deck-slides-*.pdf` / `deck-steps-*.pdf` | 课前上传（每页最终画面）/ 逐步讲义（每个步骤一页） | `node tools/export-pdf.mjs … [--final]` |

## 打开与放映

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory presentation/motion-deck
```

浏览器打开 <http://127.0.0.1:8765/player/>（推荐 Chrome / Edge）。

| 按键 | 作用 |
| --- | --- |
| → / 空格 / PageDown / 翻页笔 / 点击画面 | 播放到下一步 |
| ← / PageUp | 回到上一步（直接跳到该步画面，不倒放） |
| **P** | 演讲者视图（新窗口）：当前 / 下一步预览、分步讲稿、本页与个人段落计时、交棒提示、红线提醒 |
| Q（演讲者视图） | Q&A 预案 7 题，含主答人与跳转 |
| F / B / 数字+回车 / ? | 全屏 / 黑屏 / 跳页 / 帮助 |

双屏时：观众窗口按 F 全屏放投影，演讲者窗口留在自己屏幕，两边同步。直接打开 `player/?presenter` 是独立排练模式。

## 在 Studio 里看和改

```bash
cd presentation/motion-deck && mh open
```

Studio 里可以拖时间轴逐帧检查；在某一帧打标注写修改意见，交给 Claude 处理（`mh marker list`）。

## 结构

```
src/scene.js              MotionHarness 入口（整套展示 = 一个场景）
src/deck/deck.js          时间轴：每页的步骤时长 + 每步后停 0.8 秒；页眉、页脚、讲者标识、进度条
src/deck/core.js          缓动、DOM/SVG 构建、颜色
src/deck/styles.js        视觉系统（纸色底 + 墨色；琥珀 = 优势家庭/资源，青蓝 = 工农家庭/资源少，灰 = 不显著/unknown）
src/deck/data.js          所有上屏数字，逐项标 Evidence ID；REFS 为参考文献
src/deck/qa.js            Q&A 7 题
src/deck/slides/m1–m5.js  按讲者分文件：每页的 steps（各步时长）、notes（分步讲稿）、redline（别这样说）、source（页脚来源）
player/                   实时放映与演讲者视图
tools/timeline.mjs        改了步骤时长后运行：同步 mh.json 的总时长并打印各步停点
tools/check-data.mjs      逐项核对 data.js 的数字是否仍出现在 evidence/evidence-master.md
tools/export-pdf.mjs      按停点截图导出 PDF
```

改一页的流程：编辑对应 `slides/mX.js` → `node tools/timeline.mjs` → `node tools/check-data.mjs` → `mh preview --times '[…]' --contact-sheet --output-dir .tmp/previews/新目录` 看画面。

## 待人工确认

- 五人姓名与个人贡献（第 3 页及每页右上角“姓名待签核”）、组号（封面）。
- 第 2 页开篇案例：沿用 C028，还是换成 M1 补采的精英校个案 C033。
- 最终展示语言：当前为中文，页面与讲稿均需在定稿后决定是否出英文版。
- 字体：用的是系统字体（宋体 / 苹方，Windows 回退到 SimSun / 微软雅黑）。教室电脑若是 Windows，观感会变，需提前实测或改为内嵌开源字体（思源宋体 / 思源黑体，OFL）。
- 实时放映需要本地服务器（浏览器不允许从 file:// 加载 ES 模块）；上台前也可直接用 MP4 或 PDF。
