// Stage legibility audit (runs in the browser, not in Node).
// Renders every beat's stop frame at 1920×1080 and reports:
//   · type sizes the audience sees (share of characters by effective px)
//   · text that overlaps other text (different elements, not nested)
//   · text that runs off the canvas
// Open tools/stage-audit.html (add ?lang=en for English); the report prints
// to the page and to the console. Thresholds: anything the
// audience must read ≥ 20px; HUD/source lines are reported separately.
import { createEssay, TL } from '../src/essay/engine.js';

const HUD = '.hud-src,.hud-pg,.hud-bar,.strap,.hud-nav,.hud-spk';

function effOpacity(el, host) {
  let o = 1;
  for (let e = el; e && e !== host; e = e.parentElement) {
    const cs = getComputedStyle(e);
    if (cs.visibility === 'hidden' || cs.display === 'none') return 0;
    o *= +cs.opacity;
  }
  return o;
}
// covered = an element with an opaque-ish background sits above the point
// (the veil behind a "sociological reading" card, a card over a chart, …)
function covered(el, x, y) {
  const stack = document.elementsFromPoint(x, y);
  for (const top of stack) {
    if (top === el || top.contains(el) || el.contains(top)) return false;
    if (top.tagName === 'CANVAS') continue;
    const cs = getComputedStyle(top);
    const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
    const alpha = m ? (m[1].split(',')[3] !== undefined ? +m[1].split(',')[3] : 1) : 0;
    if ((alpha * +cs.opacity >= 0.6) || (cs.backgroundImage !== 'none' && +cs.opacity >= 0.6)) return true;
  }
  return false;
}
const owner = (el) => {
  for (let e = el; e; e = e.parentElement) if (e.style && e.style.position === 'absolute') return e;
  return el;
};

export async function audit({ skip = ['c1'], minPx = 20 } = {}) {
  const host = document.createElement('div');
  // fit the stage into the viewport so hit-testing reaches every point
  const K = Math.min(1, innerWidth / 1920, innerHeight / 1080);
  host.style.cssText = `position:fixed;left:0;top:0;width:1920px;height:1080px;overflow:hidden;background:#F3EEE4;z-index:99999;transform:scale(${K});transform-origin:0 0`;
  document.body.append(host);
  const hit = document.createElement('style');
  hit.textContent = '.essay *:not(canvas){pointer-events:auto!important}';
  document.head.append(hit);
  const essay = createEssay(host, { pixelRatio: 1 });
  await essay.ready; await document.fonts.ready;
  const H = host.getBoundingClientRect();
  const buckets = { content: {}, hud: {} };
  const add = (o, px, n) => { const k = px < 16 ? '<16' : px < 20 ? '16-19' : px < 24 ? '20-23' : px < 32 ? '24-31' : px < 48 ? '32-47' : '48+'; o[k] = (o[k] || 0) + n; };
  const overlaps = [], offCanvas = [], smallByBeat = [];
  for (const b of TL.beats) {
    if (skip.includes(b.id)) continue;
    essay.render(b.end + 0.3, b.end + 0.3);
    const boxes = [];
    let small = 0;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walker.nextNode())) {
      const txt = n.textContent.trim();
      if (!txt) continue;
      const el = n.parentElement;
      if (!el || el.closest('style')) continue;
      const op = effOpacity(el, host);
      if (op < 0.35) continue;
      const r = document.createRange(); r.selectNodeContents(n);
      const rects = [...r.getClientRects()].filter((q) => q.width > 1 && q.height > 1);
      if (!rects.length) continue;
      const c0 = rects[0];
      if (covered(el, c0.left + c0.width / 2, c0.top + c0.height / 2)) continue;
      const cs = getComputedStyle(el);
      let scale = 1;
      if (el instanceof SVGElement) { const m = el.getScreenCTM && el.getScreenCTM(); scale = m ? Math.hypot(m.a, m.b) : 1; } else { const bw = el.getBoundingClientRect().width; scale = el.offsetWidth ? bw / el.offsetWidth : 1; }
      const px = (parseFloat(cs.fontSize) * scale) / K;
      const isHud = !!el.closest(HUD);
      add(isHud ? buckets.hud : buckets.content, px, txt.length);
      if (!isHud && px < minPx) small += txt.length;
      const own = owner(el);
      rects.forEach((q) => {
        const x = (q.left - H.left) / K, y = (q.top - H.top) / K, qw = q.width / K, qh = q.height / K;
        if (x < -2 || y < -2 || x + qw > 1922 || y + qh > 1082) offCanvas.push({ beat: b.id, text: txt.slice(0, 40), x: Math.round(x), y: Math.round(y), w: Math.round(qw) });
        // shrink line boxes a little: glyph boxes include leading
        const pad = Math.min(qh * 0.18, 6);
        boxes.push({ own, el, txt, x: x + 1, y: y + pad, w: qw - 2, h: qh - 2 * pad, hud: isHud });
      });
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const A = boxes[i], B = boxes[j];
      if (A.own === B.own || A.own.contains(B.own) || B.own.contains(A.own)) continue;
      const ix = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x);
      const iy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
      if (ix > 3 && iy > 3) overlaps.push({ beat: b.id, a: A.txt.slice(0, 32), b: B.txt.slice(0, 32), area: Math.round(ix * iy) });
    }
    smallByBeat.push([b.id, small]);
  }
  host.remove(); hit.remove();
  const pct = (o) => { const a = Object.values(o).reduce((x, y) => x + y, 0) || 1; return Object.fromEntries(['<16', '16-19', '20-23', '24-31', '32-47', '48+'].map((k) => [k, +(100 * (o[k] || 0) / a).toFixed(1)])); };
  const seen = new Set();
  const uniq = overlaps.filter((o) => { const k = o.beat + o.a + o.b; if (seen.has(k)) return false; seen.add(k); return true; });
  return { content: pct(buckets.content), hud: pct(buckets.hud), overlaps: uniq, offCanvas, smallByBeat: smallByBeat.filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]) };
}
