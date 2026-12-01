// 序章 · 为什么值得问（规模 → 研究问题 → 地位获得模型放大成五道关口 → 三个课堂概念）与分工
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, draw, path, line, rect, text, arrow, count,
  C, ease, clamp, lerp, smooth, I, zoomAt, compose, form, slot, note, win, gateXY, GATES, E, cells, diveOuter, DIVE_END, diveP,
} from './kit.js';
import { CROWD } from './open.js';
import { TEAM, GROUP_TASKS } from '../team.js';

const GRID = (x0, y0, n, hiN, i) => {
  const c = i % 10, r = Math.floor(i / 10);
  return { x: x0 + c * 34, y: y0 + r * 34, r: 13, sq: 1, c: i < hiN ? 'ink' : '#D9D3C8' };
};

export const why = {
  id: 'why', chapter: 'pro', speaker: 'M1', budget: 70,
  src: '',
  beats: [
    { id: 'w1', dur: 2.8, strap: 'M1', src: '<b>E80</b> 清华大学 2024 届本科毕业生出国（境）深造 18.4%（校方发布）· <b>E82</b> 北京交通大学 2024 届就业质量年度报告：625 / 3,840', note: '我是成员 1。为什么值得问？海外深造已是精英高校的主要去向之一：清华 2024 届本科 18.4% 出国（境）深造；北交大是 625 / 3,840，16.28%。注意，这是总体比例，还没按家庭背景拆开。' },
    { id: 'w2', dur: 2.0, src: '研究问题 · 研究对象：中国精英高校本科生及毕业生', note: '所以我们的核心问题是：即使学生已经进入中国的精英高校，家庭社会经济背景是否、以及如何继续影响海外深造的机会？' },
    { id: 'w3', dur: 3.2, pdf: true, src: '课程概念 · 地位获得模型：Blau &amp; Duncan (1967)，The American Occupational Structure · UCUG3801 Lecture 4 pp.3–5', note: '我们用课上的地位获得模型做骨架。Blau 和 Duncan 把父亲的教育和职业看作“先赋”的出身，把本人教育、第一份和现在的职业看作“后致”的成就。出身可以经过教育间接影响地位——琥珀色；也可以绕过教育直接起作用——灰色。所以模型追问的是：教育在传递出身优势，还是在打破它？' },
    { id: 'wq', dur: 2.8, src: '课程概念 · Wisconsin 模型（Sewell 等）：在出身与教育之间加入学业成绩、重要他人、教育抱负 · UCUG3801 Lecture 4 pp.8–9', note: '威斯康星模型在中间加了一层：成绩、父母老师这些“重要他人”、自己的抱负，对应我们后面的“意愿”和“准备”。我们的问题落在“本人教育”这一格：都考进了精英高校，起点看似一样了——出身的箭头会停在校门口吗？' },
    { id: 'wz', dur: 2.6, src: '课程概念 · 地位获得模型 → 本研究把“本人教育”拆成五个教育转折点', note: '我们把“本人教育”这一格放大，拆成五道关口：意愿、准备、申请、offer、入学。接下来每一章都在检验同一件事：出身的箭头，会从哪一道门重新进来。这条路会贯穿全场。' },
    { id: 'w4', dur: 2.2, src: '课程概念 · Lecture 4–5：人力资本（Becker）、社会资本（Lin）、文化资本（Bourdieu）；有效维持的不平等 EMI（Lucas）', note: '贯穿全场的是三个课堂概念：地位获得模型是骨架，告诉我们看哪几道关口；人力、社会、文化资本是引擎，解释资源怎么跨过校门继续起作用；教育不平等，特别是 EMI，是我们的标尺——不只问能不能出国，还问去哪一档。' },
  ],
  redline: '18.4% 是清华总体比例，不分家庭背景；不能说“18.4% 的富家学生”。模型是分析框架，不是我们已经证实的因果路径。',
  mount(ctx) {
    const { back, front, dots } = ctx;
    const B = h('div.layer'), F = h('div.layer');
    back.append(B); front.append(F);
    const st = slot(F, [
      ['w1', '海外深造，已经是精英高校的<mark>主要去向之一</mark>'],
      ['w2', ''],
      ['w3', '地位获得模型：出身怎样<mark>变成地位</mark>'],
      ['wq', '我们的追问：出身的箭头，会<mark>停在校门口</mark>吗？'],
      ['wz', '把“本人教育”这一格，放大成<mark>五道关口</mark>', { a: 0.72, b: 1 }],
      ['w4', '三个课堂概念：<mark>骨架</mark> · <mark>引擎</mark> · <mark>标尺</mark>'],
    ]);
    // w1 grids
    const crowd = dots.group('crowd', CROWD);
    const gridF = form(CROWD, (i) => {
      if (i < 100) return GRID(250, 300, 100, Math.round(E.E80.tsinghuaAbroad2024), i);
      if (i < 200) return GRID(780, 300, 100, Math.round(E.E82.bjtuPct), i - 100);
      return { x: 960 + ((i * 37) % 600) - 300, y: 980, r: 2, a: 0, c: 'ink' };
    });
    crowd.key('w1', gridF, { a: 0, b: 0.7, stagger: 0.45, order: 'x', arc: 50 })
      .key('w2', 'fade', { a: 0, b: 0.35, stagger: 0.5 });
    const l1 = put(F, 'div.lbl', { x: 250, y: 248, html: '清华大学 · 2024 届本科' });
    const l2 = put(F, 'div.lbl', { x: 780, y: 248, html: '北京交通大学 · 2024 届本科' });
    const n1 = put(F, 'div.num', { x: 244, y: 650, html: '18.4%', style: 'font-size:84px' });
    const n2 = put(F, 'div.num', { x: 774, y: 650, html: '16.28%', style: 'font-size:84px' });
    const s1 = put(F, 'div.lbl.s', { x: 250, y: 748, html: '出国（境）深造 · 每格 ≈ 1%' });
    const s2 = put(F, 'div.lbl.s', { x: 780, y: 748, html: '625 / 3,840 名本科毕业生' });
    const hn = put(F, 'div.hand', { x: 1290, y: 420, html: '这是总体比例——' });
    const hn2 = put(F, 'div.hand', { x: 1290, y: 468, html: '还没有按家庭背景拆开' });
    const hnArr = arrow(svgLayer(F), 1280, 500, 1140, 560, { bend: -0.3 });

    // w2 question
    const qk = put(F, 'div.kick', { x: 960, y: 300, anchor: 'tc', html: 'RESEARCH QUESTION · <b>研究问题</b>' });
    const q = put(F, 'div.st.xl', { x: 960, y: 350, w: 1560, anchor: 'tc', style: 'text-align:center', html: '即使已经进入<em>精英高校</em>，<br><span class="tq">家庭社会经济背景</span>如何影响<mark>海外深造的机会</mark>？' });
    const qe = put(F, 'div.small', { x: 960, y: 560, w: 1300, anchor: 'tc', style: 'text-align:center;font-family:var(--mono);font-size:17px', html: 'How does family socioeconomic background shape students’ access to overseas postgraduate education, even after they have entered elite Chinese universities?' });

    // w3–wz: the status-attainment model, held on screen, then the zoom into "education"
    const BD = h('div.layer');
    F.append(BD);
    const bsv = svgLayer(BD);
    const node = (cx, cy, w, hh, label, sub, strong) => {
      const r = rect(bsv, cx - w / 2, cy - hh / 2, w, hh, { rx: 10, fill: strong ? '#17202B' : '#FBF8F2', stroke: '#17202B', 'stroke-width': 2, pathLength: 1 });
      const t = put(BD, 'div', { x: cx, y: cy, anchor: 'cc', html: `<div style="font:700 ${strong ? 36 : 28}px/1.1 var(--serif);color:${strong ? '#F3EEE4' : '#17202B'};text-align:center;white-space:nowrap">${label}</div>${sub ? `<div style="font:400 17px/1.3 var(--mono);color:${strong ? '#F0B95A' : '#6A7380'};text-align:center;margin-top:6px;letter-spacing:.06em">${sub}</div>` : ''}` });
      return { r, t };
    };
    const V = node(260, 330, 250, 84, '父亲教育', 'V'), X = node(260, 560, 250, 84, '父亲职业', 'X');
    const U = node(960, 445, 420, 120, '本人教育', 'U', true);
    const W = node(1560, 330, 250, 84, '首份职业', 'W'), Y = node(1560, 560, 250, 84, '当前职业', 'Y');
    const AMB = '#C27A12', INK = '#394350';
    const ind = [ // indirect path: origin -> education -> occupation
      arrow(bsv, 388, 342, 744, 425, { color: AMB, bend: 0.05, width: 4 }), arrow(bsv, 388, 550, 744, 470, { color: AMB, bend: -0.05, width: 4 }),
      arrow(bsv, 1174, 425, 1430, 345, { color: AMB, bend: -0.05, width: 4 }), arrow(bsv, 1174, 468, 1430, 548, { color: AMB, bend: 0.05, width: 4 }),
    ];
    const wy = arrow(bsv, 1560, 376, 1560, 512, { color: INK, bend: 0 });
    const dir = arrow(bsv, 388, 590, 1430, 590, { color: '#9AA0A8', bend: 0.07, width: 3 }); // direct path origin -> occupation
    const brkL = path(bsv, 'M130,640 L130,656 L390,656 L390,640', { stroke: '#6A7380', 'stroke-width': 2 });
    const brkR = path(bsv, 'M745,640 L745,656 L1690,656 L1690,640', { stroke: '#6A7380', 'stroke-width': 2 });
    const asc = put(BD, 'div', { x: 260, y: 672, anchor: 'tc', html: '<div class="kick" style="text-align:center"><b>先赋 · ASCRIBED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">家庭出身</div>' });
    const ach = put(BD, 'div', { x: 1218, y: 672, anchor: 'tc', html: '<div class="kick" style="text-align:center"><b>后致 · ACHIEVED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">本人的教育与职业成就</div>' });
    const bdk = put(BD, 'div.kick', { x: 110, y: 214, html: '课程概念 ① · STATUS ATTAINMENT MODEL · <b>BLAU &amp; DUNCAN 1967</b> · LECTURE 4' });
    const legend = put(F, 'div', { x: 110, y: 772, w: 1700, html: `<div style="display:flex;gap:44px;align-items:center;font:500 24px/1.3 var(--sans);color:#394350">
      <span style="display:flex;align-items:center;gap:12px"><i style="display:inline-block;width:46px;height:5px;border-radius:3px;background:${AMB}"></i><b style="color:#9A5F0C">间接</b>：出身 → 教育 → 职业地位</span>
      <span style="display:flex;align-items:center;gap:12px"><i style="display:inline-block;width:46px;height:3px;border-radius:3px;background:#9AA0A8"></i><b>直接</b>：出身 → 职业地位（绕过教育）</span></div>` });
    const core = put(F, 'div.st.s', { x: 110, y: 840, w: 1700, html: '课程的核心追问：教育是在<mark>传递</mark>出身优势，还是在<mark>打破</mark>它？' });
    // wq: the Wisconsin layer + our question
    const wis = put(BD, 'div', { x: 566, y: 445, anchor: 'cc', w: 200, html: `<div style="border:2px dashed #9A5F0C;border-radius:14px;background:rgba(251,248,242,.96);padding:14px 12px;display:flex;flex-direction:column;gap:10px;align-items:center">
      ${['学业成绩', '重要他人', '教育抱负'].map((x) => `<span class="chip amber" style="font-size:19px">${x}</span>`).join('')}</div>` });
    const wisK = put(BD, 'div', { x: 566, y: 300, anchor: 'bc', html: '<div class="kick" style="text-align:center"><b>WISCONSIN 模型</b></div><div class="small" style="text-align:center;margin-top:6px;font-size:17px">出身还经由社会心理因素起作用</div>' });
    const uRing = rect(bsv, 960 - 228, 445 - 78, 456, 156, { rx: 18, fill: 'none', stroke: '#F7E27A', 'stroke-width': 10, opacity: 0 });
    const uNote = put(BD, 'div.hand', { x: 905, y: 520, anchor: 'tc', html: '都进了精英高校：这一格的起点一样了？', style: 'font-size:28px' });
    const ask = put(F, 'div', { x: 110, y: 772, w: 1700, html: `<div style="display:flex;gap:18px;align-items:center;font:500 24px/1.4 var(--sans);color:#394350"><span class="chip ink" style="font-size:18px">我们的研究</span><span>只看“本人教育”这一格内部：毕业后的<b>海外深造</b>，是否仍随家庭出身而不同</span></div>` });

    // w4 concept cards + marks on the map
    const msv = svgLayer(F);
    const bracket = path(msv, 'M330,348 L330,330 L1590,330 L1590,348', { stroke: '#9A5F0C', 'stroke-width': 3 });
    const engines = [0, 1, 2].map((k) => path(msv, `M300,${700 + k * 22} L1620,${700 + k * 22}`, { stroke: ['#9A5F0C', '#394350', '#6A7380'][k], 'stroke-width': 3, 'stroke-dasharray': k ? '0.006 0.004' : '1 0' }));
    const engL = ['经济', '社会', '文化'].map((t, k) => put(F, 'div.small', { x: 288, y: 700 + k * 22, anchor: 'cr', html: t, style: 'font-size:15px;line-height:1' }));
    const ruler = [0, 1, 2].map((k) => rect(msv, 1828, 420 + k * 30, 46 - k * 12, 20, { fill: '#C27A12', opacity: 0.35 + k * 0.25, rx: 3 }));
    const CARDS = [
      ['骨架', '地位获得模型', '出身的箭头，会从哪一道门重新进来'],
      ['引擎', '人力 · 社会 · 文化资本', '资源如何跨过校门，继续转换成机会'],
      ['标尺', '教育不平等 · EMI', '不只问“能不能出国”，还问“去哪一档”'],
    ];
    const cards = CARDS.map((c, i) => put(F, 'div.card', { x: 110 + i * 576, y: 790, w: 548, h: 150, html: `<div style="padding:22px 26px"><div class="kick"><b>0${i + 1} · ${c[0]}</b></div><div style="font:700 32px/1.2 var(--serif);margin-top:12px">${c[1]}</div><div class="lbl s" style="margin-top:8px">${c[2]}</div></div>` }));

    return (T) => {
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      // w1
      const out1 = T.P('w2', 0, 0.3);
      [l1, l2, s1, s2].forEach((e, i) => io(e, T.P('w1', 0.4 + i * 0.05, 0.8), out1, { blur: 0 }));
      io(n1, T.P('w1', 0.5, 0.9), out1); io(n2, T.P('w1', 0.55, 0.95), out1);
      if (T.started('w1') && !T.done('w1')) { count(n1, T.P('w1', 0.5, 1), 0, 18.4, (v) => v.toFixed(1) + '%'); count(n2, T.P('w1', 0.55, 1), 0, 16.28, (v) => v.toFixed(2) + '%'); }
      else if (T.done('w1')) { n1.textContent = '18.4%'; n2.textContent = '16.28%'; }
      wipe(hn, T.P('w1', 0.75, 0.9, ease.linear) * (1 - out1)); wipe(hn2, T.P('w1', 0.85, 1, ease.linear) * (1 - out1));
      hnArr.set(T.P('w1', 0.9, 1) * (1 - out1));
      // w2
      const out2 = T.P('w3', 0, 0.22);
      io(qk, T.P('w2', 0.1, 0.5), out2, { blur: 0 });
      io(q, T.P('w2', 0.2, 0.75), out2, { dy: 26 });
      hls(q, T.P('w2', 0.6, 1), 3);
      io(qe, T.P('w2', 0.5, 0.9), out2, { blur: 0 });
      // w3: draw the model and hold it
      const dp = T.L('wz', 0.05, 0.95);
      const zq = ease.inOut(dp);
      const kz = 4.2 ** zq;
      BD.style.transform = dp > 0 ? `matrix(${kz},0,0,${kz},${960 * (1 - kz)},${445 * (1 - kz)})` : '';
      BD.style.opacity = String(1 - smooth(0.12, 0.5, dp));
      BD.style.visibility = T.started('w3') && dp < 0.6 ? 'visible' : 'hidden';
      [V, X, U, W, Y].forEach((n, i) => { const p = T.P('w3', 0.04 + i * 0.04, 0.24 + i * 0.04); draw(n.r, p); n.r.style.visibility = p > 0 ? 'visible' : 'hidden'; n.r.style.fillOpacity = String(T.P('w3', 0.18, 0.32)); rise(n.t, T.P('w3', 0.12 + i * 0.04, 0.3 + i * 0.04), { dy: 8, blur: 0 }); });
      ind.forEach((a, i) => a.set(T.P('w3', 0.3 + i * 0.05, 0.5 + i * 0.05)));
      wy.set(T.P('w3', 0.5, 0.62));
      dir.set(T.P('w3', 0.62, 0.85));
      const brk = T.P('w3', 0.55, 0.8);
      draw(brkL, brk); draw(brkR, brk); brkL.style.visibility = brkR.style.visibility = brk > 0 ? 'visible' : 'hidden';
      fade(asc, T.P('w3', 0.6, 0.8)); fade(ach, T.P('w3', 0.65, 0.85)); fade(bdk, T.P('w3', 0, 0.2));
      const outQ = T.P('wq', 0, 0.3);
      io(legend, T.P('w3', 0.7, 0.95), outQ, { blur: 0 });
      io(core, T.P('w3', 0.8, 1), T.P('wq', 0, 0.3), { dy: 14 });
      hls(core, T.P('w3', 0.9, 1));
      // wq: Wisconsin layer, then the spotlight on "education"
      io(wis, T.P('wq', 0.08, 0.4), 0, { dy: 0, s0: 0.85, blur: 3 });
      io(wisK, T.P('wq', 0.2, 0.5), 0, { blur: 0 });
      const ring = T.P('wq', 0.5, 0.75);
      uRing.setAttribute('opacity', (ring * 0.9 * (0.75 + 0.25 * Math.sin(T.amb * 2.4))).toFixed(3));
      wipe(uNote, T.P('wq', 0.6, 0.95, ease.linear));
      io(ask, T.P('wq', 0.7, 1), T.P('wz', 0, 0.25), { blur: 0 });
      // w4
      const w4 = T.P('w4', 0, 0.5, ease.inOut);
      draw(bracket, w4); bracket.style.visibility = w4 > 0 ? 'visible' : 'hidden';
      bracket.style.opacity = String(1 - exit);
      engines.forEach((e, k) => { const p = T.P('w4', 0.15 + k * 0.08, 0.6 + k * 0.08, ease.inOut); draw(e, p); e.style.visibility = p > 0 ? 'visible' : 'hidden'; e.style.opacity = String(1 - exit); });
      engL.forEach((e, k) => io(e, T.P('w4', 0.3 + k * 0.08, 0.7), exit, { blur: 0, dy: 0, dx: -8 }));
      ruler.forEach((r, k) => { const p = T.P('w4', 0.45 + k * 0.06, 0.8) * (1 - exit); r.style.opacity = String(p * (0.35 + k * 0.25)); });
      cards.forEach((c, i) => io(c, T.P('w4', 0.35 + i * 0.1, 0.8 + i * 0.07), exit, { dy: 30 }));
    };
  },
};

export const team = {
  id: 'team', chapter: 'pro', speaker: 'M1', budget: 30,
  beats: [
    { id: 't1', dur: 2.8, src: '分工依据 research-plan.md · 每人负责一个专项并收集真实案例；姓名与贡献在小组签核后填写（课程评分：分工 20%，按个人单独评分）', note: '沿着这条路分工：成员 1 现象与背景，成员 2 经济资本，成员 3 社会与文化资本，成员 4 成绩与家庭，成员 5 制度支持并总结。卡片上是各自收集的案例和核查的证据；共同完成的是 123 条证据核查、图表动画统一、Q&A 分工和两次计时彩排。（每人可补一句自己做了什么）' },
  ],
  redline: '每人一句话讲清楚“我做了什么”，不要只念模块名。',
  mount(ctx) {
    const { front, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [['t1', '五个人，沿着<mark>同一条路</mark>分工']], { y: 100 });
    const SEG = { M1: ['apply', 'offer', 'enroll'], M2: ['prep', 'apply', 'offer', 'enroll'], M3: ['will', 'prep', 'apply'], M4: ['prep', 'apply', 'offer'], M5: ['prep', 'enroll'] };
    const cards = TEAM.map((m, i) => {
      const dotsHtml = GATES.map((g) => `<span title="${g.name}" style="display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;background:${SEG[m.id].includes(g.key) ? '#C27A12' : 'transparent'};border:1.5px solid ${SEG[m.id].includes(g.key) ? '#C27A12' : '#9AA0A8'}"></span>`).join('');
      return put(F, 'div.card', {
        x: 110 + i * 344, y: 430, w: 324, h: 392,
        html: `<div style="padding:24px 24px 0">
          <div style="display:flex;align-items:center;gap:12px"><b style="display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#17202B;color:#F3EEE4;font:700 20px/1 var(--num)">${m.no}</b>
          <div><div class="kick">成员 ${m.no}</div><div style="font:400 19px/1.2 var(--sans);color:#9AA0A8;margin-top:6px;border-bottom:1.5px solid #D9D0C1;width:150px;padding-bottom:4px">${m.name || '姓名'}</div></div></div>
          <div style="font:700 30px/1.2 var(--serif);margin-top:20px">${m.module}</div>
          <div style="margin-top:10px">${dotsHtml}</div>
          <div class="lbl s" style="margin-top:12px">负责：${m.part}</div>
          <div class="small" style="margin-top:14px;line-height:1.55"><span class="mono" style="font-size:13px;color:#9A5F0C;letter-spacing:.08em">收集案例</span><br>${m.cases}</div>
          <div class="small" style="margin-top:8px;line-height:1.55"><span class="mono" style="font-size:13px;color:#9A5F0C;letter-spacing:.08em">核查证据</span><br>${m.checked}</div></div>`,
      });
    });
    const tasks = put(F, 'div', { x: 110, y: 852, w: 1700, html: `<div style="display:flex;align-items:center;gap:14px;flex-wrap:nowrap"><span class="kick" style="margin-right:6px"><b>共同任务</b></span>${GROUP_TASKS.map((t) => `<span class="chip">${t}</span>`).join('')}</div>` });
    const legend = put(F, 'div.small', { x: 1810, y: 866, anchor: 'tr', html: '<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#C27A12;margin-right:6px"></span>负责研究的关口（意愿 → 入学）', style: 'font-size:16px' });
    return (T) => {
      // exit: dive into the offer gate with the map
      const p = T.L(ctx.next);
      if (p > 0) {
        const F0 = gateXY('offer', 'top');
        view.m = zoomAt(F0, 6 ** ease.inOut(diveP(p)));
        view.alpha = 1 - smooth(0.05, 0.4, p);
      }
      st(T);
      cards.forEach((c, i) => io(c, T.P('t1', 0.15 + i * 0.1, 0.55 + i * 0.1), 0, { dy: 60, blur: 4 }));
      io(tasks, T.P('t1', 0.7, 1), 0, { dy: 20, blur: 0 });
      io(legend, T.P('t1', 0.6, 0.9), 0, { blur: 0 });
    };
  },
};
