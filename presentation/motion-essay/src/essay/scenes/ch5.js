// 第五章 · 钱什么时候到（成员 5）——资助时间线与现金缺口 → 什么有效
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, pop, draw, path, line, rect, circ, arrow,
  C, rig, ease, clamp, lerp, smooth, slot, note, E, lens, L, EN,
} from './kit.js';

const SRC_T = L('<b>E109</b> 北京大学 2026–27 海外学习项目资助通知 · <b>E92</b> 复旦鸿文赴美交流资助 2026 · 规则文本只证明“何时发放”，不证明本土缩差效果', '<b>E109</b> Peking University 2026–27 overseas study funding notice · <b>E92</b> Fudan Hongwen US exchange grant 2026 · the rules show when aid is paid, not whether it narrows gaps');
const AX = 560; // timeline axis y (same as the map road)
const NODES = [
  { x: 260, t: L('入选', 'Selected') }, { x: 600, t: L('出发 · 缴费', 'Depart · pay') }, { x: 1180, t: L('回国', 'Return') }, { x: 1560, t: L('资助到账', 'Aid arrives') },
];

export const timing = {
  id: 'timing', chapter: 'c5', speaker: 'M5', budget: 65, src: SRC_T,
  beats: [
    { id: 'i0', dur: 2.8, strap: 'M5', src: L('证据地图 · 第四章钉上：<b>E20 · E61</b> 成绩与家庭并存 · <b>E115 E117 E118</b> 成绩被提前浇灌', 'Evidence map · pinned from Ch. 4: <b>E20 · E61</b> merit and family coexist · <b>E115 E117 E118</b> merit shaped upstream'), note: L('（交棒）大家好，我是 Xiaoyu Fang，负责制度支持和终章总结——李华最后一张小纸条问：资助怎么回国后才发？高校支持能不能补上这个缺口？', '(Hand-off) Hi everyone, I’m Xiaoyu Fang, covering university aid and our conclusions — Li Hua’s last note: aid arrives after you fly back. Can institutional support close this gap?') },
    { id: 'i1', dur: 2.6, note: L('（互动提问）先问大家一个问题：如果学校给你发了一笔交流资助，你觉得钱应该什么时候到账——买机票出发前，还是交流结束回国后？', 'Quick question for everyone: if your university awards you an exchange grant, when do you expect the money — before you buy your flight, or after you fly back?') },
    { id: 'i2', dur: 3.0, note: L('看真实规则：北大在交流结束后发放，复旦在回国后评估发放且要求 GPA 3.8、托福 110。红色这段就是学生要先垫付的现金缺口——明确的流动性风险。', 'Look at actual rules: PKU pays after the exchange ends; Fudan pays after return, and requires a 3.8 GPA plus TOEFL 110. That red bar is cash students must front — a clear liquidity risk.') },
    { id: 'i3', dur: 2.0, pdf: true, src: L('<b>E102</b> UK DfE 2024, Turing Scheme evaluation of year 1 · 96% 为高等教育阶段（HE）参与调查的学生口径', '<b>E102</b> UK DfE 2024, Turing Scheme evaluation of year 1 · 96% of surveyed higher-education student participants'), note: L('这并非中国独有：英国 Turing 计划首年评估里，96% 受访的高等教育学生依然动用了额外的计划外资金。', 'And it’s not just China: in the UK Turing Scheme’s first year, 96 percent of surveyed university students still had to rely on extra, unplanned funds.') },
    { id: 'i4', dur: 3.0, src: L('<b>E106</b> Dynarski et al. 2021（HAIL，美国密歇根高成就低收入高中生，校级随机分派）· 只借机制，不外推中国效应量', '<b>E106</b> Dynarski et al. 2021 (HAIL: high-achieving low-income Michigan high-school students, school-level random assignment) · mechanism only; effect sizes not transferred to China'), note: L('把顺序反过来呢？密歇根 HAIL 实验在申请前就承诺免学费，申请率从 26% 跳到 68%，入学率从 12% 到 27%。跨国情境不同，但机制清楚：确定性与时间点本身就是公平问题。', 'Now flip the timeline. Michigan’s HAIL experiment promised free tuition before students even applied — applications jumped from 26 to 68 percent, enrollment from 12 to 27. Different country, clear mechanism: timing and certainty matter.') },
  ],
  redline: L('别说“复旦北大报销制导致大批贫困生放弃”——我们只有规则文本，没有放弃人数。别说“HAIL 证明中国提前承诺能让寒门出国翻倍”。', 'Do not say PKU’s and Fudan’s reimbursement rules made many poor students give up — we have rules, not dropout counts. Do not say HAIL proves an early guarantee would double study abroad for poor Chinese students.'),
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['i1', L('一次校级交流：钱<mark>什么时候</mark>到？', 'One exchange: <mark>when</mark> does the money arrive?')],
      ['i2', L('资助在<mark>出发之后</mark>才到', 'The aid arrives <mark>after departure</mark>')],
      ['i4', L('确定性和时间点，本身就是<mark>公平问题</mark>', 'Certainty and timing are <mark>equity issues</mark>')],
    ]);
    const sv = svgLayer(B);
    const axis = path(sv, `M150,${AX} L1780,${AX}`, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const span = put(B, 'div', { x: 600, y: AX - 10, w: 580, h: 20, style: 'background:rgba(42,117,133,.14);border-radius:10px' });
    const spanL = put(F, 'div.lbl.s', { x: 890, y: AX - 46, anchor: 'tc', html: L('交流期', 'The exchange') });
    const nodes = NODES.map((n, j) => {
      const dot = circ(sv, n.x, AX, j === 3 ? 13 : 10, { fill: j === 3 ? C.amber : C.ink });
      const lbl = put(F, 'div', { x: n.x, y: AX + 30, anchor: 'tc', html: `<div style="font:700 ${EN ? 25 : 28}px/1 var(--serif);text-align:center">${n.t}</div>` });
      return { dot, lbl };
    });
    const gap = put(B, 'div', { x: 600, y: AX + 80, w: 960, h: 70, style: 'background:repeating-linear-gradient(-45deg,#B4412E 0 14px,#C55A47 14px 28px);border-radius:6px;transform-origin:0 50%' });
    const gapL = put(F, 'div', { x: 620, y: AX + 115, anchor: 'cl', html: `<span style="font:700 24px/1 var(--sans);color:#fff">${L('学生先自己垫付的现金缺口', 'Cash the student must front')}</span>` });
    const pku = put(F, 'div.card', { x: 150, y: 196, w: 585, h: 236, html: `<div style="padding:22px 26px"><div class="kick"><b>E109</b> · ${L('北京大学 · 2026–27 海外学习项目资助', 'PEKING UNIVERSITY · OVERSEAS STUDY GRANT 2026–27')}</div><div style="font:700 ${EN ? 27 : 30}px/1.4 var(--serif);margin-top:12px">${L('资助 1 万 / 2 万元，<br><span class="red">交流结束后</span>一次发放', '¥10,000 / ¥20,000, paid in one sum<br><span class="red">after the exchange ends</span>')}</div></div>` });
    const fdu = put(F, 'div.card', { x: 760, y: 196, w: 585, h: 236, html: `<div style="padding:22px 26px"><div class="kick"><b>E92</b> · ${L('复旦 · 鸿文赴美交流资助 2026', 'FUDAN · HONGWEN US EXCHANGE GRANT 2026')}</div><div style="font:700 ${EN ? 27 : 30}px/1.4 var(--serif);margin-top:12px">${L('<span class="red">回国后</span>统一评估发放', 'Assessed and paid <span class="red">after return</span>')}</div><div class="lbl s" style="margin-top:8px">${L('门槛', 'Eligibility')}: GPA ≥ 3.8 · TOEFL ≥ 110 / IELTS ≥ 7.0</div></div>` });
    const risk = put(F, 'div.hand', { x: 150, y: 760, html: L('最缺现金的人，可能先退出', 'the most cash-poor may drop out first') });
    const risk2 = put(F, 'div.small', { x: 154, y: 812, html: L('机制风险，非实测：我们没有放弃人数', 'a mechanism risk, not measured: we have no dropout counts') });
    const turing = put(F, 'div.card', { x: 1370, y: 196, w: 440, h: 270, html: `<div style="padding:20px 24px"><div class="kick"><b>E102</b> · ${L('英国 Turing 评估', 'UK TURING EVALUATION')}</div><div class="num" style="font-size:104px;margin-top:6px;color:#B4412E">96%</div><div class="lbl s" style="margin-top:6px;line-height:1.38">${L('受访高等教育学生<br>动用了计划外资金', 'of surveyed university students used unplanned funds')}</div></div>` });
    const early = put(B, 'div', { x: 300, y: AX + 80, w: 300, h: 70, style: 'background:#2A7585;border-radius:6px;transform-origin:100% 50%' });
    const earlyL = put(F, 'div', { x: 450, y: AX + 115, anchor: 'cc', html: `<span style="font:700 24px/1 var(--sans);color:#fff">${L('出发前就到账', 'Paid before departure')}</span>` });
    const hail = put(F, 'div.card', { x: 1150, y: 730, w: 660, h: 190, html: `<div style="padding:20px 26px"><div class="kick"><b>E106</b> · HAIL · ${L('美国本科随机实验', 'US UNDERGRADUATE RCT')}</div><div style="font:700 26px/1.4 var(--serif);margin-top:10px">${L('申请前就承诺学费保障', 'Free tuition promised before applying')}</div><div style="display:flex;gap:30px;margin-top:10px;font:500 20px/1.2 var(--sans)"><span>${L('申请率', 'Applied')} <b class="num" style="font-size:34px">26% → 68%</b></span><span>${L('入学率', 'Enrolled')} <b class="num" style="font-size:34px">12% → 27%</b></span></div></div>` });
    // the student
    const stu = s('g', {}, [circ(sv, 0, 0, 12, { fill: C.teal }), circ(sv, 0, 0, 21, { fill: 'none', stroke: C.teal, 'stroke-width': 2.5 })]);
    sv.append(stu);
    const q = put(F, 'div', { x: 0, y: 0, anchor: 'bc', html: '<span style="font:700 36px/1 var(--num);color:#B4412E">?</span>' });

    return (T) => {
      view.alpha = T.started('i1') ? 1 : 0;
      // i3 leans in on the Turing figure, i4 steps back out for the flipped timeline
      view.m = rig(T, [['i3', 0, 0.8, [1590, 330], 1.06], ['i4', 0, 0.5, [960, 540], 1]]);
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      const ap = T.P('i1', 0.02, 0.4, ease.inOut);
      draw(axis, ap); axis.style.visibility = T.started('i1') ? 'visible' : 'hidden'; axis.style.opacity = String(1 - exit);
      fade(span, T.P('i1', 0.6, 0.9) * (1 - exit)); io(spanL, T.P('i1', 0.65, 0.95), exit, { blur: 0 });
      // the arrival node moves before departure in i4
      const flip = T.P('i4', 0.05, 0.55, ease.inOut);
      nodes.forEach((n, j) => {
        const p = T.P('i1', 0.45 + j * 0.1, 0.7 + j * 0.08, ease.back);
        let x = NODES[j].x;
        if (j === 3) x = lerp(NODES[3].x, 430, flip);
        n.dot.setAttribute('cx', x);
        n.dot.setAttribute('cy', AX - Math.sin(Math.PI * flip) * 120 * (j === 3 ? 1 : 0));
        n.dot.style.opacity = String(p * (1 - exit)); n.dot.style.visibility = p > 0 ? 'visible' : 'hidden';
        n.lbl.style.left = x + 'px';
        n.lbl.style.top = (AX + 30 - (j === 3 ? Math.sin(Math.PI * flip) * 120 : 0)) + 'px';
        io(n.lbl, T.P('i1', 0.5 + j * 0.1, 0.8 + j * 0.05), exit, { blur: 0 });
      });
      // the cash gap grows, then collapses
      const g = T.P('i2', 0.15, 0.6, ease.inOut) * (1 - T.P('i4', 0.1, 0.55, ease.inOut));
      fade(gap, g > 0.001 ? 1 - exit : 0); gap.style.transform = `scaleX(${g})`;
      fade(gapL, T.P('i2', 0.5, 0.7) * (1 - T.P('i4', 0, 0.2)) * (1 - exit));
      io(pku, T.P('i2', 0.05, 0.4), exit, { dy: -20 }); io(fdu, T.P('i2', 0.2, 0.55), exit, { dy: -20 });
      wipe(risk, T.P('i2', 0.65, 0.9, ease.linear) * (1 - T.P('i4', 0, 0.25)) * (1 - exit));
      io(risk2, T.P('i2', 0.8, 1), Math.max(exit, T.P('i4', 0, 0.25)), { blur: 0 });
      pop(turing, T.P('i3', 0.1, 0.6) * (1 - exit));
      const e = T.P('i4', 0.45, 0.85, ease.inOut);
      fade(early, e > 0.001 ? 1 - exit : 0); early.style.transform = `scaleX(${e})`;
      fade(earlyL, T.P('i4', 0.7, 0.9) * (1 - exit));
      io(hail, T.P('i4', 0.55, 0.95), exit, { dy: 30 });
      // student: walks to the gap and stops; after the flip, crosses
      const w1 = T.P('i2', 0.55, 0.9, ease.inOut);
      const w2 = T.P('i4', 0.6, 1, ease.inOut);
      let sx = lerp(260, 542, w1);
      sx = lerp(sx, 900, w2);
      const shake = T.started('i2') && !T.started('i4') ? Math.sin(T.amb * 9) * 2 * T.P('i2', 0.9, 1) : 0;
      stu.setAttribute('transform', `translate(${sx + shake},${AX})`);
      stu.style.opacity = String(T.P('i1', 0.8, 1) * (1 - exit)); stu.style.visibility = T.started('i1') ? 'visible' : 'hidden';
      q.style.left = sx + 'px'; q.style.top = (AX - 30) + 'px';
      fade(q, T.P('i2', 0.85, 1) * (1 - T.P('i4', 0, 0.2)) * (1 - exit));
    };
  },
};

// ---- what works -----------------------------------------------------------------
const YES = [
  [L('无条件、提前告知的学费承诺', 'Unconditional tuition promise, told early'), 'E106 · E112'],
  [L('个性化净价信息 + 免申请费', 'Personal net-price info + fee waivers'), 'E104'],
  [L('按经济需要发放的助学金', 'Need-based grants'), 'E120'],
  [L('从高中延续到大学的持续辅导', 'Coaching from high school into college'), 'E111'],
];
const NO = [
  [L('大规模个性化宣传', 'Mass personalized outreach'), 'E105', '≈ 0'],
  [L('填表提醒短信', 'Form-filing text reminders'), 'E110', '≈ 0'],
  [L('在线模块 + 短信辅导', 'Online modules + text coaching'), 'E123', '≈ 0'],
  [L('绑定本州公立校的择优补贴', 'Merit aid tied to in-state publics'), 'E119', L('毕业率 ↓', 'grad. rate ↓')],
];
export const works = {
  id: 'works', chapter: 'c5', speaker: 'M5', budget: 58,
  src: L('有效：<b>E106</b> Dynarski 2021 · <b>E112</b> Burland 2023 · <b>E104</b> Hoxby &amp; Turner 2013 · <b>E120</b> Denning 2019 · <b>E111</b> Barr &amp; Castleman 2025 ｜ 总体无效 / 反效果：<b>E105</b> Gurantz 2021 · <b>E110</b> Bird 2021 · <b>E123</b> Oreopoulos 2020 · <b>E119</b> Cohodes &amp; Goodman 2014', 'Effective: <b>E106</b> Dynarski 2021 · <b>E112</b> Burland 2023 · <b>E104</b> Hoxby &amp; Turner 2013 · <b>E120</b> Denning 2019 · <b>E111</b> Barr &amp; Castleman 2025 ｜ no overall effect / backfired: <b>E105</b> Gurantz 2021 · <b>E110</b> Bird 2021 · <b>E123</b> Oreopoulos 2020 · <b>E119</b> Cohodes &amp; Goodman 2014'),
  beats: [
    { id: 'j1', dur: 2.6, note: L('欧美实验里真正有效的支持有三个共性：提前承诺学费、清晰净价加免申请费、按需助学金，以及延续进大学的持续辅导。', 'Across Western experiments, what actually works shares three traits: early tuition guarantees, clear net-price info with fee waivers, need-based grants, and ongoing coaching into college.') },
    { id: 'j2', dur: 2.6, pdf: true, note: L('总体无效的是规模大但太“轻”的干预：群发宣传、短信提醒、轻量线上模块。更需警惕的是绑定本地公立校的择优补贴，反而拉低了部分高分学生的毕业率。', 'What fails to move the needle is big but light: mass emails, text nudges, and short online modules. Worse, merit aid tied to local publics actually lowered graduation rates for some high scorers.') },
    { id: 'j3', pdf: true, dur: 2.2, src: L('<b>C001</b> Macquarie University 校方报道（S047–S049）· 海外本科个案；实际岗位与工资 unknown', '<b>C001</b> Macquarie University reports (S047–S049) · an overseas undergraduate case; actual job and pay unknown'), note: L('只比机制，不搬效应量。正面个案是福建农家的 Xin Yang，凭麦考瑞全额资助加持续过渡与语言支持，2026 年顺利毕业。', 'Compare mechanisms, not effect sizes. One bright example is Xin Yang from rural Fujian, who won full funding plus ongoing bridging and language support at Macquarie and graduated in 2026.') },
    { id: 'j4', dur: 1.8, src: L('社会学读法 · 数据事实：E92 E102 E106 E109 · 概念：Lecture 5 p.5（存量 / 流量）· 解释为本组的理论联系（机制推断）', 'Sociological reading · facts: E92 E102 E106 E109 · concept: Lecture 5 p.5 (stock / flow) · the reading is our theoretical link (a mechanism inference)'), note: L('对预算有限的中国高校，低成本的务实改进就是“减摩”：把回国后报销改为出发前预支，并提早告知困难生额度。先垫付可能先筛掉缺现金的学生，不过本土缩差幅度还缺实测评估。', 'So for Chinese universities on tight budgets, the low-cost fix is practical: advance grants before departure instead of paying after return, and tell low-income students their aid early. Pay-first rules risk screening out cash-poor students — though how much Chinese aid closes gaps still lacks evaluation data.') },
  ],
  redline: L('别说“密歇根 HAIL 证明中国高校提前承诺就能让寒门出国翻倍”。C001 是海外本科个案，含竞赛与捐赠者接触。', 'Do not say Michigan’s HAIL proves early guarantees would double study abroad for poor Chinese students. C001 is an overseas undergraduate case with competition experience and donor contact.'),
  mount(ctx) {
    const { front, back } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['j1', L('什么样的支持<mark>真的有效</mark>？', 'What support <mark>actually works</mark>?')],
      ['j2', L('有效的是确定、前置、持续，<mark>不是“提醒一下”</mark>', 'Certain, early, sustained — <mark>not a quick reminder</mark>')],
      ['j3', L('资助打开入口，<mark>持续支持</mark>让人走完', 'Aid opens the door; <mark>sustained support</mark> carries you through')],
    ]);
    const BOARD = h('div.layer');
    F.append(BOARD);
    const hY = put(BOARD, 'div', { x: 140, y: 214, html: `<span class="kick"><b>${L('有效', 'WORKS')}</b></span><span style="font:700 30px/1 var(--serif);margin-left:14px">${L('确定 · 前置 · 持续', 'certain · early · sustained')}</span>` });
    const hN = put(BOARD, 'div', { x: 1020, y: 214, html: `<span class="kick">${L('总体无效 / 反效果', 'NO OVERALL EFFECT / BACKFIRED')}</span><span style="font:700 30px/1 var(--serif);margin-left:14px;color:#56606C">${L('规模大，但“轻”', 'big but light')}</span>` });
    const row = (x, k, t, id, right, kind) => put(BOARD, 'div.card', { x, y: 270 + k * 142, w: 760, h: 122, html: `<div style="display:flex;align-items:center;height:100%;padding:0 26px;gap:18px">
      <span style="display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;flex:none;background:${kind === 'yes' ? '#17202B' : '#E9E2D4'};color:${kind === 'yes' ? '#F3EEE4' : '#56606C'};font:700 20px/1 var(--num)">${kind === 'yes' ? '✓' : '–'}</span>
      <div style="flex:1"><div style="font:700 ${EN ? 25 : 28}px/1.25 var(--serif);color:${kind === 'yes' ? '#17202B' : '#333D4A'}">${t}</div><div class="mono" style="font-size:18px;color:#56606C;margin-top:6px">${id}</div></div>
      ${right ? `<span class="stamp ${right.includes('↓') ? '' : 'grey'}" style="font-size:22px">${right}</span>` : ''}</div>` });
    const yes = YES.map(([t, id], k) => row(140, k, t, id, null, 'yes'));
    const no = NO.map(([t, id, r], k) => row(1020, k, t, id, r, 'no'));
    const mech = put(BOARD, 'div.chip.unk', { x: 960, y: 852, anchor: 'tc', html: L('欧美本科研究：只比机制，不把效应量搬到中国的海外硕博', 'Western undergraduate studies: compare mechanisms; do not transfer effect sizes to Chinese postgraduates'), style: 'font-size:18px' });
    const file = put(F, 'div.file', { x: 470, y: 280, w: 980, h: 470 });
    file.innerHTML = `<div class="tape" style="left:420px;top:-16px;transform:rotate(2deg)"></div><div style="padding:34px 42px">
      <div class="fh">${L('CASE FILE · C001 · XIN YANG（RITCHIE）· 麦考瑞大学校方报道', 'CASE FILE · C001 · XIN YANG (RITCHIE) · MACQUARIE UNIVERSITY REPORTS')}</div>
      <div class="fl" style="margin-top:24px">
        <span>${L('背景', 'BACKGROUND')}</span><div>${L('福建县域农业家庭 · 高中机器人社团，2018 年比赛获第二名', 'Farming family, rural Fujian county · high-school robotics club, 2nd place in a 2018 contest')}</div>
        <span>${L('支持', 'SUPPORT')}</span><div>${L('全额资助（学费 + 生活费）· 过渡课程 · 语言辅导 · 同伴与教师支持', 'Full scholarship (fees + living) · bridging course · language tutoring · peer and staff support')}</div>
        <span>${L('结果', 'OUTCOME')}</span><div>${L('2026 年 4 月毕业，获求职支持（校方报道）', 'Graduated April 2026, with job-search support (university report)')}</div>
        <span>${L('边界', 'LIMITS')}</span><div>${L('海外<b>本科</b>个案 · 有竞赛经历与捐赠者接触 · 实际岗位和工资 unknown', 'An overseas <b>undergraduate</b> case · competition record and donor contact · actual job and pay unknown')}</div>
      </div></div>`;
    const lz = lens(F, 'j4', {
      ch: L('第五章', 'CHAPTER 5'),
      title: L('资助的<mark>时间点</mark>本身，就是一个公平问题', 'The <mark>timing</mark> of aid is itself an equity issue'),
      see: L('北大、复旦的交流资助在交流结束或回国后发放（E109 E92）；英国 Turing 首年 96% 受访高等教育学生动用计划外资金（E102）<br>HAIL：申请前就承诺学费，目标学校申请率 26% → 68%（美国本科，E106）', 'PKU and Fudan pay exchange grants after the exchange or after return (E109 E92); in Turing’s first year 96% of surveyed university students used unplanned funds (E102)<br>HAIL: tuition promised before applying; applications to the target school 26% → 68% (US undergraduates, E106)'),
      concept: L('<b>制度与机会结构</b>：同一个项目，规则的先后决定谁能参与；<b>流动性约束</b>（Lecture 5 存量 / 流量）', '<b>Institutions and opportunity structure</b>: in the same programme, the order of the rules decides who can join; <b>liquidity constraints</b> (Lecture 5, stock / flow)'),
      read: L('先垫付、后报销可能先筛掉缺现金者（规则推断）→ 低成本改进：出发前预支、提前告知额度', 'Pay first, reimburse later risks screening out cash-poor students first (rule-based inference) → low-cost fix: advance grants before departure and notify early'),
      readBy: L('我们的理论联系（机制推断）', 'OUR LINK (MECHANISM INFERENCE)'),
      open: L('国内高校资助对家庭背景差距的实际缩小效果：没有评估数据', 'How much Chinese university aid actually narrows family-background gaps: no evaluation data'),
    });
    return (T) => {
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(hY, T.P('j1', 0.05, 0.4), exit, { blur: 0 });
      const flipIn = (c, p, dx) => { fade(c, p * (1 - exit)); c.style.transform = `translate(${dx * (1 - p)}px,0) perspective(900px) rotateX(${(1 - p) * 70}deg)`; };
      yes.forEach((c, k) => flipIn(c, T.P('j1', 0.15 + k * 0.15, 0.45 + k * 0.15, ease.out), -30));
      io(hN, T.P('j2', 0.05, 0.4), exit, { blur: 0 });
      no.forEach((c, k) => { flipIn(c, T.P('j2', 0.15 + k * 0.15, 0.45 + k * 0.15, ease.out), 30); const sm = c.querySelector('.stamp'); if (sm) { const q = T.P('j2', 0.5 + k * 0.12, 0.7 + k * 0.1); sm.style.opacity = String(q); sm.style.transform = `rotate(-8deg) scale(${lerp(1.8, 1, ease.spring(q))})`; } });
      io(mech, T.P('j2', 0.8, 1), exit, { blur: 0 });
      const dim = T.P('j3', 0, 0.4);
      // the board steps back (faint, soft) behind the case file
      BOARD.style.opacity = String(lerp(1, 0.18, dim));
      BOARD.style.filter = dim > 0.001 ? `blur(${(2 * dim).toFixed(2)}px) saturate(${(1 - 0.5 * dim).toFixed(3)})` : '';
      io(file, T.P('j3', 0.1, 0.6), exit, { dx: 0, dy: 60 });
      lz(T, exit);
    };
  },
};
