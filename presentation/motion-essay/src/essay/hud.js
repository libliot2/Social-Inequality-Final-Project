// Heads-up layer: the chapter nav (where we are in the talk), speaker chip,
// source line, scene counter, overall progress bar and the documentary name
// strap shown when a member takes over.
//
// Chapter nav: one pill per chapter. The current pill turns dark, swaps its
// short name for the chapter's question and fills a thin amber line as the
// chapter's beats go by; earlier pills keep an amber badge. At a chapter
// hand-off the big title on the map flies up into the pill on the next beat.
import { h, clamp, lerp, ease, mix, C, smooth } from './core.js';
import { put, rise, fade, vis } from './fx.js';
import { CHAPTERS, CHAPTER_ORDER, member, memberLabel } from './team.js';
import { HUB_BEATS } from './map.js';
import { L, PRINT } from './lang.js';

// On stage the source line keeps only the citation segments (E/C id, author,
// year, table); the uploaded PDF (print mode) keeps the full line.
export function shortSrc(html) {
  if (!html) return '';
  html = html.replace(/&amp;/g, '&');
  const segs = html.split(/\s*[·｜|]\s+|\s+[·｜|]\s*/).map((x) => x.trim()).filter(Boolean);
  const cites = segs.filter((x) => /^<b>/.test(x));
  // a citation segment keeps its id, author, year and table; the description after ：/；/，/: is dropped
  const cut = (x) => x.replace(/\s*[（(][^（）()]{14,}[）)]/g, '').split(/[：；，]|:\s|;\s/)[0].trim();
  if (!cites.length) { const f = segs[0].split(/[；，]|;\s/)[0].trim(); return f.length > 64 ? f.slice(0, 62) + '…' : f; }
  const out = cites.map(cut).join(' · ');
  const plain = out.replace(/<[^>]+>/g, '');
  // too many studies for two lines: show the evidence ids only
  return plain.length > 124 ? (html.match(/<b>[^<]*<\/b>/g) || []).join(' ') : out;
}

export function createHud(layer, scenes, tl) {
  // ---- chapter nav
  const nav = put(layer, 'div.hud-nav', {});
  nav.style.visibility = 'visible';
  const chs = CHAPTER_ORDER.filter((c) => scenes.some((s) => s.chapter === c));
  const firstBeat = {}, lastBeat = {};
  tl.beats.forEach((b) => { const c = scenes[b.scene].chapter; if (!(c in firstBeat)) firstBeat[c] = b; lastBeat[c] = b; });
  const items = chs.map((c, i) => {
    const ch = CHAPTERS[c];
    const el = h('div.nv' + (ch.n ? '' : '.nb0'));
    el.innerHTML = `${ch.n ? `<span class="nb">${ch.n}</span>` : ''}<span class="gx gs"><span>${ch.s}</span></span><span class="gx gq"><span class="q">${ch.q}</span></span><span class="pb"></span>`;
    nav.append(el);
    const fb = firstBeat[c];
    const next = chs[i + 1] ? firstBeat[chs[i + 1]] : null;
    // a chapter that opens on a map hand-off expands its question on the beat after it
    const hub = HUB_BEATS.includes(fb.id);
    const expBeat = hub ? tl.beats[fb.index + 1] : fb;
    return {
      c, i, el, fb, next, hub, expBeat,
      nb: el.querySelector('.nb'), gs: el.querySelector('.gs'), gq: el.querySelector('.gq'), q: el.querySelector('.q'), pb: el.querySelector('.pb'),
      count: lastBeat[c].index - fb.index + 1,
    };
  });
  // the title that flies from the map into the nav pill
  const flyer = put(layer, 'div.st.xl', { x: 960, y: 150, anchor: 'tc', style: 'text-align:center;white-space:nowrap;transform-origin:0 0' });
  let flyFor = null;

  // ---- speaker chip
  const spk = put(layer, 'div.hud-spk', { html: '<span class="tx"><span class="nm"></span><span class="m"></span></span><b></b>' });
  // ---- source, scene counter, progress bar, name strap
  const src = put(layer, PRINT ? 'div.hud-src.full' : 'div.hud-src', { w: PRINT ? 520 : 600 });
  const pg = put(layer, 'div.hud-pg', {});
  const bar = h('div.hud-bar');
  layer.append(bar);
  const strap = put(layer, 'div.strap', { html: '<div class="no"></div><div class="bd"><div class="nm"></div><div class="rl"></div></div>' });

  const timedScenes = scenes.filter((s) => s.budget).length;
  let lastSpk = null, lastSrc = null, lastStrap = null, lastPg = null;
  const spkStart = {};
  tl.beats.forEach((b) => {
    const sc = scenes[b.scene];
    const key = sc.speaker + '@' + sc.chapter;
    if (!(key in spkStart)) spkStart[key] = b.id;
  });
  const TL_INDEX = (id) => { const x = tl.byId[id]; return x ? x.index : 0; };
  const srcOf = (b) => { const v = b.def.src !== undefined ? b.def.src : scenes[b.scene].src || ''; return PRINT ? v : shortSrc(v); };
  const paper = C.paper;

  // essay-space rectangle of a DOM element (the stage may be scaled by the player)
  const box = (el) => {
    const L0 = layer.getBoundingClientRect();
    const k = L0.width / 1920 || 1;
    const r = el.getBoundingClientRect();
    return { x: (r.left - L0.left) / k, y: (r.top - L0.top) / k, w: r.width / k, h: r.height / k };
  };

  function update(T) {
    const b = T.beat;
    const sc = scenes[b.scene];
    const hudOn = b.def.hud !== false && sc.hud !== false;
    const prev = tl.beats[b.index - 1];
    const prevOn = prev ? prev.def.hud !== false && scenes[prev.scene].hud !== false : false;
    const a = hudOn ? (prevOn ? 1 : T.P(b.id, 0.5, 1)) : prevOn ? 1 - T.P(b.id, 0, 0.3) : 0;
    layer.style.opacity = String(a);
    layer.style.visibility = a > 0.002 ? 'visible' : 'hidden';

    // ---- chapter nav
    const curIdx = chs.indexOf(sc.chapter);
    let flyItem = null;
    items.forEach((it) => {
      const io = ease.inOut;
      const off = it.next ? T.P(it.next.id, 0.12, 0.6, io) : 0;
      const act = T.P(it.fb.id, 0.12, 0.6, io) * (1 - off);
      const ex = (it.hub ? T.P(it.expBeat.id, 0.1, 0.62, io) : T.P(it.fb.id, 0.15, 0.7, io)) * (1 - T.P(it.next ? it.next.id : it.fb.id, 0.08, 0.55, io) * (it.next ? 1 : 0));
      const past = it.i < curIdx || (it.i === curIdx && off > 0);
      it.el.style.background = `rgba(23,32,43,${(0.94 * act).toFixed(3)})`;
      const base = past ? C.ink3 : C.ink4;
      it.el.style.color = mix(base, paper, act);
      it.gs.style.gridTemplateColumns = `${(1 - ex).toFixed(4)}fr`;
      it.gs.style.opacity = String(clamp(1 - ex * 1.6));
      it.gq.style.gridTemplateColumns = `${ex.toFixed(4)}fr`;
      // the question fades in as it lands (on hub chapters the flying title brings it)
      const land = it.hub ? smooth(0.72, 0.98, T.L(it.expBeat.id, 0, 0.62)) * (1 - off) : clamp(ex * 1.4 - 0.4);
      it.q.style.opacity = String(land);
      if (it.nb) {
        const filled = Math.max(act, past ? 1 : 0);
        it.nb.style.background = filled > 0.01 ? mix(C.paper, C.amber, filled) : 'transparent';
        it.nb.style.borderColor = mix(base, C.amber, Math.max(act, past ? 1 : 0));
        it.nb.style.color = filled > 0.5 ? '#fff' : base;
      }
      // progress inside the current chapter
      let frac = 0;
      if (b.index >= it.fb.index && b.index < it.fb.index + it.count) frac = (b.index - it.fb.index + clamp((T.t - b.start) / b.dur)) / it.count;
      it.pb.style.transform = `scaleX(${frac.toFixed(4)})`;
      it.pb.style.opacity = String(act);
      if (it.hub && T.started(it.expBeat.id) && T.L(it.expBeat.id, 0, 0.62) < 1 && b.index === it.expBeat.index) flyItem = it;
    });
    // ---- map title flying into its pill
    if (flyItem) {
      const it = flyItem;
      if (flyFor !== it.c) { flyer.innerHTML = CHAPTERS[it.c].q; flyFor = it.c; }
      const u = T.L(it.expBeat.id, 0, 0.62);
      const fp = ease.inOut(u);
      vis(flyer, 1);
      const fw = flyer.offsetWidth, fh = flyer.offsetHeight;
      const tgt = box(it.q);
      const fs = parseFloat(getComputedStyle(flyer).fontSize) || 47;
      const S = lerp(1, (parseFloat(getComputedStyle(it.q).fontSize) || 20) / fs, fp);
      const X = lerp(0, tgt.x - 960 + fw / 2, fp);
      const Y = lerp(0, tgt.y + tgt.h / 2 - (fh * S) / 2 - 150, fp);
      flyer.style.transform = `translate(-50%,0) translate(${X.toFixed(2)}px,${Y.toFixed(2)}px) scale(${S.toFixed(4)})`;
      flyer.style.opacity = String(1 - smooth(0.8, 1, u));
      flyer.style.color = mix(C.ink, paper, smooth(0.45, 0.85, u));
      flyer.style.filter = '';
    } else vis(flyer, 0);

    // ---- speaker chip
    const m = member(sc.speaker);
    if (sc.speaker !== lastSpk) {
      spk.querySelector('.nm').textContent = m.name || memberLabel(m);
      spk.querySelector('.m').textContent = m.module;
      spk.querySelector('b').textContent = m.no;
      lastSpk = sc.speaker;
    }
    rise(spk, T.P(spkStart[sc.speaker + '@' + sc.chapter], 0.3, 0.9), { dy: -8, blur: 0 });
    // resting state: nav and speaker chip are bright for a chapter's first two
    // beats and when the speaker changes, then settle back so the frame belongs
    // to the content (still readable for "where are we")
    const cur = items[curIdx];
    const since = cur ? b.index - cur.expBeat.index : 9;
    const spkSince = b.index - TL_INDEX(spkStart[sc.speaker + '@' + sc.chapter]);
    const wake = (k) => (k <= 0 ? 1 : k === 1 ? 1 - T.P(b.id, 0.3, 1) : 0);
    const restA = lerp(0.5, 1, Math.max(wake(since), wake(spkSince)));
    nav.style.opacity = restA.toFixed(3);
    spk.style.opacity = String(+spk.style.opacity * restA);

    // ---- source line: fades in when it changes
    const sv = srcOf(b);
    if (sv !== lastSrc) { src.innerHTML = sv; lastSrc = sv; }
    const changed = !prev || srcOf(prev) !== sv;
    fade(src, sv ? (changed ? T.P(b.id, 0.25, 0.75) : 1) : 0);

    // ---- scene counter (for the presenter's "number + Enter" jumps)
    const pgv = sc.budget ? `${String(sc._timedIndex).padStart(2, '0')} / ${timedScenes}` : '';
    if (pgv !== lastPg) { pg.textContent = pgv; lastPg = pgv; }
    fade(pg, pgv ? 1 : 0);

    // ---- progress bar (by beats)
    const prog = (b.index + clamp((T.t - b.start) / b.dur)) / tl.beats.length;
    bar.style.transform = `scaleX(${prog.toFixed(5)})`;

    // ---- name strap at hand-offs (text is set from the strap beat, not from the last one rendered)
    let sid = b.def.strap, sp;
    if (sid) {
      const next = tl.beats[b.index + 1];
      sp = T.P(b.id, 0.55, 0.95) * (next ? 1 - T.P(next.id, 0, 0.25) : 1);
    } else if (prev && prev.def.strap) {
      sid = prev.def.strap;
      sp = 1 - T.P(b.id, 0, 0.25);
    } else sp = 0;
    if (sid && sid !== lastStrap) {
      const mm = member(sid);
      strap.querySelector('.no').textContent = mm.no;
      strap.querySelector('.nm').innerHTML = `${memberLabel(mm)}${mm.name ? L('　', ' · ') + mm.name : `<i>${L('姓名', 'name')}</i>`}`;
      strap.querySelector('.rl').innerHTML = L(`${mm.module} · 负责${mm.part}<br>收集案例 <b>${mm.cases}</b> · 核查证据 <b>${mm.checked}</b>`, `${mm.module} · presents ${mm.part}<br>Cases <b>${mm.cases}</b> · Evidence checked <b>${mm.checked}</b>`);
      lastStrap = sid;
    }
    rise(strap, sp, { dx: -30, dy: 0, blur: 0 });
  }
  return { update };
}
