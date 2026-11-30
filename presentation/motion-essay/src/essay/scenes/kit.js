// Shared building blocks for scenes.
import { I, zoomAt, ease, smooth, clamp } from '../core.js';
import { put, io, hls, rise } from '../fx.js';
import { gateXY, DIVE_END, diveP, pullP } from '../map.js';

export * from '../core.js';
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

// A statement slot: one headline at a time, cross-fading on each listed beat.
// entries: [[beatId, html, {opts}], ...]
export function slot(parent, entries, { x = 110, y = 112, w = 1700, cls = 'div.st', anchor = 'tl', style } = {}) {
  const els = entries.map(([, html, o = {}]) => put(parent, (o.cls || cls), { x: o.x ?? x, y: o.y ?? y, w: o.w ?? w, anchor: o.anchor || anchor, html, style: o.style || style }));
  return (T, exit = 0) => {
    entries.forEach(([id, , o = {}], i) => {
      const nx = entries[i + 1];
      const a = o.a ?? 0.18, b = o.b ?? 0.68;
      const pin = T.P(id, a, b);
      const out = nx ? T.P(nx[0], 0, 0.28) : 0;
      io(els[i], pin, Math.max(out, exit), { dy: 20, blur: 6 });
      hls(els[i], T.P(id, Math.min(0.98, b - 0.1), 1));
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
