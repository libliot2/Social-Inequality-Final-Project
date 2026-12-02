// 第四章 · 是成绩，还是家庭（成员 4）——三个几率比 → 锁定成绩 → BCSPS 分岔 → 成绩从哪里来
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, pop, draw, path, line, rect, arrow, count,
  C, ease, clamp, lerp, smooth, slot, note, camDiveIn, camPullOut, E, lens, forest, L, EN,
} from './kit.js';

const SRC20 = L('<b>E20</b> Shen et al. 2022, Table 3 Model 5 · 北大 2017 届，N = 1,367 · 获至少一个海外 offer 的几率比（odds ratio），三项均 p &lt; 0.01 · 核查状态 Partially Verified', '<b>E20</b> Shen et al. 2022, Table 3 Model 5 · PKU class of 2017, N = 1,367 · odds ratios for at least one overseas offer, all three p &lt; 0.01 · status: Partially Verified');
const SRC61 = L('<b>E61</b> 李忠路 2016, Table 7 Model 2 · BCSPS 2010 / 2012 届，N = 4,177 · 多分类 logit，参照组 = 国内读研，控制 211 与成绩 · 与第一章漏斗同属 BCSPS 体系（2006 级重叠）', '<b>E61</b> Li Zhonglu 2016, Table 7 Model 2 · BCSPS classes of 2010 / 2012, N = 4,177 · multinomial logit, reference = graduate study in China, controls for 211 status and grades · same BCSPS panel as the Ch. 1 funnel (2006 cohort overlaps)');
const SRCUP = L('<b>E115</b> Li, Meng, Mu &amp; Wang 2024（高考英语听力，DID）· <b>E118</b> Goodman, Gurantz &amp; Smith 2020（SAT 重考，RD）· <b>E117</b> Chetty, Deming &amp; Friedman 2026（Ivy-Plus）· 跨国跨阶段：只作机制对照', '<b>E115</b> Li, Meng, Mu &amp; Wang 2024 (gaokao English listening, DID) · <b>E118</b> Goodman, Gurantz &amp; Smith 2020 (SAT retakes, RD) · <b>E117</b> Chetty, Deming &amp; Friedman 2026 (Ivy-Plus) · other countries and stages: mechanism contrasts only');

const SRCHU = L('<b>E77 · E78</b> Hu, Kao &amp; Wu 2020, Fig. 4（logit，平衡读研倾向；按原图读图重绘，附表 A4 未取得）· BCSPS 2006 级 · 路径为学生自选，不识别评审方式的因果效应', '<b>E77 · E78</b> Hu, Kao &amp; Wu 2020, Fig. 4 (logit, balancing the pull to graduate study; redrawn from the figure, Appendix A4 not obtained) · BCSPS 2006 cohort · routes are self-chosen: no causal effect of the admission method is identified');

export const coexist = {
  id: 'coexist', chapter: 'c4', speaker: 'M4', budget: 100, src: SRC20,
  beats: [
    { id: 'g0', dur: 2.8, strap: 'M4', src: L('证据地图 · 第三章钉上：<b>E83–E85</b> 可接触 ≠ 可动员 · 案例 <b>C005 C030–C032</b>', 'Evidence map · pinned from Ch. 3: <b>E83–E85</b> reachable ≠ mobilized · cases <b>C005 C030–C032</b>'), note: L('（交棒）我是成员 4。讲到这里，大家最自然的反驳是：拿 offer，靠的不就是成绩吗？我们回到 offer 这道门，看成绩和家庭的关系。', '(Hand-off) I’m Member 4. By now the obvious objection is: isn’t an offer just about grades? Let’s go back to the offer gate and look at grades and family together.') },
    { id: 'g1', dur: 2.0, note: L('这个问题很合理。所以我们要看的是：在同时考虑成绩的时候，家庭背景还剩下多少作用。', 'A fair question. So the test is: once grades are taken into account, how much does family background still matter?') },
    { id: 'g2', dur: 3.0, note: L('北大的模型同时放进三样：本科 GPA、短期海外经历、自评家庭经济档位，三样都显著：GPA 每高 1 分几率比 4.014，有海外经历 2.174，家庭经济每升一档 1.755。单位不同，不能说“GPA 比家庭重要两倍多”。', 'The PKU model includes GPA, short-term time abroad and self-rated family income — all significant: odds ratios of 4.014 per GPA point, 2.174 for time abroad, 1.755 per income tier. Different units, so no ranking.') },
    { id: 'g3', dur: 2.8, pdf: true, note: L('重点在这里：在 GPA 和海外经历相同的同学之间比较，家庭经济每高一档，拿到海外 offer 的几率仍然乘以 1.755——是几率，不是概率。成绩和家庭并存，不是谁取代谁。', 'Here is the key: among students with the same GPA and time abroad, each step up in family income still multiplies the odds of an overseas offer by 1.755 — odds, not probability. Merit and family coexist; neither replaces the other.') },
    { id: 'g4', dur: 2.8, pdf: true, src: SRC61, note: L('再看 BCSPS 的另一组分析，以国内读研作参照：β 大于 0，就是比起国内读研更可能去海外。控制 211 和成绩后，家庭收入和父母教育的 β 都显著为正；“直接工作”没有这种梯度。它和第一章同属 BCSPS，不算独立复制。', 'A second BCSPS analysis compares study abroad with study at home: a positive beta means likelier abroad. With 211 status and grades controlled, income and parents’ education are both positive and significant; going to work shows no such gradient. Same panel — not a replication.') },
    { id: 'g5', dur: 3.0, src: SRCHU, note: L('为什么海外路径更放大家庭？第一章那篇论文对比了两种评审：国内考研以标准化考试为主，家庭 SES 的系数接近 0；海外申请是整体评估，申请和录取都明显大于 0。作者认为考试削弱了家庭作用；我们联系 Bourdieu：整体评估更容易把文化和经济资本兑换成“优秀”。但路径是自选的，这不是因果效应。', 'Why does going abroad amplify family more? The Chapter 1 paper compares two kinds of review. On China’s exam route the family-SES coefficient is near zero; on the holistic overseas route it is clearly positive. The authors credit the test; we link it to Bourdieu — holistic review converts cultural and economic capital into “excellence”. But routes are self-chosen: this is not causal.') },
  ],
  redline: L('别说“收入升一档，概率高 75.5%”（这是 odds，不是概率）；别比较 4.014 和 1.755 谁更重要。', 'Do not say “one income tier raises the probability by 75.5%” (these are odds); do not rank 4.014 against 1.755.'),
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['g1', ''],
      ['g2', L('三样东西<mark>同时</mark>显著', 'Three factors, all significant <mark>at once</mark>')],
      ['g3', L('成绩相同时，家庭经济每高一档，几率 <mark>× 1.755</mark>', 'Same grades: each family income tier, odds <mark>× 1.755</mark>')],
      ['g4', L('海外这条路，比国内读研更<mark>放大家庭背景</mark>', 'Going abroad <mark>amplifies family background</mark> more than staying')],
      ['g5', L('考试为主 vs 整体评估：<mark>评审方式</mark>不同，家庭的影响也不同', 'Test or holistic review: <mark>how you are judged</mark> changes family’s weight')],
    ]);
    const bubble = put(F, 'div.bubble', { x: 960, y: 520, anchor: 'cc', html: L('拿 offer，靠的不就是成绩吗？', 'Isn’t an offer just about grades?') });
    const bubK = put(F, 'div.kick', { x: 960, y: 380, anchor: 'tc', html: L('最自然的反驳', 'THE OBVIOUS OBJECTION') });
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: L('北大 2017 届 · Table 3 Model 5 · N = 1,367 · 获海外 offer 的<b>几率比（odds ratio）</b>', 'PKU CLASS OF 2017 · TABLE 3 MODEL 5 · N = 1,367 · <b>ODDS RATIOS</b> FOR AN OVERSEAS OFFER') });
    const card = (i, unit, illo, val, label) => put(F, 'div.card', {
      x: 110 + i * 576, y: 260, w: 548, h: 400,
      html: `<div style="padding:26px 30px;position:relative;height:100%"><div class="kick">${unit}</div><div style="height:120px;margin-top:16px">${illo}</div>
        <div class="num" style="font-size:88px;margin-top:6px">× ${val}</div><div class="lbl" style="margin-top:12px">${label}</div>
        <div class="lock" style="position:absolute;right:24px;top:20px;opacity:0;font:700 17px/1 var(--sans);color:#F3EEE4;background:#17202B;border-radius:999px;padding:9px 14px;display:flex;align-items:center;gap:7px"><svg width="14" height="16" viewBox="0 0 14 16"><rect x="1" y="7" width="12" height="9" rx="2" fill="#F3EEE4"/><path d="M3.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#F3EEE4" stroke-width="2"/></svg>${L('控制住', 'held equal')}</div></div>`,
    });
    const ruler = `<svg width="480" height="110"><line x1="20" y1="70" x2="460" y2="70" stroke="#17202B" stroke-width="2"/>${[2, 2.5, 3, 3.5, 4].map((v, k) => `<line x1="${20 + k * 110}" y1="62" x2="${20 + k * 110}" y2="78" stroke="#17202B" stroke-width="2"/><text x="${20 + k * 110}" y="102" text-anchor="middle" font-size="18" fill="#6A7380" font-family="Essay Num">${v.toFixed(1)}</text>`).join('')}<path d="M130,48 L130,40 L350,40 L350,48" fill="none" stroke="#C27A12" stroke-width="3"/><text x="240" y="30" text-anchor="middle" font-size="20" fill="#9A5F0C" font-weight="700">${L('+1 分', '+1 point')}</text></svg>`;
    const toggle = `<div style="display:flex;align-items:center;gap:18px;margin-top:26px;font:500 22px/1 var(--sans);color:#394350"><span>${L('没有', 'No')}</span><span style="position:relative;width:96px;height:48px;border-radius:24px;background:#C27A12"><i style="position:absolute;right:5px;top:5px;width:38px;height:38px;border-radius:50%;background:#FBF8F2"></i></span><span style="font-weight:700;color:#17202B">${L('有', 'Yes')}</span></div>`;
    const ladder = `<svg width="480" height="110">${[0, 1, 2, 3, 4].map((k) => `<rect x="${20 + k * 92}" y="${86 - k * 16}" width="84" height="${16 + k * 16}" rx="3" fill="${k === 2 ? '#C27A12' : k === 1 ? '#E3B977' : '#E9E2D4'}"/>`).join('')}<text x="${20 + 1.5 * 92 + 42}" y="22" text-anchor="middle" font-size="20" fill="#9A5F0C" font-weight="700">${L('+1 档', '+1 tier')}</text></svg>`;
    const cards = [
      card(0, 'GPA', ruler, E.E20.gpaOR.toFixed(3), L('本科 GPA 每高 1 分', 'per extra GPA point')),
      card(1, L('短期海外经历', 'SHORT-TERM TIME ABROAD'), toggle, E.E20.abroadOR.toFixed(3), L('本科期间有过短期海外经历', 'has been abroad briefly as an undergraduate')),
      card(2, L('家庭经济（自评五档）', 'FAMILY INCOME (SELF-RATED, 5 TIERS)'), ladder, E.E20.econOR.toFixed(3), L('自评家庭经济每高一档', 'per family income tier')),
    ];
    const units = put(F, 'div.hand', { x: 960, y: 690, anchor: 'tc', html: L('单位各不相同 → 不能比谁大谁小', 'different units → cannot be ranked') });
    const pv = put(F, 'div.chip.unk', { x: 1810, y: 700, anchor: 'tr', html: 'E20 · Partially Verified', style: 'font-size:15px' });
    const cmp = put(F, 'div', { x: 110, y: 700, w: 1700, html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      ${[[L('同学甲', 'Student A'), 2], [L('同学乙', 'Student B'), 3]].map(([n, tier]) => `<div class="card" style="padding:18px 24px;display:flex;align-items:center;gap:18px;font:500 22px/1.3 var(--sans)"><b style="font:700 26px/1 var(--serif)">${n}</b><span class="chip">${L('GPA 相同', 'same GPA')}</span><span class="chip">${L('海外经历相同', 'same time abroad')}</span><span class="chip amber">${L(`家庭经济第 ${tier} 档`, `family tier ${tier}`)}</span></div>`).join('')}
      </div><div style="display:flex;justify-content:space-between;margin-top:16px"><span class="small">${L('假设的两位同学（示意）', 'two hypothetical students (illustration)')}</span><span class="hand s">${L('几率（odds）× 1.755，不是“概率高 75.5%”', 'odds × 1.755 — not “75.5% more likely”')}</span></div>` });
    // g4: BCSPS fork
    const fsv = svgLayer(B);
    const O = [420, 560];
    const ends = [[1000, 330], [1000, 560], [1000, 790]];
    const br = ends.map((e, j) => path(fsv, `M${O} C${O[0] + 280},${O[1]} ${e[0] - 300},${e[1]} ${e[0]},${e[1]}`, { stroke: j === 0 ? C.amber : j === 1 ? C.ink3 : C.grey, 'stroke-width': j === 0 ? 7 : 4, 'stroke-linecap': 'round' }));
    const oN = put(F, 'div.card', { x: O[0], y: O[1], anchor: 'cr', w: 300, html: L('<div style="padding:18px 22px"><div class="kick">BCSPS 2010 / 2012 届</div><div style="font:700 28px/1.3 var(--serif);margin-top:8px">毕业去向</div><div class="small">N = 4,177</div></div>', '<div style="padding:18px 22px"><div class="kick">BCSPS · 2010 / 2012</div><div style="font:700 28px/1.3 var(--serif);margin-top:8px">After graduation</div><div class="small">N = 4,177</div></div>') });
    const eN = [L('海外读研', 'Graduate study abroad'), L('国内读研 <span class="lbl s">（参照组）</span>', 'Graduate study in China <span class="lbl s">(reference)</span>'), L('直接工作', 'Straight to work')].map((t, j) => put(F, 'div', { x: ends[j][0] + 20, y: ends[j][1], anchor: 'cl', html: `<span style="font:700 ${EN ? 28 : 34}px/1 var(--serif)">${t}</span>` }));
    const chipsUp = put(F, 'div', { x: EN ? 1420 : 1260, y: 330, anchor: 'cl', html: `<span class="chip amber">${L('家庭收入（对数）', 'family income (log)')} β = +${E.E61.incomeB.toFixed(3)}***</span><br><span class="chip amber" style="margin-top:10px">${L('父母大专及以上', 'parent with college degree')} β = +${E.E61.parentEduB.toFixed(3)}***</span>` });
    const bRead = put(F, 'div.hand.s', { x: EN ? 1420 : 1260, y: 430, html: L('β &gt; 0：比起国内读研，更可能去海外', 'β &gt; 0: more likely abroad than at home') });
    const chipsDn = put(F, 'div', { x: EN ? 1420 : 1260, y: 790, anchor: 'cl', html: L('<span class="chip unk">收入、父母教育：无显著梯度</span>', '<span class="chip unk">income, parents’ education: no significant gradient</span>') });
    const fnote = note(F, 110, 870, L('多分类 logit，控制 211 与成绩 · 与第一章漏斗同属 BCSPS 体系 → 互补切片，不算独立复制', 'multinomial logit, controls for 211 and grades · same BCSPS panel as the Ch. 1 funnel → a complementary slice, not an independent replication'), 900);
    // g5: exam route vs holistic route, redrawn from Hu, Kao & Wu Fig. 4
    const FW = 620, fmin = -0.2, fmax = 1.5;
    const frow = (lbl, sub, v, col, tag, tagCls) => `<div style="display:grid;grid-template-columns:300px ${FW}px 170px;align-items:center;gap:24px;padding:16px 0;border-top:1.5px solid #E2D9C6">
      <div><div style="font:700 27px/1.2 var(--serif)">${lbl}</div><div class="small" style="font-size:17px;margin-top:4px">${sub}</div></div>
      <div>${forest(v, { w: FW, min: fmin, max: fmax, color: col, hgt: 30 })}</div><span class="chip ${tagCls}" style="font-size:16px;justify-self:start">${tag}</span></div>`;
    const fig = put(F, 'div.card', { x: 110, y: 216, w: 1180, html: `<div style="padding:22px 32px 26px"><div class="kick">${L('<b>同一批 BCSPS 学生</b> · 家庭 SES 的系数 · 平衡读研倾向后', '<b>ONE BCSPS COHORT</b> · FAMILY-SES COEFFICIENT · AFTER BALANCING THE PULL TO GRADUATE STUDY')}</div>
      <div style="margin-top:14px"><div class="mono" style="font-size:14px;letter-spacing:.14em;color:#6A7380;margin:6px 0 2px">${L('国内 · 考研（标准化考试为主）', 'IN CHINA · ENTRANCE EXAM (STANDARDIZED TEST)')}</div>
      ${frow(L('报名考研', 'Registers for exam'), L('有读研意向者中', 'among those seeking grad study'), E.E77.gsee, '#8C9096', L('≈ 0 · 不显著', '≈ 0 · not significant'), 'unk')}
      ${frow(L('考研后录取', 'Admitted after exam'), L('参加考研者中', 'among exam takers'), E.E77.gseeAdmit, '#6A7380', L('微弱正向', 'weakly positive'), '')}
      <div class="mono" style="font-size:14px;letter-spacing:.14em;color:#9A5F0C;margin:18px 0 2px">${L('海外 · 申请（整体评估）', 'ABROAD · APPLICATION (HOLISTIC REVIEW)')}</div>
      ${frow(L('申请海外项目', 'Applies abroad'), L('有读研意向者中', 'among those seeking grad study'), E.E77.apply, '#C27A12', L('显著 &gt; 0', 'significant &gt; 0'), 'amber')}
      ${frow(L('海外获录取', 'Admitted abroad'), L('申请者中', 'among applicants'), E.E77.admit, '#C27A12', L('显著 &gt; 0', 'significant &gt; 0'), 'amber')}</div>
      <div class="mono" style="font-size:13px;color:#6A7380;margin-top:14px">${L('按原文 Fig. 4 读图重绘：点 = 估计值，横线 = 95% 置信区间，竖线 = 0 · 不标具体数值', 'redrawn from Fig. 4: dot = estimate, bar = 95% CI, line = 0 · no exact values shown')}</div></div>` });
    const authorC = put(F, 'div.card', { x: 1320, y: 216, w: 490, html: `<div style="padding:22px 26px"><div class="kick"><b>${L('作者解释', 'THE AUTHORS’ READING')}</b></div><div style="font:500 ${EN ? 21 : 23}px/1.5 var(--sans);margin-top:10px;color:#394350">${L('以考试为主的评审，可能<b>削弱</b>家庭背景的作用', 'Test-based admission may <b>weaken</b> the role of family background')}</div></div>` });
    const ourC = put(F, 'div.card', { x: 1320, y: 410, w: 490, html: `<div style="padding:22px 26px"><div class="kick"><b>${L('我们的理论联系', 'OUR THEORETICAL LINK')}</b> · Bourdieu</div><div style="font:500 ${EN ? 21 : 23}px/1.5 var(--sans);margin-top:10px;color:#394350">${L('整体评估还看经历、推荐信与文书，更容易把家庭的<b class="amber">文化与经济资本</b>兑换成“优秀”', 'Holistic review also weighs experience, references and essays — easier ways to convert a family’s <b class="amber">cultural and economic capital</b> into “excellence”')}</div></div>` });
    const capC = put(F, 'div', { x: 1320, y: 640, w: 490, html: `<div class="chip red" style="white-space:normal;line-height:1.45;font-size:18px;border-radius:12px;padding:12px 16px">${L('走哪条路是学生自己选的 → 这是路径比较，不是评审方式的因果效应', 'Students choose their route → a comparison of paths, not the causal effect of the admission method')}</div>` });

    return (T) => {
      const cam = camDiveIn(T, 'g1', 'offer', 6);
      view.m = cam.m; view.alpha = T.started('g1') ? cam.a : 0;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      const out5 = Math.max(exit, T.P('g5', 0, 0.3));
      io(fig, T.P('g5', 0.15, 0.55), exit, { dy: 30 });
      io(authorC, T.P('g5', 0.55, 0.8), exit, { dx: 24, dy: 0 });
      io(ourC, T.P('g5', 0.7, 0.92), exit, { dx: 24, dy: 0 });
      io(capC, T.P('g5', 0.85, 1), exit, { blur: 0 });
      const bOut = T.P('g2', 0, 0.3);
      io(bubble, T.P('g1', 0.45, 0.85), bOut, { dy: 30, s0: 0.9 });
      io(bubK, T.P('g1', 0.6, 0.95), bOut, { blur: 0 });
      const out4 = T.P('g4', 0, 0.3);
      io(kick, T.P('g2', 0.15, 0.5), out4, { blur: 0 });
      const lock = T.P('g3', 0.1, 0.5);
      cards.forEach((c, i) => {
        io(c, T.P('g2', 0.2 + i * 0.15, 0.55 + i * 0.15), out4, { dy: 40 });
        if (T.started('g2') && !out4) {
          if (i < 2) { c.style.opacity = String(lerp(1, 0.5, lock)); c.querySelector('.lock').style.opacity = String(lock); }
          else c.style.boxShadow = lock ? `0 0 0 ${4 * lock}px #F7E27A, 0 22px 44px -30px rgba(50,35,10,.45)` : '';
        }
        const n = c.querySelector('.num');
        if (T.started('g2') && !T.done('g2')) count(n, T.P('g2', 0.35 + i * 0.15, 0.75 + i * 0.08), 1, [E.E20.gpaOR, E.E20.abroadOR, E.E20.econOR][i], (v) => '× ' + v.toFixed(3));
        else if (T.done('g2')) n.textContent = '× ' + [E.E20.gpaOR, E.E20.abroadOR, E.E20.econOR][i].toFixed(3);
      });
      wipe(units, T.P('g2', 0.75, 1, ease.linear) * (1 - T.P('g3', 0, 0.3)));
      io(pv, T.P('g2', 0.8, 1), out4, { blur: 0 });
      io(cmp, T.P('g3', 0.4, 0.9), out4, { dy: 30 });
      br.forEach((b, j) => { const p = T.P('g4', 0.15 + j * 0.08, 0.6 + j * 0.08, ease.inOut); draw(b, p); b.style.visibility = p > 0 ? 'visible' : 'hidden'; b.style.opacity = String(1 - out5); });
      io(oN, T.P('g4', 0.1, 0.4), out5, { dx: -20, dy: 0 });
      eN.forEach((e, j) => io(e, T.P('g4', 0.5 + j * 0.06, 0.8 + j * 0.05), out5, { blur: 0 }));
      io(chipsUp, T.P('g4', 0.7, 1), out5, { blur: 0 });
      wipe(bRead, T.P('g4', 0.85, 1, ease.linear) * (1 - out5));
      io(chipsDn, T.P('g4', 0.8, 1), out5, { blur: 0 });
      io(fnote, T.P('g4', 0.8, 1), out5, { blur: 0 });
    };
  },
};

// ---- merit is pre-shaped ------------------------------------------------------
const TANK = { x: 760, y: 520, w: 400, h: 340 };
export const merit = {
  id: 'merit', chapter: 'c4', speaker: 'M4', budget: 75, src: SRCUP,
  beats: [
    { id: 'h1', dur: 2.6, note: L('第二个问题：就算控制了成绩，成绩本身是中立的吗？海外申请看重的“成就信号”——GPA、语言、科研、竞赛、交换——是从哪里来的？', 'Second question: even with grades controlled, are grades themselves neutral? Where do the “achievement signals” that overseas applications value — GPA, languages, research, competitions, exchanges — come from?') },
    { id: 'h2', dur: 3.2, note: L('三项研究都不是关于出国读研，但机制相同：中国高考分省加入英语听力，城乡入学差距相对扩大约 30%；美国低收入学生重考 SAT 更少，可解释约一成的收入入学差距；常春藤加顶尖私立校，同分时前 1% 家庭入学率是中产的两倍以上。只比机制，不搬效应量。', 'None of these studies is about study abroad, but the mechanism matches. Adding English listening to the gaokao widened the urban–rural gap by about 30 percent; unequal SAT retaking explains about a tenth of the US income gap; at Ivy-Plus colleges, top-1-percent families attend over twice as often at the same score. Mechanisms only.') },
    { id: 'h3', pdf: true, dur: 2.4, src: L('<b>C028</b> 华科飞跃手册 2020 · <b>C027</b> Casper，Liu 2026（S035）正文 pp.7–8、Appendix A #2 · 学历与基线未匹配，不是因果对照', '<b>C028</b> HUST handbook 2020 · <b>C027</b> Casper, Liu 2026 (S035) pp.7–8, Appendix A #2 · backgrounds not matched; not a causal comparison'), note: L('所以，“只看成绩”并不自动中立。开场的 S 同学说明，成绩够了也不能保证出国；而 Liu 研究里职校背景的 Casper，靠向亲友借款、动用家庭储蓄和留学期间打工，读完了英国硕士——有人在付出更高的代价。', 'So “grades only” is not neutral. S had the grades and still stayed. Casper, from a vocational college, finished a UK master’s on loans, family savings and part-time work — some pay a much higher price.') },
    { id: 'h4', dur: 1.8, src: L('社会学读法 · 数据事实：E20 E61 E77 E78 · 机制对照 E115 E117 E118 · 概念：Lecture 4（地位获得、人力资本、文化资本）· 解释为本组的理论联系', 'Sociological reading · facts: E20 E61 E77 E78 · mechanism contrasts E115 E117 E118 · concepts: Lecture 4 (status attainment, human capital, cultural capital) · the reading is our theoretical link'), note: L('在模型里，成绩是“后致”，家庭是“先赋”：两者同时起作用，成绩本身也被家庭资源浇灌，整体评估又给家庭资源更多兑换空间——“只看成绩”并不自动中立。回答不了的是：同一个人申请难度相近的国内外项目，结果会不会不同。', 'In model terms, grades are achieved and family is ascribed — and both act together. Grades carry family investment, and holistic review gives it room to convert. Still open: would the same student fare differently at home and abroad?') },
  ],
  redline: L('别说“美国研究证明中国也一样”——只说机制相同，不搬效应量。S 与 Casper 不是匹配对照。', 'Do not say US studies prove China is the same — say the mechanism is similar, without effect sizes. S and Casper are not a matched comparison.'),
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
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
    const tankL = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 40, anchor: 'tc', html: L('<div style="font:700 36px/1 var(--serif);text-align:center">成就信号</div>', '<div style="font:700 36px/1 var(--serif);text-align:center">Merit signals</div>') });
    const sig = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 110, anchor: 'tc', w: 340, html: `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${['GPA', L('语言', 'Languages'), L('科研', 'Research'), L('竞赛', 'Contests'), L('交换', 'Exchange')].map((t) => `<span class="chip">${t}</span>`).join('')}</div>` });
    const CARDS = [
      [L('中国 · 高考英语听力', 'CHINA · GAOKAO ENGLISH LISTENING'), 'E115', L('城乡大学入学差距<br>相对扩大约 <b class="amber">30%</b>', 'urban–rural college gap<br>widened by about <b class="amber">30%</b>')],
      [L('美国 · SAT 重考', 'US · SAT RETAKES'), 'E118', L('重考差异可解释约<br><b class="amber">一成</b>收入入学差距', 'retake gaps explain about<br><b class="amber">a tenth</b> of the income gap')],
      [L('美国 · Ivy-Plus 录取', 'US · IVY-PLUS ADMISSION'), 'E117', L('同分时，前 1% 家庭入学率<br>是中产的 <b class="amber">2 倍以上</b>', 'same score: top-1% families attend<br><b class="amber">over 2×</b> as often as middle class')],
    ];
    const cards = CARDS.map((c, i) => put(F, 'div.card', { x: 110 + i * 576, y: 210, w: 548, h: 170, html: `<div style="padding:20px 26px"><div class="kick"><b>${c[1]}</b> · ${c[0]}</div><div style="font:700 30px/1.35 var(--serif);margin-top:12px">${c[2]}</div></div>` }));
    const pipes = [[384, 380, 860, 520], [960, 380, 960, 520], [1536, 380, 1060, 520]].map(([x1, y1, x2, y2]) => {
      const d = `M${x1},${y1} C${x1},${y1 + 90} ${x2},${y2 - 90} ${x2},${y2}`;
      const pipe = path(sv, d, { stroke: '#D9D0C1', 'stroke-width': 18, 'stroke-linecap': 'round' });
      const flow = path(sv, d, { stroke: C.amber, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '0.04 0.05' });
      return { pipe, flow };
    });
    const mech = put(F, 'div.chip.unk', { x: 960, y: 900, anchor: 'tc', html: L('跨国、跨阶段：只比机制，不搬效应量', 'other countries and stages: compare mechanisms, not effect sizes'), style: 'font-size:16px' });
    const pS = put(F, 'div.card', { x: 110, y: 540, w: 560, html: L('<div style="padding:22px 26px"><div class="kick"><b>C028</b> · S 同学</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">专业约前 10% · 语言考试 · 海外交流<br>→ 考虑家庭费用，转向<b>本校推免</b></div></div>', '<div style="padding:22px 26px"><div class="kick"><b>C028</b> · STUDENT S</div><div style="font:500 21px/1.55 var(--sans);margin-top:10px">top ~10% of major · language test · exchange abroad<br>→ weighed family cost, took a <b>home-school place</b></div></div>') });
    const pC = put(F, 'div.card', { x: 1250, y: 540, w: 560, html: L('<div style="padding:22px 26px"><div class="kick"><b>C027</b> · Casper</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">职业院校背景 → 向亲友借款、动用家庭储蓄、留学期间兼职<br>→ 读完<b>英国硕士</b></div></div>', '<div style="padding:22px 26px"><div class="kick"><b>C027</b> · CASPER</div><div style="font:500 21px/1.55 var(--sans);margin-top:10px">vocational college → loans from relatives, family savings, part-time work abroad<br>→ finished a <b>UK master’s</b></div></div>') });
    const pn = put(F, 'div.hand.s.ink', { x: 1250, y: 760, html: L('有人在付出更高的代价', 'some pay a higher price') });

    const lz = lens(F, 'h4', {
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
