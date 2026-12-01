// 第二章 · 钱：一次备齐（成员 2）——门槛 → 分档与出资 → 沿路的真实案例
import {
  h, put, svgLayer, rise, fade, wipe, hls, io, stamp, draw, path, line, rect, arrow, count,
  C, ease, clamp, lerp, smooth, slot, note, camDiveIn, E, SIM, lens,
} from './kit.js';

const SRC_M = '<b>E71</b> 财政部等 2013（全日制学硕学费原则上限，2014 秋起）· <b>E70</b> UK Appendix Student（2026-11-30 起，伦敦 £1,570 / 月，最多 9 个月；CAS 所列未缴学费另计）· <b>E72</b> UK MAC 2024 · 首年合计为示意计算，不同币种未换汇';

export const money1 = {
  id: 'money1', chapter: 'c2', speaker: 'M2', budget: 65, src: SRC_M,
  beats: [
    { id: 'm0', dur: 3.0, strap: 'M2', src: '证据地图 · 第一章钉上：<b>E51</b> offer 向优势家庭集中 · <b>E76–E79</b> 分化前置在申请与录取', note: '（交棒）我是成员 2，负责经济资本。刚才看到，差距主要出现在申请和录取。那么钱在这条路上的哪里起作用？我们从“准备”这道门进去。' },
    { id: 'm1', dur: 2.6, note: '先看国内参照：读全日制学术硕士，学费原则上限是每年 8,000 元人民币。' },
    { id: 'm2', dur: 3.2, note: '去英国读授课型硕士，签证规则先要你证明生活费：在伦敦每月 1,570 英镑，最多算 9 个月，也就是 14,130 英镑。' },
    { id: 'm3', dur: 2.6, note: '再加上第一年学费：英国授课硕士年均学费从 1000 名以外的 8,480 英镑到前 100 名的 24,040 英镑。合起来，第一年要提前备好约 2.3 万到 3.8 万英镑。这是按规则做的示意计算，不是某个人的实际花费；两种货币不换算、不比高度。' },
    { id: 'm4', dur: 2.2, note: '关键不只是“贵”，而是这笔钱要在申请签证时就拿得出来。它考验的不是家庭一年挣多少，而是家庭手里有多少能马上动用的钱——流动资金。' },
  ],
  redline: '别把标价说成实付；别现场换算成人民币做精确比较（没有登记汇率来源）。',
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['m1', '出国读研，要先证明<mark>“拿得出钱”</mark>'],
      ['m4', '关键不只是贵，而是要<mark>一次拿得出来</mark>'],
    ]);
    const sv = svgLayer(B);
    // left: domestic
    const kL = put(F, 'div.kick', { x: 150, y: 260, html: '国内 · 全日制学术硕士' });
    const base = line(sv, 140, 800, 640, 800, { stroke: C.ink, 'stroke-width': 2 });
    const brickL = put(B, 'div', { x: 150, y: 764, w: 340, h: 34, style: 'background:#394350;border-radius:4px' });
    const nL = put(F, 'div.num', { x: 146, y: 620, html: '¥8,000', style: 'font-size:76px' });
    const sL = put(F, 'div.lbl.s', { x: 150, y: 708, html: '每年 · 学费原则上限（2014 秋起）' });
    // divider + note
    const div = line(sv, 770, 270, 770, 820, { stroke: C.rule, 'stroke-width': 2, 'stroke-dasharray': '6 8' });
    const hc = put(F, 'div.hand.s', { x: 770, y: 860, anchor: 'tc', html: '不同币种，不比高度' });
    // right: UK stack
    const kR = put(F, 'div.kick', { x: 880, y: 260, html: '英国 · 授课型硕士 · 学生签证' });
    const base2 = line(sv, 870, 800, 1800, 800, { stroke: C.ink, 'stroke-width': 2 });
    const months = Array.from({ length: 9 }, (_, j) => put(B, 'div', { x: 880, y: 800 - (j + 1) * 40, w: 300, h: 36, html: `<span style="font:500 15px/36px var(--mono);color:#F3EEE4;padding-left:14px;letter-spacing:.06em">£1,570 · 第 ${j + 1} 月</span>`, style: 'background:#394350;border-radius:4px' }));
    const mCount = put(F, 'div', { x: 1230, y: 560, html: '<div class="num" style="font-size:60px">£14,130</div><div class="lbl s" style="margin-top:10px">伦敦生活费证明：£1,570 / 月 × 最多 9 个月</div>' });
    const tuition = put(B, 'div', { x: 880, y: 316, w: 300, h: 116, html: '<div style="font:500 16px/1.3 var(--mono);color:#9A5F0C;padding:14px 16px;letter-spacing:.04em">+ 首年学费<br><span style="font:700 26px/1.4 var(--num);color:#17202B">£8,480 – £24,040</span></div>', style: 'border:2.5px solid #C27A12;border-radius:6px;background:repeating-linear-gradient(-45deg,#F2DDB6 0 10px,#F7E9CC 10px 20px)' });
    const total = put(F, 'div', { x: 1230, y: 300, html: `<div class="kick">首年须提前备齐 · 合计约</div><div class="num" style="font-size:62px;margin-top:12px">£${SIM.firstYearLow.toLocaleString('en-US')} – £${SIM.firstYearHigh.toLocaleString('en-US')}</div>` });
    const sim = put(F, 'div.stamp', { x: 1240, y: 452, html: '示意计算<small>SIMULATED</small>' });
    // m4: account frame + mini timeline
    const acct = put(B, 'div', { x: 858, y: 286, w: 344, h: 530, style: 'border:3px dashed #B4412E;border-radius:14px' });
    const acctL = put(F, 'div.chip.red', { x: 1030, y: 270, anchor: 'tc', html: '签证申请时，账户里就要有', style: 'font-size:17px' });
    const tl = put(F, 'div', { x: 1240, y: 690, w: 560, html: `<div style="display:flex;align-items:center;gap:10px;font:500 18px/1 var(--sans);color:#394350">
      <span>申请</span><i style="flex:1;height:2px;background:#9AA0A8"></i><span>录取 · CAS</span><i style="flex:1;height:2px;background:#9AA0A8"></i>
      <span style="color:#B4412E;font-weight:700;border-bottom:3px solid #B4412E;padding-bottom:4px">签证申请</span><i style="flex:1;height:2px;background:#9AA0A8"></i><span>出发</span></div>
      <div class="hand s" style="margin-top:14px">考验的是家庭的流动资金</div>` });

    return (T) => {
      const cam = camDiveIn(T, 'm1', 'prep', 6);
      view.m = cam.m; view.alpha = T.started('m1') ? cam.a : 0;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kL, T.P('m1', 0.5, 0.85), exit, { blur: 0 });
      base.style.opacity = String(T.P('m1', 0.4, 0.8) * (1 - exit));
      io(brickL, T.P('m1', 0.6, 0.9), exit, { dy: -60, blur: 0 });
      io(nL, T.P('m1', 0.7, 1), exit); io(sL, T.P('m1', 0.75, 1), exit, { blur: 0 });
      div.style.opacity = String(T.P('m2', 0, 0.3) * (1 - exit));
      io(kR, T.P('m2', 0, 0.3), exit, { blur: 0 });
      base2.style.opacity = String(T.P('m2', 0, 0.3) * (1 - exit));
      months.forEach((m, j) => {
        const p = T.P('m2', 0.12 + j * 0.065, 0.24 + j * 0.065, ease.out5);
        io(m, p, exit, { dy: -140, blur: 0 });
      });
      io(mCount, T.P('m2', 0.5, 0.95), exit, { blur: 0 });
      if (!T.done('m2')) count(mCount.firstChild, T.P('m2', 0.2, 0.85, ease.linear), 0, SIM.londonLiving, (v) => '£' + (Math.round(v / 10) * 10).toLocaleString('en-US'));
      else mCount.firstChild.textContent = '£' + SIM.londonLiving.toLocaleString('en-US');
      // tuition block (hands over to money2's bars at the next beat)
      io(tuition, T.P('m3', 0, 0.4, ease.out5), T.started(ctx.next) ? 1 : 0, { dy: -120, blur: 0 });
      io(total, T.P('m3', 0.4, 0.8), exit);
      stamp(sim, T.P('m3', 0.75, 1) * (1 - exit));
      wipe(hc, T.P('m3', 0.6, 1, ease.linear) * (1 - exit));
      const a4 = T.P('m4', 0.1, 0.6);
      acct.style.clipPath = a4 < 1 ? `inset(0 ${100 - a4 * 100}% 0 0)` : '';
      fade(acct, a4 > 0 ? 1 - exit : 0);
      io(acctL, T.P('m4', 0.4, 0.8), exit, { blur: 0 });
      io(tl, T.P('m4', 0.45, 1), exit, { blur: 0 });
    };
  },
};

// ---- tiers & who pays -----------------------------------------------------------
const BAR_SCALE = 460 / E.E72.top100;
export const money2 = {
  id: 'money2', chapter: 'c2', speaker: 'M2', budget: 45,
  beats: [
    { id: 'n1', dur: 2.8, src: '<b>E72</b> UK Migration Advisory Committee 2024, Figure 4.12（HESA 2021/22 国际授课型研究生年均学费，按院校排名）· 课程概念 EMI：Lucas 2001，Lecture 4', note: '第二，“出国”也分档：同是英国授课型硕士，前 100 名院校年均学费 24,040 英镑，1000 名以外 8,480 英镑，差 2.83 倍。家里拿得出多少，影响你去哪一档——这就是 EMI，有效维持的不平等。' },
    { id: 'n2', dur: 2.6, src: '<b>E73</b> Yang, Ye &amp; He 2023, Table 2 · 江苏各届已选择海外读研的学士毕业生（加权；可多选；父母、亲属、朋友合并编码）', note: '钱从哪里来？江苏已选择海外读研的学士毕业生，2015 到 2018 届都有九成以上把父母或亲友资金列为主要来源，而且逐年上升。注意这是已出国者的构成，不能反推没出国的人缺钱。' },
  ],
  redline: '这是“已经出国者”的出资构成，不能推出“没出国的人缺钱”。EMI 在中国精英校内部还缺同队列数据，只能说“提示”。',
  mount(ctx) {
    const { front, back } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['n1', '“出国”本身也<mark>分档</mark>：去哪一档，看拿得出多少'],
      ['n2', '出国读研，本质上是一项<mark>家庭投资</mark>'],
    ]);
    const k1 = put(F, 'div.kick', { x: 170, y: 236, html: '英国国际授课型硕士 · 年均学费（HESA 2021/22）' });
    const hTop = E.E72.top100 * BAR_SCALE, hLow = E.E72.rank1000 * BAR_SCALE;
    const barTop = put(B, 'div', { x: 0, y: 0, w: 10, h: 10, style: 'background:#C27A12;border-radius:6px 6px 0 0' });
    const barLow = put(B, 'div', { x: 0, y: 0, w: 10, h: 10, style: 'background:#E3B977;border-radius:6px 6px 0 0' });
    const lT = put(F, 'div', { x: 255, y: 820, anchor: 'tc', html: '<div class="lbl" style="text-align:center">排名前 100</div>' });
    const lB = put(F, 'div', { x: 485, y: 820, anchor: 'tc', html: '<div class="lbl" style="text-align:center">1000 名以外</div>' });
    const vT = put(F, 'div.num', { x: 255, y: 800 - hTop - 16, anchor: 'bc', html: '£24,040', style: 'font-size:40px' });
    const vB = put(F, 'div.num', { x: 485, y: 800 - hLow - 16, anchor: 'bc', html: '£8,480', style: 'font-size:40px' });
    const ratio = put(F, 'div.stamp.ink', { x: 610, y: 470, html: '× 2.83' });
    const sv = svgLayer(B);
    const base = line(sv, 150, 800, 640, 800, { stroke: C.ink, 'stroke-width': 2 });
    const emi = put(F, 'div.card', { x: 900, y: 300, w: 880, h: 300, html: `<div style="padding:30px 36px"><div class="kick"><b>课程概念 · EMI</b> · 有效维持的不平等（Lucas）</div>
      <div style="font:700 44px/1.35 var(--serif);margin-top:18px">不平等不只在“能不能出国”，<br>还在“<span style="color:#9A5F0C;background:linear-gradient(transparent 62%,#F2DDB6 62%)">去哪一档</span>”</div>
      <div class="hand s" style="margin-top:16px">家里拿得出多少，会影响你去哪一档</div></div>` });
    const emiChip = put(F, 'div.chip.amber', { x: 150, y: 880, html: 'EMI：不平等也体现在“去哪一档”', style: 'font-size:17px' });
    // n2: who pays
    const k2 = put(F, 'div.kick', { x: 960, y: 236, html: '江苏 · 已选择海外读研的学士毕业生 · 父母 / 亲友资金为主要来源' });
    const years = E.E73.parents.map((v, j) => {
      const x = 1000 + j * 190, hh = v * 4.4;
      const bar = put(B, 'div', { x, y: 800 - hh, w: 120, h: hh, style: 'background:linear-gradient(#C27A12,#D89A3C);border-radius:6px 6px 0 0;transform-origin:50% 100%' });
      const val = put(F, 'div.num', { x: x + 60, y: 800 - hh - 14, anchor: 'bc', html: v.toFixed(1) + '%', style: 'font-size:34px' });
      const yr = put(F, 'div.lbl.s', { x: x + 60, y: 816, anchor: 'tc', html: `${E.E73.years[j]} 届` });
      return { bar, val, yr };
    });
    const base3 = line(sv, 980, 800, 1780, 800, { stroke: C.ink, 'stroke-width': 2 });
    const hn = put(F, 'div.hand.s', { x: 980, y: 870, html: '这是已出国者的构成，不能反推没出国的人' });

    // the tuition block from money1 sits at (880, 316, 300×116); the bars grow out of it
    const R0 = { x: 880, y: 316, w: 300, h: 116 };
    const place = (el, R) => { el.style.left = R.x + 'px'; el.style.top = R.y + 'px'; el.style.width = R.w + 'px'; el.style.height = R.h + 'px'; };
    const lerpR = (A, Bb, p) => ({ x: lerp(A.x, Bb.x, p), y: lerp(A.y, Bb.y, p), w: lerp(A.w, Bb.w, p), h: lerp(A.h, Bb.h, p) });

    return (T) => {
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      const mv = T.P('n1', 0, 0.6, ease.inOut);
      place(barTop, lerpR(R0, { x: 180, y: 800 - hTop, w: 150, h: hTop }, mv));
      place(barLow, lerpR(R0, { x: 410, y: 800 - hLow, w: 150, h: hLow }, mv));
      fade(barTop, T.started('n1') ? 1 - exit : 0); fade(barLow, T.started('n1') ? T.P('n1', 0, 0.15) * (1 - exit) : 0);
      base.style.opacity = String(T.P('n1', 0.4, 0.7) * (1 - exit));
      io(k1, T.P('n1', 0.4, 0.8), exit, { blur: 0 });
      [lT, lB].forEach((e) => io(e, T.P('n1', 0.55, 0.85), exit, { blur: 0 }));
      io(vT, T.P('n1', 0.6, 0.9), exit); io(vB, T.P('n1', 0.65, 0.95), exit);
      stamp(ratio, T.P('n1', 0.8, 1) * (1 - exit), -6);
      io(emi, T.P('n1', 0.55, 0.95), Math.max(exit, T.P('n2', 0, 0.3)), { dx: 30, dy: 0 });
      io(emiChip, T.P('n2', 0.2, 0.6), exit, { blur: 0 });
      io(k2, T.P('n2', 0.25, 0.6), exit, { blur: 0 });
      base3.style.opacity = String(T.P('n2', 0.2, 0.5) * (1 - exit));
      years.forEach((y, j) => {
        const p = T.P('n2', 0.3 + j * 0.08, 0.7 + j * 0.06, ease.out5);
        fade(y.bar, p > 0 ? 1 - exit : 0); y.bar.style.transform = `scaleY(${p})`;
        io(y.val, T.P('n2', 0.55 + j * 0.08, 0.8 + j * 0.05), exit, { blur: 0 });
        io(y.yr, T.P('n2', 0.3 + j * 0.08, 0.6), exit, { blur: 0 });
      });
      wipe(hn, T.P('n2', 0.75, 1, ease.linear) * (1 - exit));
    };
  },
};

// ---- cases along the road -----------------------------------------------------
export const cases = {
  id: 'cases', chapter: 'c2', speaker: 'M2', budget: 65,
  beats: [
    { id: 'k1', dur: 2.6, src: '案例为公开研究或手册中的个人叙述，说明机制，不代表比例；unknown 字段见 evidence/case-bank.md', note: '数字之外，我们把收集到的真实案例放回同一条路上：意愿、准备、申请、offer、入学。' },
    { id: 'k2', dur: 2.6, src: '<b>C002 · C003</b> Lan 2019（S046）· 本科申请与航空项目的家庭投入，用作机制对照，不是精英校读研样本', note: '在“准备”这一关，钱已经拉开了跨度：Lan 的研究里，一个家庭为六周语言强化做了约 5 万元的预算，另一个家庭为美国航空项目支付了约 68 万元。这两个是本科申请和航空项目的对照，用来说明前期投入的跨度，不是精英校读研样本。' },
    { id: 'k3', dur: 2.0, src: '<b>C028</b> 华中科技大学 OEI&amp;SES 飞跃手册（2020 版）§1.4 pp.20–21 · 是否正式申请、家庭收入均 unknown', note: '也是在“准备”之后，开场的 S 同学考虑到家庭费用，转向了国内推免。' },
    { id: 'k4', dur: 2.4, src: '<b>C029</b> Thomas 2026（S094）p.1938 · 本人向研究者陈述；本科院校、项目层次、学费金额与后续去向 unknown', note: '有人走到了 offer 这一关：Thomas 研究里的 Yuan 拿到了海外录取，但父母了解到高额学费后改变了原先支持的态度，他当时搁置了计划。' },
    { id: 'k5', pdf: true, dur: 2.6, src: '<b>C022–C026</b> Liu 2026（S035）Appendix A · 985/211 本科、英国硕士毕业者的主要资金来源；金额与份额 unknown', note: '走到入学的人，也不是没有代价：Liu 访谈的五位 985、211 本科毕业生去英国读硕士，三位主要靠借债，一位靠父母积蓄，一位靠自己工作攒下的储蓄。' },
    { id: 'k6', dur: 1.8, src: "社会学读法 · 数据事实：E70 E72 E73 · 案例 C022–C029 · 概念：Lecture 5 p.5（存量 / 流量）、Lecture 4（EMI）· 解释为本组的理论联系", note: '用经济资本的存量和流量来读：海外深造考验的不是一年挣多少，而是能不能一次拿出一大笔钱，而且从准备到入学反复考验。还缺的是同一届里，家庭存款和放弃申请、放弃 offer 的关系。' },
  ],
  redline: 'C002/C003 不是精英校研究生案例；C029 本科院校 unknown——要说明它们是“机制对照”。',
  mount(ctx) {
    const { front } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [
      ['k1', '把真实案例放回<mark>同一条路</mark>上'],
      ['k2', '钱在<mark>“准备”</mark>阶段就拉开了跨度'],
      ['k3', '又是他：成绩够了，仍转向<mark>本校推免</mark>'],
      ['k4', '拿到 offer，也可能被<mark>学费</mark>叫停'],
      ['k5', '走到最后的人，也带着<mark>代价</mark>'],
    ]);
    const receipt = (x, id, lines, amount, foot) => put(F, 'div', {
      x, y: 196, w: 196, h: 236,
      style: 'background:#FFFDF8;box-shadow:0 18px 30px -20px rgba(40,30,10,.5);clip-path:polygon(0 0,100% 0,100% 94%,92% 100%,84% 94%,76% 100%,68% 94%,60% 100%,52% 94%,44% 100%,36% 94%,28% 100%,20% 94%,12% 100%,4% 94%,0 100%)',
      html: `<div style="padding:16px 16px 0;font:400 14px/1.55 var(--mono);color:#394350"><div style="letter-spacing:.12em;color:#6A7380">RECEIPT · ${id}</div><div style="border-top:1px dashed #C9C2B5;margin:8px 0"></div>${lines}<div style="border-top:1px dashed #C9C2B5;margin:10px 0 8px"></div><div style="font:800 30px/1 var(--num);color:#17202B">${amount}</div><div style="margin-top:8px;font-size:12px;color:#6A7380">${foot}</div></div>`,
    });
    const r1 = receipt(466, 'C002', '6 周语言强化<br>学费 + 食宿', '≈ ¥5 万', '2015 预算 · 美国本科申请');
    const r2 = receipt(690, 'C003', '美国航空项目<br>学费 · 住宿 · 执照转换', '≈ ¥68 万', '经中介 + 顾问核查');
    const rn = note(F, 130, 236, '本科申请 / 航空项目的家庭投入<br>用作机制对照，不是精英校读研样本', 300);
    const sNote = put(F, 'div.hand.s.ink', { x: 846, y: 852, html: 'C028 · 考虑家庭费用后转向推免' });
    const letter = put(F, 'div.card', { x: 1100, y: 190, w: 280, h: 250, html: `<div style="padding:20px 22px"><div class="kick">OFFER OF ADMISSION</div><div style="margin-top:16px;display:grid;gap:10px">${'<i style="display:block;height:8px;border-radius:4px;background:#E3DDD2"></i>'.repeat(5)}</div><div class="mono" style="font-size:13px;color:#6A7380;margin-top:18px">C029 · Yuan</div></div>` });
    const hold = put(F, 'div.stamp', { x: 1150, y: 300, html: '搁置<small>ON HOLD</small>' });
    const yuan = put(F, 'div.small', { x: 1150, y: 684, w: 330, html: '<b style="color:#17202B">Yuan</b>：获录取后，父母了解到高额学费，改变了原先支持的态度，计划搁置<br><span class="mono" style="font-size:13px">本人叙述 · 大意</span>' });
    const yuanU = put(F, 'div.chip.unk', { x: 1150, y: 800, html: '本科院校 · 学费 · 后续 unknown', style: 'font-size:15px' });
    const fund = put(F, 'div.card', { x: 1560, y: 156, w: 300, h: 262, html: `<div style="padding:18px 20px"><div class="kick">985/211 本科 → 英国硕士</div><div class="small" style="margin:4px 0 12px">主要资金来源（Appendix A）</div>
      ${[['#B4412E', '债务', 'C022 · C023 · C026', 3], ['#C27A12', '父母积蓄', 'C025', 1], ['#17202B', '个人储蓄', 'C024', 1]].map(([c, t, id, n]) => `<div style="display:flex;align-items:center;gap:10px;margin:10px 0"><span style="display:flex;gap:5px">${`<i style="width:16px;height:16px;border-radius:50%;background:${c}"></i>`.repeat(n)}</span><b style="font:700 22px/1 var(--sans)">${t}</b><span class="mono" style="font-size:12px;color:#6A7380">${id}</span></div>`).join('')}</div>` });
    const cost = put(F, 'div.hand.s', { x: 1560, y: 684, html: '借债 · 积蓄 · 自己的储蓄' });
    const lz = lens(F, 'k6', { ch: "第二章", title: "海外深造先考验家庭<mark>拿得出</mark>多少钱，而不只是<mark>付得起</mark>", see: "首年须提前备好约 £2.3 万–3.8 万（按规则示意计算，E70 E72）；江苏已选择海外读研的毕业生，九成以上主要靠父母或亲友出资（E73）<br>案例：拿到 offer 后因学费搁置（C029），借债读完（C022–C026）", concept: "<b>经济资本</b>：存量（可马上动用的财富）≠ 流量（每年的收入）· Lecture 5；<b>EMI</b>：同样出国，价位也分档", read: "海外路径把家庭的流动资产变成门槛，而且从“准备”到“入学”反复起作用", open: "同一所精英校、同一届里，家庭流动资产与放弃申请、放弃 offer 的关系：缺同队列数据" });
    return (T) => {
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      [r1, r2].forEach((r, j) => {
        const p = T.P('k2', 0.1 + j * 0.25, 0.55 + j * 0.25, ease.inOut);
        if (!p) { fade(r, 0); return; }
        fade(r, 1 - exit);
        r.style.clipPath = r.style.clipPath; // keep zigzag
        r.style.transform = `translateY(${-40 * (1 - p)}px)`;
        r.style.maxHeight = (236 * p).toFixed(1) + 'px'; r.style.overflow = 'hidden';
      });
      io(rn, T.P('k2', 0.6, 1), exit, { blur: 0 });
      wipe(sNote, T.P('k3', 0.6, 1, ease.linear) * (1 - exit));
      io(letter, T.P('k4', 0, 0.4), exit, { dy: -30 });
      stamp(hold, T.P('k4', 0.45, 0.75) * (1 - exit), -10);
      io(yuan, T.P('k4', 0.5, 0.9), exit, { blur: 0 });
      io(yuanU, T.P('k4', 0.7, 1), exit, { blur: 0 });
      io(fund, T.P('k5', 0.05, 0.5), exit, { dy: -30 });
      wipe(cost, T.P('k5', 0.55, 0.95, ease.linear) * (1 - exit));
      lz(T, exit);
    };
  },
};
