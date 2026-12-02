// 终章 · 台阶搬到了哪里（成员 5）——部分均衡器（拓展与批判）→ 三层结论 → 片尾
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, pop, draw, path, line, rect, circ, arrow, cascade,
  C, ease, clamp, lerp, smooth, zoomAt, form, slot, note, LAYOUT, apply, E, L, EN,
} from './kit.js';
import { CROWD, crowdCol, crowdStep, stairsForm } from './open.js';
import { REFS } from '../data.js';
import { TEAM, GROUP, memberLabel } from '../team.js';

const GATE1 = 760, GATE2 = 1400, GROUND = 880;

export const equal = {
  id: 'equal', chapter: 'fin', speaker: 'M5', budget: 45,
  src: L('<b>E114</b> Jia, Li &amp; Meng 2025（中国，精英大学分数线断点回归）· <b>E122</b> Chetty et al. 2020（美国行政数据）· <b>E20 · E51</b> Shen et al. 2022 · <b>E77–E78</b> Hu, Kao &amp; Wu 2020 · 台阶为示意', '<b>E114</b> Jia, Li &amp; Meng 2025 (China, regression discontinuity at the elite-university cutoff) · <b>E122</b> Chetty et al. 2020 (US administrative data) · <b>E20 · E51</b> Shen et al. 2022 · <b>E77–E78</b> Hu, Kao &amp; Wu 2020 · steps are an illustration'),
  beats: [
    { id: 'x1', dur: 3.0, pdf: true, note: L('收尾前做个批判反思：精英大学是“伟大的均衡器”吗？在进大学这一步，确实部分如此——刚过中国精英线成年收入排名升近 20 百分位，美国同校差距也远小于跨校。', 'Before we close, let’s critique a common myth: are elite universities great equalizers? At entry, partly yes — just crossing China’s elite cutoff boosts adult income rank by nearly 20 percentiles, and US gaps shrink sharply inside one college.') },
    { id: 'x2', dur: 2.8, pdf: true, note: L('但台阶没有消失，而是搬到了门后的申请、录取与海外 offer。所以我们说，精英大学是部分均衡器，不是终点线。', 'Yet the steps didn’t disappear — they moved behind the gate, to applying, admission, and overseas offers. That’s why we call elite universities partial equalizers, not finish lines.') },
    { id: 'x3', dur: 2.6, src: L('Extensions · 依据：analysis/group-research-synthesis.md §三（E114 E122 / E115 E117 E118 / E92 E102 E106 E109）', 'Extensions · basis: analysis/group-research-synthesis.md §3 (E114 E122 / E115 E117 E118 / E92 E102 E106 E109)'), note: L('因此我们改写三个常见说法：精英大学并非彻底拉平，而是不平等位移；成绩不是纯粹个人努力，家庭资源提前渗入；有资助项目还不够，先垫付后报销会造成二次筛选。', 'So we rewrite three everyday assumptions: elite universities don’t fully level the field — inequality relocates; merit isn’t pure effort — family resources seep in; and offering aid isn’t enough if pay-first timing creates a second screen.') },
  ],
  redline: L('别说“精英大学没用”；E114 是进入精英大学的收益，E122 是美国数据。', 'Never say elite universities are useless; E114 is the gain from entering one, and E122 is US data.'),
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer'), B = h('div.layer'), PIC = h('div.layer');
    front.append(F); back.append(B, PIC);
    const st = slot(F, [
      ['x1', L('精英大学确实<mark>压平</mark>了一段台阶', 'Elite universities do <mark>flatten</mark> one flight of steps')],
      ['x2', L('精英大学是<mark>部分均衡器</mark>，不是终点线', 'Elite universities are <mark>partial equalizers</mark>, not finish lines')],
      ['x3', L('三个需要<mark>改写</mark>的常见说法', 'Three common claims to <mark>rewrite</mark>')],
    ]);
    const c114 = put(F, 'div.card', { x: 110, y: 200, w: 820, h: 150, html: L('<div style="padding:20px 26px"><div class="kick"><b>E114</b> · 中国 · 精英大学分数线断点</div><div style="font:700 28px/1.4 var(--serif);margin-top:10px">刚过线、入读精英大学 → 成年收入排名<br><span class="amber">+ 近 20 个百分位</span></div></div>', '<div style="padding:20px 26px"><div class="kick"><b>E114</b> · CHINA · ELITE-UNIVERSITY CUTOFF</div><div style="font:700 22px/1.35 var(--serif);margin-top:10px">just over the line, into an elite university → adult income rank<br><span class="amber">+ nearly 20 percentiles</span></div></div>') });
    const c122 = put(F, 'div.card', { x: 990, y: 200, w: 820, h: 150, html: L('<div style="padding:20px 26px"><div class="kick"><b>E122</b> · 美国 · 大学与税务行政数据</div><div style="font:700 28px/1.4 var(--serif);margin-top:10px">同一所大学里，学生的收入差距<br><span class="amber">远小于跨校差距</span></div></div>', '<div style="padding:20px 26px"><div class="kick"><b>E122</b> · US · COLLEGE AND TAX RECORDS</div><div style="font:700 22px/1.35 var(--serif);margin-top:10px">within one college, students’ income gaps are<br><span class="amber">far smaller than gaps between colleges</span></div></div>') });
    const sub = put(F, 'div.lbl.l', { x: 110, y: 196, html: L('不平等没有消失，而是<b>位移</b>到下一道关口', 'inequality did not vanish — it <b>moved</b> to the next gate') });
    const sv = svgLayer(PIC);
    line(sv, 60, GROUND, 1860, GROUND, { stroke: C.rule, 'stroke-width': 2 });
    sv.append(s('g', { fill: C.ink }, [
      s('path', { d: `M${GATE1 - 130},${GROUND - 360} L${GATE1 + 130},${GROUND - 360} L${GATE1 + 106},${GROUND - 390} L${GATE1 - 106},${GROUND - 390}Z` }),
      s('rect', { x: GATE1 - 116, y: GROUND - 354, width: 232, height: 16 }),
      s('rect', { x: GATE1 - 92, y: GROUND - 334, width: 26, height: 334 }),
      s('rect', { x: GATE1 + 66, y: GROUND - 334, width: 26, height: 334 }),
    ]));
    const g2 = s('g', { fill: C.ink }, [
      s('rect', { x: GATE2 - 38, y: GROUND - 250, width: 10, height: 250 }),
      s('rect', { x: GATE2 + 28, y: GROUND - 250, width: 10, height: 250 }),
      s('rect', { x: GATE2 - 52, y: GROUND - 262, width: 104, height: 14, rx: 2 }),
    ]);
    sv.append(g2);
    const g1L = put(PIC, 'div.lbl', { x: GATE1, y: GROUND + 14, anchor: 'tc', html: L('精英大学', 'Elite university') });
    const g2L = put(PIC, 'div', { x: GATE2, y: GROUND - 280, anchor: 'bc', html: L('<div style="font:700 30px/1 var(--serif);text-align:center">申请 · offer</div>', '<div style="font:700 30px/1 var(--serif);text-align:center">Apply · offer</div>') });
    const preL = put(PIC, 'div.small', { x: 110, y: GROUND + 14, html: L('校门前：校际差距', 'before the gate: gaps between schools') });
    const flatL = put(PIC, 'div.small', { x: 900, y: GROUND + 14, html: L('进校后：差距大幅缩小', 'inside: the gap shrinks sharply') });
    const reL = put(PIC, 'div.small', { x: 1460, y: GROUND + 14, html: L('下一道关口：台阶再次升起', 'next gate: the steps rise again') });
    const e20 = put(PIC, 'div.chip.amber', { x: GATE2 + 60, y: GROUND - 300, anchor: 'bl', html: 'E20 · E51 · E77–E78', style: 'font-size:18px' });
    const ill = put(PIC, 'div.chip.unk', { x: 1810, y: 420, anchor: 'tr', html: L('示意 · 台阶高度不是数据', 'illustration · step heights are not data'), style: 'font-size:18px' });

    // crowd: left stairs -> flat behind the gate -> stairs again at the next gate
    const crowd = dots.group('crowd', CROWD);
    const left = stairsForm(118, GROUND, 98, 52);
    const flat = form(CROWD, (i) => ({ x: 906 + (i % 40) * 10.4, y: GROUND - 10 - Math.floor(i / 40) * 11, r: 4.2, c: crowdCol[i] }));
    const slotN = new Array(5).fill(0);
    const right = form(CROWD, (i) => { const stp = crowdStep[i]; const k = slotN[stp]++; return { x: 1458 + stp * 74 + (k % 6) * 10.6, y: GROUND - stp * 46 - 9 - Math.floor(k / 6) * 10.6, r: 4.2, c: crowdCol[i] }; });
    crowd.key('x1', stairsForm(118, GROUND, 98, 52, { alpha: 0 }), { a: 0, b: 0.001, view })
      .key('x1', left, { a: 0.002, b: 0.35, stagger: 0.5, order: 'x', view, arc: 0 })
      .key('x1', flat, { a: 0.42, b: 1, stagger: 0.55, order: '-x', view, arc: 60 })
      .key('x2', right, { a: 0.05, b: 0.75, stagger: 0.5, order: '-x', view, arc: 50 })
      .key('x3', 'fade', { a: 0, b: 0.3, stagger: 0.3 });
    const stR = path(sv, (() => { let d = `M${GATE2 + 40},${GROUND}`; for (let j = 0; j < 5; j++) { const y = GROUND - j * 46; d += ` L${1458 + j * 74 - 4},${y} L${1458 + (j + 1) * 74 - 8},${y}`; if (j < 4) d += ` L${1458 + (j + 1) * 74 - 8},${y - 46}`; } return d; })(), { stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    const stL = path(sv, (() => { let d = `M${100},${GROUND}`; for (let j = 0; j < 5; j++) { const y = GROUND - j * 52; d += ` L${118 + j * 98 - 4},${y} L${118 + (j + 1) * 98 - 8},${y}`; if (j < 4) d += ` L${118 + (j + 1) * 98 - 8},${y - 52}`; } return d; })(), { stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });

    // x3 myths
    const MY = [
      [L('精英大学 = 彻底拉平器', 'Elite university = full equalizer'), L('部分均衡器：不平等<mark>位移</mark>到下一道关口', 'Partial equalizer: inequality <mark>relocates</mark> to the next gate')],
      [L('成绩 = 纯粹的个人努力', 'Merit = pure individual effort'), L('先赋资源会<mark>提前渗进</mark>“成就信号”', 'Ascribed resources <mark>seep into</mark> achievement signals')],
      [L('有资助项目 = 机会均等', 'Aid programme = equal opportunity'), L('先垫付、后报销：制度摩擦带来<mark>二次筛选</mark>', 'Pay first, reimburse later: friction creates <mark>a second screen</mark>')],
    ];
    const kick3 = put(F, 'div.kick', { x: 110, y: 214, html: L('EXTENSIONS · <b>拓展与批判</b>', 'EXTENSIONS · <b>CRITIQUE</b>') });
    const rows = MY.map((m, k) => {
      const y = 320 + k * 190;
      const old = put(F, 'div', { x: 150, y, w: 700, html: `<div style="position:relative;display:inline-block;font:700 42px/1.3 var(--serif);color:#7F858D">${m[0]}<i class="strk" style="position:absolute;left:-6px;top:52%;height:5px;background:#B4412E;width:calc(var(--st,0%) + 0%);border-radius:3px"></i></div>` });
      const ar = arrow(svgLayer(F), 880, y + 30, 990, y + 30, { bend: 0, color: C.ink, width: 3 });
      const nw = put(F, 'div.st.s', { x: 1030, y: y + 4, w: 800, html: m[1] });
      return { old, ar, nw };
    });

    return (T) => {
      const z = T.P(ctx.next, 0, 0.6, ease.inOut);
      if (z > 0) { view.m = zoomAt([960, 520], lerp(1, 0.6, z)); view.alpha = 1 - smooth(0.1, 0.5, T.L(ctx.next)); }
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      const out2 = T.P('x2', 0, 0.3);
      io(c114, T.P('x1', 0.05, 0.4), out2, { dy: -20 }); io(c122, T.P('x1', 0.2, 0.55), out2, { dy: -20 });
      io(sub, T.P('x2', 0.55, 0.9), T.P('x3', 0, 0.3), { blur: 0 });
      const pic = 1 - T.P('x3', 0, 0.35);
      PIC.style.opacity = String(T.P('x1', 0, 0.3) * pic);
      PIC.style.visibility = PIC.style.opacity > 0 ? 'visible' : 'hidden';
      const s1 = T.P('x1', 0.05, 0.35, ease.inOut); draw(stL, s1); stL.style.opacity = String(1 - T.P('x1', 0.45, 0.75));
      g2.style.opacity = String(T.P('x2', 0, 0.3));
      const s2 = T.P('x2', 0.4, 0.85, ease.inOut); draw(stR, s2); stR.style.visibility = s2 > 0 ? 'visible' : 'hidden';
      io(g1L, T.P('x1', 0.2, 0.5), 0, { blur: 0 }); io(preL, T.P('x1', 0.2, 0.5), 0, { blur: 0 });
      io(flatL, T.P('x1', 0.75, 1), 0, { blur: 0 });
      io(g2L, T.P('x2', 0.1, 0.4), 0, { blur: 0 }); io(reL, T.P('x2', 0.7, 1), 0, { blur: 0 });
      io(e20, T.P('x2', 0.75, 1), 0, { blur: 0 }); io(ill, T.P('x1', 0.6, 0.9), 0, { blur: 0 });
      io(kick3, T.P('x3', 0.2, 0.5), exit, { blur: 0 });
      rows.forEach((r, k) => {
        const a = 0.15 + k * 0.2;
        io(r.old, T.P('x3', a, a + 0.15), exit, { blur: 0, dy: 10 });
        r.old.firstChild.style.setProperty('--st', (T.P('x3', a + 0.12, a + 0.25, ease.inOut) * 104) + '%');
        r.ar.set(T.P('x3', a + 0.2, a + 0.3) * (1 - exit));
        io(r.nw, T.P('x3', a + 0.25, a + 0.4), exit, { dy: 14 });
        hls(r.nw, T.P('x3', a + 0.35, a + 0.5));
      });
    };
  },
};

// line style of each tier's arrows on the model (solid / dashed / question)
const SW = [
  '<i style="display:inline-block;width:40px;height:5px;border-radius:3px;background:#C27A12;vertical-align:middle"></i>',
  '<i style="display:inline-block;width:40px;height:0;border-top:4px dashed #C27A12;vertical-align:middle"></i>',
  '<b style="display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;border:2px dashed #838A94;color:#56606C;font:700 18px/1 var(--num)">?</b>',
];
const TIERS = [
  [L('第一层 · 强观察', 'Tier 1 · Strong observation'), L('直接证据', 'DIRECT EVIDENCE'), [L('同一所精英校内部，海外 offer 仍有家庭梯度（E51 · E20）', 'Inside one elite university, overseas offers still follow family background (E51 · E20)'), L('分化前置在申请与录取两关（E76–E78）', 'Sorting is front-loaded at applying and admission (E76–E78)'), L('控制成绩后，家庭背景仍显著（E20 · E61）', 'Family background stays significant with grades controlled (E20 · E61)')]],
  [L('第二层 · 机制', 'Tier 2 · Mechanisms'), L('多源支持', 'SEVERAL SOURCES'), [L('资金要一次备齐，主要靠家庭（E70–E73）', 'Funds needed up front, mainly from family (E70–E73)'), L('可接触 ≠ 可动员（E83–E85）', 'Reachable ≠ mobilized (E83–E85)'), L('“成绩”被提前浇灌（E115 · E117 · E118）', '“Merit” is watered early (E115 · E117 · E118)'), L('资助到账时间带来二次筛选（E92 · E109 · E102）', 'Aid timing creates a second screen (E92 · E109 · E102)')]],
  [L('第三层 · 待检验', 'Tier 3 · To be tested'), L('诚实边界', 'HONEST LIMITS'), [L('去哪一档（EMI）：缺同队列、分家庭背景的数据', 'Which tier (EMI): no same-cohort data by family background'), L('社会、文化资本的独立作用', 'The independent effect of social and cultural capital'), L('国内高校资助能缩小多少差距', 'How much Chinese university aid narrows the gap')]],
];
export const end = {
  id: 'end', chapter: 'fin', speaker: 'M5', budget: 65,
  src: L('完整证据与分层依据：evidence/evidence-master.md（E01–E123）· analysis/group-research-synthesis.md §二', 'Full evidence and tiering: evidence/evidence-master.md (E01–E123) · analysis/group-research-synthesis.md §2'),
  beats: [
    { id: 'z1', dur: 3.2, pdf: true, note: L('退后一步看整条路：所有证据、案例，以及 S 同学拐向国内的红线。', 'Let’s step back and see the full road with every piece of evidence, every case, and Student S’s red detour.') },
    { id: 'z2', dur: 3.0, note: L('回到地位获得模型。第一层实线是直接证据：同校 offer 有家庭梯度，分化前置在申请和录取，控制成绩后家庭仍显著；入学关灰色，未检出。', 'Pull back into the status attainment model. Tier one, solid arrows — our strongest evidence: inside elite schools, overseas offers follow family background, sorting hits at applying and admission, and family stays significant alongside grades. Enrollment is grey: not detected.') },
    { id: 'z3', dur: 2.0, note: L('第二层虚线是机制：流动资金门槛、网络动员、前置浇灌的成绩、资助到账时间，都在意愿和准备关口起作用。', 'Tier two, dashed arrows — mechanisms: up-front liquidity, mobilized networks, pre-invested merit, and aid timing. All enter early at aspire and prepare.') },
    { id: 'z4', dur: 2.0, pdf: true, note: L('第三层问号是诚实边界：去哪一档（EMI）、社会文化资本的独立效应、本土资助缩差效果都待检验；职业地位也超出本研究。', 'Tier three, question marks — honest limits: which tier students reach (EMI), separate effects of social and cultural capital, and Chinese aid’s real impact. Career outcomes lie beyond our study.') },
    { id: 'z5', dur: 2.8, hud: false, note: L('一句话收尾：精英大学缩小了起点差距，却没有拉平出国深造的机会——家庭优势前移到了申请与录取，并与成绩并存。至于李华？他是虚构的，但他面前的门是真实的。谢谢大家，欢迎提问！（停在此帧进入 Q&A）', 'In one sentence: entering an elite university narrows the start, but doesn’t level study abroad — family advantage moves to applying and admission, alongside merit. And Li Hua? He is fictional; the gates before him are real. Thank you — any questions? (Stay on this frame for Q&A.)') },
  ],
  redline: L('第三层只说“待检验”，不要说成“已经发现”。', 'Tier three is “to be tested” — never present it as a finding.'),
  mount(ctx) {
    const { front, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [['z1', L('回到整条路：<mark>三层结论</mark>', 'Back to the whole road: <mark>three tiers of conclusions</mark>')], ['z2', L('回到地位获得模型：出身的箭头在<mark>门后</mark>重新进来', 'Back to the model: origin re-enters <mark>behind the gate</mark>')]], { y: 96 });
    // the status-attainment model again: the road now sits inside the "education" box
    const MD = h('div.layer');
    F.append(MD);
    const msv = svgLayer(MD);
    const RY = 400, GXm = { will: 734, prep: 846, apply: 958, offer: 1070, enroll: 1182, end: 1286 };
    const uBox = rect(msv, 596, 312, 728, 168, { rx: 18, fill: 'rgba(251,248,242,.35)', stroke: C.ink, 'stroke-width': 2.5 });
    const uLbl = put(MD, 'div.kick', { x: 960, y: 284, anchor: 'tc', html: L('<b>本人教育 · U</b> · 放大成五道关口', '<b>OWN EDUCATION · U</b> · OPENED INTO FIVE GATES') });
    const box = (x, title, sub) => put(MD, 'div.card', { x, y: 336, w: 290, h: 118, html: `<div style="padding:${EN ? '16px 18px' : '18px 20px'};text-align:center"><div style="font:700 ${EN ? 27 : 32}px/1.15 var(--serif)">${title}</div><div class="mono" style="font-size:18px;color:#56606C;margin-top:${EN ? 8 : 10}px;letter-spacing:.06em">${sub}</div></div>` });
    const oBox = box(110, L('家庭出身', 'Family origin'), L('V · X · 先赋', 'V · X · ascribed'));
    const dBox = box(1520, L('职业地位', 'Occupational status'), L('W · Y · 后致', 'W · Y · achieved'));
    const inArr = arrow(msv, 404, RY - 6, 590, RY - 6, { color: C.amber, bend: 0, width: 4 });
    const outArr = line(msv, 1330, RY - 6, 1512, RY - 6, { stroke: '#838A94', 'stroke-width': 3, 'stroke-dasharray': '6 7' });
    const outQ = put(MD, 'div', { x: 1421, y: 330, anchor: 'bc', html: L('<div style="text-align:center;font:500 19px/1.35 var(--sans);color:#56606C"><b style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px dashed #838A94;font:700 19px/1 var(--num);margin-bottom:6px">?</b><br>超出本研究</div>', '<div style="text-align:center;font:500 19px/1.35 var(--sans);color:#56606C"><b style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px dashed #838A94;font:700 19px/1 var(--num);margin-bottom:6px">?</b><br>beyond this study</div>') });
    const bus = path(msv, `M255,458 L255,540 L${GXm.enroll},540`, { stroke: '#9A5F0C', 'stroke-width': 2.5 });
    const busL = put(MD, 'div', { x: 268, y: 498, html: L('<span style="font:500 18px/1 var(--mono);letter-spacing:.1em;color:#9A5F0C">出身在门后重新进入</span>', '<span style="font:500 18px/1 var(--mono);letter-spacing:.1em;color:#9A5F0C">ORIGIN RE-ENTERS BEHIND THE GATE</span>') });
    const up = (x, kind) => {
      const g = s('g', { style: 'visibility:hidden' });
      const col = kind === 'ns' ? '#9BA0A7' : C.amber;
      g.append(s('line', { x1: x, y1: 540, x2: x, y2: 432, stroke: col, 'stroke-width': kind === 'solid' ? 5 : 3.5, 'stroke-dasharray': kind === 'solid' ? '0' : kind === 'dash' ? '9 7' : '3 6', 'stroke-linecap': 'round' }));
      g.append(s('path', { d: `M${x - 9},${445} L${x},${430} L${x + 9},${445}`, fill: 'none', stroke: col, 'stroke-width': kind === 'solid' ? 4 : 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
      msv.append(g);
      return g;
    };
    const tag = (x, code, word, cls) => put(MD, 'div', { x, y: 552, anchor: 'tc', html: `<div style="text-align:center"><div class="mono" style="font-size:15px;color:#56606C;letter-spacing:.02em">${code}</div><div style="font:700 18px/1.2 var(--sans);margin-top:4px" class="${cls}">${word}</div></div>` });
    const A1 = [up(GXm.apply, 'solid'), up(GXm.offer, 'solid'), up(GXm.enroll, 'ns')];
    const T1 = [tag(GXm.apply, 'E76–E77', L('显著', 'significant'), 'amber'), tag(GXm.offer, 'E20 E51 E78', L('显著', 'significant'), 'amber'), tag(GXm.enroll, 'E79', L('未检出', 'not detected'), 'muted')];
    const A2 = [up(GXm.will, 'dash'), up(GXm.prep, 'dash')];
    const T2 = [tag(GXm.will, 'E83–E85', L('机制', 'mechanism'), 'amber'), tag(GXm.prep, 'E70–E73', L('机制', 'mechanism'), 'amber')];
    const emiQ = put(MD, 'div', { x: GXm.end + 14, y: 276, anchor: 'bc', html: L('<div style="text-align:center;font:500 18px/1.35 var(--sans);color:#56606C"><b style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px dashed #838A94;font:700 19px/1 var(--num);margin-bottom:4px">?</b><br>去哪一档（EMI）</div>', '<div style="text-align:center;font:500 18px/1.35 var(--sans);color:#56606C"><b style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;border:2px dashed #838A94;font:700 19px/1 var(--num);margin-bottom:4px">?</b><br>which tier (EMI)</div>') });
    const cols = TIERS.map((t, k) => put(F, 'div', {
      x: 110 + k * 576, y: EN ? 622 : 640, w: 548, h: EN ? 330 : 296,
      style: `border-radius:14px;padding:${EN ? '16px 20px' : '18px 22px'};${k === 2 ? 'border:2px dashed #838A94;background:rgba(251,248,242,.6)' : 'background:#FBF8F2;border:1px solid rgba(60,45,20,.14);box-shadow:0 18px 36px -28px rgba(50,35,10,.45)'}`,
      html: `<div style="display:flex;align-items:center;gap:${EN ? 10 : 12}px">${SW[k]}<b style="font:700 ${EN ? 23 : 28}px/1.1 var(--serif);white-space:nowrap">${t[0]}</b><span class="kick" style="${EN ? 'font-size:18px;letter-spacing:.06em;white-space:nowrap' : 'font-size:18px'}">${t[1]}</span></div>
        <ul style="margin:${EN ? '12px' : '14px'} 0 0;padding-left:20px;font:400 ${EN ? 20 : 21}px/${EN ? 1.4 : 1.5} var(--sans);color:#333D4A">${t[2].map((x) => `<li>${x}</li>`).join('')}</ul>`,
    }));
    // z5: the closing frame (held through Q&A) is a full dark card; the
    // argument lands word by word, its two key phrases in amber
    const band = put(F, 'div', { x: 0, y: 0, w: 1920, h: 1080, style: 'background:radial-gradient(ellipse 85% 75% at 40% 45%,#1D2631 0%,#141A22 55%,#0E1218 100%)' });
    band.innerHTML = `<div style="position:absolute;left:150px;top:${EN ? 250 : 290}px;width:1640px"><div class="kick" style="color:#F0B95A">${L('一句话结论 · CENTRAL ARGUMENT', 'CENTRAL ARGUMENT')}</div>
      <div class="arg" style="font:700 ${EN ? 58 : 58}px/${EN ? 1.24 : 1.42} var(--serif);color:#F3EEE4;margin-top:26px;letter-spacing:${EN ? '-.005em' : '.01em'}">${L('考进精英大学缩小了起点差距，但没有拉平出国深造的机会：<br>家庭背景的作用<span style="color:#F0B95A">前移到了申请与录取</span>，并与成绩<span style="color:#F0B95A">同时起作用</span>。', 'Getting into an elite university narrows the starting gap, but does not level access to study abroad: family background <span style="color:#F0B95A">moves forward to applying and admission</span>, and works <span style="color:#F0B95A">alongside merit</span>.')}</div>
      <div class="li" style="font:400 ${EN ? 32 : 34}px/1.3 var(--hand);color:rgba(240,185,90,.88);margin-top:34px">${L('（李华是虚构的。他面前的那几道门，是真实的。）', '(Li Hua is fictional. The gates in front of him are real.)')}</div></div>
      <div class="ty" style="position:absolute;left:150px;right:150px;bottom:72px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1.5px solid rgba(243,238,228,.18);padding-top:26px"><span class="mono" style="color:rgba(243,238,228,.6);font-size:18px;letter-spacing:.12em">${GROUP.en.toUpperCase()} · ${GROUP.course}</span><span style="font:700 44px/1 var(--serif);color:#F3EEE4;letter-spacing:${EN ? '.02em' : '.1em'}">${L('谢谢 · 欢迎提问', 'Thank you · Questions welcome')}</span></div>`;
    const argE = band.querySelector('.arg'), liE = band.querySelector('.li'), tyE = band.querySelector('.ty'), kE = band.querySelector('.kick');
    return (T) => {
      view.alpha = 1;
      st(T, T.P('z5', 0, 0.3));
      const tiers = ['z2', 'z3', 'z4'];
      cols.forEach((c, k) => io(c, T.P(tiers[k], k ? 0.05 : 0.6, k ? 0.6 : 0.95), 0, { dy: 30 }));
      // model frame grows around the shrinking road (map key z2 → 'model')
      const mf = T.P('z2', 0.35, 0.7);
      fade(uBox, mf); uBox.style.visibility = mf > 0 ? 'visible' : 'hidden';
      io(uLbl, T.P('z2', 0.45, 0.75), 0, { blur: 0 });
      io(oBox, T.P('z2', 0.4, 0.7), 0, { dx: -30, dy: 0 });
      io(dBox, T.P('z2', 0.45, 0.75), 0, { dx: 30, dy: 0 });
      inArr.set(T.P('z2', 0.55, 0.72));
      const b = T.P('z2', 0.6, 0.85, ease.inOut);
      draw(bus, b); bus.style.visibility = b > 0 ? 'visible' : 'hidden';
      io(busL, T.P('z2', 0.75, 0.95), 0, { blur: 0 });
      A1.forEach((g, i) => { const p = T.P('z2', 0.8 + i * 0.05, 0.95 + i * 0.02); g.style.visibility = p > 0 ? 'visible' : 'hidden'; g.style.opacity = String(p); g.setAttribute('transform', `translate(0,${(1 - p) * 30})`); });
      T1.forEach((e, i) => io(e, T.P('z2', 0.85 + i * 0.04, 1), 0, { blur: 0, dy: 8 }));
      A2.forEach((g, i) => { const p = T.P('z3', 0.1 + i * 0.1, 0.5 + i * 0.1); g.style.visibility = p > 0 ? 'visible' : 'hidden'; g.style.opacity = String(p); g.setAttribute('transform', `translate(0,${(1 - p) * 30})`); });
      T2.forEach((e, i) => io(e, T.P('z3', 0.3 + i * 0.1, 0.7 + i * 0.1), 0, { blur: 0, dy: 8 }));
      const q = T.P('z4', 0.1, 0.5);
      outArr.style.opacity = String(q); outArr.style.visibility = q > 0 ? 'visible' : 'hidden';
      io(outQ, T.P('z4', 0.2, 0.6), 0, { blur: 0, s0: 0.8 });
      io(emiQ, T.P('z4', 0.3, 0.7), 0, { blur: 0, s0: 0.8 });
      const bz = T.P('z5', 0, 0.45, ease.inOut);
      fade(band, bz > 0 ? 1 : 0); band.style.transform = `translateY(${((1 - bz) * 1080).toFixed(1)}px)`;
      kE.style.opacity = String(T.P('z5', 0.3, 0.5));
      cascade(argE, T.L('z5', 0.35, 0.85)); argE.style.visibility = 'visible';
      liE.style.opacity = String(T.P('z5', 0.75, 1));
      tyE.style.opacity = String(T.P('z5', 0.8, 1));
    };
  },
};

export const credits = {
  id: 'credits', chapter: 'fin', speaker: 'M5', budget: 0, hud: false,
  beats: [
    { id: 'c1', dur: 3.0, note: L('（Q&A 期间停在结论帧；需要展示来源时翻到本页。按 Q 打开 Q&A 预案。）', '(During Q&A stay on the conclusion frame; come here to show sources. Press Q for the Q&A prep.)') },
  ],
  mount(ctx) {
    const { over, night } = ctx;
    const O = h('div.layer');
    over.append(O);
    const S0 = [960, 396]; // the iris closes on the "education" box of the model
    const head = put(O, 'div', { x: 110, y: 84, html: `<div class="kick" style="color:#F0B95A">${L('REFERENCES · 参考文献与证据编号', 'REFERENCES · SOURCES AND EVIDENCE IDS')}</div><div style="font:700 40px/1.2 var(--serif);color:#F3EEE4;margin-top:12px">${L('门后的台阶', 'Steps Behind the Gate')}</div>` });
    const col = (groups) => groups.map(([g, items]) => `<div style="margin-bottom:14px"><div class="mono" style="font-size:17px;letter-spacing:.16em;color:#F0B95A;margin-bottom:6px">${g}</div>${items.map(([sid, txt, eids]) => `<div style="font:400 16px/1.45 var(--sans);color:rgba(243,238,228,.86);margin-bottom:5px">${txt} <span class="mono" style="color:rgba(243,238,228,.45);font-size:14px">${sid} → ${eids}</span></div>`).join('')}</div>`).join('');
    const c1 = put(O, 'div', { x: 110, y: 200, w: 600, html: col(REFS.slice(0, 3)) });
    const c2 = put(O, 'div', { x: 750, y: 200, w: 600, html: col(REFS.slice(3)) });
    const c3 = put(O, 'div', { x: 1410, y: 200, w: 400, html: `<div class="mono" style="font-size:17px;letter-spacing:.16em;color:#F0B95A;margin-bottom:10px">${L(`${GROUP.no} · ${GROUP.en}`, GROUP.en.toUpperCase())}</div>
      ${TEAM.map((m) => `<div style="font:400 18px/1.5 var(--sans);color:rgba(243,238,228,.86);margin-bottom:8px"><b style="color:#F3EEE4">${memberLabel(m)}</b> ${m.name || `<span style="color:rgba(243,238,228,.4)">${L('（姓名）', '(name)')}</span>`} · ${m.module}<br><span class="mono" style="font-size:17px;color:rgba(243,238,228,.5)">${L('案例', 'cases')} ${m.cases}</span></div>`).join('')}
      <div style="font:400 16px/1.6 var(--sans);color:rgba(243,238,228,.7);margin-top:22px">${L('证据库：evidence/evidence-master.md（E01–E123）<br>案例库：evidence/case-bank.md<br>来源索引：evidence/source-registry.md', 'Evidence: evidence/evidence-master.md (E01–E123)<br>Cases: evidence/case-bank.md<br>Sources: evidence/source-registry.md')}</div>
      <div style="font:400 15px/1.6 var(--sans);color:rgba(243,238,228,.5);margin-top:22px">${L('字体：思源宋体 / 思源黑体（Noto Serif SC / Noto Sans SC）· 霞鹜文楷 · Source Serif 4 · Inter · IBM Plex Mono（SIL OFL 1.1）<br>动画：MotionHarness · 一个点 = 一个学生', 'Fonts: Source Serif 4 · Inter · IBM Plex Mono · Noto Serif SC / Noto Sans SC · LXGW WenKai (SIL OFL 1.1)<br>Animation: MotionHarness · one dot = one student')}</div>` });
    return (T) => {
      const p = T.P('c1', 0, 0.45, ease.inOut);
      night.set({ a: 1, x: S0[0], y: S0[1], r: (1 - p) * 2300 });
      rise(head, T.P('c1', 0.4, 0.75), { blur: 0 });
      rise(c1, T.P('c1', 0.5, 0.85), { blur: 0, dy: 30 });
      rise(c2, T.P('c1', 0.58, 0.93), { blur: 0, dy: 30 });
      rise(c3, T.P('c1', 0.66, 1), { blur: 0, dy: 30 });
    };
  },
};
