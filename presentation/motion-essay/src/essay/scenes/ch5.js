// 第五章 · 钱什么时候到（成员 5）——资助时间线与现金缺口 → 什么有效
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, pop, draw, path, line, rect, circ, arrow,
  C, ease, clamp, lerp, smooth, slot, note, E, lens,
} from './kit.js';

const SRC_T = '<b>E109</b> 北京大学 2026–27 海外学习项目资助通知 · <b>E92</b> 复旦鸿文赴美交流资助 2026 · 规则文本只证明“何时发放”，不证明本土缩差效果';
const AX = 560; // timeline axis y (same as the map road)
const NODES = [
  { x: 260, t: '入选' }, { x: 600, t: '出发 · 缴费' }, { x: 1180, t: '回国' }, { x: 1560, t: '资助到账' },
];

export const timing = {
  id: 'timing', chapter: 'c5', speaker: 'M5', budget: 65, src: SRC_T,
  beats: [
    { id: 'i0', dur: 2.8, strap: 'M5', src: '证据地图 · 第四章钉上：<b>E20 · E61</b> 成绩与家庭并存 · <b>E115 E117 E118</b> 成绩被提前浇灌', note: '（交棒）我是成员 5，讲制度支持，并做总结。前面看到，钱、关系、成绩都在起作用。那学校的资助能不能补上？我们先看资助“什么时候到账”。' },
    { id: 'i1', dur: 2.6, note: '把这条路拉直成一条时间线，这是一次校级交流：入选、出发缴费、交流期、回国，最后资助到账。' },
    { id: 'i2', dur: 3.0, note: '北大资助 1 万或 2 万元，交流结束后一次发放；复旦赴美交流资助回国后评估发放，还要求 GPA 3.8、托福 110。红色这段就是学生先自己垫付的现金缺口。我们只有规则、没有放弃人数，所以“最缺现金的人先退出”是机制风险，不是实测。' },
    { id: 'i3', dur: 2.0, src: '<b>E102</b> UK DfE 2024, Turing Scheme evaluation of year 1 · 96% 为参与调查的高等教育机构口径', note: '这不是中国独有的问题：英国 Turing 计划的首年评估里，96% 参与调查的高校说用到了计划外的资金。' },
    { id: 'i4', dur: 3.0, src: '<b>E106</b> Dynarski et al. 2021（HAIL，美国密歇根高成就低收入高中生，校级随机分派）· 只借机制，不外推中国效应量', note: '如果倒过来，出发前就确定呢？美国密歇根的 HAIL 实验在申请前承诺学费保障，目标学校申请率从 26% 升到 68%，入学率从 12% 升到 27%。这是美国本科实验，我们只借机制：确定性和时间点本身就是公平问题。' },
  ],
  redline: '别说“复旦北大报销制导致大批贫困生放弃”——我们只有规则文本，没有放弃人数。别说“HAIL 证明中国提前承诺能让寒门出国翻倍”。',
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['i1', '一次校级交流：钱<mark>什么时候</mark>到？'],
      ['i2', '资助在<mark>出发之后</mark>才到'],
      ['i4', '确定性和时间点，本身就是<mark>公平问题</mark>'],
    ]);
    const sv = svgLayer(B);
    const axis = path(sv, `M150,${AX} L1780,${AX}`, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const span = put(B, 'div', { x: 600, y: AX - 10, w: 580, h: 20, style: 'background:rgba(42,117,133,.14);border-radius:10px' });
    const spanL = put(F, 'div.lbl.s', { x: 890, y: AX - 46, anchor: 'tc', html: '交流期' });
    const nodes = NODES.map((n, j) => {
      const dot = circ(sv, n.x, AX, j === 3 ? 13 : 10, { fill: j === 3 ? C.amber : C.ink });
      const lbl = put(F, 'div', { x: n.x, y: AX + 30, anchor: 'tc', html: `<div style="font:700 28px/1 var(--serif);text-align:center">${n.t}</div>` });
      return { dot, lbl };
    });
    const gap = put(B, 'div', { x: 600, y: AX + 80, w: 960, h: 70, style: 'background:repeating-linear-gradient(-45deg,#B4412E 0 14px,#C55A47 14px 28px);border-radius:6px;transform-origin:0 50%' });
    const gapL = put(F, 'div', { x: 620, y: AX + 115, anchor: 'cl', html: '<span style="font:700 24px/1 var(--sans);color:#fff">学生先自己垫付的现金缺口</span>' });
    const pku = put(F, 'div.card', { x: 150, y: 196, w: 620, h: 210, html: `<div style="padding:22px 26px"><div class="kick"><b>E109</b> · 北京大学 · 2026–27 海外学习项目资助</div><div style="font:700 30px/1.4 var(--serif);margin-top:12px">资助 1 万 / 2 万元，<br><span class="red">交流结束后</span>一次发放</div></div>` });
    const fdu = put(F, 'div.card', { x: 800, y: 196, w: 620, h: 210, html: `<div style="padding:22px 26px"><div class="kick"><b>E92</b> · 复旦 · 鸿文赴美交流资助 2026</div><div style="font:700 30px/1.4 var(--serif);margin-top:12px"><span class="red">回国后</span>统一评估发放</div><div class="lbl s" style="margin-top:8px">门槛：GPA ≥ 3.8 · TOEFL ≥ 110 / IELTS ≥ 7.0</div></div>` });
    const risk = put(F, 'div.hand', { x: 150, y: 760, html: '最缺现金的人，可能先退出' });
    const risk2 = put(F, 'div.small', { x: 154, y: 812, html: '机制风险，非实测：我们没有放弃人数' });
    const turing = put(F, 'div.card', { x: 1450, y: 196, w: 360, h: 210, html: `<div style="padding:22px 24px"><div class="kick"><b>E102</b> · 英国 Turing 评估</div><div class="num" style="font-size:72px;margin-top:10px;color:#B4412E">96%</div><div class="lbl s" style="margin-top:6px">高校调查参与者动用了计划外资金</div></div>` });
    const early = put(B, 'div', { x: 300, y: AX + 80, w: 300, h: 70, style: 'background:#2A7585;border-radius:6px;transform-origin:100% 50%' });
    const earlyL = put(F, 'div', { x: 450, y: AX + 115, anchor: 'cc', html: '<span style="font:700 24px/1 var(--sans);color:#fff">出发前就到账</span>' });
    const hail = put(F, 'div.card', { x: 1150, y: 730, w: 660, h: 190, html: `<div style="padding:20px 26px"><div class="kick"><b>E106</b> · HAIL · 美国本科随机实验</div><div style="font:700 26px/1.4 var(--serif);margin-top:10px">申请前就承诺学费保障</div><div style="display:flex;gap:30px;margin-top:10px;font:500 20px/1.2 var(--sans)"><span>申请率 <b class="num" style="font-size:34px">26% → 68%</b></span><span>入学率 <b class="num" style="font-size:34px">12% → 27%</b></span></div></div>` });
    // the student
    const stu = s('g', {}, [circ(sv, 0, 0, 12, { fill: C.teal }), circ(sv, 0, 0, 21, { fill: 'none', stroke: C.teal, 'stroke-width': 2.5 })]);
    sv.append(stu);
    const q = put(F, 'div', { x: 0, y: 0, anchor: 'bc', html: '<span style="font:700 36px/1 var(--num);color:#B4412E">?</span>' });

    return (T) => {
      view.alpha = T.started('i1') ? 1 : 0;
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
      let sx = lerp(260, 560, w1);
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
  ['无条件、提前告知的学费承诺', 'E106 · E112'],
  ['个性化净价信息 + 免申请费', 'E104'],
  ['按经济需要发放的助学金', 'E120'],
  ['从高中延续到大学的持续辅导', 'E111'],
];
const NO = [
  ['大规模个性化宣传', 'E105', '≈ 0'],
  ['填表提醒短信', 'E110', '≈ 0'],
  ['在线模块 + 短信辅导', 'E123', '≈ 0'],
  ['绑定本州公立校的择优补贴', 'E119', '毕业率 ↓'],
];
export const works = {
  id: 'works', chapter: 'c5', speaker: 'M5', budget: 60,
  src: '有效：<b>E106</b> Dynarski 2021 · <b>E112</b> Burland 2023 · <b>E104</b> Hoxby &amp; Turner 2013 · <b>E120</b> Denning 2019 · <b>E111</b> Barr &amp; Castleman 2025 ｜ 总体无效 / 反效果：<b>E105</b> Gurantz 2021 · <b>E110</b> Bird 2021 · <b>E123</b> Oreopoulos 2020 · <b>E119</b> Cohodes &amp; Goodman 2014',
  beats: [
    { id: 'j1', dur: 2.6, note: '那什么样的支持真的有效？我们对照了欧美的一批实验和准实验研究。有效的一侧有共同点：无条件、提前告知的学费承诺；个性化的净价信息加免申请费；按经济需要发的助学金；从高中延续到大学的持续辅导。' },
    { id: 'j2', dur: 2.6, note: '总体无效的是规模大但很“轻”的干预：大规模宣传、提醒短信、在线模块加短信。更值得警惕的是绑定本州公立校的择优补贴，反而让部分高分学生放弃毕业率更高的学校。' },
    { id: 'j3', pdf: true, dur: 2.2, src: '<b>C001</b> Macquarie University 校方报道（S047–S049）· 海外本科个案；实际岗位与工资 unknown', note: '这些都是欧美本科研究，只比机制。一个正面个案是 Xin Yang：福建县域农业家庭，拿到麦考瑞全额资助和持续支持，2026 年毕业——当然这是海外本科个案，他本来也有竞赛经历。' },
    { id: 'j4', dur: 1.8, src: "社会学读法 · 数据事实：E92 E102 E106 E109 · 概念：Lecture 5 p.5（存量 / 流量）· 解释为本组的理论联系（机制推断）", note: '制度可以截断这些箭头，也可能强化它们：钱出发前到还是回国后到，决定了谁能参与。先垫付后报销会先筛掉最缺现金的人，这是机制推断；国内资助能缩小多少差距，还没有评估数据。' },
  ],
  redline: '别说“密歇根 HAIL 证明中国高校提前承诺就能让寒门出国翻倍”。C001 是海外本科个案，含竞赛与捐赠者接触。',
  mount(ctx) {
    const { front, back } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['j1', '什么样的支持<mark>真的有效</mark>？'],
      ['j2', '有效的是确定、前置、持续，<mark>不是“提醒一下”</mark>'],
      ['j3', '资助打开入口，<mark>持续支持</mark>让人走完'],
    ]);
    const BOARD = h('div.layer');
    F.append(BOARD);
    const hY = put(BOARD, 'div', { x: 140, y: 214, html: '<span class="kick"><b>有效</b></span><span style="font:700 30px/1 var(--serif);margin-left:14px">确定 · 前置 · 持续</span>' });
    const hN = put(BOARD, 'div', { x: 1020, y: 214, html: '<span class="kick">总体无效 / 反效果</span><span style="font:700 30px/1 var(--serif);margin-left:14px;color:#6A7380">规模大，但“轻”</span>' });
    const row = (x, k, t, id, right, kind) => put(BOARD, 'div.card', { x, y: 270 + k * 142, w: 760, h: 122, html: `<div style="display:flex;align-items:center;height:100%;padding:0 26px;gap:18px">
      <span style="display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;flex:none;background:${kind === 'yes' ? '#17202B' : '#E9E2D4'};color:${kind === 'yes' ? '#F3EEE4' : '#6A7380'};font:700 20px/1 var(--num)">${kind === 'yes' ? '✓' : '–'}</span>
      <div style="flex:1"><div style="font:700 28px/1.25 var(--serif);color:${kind === 'yes' ? '#17202B' : '#394350'}">${t}</div><div class="mono" style="font-size:14px;color:#6A7380;margin-top:6px">${id}</div></div>
      ${right ? `<span class="stamp ${right.includes('↓') ? '' : 'grey'}" style="font-size:22px">${right}</span>` : ''}</div>` });
    const yes = YES.map(([t, id], k) => row(140, k, t, id, null, 'yes'));
    const no = NO.map(([t, id, r], k) => row(1020, k, t, id, r, 'no'));
    const mech = put(BOARD, 'div.chip.unk', { x: 960, y: 852, anchor: 'tc', html: '欧美本科研究：只比机制，不把效应量搬到中国的海外硕博', style: 'font-size:16px' });
    const file = put(F, 'div.file', { x: 470, y: 280, w: 980, h: 470 });
    file.innerHTML = `<div class="tape" style="left:420px;top:-16px;transform:rotate(2deg)"></div><div style="padding:34px 42px">
      <div class="fh">CASE FILE · C001 · XIN YANG（RITCHIE）· 麦考瑞大学校方报道</div>
      <div class="fl" style="margin-top:24px">
        <span>背景</span><div>福建县域农业家庭 · 高中机器人社团，2018 年比赛获第二名</div>
        <span>支持</span><div>全额资助（学费 + 生活费）· 过渡课程 · 语言辅导 · 同伴与教师支持</div>
        <span>结果</span><div>2026 年 4 月毕业，获求职支持（校方报道）</div>
        <span>边界</span><div>海外<b>本科</b>个案 · 有竞赛经历与捐赠者接触 · 实际岗位和工资 unknown</div>
      </div></div>`;
    const lz = lens(F, 'j4', { ch: "第五章", title: "资助的<mark>时间点</mark>本身，就是一个公平问题", see: "北大、复旦的交流资助在交流结束或回国后发放（E109 E92）；英国 Turing 首年 96% 受访高校动用计划外资金（E102）<br>HAIL：申请前就承诺学费，目标学校申请率 26% → 68%（美国本科，E106）", concept: "<b>制度与机会结构</b>：同一个项目，规则的先后决定谁能参与；<b>流动性约束</b>（Lecture 5 存量 / 流量）", read: "先垫付、后报销，可能先筛掉最缺现金的人：这是依据规则的机制推断，不是实测", open: "国内高校资助对家庭背景差距的实际缩小效果：没有评估数据" });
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
      BOARD.style.opacity = String(lerp(1, 0.18, dim));
      io(file, T.P('j3', 0.1, 0.6), exit, { dx: 0, dy: 60 });
      lz(T, exit);
    };
  },
};
