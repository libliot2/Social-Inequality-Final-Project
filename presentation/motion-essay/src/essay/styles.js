// Visual system. Paper-and-ink documentary look; colours keep one meaning for
// the whole film: amber = advantaged families / family resources, teal = worker
// & farmer families / fewer resources, grey = not significant / unknown, red =
// barriers, gaps and the honest-narrator annotations.

const font = (f) => new URL(`../../assets/fonts/${f}`, import.meta.url).href;

const noise = (freq, oct, alpha, size = 260) => `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.22  0 0 0 0 0.17  0 0 0 0 0.10  0 0 0 ${alpha} 0"/></filter><rect width="${size}" height="${size}" filter="url(#n)"/></svg>`,
)}")`;

export const FONT_FACES = `
@font-face{font-family:"Essay Serif";src:url(${font('essay-serif.woff2')}) format("woff2");font-weight:200 900;font-display:block}
@font-face{font-family:"Essay Sans";src:url(${font('essay-sans.woff2')}) format("woff2");font-weight:100 900;font-display:block}
@font-face{font-family:"Essay Hand";src:url(${font('essay-hand.woff2')}) format("woff2");font-weight:400;font-display:block}
@font-face{font-family:"Essay Latin Serif";src:url(${font('essay-latin-serif.woff2')}) format("woff2");font-weight:200 900;font-display:block}
@font-face{font-family:"Essay Num";src:url(${font('essay-num.woff2')}) format("woff2");font-weight:100 900;font-display:block}
@font-face{font-family:"Essay Mono";src:url(${font('essay-mono.woff2')}) format("woff2");font-weight:400;font-display:block}
@font-face{font-family:"Essay Mono";src:url(${font('essay-mono-500.woff2')}) format("woff2");font-weight:500 700;font-display:block}
`;

export const FONT_LIST = ['700 20px "Essay Serif"', '900 20px "Essay Serif"', '400 20px "Essay Sans"', '700 20px "Essay Sans"',
  '400 20px "Essay Hand"', '700 20px "Essay Num"', '700 20px "Essay Latin Serif"', '400 20px "Essay Mono"', '500 20px "Essay Mono"'];

export const CSS = FONT_FACES + `
.essay{--paper:#F3EEE4;--paper2:#E9E2D4;--card:#FBF8F2;--ink:#17202B;--ink2:#394350;--ink3:#6A7380;--ink4:#9AA0A8;--rule:#D9D0C1;
  --amber:#C27A12;--amber-d:#9A5F0C;--amber-s:#F2DDB6;--teal:#2A7585;--teal-d:#1D5966;--teal-s:#D3E6E8;
  --grey:#A9AEB4;--red:#B4412E;--red-s:#F3D9D2;--hi:#F7E27A;--night:#11161D;
  --serif:"Essay Serif","Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif;
  --sans:"Essay Sans","Noto Sans SC","Source Han Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  --hand:"Essay Hand","LXGW WenKai","Kaiti SC","STKaiti","KaiTi",cursive;
  --num:"Essay Num","Inter","Helvetica Neue",Arial,var(--sans);
  --mono:"Essay Mono","IBM Plex Mono",Menlo,Consolas,var(--sans);
  position:relative;width:1920px;height:1080px;overflow:hidden;background:var(--paper);color:var(--ink);
  font-family:var(--sans);-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision;font-kerning:normal}
.essay *{box-sizing:border-box}
.essay .layer{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0;pointer-events:none}
.essay .paperbg{background:
  radial-gradient(ellipse 70% 60% at 50% 45%,rgba(255,252,244,.55),rgba(255,252,244,0) 70%),
  radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 55%,rgba(70,50,20,.10) 100%),var(--paper)}
.essay .fibers{background-image:${noise(0.012, 3, 0.16, 600)};opacity:.55;mix-blend-mode:multiply}
.essay .grain{background-image:${noise(0.85, 2, 0.5)};opacity:.11;mix-blend-mode:multiply}
.essay .nightgrain{background-image:${noise(0.9, 2, 0.9)};opacity:.06;mix-blend-mode:screen}
.essay .abs{position:absolute}
.essay svg{overflow:visible}
.essay svg text{font-family:var(--sans)}

/* type */
.essay mark{background-color:transparent;color:inherit}
.essay .st{font:700 54px/1.32 var(--serif);letter-spacing:.005em;color:var(--ink)}
.essay .st.xl{font-size:68px}.essay .st.l{font-size:60px}.essay .st.m{font-size:46px}.essay .st.s{font-size:38px}
.essay .st em,.essay .st mark,.essay .st .tq,.essay .hl{font-style:normal;color:inherit;background-repeat:no-repeat;background-position:0 86%;
  background-size:var(--hl,0%) 36%;-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .06em}
.essay .st em{background-image:linear-gradient(var(--amber-s),var(--amber-s));color:var(--amber-d)}
.essay .st mark{background-image:linear-gradient(var(--hi),var(--hi))}
.essay .st .tq{background-image:linear-gradient(var(--teal-s),var(--teal-s));color:var(--teal-d)}
.essay .kick{font:500 17px/1 var(--mono);letter-spacing:.18em;color:var(--ink3);text-transform:uppercase}
.essay .kick b{color:var(--amber-d);font-weight:500}
.essay .lbl{font:500 24px/1.35 var(--sans);color:var(--ink2)}
.essay .lbl.s{font-size:20px}.essay .lbl.l{font-size:28px}
.essay .small{font:400 19px/1.5 var(--sans);color:var(--ink3)}
.essay .num{font-family:var(--num);font-weight:750;font-variant-numeric:tabular-nums lining-nums;letter-spacing:-.02em;line-height:1}
.essay .serif{font-family:var(--serif)}
.essay .mono{font-family:var(--mono);letter-spacing:.02em}
.essay .hand{font:400 33px/1.25 var(--hand);color:var(--red);white-space:nowrap}
.essay .hand.s{font-size:27px}.essay .hand.ink{color:var(--ink2)}
.essay .amber{color:var(--amber-d)}.essay .teal{color:var(--teal-d)}.essay .red{color:var(--red)}.essay .muted{color:var(--ink3)}

/* English: Latin text runs wider than Chinese, so the type scale steps down */
.essay.en{--serif:"Essay Latin Serif","Essay Serif","Noto Serif SC","Songti SC",serif;
  --sans:"Essay Num","Essay Sans","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;
  --hand:"Essay Latin Serif","Essay Serif",Georgia,serif}
.essay.en .st{font-size:48px;line-height:1.2;letter-spacing:-.003em}
.essay.en .st.xl{font-size:58px}.essay.en .st.l{font-size:52px}.essay.en .st.m{font-size:42px}.essay.en .st.s{font-size:33px}
.essay.en .kick{letter-spacing:.11em}
.essay.en .lbl{font-size:22px}.essay.en .lbl.s{font-size:18.5px}.essay.en .lbl.l{font-size:26px}
.essay.en .small{font-size:17.5px;line-height:1.45}
.essay.en .hand{font-size:27px;font-style:italic;letter-spacing:-.005em}.essay.en .hand.s{font-size:22px}
.essay.en .bubble{font-size:48px}

/* objects */
.essay .card{background:var(--card);border:1px solid rgba(60,45,20,.14);border-radius:14px;
  box-shadow:0 1px 0 rgba(255,255,255,.8) inset,0 22px 44px -30px rgba(50,35,10,.45),0 2px 6px -2px rgba(50,35,10,.12)}
.essay .file{background:#EBDFC4;border-radius:6px 6px 10px 10px;box-shadow:0 24px 50px -32px rgba(50,35,10,.55),0 2px 5px rgba(50,35,10,.12);
  background-image:linear-gradient(180deg,rgba(255,255,255,.25),rgba(255,255,255,0) 40%),${noise(0.5, 2, 0.25, 200)}}
.essay .file:before{content:"";position:absolute;left:28px;top:-26px;width:190px;height:30px;background:#E3D5B5;border-radius:8px 8px 0 0}
.essay .file .fh{font:500 16px/1 var(--mono);letter-spacing:.14em;color:#6E5A35}
.essay .file .fl{display:grid;grid-template-columns:150px 1fr;gap:6px 16px;font:400 21px/1.45 var(--sans);color:var(--ink2)}
.essay .file .fl span{font:400 15px/1.9 var(--mono);color:#7E6A45;letter-spacing:.04em}
.essay .tape{position:absolute;width:120px;height:34px;background:rgba(240,228,190,.72);box-shadow:0 1px 2px rgba(0,0,0,.06);border-left:1px dashed rgba(0,0,0,.06);border-right:1px dashed rgba(0,0,0,.06)}
.essay .chip{display:inline-flex;align-items:center;gap:8px;padding:7px 15px;border-radius:999px;font:500 18px/1.2 var(--sans);
  border:1px solid var(--rule);background:var(--card);color:var(--ink2);white-space:nowrap}
.essay .chip.unk{border-style:dashed;color:var(--ink3);background:rgba(251,248,242,.7)}
.essay .chip.amber{background:var(--amber-s);border-color:#E3C08A;color:var(--amber-d)}
.essay .chip.teal{background:var(--teal-s);border-color:#A9CDD2;color:var(--teal-d)}
.essay .chip.red{background:var(--red-s);border-color:#E3B3A8;color:var(--red)}
.essay .chip.ink{background:var(--ink);border-color:var(--ink);color:var(--paper)}
.essay .chip.ghost{background:transparent}
.essay .stamp{display:inline-block;padding:6px 14px 4px;border:3.5px solid currentColor;border-radius:8px;font:700 26px/1 var(--mono);
  letter-spacing:.14em;color:var(--red);mix-blend-mode:multiply;white-space:nowrap;text-transform:uppercase}
.essay .stamp.grey{color:#8C9096}.essay .stamp.ink{color:var(--ink2)}.essay .stamp.teal{color:var(--teal)}
.essay .stamp small{display:block;font:500 12px/1.2 var(--mono);letter-spacing:.12em;margin-top:3px}
.essay .eid{font:500 14px/1 var(--mono);letter-spacing:.04em;color:var(--ink3);border:1px solid var(--rule);border-radius:5px;padding:4px 7px;background:var(--card)}
.essay .rule{position:absolute;height:1px;background:var(--rule)}
.essay .bubble{background:var(--ink);color:var(--paper);border-radius:28px;padding:30px 44px;font:700 58px/1.25 var(--serif)}
.essay .bubble:after{content:"";position:absolute;left:90px;bottom:-30px;border:16px solid transparent;border-top:16px solid var(--ink);border-left:22px solid var(--ink)}

/* HUD */
.essay .hud-chap{position:absolute;left:64px;top:44px;display:flex;align-items:baseline;gap:16px;white-space:nowrap}
.essay .hud-chap .k{font:500 15px/1 var(--mono);letter-spacing:.2em;color:var(--amber-d)}
.essay .hud-chap .t{font:700 22px/1 var(--serif);color:var(--ink2)}
.essay .hud-spk{position:absolute;right:64px;top:40px;display:flex;align-items:center;gap:12px;font:500 17px/1 var(--sans);color:var(--ink3);white-space:nowrap}
.essay .hud-spk b{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--ink);color:var(--paper);font:600 15px/1 var(--num)}
.essay .hud-src{position:absolute;left:64px;bottom:26px;width:520px;font:400 13.5px/1.45 var(--mono);color:var(--ink3);letter-spacing:.01em}
.essay .hud-src b{font-weight:500;color:var(--ink2)}
.essay .hud-pg{position:absolute;right:64px;bottom:32px;font:500 13.5px/1 var(--mono);letter-spacing:.12em;color:var(--ink4);text-align:right}
.essay .hud-bar{position:absolute;left:0;bottom:0;height:3px;background:var(--amber);opacity:.75}
.essay .strap{position:absolute;left:64px;top:846px;display:flex;align-items:stretch;background:var(--ink);color:var(--paper);border-radius:4px;overflow:hidden;
  box-shadow:0 20px 40px -24px rgba(0,0,0,.5)}
.essay .strap .no{background:var(--amber);color:#fff;font:700 40px/1 var(--num);padding:18px 20px;display:grid;place-items:center}
.essay .strap .bd{padding:16px 26px 16px 22px}
.essay .strap .nm{font:700 30px/1.1 var(--serif);letter-spacing:.02em}
.essay .strap .nm i{font-style:normal;display:inline-block;min-width:160px;border-bottom:2px solid rgba(243,238,228,.45);margin-left:6px;color:rgba(243,238,228,.55);font:400 20px/1 var(--sans)}
.essay .strap .rl{font:400 17px/1.4 var(--sans);color:rgba(243,238,228,.78);margin-top:8px}
.essay .strap .rl b{color:#F0B95A;font-weight:500}

/* map */
.essay .map text{font-family:var(--sans)}
.essay .map .gname{font:700 30px/1 var(--serif);fill:var(--ink)}
.essay .map .gno{font:500 13px/1 var(--mono);letter-spacing:.16em;fill:var(--ink3)}
.essay .map .hudname{font:700 40px/1 var(--sans);fill:var(--ink2)}
.essay .pin{position:absolute;display:flex;align-items:center;gap:9px;padding:7px 12px 7px 9px;background:var(--card);border:1px solid rgba(60,45,20,.18);border-radius:8px;
  font:500 17px/1.2 var(--sans);color:var(--ink2);white-space:nowrap;box-shadow:0 10px 22px -16px rgba(40,30,10,.6)}
.essay .pin i{font:500 13px/1 var(--mono);color:var(--paper);background:var(--ink);border-radius:4px;padding:4px 6px;font-style:normal;letter-spacing:.02em}
.essay .pin.case i{background:var(--teal-d)}
.essay .pin.tbd{border-style:dashed;background:rgba(251,248,242,.6);color:var(--ink3)}
.essay .pin.tbd i{background:var(--ink4)}
.essay .pin.glow{box-shadow:0 0 0 3px var(--hi),0 10px 22px -16px rgba(40,30,10,.6)}
.essay.en .pin{font-size:15px;padding:6px 10px 6px 8px;gap:7px}
.essay.en .pin i{font-size:12px;padding:3px 5px}
`;
