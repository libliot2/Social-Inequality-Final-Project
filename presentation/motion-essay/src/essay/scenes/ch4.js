// 第四章 · 是成绩，还是家庭（成员 4）——三个几率比 → 锁定成绩 → BCSPS 分岔 → 成绩从哪里来
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, hl, io, vis, stamp, pop, draw, path, line, rect, circ, arrow, count,
  C, ease, clamp, lerp, smooth, mix, css, slot, note, camDiveIn, camPullOut, rig, withDrift, depth, E, lens, forest, L, EN, PRINT,
} from './kit.js';

const SRC20 = L('<b>E20</b> Shen et al. 2022, Table 3 Model 5 · 北大 2017 届，N = 1,367 · 获至少一个海外 offer 的几率比（odds ratio），三项均 p &lt; 0.01 · 单校横截面 logit，自评经济档位', '<b>E20</b> Shen et al. 2022, Table 3 Model 5 · PKU class of 2017, N = 1,367 · odds ratios for at least one overseas offer, all three p &lt; 0.01 · cross-sectional logit, self-rated income tier');
const SRC61 = L('<b>E61</b> 李忠路 2016, Table 7 Model 2 · BCSPS 2010 / 2012 届，N = 4,177 · 多分类 logit，参照组 = 国内读研，控制 211 与成绩 · 与第一章漏斗同属 BCSPS 体系（2006 级重叠）', '<b>E61</b> Li Zhonglu 2016, Table 7 Model 2 · BCSPS classes of 2010 / 2012, N = 4,177 · multinomial logit, reference = graduate study in China, controls for 211 status and grades · same BCSPS panel as the Ch. 1 funnel (2006 cohort overlaps)');
const SRCUP = L('<b>E115</b> Li, Meng, Mu &amp; Wang 2024（高考英语听力，DID）· <b>E118</b> Goodman, Gurantz &amp; Smith 2020（SAT 重考，RD）· <b>E117</b> Chetty, Deming &amp; Friedman 2026（Ivy-Plus）· 跨国跨阶段：只作机制对照', '<b>E115</b> Li, Meng, Mu &amp; Wang 2024 (gaokao English listening, DID) · <b>E118</b> Goodman, Gurantz &amp; Smith 2020 (SAT retakes, RD) · <b>E117</b> Chetty, Deming &amp; Friedman 2026 (Ivy-Plus) · other countries and stages: mechanism contrasts only');

const SRCHU = L('<b>E77 · E78</b> Hu, Kao &amp; Wu 2020, Fig. 4 &amp; Appendix Table A4（logit，平衡读研倾向）· BCSPS 2006 级 · 路径为学生自选，不识别评审方式的因果效应', '<b>E77 · E78</b> Hu, Kao &amp; Wu 2020, Fig. 4 &amp; Appendix Table A4 (logit, balancing the pull to graduate study) · BCSPS 2006 cohort · routes are self-chosen: no causal effect of the admission method is identified');

export const coexist = {
  id: 'coexist', chapter: 'c4', speaker: 'M4', budget: 100, src: SRC20,
  beats: [
    { id: 'g0', dur: 2.8, strap: 'M4', src: L('证据地图 · 第三章钉上：<b>E83–E85</b> 可接触 ≠ 可动员 · 案例 <b>C005 C030–C032</b>', 'Evidence map · pinned from Ch. 3: <b>E83–E85</b> reachable ≠ mobilized · cases <b>C005 C030–C032</b>'), note: L('（交棒）大家好，我是 Yueyang Rao，负责检验学业成绩与家庭背景——李华第三张小纸条写着：交换经历那一栏还空着。我们回到 offer 这道门，直面最大的反驳。', '(Hand-off) Hi, I’m Yueyang Rao, testing merit versus family — Li Hua’s third note: an empty exchange line. Let’s return to the offer gate and face the biggest counter-argument.') },
    { id: 'g1', dur: 2.0, note: L('（互动提问）说实话，大家的第一反应是不是：“拿海外 offer，靠的不就是好成绩吗？”我们来检验控制住成绩之后，家庭背景还剩多少作用。', 'Be honest — isn’t your first reaction: “Getting an overseas offer is just about having good grades”? Let’s test what remains after we hold grades equal.') },
    { id: 'g2', dur: 3.0, note: L('北大模型把三样同时放进来：GPA、短期海外经历、家庭经济档位，三样都显著，几率比分别是 4.014、2.174 和 1.755。单位不同，不能比谁更重要。', 'PKU’s model puts three factors in together — GPA, short-term time abroad, and family income tier. All three are significant: odds ratios of 4.014, 2.174, and 1.755. Different units, so don’t rank them.') },
    { id: 'g3', dur: 2.8, pdf: true, note: L('关键在于：找两位 GPA 和海外经历完全相同的北大同学，家庭经济每高一档，拿到海外 offer 的几率仍乘以 1.755——直白说，成绩完全一样时，获 offer 的优势依然明显拉大（注意是几率，不是概率）。', 'Here’s the takeaway: take two PKU students with the exact same GPA and exchange record. Each step up in family income still multiplies the odds of an overseas offer by 1.755 — noticeably higher odds at identical grades, though odds are not probability.') },
    { id: 'g4', dur: 2.8, pdf: true, src: SRC61, note: L('另一项 BCSPS 切片把海外读研和国内读研对比：控制 211 和成绩后，家庭收入与父母教育对海外读研显著为正，对直接工作则没有梯度。', 'A second BCSPS slice compares going abroad against domestic grad school. Holding 211 status and grades constant, family income and parents’ education strongly predict going abroad, but stay flat for straight-to-work.') },
    { id: 'g5', dur: 3.0, src: SRCHU, note: L('为什么海外路径更放大家庭？看同一批 BCSPS 学生：国内考研以笔试为主，家庭 SES 系数接近 0；海外整体评估则明显大于 0。作者归因于考试，我们联系 Bourdieu：整体评估给家庭资本更多兑换空间。', 'Why does going abroad amplify family more? In one BCSPS cohort, China’s standardized exam shows family SES near zero, while holistic overseas applications show a clear positive gap. The authors credit exams; we add Bourdieu — holistic review rewards experiences and essays tied to family capital.') },
  ],
  redline: L('别说“收入升一档，概率高 75.5%”（这是 odds，不是概率）；别比较 4.014 和 1.755 谁更重要。', 'Do not say “one income tier raises the probability by 75.5%” (these are odds); do not rank 4.014 against 1.755.'),
  mount(ctx) {
    const { front, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    // one camera for the whole scene; each shot is a full-frame group that hands
    // over to the next in depth (no empty frame between shots)
    const Cm = h('div.layer'), G1 = h('div.layer'), G2 = h('div.layer'), G4 = h('div.layer'), G5 = h('div.layer');
    F.append(Cm);
    Cm.append(G1, G2, G4, G5);
    const st = slot(F, [
      ['g1', ''],
      ['g2', L('三样东西<mark>同时</mark>显著', 'Three factors, all significant <mark>at once</mark>')],
      ['g3', L('成绩相同时，家庭经济每高一档，几率 <mark>× 1.755</mark>', 'Same grades: each family income tier, odds <mark>× 1.755</mark>')],
      ['g4', L('海外这条路，比国内读研更<mark>放大家庭背景</mark>', 'Going abroad <mark>amplifies family background</mark> more than staying')],
      ['g5', L('考试为主 vs 整体评估：<mark>评审方式</mark>不同，家庭的影响也不同', 'Test or holistic review: <mark>how you are judged</mark> changes family’s weight')],
    ]);
    // method details stay in the source line on stage; the uploaded PDF keeps them here too
    const kick2 = put(F, 'div.kick', { x: 110, y: 196, html: PRINT ? L('北大 2017 届 · Table 3 Model 5 · N = 1,367 · 获海外 offer 的<b>几率比（odds ratio）</b>', 'PKU CLASS OF 2017 · TABLE 3 MODEL 5 · N = 1,367 · <b>ODDS RATIOS</b> FOR AN OVERSEAS OFFER') : L('北大 2017 届 · 获海外 offer 的<b>几率比（odds ratio）</b>', 'PKU CLASS OF 2017 · <b>ODDS RATIOS</b> FOR AN OVERSEAS OFFER') });
    const kick5 = put(F, 'div.kick', { x: 110, y: 196, html: PRINT ? L('<b>同一批 BCSPS 学生</b> · 家庭 SES 的系数 · 平衡读研倾向后', '<b>ONE BCSPS COHORT</b> · FAMILY-SES COEFFICIENT · AFTER BALANCING THE PULL TO GRADUATE STUDY') : L('<b>同一批 BCSPS 学生</b> · 家庭 SES 系数（logit）', '<b>ONE BCSPS COHORT</b> · FAMILY-SES COEFFICIENT (LOGIT)') });

    // ---------- shot 1 · g1: the objection, as one big speech bubble
    const BF = EN ? 76 : 84;
    const bubble = put(G1, 'div.bubble', { x: 960, y: 520, anchor: 'cc', style: `font-size:${BF}px;text-align:center;padding:34px 56px`, html: L('拿 offer，靠的不就是<br><span class="gw">成绩吗？</span>', 'Isn’t an offer just about<br><span class="gw">grades?</span>') });
    const gw = bubble.querySelector('.gw');
    const bubK = put(G1, 'div.kick', { x: 960, y: 352, anchor: 'tc', html: L('最自然的反驳', 'THE OBVIOUS OBJECTION') });
    // the word "grades" leaves the bubble and becomes the first factor's title
    const flyer = put(Cm, 'div', { x: 0, y: 0, style: `display:grid;place-items:center;font:700 ${BF}px/1.25 var(--serif);transform-origin:0 0` });
    flyer.innerHTML = `<span style="grid-area:1/1">${L('成绩吗？', 'grades?')}</span><span style="grid-area:1/1">GPA</span>`;
    const [flyA, flyB] = flyer.children;

    // ---------- shot 2 · g2–g3: three factors on open paper, then grades held equal
    const ruler = `<svg width="440" height="120"><line x1="20" y1="80" x2="420" y2="80" stroke="#17202B" stroke-width="2.5"/>${[2, 2.5, 3, 3.5, 4].map((v, k) => `<line x1="${20 + k * 100}" y1="71" x2="${20 + k * 100}" y2="89" stroke="#17202B" stroke-width="2.5"/><text x="${20 + k * 100}" y="114" text-anchor="middle" font-size="20" fill="#56606C" font-family="Essay Num">${v.toFixed(1)}</text>`).join('')}<path d="M120,56 L120,46 L320,46 L320,56" fill="none" stroke="#C27A12" stroke-width="3.5"/><text x="220" y="32" text-anchor="middle" font-size="23" fill="#9A5F0C" font-weight="700">${L('+1 分', '+1 point')}</text></svg>`;
    const toggle = `<div style="display:flex;align-items:center;justify-content:center;gap:20px;height:120px;font:500 26px/1 var(--sans);color:#333D4A"><span>${L('没有', 'No')}</span><span style="position:relative;width:112px;height:56px;border-radius:28px;background:#C27A12"><i style="position:absolute;right:6px;top:6px;width:44px;height:44px;border-radius:50%;background:#FBF8F2"></i></span><span style="font-weight:700;color:#17202B">${L('有', 'Yes')}</span></div>`;
    const ladder = `<svg width="440" height="150" style="overflow:visible">${[0, 1, 2, 3, 4].map((k) => `<rect x="${12 + k * 84}" y="${124 - k * 20}" width="76" height="${22 + k * 20}" rx="3" fill="${k === 2 ? '#C27A12' : k === 1 ? '#E3B977' : '#E9E2D4'}"/>`).join('')}
      <text x="${12 + 1.5 * 84 + 38}" y="40" text-anchor="middle" font-size="23" fill="#9A5F0C" font-weight="700">${L('+1 档', '+1 tier')}</text>
      ${[[1, L('甲', 'A')], [2, L('乙', 'B')]].map(([k, t]) => `<g class="mk" style="opacity:0"><circle cx="${12 + k * 84 + 38}" cy="${124 - k * 20 - 26}" r="19" fill="#17202B"/><text x="${12 + k * 84 + 38}" y="${124 - k * 20 - 19}" text-anchor="middle" font-size="20" font-weight="700" fill="#F3EEE4" font-family="var(--sans)">${t}</text></g>`).join('')}</svg>`;
    const FACT = [
      [L('GPA', 'GPA'), L('本科 GPA 每高 1 分', 'per extra GPA point'), ruler, E.E20.gpaOR],
      [L('短期海外经历', 'Time abroad'), L('本科期间有 vs 没有', 'some vs none, as an undergraduate'), toggle, E.E20.abroadOR],
      [L('家庭经济', 'Family income'), L('自评五档，每高一档', 'per tier, self-rated (1–5)'), ladder, E.E20.econOR],
    ];
    const CX = [360, 960, 1560], CY = 258;
    // where the three columns settle in g3: two held factors step back to the left, family income comes forward
    const TO = [[330, 236, 0.6], [330, 520, 0.6], [1220, 232, 1.12]];
    const cols = FACT.map(([t, u, illo, v], i) => {
      const o = put(G2, 'div', { x: CX[i], y: CY, w: 540, anchor: 'tc', style: 'transform-origin:50% 0' });
      o.innerHTML = `<div class="ci" style="text-align:center">
        <div class="ct" style="font:700 ${EN ? 44 : 48}px/1.15 var(--serif)">${t}</div>
        <div style="font:500 ${EN ? 23 : 25}px/1.3 var(--sans);color:#56606C;margin-top:10px">${u}</div>
        <div style="height:150px;margin-top:20px;display:flex;justify-content:center;align-items:flex-end">${illo}</div>
        <div class="num" style="font-size:124px;margin-top:24px;color:${i === 2 ? '#9A5F0C' : '#17202B'}"><span class="hl v" style="--hl:0%;background-image:linear-gradient(#F7E27A,#F7E27A)">× 1.000</span></div></div>`;
      o.style.visibility = 'visible';
      return { o, ci: o.querySelector('.ci'), ct: o.querySelector('.ct'), v: o.querySelector('.v'), mk: [...o.querySelectorAll('.mk')], val: v };
    });
    const rules = [660, 1260].map((x) => put(G2, 'div', { x, y: 290, w: 1.5, h: 390, style: 'background:#D2C8B6' }));
    const units = put(G2, 'div.hand', { x: 960, y: 716, anchor: 'tc', html: L('单位各不相同 → 不能比谁大谁小', 'different units → cannot be ranked') });
    const pv = put(G2, 'div.chip.unk', { x: 1810, y: 860, anchor: 'tr', html: L('横截面关联 · 自评经济档位', 'Cross-sectional logit · self-rated income'), style: 'font-size:19px' });
    const lockB = put(G2, 'div.chip.ink', { x: 330, y: 806, anchor: 'tc', style: 'font-size:20px;padding:9px 18px', html: `<svg width="14" height="16" viewBox="0 0 14 16"><rect x="1" y="7" width="12" height="9" rx="2" fill="#F3EEE4"/><path d="M3.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#F3EEE4" stroke-width="2"/></svg>${L('控制住 · 甲乙相同', 'held equal for A and B')}` });
    const illus = put(G2, 'div.small', { x: 1220, y: 728, anchor: 'tc', html: L('甲、乙：两位假设的同学（示意）', 'A, B: two hypothetical students (illustration)') });
    const oddsN = put(G2, 'div.hand', { x: 1220, y: 774, anchor: 'tc', html: L('几率（odds）× 1.755，不是“概率高 75.5%”', 'odds × 1.755 — not “75.5% more likely”') });

    // ---------- shot 3 · g4: one cohort forks three ways (opens out from its origin)
    const O = [400, 580];
    const ends = [[1060, 330], [1060, 580], [1060, 830]];
    const fsv = svgLayer(G4);
    const br = ends.map((e, j) => path(fsv, `M${O} C${O[0] + 300},${O[1]} ${e[0] - 320},${e[1]} ${e[0]},${e[1]}`, { stroke: j === 0 ? C.amber : j === 1 ? C.ink3 : C.grey, 'stroke-width': j === 0 ? 10 : 5, 'stroke-linecap': 'round' }));
    const ring = circ(fsv, O[0], O[1], 30, { fill: 'none', stroke: C.ink, 'stroke-width': 2 });
    const node0 = circ(fsv, O[0], O[1], 15, { fill: C.ink });
    const pulses = [0, 1, 2].map(() => circ(fsv, 0, 0, 7, { fill: '#F7E27A', stroke: C.amberD, 'stroke-width': 2 }));
    const oN = put(G4, 'div', { x: O[0], y: O[1] - 52, anchor: 'bc', html: `<div style="text-align:center"><div class="kick">${L('BCSPS 2010 / 2012 届毕业生', 'BCSPS GRADUATES · 2010 / 2012')}</div><div style="font:700 ${EN ? 40 : 44}px/1.2 var(--serif);margin-top:10px">${L('毕业去向', 'After graduation')}</div>${PRINT ? '<div class="small">N = 4,177</div>' : ''}</div>` });
    // branch labels live on the camera layer: two of them travel on into g5
    const eN = [L('海外读研', 'Graduate study abroad'), L('国内读研<span class="ref" style="font:500 24px/1 var(--sans);color:#56606C">（参照组）</span>', 'Graduate study in China <span class="ref" style="font:500 24px/1 var(--sans);color:#56606C">(reference)</span>'), L('直接工作', 'Straight to work')]
      .map((t, j) => put(Cm, 'div', { x: ends[j][0] + 28, y: ends[j][1] - 24, html: `<span style="font:700 ${EN ? 38 : 42}px/1.2 var(--serif)">${t}</span>` }));
    const refSpan = eN[1].querySelector('.ref');
    const up = put(G4, 'div', { x: 1088, y: 378, html: `<div style="font:600 ${EN ? 25 : 27}px/1.5 var(--sans);color:#9A5F0C">${L('家庭收入（对数）', 'family income (log)')} <span class="num" style="font-size:32px">β +${E.E61.incomeB.toFixed(3)}***</span></div><div style="font:600 ${EN ? 25 : 27}px/1.5 var(--sans);color:#9A5F0C">${L('父母大专及以上', 'parent with college degree')} <span class="num" style="font-size:32px">β +${E.E61.parentEduB.toFixed(3)}***</span></div>` });
    const bRead = put(G4, 'div.hand.s', { x: 1088, y: 470, html: L('β &gt; 0：比起国内读研，更可能去海外', 'β &gt; 0: more likely abroad than at home') });
    const flat = put(G4, 'div', { x: 1088, y: 874, html: `<span style="font:500 ${EN ? 23 : 25}px/1.3 var(--sans);color:#56606C">${L('收入、父母教育：无显著梯度', 'income, parents’ education: no significant gradient')}</span>` });
    const ctrl = put(G4, 'div.small', { x: 150, y: 860, w: 640, html: `<b>${L('同时控制', 'Held constant')}</b>${L('：是否 211、学业成绩', ': 211 status · grades')}${PRINT ? L(' · 多分类 logit · 与第一章漏斗同属 BCSPS 体系 → 互补切片，不算独立复制', ' · multinomial logit · same BCSPS panel as the Ch. 1 funnel → a complementary slice, not an independent replication') : ''}` });

    // ---------- shot 4 · g5: one wide coefficient axis; zero is the hero line
    const fmin = -0.2, fmax = 1.5, X0 = 600, XW = 1040;
    const X = (v) => X0 + ((v - fmin) / (fmax - fmin)) * XW;
    const asv = svgLayer(G5);
    const grid = [0.5, 1, 1.5].map((v) => line(asv, X(v), 316, X(v), 664, { stroke: C.rule, 'stroke-width': 1.5, 'stroke-dasharray': '5 7' }));
    const zero = line(asv, X(0), 304, X(0), 672, { stroke: C.ink, 'stroke-width': 3.5 });
    const ticks = put(G5, 'div', { x: 0, y: 678, html: [0, 0.5, 1, 1.5].map((v) => `<span style="position:absolute;left:${X(v)}px;transform:translateX(-50%);font:600 21px/1 var(--num);color:#56606C">${v === 0 ? '0' : v.toFixed(1)}</span>`).join('') });
    const zeroL = put(G5, 'div', { x: X(0), y: 712, anchor: 'tc', html: `<span style="font:600 ${EN ? 21 : 22}px/1 var(--sans);color:#17202B">${L('0 = 家庭 SES 无差异', '0 = no family-SES gap')}</span>` });
    const legend = put(G5, 'div', { x: X0 + XW, y: 712, anchor: 'tr', html: `<span class="mono" style="font-size:17px;color:#56606C">${PRINT ? L('Appendix Table A4 精确 logit 系数 · ', 'Appendix Table A4 exact logit coefficients · ') : ''}${L('点 = 估计值 · 横线 = 95% CI', 'dot = estimate · bar = 95% CI')}</span>` });
    const subs = [[300, L('考研 · 标准化考试为主', 'ENTRANCE EXAM · STANDARDIZED TEST'), '#56606C'], [530, L('申请 · 整体评估', 'APPLICATION · HOLISTIC REVIEW'), '#9A5F0C']]
      .map(([y, t, c]) => put(G5, 'div.kick', { x: 150, y, html: `<span style="color:${c}">${t}</span>` }));
    const ROWS = [
      [352, L('报名考研', 'Registers for exam'), L('有读研意向者中', 'among those seeking grad study'), E.E77.gsee, '#7F858D', L('0.004 · 不显著', '0.004 · n.s.')],
      [420, L('考研后录取', 'Admitted after exam'), L('参加考研者中', 'among exam takers'), E.E77.gseeAdmit, '#56606C', L('0.108* · 微弱正向', '0.108* · weak +')],
      [582, L('申请海外项目', 'Applies abroad'), L('有读研意向者中', 'among those seeking grad study'), E.E77.apply, C.amber, L('1.220*** · 显著', '1.220*** · sig.')],
      [650, L('海外获录取', 'Admitted abroad'), L('申请者中', 'among applicants'), E.E77.admit, C.amber, L('0.825*** · 显著', '0.825*** · sig.')],
    ].map(([y, lbl, sub, v, col, tag]) => ({
      y, v, col,
      lab: put(G5, 'div', { x: 150, y: y - 28, html: `<div style="font:700 ${EN ? 28 : 30}px/1.1 var(--serif)">${lbl}</div><div style="font:500 ${EN ? 18 : 19}px/1.3 var(--sans);color:#56606C;margin-top:4px">${sub}</div>` }),
      ci: line(asv, X(0), y, X(0), y, { stroke: col, 'stroke-width': 7, 'stroke-linecap': 'round' }),
      dot: circ(asv, X(0), y, 13, { fill: col, stroke: '#FBF8F2', 'stroke-width': 3 }),
      tag: put(G5, 'div', { x: X(v[2]) + 22, y, anchor: 'cl', html: `<span style="font:700 ${EN ? 23 : 24}px/1 var(--num);color:${col === C.amber ? '#9A5F0C' : col}">${tag}</span>` }),
    }));
    const noteCol = (x, w, head, body, red) => put(G5, 'div', { x, y: 772, w, html: red
      ? `<div style="border-left:3px solid #B4412E;padding-left:16px;font:500 ${EN ? 21 : 22}px/1.45 var(--sans);color:#B4412E">${body}</div>`
      : `<div class="kick">${head}</div><div style="font:500 ${EN ? 22 : 24}px/1.45 var(--sans);margin-top:10px;color:#333D4A">${body}</div>` });
    const authorC = noteCol(150, 480, `<b>${L('作者解释', 'THE AUTHORS’ READING')}</b>`, L('以考试为主的评审，可能<b>削弱</b>家庭背景的作用', 'Test-based admission may <b>weaken</b> the role of family background'));
    const ourC = noteCol(690, 600, `<b>${L('我们的理论联系', 'OUR THEORETICAL LINK')}</b> · Bourdieu`, L('整体评估还看经历、推荐信与文书，更容易把家庭的<b class="amber">文化与经济资本</b>兑换成“优秀”', 'Holistic review also weighs experience, references and essays — easier ways to convert a family’s <b class="amber">cultural and economic capital</b> into “excellence”'));
    const capC = noteCol(1350, 440, '', L('走哪条路是学生自己选的 → 这是路径比较，不是评审方式的因果效应', 'Students choose their route → a comparison of paths, not the causal effect of the admission method'), true);
    // g4 → g5: the two study-route labels travel to become the axis group headers
    const MOVE = [[0, 150, 466], [1, 150, 236]];

    let brLen = null;
    return (T) => {
      const cam = camDiveIn(T, 'g1', 'offer', 6);
      view.m = cam.m; view.alpha = T.started('g1') ? cam.a : 0;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      // scene camera: settle on the family-income column in g3, back to wide for the fork,
      // a slow push along the axis in g5, plus idle drift once the dive has landed
      const m = rig(T, [
        ['g3', 0.1, 0.9, [1220, 470], 1.025],
        ['g4', 0, 0.45, [960, 540], 1],
        ['g5', 0.3, 1, [1100, 480], 1.02],
      ]);
      Cm.style.transform = css(withDrift(T, m, T.P('g1', 0.6, 1) * (1 - exit)));

      // ---- shot 1
      const g2in = T.P('g2', 0, 0.45);
      depth(G1, 1, g2in);
      io(bubble, T.P('g1', 0.45, 0.85), 0, { dy: 30, s0: 0.9 });
      io(bubK, T.P('g1', 0.6, 0.95), 0, { blur: 0 });
      const fu = T.L('g2', 0, 0.62);
      gw.style.visibility = T.started('g2') ? 'hidden' : '';
      if (T.started('g2') && fu < 1) {
        vis(flyer, 1);
        flyer.style.opacity = '1';
        const bw = bubble.offsetWidth, bh = bubble.offsetHeight;
        const sx = 960 - bw / 2 + gw.offsetLeft + gw.offsetWidth / 2, sy = 520 - bh / 2 + gw.offsetTop + gw.offsetHeight / 2;
        const c0 = cols[0];
        const tx = CX[0], ty = CY + c0.ct.offsetTop + c0.ct.offsetHeight / 2;
        const e = ease.inOut(fu);
        const sc = lerp(1, (EN ? 44 : 48) / BF, e);
        const fw = flyer.offsetWidth, fh = flyer.offsetHeight;
        const cx = lerp(sx, tx, e), cy = lerp(sy, ty, e) - 70 * Math.sin(Math.PI * e);
        flyer.style.transform = `translate(${(cx - (fw * sc) / 2).toFixed(2)}px,${(cy - (fh * sc) / 2).toFixed(2)}px) scale(${sc.toFixed(4)})`;
        // ink in step with the bubble fading away under it
        flyer.style.color = mix(C.paper, C.ink, clamp(g2in * 1.15));
        const sw = smooth(0.35, 0.75, fu);
        flyA.style.opacity = String(1 - sw); flyB.style.opacity = String(sw);
      } else vis(flyer, 0);

      // ---- shot 2
      const out4 = T.P('g4', 0, 0.4);
      depth(G2, 1, out4);
      io(kick2, T.P('g2', 0.15, 0.5), out4, { blur: 0 });
      const lock = T.P('g3', 0.05, 0.6, ease.inOut);
      cols.forEach((c, i) => {
        // staggered so the two held columns do not cross
        const lk = T.P('g3', [0.02, 0.14, 0.06][i], [0.5, 0.62, 0.6][i], ease.inOut);
        io(c.ci, T.P('g2', 0.22 + i * 0.14, 0.58 + i * 0.14), 0, { dy: 36 });
        // the first title arrives by flight
        if (i === 0) c.ct.style.opacity = String(T.L('g2', 0, 0.62) >= 1 ? 1 : 0);
        const [tx, ty, ts] = TO[i];
        const sc = lerp(1, ts, lk);
        c.o.style.transform = `translate(-50%,0) translate(${lerp(0, tx - CX[i], lk).toFixed(2)}px,${lerp(0, ty - CY, lk).toFixed(2)}px) scale(${sc.toFixed(4)})`;
        if (i < 2) {
          c.o.style.opacity = String(lerp(1, 0.5, lk));
          c.o.style.filter = lk > 0.001 ? `blur(${(1.1 * lk).toFixed(2)}px) saturate(${(1 - 0.6 * lk).toFixed(3)})` : '';
        }
        if (T.started('g2') && !T.done('g2')) count(c.v, T.P('g2', 0.35 + i * 0.14, 0.78 + i * 0.07), 1, c.val, (v) => '× ' + v.toFixed(3));
        else c.v.textContent = '× ' + (T.done('g2') ? c.val : 1).toFixed(3);
        if (i === 2) {
          hl(c.v, T.P('g3', 0.55, 0.85));
          c.mk.forEach((g, k) => { const p = T.P('g3', 0.4 + k * 0.1, 0.65 + k * 0.1, ease.back); g.style.opacity = String(clamp(p * 2)); g.style.transformBox = 'fill-box'; g.style.transformOrigin = '50% 100%'; g.style.transform = `scale(${lerp(0.4, 1, p).toFixed(3)})`; });
        }
      });
      rules.forEach((r, i) => fade(r, T.P('g2', 0.3 + i * 0.1, 0.7) * (1 - lock)));
      wipe(units, T.P('g2', 0.75, 1, ease.linear) * (1 - T.P('g3', 0, 0.3)));
      io(pv, T.P('g2', 0.8, 1), 0, { blur: 0 });
      io(lockB, T.P('g3', 0.4, 0.75), 0, { dy: 12 });
      io(illus, T.P('g3', 0.5, 0.8), 0, { blur: 0 });
      wipe(oddsN, T.P('g3', 0.7, 1, ease.linear));

      // ---- shot 3
      const in4 = T.P('g4', 0.1, 0.55);
      const out5 = Math.max(exit, T.P('g5', 0, 0.4));
      depth(G4, in4, out5, { origin: `${O[0]}px ${O[1]}px`, k: 0.08 });
      fade(node0, in4); fade(ring, in4 * (0.25 + 0.2 * Math.sin(T.amb * 2.4)));
      ring.setAttribute('r', String(26 + 4 * Math.sin(T.amb * 2.4)));
      br.forEach((b, j) => { const p = T.P('g4', 0.2 + j * 0.08, 0.66 + j * 0.08, ease.inOut); draw(b, p); b.style.visibility = p > 0 ? 'visible' : 'hidden'; });
      io(oN, T.P('g4', 0.15, 0.5), 0, { blur: 0 });
      io(up, T.P('g4', 0.68, 0.95), 0, { dx: -16, dy: 0, blur: 0 });
      wipe(bRead, T.P('g4', 0.85, 1, ease.linear));
      io(flat, T.P('g4', 0.78, 1), 0, { blur: 0 });
      io(ctrl, T.P('g4', 0.8, 1), 0, { blur: 0 });
      // the amber branch keeps flowing while the speaker holds the frame
      const flow = T.P('g4', 0.7, 0.9) * (1 - out5);
      if (flow > 0) {
        if (brLen == null) brLen = br[0].getTotalLength();
        pulses.forEach((pc, k) => {
          const u = (T.amb * 0.32 + k / 3) % 1;
          const pt = br[0].getPointAtLength(u * brLen);
          pc.setAttribute('cx', pt.x); pc.setAttribute('cy', pt.y);
          fade(pc, flow * smooth(0, 0.08, u) * (1 - smooth(0.9, 1, u)));
        });
      } else pulses.forEach((pc) => fade(pc, 0));
      // branch labels: enter with the fork; two of them carry on into g5
      // the two labels take curved, non-crossing paths: "abroad" slides left first,
      // "in China" rises first
      const mv = T.L('g5', 0, 0.6);
      const fast = (u) => ease.inOut(clamp(u * 1.6)), slow = (u) => ease.inOut(clamp(u * 1.6 - 0.6));
      eN.forEach((e, j) => {
        const p = T.P('g4', 0.5 + j * 0.06, 0.8 + j * 0.05);
        const mvd = MOVE.find(([k]) => k === j);
        const q = mvd ? exit : out5;
        if (!vis(e, p * (1 - q))) return;
        e.style.opacity = String(clamp(p * 1.2) * (1 - q));
        let dx = 0, dy = (1 - p) * 14;
        if (mvd) { const [ex, ey] = j === 0 ? [fast(mv), slow(mv)] : [slow(mv), fast(mv)]; dx = lerp(0, mvd[1] - (ends[j][0] + 28), ex); dy += lerp(0, mvd[2] - (ends[j][1] - 24), ey); }
        e.style.transform = `translate(${dx.toFixed(2)}px,${dy.toFixed(2)}px)`;
      });
      refSpan.style.opacity = String(1 - smooth(0, 0.4, T.L('g5', 0, 0.55)));

      // ---- shot 4
      depth(G5, T.P('g5', 0.1, 0.5), exit);
      io(kick5, T.P('g5', 0.2, 0.55), exit, { blur: 0 });
      const ax = T.P('g5', 0.2, 0.55, ease.inOut);
      zero.setAttribute('y1', String(lerp(488, 304, ax))); zero.setAttribute('y2', String(lerp(488, 672, ax)));
      fade(zero, ax);
      grid.forEach((g, i) => fade(g, T.P('g5', 0.3 + i * 0.05, 0.6 + i * 0.05)));
      fade(ticks, T.P('g5', 0.35, 0.65));
      io(zeroL, T.P('g5', 0.4, 0.7), 0, { blur: 0 });
      io(legend, T.P('g5', 0.75, 1), 0, { blur: 0 });
      subs.forEach((sb, i) => io(sb, T.P('g5', 0.4 + i * 0.08, 0.7 + i * 0.08), 0, { blur: 0 }));
      ROWS.forEach((r, i) => {
        io(r.lab, T.P('g5', 0.3 + i * 0.06, 0.6 + i * 0.06), 0, { dx: -14, dy: 0, blur: 0 });
        // the estimate slides off the zero line to where the study puts it, then its CI opens
        const p = T.P('g5', 0.38 + i * 0.08, 0.72 + i * 0.08, ease.out5);
        const ci = T.P('g5', 0.5 + i * 0.08, 0.8 + i * 0.08);
        const x = lerp(X(0), X(r.v[0]), p);
        r.dot.setAttribute('cx', x.toFixed(2));
        r.ci.setAttribute('x1', (x + (X(r.v[1]) - X(r.v[0])) * ci).toFixed(2));
        r.ci.setAttribute('x2', (x + (X(r.v[2]) - X(r.v[0])) * ci).toFixed(2));
        fade(r.dot, clamp(p * 4)); fade(r.ci, ci);
        io(r.tag, T.P('g5', 0.72 + i * 0.06, 0.92 + i * 0.03), 0, { dx: -10, dy: 0, blur: 0 });
      });
      io(authorC, T.P('g5', 0.7, 0.9), 0, { dy: 16 });
      io(ourC, T.P('g5', 0.8, 0.96), 0, { dy: 16 });
      io(capC, T.P('g5', 0.88, 1), 0, { blur: 0 });
    };
  },
};

// ---- merit is pre-shaped ------------------------------------------------------
const TANK = { x: 690, y: 470, w: 540, h: 420 };
export const merit = {
  id: 'merit', chapter: 'c4', speaker: 'M4', budget: 65, src: SRCUP,
  beats: [
    { id: 'h1', dur: 2.6, note: L('再追问一步：就算控制了成绩，GPA、语言、科研、交换这些“成就信号”本身是中立的吗？', 'Now ask one step deeper: even when we control for grades, are those merit signals — GPA, tests, research, exchanges — truly neutral?') },
    { id: 'h2', dur: 3.2, note: L('三项上游研究指向同一机制：中国高考加入英语听力，城乡入学差距扩大约 30%；美国 SAT 重考差异解释约一成收入差距；常春藤同分时前 1% 家庭入学率超中产两倍。', 'Three upstream studies point to the same mechanism: adding English listening to China’s gaokao widened the urban-rural gap by 30 percent; SAT retakes explain a tenth of the US income gap; and at Ivy-Plus schools, top-1-percent students attend twice as often at the same score.') },
    { id: 'h3', pdf: true, dur: 2.4, src: L('<b>C028</b> 华科飞跃手册 2020 · <b>C027</b> Casper，Liu 2026（S035）正文 pp.7–8、Appendix A #2 · 学历与基线未匹配，不是因果对照', '<b>C028</b> HUST handbook 2020 · <b>C027</b> Casper, Liu 2026 (S035) pp.7–8, Appendix A #2 · backgrounds not matched; not a causal comparison'), note: L('所以“只看成绩”并不自动公平：S 成绩够了仍留下，而职校背景的 Casper 靠借款、家庭储蓄和兼职才读完英国硕士。', 'So “grades only” isn’t automatically fair. S had top grades and still stayed home, while Casper, from a vocational college, finished a UK master’s only through loans, savings, and part-time jobs.') },
    { id: 'h4', dur: 1.8, src: L('社会学读法 · 数据事实：E20 E61 E77 E78 · 机制对照 E115 E117 E118 · 概念：Lecture 4（地位获得、人力资本、文化资本）· 解释为本组的理论联系', 'Sociological reading · facts: E20 E61 E77 E78 · mechanism contrasts E115 E117 E118 · concepts: Lecture 4 (status attainment, human capital, cultural capital) · the reading is our theoretical link'), note: L('用 Blau–Duncan 看，后致成绩与先赋家庭同时起作用，成绩里也含着家庭前置投入。下面交给 Xiaoyu，看高校资助能否补上这个缺口。', 'In Blau-Duncan terms, achieved merit and ascribed family work together — and merit itself carries early family investment. Still open: how the same student would fare on equal tracks. Now Xiaoyu will ask whether university aid can close this gap.') },
  ],
  redline: L('别说“美国研究证明中国也一样”——只说机制相同，不搬效应量。S 与 Casper 不是匹配对照。', 'Do not say US studies prove China is the same — say the mechanism is similar, without effect sizes. S and Casper are not a matched comparison.'),
  mount(ctx) {
    const { front, back, view } = ctx;
    const F0 = h('div.layer'), B = h('div.layer'), F = h('div.layer');
    front.append(F0); back.append(B);
    F0.append(F);
    const st = slot(F0, [
      ['h1', L('“成绩”本身是<mark>中立</mark>的吗？', 'Is “merit” itself <mark>neutral</mark>?')],
      ['h2', L('“成绩”本身，也被家庭资源<mark>提前浇灌</mark>', '“Merit” itself is <mark>watered early</mark> by family resources')],
      ['h3', L('“只看成绩”并不<mark>自动中立</mark>', '“Grades only” is not <mark>automatically neutral</mark>')],
    ]);
    const sv = svgLayer(B);
    const tankBody = rect(sv, TANK.x, TANK.y, TANK.w, TANK.h, { rx: 26, fill: 'rgba(251,248,242,.9)', stroke: C.ink, 'stroke-width': 3 });
    const clipId = 'tankclip';
    const defs = s('defs', {}, [s('clipPath', { id: clipId }, [s('rect', { x: TANK.x + 3, y: TANK.y + 3, width: TANK.w - 6, height: TANK.h - 6, rx: 24 })])]);
    sv.append(defs);
    const water = s('g', { 'clip-path': `url(#${clipId})` });
    const wRect = s('rect', { x: TANK.x, y: TANK.y + TANK.h, width: TANK.w, height: TANK.h, fill: '#E3B977' });
    const wave = s('path', { fill: '#E3B977' });
    water.append(wRect, wave);
    sv.append(water);
    const tankL = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 44, anchor: 'tc', html: L('<div style="font:700 48px/1 var(--serif);text-align:center">成就信号</div>', '<div style="font:700 46px/1 var(--serif);text-align:center">Merit signals</div>') });
    const sig = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 124, anchor: 'tc', w: 440, html: `<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">${['GPA', L('语言', 'Languages'), L('科研', 'Research'), L('竞赛', 'Contests'), L('交换', 'Exchange')].map((t) => `<span class="chip" style="font-size:24px;padding:8px 20px">${t}</span>`).join('')}</div>` });
    const CARDS = [
      [L('中国 · 高考英语听力', 'CHINA · GAOKAO ENGLISH LISTENING'), 'E115', L('城乡大学入学差距<br>相对扩大约 <b class="amber">30%</b>', 'urban–rural college gap<br>widened by about <b class="amber">30%</b>')],
      [L('美国 · SAT 重考', 'US · SAT RETAKES'), 'E118', L('重考差异可解释约<br><b class="amber">一成</b>收入入学差距', 'retake gaps explain about<br><b class="amber">a tenth</b> of the income gap')],
      [L('美国 · Ivy-Plus 录取', 'US · IVY-PLUS ADMISSION'), 'E117', L('同分时，前 1% 家庭入学率<br>是中产的 <b class="amber">2 倍以上</b>', 'same score: top-1% families attend<br><b class="amber">over 2×</b> as often as middle class')],
    ];
    const cards = CARDS.map((c, i) => put(F, 'div', { x: 110 + i * 576, y: 214, w: 548, html: `<div style="border-top:2px solid #17202B;padding-top:16px"><div class="kick"><b>${c[1]}</b> · ${c[0]}</div><div style="font:700 ${EN ? 32 : 34}px/1.32 var(--serif);margin-top:12px">${c[2]}</div></div>` }));
    const pipes = [[384, 392, TANK.x + 120, TANK.y], [960, 392, 960, TANK.y], [1536, 392, TANK.x + TANK.w - 120, TANK.y]].map(([x1, y1, x2, y2]) => {
      const d = `M${x1},${y1} C${x1},${y1 + 90} ${x2},${y2 - 90} ${x2},${y2}`;
      const pipe = path(sv, d, { stroke: '#D2C8B6', 'stroke-width': 22, 'stroke-linecap': 'round' });
      const flow = path(sv, d, { stroke: C.amber, 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-dasharray': '0.04 0.05' });
      return { pipe, flow };
    });
    const mech = put(F, 'div.chip.unk', { x: 960, y: 908, anchor: 'tc', html: L('跨国、跨阶段：只比机制，不搬效应量', 'other countries and stages: compare mechanisms, not effect sizes'), style: 'font-size:18px' });
    const pS = put(F, 'div.card', { x: 100, y: 520, w: 560, html: L('<div style="padding:22px 26px"><div class="kick"><b>C028</b> · S 同学</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">专业约前 10% · 语言考试 · 海外交流<br>→ 考虑家庭费用，转向<b>本校推免</b></div></div>', '<div style="padding:22px 26px"><div class="kick"><b>C028</b> · STUDENT S</div><div style="font:500 21px/1.55 var(--sans);margin-top:10px">top ~10% of major · language test · exchange abroad<br>→ weighed family cost, took a <b>home-school place</b></div></div>') });
    const pC = put(F, 'div.card', { x: 1260, y: 520, w: 560, html: L('<div style="padding:22px 26px"><div class="kick"><b>C027</b> · Casper</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">职业院校背景 → 向亲友借款、动用家庭储蓄、留学期间兼职<br>→ 读完<b>英国硕士</b></div></div>', '<div style="padding:22px 26px"><div class="kick"><b>C027</b> · CASPER</div><div style="font:500 21px/1.55 var(--sans);margin-top:10px">vocational college → loans from relatives, family savings, part-time work abroad<br>→ finished a <b>UK master’s</b></div></div>') });
    const pn = put(F, 'div.hand.s.ink', { x: 1260, y: 760, html: L('有人在付出更高的代价', 'some pay a higher price') });

    const lz = lens(F0, 'h4', {
      ch: L('第四章', 'CHAPTER 4'),
      title: L('成绩和家庭<mark>同时</mark>起作用，“成绩”本身也带着<mark>家庭的印记</mark>', 'Merit and family act <mark>together</mark> — and “merit” itself carries <mark>family marks</mark>'),
      see: L('北大：控制 GPA 与海外经历后，家庭经济每高一档，offer 几率 × 1.755（E20）<br>BCSPS：考研路径家庭 SES ≈ 0，海外路径显著（E77 E78）；上游研究：成绩信号受家庭资源影响（E115 E117 E118）', 'PKU: with GPA and time abroad held equal, each family income tier multiplies the odds of an offer by 1.755 (E20)<br>BCSPS: family SES ≈ 0 on the exam route, significant on the overseas route (E77 E78); upstream studies: merit signals reflect family resources (E115 E117 E118)'),
      concept: L('<b>先赋与后致</b>（Blau–Duncan）；<b>人力资本</b>（Becker）；<b>文化资本</b>（Bourdieu）', '<b>Ascribed vs achieved</b> (Blau–Duncan); <b>human capital</b> (Becker); <b>cultural capital</b> (Bourdieu)'),
      read: L('“只看成绩”并不自动中立：后致的成绩里含有先赋的投入，整体评估又给家庭资源更多兑换空间', '“Grades only” is not automatically neutral: achieved merit contains ascribed investment, and holistic review gives family resources more room to convert'),
      open: L('同一学生申请难度相近的国内、海外项目，结果会不会不同？路径自选，现有研究无法识别', 'Would the same student fare differently on equally hard domestic and overseas programmes? Routes are self-chosen; no study identifies it'),
    });
    return (T) => {
      if (T.started(ctx.next)) { const c = camPullOut(T, ctx.next, 'offer', 5); view.m = c.m; view.alpha = c.a; }
      const exit = T.P(ctx.next, 0, 0.3);
      // the tank is the subject: a slight push in while it fills, then idle drift; the
      // reading card (h4) stays outside this camera
      F.style.transform = css(withDrift(T, rig(T, [['h2', 0.3, 1, [960, 600], 1.025], ['h3', 0, 0.5, [960, 540], 1]]), T.P('h1', 0.5, 1) * (1 - exit)));
      st(T, exit);
      const tp = T.P('h1', 0.1, 0.6);
      fade(tankBody, tp * (1 - exit)); tankBody.style.transform = `translateY(${(1 - tp) * 60}px)`;
      io(tankL, T.P('h1', 0.3, 0.7), exit, { blur: 0 });
      io(sig, T.P('h1', 0.45, 0.9), exit, { blur: 0 });
      // water level: low until the pipes run, then fills with amber
      const lvl = lerp(0.14, 0.78, T.P('h2', 0.35, 1, ease.inOut));
      const wy = TANK.y + TANK.h * (1 - lvl);
      wRect.setAttribute('y', wy + 6);
      const ph = T.amb * 1.6;
      let d = `M${TANK.x},${wy + 6}`;
      for (let x = 0; x <= TANK.w; x += 20) d += ` L${TANK.x + x},${wy + Math.sin(x / 40 + ph) * 4}`;
      d += ` L${TANK.x + TANK.w},${wy + 10} Z`;
      wave.setAttribute('d', d);
      water.style.opacity = String(T.P('h1', 0.4, 0.8) * (1 - exit));
      cards.forEach((c, i) => io(c, T.P('h2', 0.02 + i * 0.12, 0.35 + i * 0.12), exit, { dy: -24 }));
      pipes.forEach((p, i) => {
        const dp = T.P('h2', 0.2 + i * 0.1, 0.5 + i * 0.1, ease.inOut);
        draw(p.pipe, dp); p.pipe.style.visibility = dp > 0 ? 'visible' : 'hidden'; p.pipe.style.opacity = String(1 - exit);
        const on = T.P('h2', 0.4 + i * 0.1, 0.6 + i * 0.1);
        p.flow.style.strokeDashoffset = String(-T.amb * 0.25);
        p.flow.style.opacity = String(on * (1 - exit)); p.flow.style.visibility = on > 0 ? 'visible' : 'hidden';
      });
      io(mech, T.P('h2', 0.75, 1), exit, { blur: 0 });
      io(pS, T.P('h3', 0.05, 0.45), exit, { dx: -30, dy: 0 });
      io(pC, T.P('h3', 0.25, 0.65), exit, { dx: 30, dy: 0 });
      wipe(pn, T.P('h3', 0.65, 1, ease.linear) * (1 - exit));
      lz(T, exit);
    };
  },
};
