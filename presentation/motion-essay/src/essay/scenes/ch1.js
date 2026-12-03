// 第一章 · 门后还有差距吗：北大 offer 构成（E51）→ BCSPS 漏斗（E76–E79）
import {
  h, put, svgLayer, rise, fade, wipe, hls, io, draw, path, line, arrow, count, text,
  C, I, rig, ease, clamp, lerp, smooth, rng, form, slot, camDiveIn, camPullOut, E, cells, lens, forest, L, EN, PRINT,
} from './kit.js';

const SRC51 = L('<b>E51</b> Shen et al. 2022, Table 2 · 北大 2017 届本科毕业生调查，有效问卷 1,417（应答率 46.1%）· 构成比：两列各自为分母 · 每格 ≈ 1%（最大余数法取整）', '<b>E51</b> Shen et al. 2022, Table 2 · PKU class-of-2017 graduate survey, 1,417 valid responses (response rate 46.1%) · composition shares: each column has its own denominator · one cell ≈ 1% (largest-remainder rounding)');
const SRC76 = L('<b>E76–E79</b> Hu, Kao &amp; Wu 2020, Fig.4–5 · BCSPS 北京 15 校 2006 级，2011 年第三波追踪 1,926 人 · SES 关联为加权估计 · 与第四章 E61 同属 BCSPS 体系，不算独立复制', '<b>E76–E79</b> Hu, Kao &amp; Wu 2020, Fig. 4–5 · BCSPS, 15 Beijing universities, 2006 entry cohort, 1,926 tracked at wave 3 (2011) · SES associations are weighted estimates · same BCSPS panel as E61 in Ch. 4: not an independent replication');

// waffle geometry
const WL = 150, WR = 1410, WY = 300, SP = 34;
const cellXY = (x0, k) => [x0 + (k % 10) * SP, WY + Math.floor(k / 10) * SP];
const yOf = (v) => 640 - v * 3.4; // slope-chart scale: 0% at 640, 100% at 300
const [aL, tL, oL] = cells([E.E51.advantaged[0], E.E51.workerFarmer[0], 100 - E.E51.advantaged[0] - E.E51.workerFarmer[0]]);
const [aR, tR, oR] = cells([E.E51.advantaged[1], E.E51.workerFarmer[1], 100 - E.E51.advantaged[1] - E.E51.workerFarmer[1]]);
const colAt = (k, a, o) => (k < a ? 'amber' : k < a + o ? '#B9B4AA' : 'teal');

export const offer = {
  id: 'offer', chapter: 'c1', speaker: 'M1', budget: 30, src: SRC51, push: false,
  beats: [
    { id: 'a1', dur: 3.0, note: L('我们先看北大 2017 届。整体来看，干部和专业人员家庭大约占 70%，工农家庭大约占 19%。', 'Let’s start with Peking University’s class of 2017. Overall, official and professional families make up about 70 percent, while worker and farmer families make up about 19.') },
    { id: 'a2', dur: 2.8, note: L('现在只看拿到海外 offer 的同学。优势家庭跳到了 86.5%，工农家庭降到了 7.3%。', 'Now look only at students with overseas offers. Advantaged families jump to 86.5 percent, while worker and farmer families drop to 7.3.') },
    { id: 'a3', dur: 1.8, note: L('当然，这两组人数基数不同——但光是这样的对比，就已经是一个强线索，说明家庭背景很重要。', 'Of course, these two groups have different sizes — yet this contrast alone is a strong clue that family background matters.') },
  ],
  redline: L('别说“86.5% 的精英家庭学生拿了 offer”，也别说“富家出国概率是农工的 N 倍”。', 'Do not say “86.5% of elite-family students got offers”, or “rich students are N times as likely to go abroad”.'),
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer'), Bk = h('div.layer');
    front.append(F); back.append(Bk);
    const st = slot(F, [
      ['a1', L('先看同一所学校、<mark>同一届</mark>毕业生', 'One university, <mark>one graduating class</mark>')],
      ['a2', L('同一届北大毕业生，海外 offer 向<em>优势家庭</em>集中', 'In one PKU class, overseas offers concentrate in <em>advantaged families</em>')],
    ]);
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: L('北京大学 2017 届本科毕业生调查 · 有效问卷 <b>1,417</b> · 应答率 46.1%', 'PKU CLASS OF 2017 GRADUATE SURVEY · <b>1,417</b> VALID RESPONSES · RESPONSE RATE 46.1%') });
    const lL = put(F, 'div.lbl.l', { x: WL - 14, y: 236, html: L('全体受访者', 'All respondents') });
    const lR = put(F, 'div.lbl.l', { x: WR - 14, y: 236, html: L('获至少一个海外 offer 者', 'With ≥1 overseas offer') });
    const legend = put(F, 'div', { x: WL - 14, y: 652, html: L('<span class="chip amber" style="font-size:18px">■ 干部 · 管理 · 专业家庭</span> <span class="chip teal" style="font-size:18px;margin-left:8px">■ 城市工薪 · 农业家庭</span> <span class="chip" style="font-size:18px;margin-left:8px;color:#8C877E">■ 其他</span>', '<span class="chip amber" style="font-size:18px">■ cadre · managerial · professional</span> <span class="chip teal" style="font-size:18px;margin-left:8px">■ urban working class · farming</span> <span class="chip" style="font-size:18px;margin-left:8px;color:#8C877E">■ other</span>') });

    const wafL = dots.group('wafL', 100), wafR = dots.group('wafR', 100);
    const FL = form(100, (k) => { const [x, y] = cellXY(WL, k); return { x, y, r: 14, sq: 1, c: colAt(k, aL, oL) }; });
    const FR = form(100, (k) => { const [x, y] = cellXY(WR, k); return { x, y, r: 14, sq: 1, c: colAt(k, aR, oR) }; });
    wafL.key('a1', FL, { a: 0.45, b: 1, stagger: 0.6, order: 'index', view, arc: 0 }).key('f1', 'fade', { a: 0, b: 0.2 });
    wafR.key('a2', FL, { a: 0, b: 0.01, view })
      .key('a2', FR, { a: 0.05, b: 0.75, stagger: 0.5, order: 'index', view, arc: 120 })
      .key('f1', 'fade', { a: 0, b: 0.2 });

    // slope chart between the waffles
    const sv = svgLayer(F);
    const X1 = 700, X2 = 1060;
    const axis = line(sv, X1 - 20, 640, X2 + 20, 640, { stroke: C.rule, 'stroke-width': 2 });
    const la = path(sv, `M${X1},${yOf(69.7)} L${X2},${yOf(86.5)}`, { stroke: C.amber, 'stroke-width': 5, 'stroke-linecap': 'round' });
    const lt = path(sv, `M${X1},${yOf(18.6)} L${X2},${yOf(7.3)}`, { stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' });
    // the overseas-offer column is the hero: its shares land big and count in
    const num = (x, y, v, col, anchor, fs) => put(F, 'div.num', { x, y, anchor, html: v.toFixed(1) + '%', style: `font-size:${fs}px;color:${col}` });
    const nA1 = num(X1 - 18, yOf(69.7), 69.7, C.amberD, 'cr', 58), nT1 = num(X1 - 18, yOf(18.6), 18.6, C.tealD, 'cr', 58);
    const nA2 = num(X2 + 22, yOf(86.5), 86.5, C.amberD, 'cl', 90), nT2 = num(X2 + 22, yOf(7.3), 7.3, C.tealD, 'cl', 90);

    // honest-narrator notes
    const h1 = put(F, 'div.hand', { x: 1150, y: 730, html: L('构成比 ≠ 拿到 offer 的概率', 'share ≠ chance of an offer') });
    const h2 = put(F, 'div.hand.s', { x: 1150, y: 784, html: L('两列各自为分母：受访者 1,417 人 vs. 获 offer 者', 'different denominators: 1,417 respondents vs. offer holders') });
    const h3 = put(F, 'div.hand.s.ink', { x: 176, y: 742, html: L('应答率 46.1% → 当作强线索，不当作精确值', '46.1% response rate → a strong clue, not an exact value') });
    const ar = arrow(svgLayer(F), 1330, 722, 1430, 650, { bend: -0.2 });

    return (T) => {
      const cam = camDiveIn(T, 'a1', 'offer', 6, 'top');
      // after the dive the camera leans toward the offer column while its numbers land
      view.m = cam.m === I ? rig(T, [['a2', 0.2, 1, [1120, 470], 1.045], ['a3', 0, 0.8, [1180, 560], 1.03]]) : cam.m; view.alpha = cam.a;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kick, T.P('a1', 0.55, 0.9), exit, { blur: 0 });
      io(lL, T.P('a1', 0.5, 0.85), exit, { blur: 0 });
      io(legend, T.P('a1', 0.7, 1), exit, { blur: 0 });
      io(lR, T.P('a2', 0.1, 0.5), exit, { blur: 0 });
      const lp = T.P('a2', 0.35, 0.9, ease.inOut);
      [la, lt].forEach((e) => { draw(e, lp); e.style.visibility = lp > 0 ? 'visible' : 'hidden'; e.style.opacity = String(1 - exit); });
      axis.style.opacity = String(T.P('a2', 0.2, 0.5) * (1 - exit));
      io(nA1, T.P('a2', 0.25, 0.5), exit, { blur: 0, dx: 10, dy: 0 }); io(nT1, T.P('a2', 0.3, 0.55), exit, { blur: 0, dx: 10, dy: 0 });
      io(nA2, T.P('a2', 0.7, 0.95), exit, { blur: 0, dx: -10, dy: 0 }); io(nT2, T.P('a2', 0.75, 1), exit, { blur: 0, dx: -10, dy: 0 });
      if (!T.done('a2')) { count(nA2, T.P('a2', 0.6, 1), 69.7, 86.5, (v) => v.toFixed(1) + '%'); count(nT2, T.P('a2', 0.6, 1), 18.6, 7.3, (v) => v.toFixed(1) + '%'); }
      else { nA2.textContent = '86.5%'; nT2.textContent = '7.3%'; }
      wipe(h1, T.P('a3', 0.05, 0.45, ease.linear) * (1 - exit));
      wipe(h2, T.P('a3', 0.35, 0.75, ease.linear) * (1 - exit));
      wipe(h3, T.P('a3', 0.55, 1, ease.linear) * (1 - exit));
      ar.set(T.P('a3', 0.3, 0.55) * (1 - exit));
    };
  },
};

// ---- funnel ------------------------------------------------------------------
const N = E.E76.tracked, NA = E.E76.applied, NB = E.E76.admitted, NC = E.E76.enrolled;
const rr = rng(76);
const order = Array.from({ length: N }, (_, i) => i).sort(() => rr() - 0.5);
const stage = new Uint8Array(N); // 0 none, 1 applied, 2 admitted, 3 enrolled
order.slice(0, NA).forEach((i, k) => { stage[i] = k < NC ? 3 : k < NB ? 2 : 1; });
const GX = [780, 1120, 1460];
const block = (i) => { const c = i % 46, r = Math.floor(i / 46); return [150 + c * 10.6, 300 + r * 10.6]; };
const cluster = (x0, k) => { const c = k % 20, r = Math.floor(k / 20); return [x0 + c * 12.6, 418 + r * 12.6]; };

export const funnel = {
  id: 'funnel', chapter: 'c1', speaker: 'M1', budget: 75, src: SRC76,
  beats: [
    { id: 'f1', dur: 3.0, pdf: true, src: L('<b>E76</b> Hu, Kao &amp; Wu 2020 §3.1 p.8 · BCSPS（S051）：北京 15 校，按人口比例概率抽样，6 层（北大、清华、人大各成一层）· 2006 级基线 2,279 人，2011 年第三波 1,926 人', '<b>E76</b> Hu, Kao &amp; Wu 2020 §3.1 p.8 · BCSPS (S051): 15 Beijing universities, probability-proportional-to-size sampling in 6 strata (PKU, Tsinghua, Renmin each a stratum) · 2006 cohort: 2,279 at baseline, 1,926 at wave 3 (2011)'), note: L('接着，我们看看北京 15 所高校。这项研究从 2006 到 2011 年追踪了将近两千名学生。', 'Next, let’s look at 15 Beijing universities. This study followed nearly 2,000 students from 2006 to 2011.') },
    { id: 'fm', dur: 3.0, pdf: true, src: L('<b>E77</b> Hu, Kao &amp; Wu 2020 §3.2–3.3 pp.9–11 · 家庭 SES 为验证性因子分析合成指数 · logit 与线性概率模型 · 按“是否寻求读研”的预测概率加权', '<b>E77</b> Hu, Kao &amp; Wu 2020 §3.2–3.3 pp.9–11 · family SES is a confirmatory-factor-analysis index · logit and linear probability models · weighted by the predicted probability of seeking graduate study'), note: L('研究者把五项家庭因素合成一个分数，再拿高考分、GPA 和读研意愿相近的学生互相比较。橙点高于 0 越多，说明家庭关联越强。', 'Researchers put five family factors into one score, and compare students with similar gaokao scores, GPAs, and grad-school plans. The higher the orange dot is above zero, the stronger family’s link.') },
    { id: 'f2', dur: 2.8, src: SRC76 + L(' · Appendix Table A4（平衡读研倾向）：logit β = 1.220***（OR ≈ 3.39），LPM +4.1 百分点', ' · Appendix Table A4 (balanced): logit β = 1.220*** (OR ≈ 3.39), LPM +4.1 pp'), note: L('在第一关，只有 277 名学生申请出国。就算成绩相近，家庭分数每高一级，申请的几率就会乘以 3.39 倍。', 'At the first gate, only 277 students applied abroad. Even with similar grades, each step up in family score multiplies the odds of applying by 3.39.') },
    { id: 'f3', dur: 2.4, src: SRC76 + L(' · Appendix Table A5（联合序贯权重）：logit β = 0.826***（OR ≈ 2.28），LPM +13.8 百分点', ' · Appendix Table A5 (joint sequential weights): logit β = 0.826*** (OR ≈ 2.28), LPM +13.8 pp'), note: L('在第二关，251 人拿到了 offer，超过 90%。哪怕只在已经申请的人里，家庭分数每高一级，拿到 offer 的几率依然乘以 2.28 倍。', 'At the second gate, 251 students got offers — over 90 percent. Even among applicants, each step up still multiplies the odds of getting an offer by 2.28.') },
    { id: 'f4', dur: 2.4, src: SRC76 + L(' · 入学模型见原文 §4.3 p.14：含 / 不含控制变量均不显著，未报系数', ' · enrollment model: §4.3 p.14, not significant with or without controls; no coefficient reported'), note: L('在第三关，216 人实际入学，占获录取者的 86%。这一关我们没看到明显差距，所以没有点。', 'At the third gate, 216 students enrolled — 86 percent of those admitted. Here, we don’t see a clear gap, so there’s no dot.') },
    { id: 'f5', dur: 2.6, pdf: true, note: L('等等——这不代表钱不重要了。这里只剩 251 人，因为负担不起的人很可能在申请前就已经放弃了。', 'Wait — that doesn’t mean money stopped mattering. Only 251 students are left, because those who couldn’t afford it likely quit before applying.') },
    { id: 'f6', dur: 1.8, src: L('社会学读法 · 数据事实：E51 E76–E79 · 概念：UCUG3801 Lecture 4（地位获得模型）· 解释为本组的理论联系', 'Sociological reading · facts: E51 E76–E79 · concept: UCUG3801 Lecture 4 (status attainment model) · the reading is our theoretical link'), note: L('所以精英校门没有抹平家庭差异，而是把差距推到了申请和录取。为什么 1,600 多人从没申请？下面交给 Zhiwei。', 'So an elite gate doesn’t erase family — it pushes the gap to applying and offers. Why did over 1,600 students never apply? Let’s pass it to Zhiwei.') },
  ],
  redline: L('别说“86.1% 的申请者入学了”（分母是获录取者，占申请者是 78.0%）；别说“拿到 offer 后家庭就不重要了”；Table A4/A5 里的 N 为加权后有效样本量，不要和原始人头数 1,926 / 277 混用。', 'Do not say “86.1% of applicants enrolled” (the denominator is admits; it is 78.0% of applicants); do not say family stops mattering after the offer; Table A4/A5 N values are weighted sample sizes, not raw headcounts 1,926 / 277.'),
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [
      ['f1', L('换一组追踪数据：差距出现在<mark>哪一关</mark>？', 'A panel survey: at <mark>which gate</mark> does the gap appear?')],
      ['fm', L('研究者怎么判断<mark>“和家庭有关”</mark>？', 'How do researchers know it is <mark>“about family”</mark>?')],
      ['f2', L('差距出现在<mark>哪一关</mark>？', 'At <mark>which gate</mark> does the gap appear?')],
      ['f5', L('差距被<mark>前置</mark>到了申请与录取两关', 'The gap is <mark>front-loaded</mark> into applying and admission')],
    ]);
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: L('BCSPS 北京 15 校 2006 级 · 2011 年追踪 <b>1,926</b> 人 · 一个点 = 一个学生', 'BCSPS · 15 BEIJING UNIVERSITIES · 2006 COHORT · <b>1,926</b> TRACKED IN 2011 · ONE DOT = ONE STUDENT') });
    // f1: what BCSPS is
    const row = (badge, txt) => `<div style="display:grid;grid-template-columns:190px 1fr;gap:22px;align-items:center;padding:16px 0;border-top:1.5px solid #E2D9C6"><div class="num" style="font-size:40px;color:#17202B">${badge}</div><div style="font:400 24px/1.45 var(--sans);color:#333D4A">${txt}</div></div>`;
    const bc = put(F, 'div.card', { x: 760, y: 262, w: 1050, html: `<div style="padding:28px 34px 14px"><div class="kick"><b>${L('数据从哪里来', 'WHERE THE DATA COME FROM')}</b> · BCSPS</div>
      <div style="font:700 34px/1.3 var(--serif);margin:12px 0 14px">${L('北京大学生追踪调查<span class="mono" style="font-size:18px;color:#56606C;margin-left:14px;letter-spacing:.04em">Beijing College Students Panel Survey</span>', 'Beijing College Students Panel Survey<span class="mono" style="font-size:18px;color:#56606C;margin-left:14px;letter-spacing:.04em">BCSPS</span>')}</div>
      ${row(L('15 校', '15'), L('北京高校分 6 层抽样：北大、清华、人大各成一层，其余三层为部委 211、部委非 211、市属院校', 'universities in 6 strata: PKU, Tsinghua and Renmin each a stratum; then ministry 211, ministry non-211 and municipal colleges'))}
      ${row('2,279', L('2006 级入学，2009 年基线 2,279 人 → 2011 年第三波仍追踪到 <b>1,926</b> 人', 'students entering in 2006: 2,279 at the 2009 baseline → <b>1,926</b> still tracked at wave 3 (2011)'))}
      ${row(L('追踪', 'Panel'), L('同一批人多年反复调查 → 能把每个人的申请、录取、入学串起来', 'the same people surveyed year after year → each student’s applying, admission and enrollment can be linked'))}</div>` });
    // fm: how "related to family" is judged
    const step = (no, head, body) => `<div style="display:grid;grid-template-columns:54px 1fr;gap:18px;padding:16px 0;border-top:1.5px solid #E2D9C6"><b style="display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#17202B;color:#F3EEE4;font:700 20px/1 var(--num)">${no}</b><div><div style="font:700 28px/1.3 var(--serif)">${head}</div><div style="margin-top:10px">${body}</div></div></div>`;
    const chips = (arr, cls = '') => `<div style="display:flex;flex-wrap:wrap;gap:8px">${arr.map((x) => `<span class="chip ${cls}" style="font-size:19px;padding:5px 12px">${x}</span>`).join('')}</div>`;
    const mp = put(F, 'div.card', { x: 760, y: 246, w: 1050, html: `<div style="padding:24px 34px 18px"><div class="kick"><b>${L('方法', 'METHOD')}</b> · HU, KAO &amp; WU 2020 · §3.2–3.3</div>
      ${step(1, L(`家庭 SES：<span class="amber">${E.E77.sesItems} 项合成</span>一个指数`, `Family SES: one index built from <span class="amber">${E.E77.sesItems} items</span>`), chips([L('父母最高受教育年限', 'parents’ years of schooling'), L('父母是否党员', 'parent in the Party'), L('父母是否全职就业', 'parent in full-time work'), L('入学前城镇户口', 'urban hukou'), L('家庭年收入', 'family income')], 'amber'))}
      ${step(2, L(`比较条件相近的人：控制 <span class="amber">${E.E77.controls} 项</span>`, `Compare similar students: <span class="amber">${E.E77.controls} controls</span>`), chips([L('高考分', 'gaokao score'), L('GPA 排名', 'GPA rank'), L('北大清华人大', 'PKU/Tsinghua/Renmin'), L('专业', 'major'), L('获奖', 'awards'), L('社团', 'clubs'), L('实习', 'internship'), L('高中层级', 'high-school tier'), L('高中地区', 'high-school region'), L('性别', 'gender'), L('年龄', 'age'), L('民族', 'ethnicity'), L('兄弟姐妹', 'siblings')]))}
      ${step(3, L('加权：先拉平“想不想读研”的倾向', 'Weighting: even out who wanted graduate school'), L('<div class="small" style="font-size:19px">只在读研意愿相近的人之间比较申请与录取</div>', '<div class="small" style="font-size:19px">applying and admission compared among students equally keen on graduate study</div>'))}
      ${step(4, L('读系数图', 'Reading the coefficient plot'), `<div style="display:flex;align-items:center;gap:22px">${forest(E.E77.apply, { w: 230 })}<div class="small" style="font-size:18px;line-height:1.45">${L('点 = 估计值 · 横线 = 95% 置信区间<br><b style="color:#17202B">横线不碰 0 → 统计上显著</b>', 'dot = estimate · bar = 95% confidence interval<br><b style="color:#17202B">bar clear of 0 → statistically significant</b>')}</div></div>`)}</div>` });

    const sv = svgLayer(F);
    const G = GX.map((x, j) => {
      const g = path(sv, `M${x},${290} L${x},${790}`, { stroke: C.ink, 'stroke-width': 3 });
      const name = put(F, 'div', { x, y: 238, anchor: 'tc', html: `<div style="font:700 32px/1 var(--serif);text-align:center">${[L('申请', 'Apply'), L('获录取', 'Admitted'), L('入学', 'Enrolled')][j]}</div>` });
      const n = put(F, 'div', { x: x + 40, y: 292, w: EN ? 300 : undefined, html: '' });
      return { g, name, n };
    });
    G[0].n.innerHTML = `<div class="num" style="font-size:52px">277</div><div class="small" style="margin-top:6px">${L('/ 1,926 人申请海外研究生项目', '/ 1,926 applied abroad (grad)')}</div>`;
    G[1].n.innerHTML = `<div class="num" style="font-size:52px">251</div><div class="small" style="margin-top:6px">${L('/ 277 = <b>90.6%</b> 获录取', '/ 277 = <b>90.6%</b> admitted')}</div>`;
    G[2].n.innerHTML = `<div class="num" style="font-size:52px">216</div><div class="small" style="margin-top:6px">${L('/ 251 = <b>86.1%</b> 入学', '/ 251 = <b>86.1%</b> enrolled')}</div>`;
    // evidence widgets: the family-SES effect at each gate (exact Table A4 / A5, plain-language headline + forest plot)
    // open type on the paper (a coloured rule, no box); table / CI details live in the
    // source line on stage and print here only in the PDF
    const ev = (x, head, ok, big, sub, body, cap) => put(F, 'div', { x: x + 30, y: 690, w: 326, html: `<div style="border-left:4px solid ${ok ? '#C27A12' : '#9BA0A7'};padding:2px 0 2px 16px">
      <div style="display:flex;align-items:center;gap:10px"><b style="font:700 ${EN ? 21 : 23}px/1.2 var(--sans);white-space:nowrap">${head}</b><span class="chip ${ok ? 'amber' : 'unk'}" style="font-size:18px;padding:3px 10px">${ok ? L('显著 &gt; 0', 'sig. &gt; 0') : L('不显著', 'n.s.')}</span></div>
      <div class="num" style="font-size:${ok ? 56 : 40}px;margin-top:10px;color:${ok ? '#9A5F0C' : '#56606C'}">${big}</div>
      <div style="font:500 ${EN ? 18 : 19}px/1.35 var(--sans);color:#333D4A;margin-top:4px">${sub}</div>
      <div style="margin-top:10px">${body}</div>
      ${PRINT ? `<div class="mono" style="font-size:15px;color:#56606C;margin-top:8px;white-space:nowrap">${cap}</div>` : ''}</div>` });
    const nsAxis = `<svg width="276" height="30" style="display:block;overflow:visible"><line x1="12" y1="15" x2="264" y2="15" stroke="#D2C8B6" stroke-width="1.5" stroke-dasharray="4 5"/><line x1="12" y1="3" x2="12" y2="27" stroke="#17202B" stroke-width="2"/><text x="12" y="44" text-anchor="middle" font-size="17" fill="#56606C" font-family="Essay Mono">0</text><text x="138" y="20" text-anchor="middle" font-size="18" fill="#7F858D" font-family="Essay Mono">${L('n.s. · 未报系数', 'n.s. · no estimate')}</text></svg>`;
    const EV = [
      ev(GX[0], L('家庭 SES → 申请', 'SES → Apply'), true, L('3.39× 几率', '3.39× odds'), L('SES 每高 1 单位，申请率 +4.1 百分点', '+1 SES unit → +4.1 pp higher rate'), forest(E.E77.apply, { w: 276, hgt: 30 }), L('Table A4 · β = 1.220*** · CI [1.02, 1.42]', 'Table A4 · β = 1.220*** · CI [1.02, 1.42]')),
      ev(GX[1], L('家庭 SES → 录取', 'SES → Admitted'), true, L('2.28× 几率', '2.28× odds'), L('同为申请者，SES 每高 1 单位 +13.8 百分点', 'among applicants: +1 SES → +13.8 pp'), forest(E.E78.admit, { w: 276, hgt: 30 }), L('Table A5 · β = 0.826*** · CI [0.58, 1.07]', 'Table A5 · β = 0.826*** · CI [0.58, 1.07]')),
      ev(GX[2], L('家庭 SES → 入学', 'SES → Enrolled'), false, L('未检出差异', 'No clear gap'), L('获录取者中未见显著 SES 差异', 'no significant SES gap among admits'), nsAxis, L('§4.3 · 含/不含控制变量均不显著', '§4.3 · n.s. in both models')),
    ];
    const hNs = put(F, 'div.hand', { x: EN ? 1810 : 1420, y: 900, anchor: EN ? 'tr' : 'tl', html: L('不显著 ≠ 没影响（n = 251）', 'not significant ≠ no effect (n = 251)') });
    const hPre = put(F, 'div.hand', { x: 150, y: EN ? 792 : 806, html: L('负担不起的人，可能在申请前就退出', 'those who can’t afford it<br>may leave before applying'), style: EN ? 'font-size:24px;line-height:1.3' : undefined });
    const ill = put(F, 'div.chip.unk', { x: 150, y: EN ? 872 : 864, html: L('示意：淡青色点不是数据', 'illustration: pale teal dots are not data'), style: 'font-size:18px' });

    const coh = dots.group('cohort', N);
    const pos0 = form(N, (i) => {
      const tile = i % 200, k = tile % 100;
      const left = tile < 100;
      const x0 = left ? WL : WR;
      const [x, y] = cellXY(x0, k);
      const c = left ? colAt(k, aL, oL) : colAt(k, aR, oR);
      return { x: x + ((i * 7) % 19) - 9, y: y + ((i * 13) % 19) - 9, r: 2.6, c, a: 0.9 };
    });
    const LIGHT = '#CFC8BB';
    const fBlock = form(N, (i) => { const [x, y] = block(i); return { x, y, r: 3.4, c: '#333D4A' }; });
    const kA = [], kB = [], kC = [];
    const fA = form(N, (i) => {
      if (stage[i] >= 1) { const k = kA.push(i) - 1; const [x, y] = cluster(GX[0] + 40, k); return { x, y, r: 4, c: C.ink }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    // students who stop at a gate gather in a small block under it
    const stopIdx1 = order.slice(NB, NA), stopIdx2 = order.slice(NC, NB);
    const stopPos = (x0, k) => [x0 + (k % 14) * 12.6, 620 + Math.floor(k / 14) * 12.6];
    const fB = form(N, (i) => {
      if (stage[i] >= 2) { const k = kB.push(i) - 1; const [x, y] = cluster(GX[1] + 40, k); return { x, y, r: 4, c: C.ink }; }
      if (stage[i] === 1) { const [x, y] = stopPos(GX[0] + 40, stopIdx1.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    const fC = form(N, (i) => {
      if (stage[i] === 3) { const k = kC.push(i) - 1; const [x, y] = cluster(GX[2] + 40, k); return { x, y, r: 4, c: C.ink }; }
      if (stage[i] === 2) { const [x, y] = stopPos(GX[1] + 40, stopIdx2.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      if (stage[i] === 1) { const [x, y] = stopPos(GX[0] + 40, stopIdx1.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    const stopL = [put(F, 'div.small', { x: GX[0] + 40, y: 664, html: L(`未获录取 ${NA - NB}`, `not admitted ${NA - NB}`) }), put(F, 'div.small', { x: GX[1] + 40, y: 664, html: L(`获录取未入学 ${NB - NC}`, `admitted, not enrolled ${NB - NC}`) })];
    const notL = put(F, 'div.small', { x: 150, y: 760, html: L(`未申请 ${(N - NA).toLocaleString('en-US')}`, `did not apply ${(N - NA).toLocaleString('en-US')}`) });
    coh.key('f1', pos0, { a: 0, b: 0.12, stagger: 0.2, view, arc: 0 })
      .key('f1', fBlock, { a: 0.12, b: 0.9, stagger: 0.55, order: 'x', view, arc: 80 })
      .key('f2', fA, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 40 })
      .key('f3', fB, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 30 })
      .key('f4', fC, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 30 });
    if (ctx.next) coh.key(ctx.next, 'fade', { a: 0.15, b: 0.55, stagger: 0.3 });
    // illustrative ghosts: students who never reach the first gate
    const ghost = dots.group('ghost', 40);
    const gr = rng(9);
    const gStart = form(40, (i) => ({ x: 600 + gr() * 40, y: 330 + i * 11, r: 4, c: 'teal', a: 0 }));
    const gMid = form(40, (i) => ({ x: 650 + (i % 5) * 18 + gr() * 6, y: 340 + Math.floor(i / 5) * 46 + gr() * 10, r: 4.2, c: 'teal', a: 0.85 }));
    const gGone = form(40, (i) => ({ x: 690 + (i % 5) * 14, y: 350 + Math.floor(i / 5) * 46, r: 3, c: 'teal', a: 0.22 }));
    ghost.key('f5', gStart, { a: 0, b: 0.01 }).key('f5', gMid, { a: 0.02, b: 0.45, stagger: 0.4, view }).key('f5', gGone, { a: 0.5, b: 1, stagger: 0.5, view, arc: 0 });
    if (ctx.next) ghost.key(ctx.next, 'fade', { a: 0, b: 0.3 });

    const lz = lens(F, 'f6', {
      ch: L('第一章', 'CHAPTER 1'),
      title: L('校门没有<mark>截断</mark>出身的箭头，只是把分化<mark>推后</mark>了', 'The gate did not <mark>cut</mark> the arrow from origin — it <mark>delayed</mark> the sorting'),
      see: L('北大同届：海外 offer 向优势家庭集中（E51）<br>BCSPS：申请、录取两关家庭 SES 显著为正，入学关未检出（E76–E79）', 'One PKU class: overseas offers concentrate in advantaged families (E51)<br>BCSPS: family SES significantly positive at applying and admission; not detected at enrollment (E76–E79)'),
      concept: L('<b>地位获得模型</b>：先赋的家庭出身，会在“教育”内部的一个个转折点上重新起作用', '<b>Status attainment model</b>: ascribed family origin re-enters at transition after transition inside “education”'),
      read: L('精英高校缩小了起点差距，但分化被推到毕业后的申请与录取；越早的关口，筛掉的人越多，也越不容易被看见', 'Elite universities narrow the starting gap, but sorting moves to applying and admission after graduation; the earlier the gate, the more it filters — and the less we see it'),
      open: L('1,649 名没有申请海外项目的人：是负担、信息，还是偏好？现有数据无法区分 → 第二至四章从机制上看', '1,649 students who did not apply abroad: cost, information or preference? The data cannot tell → Chapters 2–4 look at mechanisms'),
    });

    return (T) => {
      if (T.started(ctx.next)) { const c = camPullOut(T, ctx.next, 'apply', 5); view.m = c.m; view.alpha = c.a; }
      // the camera walks the three gates with the narration, then steps back for the summary
      else view.m = rig(T, [['f2', 0.05, 0.6, [GX[0] + 150, 640], 1.035], ['f3', 0.05, 0.6, [GX[1] + 150, 640], 1.035], ['f4', 0.05, 0.6, [GX[2] + 150, 640], 1.035], ['f5', 0, 0.5, [960, 540], 1]]);
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kick, T.P('f1', 0.4, 0.8), exit, { blur: 0 });
      io(bc, T.P('f1', 0.45, 0.9), T.P('fm', 0, 0.25), { dx: 30, dy: 0 });
      io(mp, T.P('fm', 0.2, 0.6), T.P('f2', 0, 0.25), { dx: 30, dy: 0 });
      const steps = ['f2', 'f3', 'f4'];
      G.forEach((g, j) => {
        const p = T.P(steps[j], 0, 0.4, ease.inOut);
        draw(g.g, p); g.g.style.visibility = p > 0 ? 'visible' : 'hidden';
        io(g.name, T.P(steps[j], 0, 0.35), exit, { blur: 0, dy: -10 });
        io(g.n, T.P(steps[j], 0.55, 0.95), exit, { blur: 0, dx: -10, dy: 0 });
        io(EV[j], T.P(steps[j], 0.7, 1), exit, { dy: 16, blur: 3 });
      });
      io(stopL[0], T.P('f3', 0.6, 0.9), exit, { blur: 0 }); io(stopL[1], T.P('f4', 0.6, 0.9), exit, { blur: 0 });
      io(notL, T.P('f2', 0.7, 1), exit, { blur: 0 });
      wipe(hNs, T.P('f5', 0.55, 0.9, ease.linear) * (1 - exit));
      wipe(hPre, T.P('f5', 0.2, 0.6, ease.linear) * (1 - exit));
      io(ill, T.P('f5', 0.4, 0.7), exit, { blur: 0 });
      lz(T, exit);
    };
  },
};
