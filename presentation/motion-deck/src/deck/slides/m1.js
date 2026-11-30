// Member 1 · opening + phenomenon (slides 1–6)
import { h, s, show, prog, ease, clamp, lerp, rng, draw, cubic, cubicD, mix, fmt, C } from '../core.js';
import { E } from '../data.js';

const svgFull = () => s('svg', { viewBox: '0 0 1920 1080', width: 1920, height: 1080, class: 'abs', style: 'left:0;top:0;overflow:visible' });

/* ------------------------------------------------------------------ 1 · cover */
const cover = {
  id: 's01', section: 'intro', speaker: 'M1', budget: 10, bare: true,
  steps: [3.4, 2.8],
  notes: [
    '（封面亮起，停两秒）大家好，我们是第 __ 组。今天想问一个看起来已经有答案的问题：考进了精英大学，是不是就站上了同一条起跑线？',
    '（台阶裂开）我们的发现是：同一扇校门之后，大家并不站在同一级台阶上——尤其是在申请海外读研的时候。',
  ],
  redline: '别说“精英大学根本没用”——我们讨论的是校内残余差距，不否定精英大学的流动价值。',
  mount(body) {
    const svg = svgFull();
    body.append(svg);
    const kick = h('div.kicker', { text: 'UCUG3801 · SOCIAL INEQUALITY AND SOCIAL MOBILITY · FINAL PROJECT' });
    const t1 = h('h1', { style: 'font:700 92px/1.16 var(--serif);margin:0;color:var(--ink);letter-spacing:.01em', html: '进入精英大学之后，' });
    const t2 = h('h1', { style: 'font:700 92px/1.16 var(--serif);margin:0;color:var(--ink);letter-spacing:.01em', html: '留学机会仍然<span style="color:var(--amber-d);background:linear-gradient(transparent 64%,var(--amber-s) 64%)">不平等</span>吗？' });
    const sub = h('div', { style: 'font:500 34px/1.4 var(--sans);color:var(--ink2);margin-top:30px', text: '家庭背景与海外深造机会' });
    const en = h('div', { style: 'font:italic 400 25px/1.4 Georgia,"Times New Roman",serif;color:var(--ink3);margin-top:8px', text: 'Does getting into an elite university level the playing field?' });
    const block = h('div.abs', { style: 'left:110px;top:120px;width:1600px' }, [kick, h('div', { style: 'height:30px' }), t1, t2, sub, en]);
    const group = h('div.abs.small', { style: 'left:110px;top:1000px', html: '第 __ 组 · 报告人 M1–M5（姓名待签核） · 2026 秋' });
    const tag = h('div.abs', { style: 'right:110px;top:640px;text-align:right;font:700 34px/1.3 var(--serif);color:var(--ink)', html: '同一扇校门 ≠ <span style="color:var(--amber-d)">同一级台阶</span>' });
    const gateLbl = h('div.abs.lbl', { style: 'left:110px;top:900px', text: '起跑线：考入同一所精英大学' });
    body.append(block, group, tag, gateLbl);

    // starting line → staircase
    const X0 = 110, X1 = 1810, NS = 6, SW = (X1 - X0) / NS, FLAT = 870;
    const stairY = (k) => 930 - k * 42;
    const line = s('path', { fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linecap': 'round' });
    const lineDraw = s('path', { d: `M${X0} ${FLAT} H${X1}`, fill: 'none', stroke: C.ink, 'stroke-width': 3, pathLength: 1 });
    svg.append(lineDraw, line);

    const R = rng(7);
    const N = 36;
    const dots = [];
    for (let i = 0; i < N; i++) {
      const u = R();
      const kind = u < 0.38 ? 'a' : u < 0.64 ? 'g' : 't';
      const score = (kind === 'a' ? 2 : kind === 'g' ? 1 : 0) + R() * 1.4;
      const c = s('circle', { r: 13, fill: kind === 'a' ? C.amber : kind === 't' ? C.teal : C.grey });
      svg.append(c);
      dots.push({ i, kind, score, c, x0: 150 + i * ((1770 - 150) / (N - 1)) });
    }
    dots.slice().sort((a, b) => a.score - b.score).forEach((d, r) => {
      const k = Math.floor(r / (N / NS)), j = r % (N / NS);
      d.x1 = X0 + k * SW + 40 + j * ((SW - 80) / (N / NS - 1));
      d.y1 = stairY(k) - 15;
    });

    return (T) => {
      show(kick, T.p(0, 0, 0.3), { dx: -20, dy: 0 });
      show(t1, T.p(0, 0.05, 0.4), { dy: 30, blur: 8 });
      show(t2, T.p(0, 0.12, 0.48), { dy: 30, blur: 8 });
      show(sub, T.p(0, 0.25, 0.6), { dy: 16 });
      show(en, T.p(0, 0.3, 0.65), { dy: 16 });
      show(group, T.p(0, 0.6, 0.9), { dy: 8 });
      const ld = T.p(0, 0.35, 0.7, ease.inOut);
      const st = T.p(1, 0, 0.55, ease.inOut);
      lineDraw.style.display = st > 0 ? 'none' : '';
      draw(lineDraw, ld);
      // staircase morph
      let d = `M${X0} ${lerp(FLAT, stairY(0), st)}`;
      for (let k = 0; k < NS; k++) {
        const y = lerp(FLAT, stairY(k), st);
        if (k) d += ` V${y}`;
        d += ` H${X0 + (k + 1) * SW}`;
      }
      line.setAttribute('d', d);
      line.style.opacity = st > 0 ? 1 : 0;
      show(gateLbl, T.p(0, 0.65, 0.95) * (1 - T.p(1, 0, 0.3)), { dy: 6 });
      dots.forEach((o) => {
        const pin = T.p(0, 0.45 + o.i * 0.008, 0.62 + o.i * 0.008, ease.back);
        const pm = T.p(1, 0.05 + (o.i % 12) * 0.025, 0.65 + (o.i % 12) * 0.025, ease.inOut);
        const x = lerp(o.x0, o.x1, pm);
        const y = lerp(FLAT - 15, o.y1, pm) - Math.sin(Math.PI * pm) * 60 - (1 - pin) * 120;
        o.c.setAttribute('cx', x.toFixed(1));
        o.c.setAttribute('cy', y.toFixed(1));
        o.c.style.opacity = String(clamp(pin * 1.4));
      });
      show(tag, T.p(1, 0.6, 1), { dy: 18 });
    };
  },
};

/* ------------------------------------------------------------------ 2 · hook story */
const hook = {
  id: 's02', section: 'intro', speaker: 'M1', budget: 35,
  kicker: '开篇故事 · A REAL CASE',
  title: '前 10%、考过语言、交换过——<em>最后选择留在国内</em>',
  source: '<b>C028</b> · 华中科技大学 OEI&SES 飞跃手册（2020）§1.4 pp.20–21 · 本人自述，用于说明机制，不代表总体比例 · 若 M1 补采精英校个案 C033，可替换本页',
  steps: [1.2, 1.8, 2.4, 1.0],
  notes: [
    '先讲一个真实的人。手册里叫他“S 同学”，华中科技大学光电专业本科。',
    '按“标准答案”他已经准备好了：专业加权排名大约前 10%，考过语言，还去海外交流过一学期。',
    '但他最后放弃了海外深造。他自己列出的重要理由之一，是不想让家里承担一笔较大的费用；同时也比较了科研经历、带奖博士的可能和国内外硕士的性价比。最后，他拿到了本校光学工程硕士的推免。',
    '需要说明：他有没有正式递交海外申请、家庭收入多少，手册都没写，我们标为 unknown。这个故事不证明什么比例，但它引出我们的问题：成绩够了，家庭背景还会不会起作用？',
  ],
  redline: '别说“他因为穷才没出国”——家庭收入 unknown，只能说“他把家庭费用列为重要理由之一”。',
  mount(body) {
    const card = h('div.abs.card', { style: 'left:110px;top:290px;width:720px;height:600px;padding:46px 52px' });
    const name = h('div', { style: 'font:700 44px/1.2 var(--serif);color:var(--ink)', text: 'S 同学' });
    const who = h('div.small', { style: 'margin-top:10px;font-size:22px', text: '手册代称 · 华中科技大学 · 光电本科' });
    const items = ['专业加权排名约前 10%', '参加过语言考试', '一学期海外交流'].map((t) => {
      const tick = h('div', { style: 'width:46px;height:46px;border-radius:50%;border:2.5px solid var(--ink);display:grid;place-items:center;font:700 26px/1 var(--num);color:var(--paper);background:var(--ink);flex:none', text: '✓' });
      const row = h('div', { style: 'display:flex;align-items:center;gap:22px;margin-top:34px;font:500 30px/1.3 var(--sans);color:var(--ink)' }, [tick, h('span', { text: t })]);
      return { row, tick };
    });
    const ready = h('div', { style: 'margin-top:44px;font:600 22px/1.4 var(--sans);color:var(--ink3);letter-spacing:.08em', text: '按“标准答案”，已经准备好了' });
    card.append(name, who, ...items.map((x) => x.row), ready);
    body.append(card);

    const svg = svgFull();
    body.append(svg);
    const S0 = [960, 590];
    const up = [S0, [1180, 590], [1220, 420], [1560, 420]];
    const dn = [S0, [1180, 590], [1220, 770], [1560, 770]];
    const pUp = s('path', { d: cubicD(up), fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1 });
    const pDn = s('path', { d: cubicD(dn), fill: 'none', stroke: C.ink, 'stroke-width': 5, 'stroke-linecap': 'round', pathLength: 1 });
    const start = s('circle', { cx: S0[0], cy: S0[1], r: 16, fill: C.ink });
    const endUp = s('circle', { cx: 1560, cy: 420, r: 12, fill: C.card, stroke: C.ink, 'stroke-width': 4 });
    const endDn = s('circle', { cx: 1560, cy: 770, r: 12, fill: C.card, stroke: C.ink, 'stroke-width': 4 });
    // barrier
    const bar = s('g');
    bar.append(s('rect', { x: 1334, y: 360, width: 18, height: 120, rx: 7, fill: C.red }),
      s('rect', { x: 1310, y: 352, width: 66, height: 14, rx: 7, fill: C.red }));
    const trav = s('circle', { r: 14, fill: C.amber, stroke: C.card, 'stroke-width': 4 });
    svg.append(pUp, pDn, start, endUp, endDn, bar, trav);
    const lblStart = h('div.abs', { style: 'left:880px;top:635px;width:180px;text-align:center;font:600 22px/1.3 var(--sans);color:var(--ink2)', text: '准备完成' });
    const lblUp = h('div.abs', { style: 'left:1590px;top:395px;width:230px;font:700 26px/1.3 var(--sans);color:var(--ink)', text: '海外深造' });
    const lblDn = h('div.abs', { style: 'left:1590px;top:735px;width:230px;font:700 26px/1.3 var(--sans);color:var(--ink)', html: '国内推免<br><span style="font-weight:400;font-size:20px;color:var(--ink3)">本校光学工程硕士</span>' });
    const why = h('div.abs.chip.red', { style: 'left:1180px;top:270px;font-size:21px', text: '“避免家庭承担较大费用”' });
    const unk = h('div.abs', { style: 'left:900px;top:860px;display:flex;gap:14px' }, [
      h('span.chip.unk', { text: '是否递交海外申请 · unknown' }),
      h('span.chip.unk', { text: '家庭收入与资产 · unknown' }),
    ]);
    body.append(lblStart, lblUp, lblDn, why, unk);

    return (T) => {
      show(card, T.p(0, 0.2, 1), { dx: -30, dy: 0 });
      items.forEach((x, i) => {
        const p = T.p(1, i * 0.25, i * 0.25 + 0.45, ease.back);
        show(x.row, T.p(1, i * 0.25, i * 0.25 + 0.3), { dx: -16, dy: 0 });
        x.tick.style.transform = `scale(${0.4 + 0.6 * p})`;
      });
      show(ready, T.p(1, 0.75, 1), { dy: 8 });
      const r = T.p(0, 0.4, 1, ease.inOut);
      draw(pUp, r); draw(pDn, r);
      start.style.opacity = endUp.style.opacity = endDn.style.opacity = String(T.p(0, 0.3, 0.8));
      show(lblStart, T.p(0, 0.5, 1)); show(lblUp, T.p(0, 0.7, 1)); show(lblDn, T.p(0, 0.7, 1));
      // barrier drops, upper road fades, traveller goes down
      const b = T.p(2, 0, 0.35, ease.back);
      bar.style.opacity = String(T.p(2, 0, 0.1));
      bar.setAttribute('transform', `translate(0 ${-160 * (1 - b)})`);
      show(why, T.p(2, 0.15, 0.4), { dy: -10 });
      const fade = T.p(2, 0.3, 0.6);
      pUp.style.stroke = mix(C.ink, C.light, fade);
      pUp.style.strokeDasharray = fade > 0 ? '0.02 0.015' : '1';
      if (fade === 0) draw(pUp, r);
      const tr = T.p(2, 0.45, 1, ease.inOut);
      const [x, y] = cubic(dn, tr);
      trav.setAttribute('cx', x); trav.setAttribute('cy', y);
      trav.style.opacity = String(T.p(2, 0.4, 0.5));
      show(unk, T.p(3, 0, 1), { dy: 12 });
    };
  },
};

/* ------------------------------------------------------------------ 3 · division of labour */
const ROLES = [
  ['M1', '现象与背景', '机会差异出现在哪些阶段？', 'C028 · E51 · E76–E82'],
  ['M2', '经济资本', '支付能力如何改变可选路径？', 'C002/C003 · C029 · C022–C027'],
  ['M3', '社会与文化资本', '人脉和信息如何被动员？', 'C005 · C030–C032 · E83–E85'],
  ['M4', '学业与家庭', '成绩能否抵消家庭劣势？', 'C027 · E20 · E61 · E115'],
  ['M5', '制度支持与反思', '奖助与指导能否缩小差距？', 'C001 · E92 · E102–E123'],
];
const dol = {
  id: 's03', section: 'intro', speaker: 'M1', budget: 30,
  kicker: '分工 · DIVISION OF LABOR',
  title: '五个人，<em>一条研究流水线</em>',
  source: '分工依据 research-plan.md · 姓名与个人贡献在小组签核后填写（Division of labor 占 20%，按个人单独评分）',
  steps: [1.0, 2.2],
  notes: [
    '介绍一下分工。我们把问题拆成一条流水线：先看现象，再看三种资本，最后看制度能做什么。',
    '（卡片依次落下）M1 负责现象与背景；M2 经济资本；M3 社会与文化资本；M4 成绩和家庭的关系；M5 制度支持并做总结。每人都收集了真实案例。共同任务包括 123 条证据核查、图表统一、Q&A 分工和两次计时彩排。',
  ],
  redline: '每人一句话讲清楚“我做了什么”，不要只念模块名。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const ln = s('path', { d: 'M110 310 H1810', stroke: C.ink, 'stroke-width': 3, fill: 'none', pathLength: 1 });
    const arrow = s('path', { d: 'M1790 300 L1812 310 L1790 320', stroke: C.ink, 'stroke-width': 3, fill: 'none' });
    svg.append(ln, arrow);
    const cards = ROLES.map((r, i) => {
      const x = 110 + i * 344;
      const node = s('circle', { cx: x + 160, cy: 310, r: 10, fill: i === 0 ? C.amber : C.ink });
      svg.append(node);
      const c = h('div.abs.card', { style: `left:${x}px;top:350px;width:320px;height:420px;padding:30px 30px` }, [
        h('div', { style: 'display:flex;align-items:baseline;justify-content:space-between' }, [
          h('div.num', { style: 'font-size:54px;color:var(--ink)', text: r[0] }),
          h('div.lbl', { text: String(i + 1).padStart(2, '0') }),
        ]),
        h('div', { style: 'font:700 30px/1.3 var(--serif);margin-top:10px;color:var(--ink)', text: r[1] }),
        h('div', { style: 'margin-top:14px;padding:8px 12px;border:1px dashed var(--rule);border-radius:10px;font:500 18px/1.3 var(--sans);color:var(--ink3)', text: '姓名：待填写' }),
        h('div', { style: 'margin-top:20px;font:400 21px/1.5 var(--sans);color:var(--ink2)', text: r[2] }),
        h('div', { style: 'margin-top:18px;font:600 16px/1.5 var(--num);color:var(--ink3);letter-spacing:.02em', text: r[3] }),
      ]);
      body.append(c);
      return { c, node };
    });
    const group = h('div.abs.card', { style: 'left:110px;top:800px;width:1700px;padding:22px 34px;display:flex;align-items:center;gap:30px;background:var(--paper2)' }, [
      h('div.lbl', { text: '小组共同任务' }),
      h('div', { style: 'font:500 22px/1.4 var(--sans);color:var(--ink2)', text: '123 条证据逐条核查 · 五张图统一风格 · Q&A 7 题认领 · 两次计时彩排 · 动画演示制作' }),
    ]);
    body.append(group);
    return (T) => {
      draw(ln, T.p(0, 0.2, 1, ease.inOut));
      arrow.style.opacity = String(T.p(0, 0.8, 1));
      cards.forEach((o, i) => {
        o.node.style.opacity = String(T.p(0, 0.3 + i * 0.12, 0.5 + i * 0.12));
        show(o.c, T.p(1, i * 0.12, i * 0.12 + 0.4, ease.back), { dy: -40 });
      });
      show(group, T.p(1, 0.7, 1), { dy: 14 });
    };
  },
};

/* ------------------------------------------------------------------ 4 · question & framework */
const question = {
  id: 's04', section: 'intro', speaker: 'M1', budget: 50,
  kicker: '研究问题 · RESEARCH QUESTION',
  title: '进了精英大学之后，<em>家庭背景</em>还在起作用吗？',
  source: '<b>E80</b> 清华大学 2024 届本科生出国（境）深造 18.4%（校方发布）· <b>E82</b> 北京交通大学 2024 届就业质量报告 · 地位获得模型：Blau & Duncan (1967)，课程 Lecture 4',
  steps: [1.0, 2.4, 2.6, 1.4],
  notes: [
    '我们的核心问题是：即使已经进入中国的精英高校，家庭社会经济背景是否、以及如何继续影响海外深造的机会？',
    '为什么值得问？因为海外深造已经是精英高校的主要去向之一。清华 2024 届本科生里，18.4% 出国或出境深造；北京交通大学是 625 人，占 3,840 名本科毕业生的 16.28%。',
    '我们用课上的地位获得模型做骨架。Blau 和 Duncan 关心的是：家庭出身和个人教育，分别在多大程度上决定后来的地位。我们把它“放大”到出国这一段，拆成五个关口：意愿、准备、申请、offer、入学，去看家庭背景在哪一关重新起作用。',
    '贯穿全场的是三个课堂概念：地位获得模型是骨架；人力、社会、文化资本是引擎；教育不平等、特别是 EMI 是我们的标尺。',
  ],
  redline: '18.4% 是清华总体比例，不分家庭背景；不能说“18.4% 的富家学生”。',
  mount(body) {
    // left: 10x10 dot grid
    const svg = svgFull(); body.append(svg);
    const GX = 150, GY = 330, CS = 44;
    const dots = [];
    for (let i = 0; i < 100; i++) {
      const r = Math.floor(i / 10), c = i % 10;
      const d = s('circle', { cx: GX + c * CS + 22, cy: GY + r * CS + 22, r: 15, fill: C.light });
      svg.append(d);
      dots.push({ d, r, c });
    }
    // 18 dots (≈18.4%) marked: the last 18 in reading order
    const marked = dots.slice(82);
    const big = h('div.abs', { style: 'left:640px;top:330px;width:300px' }, [
      h('div.num', { style: 'font-size:96px;line-height:1;color:var(--ink)', text: '18.4%' }),
      h('div', { style: 'font:500 22px/1.45 var(--sans);color:var(--ink2);margin-top:14px', text: '清华 2024 届本科生' }),
      h('div', { style: 'font:500 22px/1.45 var(--sans);color:var(--ink2)', text: '出国（境）深造' }),
      h('div.small', { style: 'margin-top:22px;font-size:18px', html: '北京交通大学 2024 届<br><b class="num" style="color:var(--ink2)">625 / 3,840 = 16.28%</b>' }),
      h('div.small', { style: 'margin-top:16px;font-size:16px', text: '每点 ≈ 1%' }),
    ]);
    body.append(big);

    // right: Blau–Duncan → five-stage pipeline
    const bd = h('div.abs', { style: 'left:1010px;top:320px;width:800px;height:470px' });
    const box = (x, y, t, amber) => h('div.abs', { style: `left:${x}px;top:${y}px;width:210px;padding:16px 10px;text-align:center;border-radius:12px;border:2px solid ${amber ? 'var(--amber)' : 'var(--ink)'};background:var(--card);font:600 23px/1.3 var(--sans);color:var(--ink)`, text: t });
    const bdBoxes = [box(0, 40, '父亲教育', true), box(0, 250, '父亲职业', true), box(300, 145, '本人教育'), box(590, 145, '本人职业')];
    const bdSvg = s('svg', { width: 800, height: 470, class: 'abs', style: 'left:0;top:0;overflow:visible' });
    const arr = (d) => s('path', { d, fill: 'none', stroke: C.ink2, 'stroke-width': 2.5, pathLength: 1, 'marker-end': '' });
    const bdArrows = [arr('M210 70 L300 165'), arr('M210 280 L300 195'), arr('M510 175 L590 175'), arr('M210 60 C420 0 560 60 650 140')];
    bdSvg.append(...bdArrows);
    const bdLbl = h('div.abs.lbl', { style: 'left:0;top:0', text: '地位获得模型 · BLAU & DUNCAN 1967' });
    bd.append(bdSvg, ...bdBoxes, bdLbl);
    body.append(bd);

    const stages = ['意愿', '准备', '申请', 'offer', '入学'];
    const pipe = h('div.abs', { style: 'left:1010px;top:320px;width:800px;height:470px' });
    const pLbl = h('div.abs.lbl', { style: 'left:0;top:0', text: '放大到出国这一段 · 五个关口' });
    const pSvg = s('svg', { width: 800, height: 470, class: 'abs', style: 'left:0;top:0;overflow:visible' });
    const pLine = s('path', { d: 'M40 235 H760', stroke: C.ink, 'stroke-width': 3, fill: 'none', pathLength: 1 });
    pSvg.append(pLine);
    const sNodes = stages.map((t, i) => {
      const x = 40 + i * 180;
      const g = s('g');
      g.append(s('circle', { cx: x, cy: 235, r: 30, fill: C.card, stroke: C.ink, 'stroke-width': 3 }));
      const tx = s('text', { x, y: 243, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: C.ink }); tx.textContent = t;
      g.append(tx);
      g.append(s('path', { d: `M${x} 95 L${x} 195`, stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
      g.append(s('path', { d: `M${x} 375 L${x} 275`, stroke: C.ink3, 'stroke-width': 3, 'stroke-dasharray': '6 6' }));
      pSvg.append(g);
      return g;
    });
    const top = h('div.abs', { style: 'left:0;top:50px;width:800px;text-align:center;font:700 22px/1 var(--sans);color:var(--amber-d)', text: '先赋：家庭经济、社会与文化资本' });
    const bot = h('div.abs', { style: 'left:0;top:395px;width:800px;text-align:center;font:700 22px/1 var(--sans);color:var(--ink3)', text: '成就：成绩、语言、科研与经历' });
    pipe.append(pSvg, pLbl, top, bot);
    body.append(pipe);

    const concepts = [['骨架', '地位获得模型'], ['引擎', '人力 / 社会 / 文化资本'], ['标尺', '教育不平等 · EMI']].map(([a, b], i) => {
      const c = h('div.abs.card', { style: `left:${110 + i * 575}px;top:830px;width:550px;height:84px;display:flex;align-items:center;gap:20px;padding:0 28px` }, [
        h('div', { style: 'font:700 20px/1 var(--sans);color:var(--paper);background:var(--ink);border-radius:8px;padding:9px 12px;letter-spacing:.1em', text: a }),
        h('div', { style: 'font:700 27px/1.2 var(--serif);color:var(--ink)', text: b }),
      ]);
      body.append(c);
      return c;
    });

    return (T) => {
      dots.forEach((o, i) => {
        const p = T.p(1, (o.r * 10 + o.c) * 0.0035, (o.r * 10 + o.c) * 0.0035 + 0.25, ease.back);
        o.d.setAttribute('r', (15 * p).toFixed(2));
      });
      const m = T.p(1, 0.55, 0.85, ease.inOut);
      marked.forEach((o) => { o.d.setAttribute('fill', mix('#D6D0C6', C.ink, m)); });
      show(big, T.p(1, 0.55, 0.95), { dx: 20, dy: 0 });
      // phase A: BD diagram (first half of step 2), phase B: pipeline
      const a = T.p(2, 0, 0.35);
      const out = T.p(2, 0.45, 0.6, ease.inOut);
      bd.style.opacity = String(a * (1 - out));
      bd.style.transform = `scale(${1 - 0.06 * out})`;
      bdBoxes.forEach((b, i) => show(b, T.p(2, i * 0.05, 0.2 + i * 0.05), { dy: 12 }));
      bdArrows.forEach((ar, i) => draw(ar, T.p(2, 0.12 + i * 0.04, 0.34 + i * 0.04)));
      pipe.style.opacity = String(T.p(2, 0.55, 0.7));
      pipe.style.visibility = T.p(2, 0.55, 0.7) > 0 ? 'visible' : 'hidden';
      draw(pLine, T.p(2, 0.58, 0.82, ease.inOut));
      sNodes.forEach((g, i) => { g.style.opacity = String(T.p(2, 0.62 + i * 0.05, 0.75 + i * 0.05)); });
      show(top, T.p(2, 0.85, 1), { dy: -8 }); show(bot, T.p(2, 0.88, 1), { dy: 8 });
      show(pLbl, T.p(2, 0.6, 0.75));
      concepts.forEach((c, i) => show(c, T.p(3, i * 0.18, i * 0.18 + 0.5, ease.back), { dy: 22 }));
    };
  },
};

/* ------------------------------------------------------------------ 5 · waffle */
function largestRemainder(vals) {
  const fl = vals.map(Math.floor);
  let rest = 100 - fl.reduce((a, b) => a + b, 0);
  vals.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } });
  return fl;
}
const waffle = {
  id: 's05', section: 'phen', speaker: 'M1', budget: 35,
  kicker: '现象 ① · 同一所大学之内',
  title: '同一届北大毕业生，海外 offer 向<em>优势家庭</em>集中',
  source: '北大 2017 届本科毕业生调查，有效问卷 <b>1,417</b>（应答率 46.1%）；左右两组各自为分母，是<b>构成比</b>，不是各阶层获 offer 的概率；每格 ≈ 1%，按最大余数法取整 · Shen et al. 2022, Table 2 · <b>E51</b>',
  steps: [1.0, 1.6, 2.6, 1.2],
  notes: [
    '先看最直接的证据：北京大学 2017 届本科毕业生调查，有效问卷 1,417 份。',
    '左边是全体受访者的家庭职业构成：干部、管理和专业家庭占 69.7%，城市工薪和农业家庭占 18.6%。',
    '右边换成“至少拿到一个海外 offer 的人”：优势家庭升到 86.5%，工农家庭降到 7.3%。同一所学校、同一届，offer 明显向优势家庭集中。',
    '注意这是构成比，两边各有各的分母，不能说成“优势家庭 86.5% 拿到了 offer”。另外应答率是 46.1%，我们把它当作强线索，不当作全体北大学生的精确值。',
  ],
  redline: '别说“86.5% 的精英家庭学生拿了 offer”或“富家出国概率是农工的 N 倍”。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const A = [E.E51.advantaged[0], 100 - E.E51.advantaged[0] - E.E51.workerFarmer[0], E.E51.workerFarmer[0]];
    const B = [E.E51.advantaged[1], 100 - E.E51.advantaged[1] - E.E51.workerFarmer[1], E.E51.workerFarmer[1]];
    const ra = largestRemainder(A), rb = largestRemainder(B);
    const COL = [C.amber, C.grey, C.teal];
    const catOf = (r, i) => (i < r[0] ? 0 : i < r[0] + r[1] ? 1 : 2);
    const CS = 46, G = 6;
    const pos = (x0, y0, i) => [x0 + (i % 10) * CS, y0 + Math.floor(i / 10) * CS];
    const LX = 150, RX = 760, Y = 360;
    const left = [], right = [];
    for (let i = 0; i < 100; i++) {
      const [x, y] = pos(LX, Y, i);
      const r = s('rect', { x, y, width: CS - G, height: CS - G, rx: 6, fill: COL[catOf(ra, i)] });
      svg.append(r); left.push(r);
    }
    for (let i = 0; i < 100; i++) {
      const r = s('rect', { width: CS - G, height: CS - G, rx: 6 });
      svg.append(r); right.push({ r, from: pos(LX, Y, i), to: pos(RX, Y, i), c0: COL[catOf(ra, i)], c1: COL[catOf(rb, i)] });
    }
    const hL = h('div.abs', { style: `left:${LX}px;top:300px;font:700 24px/1 var(--sans);color:var(--ink)`, html: '全体受访者 <span class="small" style="font-size:18px">N = 1,417</span>' });
    const hR = h('div.abs', { style: `left:${RX}px;top:300px;font:700 24px/1 var(--sans);color:var(--ink)`, html: '获至少一个海外 offer 者' });
    body.append(hL, hR);
    const row = (color, label, a, b) => h('div', { style: 'margin-bottom:44px' }, [
      h('div', { style: `display:flex;align-items:center;gap:12px;font:600 22px/1.2 var(--sans);color:var(--ink2)` }, [
        h('span', { style: `width:22px;height:22px;border-radius:5px;background:${color}` }), h('span', { text: label })]),
      h('div.num', { style: `font-size:66px;line-height:1.1;margin-top:10px;color:${color === C.grey ? 'var(--ink3)' : color}`, html: `${a}<span style="font-size:40px;color:var(--ink3);margin:0 14px">→</span>${b}` }),
    ]);
    const nums = h('div.abs', { style: 'left:1360px;top:340px;width:460px' }, [
      row(C.amber, '干部、管理与专业家庭', '69.7%', '86.5%'),
      row(C.teal, '城市工薪与农业家庭', '18.6%', '7.3%'),
      h('div.small', { style: 'font-size:18px', html: '<span style="display:inline-block;width:16px;height:16px;border-radius:4px;background:#A9AEB4;vertical-align:-2px;margin-right:8px"></span>其他 / 未归类' }),
    ]);
    const warn = h('div.abs.chip', { style: 'left:1360px;top:800px;font-size:20px;border-color:var(--ink);color:var(--ink)', text: '构成比 ≠ 获 offer 概率' });
    body.append(nums, warn);
    return (T) => {
      left.forEach((r, i) => {
        const p = T.p(1, i * 0.005, i * 0.005 + 0.4, ease.back);
        r.style.opacity = String(clamp(p * 1.3));
        r.setAttribute('transform', `translate(${(1 - p) * -20} 0)`);
      });
      show(hL, T.p(0, 0.3, 1)); show(hR, T.p(2, 0, 0.3));
      right.forEach((o, i) => {
        const st = (i % 10) * 0.025 + Math.floor(i / 10) * 0.035;
        const p = T.p(2, st, st + 0.42, ease.inOut);
        const x = lerp(o.from[0], o.to[0], p), y = lerp(o.from[1], o.to[1], p) - Math.sin(Math.PI * p) * 70;
        o.r.setAttribute('x', x); o.r.setAttribute('y', y);
        o.r.setAttribute('fill', mix(o.c0, o.c1, clamp((p - 0.3) / 0.5)));
        o.r.style.opacity = p > 0 ? '1' : '0';
      });
      show(nums, T.p(2, 0.6, 1), { dx: 20, dy: 0 });
      show(warn, T.p(3, 0, 0.8, ease.back), { dy: 14 });
    };
  },
};

/* ------------------------------------------------------------------ 6 · funnel (canvas) */
const funnel = {
  id: 's06', section: 'phen', speaker: 'M1', budget: 40,
  kicker: '现象 ② · 差距在哪一关出现',
  title: '差距主要出现在<em>申请</em>和<em>录取</em>两关',
  source: 'BCSPS 北京 15 校 2006 级，2011 年第三波追踪 <b>1,926</b> 人；家庭 SES 与“申请”“申请者获录取”的加权关联见原文 Fig.4–5，获录取者入学未达显著 · Hu, Kao & Wu 2020 · <b>E76–E79</b> · 与第 12 页右图同属 BCSPS 体系，不算独立复制',
  steps: [1.0, 2.8, 2.4, 2.4, 1.2],
  notes: [
    '第二组证据来自北京 15 所高校的追踪调查 BCSPS，2006 级，追踪到 1,926 人。每个点就是一个学生。',
    '第一关：申请。1,926 人里有 277 人申请了海外研究生项目。在平衡了读研倾向之后，家庭社会经济地位越高，越可能申请——这一关的梯度是显著的。',
    '第二关：录取。277 个申请者里，251 人至少拿到一个录取，占 90.6%。即使在已经申请的人里面，家庭 SES 和获录取依然正相关。',
    '第三关：入学。251 人里 216 人入学，占 86.1%。这一关没有检测到显著的家庭差异。',
    '但“没测出来”不等于“没有影响”：样本只有 251 人，而且负担不起的人很可能在申请之前就已经退出了。所以我们说：差距被“前置”到了申请和录取。',
  ],
  redline: '别说“86.1% 的申请者入学了”（分母是获录取者）；别说“拿到 offer 后家庭就不重要了”。',
  mount(body, ctx) {
    const pr = Math.max(1, ctx.pixelRatio || 1);
    const cv = h('canvas', { width: 1920 * pr, height: 1080 * pr, style: 'position:absolute;left:0;top:0;width:1920px;height:1080px' });
    body.append(cv);
    const g = cv.getContext('2d');
    const D = E.E76;
    // regions
    const pool = { x: 130, y: 330, cols: 44, sp: 10.2 };
    const reg = [
      { x: 720, y: 400, cols: 14, sp: 14.5 },
      { x: 1060, y: 412, cols: 14, sp: 14.5 },
      { x: 1400, y: 424, cols: 14, sp: 14.5 },
    ];
    const gates = [650, 990, 1330];
    const R = rng(11);
    const N = D.tracked;
    const order = Array.from({ length: N }, (_, i) => i);
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const level = new Array(N).fill(0); // how far each dot gets
    const counts = [D.applied, D.admitted, D.enrolled];
    order.forEach((id, k) => { level[id] = k < D.enrolled ? 3 : k < D.admitted ? 2 : k < D.applied ? 1 : 0; });
    const posIn = (r, idx) => [r.x + (idx % r.cols) * r.sp, r.y + Math.floor(idx / r.cols) * r.sp];
    const slot = new Array(N);
    const jit = Array.from({ length: N }, () => [(R() - 0.5) * 3, (R() - 0.5) * 3]);
    for (let id = 0; id < N; id++) {
      const p0 = posIn(pool, id);
      slot[id] = [[p0[0] + jit[id][0], p0[1] + jit[id][1]]];
    }
    // ranks within each region, assigned in order
    [1, 2, 3].forEach((L) => {
      let n = 0;
      order.forEach((id) => { if (level[id] >= L) slot[id][L] = posIn(reg[L - 1], n++); });
    });
    const rank = new Array(N);
    [1, 2, 3].forEach((L) => { let n = 0; order.forEach((id) => { if (level[id] >= L) { if (!rank[id]) rank[id] = []; rank[id][L] = n++; } }); });

    const labels = [
      h('div.abs', { style: 'left:130px;top:800px;width:460px' }, [h('div.num', { style: 'font-size:56px;color:var(--ink)', text: fmt.int(D.tracked) }), h('div', { style: 'font:500 21px/1.3 var(--sans);color:var(--ink2)', text: '追踪样本' })]),
      h('div.abs', { style: 'left:720px;top:800px;width:240px' }, [h('div.num', { style: 'font-size:56px;color:var(--ink)', text: String(D.applied) }), h('div', { style: 'font:500 21px/1.3 var(--sans);color:var(--ink2)', text: '申请海外研究生' })]),
      h('div.abs', { style: 'left:1060px;top:800px;width:260px' }, [h('div.num', { style: 'font-size:56px;color:var(--ink)', text: String(D.admitted) }), h('div', { style: 'font:500 21px/1.3 var(--sans);color:var(--ink2)', html: '获录取<br><span class="small">占申请者 90.6%</span>' })]),
      h('div.abs', { style: 'left:1400px;top:800px;width:300px' }, [h('div.num', { style: 'font-size:56px;color:var(--ink)', text: String(D.enrolled) }), h('div', { style: 'font:500 21px/1.3 var(--sans);color:var(--ink2)', html: '入学<br><span class="small">占获录取者 86.1%</span>' })]),
    ];
    const gl = [
      h('div.abs.chip.amber', { style: 'left:560px;top:290px;font-size:19px;font-weight:700', text: '家庭 SES ↑ 显著' }),
      h('div.abs.chip.amber', { style: 'left:900px;top:290px;font-size:19px;font-weight:700', text: '家庭 SES ↑ 显著' }),
      h('div.abs.chip', { style: 'left:1250px;top:290px;font-size:19px;color:var(--ink3)', text: '未检出显著差异' }),
    ];
    const note = h('div.abs.card', { style: 'left:1630px;top:400px;width:200px;padding:16px 18px;font:500 18px/1.5 var(--sans);color:var(--ink2)', html: '<b style="color:var(--ink)">未检出 ≠ 没有影响</b><br>只有 251 人；负担不起的人可能在申请前已退出' });
    body.append(...labels, ...gl, note);

    function gate(x, glow, col) {
      g.save();
      g.strokeStyle = col; g.lineWidth = 4; g.lineCap = 'round';
      g.globalAlpha = 0.25 + 0.75 * glow;
      g.beginPath(); g.moveTo(x, 360); g.lineTo(x, 520); g.moveTo(x, 620); g.lineTo(x, 760); g.stroke();
      if (glow > 0) { g.globalAlpha = 0.18 * glow; g.fillStyle = col; g.fillRect(x - 18, 360, 36, 400); }
      g.restore();
    }

    return (T) => {
      g.setTransform(pr, 0, 0, pr, 0, 0);
      g.clearRect(0, 0, 1920, 1080);
      const appear = T.p(0, 0.2, 1);
      const moves = [T.p(1, 0, 0.85, ease.linear), T.p(2, 0, 0.85, ease.linear), T.p(3, 0, 0.85, ease.linear)];
      const glows = [T.p(1, 0.6, 0.9), T.p(2, 0.6, 0.9), T.p(3, 0.6, 0.9)];
      gate(gates[0], glows[0], C.amber); gate(gates[1], glows[1], C.amber); gate(gates[2], glows[2], '#8A9099');
      for (let id = 0; id < N; id++) {
        const L = level[id];
        let x = slot[id][0][0], y = slot[id][0][1];
        let stage = 0;
        for (let k = 1; k <= 3; k++) {
          if (L < k) break;
          const n = counts[k - 1];
          const o = rank[id][k] / n;
          const p = clamp((moves[k - 1] - o * 0.55) / 0.45);
          if (p <= 0) break;
          const e = ease.inOut(p);
          const a = slot[id][k - 1], b = slot[id][k];
          const gx = gates[k - 1], gy = 570;
          const P = [a, [gx - 40, gy], [gx + 40, gy], b];
          [x, y] = cubic(P, e);
          stage = k;
          if (p < 1) break;
        }
        // dots that stopped before the current wave fade out
        let alpha = appear;
        for (let k = 1; k <= 3; k++) if (L === k - 1 && moves[k - 1] > 0.5) alpha *= 0.28;
        if (L === 0 && moves[0] > 0.5) alpha = appear * 0.28;
        g.globalAlpha = alpha;
        g.fillStyle = stage >= 1 ? C.ink : '#3E4754';
        g.beginPath(); g.arc(x, y, stage >= 1 ? 4.6 : 3.4, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
      show(labels[0], T.p(0, 0.4, 1), { dy: 10 });
      labels.slice(1).forEach((l, i) => show(l, T.p(i + 1, 0.7, 1), { dy: 10 }));
      gl.forEach((l, i) => show(l, T.p(i + 1, 0.6, 0.95, ease.back), { dy: -10 }));
      show(note, T.p(4, 0, 0.8), { dy: 12 });
    };
  },
};

export default [cover, hook, dol, question, waffle, funnel];
