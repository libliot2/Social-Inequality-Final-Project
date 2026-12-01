# 字体

`essay-*.woff2` 是按全片（中英文两版）实际用字子集化后的字体，由 `tools/subset-fonts.py` 生成，随工程分发。改了上屏文字后要重新生成。

重新生成需要把完整源字体放进 `assets/fonts/src/`（不进 git）：

| 文件名 | 字体 | 来源 |
| --- | --- | --- |
| `NotoSerifSC.ttf` | Noto Serif SC（思源宋体），可变字重 | <https://github.com/google/fonts/tree/main/ofl/notoserifsc>（`NotoSerifSC[wght].ttf`） |
| `NotoSansSC.ttf` | Noto Sans SC（思源黑体），可变字重 | <https://github.com/google/fonts/tree/main/ofl/notosanssc>（`NotoSansSC[wght].ttf`） |
| `LXGWWenKai-Regular.ttf` | 霞鹜文楷 | <https://github.com/lxgw/LxgwWenKai/releases> |
| `Inter.ttf` | Inter，可变字重 | <https://github.com/google/fonts/tree/main/ofl/inter>（`Inter[opsz,wght].ttf`） |
| `IBMPlexMono-Regular.ttf` · `IBMPlexMono-Medium.ttf` | IBM Plex Mono | <https://github.com/google/fonts/tree/main/ofl/ibmplexmono> |
| `SourceSerif4.ttf` | Source Serif 4，可变字重（英文版标题与正文衬线体） | <https://github.com/google/fonts/tree/main/ofl/sourceserif4>（`SourceSerif4[opsz,wght].ttf`） |

以上字体均为 SIL Open Font License 1.1，许可文本见 [licenses/](licenses/)。
