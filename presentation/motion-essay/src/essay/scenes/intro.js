// 序章 · 为什么值得问（规模 → 研究问题 → 地位获得模型放大成五道关口 → 三个课堂概念）与分工
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, draw, path, line, rect, text, arrow, count,
  C, ease, clamp, lerp, smooth, I, zoomAt, compose, form, slot, note, win, gateXY, GATES, E, cells, diveOuter, DIVE_END, diveP, L, EN,
} from './kit.js';
import { CROWD } from './open.js';
import { TEAM, memberLabel } from '../team.js';

const GRID = (x0, y0, n, hiN, i) => {
  const c = i % 10, r = Math.floor(i / 10);
  return { x: x0 + c * 34, y: y0 + r * 34, r: 13, sq: 1, c: i < hiN ? 'ink' : '#D9D3C8' };
};

export const why = {
  id: 'why', chapter: 'pro', speaker: 'M1', budget: 70,
  src: '',
  beats: [
    { id: 'w1', dur: 2.8, pdf: true, strap: 'M1', src: L('<b>E80</b> 清华大学 2024 届本科毕业生出国（境）深造 18.4%（校方发布）· <b>E82</b> 北京交通大学 2024 届就业质量年度报告：625 / 3,840', '<b>E80</b> Tsinghua University: 18.4% of its 2024 bachelor’s graduates went on to study abroad (university release) · <b>E82</b> Beijing Jiaotong University 2024 employment report: 625 / 3,840'), note: L('我是 Zebin Chen。海外深造已是精英高校的主要去向之一：清华 2024 届 18.4%，北交大 16.28%。注意，这是总体比例，还没按家庭背景拆开。', 'I’m Zebin Chen. First, why does this matter? Study abroad is a major track at elite schools: 18.4 percent at Tsinghua, 16.28 percent at Beijing Jiaotong — overall shares, not split by family.') },
    { id: 'w2', dur: 2.0, pdf: true, src: L('研究问题 · 研究对象：中国精英高校本科生及毕业生', 'Research question · population: undergraduates and graduates of Chinese elite universities'), note: L('所以我们的核心问题是：即使已经进入中国的精英高校，家庭社会经济背景是否、以及如何继续影响海外深造的机会？', 'So our core question: even after students enter an elite Chinese university, how does family background still shape their chance to study abroad?') },
    { id: 'w3', dur: 3.2, pdf: true, src: L('课程概念 · 地位获得模型：Blau &amp; Duncan (1967)，The American Occupational Structure · UCUG3801 Lecture 4 pp.3–5', 'Course concept · status attainment model: Blau &amp; Duncan (1967), The American Occupational Structure · UCUG3801 Lecture 4 pp.3–5'), note: L('骨架是课上的地位获得模型：父母的教育和职业是“先赋”出身，本人的教育和职业是“后致”成就。课程的核心追问是：教育是在传递出身优势，还是在打破它？', 'Our framework is the status attainment model from class. Parents’ education and job are ascribed origin; your own education and career are achieved. The big course question: does education pass on advantage, or break it?') },
    { id: 'wq', dur: 2.8, pdf: true, src: L('课程概念 · Wisconsin 模型（Sewell 等）：在出身与教育之间加入学业成绩、重要他人、教育抱负 · UCUG3801 Lecture 4 pp.8–9', 'Course concept · Wisconsin model (Sewell et al.): adds academic performance, significant others and educational aspirations between origin and education · UCUG3801 Lecture 4 pp.8–9'), note: L('Wisconsin 模型在中间加了成绩、重要他人和抱负。我们聚焦“本人教育”这一格：都进了精英高校，出身的箭头会停在校门口吗？', 'The Wisconsin model adds grades, significant others, and aspirations. We zoom right inside “own education.” Everyone here already passed the elite gate — does origin’s arrow stop at the door?') },
    { id: 'wz', dur: 2.6, src: L('课程概念 · 地位获得模型 → 本研究把“本人教育”拆成五个教育转折点', 'Course concept · status attainment model → this study splits “education” into five transitions'), note: L('我们把这一格放大成五道关口：意愿、准备、申请、offer、入学。每一章都问：家庭背景从哪道门重新进来？', 'We open that box into five gates: aspire, prepare, apply, offer, enroll. Each chapter asks where family background comes back in.') },
    { id: 'w4', dur: 2.2, src: L('课程概念 · Lecture 4–5：人力资本（Becker）、社会资本（Lin）、文化资本（Bourdieu）；有效维持的不平等 EMI（Lucas）', 'Course concepts · Lectures 4–5: human capital (Becker), social capital (Lin), cultural capital (Bourdieu); effectively maintained inequality, EMI (Lucas)'), note: L('三个课堂概念贯穿全片：地位获得模型是骨架；人力、社会、文化资本是引擎；EMI 是我们准备检验的延伸标尺——不只问能不能出国，还问去哪一档。', 'Three course concepts tie us together: status attainment is the skeleton; human, social and cultural capital are the engine; and EMI is the open lens we’ll test — which tier you reach.') },
  ],
  redline: L('18.4% 是清华总体比例，不分家庭背景；不能说“18.4% 的富家学生”。模型是分析框架，不是我们已经证实的因果路径。', '18.4% is Tsinghua’s overall share, not by family background; never “18.4% of rich students”. The model is an analytical frame, not a causal path we have proven.'),
  mount(ctx) {
    const { back, front, dots } = ctx;
    const B = h('div.layer'), F = h('div.layer');
    back.append(B); front.append(F);
    const st = slot(F, [
      ['w1', L('海外深造，已经是精英高校的<mark>主要去向之一</mark>', 'Study abroad is now <mark>a main destination</mark> for elite graduates')],
      ['w2', ''],
      ['w3', L('地位获得模型：出身怎样<mark>变成地位</mark>', 'Status attainment: how origin <mark>becomes status</mark>')],
      ['wq', L('我们的追问：出身的箭头，会<mark>停在校门口</mark>吗？', 'Our question: does the arrow from origin <mark>stop at the gate</mark>?')],
      ['wz', L('把“本人教育”这一格，放大成<mark>五道关口</mark>', 'Zoom into “education”: <mark>five gates</mark>'), { a: 0.72, b: 1 }],
      ['w4', L('三个课堂概念：<mark>骨架</mark> · <mark>引擎</mark> · <mark>标尺</mark>', 'Three course concepts: <mark>skeleton</mark> · <mark>engine</mark> · <mark>yardstick</mark>')],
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
    const l1 = put(F, 'div.lbl', { x: 250, y: 248, html: L('清华大学 · 2024 届本科', 'Tsinghua · class of 2024') });
    const l2 = put(F, 'div.lbl', { x: 780, y: 248, html: L('北京交通大学 · 2024 届本科', 'Beijing Jiaotong · class of 2024') });
    const n1 = put(F, 'div.num', { x: 244, y: 650, html: '18.4%', style: 'font-size:84px' });
    const n2 = put(F, 'div.num', { x: 774, y: 650, html: '16.28%', style: 'font-size:84px' });
    const s1 = put(F, 'div.lbl.s', { x: 250, y: 748, html: L('出国（境）深造 · 每格 ≈ 1%', 'went abroad to study · one cell ≈ 1%') });
    const s2 = put(F, 'div.lbl.s', { x: 780, y: 748, html: L('625 / 3,840 名本科毕业生', '625 / 3,840 bachelor’s graduates') });
    const hn = put(F, 'div.hand', { x: 1290, y: 420, html: L('这是总体比例——', 'these are overall shares —') });
    const hn2 = put(F, 'div.hand', { x: 1290, y: 468, html: L('还没有按家庭背景拆开', 'not yet split by family background') });
    const hnArr = arrow(svgLayer(F), 1280, 500, 1140, 560, { bend: -0.3 });

    // w2 question
    const qk = put(F, 'div.kick', { x: 960, y: 300, anchor: 'tc', html: L('RESEARCH QUESTION · <b>研究问题</b>', '<b>RESEARCH QUESTION</b>') });
    const q = put(F, 'div.st.xl', { x: 960, y: 350, w: 1560, anchor: 'tc', style: 'text-align:center', html: L('即使已经进入<em>精英高校</em>，<br><span class="tq">家庭社会经济背景</span>如何影响<mark>海外深造的机会</mark>？', 'Even after entering an <em>elite university</em>,<br>how does <span class="tq">family socioeconomic background</span> shape <mark>access to study abroad</mark>?') });
    const qe = put(F, 'div.small', { x: 960, y: EN ? 592 : 560, w: 1300, anchor: 'tc', style: 'text-align:center;font-family:var(--mono);font-size:17px', html: L('How does family socioeconomic background shape students’ access to overseas postgraduate education, even after they have entered elite Chinese universities?', 'Population: undergraduates and graduates of elite Chinese universities · overseas postgraduate access') });

    // w3–wz: the status-attainment model, held on screen, then the zoom into "education"
    const BD = h('div.layer');
    F.append(BD);
    const bsv = svgLayer(BD);
    const node = (cx, cy, w, hh, label, sub, strong) => {
      const r = rect(bsv, cx - w / 2, cy - hh / 2, w, hh, { rx: 10, fill: strong ? '#17202B' : '#FBF8F2', stroke: '#17202B', 'stroke-width': 2, pathLength: 1 });
      const t = put(BD, 'div', { x: cx, y: cy, anchor: 'cc', html: `<div style="font:700 ${strong ? (EN ? 32 : 36) : (EN ? 23 : 28)}px/1.1 var(--serif);color:${strong ? '#F3EEE4' : '#17202B'};text-align:center;white-space:nowrap">${label}</div>${sub ? `<div style="font:400 17px/1.3 var(--mono);color:${strong ? '#F0B95A' : '#6A7380'};text-align:center;margin-top:6px;letter-spacing:.06em">${sub}</div>` : ''}` });
      return { r, t };
    };
    const V = node(260, 330, 250, 84, L('父亲教育', 'Father’s education'), 'V'), X = node(260, 560, 250, 84, L('父亲职业', 'Father’s occupation'), 'X');
    const U = node(960, 445, 420, 120, L('本人教育', 'Own education'), 'U', true);
    const W = node(1560, 330, 250, 84, L('首份职业', 'First job'), 'W'), Y = node(1560, 560, 250, 84, L('当前职业', 'Current job'), 'Y');
    const AMB = '#C27A12', INK = '#394350';
    const ind = [ // indirect path: origin -> education -> occupation
      arrow(bsv, 388, 342, 744, 425, { color: AMB, bend: 0.05, width: 4 }), arrow(bsv, 388, 550, 744, 470, { color: AMB, bend: -0.05, width: 4 }),
      arrow(bsv, 1174, 425, 1430, 345, { color: AMB, bend: -0.05, width: 4 }), arrow(bsv, 1174, 468, 1430, 548, { color: AMB, bend: 0.05, width: 4 }),
    ];
    const wy = arrow(bsv, 1560, 376, 1560, 512, { color: INK, bend: 0 });
    const dir = arrow(bsv, 388, 590, 1430, 590, { color: '#9AA0A8', bend: 0.07, width: 3 }); // direct path origin -> occupation
    const brkL = path(bsv, 'M130,640 L130,656 L390,656 L390,640', { stroke: '#6A7380', 'stroke-width': 2 });
    const brkR = path(bsv, 'M745,640 L745,656 L1690,656 L1690,640', { stroke: '#6A7380', 'stroke-width': 2 });
    const asc = put(BD, 'div', { x: 260, y: 672, anchor: 'tc', html: L('<div class="kick" style="text-align:center"><b>先赋 · ASCRIBED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">家庭出身</div>', '<div class="kick" style="text-align:center"><b>ASCRIBED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">family origin</div>') });
    const ach = put(BD, 'div', { x: 1218, y: 672, anchor: 'tc', html: L('<div class="kick" style="text-align:center"><b>后致 · ACHIEVED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">本人的教育与职业成就</div>', '<div class="kick" style="text-align:center"><b>ACHIEVED</b></div><div class="lbl s" style="text-align:center;margin-top:6px">one’s own education and occupation</div>') });
    const bdk = put(BD, 'div.kick', { x: 110, y: 214, html: L('课程概念 ① · STATUS ATTAINMENT MODEL · <b>BLAU &amp; DUNCAN 1967</b> · LECTURE 4', 'COURSE CONCEPT ① · STATUS ATTAINMENT MODEL · <b>BLAU &amp; DUNCAN 1967</b> · LECTURE 4') });
    const legend = put(F, 'div', { x: 110, y: 772, w: 1700, html: `<div style="display:flex;gap:44px;align-items:center;font:500 24px/1.3 var(--sans);color:#394350">
      <span style="display:flex;align-items:center;gap:12px"><i style="display:inline-block;width:46px;height:5px;border-radius:3px;background:${AMB}"></i>${L('<b style="color:#9A5F0C">间接</b>：出身 → 教育 → 职业地位', '<b style="color:#9A5F0C">Indirect</b>: origin → education → occupational status')}</span>
      <span style="display:flex;align-items:center;gap:12px"><i style="display:inline-block;width:46px;height:3px;border-radius:3px;background:#9AA0A8"></i>${L('<b>直接</b>：出身 → 职业地位（绕过教育）', '<b>Direct</b>: origin → occupational status (bypassing education)')}</span></div>` });
    const core = put(F, 'div.st.s', { x: 110, y: 840, w: 1700, html: L('课程的核心追问：教育是在<mark>传递</mark>出身优势，还是在<mark>打破</mark>它？', 'The course’s core question: does education <mark>pass on</mark> advantage, or <mark>break</mark> it?') });
    // wq: the Wisconsin layer + our question
    const wis = put(BD, 'div', { x: 566, y: 445, anchor: 'cc', w: 200, html: `<div style="border:2px dashed #9A5F0C;border-radius:14px;background:rgba(251,248,242,.96);padding:14px 12px;display:flex;flex-direction:column;gap:10px;align-items:center">
      ${[L('学业成绩', 'Grades'), L('重要他人', 'Significant others'), L('教育抱负', 'Aspirations')].map((x) => `<span class="chip amber" style="font-size:19px">${x}</span>`).join('')}</div>` });
    const wisK = put(BD, 'div', { x: 566, y: EN ? 338 : 300, w: EN ? 270 : undefined, anchor: 'bc', html: L('<div class="kick" style="text-align:center"><b>WISCONSIN 模型</b></div><div class="small" style="text-align:center;margin-top:6px;font-size:17px">出身还经由社会心理因素起作用</div>', '<div class="kick" style="text-align:center"><b>WISCONSIN MODEL</b></div><div class="small" style="text-align:center;margin-top:6px;font-size:16.5px;line-height:1.35">origin also works through<br>social-psychological factors</div>') });
    const uRing = rect(bsv, 960 - 228, 445 - 78, 456, 156, { rx: 18, fill: 'none', stroke: '#F7E27A', 'stroke-width': 10, opacity: 0 });
    const uNote = put(BD, 'div.hand', { x: 960, y: 546, anchor: 'tc', html: L('都进了精英高校：这一格的起点一样了？', 'everyone got into an elite university: an equal start?'), style: 'font-size:28px' });
    const ask = put(F, 'div', { x: 110, y: 772, w: 1700, html: `<div style="display:flex;gap:18px;align-items:center;font:500 24px/1.4 var(--sans);color:#394350"><span class="chip ink" style="font-size:18px">${L('我们的研究', 'Our study')}</span><span>${L('只看“本人教育”这一格内部：毕业后的<b>海外深造</b>，是否仍随家庭出身而不同', 'looks inside the “education” box only: does <b>study abroad</b> after graduation still vary with family origin?')}</span></div>` });

    // w4 concept cards + marks on the map
    const msv = svgLayer(F);
    const bracket = path(msv, 'M330,348 L330,330 L1590,330 L1590,348', { stroke: '#9A5F0C', 'stroke-width': 3 });
    const engines = [0, 1, 2].map((k) => path(msv, `M300,${700 + k * 22} L1620,${700 + k * 22}`, { stroke: ['#9A5F0C', '#394350', '#6A7380'][k], 'stroke-width': 3, 'stroke-dasharray': k ? '0.006 0.004' : '1 0' }));
    const engL = [L('经济', 'economic'), L('社会', 'social'), L('文化', 'cultural')].map((t, k) => put(F, 'div.small', { x: 288, y: 700 + k * 22, anchor: 'cr', html: t, style: 'font-size:15px;line-height:1' }));
    const ruler = [0, 1, 2].map((k) => rect(msv, 1828, 420 + k * 30, 46 - k * 12, 20, { fill: '#C27A12', opacity: 0.35 + k * 0.25, rx: 3 }));
    const CARDS = [
      [L('骨架', 'Skeleton'), L('地位获得模型', 'Status attainment model'), L('出身的箭头，会从哪一道门重新进来', 'through which gate does origin come back in?')],
      [L('引擎', 'Engine'), L('人力 · 社会 · 文化资本', 'Human · social · cultural capital'), L('资源如何跨过校门，继续转换成机会', 'how resources cross the gate and become opportunity')],
      [L('标尺', 'Yardstick'), L('教育不平等 · EMI', 'Educational inequality · EMI'), L('不只问“能不能出国”，还问“去哪一档”（待检验）', 'not just whether you go, but which tier (open lens)')],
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
  id: 'team', chapter: 'pro', speaker: 'M1', budget: 25,
  beats: [
    { id: 't1', dur: 2.8, src: L('分工依据 research-plan.md · 每人负责一个专项并收集真实案例（课程评分：分工 20%，按个人单独评分）', 'Division of labour per research-plan.md · each member led one strand and collected real cases (course rubric: division of labour 20%, graded individually)'), note: L('（手势示意队友）我们五人沿着这条路分工：我先讲现象，Zhiwei 讲经济资本，Qiuyu 讲社会文化资本，Yueyang 检验成绩与家庭，Xiaoyu 讲制度支持并总结；研究框架、跨案例整合和这套视觉由我们共同完成。下面各位会在各章交棒时简述各自贡献。', '(Gesture across the team.) We split the road across five members: I’ll start with the pattern, Zhiwei covers money, Qiuyu covers networks, Yueyang tests merit versus family, and Xiaoyu covers university aid and wraps up. Together we built the shared framework, cross-case synthesis, and these visuals.') },
  ],
  redline: L('手势示意各位队友；其余四人在各章开头交棒时用一句实名自介交代自己收集的案例与核查范围。', 'Gesture to each teammate here; Members 2–5 introduce themselves by name and highlight their own strand at each chapter hand-off.'),
  mount(ctx) {
    const { front, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [['t1', L('五个人，沿着<mark>同一条路</mark>分工', 'Five people, <mark>one road</mark>')]], { y: 100 });
    const SEG = { M1: ['apply', 'offer', 'enroll'], M2: ['prep', 'apply', 'offer', 'enroll'], M3: ['will', 'prep', 'apply'], M4: ['prep', 'apply', 'offer'], M5: ['prep', 'enroll'] };
    const cards = TEAM.map((m, i) => {
      const dotsHtml = GATES.map((g) => `<span title="${g.name}" style="display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;background:${SEG[m.id].includes(g.key) ? '#C27A12' : 'transparent'};border:1.5px solid ${SEG[m.id].includes(g.key) ? '#C27A12' : '#9AA0A8'}"></span>`).join('');
      return put(F, 'div.card', {
        x: 110 + i * 344, y: 430, w: 324, h: 392,
        html: `<div style="padding:24px 24px 0">
          <div style="display:flex;align-items:center;gap:12px"><b style="display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#17202B;color:#F3EEE4;font:700 20px/1 var(--num)">${m.no}</b>
          <div><div class="kick">${memberLabel(m)}</div><div style="font:${m.name ? '700 21px/1.2 var(--sans);color:#17202B' : '400 19px/1.2 var(--sans);color:#9AA0A8;border-bottom:1.5px solid #D9D0C1;width:150px'};margin-top:6px;padding-bottom:4px">${m.name || L('姓名', 'name')}</div></div></div>
          <div style="font:700 ${EN ? 25 : 30}px/1.2 var(--serif);margin-top:20px">${m.module}</div>
          <div style="margin-top:10px">${dotsHtml}</div>
          <div class="lbl s" style="margin-top:12px">${L('负责：', 'Presents: ')}${m.part}</div>
          <div class="small" style="margin-top:14px;line-height:1.55"><span class="mono" style="font-size:13px;color:#9A5F0C;letter-spacing:.08em">${L('收集案例', 'CASES COLLECTED')}</span><br>${m.cases}</div>
          <div class="small" style="margin-top:8px;line-height:1.55"><span class="mono" style="font-size:13px;color:#9A5F0C;letter-spacing:.08em">${L('核查证据', 'EVIDENCE CHECKED')}</span><br>${m.checked}</div></div>`,
      });
    });
    const shared = put(F, 'div.small', { x: 110, y: 866, html: L('<b>共同工作</b>：研究框架 · 跨案例整合 · 视觉与图表制作 · Q&amp;A 准备', '<b>Group tasks</b>: Research framing · Cross-case synthesis · Visual design · Q&amp;A prep'), style: 'font-size:16px' });
    const legend = put(F, 'div.small', { x: 1810, y: 866, anchor: 'tr', html: L('<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#C27A12;margin-right:6px"></span>负责研究的关口（意愿 → 入学）', '<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:#C27A12;margin-right:6px"></span>gates each member studied (aspire → enroll)'), style: 'font-size:16px' });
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
      io(shared, T.P('t1', 0.6, 0.9), 0, { blur: 0 });
      io(legend, T.P('t1', 0.6, 0.9), 0, { blur: 0 });
    };
  },
};
