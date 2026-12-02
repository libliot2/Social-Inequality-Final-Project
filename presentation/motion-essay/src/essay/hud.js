// Heads-up layer: chapter tag, speaker, source line, scene counter, progress
// bar and the documentary name strap shown when a member takes over.
import { h, clamp } from './core.js';
import { put, rise, fade } from './fx.js';
import { CHAPTERS, member, memberLabel } from './team.js';
import { L } from './lang.js';

export function createHud(layer, scenes, tl) {
  const chap = put(layer, 'div.hud-chap', { html: '<span class="k"></span><span class="t"></span>' });
  const spk = put(layer, 'div.hud-spk', { html: '<span class="m"></span><b></b>' });
  const src = put(layer, 'div.hud-src', { w: 520 });
  const pg = put(layer, 'div.hud-pg', {});
  const bar = h('div.hud-bar');
  layer.append(bar);
  const strap = put(layer, 'div.strap', { html: '<div class="no"></div><div class="bd"><div class="nm"></div><div class="rl"></div></div>' });

  const nScenes = scenes.length;
  const timedScenes = scenes.filter((s) => s.budget).length;
  let lastChap = null, lastSpk = null, lastSrc = null, lastStrap = null, lastPg = null;
  // first beat of each chapter / speaker run, for entrance timing
  const chapStart = {}, spkStart = {};
  tl.beats.forEach((b) => {
    const sc = scenes[b.scene];
    if (!(sc.chapter in chapStart)) chapStart[sc.chapter] = b.id;
    const key = sc.speaker + '@' + sc.chapter;
    if (!(key in spkStart)) spkStart[key] = b.id;
  });
  const srcOf = (b) => (b.def.src !== undefined ? b.def.src : scenes[b.scene].src || '');

  function update(T) {
    const b = T.beat;
    const sc = scenes[b.scene];
    const hudOn = b.def.hud !== false && sc.hud !== false;
    // hud fades with the beat if this beat hides it
    const prev = tl.beats[b.index - 1];
    const prevOn = prev ? prev.def.hud !== false && scenes[prev.scene].hud !== false : false;
    const a = hudOn ? (prevOn ? 1 : T.P(b.id, 0.5, 1)) : prevOn ? 1 - T.P(b.id, 0, 0.3) : 0;
    layer.style.opacity = String(a);
    layer.style.visibility = a > 0.002 ? 'visible' : 'hidden';

    // chapter tag
    const ch = CHAPTERS[sc.chapter];
    if (sc.chapter !== lastChap) { chap.children[0].textContent = ch.k; chap.children[1].textContent = ch.t; lastChap = sc.chapter; }
    rise(chap, T.P(chapStart[sc.chapter], 0.3, 0.9), { dx: -16, dy: 0, blur: 0 });

    // speaker chip
    const m = member(sc.speaker);
    const sk = sc.speaker;
    if (sk !== lastSpk) { spk.children[0].textContent = `${m.module}${m.name ? ' · ' + m.name : ''}`; spk.children[1].textContent = m.no; lastSpk = sk; }
    rise(spk, T.P(spkStart[sc.speaker + '@' + sc.chapter], 0.3, 0.9), { dy: -8, blur: 0 });

    // source line: fades in when it changes
    const sv = srcOf(b);
    if (sv !== lastSrc) { src.innerHTML = sv; lastSrc = sv; }
    const changed = !prev || srcOf(prev) !== sv;
    fade(src, sv ? (changed ? T.P(b.id, 0.25, 0.75) : 1) : 0);

    // scene counter
    const pgv = sc.budget ? `${String(sc._timedIndex).padStart(2, '0')} / ${timedScenes}` : '';
    if (pgv !== lastPg) { pg.textContent = pgv; lastPg = pgv; }
    fade(pg, pgv ? 1 : 0);

    // progress bar (by beats)
    const prog = (b.index + clamp((T.t - b.start) / b.dur)) / tl.beats.length;
    bar.style.width = (prog * 1920).toFixed(1) + 'px';

    // name strap at hand-offs
    const sid = b.def.strap;
    if (sid) {
      const mm = member(sid);
      if (sid !== lastStrap) {
        strap.querySelector('.no').textContent = mm.no;
        strap.querySelector('.nm').innerHTML = `${memberLabel(mm)}${mm.name ? L('　', ' · ') + mm.name : `<i>${L('姓名', 'name')}</i>`}`;
        strap.querySelector('.rl').innerHTML = L(`${mm.module} · 负责${mm.part}<br>收集案例 <b>${mm.cases}</b> · 核查证据 <b>${mm.checked}</b>`, `${mm.module} · presents ${mm.part}<br>Cases <b>${mm.cases}</b> · Evidence checked <b>${mm.checked}</b>`);
        lastStrap = sid;
      }
      const next = tl.beats[b.index + 1];
      rise(strap, T.P(b.id, 0.55, 0.95) * (next ? 1 - T.P(next.id, 0, 0.25) : 1), { dx: -30, dy: 0, blur: 0 });
    } else {
      // keep fading out during the following beat
      const p = prev && prev.def.strap ? 1 - T.P(b.id, 0, 0.25) : 0;
      rise(strap, p, { dx: -30, dy: 0, blur: 0 });
    }
  }
  return { update };
}
