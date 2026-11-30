// Deck engine: lays all slides on one continuous timeline.
// Each slide has build steps; step k animates during [w[k], w[k]+d[k]] (local time),
// then the frame holds for HOLD seconds. A "stop" is the end of a step's animation:
// the live player plays from one stop to the next on each click; the video export
// shows every hold as a pause.

import { h, prog, ease, show } from './core.js';
import { CSS } from './styles.js';
import { SLIDES, SECTIONS } from './slides/index.js';

export const HOLD = 0.8;
export const W = 1920;
export const H = 1080;

export function buildTimeline(slides = SLIDES) {
  let t = 0;
  const out = [];
  const stops = [];
  slides.forEach((sl, i) => {
    const d = sl.steps.slice();
    const w = [];
    let lt = 0;
    d.forEach((dur) => { w.push(lt); lt += dur + HOLD; });
    const entry = { index: i, id: sl.id, start: t, len: lt, w, d };
    out.push(entry);
    d.forEach((dur, k) => stops.push({ slide: i, step: k, t: t + w[k] + dur }));
    t += lt;
  });
  return { slides: out, stops, duration: t };
}

export const TIMELINE = buildTimeline(SLIDES);

export function stopIndex(slide, step) {
  return TIMELINE.stops.findIndex((s) => s.slide === slide && s.step === step);
}

export function createDeck(root, { pixelRatio = 1 } = {}) {
  const style = h('style', { text: CSS });
  const deck = h('div.deck');
  root.append(style, deck);
  deck.append(h('div.vignette'), h('div.grain'));

  const ctx = { pixelRatio, W, H };
  const nMain = SLIDES.length;
  const built = SLIDES.map((sl, i) => {
    const el = h('section.slide', { 'data-id': sl.id });
    const body = h('div.abs', { style: 'inset:0' });
    let hdr = null, badge = null, foot = null;
    if (!sl.bare) {
      hdr = h('div.hdr', null, [
        h('div.kicker', { text: sl.kicker || '' }),
        h('h2.title', { html: sl.title }),
      ]);
      const spk = SECTIONS.find((x) => x.key === sl.section);
      badge = h('div.badge', null, [
        h('b', { text: sl.speaker }),
        h('div', { html: `${spk ? spk.label : ''}<span>姓名待签核</span>` }),
      ]);
      el.append(hdr, badge);
    }
    el.append(body);
    if (sl.source) { foot = h('div.foot', { html: sl.source }); el.append(foot); }
    if (!sl.bare) {
      el.append(h('div.pg', { text: `${String(i + 1).padStart(2, '0')} / ${nMain}` }));
      const si = SECTIONS.findIndex((x) => x.key === sl.section);
      const rm = h('div.roadmap');
      SECTIONS.forEach((x, j) => {
        const d = h('div', { class: j < si ? 'done' : j === si ? 'on' : '', text: x.label });
        if (j === si) d.append(h('i', { style: 'width:100%' }));
        rm.append(d);
      });
      el.append(rm);
    }
    deck.append(el);
    const update = sl.mount(body, ctx) || (() => {});
    return { el, hdr, badge, foot, update };
  });

  let active = -1;
  function render(time) {
    const tl = TIMELINE.slides;
    let i = tl.findIndex((x) => time >= x.start && time < x.start + x.len);
    if (i < 0) i = time < 0 ? 0 : tl.length - 1;
    if (i !== active) {
      built.forEach((b, j) => b.el.classList.toggle('on', j === i));
      active = i;
    }
    const meta = tl[i];
    const lt = Math.max(0, Math.min(meta.len, time - meta.start));
    const T = {
      lt,
      // eased progress inside step k between fractions a..b of its animation window
      p: (k, a = 0, b = 1, fn = ease.out) => {
        if (k >= meta.w.length) return 0;
        const s0 = meta.w[k], d = meta.d[k];
        return prog(lt, s0 + a * d, s0 + b * d, fn);
      },
      // seconds elapsed since step k started (for looping/ambient motion)
      // (clamped to the step's animation window so every hold frame equals its stop frame)
      since: (k) => Math.max(0, Math.min(meta.d[k], lt - meta.w[k])),
    };
    const b = built[i];
    if (b.hdr) {
      show(b.hdr.children[0], T.p(0, 0, 0.45), { dx: -20, dy: 0 });
      show(b.hdr.children[1], T.p(0, 0.08, 0.6), { dy: 26, blur: 6 });
      show(b.badge, T.p(0, 0.2, 0.7), { dy: -10 });
    }
    if (b.foot) show(b.foot, T.p(0, 0.35, 0.9), { dy: 10 });
    b.update(T);
  }

  return {
    render,
    dispose() { deck.remove(); style.remove(); },
  };
}
