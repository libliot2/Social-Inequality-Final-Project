// Film engine: builds the layer stack, mounts every scene once, and renders
// any time t as a pure function of t (plus an ambient clock for idle motion).
//
// z-order: paper · scene backs · evidence map · dots canvas · scene fronts ·
//          HUD · night (iris / dark) · scene "over" layers · grain
import { h, I, css, compose, driftM, zoomAt, ease } from './core.js';
import { CSS, FONT_LIST } from './styles.js';
import { TL, frame } from './timeline.js';
import { SCENES } from './scenes/index.js';
import { createDots } from './dots.js';
import { createMap, HUB_BEATS } from './map.js';
import { createHud } from './hud.js';
import { FX } from './fx.js';
import { LANG } from './lang.js';

export { TL };

export function createEssay(root, { pixelRatio = 1, lite = false } = {}) {
  FX.blur = lite ? 0 : 1;
  const style = h('style', { text: CSS });
  const E = h('div.essay' + (LANG === 'en' ? '.en' : ''));
  E.setAttribute('lang', LANG === 'en' ? 'en' : 'zh-CN');
  root.append(style, E);
  const layer = (cls, z) => { const d = h('div.layer' + (cls ? '.' + cls : '')); d.style.zIndex = z; E.append(d); return d; };
  const paperL = layer('paperbg', 0);
  layer('fibers', 1);
  const backs = layer('', 10);
  const mapL = layer('', 20);
  const pr = pixelRatio;
  const canvas = h('canvas', { width: Math.round(1920 * pr), height: Math.round(1080 * pr) });
  canvas.style.cssText = 'position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:30;pointer-events:none';
  E.append(canvas);
  const fronts = layer('', 40);
  const hudL = layer('', 60);
  const nightL = layer('', 70);
  const nightGrain = h('div.layer.nightgrain');
  nightL.append(nightGrain);
  const overs = layer('', 75);
  layer('grain', 80);

  // night layer: full dark, or dark with a transparent iris around (x, y)
  const night = {
    a: 0, x: 960, y: 540, r: 0,
    reset() { this.a = 0; this.r = 0; },
    set(o) { Object.assign(this, o); },
    apply() {
      const on = this.a > 0.002;
      nightL.style.visibility = on ? 'visible' : 'hidden';
      if (!on) return;
      const c = `rgba(17,22,29,${this.a.toFixed(3)})`;
      nightL.style.background = this.r > 0.5
        ? `radial-gradient(circle at ${this.x}px ${this.y}px, rgba(17,22,29,0) ${this.r}px, ${c} ${this.r + 1.5}px)`
        : c;
      nightGrain.style.opacity = String(0.06 * this.a);
    },
  };

  const dots = createDots(canvas, pr);
  const map = createMap(mapL, TL);
  map.setNext((id) => { const b = TL.byId[id]; const n = TL.beats[b.index + 1]; return n ? n.id : id; });

  const scenes = SCENES.map((sc, i) => {
    const back = h('div.layer'), front = h('div.layer'), over = h('div.layer');
    backs.append(back); fronts.append(front); overs.append(over);
    [back, front, over].forEach((c) => { c.style.display = 'none'; });
    const view = { m: I, alpha: 1 };
    const win = TL.scenes[i];
    const ctx = { back, front, over, view, dots, map, night, tl: TL, win, lite, next: win.nextFirst };
    const update = sc.mount(ctx) || (() => {});
    const first = TL.beats[win.first].id;
    // scene-to-scene dolly: unless a map hand-off or the scene's own camera
    // carries the cut, the camera keeps moving forward through it (the old
    // scene grows past the lens while the new one approaches)
    const pushIn = i > 0 && sc.push !== false && !HUB_BEATS.includes(first);
    const pushOut = sc.push !== false && win.nextFirst && !HUB_BEATS.includes(win.nextFirst) && SCENES[i + 1].push !== false;
    return { sc, els: [back, front, over], view, update, win, shown: false, first, pushIn, pushOut };
  });
  const frameP = (T, id, a, b, fn) => T.P(id, a, b, fn);
  const hud = createHud(hudL, SCENES, TL);

  function render(t, amb = t) {
    const T = frame(t, amb);
    night.reset();
    for (const S of scenes) {
      const on = t >= S.win.start - 1e-6 && t <= S.win.winEnd + 1e-6;
      if (on !== S.shown) { S.els.forEach((c) => { c.style.display = on ? 'block' : 'none'; }); S.shown = on; }
      if (!on) continue;
      S.view.m = I;
      S.view.alpha = 1;
      S.update(T);
      // composed with the scene's own camera, so it stays continuous whatever that camera does
      if (S.pushOut && T.started(S.win.nextFirst)) S.view.m = compose(zoomAt([960, 540], 1 + 0.07 * frameP(T, S.win.nextFirst, 0, 0.5, ease.in)), S.view.m);
      else if (S.pushIn && !T.done(S.first)) S.view.m = compose(zoomAt([960, 540], 0.955 + 0.045 * frameP(T, S.first, 0, 0.6, ease.out)), S.view.m);
      // idle drift on every scene (a scene can opt out with drift: false); dots read view.m after this
      if (S.sc.drift !== false) S.view.m = compose(driftM(T.amb), S.view.m);
      const tr = css(S.view.m), op = String(Math.max(0, Math.min(1, S.view.alpha)));
      S.els.forEach((c) => { c.style.transform = tr; c.style.opacity = op; });
    }
    // a soft light drifts slowly across the paper (ambient clock: alive while a stop is held)
    const TAU = Math.PI * 2;
    paperL.style.setProperty('--lx', (50 + 9 * Math.sin((T.amb * TAU) / 37)).toFixed(2) + '%');
    paperL.style.setProperty('--ly', (45 + 7 * Math.sin((T.amb * TAU) / 31 + 2)).toFixed(2) + '%');
    map.update(T);
    dots.render(T, TL);
    hud.update(T);
    night.apply();
  }

  const ready = document.fonts && document.fonts.load
    ? Promise.all(FONT_LIST.map((f) => document.fonts.load(f, '门后的台阶 Steps 0123'))).catch(() => {})
    : Promise.resolve();

  return {
    render,
    ready,
    dispose() { E.remove(); style.remove(); },
  };
}
