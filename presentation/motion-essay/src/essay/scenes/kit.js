// Shared building blocks for scenes.
import { I, zoomAt, ease, smooth, clamp, lerp, lerpView, compose, driftM } from '../core.js';
import { h } from '../core.js';
import { L } from '../lang.js';
import { put, io, hls, rise, fade, reveal, cascade, vis, FX } from '../fx.js';
import { gateXY, DIVE_END, diveP, pullP } from '../map.js';

export * from '../core.js';
export { L, EN, LANG, PRINT } from '../lang.js';
export * from '../fx.js';
export { form } from '../dots.js';
export { gateXY, GATES, ROAD_Y, LAYOUT, DIVE_END, PULL_START, diveP, pullP } from '../map.js';
export { E, SIM, cells } from '../data.js';

// Camera: this scene's content dives in from a map gate during beat `id`.
// Must use the same k as the map key for that beat.
export function camDiveIn(T, id, gate, k = 6, layout = 'full') {
  const p = T.L(id);
  if (p >= DIVE_END) return { m: I, a: 1 };
  const F = gateXY(gate, layout);
  return { m: zoomAt(F, k ** (ease.inOut(diveP(p)) - 1)), a: smooth(0.3, 0.62, p) };
}
// Camera: this scene shrinks back into a map gate while the map pulls out.
export function camPullOut(T, id, gate, k = 5) {
  const p = T.L(id);
  const F = gateXY(gate, 'full');
  return { m: zoomAt(F, k ** -pullP(p)), a: 1 - smooth(0.28, 0.62, p) };
}

// ---- shot grammar ---------------------------------------------------------
// Explainer-video rules: a scene keeps one continuous camera, shots hand over
// without an empty frame, and a held frame never goes fully still.

// Camera rig. keys: [[beatId, a, b, [x, y], k], ...] in time order; each key
// glides the framing from the previous one to zoomAt([x, y], k) (k = 1 and any
// point = back to the wide frame).
export function rig(T, keys) {
  let m = I;
  for (const [id, a, b, F, k] of keys) {
    const p = T.P(id, a, b, ease.inOut);
    if (p <= 0) break;
    m = lerpView(m, zoomAt(F, k), p);
  }
  return m;
}
// Idle drift is applied to every scene by the engine (core.driftM); scenes that
// keep their own sub-camera compose rig() only.
export const drift = (T, w = 1) => driftM(T.amb, w);
export const withDrift = (T, m, w = 1) => compose(m, drift(T, w));
// Depth hand-off for a full-frame group: it arrives from slightly in front
// (larger, soft) and leaves backwards (smaller, soft). Run the outgoing and the
// incoming group over the same stretch of the next beat so they overlap.
export function depth(e, p, q = 0, { k = 0.045, blur = 7, origin = '960px 540px' } = {}) {
  const v = clamp(p * 1.25) * (1 - q);
  if (!vis(e, v)) return;
  e.style.opacity = String(v);
  e.style.transformOrigin = origin;
  const sc = (1 + k * (1 - p)) * (1 - k * q);
  e.style.transform = (e._base || '') + ` scale(${sc.toFixed(4)})`;
  const b = blur * Math.max(1 - p, q) * FX.blur;
  e.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : '';
}

// Focus pull for elements already animated this frame (call after io/rise):
// they fall back (fainter, soft, desaturated) so the beat's subject reads first.
export function dim(els, p, { o = 0.42, blur = 1.3 } = {}) {
  if (p <= 0.001) return;
  (Array.isArray(els) ? els : [els]).forEach((e) => {
    if (e.style.visibility === 'hidden') return;
    const cur = e.style.opacity === '' ? 1 : +e.style.opacity;
    e.style.opacity = String(cur * lerp(1, o, p));
    e.style.filter = `${FX.blur ? `blur(${(blur * p).toFixed(2)}px) ` : ''}saturate(${(1 - 0.6 * p).toFixed(3)})`;
  });
}

// A statement slot: one headline at a time, cross-fading on each listed beat.
// entries: [[beatId, html, {opts}], ...]
export function slot(parent, entries, { x = 110, y = 112, w = 1700, cls = 'div.st', anchor = 'tl', style } = {}) {
  const els = entries.map(([, html, o = {}]) => put(parent, (o.cls || cls), { x: o.x ?? x, y: o.y ?? y, w: o.w ?? w, anchor: o.anchor || anchor, html, style: o.style || style }));
  return (T, exit = 0) => {
    entries.forEach(([id, , o = {}], i) => {
      const nx = entries[i + 1];
      const a = o.a ?? 0.12, b = o.b ?? 0.7;
      const pin = T.L(id, a, b);
      const out = nx ? T.P(nx[0], 0, 0.28) : 0;
      const q = Math.max(out, exit);
      if (q > 0 && pin >= 1) io(els[i], 1, q);
      else { cascade(els[i], pin); if (q > 0) els[i].style.opacity = String(pin * (1 - q)); }
      hls(els[i], T.P(id, Math.min(0.98, b - 0.06), 1));
    });
  };
}

// small caption with a left rule (source-style note next to a figure)
export function note(parent, x, y, html, w = 520) {
  return put(parent, 'div.small', { x, y, w, html, style: 'border-left:2px solid var(--rule);padding-left:12px' });
}

// show an element during [inBeat, outBeat) with rise
export function win(el, T, inId, outId, a = 0.2, b = 0.7, o) {
  const p = T.P(inId, a, b);
  const q = outId ? T.P(outId, 0, 0.3) : 0;
  io(el, p, q, o);
}

export { rise, clamp };

// "Sociological reading": a pause at the end of each chapter. One headline,
// then four rows that keep apart what the data show, which course concept is
// used, whose interpretation it is (the authors' or ours), and what is still
// unknown. Played as a dark interlude over the whole frame (HUD included):
// the paper scenes carry the data, the dark pauses carry the argument.
const LENS_ROWS = {
  see: [L('看到', 'We see'), L('DATA · 数据事实', 'DATA · FACTS')],
  concept: [L('概念', 'Concept'), L('CONCEPT · 课程概念', 'CONCEPT · FROM CLASS')],
  read: [L('解释', 'Reading'), 'READING'],
  open: [L('未知', 'Still open'), L('OPEN · 待检验', 'OPEN · TO BE TESTED')],
};
const CN_NUM = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5 };
// the scene's own "over" layer (above the HUD); falls back to the parent
function overOf(parent) {
  let f = parent;
  while (f.parentElement && !(f.parentElement.parentElement && f.parentElement.parentElement.classList.contains('essay'))) f = f.parentElement;
  const E = f.parentElement && f.parentElement.parentElement;
  if (!E) return parent;
  const i = [...f.parentElement.children].indexOf(f);
  const overs = [...E.children].find((c) => c.style.zIndex === '75');
  return (overs && overs.children[i]) || parent;
}
export function lens(parent, id, { ch, title, see, concept, read, readBy = L('我们的理论联系', 'OUR THEORETICAL LINK'), open }) {
  const Ly = h('div.layer.lensD');
  overOf(parent).append(Ly);
  const no = (String(ch).match(/\d/) || [])[0] || CN_NUM[(String(ch).match(/[一二三四五]/) || [])[0]] || '';
  const veil = put(Ly, 'div', { x: 0, y: 0, w: 1920, h: 1080, style: 'background:radial-gradient(ellipse 80% 70% at 38% 42%,#1D2631 0%,#141A22 55%,#0E1218 100%)' });
  // decorative chapter numeral, drawn as a pseudo-element so it is not read as text
  const ghost = put(Ly, 'div.ghostN', { x: 1880, y: 1040, anchor: 'br' });
  ghost.dataset.n = no ? String(no).padStart(2, '0') : '';
  const head = put(Ly, 'div', { x: 150, y: 118, w: 1640, html: `<div class="kick" style="color:#A9B0B8"><b style="color:#F0B95A">${L('社会学读法', 'Sociological reading')}</b>${L(' · SOCIOLOGICAL READING', '')} · ${ch}</div><div class="st" style="margin-top:22px;color:#F3EEE4">${title}</div>` });
  const rows = [['see', see], ['concept', concept], ['read', read], ['open', open]].map(([k, txt], i) => {
    const y = 360 + i * 156;
    const rl = put(Ly, 'div', { x: 150, y, w: 1620, h: k === 'open' ? 0 : 1.5, style: k === 'open' ? 'border-top:2px dashed rgba(229,141,123,.55);transform-origin:0 50%' : 'background:rgba(243,238,228,.22);transform-origin:0 50%' });
    const tx = put(Ly, 'div', {
      x: 150, y: y + 24, w: 1620,
      html: `<div style="display:grid;grid-template-columns:230px 1fr;gap:34px;align-items:start">
      <div><div style="font:700 34px/1 var(--serif);color:${k === 'open' ? '#E58D7B' : '#F3EEE4'}">${LENS_ROWS[k][0]}</div>
      <div style="font:500 16px/1.3 var(--mono);letter-spacing:.12em;color:${k === 'open' ? 'rgba(229,141,123,.8)' : '#D9A24B'};margin-top:10px">${k === 'read' ? 'READING · ' + readBy : LENS_ROWS[k][1]}</div></div>
      <div style="font:400 26px/1.5 var(--sans);color:${k === 'open' ? '#C9CED4' : '#E4E0D8'}">${txt}</div></div>`,
    });
    return [rl, tx];
  });
  return (T, out = 0) => {
    const v = T.P(id, 0, 0.3) * (1 - out);
    fade(veil, v);
    io(ghost, T.P(id, 0.05, 0.6), out, { dy: 40, blur: 10, s0: 1.04 });
    io(head, T.P(id, 0.1, 0.45), out, { dy: 22 });
    hls(head, T.P(id, 0.42, 0.75));
    rows.forEach(([rl, tx], i) => {
      const p = T.P(id, 0.26 + i * 0.12, 0.62 + i * 0.12, ease.inOut);
      if (vis(rl, p * (1 - out))) { rl.style.opacity = String(1 - out); rl.style.transform = `scaleX(${p.toFixed(4)})`; }
      io(tx, T.P(id, 0.32 + i * 0.12, 0.66 + i * 0.12), out, { dy: 18, blur: 5 });
    });
  };
}

// A family-SES coefficient redrawn from a published figure: point = estimate,
// bar = 95% CI, vertical line = 0. Values are read off the figure, so no number
// is printed. Returns an inline SVG string.
export function forest([est, lo, hi], { w = 250, max = 1.5, min = 0, hgt = 34, color = '#C27A12' } = {}) {
  const x = (v) => 14 + ((v - min) / (max - min)) * (w - 28);
  return `<svg width="${w}" height="${hgt}" style="display:block;overflow:visible">
    <line x1="${x(min)}" y1="${hgt / 2}" x2="${x(max)}" y2="${hgt / 2}" stroke="#D2C8B6" stroke-width="1.5"/>
    <line x1="${x(0)}" y1="3" x2="${x(0)}" y2="${hgt - 3}" stroke="#17202B" stroke-width="2"/>
    <text x="${x(0)}" y="${hgt + 13}" text-anchor="middle" font-size="15" fill="#56606C" font-family="Essay Mono">0</text>
    <line x1="${x(lo)}" y1="${hgt / 2}" x2="${x(hi)}" y2="${hgt / 2}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${x(est)}" cy="${hgt / 2}" r="7.5" fill="${color}" stroke="#FBF8F2" stroke-width="2"/></svg>`;
}
