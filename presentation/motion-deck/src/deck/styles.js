// Visual system. Editorial "paper and ink" look with two semantic colours that
// keep their meaning on every slide: amber = advantaged families / resources,
// teal = worker & farmer families / fewer resources. Grey = not significant / unknown.

const grain = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.16  0 0 0 0 0.1  0 0 0 .55 0"/></filter><rect width="240" height="240" filter="url(#n)"/></svg>'
)}")`;

export const CSS = `
.deck{--paper:#F4EFE6;--paper2:#EAE3D6;--card:#FBF8F2;--ink:#17202B;--ink2:#394350;--ink3:#6A7380;--rule:#D9D0C1;
  --amber:#C27A12;--amber-d:#9A5F0C;--amber-s:#F2DDB6;--teal:#2A7585;--teal-d:#1D5966;--teal-s:#D3E6E8;
  --grey:#A9AEB4;--red:#B4412E;--red-s:#F3D9D2;
  --serif:"Songti SC","Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif;
  --sans:"PingFang SC","Noto Sans SC","Source Han Sans SC","Microsoft YaHei","Helvetica Neue",Arial,sans-serif;
  --num:"Avenir Next","Helvetica Neue","Segoe UI",Arial,sans-serif;
  position:relative;width:1920px;height:1080px;overflow:hidden;background:var(--paper);color:var(--ink);
  font-family:var(--sans);-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision;}
.deck *{box-sizing:border-box}
.deck .grain{position:absolute;inset:0;background-image:${grain};opacity:.10;pointer-events:none;z-index:50;mix-blend-mode:multiply}
.deck .vignette{position:absolute;inset:0;pointer-events:none;z-index:49;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,.10),rgba(0,0,0,0) 55%,rgba(60,40,10,.06) 100%)}
.deck .slide{position:absolute;inset:0;display:none}
.deck .slide.on{display:block}
.deck .abs{position:absolute}

/* header */
.deck .hdr{position:absolute;left:110px;top:70px;right:420px}
.deck .kicker{font:700 19px/1 var(--sans);letter-spacing:.22em;color:var(--amber-d);display:flex;align-items:center;gap:14px}
.deck .kicker:before{content:"";width:34px;height:2px;background:var(--amber)}
.deck .title{font:700 58px/1.2 var(--serif);margin:18px 0 0;letter-spacing:.01em;color:var(--ink)}
.deck .title em{font-style:normal;color:var(--amber-d);background:linear-gradient(transparent 62%,var(--amber-s) 62%)}
.deck .title .t{color:var(--teal-d);background:linear-gradient(transparent 62%,var(--teal-s) 62%)}
.deck .badge{position:absolute;right:110px;top:70px;display:flex;align-items:center;gap:12px;font:600 18px/1 var(--sans);color:var(--ink2)}
.deck .badge b{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--ink);color:var(--paper);font:700 17px/1 var(--num);letter-spacing:.02em}
.deck .badge span{display:block;font-weight:500;color:var(--ink3);font-size:15px;margin-top:6px}

/* footer */
.deck .foot{position:absolute;left:110px;right:330px;bottom:62px;font:400 16.5px/1.5 var(--sans);color:var(--ink3);border-top:1px solid var(--rule);padding-top:12px}
.deck .foot b{color:var(--ink2);font-weight:600}
.deck .pg{position:absolute;right:110px;bottom:62px;font:600 16px/1 var(--num);color:var(--ink3);letter-spacing:.08em;padding-top:14px}
.deck .roadmap{position:absolute;left:0;right:0;bottom:0;height:40px;display:flex;background:var(--paper2);border-top:1px solid var(--rule)}
.deck .roadmap div{flex:1;display:flex;align-items:center;justify-content:center;font:500 15px/1 var(--sans);color:var(--ink3);position:relative;letter-spacing:.06em}
.deck .roadmap div.done{color:var(--ink2)}
.deck .roadmap div.on{color:var(--ink);font-weight:700}
.deck .roadmap div i{position:absolute;left:0;top:-1px;height:3px;background:var(--amber)}

/* content atoms */
.deck .card{background:var(--card);border:1px solid var(--rule);border-radius:18px;box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 18px 40px -28px rgba(40,30,10,.35)}
.deck .chip{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;font:500 18px/1.2 var(--sans);border:1px solid var(--rule);background:var(--card);color:var(--ink2)}
.deck .chip.unk{border-style:dashed;color:var(--ink3)}
.deck .chip.amber{background:var(--amber-s);border-color:#E3C08A;color:var(--amber-d)}
.deck .chip.teal{background:var(--teal-s);border-color:#A9CDD2;color:var(--teal-d)}
.deck .chip.red{background:var(--red-s);border-color:#E3B3A8;color:var(--red)}
.deck .num{font-family:var(--num);font-variant-numeric:tabular-nums;font-weight:700;letter-spacing:-.01em}
.deck .serif{font-family:var(--serif)}
.deck .lbl{font:600 15px/1.2 var(--sans);letter-spacing:.16em;color:var(--ink3)}
.deck .body{font:400 26px/1.55 var(--sans);color:var(--ink2)}
.deck .small{font:400 19px/1.5 var(--sans);color:var(--ink3)}
.deck .eid{font:600 14px/1 var(--num);letter-spacing:.04em;color:var(--ink3);border:1px solid var(--rule);border-radius:6px;padding:4px 7px;background:var(--card)}
.deck .amber{color:var(--amber-d)} .deck .teal{color:var(--teal-d)} .deck .red{color:var(--red)}
.deck svg text{font-family:var(--sans)}
`;
