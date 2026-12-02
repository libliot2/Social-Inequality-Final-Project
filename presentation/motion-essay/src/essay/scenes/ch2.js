// 第二章 · 钱：一次备齐（成员 2）——门槛 → 分档与出资 → 沿路的真实案例
import {
  h, put, svgLayer, rise, fade, wipe, hls, io, stamp, draw, path, line, rect, arrow, count,
  C, I, rig, ease, clamp, lerp, smooth, slot, note, camDiveIn, E, SIM, lens, dim, L, EN,
} from './kit.js';

const SRC_M = L('<b>E71</b> 财政部等 2013（全日制学硕学费原则上限，2014 秋起）· <b>E70</b> UK Appendix Student（2026-11-30 起，伦敦 £1,570 / 月，最多 9 个月；CAS 所列未缴学费另计）· <b>E72</b> UK MAC 2024 · 首年合计为示意计算，不同币种未换汇',
  '<b>E71</b> Ministry of Finance et al. 2013 (fee cap for full-time academic master’s, from autumn 2014) · <b>E70</b> UK Appendix Student (from 2026-11-30: London £1,570 / month, up to 9 months; unpaid CAS fees on top) · <b>E72</b> UK MAC 2024 · first-year total is a simulation; currencies not converted');

export const money1 = {
  id: 'money1', chapter: 'c2', speaker: 'M2', budget: 60, src: SRC_M,
  beats: [
    { id: 'm0', dur: 3.0, strap: 'M2', src: L('证据地图 · 第一章钉上：<b>E51</b> offer 向优势家庭集中 · <b>E76–E79</b> 分化前置在申请与录取', 'Evidence map · pinned from Ch. 1: <b>E51</b> offers skew to advantaged families · <b>E76–E79</b> gaps front-loaded at apply and admit'), note: L('（交棒）大家好，我是 Zhiwei Ma，负责经济资本。这也正是李华第一张小纸条问的：账上现在得有多少钱？', 'Hi everyone, I’m Zhiwei Ma, covering economic capital. We just saw the biggest gaps show up at applying and admission. So where does money come in? Let’s step into the “prepare” gate.') },
    { id: 'm1', dur: 2.6, note: L('先看国内参照：读全日制学术硕士，学费原则上限是每年 8,000 元人民币。', 'Start at home: for a full-time academic master’s in China, there is an annual tuition cap of 8,000 yuan.') },
    { id: 'm2', dur: 3.2, note: L('（互动提问）问大家一下：去英国读硕士，办签证前银行账户里要先证明多少生活费？伦敦是每月 1,570 英镑、最多算 9 个月，光生活费就要 14,130 英镑。', 'Now look at a UK taught master’s. Before tuition, visa rules require proof of living costs up front: £1,570 a month in London for up to 9 months— about £14,000 in total') },
    { id: 'm3', dur: 2.6, note: L('加上英国授课硕士年均学费 8,480 到 24,040 英镑，首年约 2.3 万到 3.8 万英镑。注意这里聚焦自费授课硕——全奖博士走的是另一条路，但前期准备同样耗费资源。就算不做汇率换算，和每年 8,000 元上限的量级差也一目了然。', 'Add first-year tuition, and year one reaches roughly £23,000 to £38,000.') },
    { id: 'm4', dur: 2.2, note: L('关键不只是“贵”，而是这笔钱在办签证时就要在账上。它考验的是家庭的流动资金，而不是一年挣多少。', 'And the issue isn’t just cost—it has to be there all at once. Look at that red frame: this cash must be in the account at visa time. So it tests liquid funds you can access right away, not yearly income.') },
  ],
  redline: L('别把标价说成实付；别现场换算成人民币做精确比较（没有登记汇率来源）。', 'Do not present list prices as amounts paid; do not convert to yuan on the spot (no registered exchange-rate source).'),
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['m1', L('出国读研，要先证明<mark>“拿得出钱”</mark>', 'Studying abroad starts with proving you <mark>have the money</mark>')],
      ['m4', L('关键不只是贵，而是要<mark>一次拿得出来</mark>', 'Not just expensive: it must be there <mark>all at once</mark>')],
    ]);
    const sv = svgLayer(B);
    // left: domestic
    const kL = put(F, 'div.kick', { x: 150, y: 214, html: L('国内 · 全日制学术硕士', 'CHINA · FULL-TIME ACADEMIC MASTER’S') });
    const base = line(sv, 140, 800, 640, 800, { stroke: C.ink, 'stroke-width': 2 });
    const brickL = put(B, 'div', { x: 150, y: 764, w: 340, h: 34, style: 'background:#333D4A;border-radius:4px' });
    const nL = put(F, 'div.num', { x: 146, y: 620, html: '¥8,000', style: 'font-size:76px' });
    const sL = put(F, 'div.lbl.s', { x: 150, y: 708, html: L('每年 · 学费原则上限（2014 秋起）', 'per year · tuition cap (from autumn 2014)') });
    // divider + note
    const div = line(sv, 770, 224, 770, 820, { stroke: C.rule, 'stroke-width': 2, 'stroke-dasharray': '6 8' });
    const hc = put(F, 'div.hand.s', { x: 770, y: 860, anchor: 'tc', html: L('不同币种，不比高度', 'different currencies — don’t compare heights') });
    // right: UK stack
    const kR = put(F, 'div.kick', { x: 880, y: 214, html: L('英国 · 授课型硕士 · 学生签证', 'UK · TAUGHT MASTER’S · STUDENT VISA') });
    const base2 = line(sv, 870, 800, 1800, 800, { stroke: C.ink, 'stroke-width': 2 });
    const months = Array.from({ length: 9 }, (_, j) => put(B, 'div', { x: 880, y: 800 - (j + 1) * 40, w: 300, h: 36, html: `<span style="font:500 18px/36px var(--mono);color:#F3EEE4;padding-left:14px;letter-spacing:.06em">£1,570 · ${L(`第 ${j + 1} 月`, `month ${j + 1}`)}</span>`, style: 'background:#333D4A;border-radius:4px' }));
    const mCount = put(F, 'div', { x: 1230, y: 560, html: `<div class="num" style="font-size:60px">£14,130</div><div class="lbl s" style="margin-top:10px">${L('伦敦生活费证明：£1,570 / 月 × 最多 9 个月', 'London living costs to prove: £1,570 / month × up to 9 months')}</div>` });
    const tuition = put(B, 'div', { x: 880, y: 316, w: 300, h: 116, html: `<div style="font:500 18px/1.3 var(--mono);color:#9A5F0C;padding:14px 16px;letter-spacing:.04em">${L('+ 首年学费', '+ first-year tuition')}<br><span style="font:700 26px/1.4 var(--num);color:#17202B">£8,480 – £24,040</span></div>`, style: 'border:2.5px solid #C27A12;border-radius:6px;background:repeating-linear-gradient(-45deg,#F2DDB6 0 10px,#F7E9CC 10px 20px)' });
    const total = put(F, 'div', { x: 1230, y: 300, html: `<div class="kick">${L('首年须提前备齐 · 合计约', 'NEEDED UP FRONT FOR YEAR ONE · ABOUT')}</div><div class="num" style="font-size:72px;margin-top:12px">£${SIM.firstYearLow.toLocaleString('en-US')} – £${SIM.firstYearHigh.toLocaleString('en-US')}</div>` });
    const sim = put(F, 'div.stamp', { x: 1240, y: 452, html: L('示意计算<small>SIMULATED</small>', 'SIMULATED<small>FROM THE RULES</small>') });
    // m4: account frame + mini timeline
    const acct = put(B, 'div', { x: 858, y: 282, w: 344, h: 534, style: 'border:3px dashed #B4412E;border-radius:14px' });
    const acctL = put(F, 'div.chip.red', { x: 1030, y: 264, anchor: 'tc', html: L('签证申请时，账户里就要有', 'must be in the account at visa time'), style: 'font-size:19px' });
    const tl = put(F, 'div', { x: 1240, y: 690, w: 560, html: `<div style="display:flex;align-items:center;gap:10px;font:500 18px/1 var(--sans);color:#333D4A">
      <span>${L('申请', 'Apply')}</span><i style="flex:1;height:2px;background:#838A94"></i><span>${L('录取 · CAS', 'Offer · CAS')}</span><i style="flex:1;height:2px;background:#838A94"></i>
      <span style="color:#B4412E;font-weight:700;border-bottom:3px solid #B4412E;padding-bottom:4px">${L('签证申请', 'Visa')}</span><i style="flex:1;height:2px;background:#838A94"></i><span>${L('出发', 'Depart')}</span></div>
      <div class="hand s" style="margin-top:14px">${L('考验的是家庭的流动资金', 'a test of the family’s liquid funds')}</div>` });

    return (T) => {
      const cam = camDiveIn(T, 'm1', 'prep', 6);
      // after the dive: lean into the UK stack as it builds, then onto the account frame
      view.m = cam.m === I ? rig(T, [['m2', 0.05, 0.9, [1180, 560], 1.035], ['m4', 0, 0.7, [1100, 560], 1.03]]) : cam.m;
      view.alpha = T.started('m1') ? cam.a : 0;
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
      // m4 focus pull: the China reference steps back so the red account frame reads first
      dim([kL, nL, sL, brickL, hc], T.P('m4', 0.05, 0.5));
    };
  },
};

// ---- tiers & who pays -----------------------------------------------------------
const BAR_SCALE = 460 / E.E72.top100;
export const money2 = {
  id: 'money2', chapter: 'c2', speaker: 'M2', budget: 32,
  beats: [
    { id: 'n1', dur: 2.8, src: L('<b>E72</b> UK Migration Advisory Committee 2024, Figure 4.12（HESA 2021/22 国际授课型研究生年均学费，按院校排名）· 课程概念 EMI：Lucas 2001，Lecture 4', '<b>E72</b> UK Migration Advisory Committee 2024, Figure 4.12 (HESA 2021/22 average international taught-postgraduate fees by university rank) · course concept EMI: Lucas 2001, Lecture 4'), note: L('第二，“出国”也分档：同是英国授课硕士，前 100 名年均学费是 1000 名以外的 2.83 倍。家里拿得出多少，影响你去哪一档——这就是课上的 EMI。', 'Second, “abroad” has tiers. Look at those international fees side by side: top-100 UK universities average about £24,000, versus £8,480 below 1,000—2.83 times as much. What a family can pay shapes which tier you reach—pointing to EMI, Effectively Maintained Inequality.') },
    { id: 'n2', dur: 2.6, src: L('<b>E73</b> Yang, Ye &amp; He 2023, Table 2 · 江苏各届已选择海外读研的学士毕业生（加权；可多选；父母、亲属、朋友合并编码）', '<b>E73</b> Yang, Ye &amp; He 2023, Table 2 · Jiangsu bachelor’s graduates who chose graduate study abroad (weighted; multiple answers; parents, relatives and friends coded together)'), note: L('钱从哪来？江苏 2015 到 2018 届已出国读研的本科毕业生里，九成以上主要靠父母或亲友出资。', 'And who pays? Among Jiangsu study-abroad graduates from the classes of 2015 to 2018, over 90% relied mainly on parents or relatives, and that share kept rising.') },
  ],
  redline: L('这是“已经出国者”的出资构成，不能推出“没出国的人缺钱”。EMI 在中国精英校内部还缺同队列数据，只能说“提示”。', 'This is how those who went abroad paid; it does not show those who stayed lacked money. EMI inside Chinese elite universities still lacks same-cohort data — call it a hint.'),
  mount(ctx) {
    const { front, back } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['n1', L('“出国”本身也<mark>分档</mark>：去哪一档，看拿得出多少', '“Abroad” has <mark>tiers</mark>: which one depends on what you can pay')],
      ['n2', L('出国读研，本质上是一项<mark>家庭投资</mark>', 'Graduate study abroad is a <mark>family investment</mark>')],
    ]);
    const k1 = put(F, 'div.kick', { x: 170, y: 236, html: L('英国国际授课型硕士 · 年均学费（HESA 2021/22）', 'UK TAUGHT MASTER’S · INTERNATIONAL FEES (HESA 2021/22)') });
    const hTop = E.E72.top100 * BAR_SCALE, hLow = E.E72.rank1000 * BAR_SCALE;
    const barTop = put(B, 'div', { x: 0, y: 0, w: 10, h: 10, style: 'background:#C27A12;border-radius:6px 6px 0 0' });
    const barLow = put(B, 'div', { x: 0, y: 0, w: 10, h: 10, style: 'background:#E3B977;border-radius:6px 6px 0 0' });
    const lT = put(F, 'div', { x: 255, y: 820, anchor: 'tc', html: `<div class="lbl" style="text-align:center">${L('排名前 100', 'Top 100')}</div>` });
    const lB = put(F, 'div', { x: 485, y: 820, anchor: 'tc', html: `<div class="lbl" style="text-align:center">${L('1000 名以外', 'Below 1,000')}</div>` });
    const vT = put(F, 'div.num', { x: 255, y: 800 - hTop - 16, anchor: 'bc', html: '£24,040', style: 'font-size:40px' });
    const vB = put(F, 'div.num', { x: 485, y: 800 - hLow - 16, anchor: 'bc', html: '£8,480', style: 'font-size:40px' });
    const ratio = put(F, 'div.stamp.ink', { x: 610, y: 470, html: '× 2.83' });
    const sv = svgLayer(B);
    const base = line(sv, 150, 800, 640, 800, { stroke: C.ink, 'stroke-width': 2 });
    const emi = put(F, 'div.card', { x: 900, y: 300, w: 880, h: 300, html: `<div style="padding:30px 36px"><div class="kick"><b>${L('课程概念 · EMI', 'COURSE CONCEPT · EMI')}</b> · ${L('有效维持的不平等（Lucas）', 'EFFECTIVELY MAINTAINED INEQUALITY (LUCAS)')}</div>
      <div style="font:700 ${EN ? 38 : 44}px/1.35 var(--serif);margin-top:18px">${L('不平等不只在“能不能出国”，<br>还在“<span style="color:#9A5F0C;background:linear-gradient(transparent 62%,#F2DDB6 62%)">去哪一档</span>”', 'Inequality is not only <i>whether</i> you go abroad,<br>but <span style="color:#9A5F0C;background:linear-gradient(transparent 62%,#F2DDB6 62%)">which tier</span> you reach')}</div>
      <div class="hand s" style="margin-top:16px">${L('家里拿得出多少，会影响你去哪一档', 'what a family can pay shapes the tier')}</div></div>` });
    const emiChip = put(F, 'div.chip.amber', { x: 150, y: 880, html: L('EMI：不平等也体现在“去哪一档”', 'EMI: inequality also shows in the tier'), style: 'font-size:19px' });
    // n2: who pays
    const k2 = put(F, 'div.kick', { x: 960, y: 236, html: L('江苏 · 已选择海外读研的学士毕业生 · 父母 / 亲友资金为主要来源', 'JIANGSU · STUDY-ABROAD GRADUATES · PARENTS / RELATIVES AS MAIN SOURCE') });
    const years = E.E73.parents.map((v, j) => {
      const x = 1000 + j * 190, hh = v * 4.4;
      const bar = put(B, 'div', { x, y: 800 - hh, w: 120, h: hh, style: 'background:linear-gradient(#C27A12,#D89A3C);border-radius:6px 6px 0 0;transform-origin:50% 100%' });
      const val = put(F, 'div.num', { x: x + 60, y: 800 - hh - 14, anchor: 'bc', html: v.toFixed(1) + '%', style: 'font-size:34px' });
      const yr = put(F, 'div.lbl.s', { x: x + 60, y: 816, anchor: 'tc', html: L(`${E.E73.years[j]} 届`, `class of ${E.E73.years[j]}`) });
      return { bar, val, yr };
    });
    const base3 = line(sv, 980, 800, 1780, 800, { stroke: C.ink, 'stroke-width': 2 });
    const hn = put(F, 'div.hand.s', { x: 980, y: 870, html: L('这是已出国者的构成，不能反推没出国的人', 'this describes those who went — not those who stayed') });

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
  id: 'cases', chapter: 'c2', speaker: 'M2', budget: 68,
  beats: [
    { id: 'k1', dur: 2.6, src: L('案例为公开研究或手册中的个人叙述，说明机制，不代表比例；unknown 字段见 evidence/case-bank.md', 'Cases are personal accounts in published studies or handbooks: they show mechanisms, not proportions; unknown fields are listed in evidence/case-bank.md'), note: L('数字之外，我们把真实案例放回同一条路上，从准备一路看到入学。', 'Beyond the numbers, let’s put our real cases back on the same road:') },
    { id: 'k2', dur: 2.6, src: L('<b>C002 · C003</b> Lan 2019（S046）· 本科申请与航空项目的家庭投入，用作机制对照，不是精英校读研样本', '<b>C002 · C003</b> Lan 2019 (S046) · family spending on undergraduate applications and an aviation programme: a mechanism contrast, not elite-university postgraduates'), note: L('“准备”这一关，投入跨度已经很大：Lan 的研究里，一个家庭为语言课做了 5 万元预算，另一个家庭为美国航空项目花了 68 万元，显示出截然不同的家庭缓冲空间。', 'At “prepare”, spending already varies a lot. In Lan’s study, one family budgeted 50,000 yuan for a six-week language course, while another paid 680,000 yuan for a US aviation program.') },
    { id: 'k3', dur: 2.0, src: L('<b>C028</b> 华中科技大学 OEI&amp;SES 飞跃手册（2020 版）§1.4 pp.20–21 · 是否正式申请、家庭收入均 unknown', '<b>C028</b> HUST OEI &amp; SES Handbook (2020) §1.4 pp.20–21 · whether he formally applied and family income: unknown'), note: L('准备之后，开场的 S 同学权衡了家庭费用，转向本校推免。', 'Right after prepare, we see Student S again: grades were enough, yet he weighed family cost and turned to a home-school place.') },
    { id: 'k4', dur: 2.4, src: L('<b>C029</b> Thomas 2026（S094）p.1938（在线先行版 p.17 原话）· 本科院校、项目层次、学费金额与后续去向 unknown', '<b>C029</b> Thomas 2026 (S094) p.1938 (online first p.17 verbatim quote) · university, programme level, fee amount and later path unknown'), note: L('有人已经拿到了 offer。27 岁工程师 Yuan 向研究者原话讲述：“拿到录取后，父母了解到学费有多高，我只好把留学先放一边。”', 'Some even win an offer. In Thomas’s study, Yuan recalled: “After they admitted me, my parents learned how high the tuition fees were—so I had to put studying abroad aside.”') },
    { id: 'k5', pdf: true, dur: 2.6, src: L('<b>C022–C026</b> Liu 2026（S035）Appendix A · 985/211 本科、英国硕士毕业者的主要资金来源；金额与份额 unknown', '<b>C022–C026</b> Liu 2026 (S035) Appendix A · main funding sources of UK master’s graduates from 985/211 universities; amounts and shares unknown'), note: L('走到入学的人也带着代价：Liu 访谈的五位 985、211 英国硕士毕业者里，三位主要靠借债，一位靠父母积蓄，一位靠自己工作储蓄。', 'Even enrolling carries a cost. Of five 985 and 211 UK master’s graduates Liu interviewed, three relied mainly on debt, one on parents’ savings, and one on his own savings.') },
    { id: 'k6', dur: 1.8, src: L('社会学读法 · 数据事实：E70 E72 E73 · 案例 C022–C029 · 概念：Lecture 5 p.5（存量 / 流量）、Lecture 4（EMI）· 解释为本组的理论联系', 'Sociological reading · facts: E70 E72 E73 · cases C022–C029 · concepts: Lecture 5 p.5 (stock / flow), Lecture 4 (EMI) · the reading is our theoretical link'), note: L('用 Lecture 5 的存量与流量来读：出国读研考验的是一次能拿出的流动资产，而非年收入。下面交给 Qiuyu，看钱之外的机制。', 'Stepping back, study abroad first tests what a family can put down, not just what it can afford. Across our numbers and cases—the up-front visa cost, family funding, paused offers, and debt—two course concepts stand out: stock versus flow in economic capital, and EMI across price tiers. Because it tests stock—wealth you can use now—not just yearly income, family liquid assets become a threshold from “prepare” to “enroll”.') },
  ],
  redline: L('C002/C003 不是精英校研究生案例；C029 本科院校 unknown——要说明它们是“机制对照”。', 'C002 and C003 are not elite-university postgraduate cases; C029’s university is unknown — present them as mechanism contrasts.'),
  mount(ctx) {
    const { front } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [
      ['k1', L('把真实案例放回<mark>同一条路</mark>上', 'Real cases, back on <mark>the same road</mark>')],
      ['k2', L('钱在<mark>“准备”</mark>阶段就拉开了跨度', 'Money spreads people out at <mark>“prepare”</mark>')],
      ['k3', L('又是他：成绩够了，仍转向<mark>本校推免</mark>', 'S again: grades enough, still a <mark>home-school place</mark>')],
      ['k4', L('拿到 offer，也可能被<mark>学费</mark>叫停', 'An offer can still be stopped by <mark>fees</mark>')],
      ['k5', L('走到最后的人，也带着<mark>代价</mark>', 'Those who make it carry <mark>a cost</mark>')],
    ]);
    const rH = EN ? 250 : 236;
    const receipt = (x, id, lines, amount, foot) => put(F, 'div', {
      x, y: EN ? 184 : 196, w: EN ? 214 : 196, h: rH,
      style: 'background:#FFFDF8;box-shadow:0 18px 30px -20px rgba(40,30,10,.5);clip-path:polygon(0 0,100% 0,100% 94%,92% 100%,84% 94%,76% 100%,68% 94%,60% 100%,52% 94%,44% 100%,36% 94%,28% 100%,20% 94%,12% 100%,4% 94%,0 100%)',
      html: `<div style="padding:16px 16px 0;font:400 16px/1.5 var(--mono);color:#333D4A"><div style="letter-spacing:.12em;color:#56606C">RECEIPT · ${id}</div><div style="border-top:1px dashed #C9C2B5;margin:8px 0"></div>${lines}<div style="border-top:1px dashed #C9C2B5;margin:10px 0 8px"></div><div style="font:800 ${EN ? 25 : 30}px/1 var(--num);color:#17202B;white-space:nowrap">${amount}</div><div style="margin-top:8px;font-size:17px;color:#56606C">${foot}</div></div>`,
    });
    const r1 = receipt(EN ? 452 : 466, 'C002', L('6 周语言强化<br>学费 + 食宿', '6-week language course<br>fees + board'), L('≈ ¥5 万', '≈ ¥50,000'), L('2015 预算 · 美国本科申请', '2015 budget · US undergrad'));
    const r2 = receipt(EN ? 682 : 690, 'C003', L('美国航空项目<br>学费 · 住宿 · 执照转换', 'US aviation programme<br>fees · housing · licence'), L('≈ ¥68 万', '≈ ¥680,000'), L('经中介 + 顾问核查', 'via agent + adviser'));
    const rn = note(F, 130, 236, L('本科申请 / 航空项目的家庭投入<br>用作机制对照，不是精英校读研样本', 'Family spending on undergrad / aviation<br>applications: a mechanism contrast,<br>not elite-university postgraduates'), 300);
    const sNote = put(F, 'div.hand.s.ink', { x: EN ? 740 : 846, y: EN ? 868 : 852, html: L('C028 · 考虑家庭费用后转向推免', 'C028 · turned to a home place over family cost') });
    const letter = put(F, 'div.card', { x: 1100, y: 190, w: 280, h: 250, html: `<div style="padding:20px 22px"><div class="kick">OFFER OF ADMISSION</div><div style="margin-top:16px;display:grid;gap:10px">${'<i style="display:block;height:8px;border-radius:4px;background:#E3DDD2"></i>'.repeat(5)}</div><div class="mono" style="font-size:17px;color:#56606C;margin-top:34px">C029 · Yuan</div></div>` });
    const hold = put(F, 'div.stamp', { x: 1152, y: 256, html: L('搁置<small>ON HOLD</small>', 'ON HOLD<small>FEES</small>') });
    const yuan = put(F, 'div.small', { x: 1150, y: 678, w: EN ? 360 : 340, html: L('<b style="color:#17202B">Yuan</b>：“拿到录取后，父母了解到学费有多高……我只好把留学先放一边。”<br><span class="mono" style="font-size:15px">引自 Thomas 2026, p. 1938（译文）</span>', '<b style="color:#17202B">Yuan</b>: “After [the university] admitted me, they learned how high the tuition fees were… I had to put studying abroad aside.”<br><span class="mono" style="font-size:15px">quoted in Thomas 2026, p. 1938</span>') });
    const yuanU = put(F, 'div.chip.unk', { x: 1150, y: 822, html: L('本科院校 · 学费 · 后续 unknown', 'university · fees · later path: unknown'), style: 'font-size:18px' });
    const fund = put(F, 'div.card', { x: 1546, y: 156, w: 320, h: 262, html: `<div style="padding:18px 20px"><div class="kick">${L('985/211 本科 → 英国硕士', '985/211 → UK MASTER’S')}</div><div class="small" style="margin:4px 0 12px">${L('主要资金来源（Appendix A）', 'main funding source (Appendix A)')}</div>
      ${[['#B4412E', L('债务', 'Debt'), 'C022 · C023 · C026', 3], ['#C27A12', L('父母积蓄', 'Parents’ savings'), 'C025', 1], ['#17202B', L('个人储蓄', 'Own savings'), 'C024', 1]].map(([c, t, id, n]) => `<div style="display:flex;align-items:center;gap:10px;margin:10px 0"><span style="display:flex;gap:5px">${`<i style="width:16px;height:16px;border-radius:50%;background:${c}"></i>`.repeat(n)}</span><b style="font:700 ${EN ? 19 : 22}px/1 var(--sans)">${t}</b><span class="mono" style="font-size:17px;color:#56606C">${id}</span></div>`).join('')}</div>` });
    const cost = put(F, 'div.hand.s', { x: 1560, y: 684, html: L('借债 · 积蓄 · 自己的储蓄', 'debt · savings · own earnings') });
    const lz = lens(F, 'k6', {
      ch: L('第二章', 'CHAPTER 2'),
      title: L('海外深造先考验家庭<mark>拿得出</mark>多少钱，而不只是<mark>付得起</mark>', 'Study abroad first tests what a family <mark>can put down</mark>, not just what it <mark>can afford</mark>'),
      see: L('首年须提前备好约 £2.3 万–3.8 万（按规则示意计算，E70 E72）；江苏已选择海外读研的毕业生，九成以上主要靠父母或亲友出资（E73）<br>案例：拿到 offer 后因学费搁置（C029），借债读完（C022–C026）', 'About £23,000–£38,000 needed before year one (simulated from the rules, E70 E72); over 90% of Jiangsu graduates who chose study abroad were funded mainly by parents or relatives (E73)<br>Cases: an offer put on hold over fees (C029); degrees finished on debt (C022–C026)'),
      concept: L('<b>经济资本</b>：存量（可马上动用的财富）≠ 流量（每年的收入）· Lecture 5；<b>EMI</b>：同样出国，价位也分档', '<b>Economic capital</b>: stock (wealth you can use now) ≠ flow (yearly income) · Lecture 5; <b>EMI</b>: going abroad has price tiers too'),
      read: L('海外路径把家庭的流动资产变成门槛，而且从“准备”到“入学”反复起作用', 'The overseas route turns family liquid assets into a threshold — one that recurs from “prepare” to “enroll”'),
      open: L('同一所精英校、同一届里，家庭流动资产与放弃申请、放弃 offer 的关系：缺同队列数据', 'Within one elite cohort: how family liquid assets relate to dropping an application or an offer — no same-cohort data'),
    });
    return (T) => {
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      [r1, r2].forEach((r, j) => {
        const p = T.P('k2', 0.1 + j * 0.25, 0.55 + j * 0.25, ease.inOut);
        if (!p) { fade(r, 0); return; }
        fade(r, 1 - exit);
        r.style.transform = `translateY(${-40 * (1 - p)}px)`;
        r.style.maxHeight = (rH * p).toFixed(1) + 'px'; r.style.overflow = 'hidden';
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
