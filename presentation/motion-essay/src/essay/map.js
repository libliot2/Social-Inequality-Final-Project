// The evidence map: one road, five gates. It is the spine of the film.
// It grows out of the status-attainment diagram (the "education" box opened
// up), shrinks to a progress road at the bottom of the screen while a chapter
// plays, opens full-screen at every chapter hand-off (pinning what the last
// chapter found and asking which arrow of the model the chapter tests), shows
// the full evidence board, and finally shrinks back into the education box of
// the same model for the conclusions.
import { h, s, clamp, lerp, ease, smooth, I, zoomAt, compose, apply, css, lerpView, draw } from './core.js';
import { put, rise, svis } from './fx.js';
import { L, EN } from './lang.js';
import { CHAPTERS } from './team.js';

export const ROAD_Y = 560;
export const START_X = 150;
export const END_X = 1780;
export const GATES = [
  { key: 'will', name: L('意愿', 'Aspire'), no: '01', x: 400 },
  { key: 'prep', name: L('准备', 'Prepare'), no: '02', x: 680 },
  { key: 'apply', name: L('申请', 'Apply'), no: '03', x: 960 },
  { key: 'offer', name: L('offer', 'Offer'), no: '04', x: 1240 },
  { key: 'enroll', name: L('入学', 'Enroll'), no: '05', x: 1520 },
];
const GX = Object.fromEntries(GATES.map((g) => [g.key, g.x]));
GX.start = START_X; GX.end = END_X;

export const LAYOUT = {
  full: I,
  top: { a: 0.9, e: 96, f: 300 - 0.9 * ROAD_Y },
  hud: { a: 0.34, e: 960 * 0.66, f: 1034 - 0.34 * ROAD_Y },
  road: I,
  board: { a: 0.8, e: 192, f: 392 - 0.8 * ROAD_Y },
  model: { a: 0.4, e: 960 - 0.4 * 965, f: 400 - 0.4 * ROAD_Y }, // the road inside the "education" box of the finale model
};
const SMALL = (mode) => mode === 'hud' || mode === 'model'; // modes that use the compact labels
// screen position of a gate (on the road line) in a layout
export const gateXY = (key, layout = 'full') => apply(LAYOUT[layout], GX[key], ROAD_Y);

// dive/pull timing shared with the scenes that zoom in and out of the map
export const DIVE_END = 0.7; // the zoom part of a dive beat ends here; the hud fades in afterwards
export const PULL_START = 0.18; // the hud fades out first; the zoom-out starts here
export const diveP = (p) => clamp(p / DIVE_END);
export const pullP = (p) => ease.inOut(clamp((p - PULL_START) / (1 - PULL_START)));

// map choreography
const KEYS = [
  { beat: 'wz', a: 0.05, b: 0.95, to: 'full', via: 'emerge', F: [960, 445], k: 4.2 },
  { beat: 't1', to: 'top' },
  { beat: 'a1', to: 'hud', via: 'dive', F: 'offer', k: 6 },
  { beat: 'm0', to: 'full', via: 'pull', F: 'apply', k: 5 },
  { beat: 'm1', to: 'hud', via: 'dive', F: 'prep', k: 6 },
  { beat: 'k1', to: 'road' },
  { beat: 's0', to: 'full' },
  { beat: 's1', to: 'hud', via: 'dive', F: 'will', k: 6 },
  { beat: 'g0', to: 'full', via: 'pull', F: 'will', k: 5 },
  { beat: 'g1', to: 'hud', via: 'dive', F: 'offer', k: 6 },
  { beat: 'i0', to: 'full', via: 'pull', F: 'offer', k: 5 },
  { beat: 'i1', to: 'hud', via: 'line' },
  { beat: 'x1', to: 'hidden', b: 0.4 },
  { beat: 'z1', to: 'board', via: 'pull', F: 'apply', k: 2.6 },
  { beat: 'z2', to: 'model', b: 0.6 },
  { beat: 'c1', to: 'hidden', b: 0.5 },
];

// chapter scope bands (also used as "you are here" on the progress road)
const BANDS = [
  { from: 'a1', to: 'm0', g: ['apply', 'enroll'], hub: null },
  { from: 'm0', to: 's0', g: ['prep', 'enroll'], hub: 'm0', no: 2,
    ask: L('出身会不会经由<b>家庭的钱</b>，从“准备”到“入学”重新起作用？', 'Does origin re-enter through <b>family money</b>, from “prepare” to “enroll”?'),
    concept: L('经济资本', 'Economic capital'),
    lh: L('签证要我证明账上<b>现在</b>就有钱……我的存款：一本翻烂的单词书。', 'The visa wants proof the money is in my account <b>now</b>. My savings: one dog-eared vocabulary book.') },
  { from: 's0', to: 'g0', g: ['will', 'apply'], hub: 's0', no: 3,
    ask: L('出身会不会经由<b>认识谁、知道什么</b>，影响“意愿”到“申请”？', 'Does origin shape “aspire” to “apply” through <b>who and what you know</b>?'),
    concept: L('社会资本 · 文化资本', 'Social · cultural capital'),
    lh: L('学长说“去问中介”，学姐说“千万别问中介”……那我问谁？', 'One senior says “ask an agent.” Another says “never ask an agent.” So… who do I ask?') },
  { from: 'g0', to: 'i0', g: ['prep', 'offer'], hub: 'g0', no: 4,
    ask: L('到了 offer：看的是<b>成绩（后致）</b>，还是<b>出身（先赋）</b>？', 'At the offer gate: is it <b>merit (achieved)</b> or <b>origin (ascribed)</b>?'),
    concept: L('先赋与后致 · 人力资本', 'Ascribed vs achieved · human capital'),
    lh: L('GPA 我卷到了。可申请表上“海外交流经历”那一栏……空着。', 'My GPA is fine. The “overseas exchange” box on the form, though… is empty.') },
  { from: 'i0', to: 'x1', g: ['prep', 'prep'], hub: 'i0', no: 5,
    ask: L('学校的资助，能不能<b>截断</b>这些箭头？', 'Can university aid <b>cut</b> these arrows?'),
    concept: L('制度与机会结构', 'Institutions & opportunity structure'),
    lh: L('学校说交流资助“回国后发放”——那出发前的机票钱，先找谁借？', 'The school says exchange aid is paid “after you return.” So who lends me the plane fare?') },
];

// beats where the map opens full-screen for a chapter hand-off (the HUD nav
// flies the chapter title from here into its pill on the following beat)
export const HUB_BEATS = BANDS.filter((b) => b.hub).map((b) => b.hub);

// evidence pins (above the road) and case pins (below)
const PINS = [
  { id: 'e76', gate: 'apply', lvl: 0, up: true, tag: 'E76–E79', txt: L('分化前置在申请与录取', 'Front-loaded: apply & admit'), show: 'm0', tier: 1, dx: EN ? -20 : 0 },
  { id: 'e51', gate: 'offer', lvl: 0, up: true, tag: 'E51', txt: L('offer 向优势家庭集中', 'Offers skew advantaged'), show: 'm0', tier: 1, dx: EN ? 76 : 0 },
  { id: 'e70', gate: 'prep', lvl: EN ? 1 : 0, up: true, tag: 'E70–E73', txt: L('一次备齐 · 家庭出资', 'Up-front · family-paid'), show: 's0', tier: 2 },
  { id: 'c23', gate: 'prep', lvl: EN ? 1 : 0, up: false, tag: 'C002 · C003', txt: L('前期投入', 'Early spending'), show: 's0', dx: EN ? -16 : -40, kase: true },
  { id: 'c29', gate: 'offer', lvl: 0, up: false, tag: 'C029', txt: L('录取后搁置', 'Offer on hold'), show: 's0', kase: true },
  { id: 'c22', gate: 'enroll', lvl: 0, up: false, tag: 'C022–C026', txt: L('借债与积蓄', 'Debt & savings'), show: 's0', dx: EN ? -24 : 0, kase: true },
  { id: 'e83', gate: 'will', lvl: 0, up: true, tag: 'E83–E85', txt: L('可接触 ≠ 可动员', 'Reachable ≠ usable'), show: 'g0', tier: 2 },
  { id: 'c05', gate: 'will', lvl: 0, up: false, tag: 'C005 · C030–C032', txt: L('同伴与分流', 'Peers & sorting'), show: 'g0', dx: EN ? -20 : 0, kase: true },
  { id: 'e20', gate: 'offer', lvl: 1, up: true, tag: 'E20 · E61', txt: L('成绩与家庭并存', 'Merit & family coexist'), show: 'i0', tier: 1, dx: EN ? 40 : 0 },
  { id: 'e115', gate: 'start', lvl: 1, up: true, tag: 'E115 · E117 · E118', txt: L('成绩被提前浇灌', 'Merit shaped upstream'), show: 'i0', tier: 2, dx: EN ? 90 : 70 },
  { id: 'c27', gate: 'enroll', lvl: 1, up: false, tag: 'C027', txt: L('借款 + 兼职', 'Loans + part-time'), show: 'i0', dx: EN ? -50 : 0, kase: true },
  { id: 'e92', gate: 'prep', lvl: EN ? 2 : 1, up: true, tag: 'E92 · E109 · E102', txt: L('资助出发后才到', 'Aid arrives after departure'), show: 'z1', tier: 2 },
  { id: 'c01', gate: 'end', lvl: EN ? 1 : 0, up: false, tag: 'C001', txt: L('全额资助 + 持续支持', 'Full funding + support'), show: 'z1', kase: true, dx: EN ? -56 : -40 },
  { id: 'tbd', gate: 'end', lvl: 0, up: true, tag: 'EMI ?', txt: L('去哪一档：待检验', 'Which tier? To be tested'), show: 'z4', tbd: true, dx: EN ? -64 : -50 },
];

// S's walk: road to the prep gate, then down the branch to the recommendation track
const S_PATH = [[START_X, ROAD_Y], [GX.prep + 36, ROAD_Y], [GX.prep + 96, ROAD_Y], [GX.prep + 96, 790], [GX.prep + 176, 790]];
function sPoint(u) {
  // u 0..1 along: straight (0..0.62) then quarter-bend (0.62..1)
  if (u <= 0.62) { const k = u / 0.62; return [lerp(S_PATH[0][0], S_PATH[1][0], k), ROAD_Y]; }
  const k = (u - 0.62) / 0.38;
  const P = [S_PATH[1], S_PATH[2], S_PATH[3], S_PATH[4]];
  const v = 1 - k;
  return [v ** 3 * P[0][0] + 3 * v * v * k * P[1][0] + 3 * v * k * k * P[2][0] + k ** 3 * P[3][0], v ** 3 * P[0][1] + 3 * v * v * k * P[1][1] + 3 * v * k * k * P[2][1] + k ** 3 * P[3][1]];
}
const S_D = `M${S_PATH[0]} L${S_PATH[1]} C${S_PATH[2]} ${S_PATH[3]} ${S_PATH[4]}`;

export function createMap(layer, tl) {
  const has = (id) => !!tl.byId[id];
  const KEYS_ = KEYS.filter((k) => has(k.beat));
  const BANDS_ = BANDS.filter((b) => has(b.from));
  const PINS_ = PINS.filter((p) => has(p.show));
  const root = h('div.layer.map');
  layer.append(root);
  const svg = s('svg', { width: 1920, height: 1080, viewBox: '0 0 1920 1080', style: 'position:absolute;left:0;top:0;overflow:visible' });
  root.append(svg);
  const pinLayer = h('div.abs', { style: 'left:0;top:0;width:1920px;height:1080px' });
  root.append(pinLayer);

  // chapter bands
  const bandG = s('g');
  svg.append(bandG);
  const bands = BANDS_.map((b) => {
    const x1 = GX[b.g[0]] - 70, x2 = GX[b.g[1]] + 70;
    const r = s('rect', { x: x1, y: ROAD_Y - 52, width: x2 - x1, height: 104, rx: 52, fill: '#F2DDB6', opacity: 0 });
    bandG.append(r);
    return { ...b, r, x1, x2 };
  });

  // road
  svg.append(s('line', { x1: START_X, y1: ROAD_Y, x2: END_X, y2: ROAD_Y, stroke: '#E2D9C6', 'stroke-width': 34, 'stroke-linecap': 'round' }));
  svg.append(s('line', { x1: START_X + 40, y1: ROAD_Y, x2: END_X - 20, y2: ROAD_Y, stroke: '#17202B', 'stroke-width': 3, 'stroke-dasharray': '2 0' }));
  const ticks = s('g', { opacity: 0.35 });
  for (let x = START_X + 60; x < END_X - 20; x += 28) ticks.append(s('line', { x1: x, y1: ROAD_Y - 9, x2: x, y2: ROAD_Y + 9, stroke: '#17202B', 'stroke-width': 1 }));
  svg.append(ticks);

  // S branch (drawn from k3 on) and S marker
  const sBranch = s('path', { d: `M${S_PATH[1]} C${S_PATH[2]} ${S_PATH[3]} ${S_PATH[4]}`, pathLength: 1, fill: 'none', stroke: '#838A94', 'stroke-width': 3, 'stroke-dasharray': '1 1' });
  const sRed = s('path', { d: S_D, pathLength: 1, fill: 'none', stroke: '#B4412E', 'stroke-width': 5, 'stroke-linecap': 'round' });
  const sLbl = s('text', { x: S_PATH[4][0] + 24, y: S_PATH[4][1] + 8, 'font-size': 22, fill: '#333D4A', 'font-weight': 500 });
  sLbl.textContent = L('本校推免', 'Home-school place');
  svg.append(sBranch, sRed, sLbl);

  // start gate (the elite university) and the end flag
  const start = s('g', { fill: '#17202B' }, [
    s('path', { d: `M${START_X - 56},${ROAD_Y - 112} L${START_X + 56},${ROAD_Y - 112} L${START_X + 44},${ROAD_Y - 130} L${START_X - 44},${ROAD_Y - 130}Z` }),
    s('rect', { x: START_X - 48, y: ROAD_Y - 108, width: 96, height: 10 }),
    s('rect', { x: START_X - 40, y: ROAD_Y - 96, width: 14, height: 140 }),
    s('rect', { x: START_X + 26, y: ROAD_Y - 96, width: 14, height: 140 }),
  ]);
  const startLbl = s('text', { x: START_X, y: ROAD_Y + 92, 'text-anchor': 'middle', class: 'gname', style: 'font-size:26px' });
  startLbl.textContent = L('精英高校', 'Elite university');
  const endG = s('g', {}, [
    s('line', { x1: END_X, y1: ROAD_Y + 20, x2: END_X, y2: ROAD_Y - 130, stroke: '#17202B', 'stroke-width': 4 }),
    s('path', { d: `M${END_X},${ROAD_Y - 130} L${END_X + 58},${ROAD_Y - 112} L${END_X},${ROAD_Y - 94}Z`, fill: '#C27A12' }),
  ]);
  const endLbl = s('text', { x: END_X, y: ROAD_Y + 92, 'text-anchor': 'middle', class: 'gname', style: 'font-size:26px' });
  endLbl.textContent = L('海外深造', 'Study abroad');
  svg.append(start, startLbl, endG, endLbl);

  // gates
  const gates = GATES.map((g) => {
    const x = g.x;
    const grp = s('g', {}, [
      s('rect', { x: x - 34, y: ROAD_Y - 64, width: 8, height: 118, fill: '#17202B' }),
      s('rect', { x: x + 26, y: ROAD_Y - 64, width: 8, height: 118, fill: '#17202B' }),
      s('rect', { x: x - 46, y: ROAD_Y - 74, width: 92, height: 12, rx: 2, fill: '#17202B' }),
    ]);
    const name = s('text', { x, y: ROAD_Y - 100, 'text-anchor': 'middle', class: 'gname' });
    name.textContent = g.name;
    const no = s('text', { x, y: ROAD_Y + 90, 'text-anchor': 'middle', class: 'gno' });
    no.textContent = `GATE ${g.no}`;
    const hud = s('text', { x, y: ROAD_Y - 96, 'text-anchor': 'middle', class: 'hudname', opacity: 0 });
    hud.textContent = g.name;
    svg.append(grp, name, no, hud);
    return { ...g, grp, name, no, hud };
  });
  const hudStart = s('text', { x: START_X, y: ROAD_Y + 110, 'text-anchor': 'middle', class: 'hudname', opacity: 0 });
  hudStart.textContent = L('校门', 'Gate');
  const hudEnd = s('text', { x: END_X, y: ROAD_Y + 110, 'text-anchor': 'middle', class: 'hudname', opacity: 0 });
  hudEnd.textContent = L('海外', 'Abroad');
  svg.append(hudStart, hudEnd);

  // S dot
  const sDot = s('g', {}, [s('circle', { r: 11, fill: '#17202B' }), s('circle', { r: 19, fill: 'none', stroke: '#17202B', 'stroke-width': 2.5 })]);
  const sTag = s('text', { x: 0, y: -30, 'text-anchor': 'middle', style: 'font:500 18px var(--mono);letter-spacing:.06em', fill: '#17202B' });
  sTag.textContent = 'S';
  sDot.append(sTag);
  svg.append(sDot);

  // pins
  const connG = s('g');
  svg.append(connG);
  const pins = PINS_.map((p) => {
    const gx = GX[p.gate] + (p.dx || 0);
    const y = p.up ? ROAD_Y - 150 - p.lvl * 56 : ROAD_Y + 116 + p.lvl * 56;
    const el = put(pinLayer, `div.pin${p.kase ? '.case' : ''}${p.tbd ? '.tbd' : ''}`, { x: gx, y, anchor: p.up ? 'bc' : 'tc', html: `<i>${p.tag}</i>${p.txt}` });
    const conn = s('line', { x1: GX[p.gate], y1: p.up ? y : ROAD_Y + 40, x2: GX[p.gate], y2: p.up ? ROAD_Y - 76 : y, stroke: p.kase ? '#1D5966' : '#17202B', 'stroke-width': 1.5, 'stroke-dasharray': p.tbd ? '4 5' : '0', opacity: 0 });
    connG.append(conn);
    return { ...p, el, conn };
  });

  // chapter title shown at each hand-off
  // chapter card: a large faint numeral behind a big question
  const cnum = put(root, 'div.ghostN.cnum', { x: 960, y: 206, anchor: 'cc' });
  const ctitle = put(root, 'div.st.xl', { x: 960, y: 150, anchor: 'tc', style: 'text-align:center;white-space:nowrap' });
  const ckick = put(root, 'div.kick', { x: 960, y: 112, anchor: 'tc' });
  const cask = put(root, 'div', { x: 960, y: 262, anchor: 'tc', style: `white-space:nowrap;font:400 ${EN ? 21 : 23}px/1.3 var(--sans);color:#333D4A` });
  // Li Hua (fictional) leaves a note at every hand-off: the chapter question in a student's words
  const lhNote = put(root, 'div', { x: EN ? 1468 : 1450, y: EN ? 804 : 784, w: 372, rot: 1.6, style: 'background:#F6E8A6;border-radius:3px;box-shadow:0 18px 30px -18px rgba(60,45,10,.55),0 1px 2px rgba(60,45,10,.15);padding:18px 22px 14px' });
  lhNote.innerHTML = `<div class="tape" style="left:128px;top:-13px;transform:rotate(-4deg);width:110px;height:26px"></div>
    <div style="font:500 15px/1 var(--mono);letter-spacing:.14em;color:#8A6A10">${L('李华的小纸条', 'A NOTE FROM LI HUA')}</div>
    <div class="lht" style="font:${EN ? 'italic ' : ''}400 ${EN ? 21 : 25}px/1.42 var(--hand);color:#2B2A26;margin-top:10px;white-space:normal"></div>
    <div style="font:400 15px/1 var(--mono);color:#8A6A10;margin-top:10px;text-align:right">${L('— 李华（虚构人物）', '— Li Hua (fictional)')}</div>`;
  const lhText = lhNote.querySelector('.lht');

  let lastTitle = -1;
  function layoutAt(T) {
    // find active key
    let k = -1;
    for (let i = KEYS_.length - 1; i >= 0; i--) if (T.started(KEYS_[i].beat)) { k = i; break; }
    if (k < 0) return { m: I, alpha: 0, hudW: 0, mode: 'hidden', p: 1 };
    const key = KEYS_[k];
    const prevMode = k > 0 ? KEYS_[k - 1].to : 'hidden';
    const p = T.L(key.beat, key.a ?? 0, key.b ?? 1);
    const from = LAYOUT[prevMode] || I, to = LAYOUT[key.to] || I;
    const aFrom = prevMode === 'hidden' ? 0 : 1, aTo = key.to === 'hidden' ? 0 : 1;
    const hudFrom = SMALL(prevMode) ? 1 : 0, hudTo = SMALL(key.to) ? 1 : 0;
    if (key.via === 'dive') {
      const F = apply(from, GX[key.F], ROAD_Y);
      if (p < DIVE_END) return { m: compose(zoomAt(F, key.k ** ease.inOut(diveP(p))), from), alpha: 1 - smooth(0.25, 0.62, p), hudW: hudFrom, mode: prevMode, p };
      return { m: to, alpha: smooth(DIVE_END + 0.06, 1, p), hudW: 1, mode: key.to, p };
    }
    if (key.via === 'pull') {
      if (p < PULL_START) return { m: from, alpha: 1 - smooth(0, PULL_START, p), hudW: hudFrom, mode: prevMode, p };
      const F = apply(to, GX[key.F], ROAD_Y);
      const q = pullP(p);
      return { m: compose(zoomAt(F, key.k ** (1 - q)), to), alpha: smooth(PULL_START, 0.55, p), hudW: 0, mode: key.to, p };
    }
    if (key.via === 'emerge') {
      const q = ease.inOut(p);
      return { m: zoomAt(key.F, key.k ** (q - 1)), alpha: smooth(0, 0.35, p), hudW: 0, mode: key.to, p };
    }
    if (key.via === 'line') {
      if (p < 0.7) return { m: from, alpha: 1 - smooth(0.05, 0.5, p), hudW: 0, mode: prevMode, p };
      return { m: to, alpha: smooth(0.75, 1, p), hudW: 1, mode: key.to, p };
    }
    const q = ease.inOut(p);
    return { m: lerpView(from, to, q), alpha: lerp(aFrom, aTo, q), hudW: lerp(hudFrom, hudTo, q), mode: q < 0.5 ? prevMode : key.to, p };
  }

  const state = { m: I, alpha: 0, hudW: 0, mode: 'hidden' };

  function update(T) {
    const Lo = layoutAt(T);
    Object.assign(state, Lo);
    root.style.visibility = Lo.alpha > 0.002 ? 'visible' : 'hidden';
    if (Lo.alpha <= 0.002) { root.style.opacity = '0'; return; } // opacity hides children that set their own visibility
    root.style.transform = css(Lo.m);
    root.style.opacity = String(Lo.alpha);
    const w = Lo.hudW;
    // full labels vs hud labels
    gates.forEach((g) => { g.name.style.opacity = String(1 - w); g.no.style.opacity = String(1 - w); g.hud.style.opacity = String(w); });
    startLbl.style.opacity = endLbl.style.opacity = String(1 - w);
    hudStart.style.opacity = hudEnd.style.opacity = String(w);
    ticks.style.opacity = String(0.35 * (1 - w));
    // pins: only in full / top / board views
    const pinMode = Lo.mode === 'full' || Lo.mode === 'top' || Lo.mode === 'board' || Lo.mode === 'model' ? 1 : 0;
    const showPins = pinMode * (1 - w);
    const st = (id) => has(id) && T.started(id);
    const tier = st('z2') ? (st('z3') ? (st('z4') ? 3 : 2) : 1) : 0;
    pins.forEach((p, i) => {
      const v = T.P(p.show, 0.45 + (i % 3) * 0.08, 0.85 + (i % 3) * 0.05, ease.out) * showPins;
      rise(p.el, v, { dy: p.up ? -14 : 14, blur: 3 });
      p.conn.style.opacity = String(v * 0.6);
      const lit = (tier === 1 && p.tier === 1) || (tier === 2 && p.tier === 2) || (tier === 3 && p.tbd);
      p.el.classList.toggle('glow', lit);
      if (tier >= 1 && !lit && !st('z5')) p.el.style.opacity = String(v * 0.45);
    });
    // chapter bands
    bands.forEach((b) => {
      const outP = has(b.to) ? T.P(b.to, 0, 0.25) : 0;
      let v = T.P(b.from, 0.5, 1) * (1 - outP);
      if (b.hub === null) v = T.P(b.from, 0.75, 1) * (1 - outP);
      b.r.setAttribute('opacity', (v * (0.45 + 0.4 * w)).toFixed(3));
    });
    // chapter title at a hand-off beat
    let hub = null;
    for (const b of bands) if (b.hub && T.started(b.hub)) hub = b;
    const nx = hub ? nextOf(hub.hub) : null;
    // the title hands over to the HUD flyer the moment the next beat starts
    const tv = hub ? T.P(hub.hub, 0.45, 0.85) * (nx !== hub.hub && T.started(nx) ? 0 : 1) : 0;
    if (hub && hub.no !== lastTitle) {
      ctitle.innerHTML = CHAPTERS[`c${hub.no}`].q;
      ckick.innerHTML = L(`CHAPTER 0${hub.no} · 第${'一二三四五'[hub.no - 1]}章`, `CHAPTER 0${hub.no}`);
      cask.innerHTML = `<span style="font:500 17px/1 var(--mono);letter-spacing:.14em;color:#9A5F0C;margin-right:14px">${L('地位获得模型 · 本章追问', 'STATUS ATTAINMENT · THIS CHAPTER ASKS')}</span>${hub.ask}<span class="chip amber" style="font-size:18px;margin-left:16px;padding:5px 12px">${hub.concept}</span>`;
      lhText.innerHTML = hub.lh || '';
      cnum.dataset.n = '0' + hub.no;
      lastTitle = hub.no;
    }
    rise(cnum, hub ? T.P(hub.hub, 0.3, 0.9) * (nx !== hub.hub ? 1 - T.P(nx, 0, 0.3) : 1) : 0, { dy: 40, blur: 12, s0: 1.08 });
    rise(ctitle, tv, { dy: 16 });
    rise(ckick, tv, { dy: 10, blur: 0 });
    rise(cask, hub ? T.P(hub.hub, 0.6, 0.95) * (nx !== hub.hub ? 1 - T.P(nx, 0, 0.3) : 1) : 0, { dy: 8, blur: 0 });
    rise(lhNote, hub ? T.P(hub.hub, 0.72, 1) * (nx !== hub.hub ? 1 - T.P(nx, 0, 0.25) : 1) : 0, { dy: 26, blur: 0, s0: 0.92 });
    // S: walks during k3, then stays; red trail at the end
    const hasK3 = has('k3');
    const walk = hasK3 ? T.P('k3', 0.05, 0.95, ease.inOut) : 0;
    const sv = st('k3') ? 1 : 0;
    sDot.style.visibility = sv && w < 0.99 ? 'visible' : 'hidden';
    sDot.style.opacity = String(1 - w);
    sBranch.style.opacity = String(1 - w);
    if (sv) { const [x, y] = sPoint(walk); sDot.setAttribute('transform', `translate(${x},${y})`); }
    draw(sBranch, hasK3 ? T.P('k3', 0.45, 1) : 0);
    sBranch.style.visibility = sv ? 'visible' : 'hidden';
    sLbl.style.opacity = String((hasK3 ? T.P('k3', 0.7, 1) : 0) * (1 - w));
    draw(sRed, has('z1') ? T.P('z1', 0.5, 1, ease.inOut) : 0);
    sRed.style.visibility = st('z1') ? 'visible' : 'hidden';
    sRed.style.opacity = String(1 - w);
  }

  const nextIdx = {};
  function nextOf(id) {
    if (nextIdx[id]) return nextIdx[id];
    return id;
  }
  return {
    update,
    state,
    // map beat -> following beat id (filled by the engine once the timeline exists)
    setNext(fn) { BANDS_.forEach((b) => { if (b.hub) nextIdx[b.hub] = fn(b.hub); }); },
  };
}
