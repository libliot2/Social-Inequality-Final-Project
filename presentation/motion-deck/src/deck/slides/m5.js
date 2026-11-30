// Member 5 · institutions, extensions, conclusion, references (slides 14–18)
import { h, s, show, ease, clamp, lerp, draw, rng, C } from '../core.js';
import { E, REFS } from '../data.js';

const svgFull = () => s('svg', { viewBox: '0 0 1920 1080', width: 1920, height: 1080, class: 'abs', style: 'left:0;top:0;overflow:visible' });

/* ------------------------------------------------------------------ 14 · aid arrives too late */
const timing = {
  id: 's14', section: 'inst', speaker: 'M5', budget: 75,
  kicker: '制度支持 ① · 时间错位',
  title: '资助在出发后才到：<em>最缺现金的人</em>可能先退出',
  source: '<b>E109</b> 北京大学 2026–27 海外学习项目资助通知 · <b>E92</b> 复旦鸿文赴美交流资助 2026 · <b>E102</b> DfE 2024 Turing Scheme 首年评估（96% 为 HE 调查参与者口径）· <b>E106</b> Dynarski et al. 2021（美国本科 RCT）· 规则文本证明“何时发放”，不证明本土缩差效果',
  steps: [1.0, 2.8, 1.6, 2.6],
  notes: [
    '我是 M5，讲制度支持。我们先看资助“什么时候到账”。',
    '这是一次校级交流的时间线：入选、出发缴费、交流期、回国，最后资助到账。北大的规则是资助 1 万或 2 万元，交流结束后一次发放；复旦的赴美交流资助是回国后统一评估发放，而且要求 GPA 3.8 以上、托福 110 以上。红色这块就是学生必须先自己垫付的现金缺口。',
    '这不是中国独有的问题：英国 Turing 计划首年评估里，96% 的高校调查参与者用了计划外的资金。',
    '如果把顺序倒过来，在出发前就确定承诺呢？美国密歇根的 HAIL 实验在申请前就承诺学费保障，目标学校的申请率从 26% 升到 68%，入学率从 12% 升到 27%。这是美国本科实验，我们只借它的机制：确定性和时间点本身就是公平问题。',
  ],
  redline: '别说“复旦北大报销制导致大批贫困生放弃”——我们只有规则文本，没有放弃人数。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const Y = 640;
    const xs = [200, 560, 960, 1360, 1720];
    const names = ['入选', '出发 · 缴费', '交流期', '回国 · 结束', '资助到账'];
    const line = s('path', { d: `M150 ${Y} H1780`, stroke: C.ink, 'stroke-width': 4, fill: 'none', pathLength: 1 });
    const gap = s('path', { fill: C.redS, stroke: C.red, 'stroke-width': 2 });
    const good = s('path', { fill: C.tealS, stroke: C.teal, 'stroke-width': 2 });
    svg.append(gap, good, line);
    const nodes = names.map((t, i) => {
      const g = s('g');
      g.append(s('circle', { cx: xs[i], cy: Y, r: 14, fill: i === 4 ? C.red : C.ink }));
      const tx = s('text', { x: xs[i], y: Y + 52, 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: C.ink }); tx.textContent = t;
      g.append(tx); svg.append(g); return g;
    });
    const goodLbl = h('div.abs', { style: 'left:250px;top:520px;width:260px;text-align:center;font:700 22px/1.3 var(--sans);color:var(--teal-d)', text: '出发前就到账' });
    const gapLbl = h('div.abs', { style: 'left:820px;top:470px;width:420px;text-align:center;font:700 26px/1.3 var(--sans);color:var(--red)', text: '学生先垫付的现金缺口' });
    const r1 = h('div.abs.card', { style: 'left:1430px;top:300px;width:390px;padding:18px 22px;border-left:6px solid var(--red)' }, [
      h('div', { style: 'display:flex;justify-content:space-between' }, [h('div', { style: 'font:700 22px/1.3 var(--sans)', text: '北京大学' }), h('span.eid', { text: 'E109' })]),
      h('div', { style: 'font:400 19px/1.5 var(--sans);color:var(--ink2);margin-top:6px', html: '资助 <b class="num">1 万 / 2 万元</b>，交流结束后一次发放' }),
    ]);
    const r2 = h('div.abs.card', { style: 'left:110px;top:300px;width:520px;padding:18px 22px;border-left:6px solid var(--red)' }, [
      h('div', { style: 'display:flex;justify-content:space-between' }, [h('div', { style: 'font:700 22px/1.3 var(--sans)', text: '复旦 · 赴美交流资助' }), h('span.eid', { text: 'E92' })]),
      h('div', { style: 'font:400 19px/1.5 var(--sans);color:var(--ink2);margin-top:6px', html: '回国后统一评估发放；门槛 <b class="num">GPA ≥ 3.8</b> + <b class="num">TOEFL ≥ 110</b>' }),
    ]);
    const turing = h('div.abs.card', { style: 'left:110px;top:800px;width:760px;padding:16px 22px;display:flex;align-items:center;gap:20px' }, [
      h('div.num', { style: 'font-size:56px;color:var(--red)', text: '96%' }),
      h('div', { style: 'font:400 20px/1.45 var(--sans);color:var(--ink2)', html: '英国 Turing 计划首年：高校调查参与者<b>使用计划外资金</b>的比例 <span class="eid">E102</span>' }),
    ]);
    const hail = h('div.abs.card', { style: 'left:930px;top:770px;width:880px;padding:18px 26px;border:2px solid var(--teal)' }, [
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [
        h('div', { style: 'font:700 22px/1.3 var(--sans);color:var(--teal-d)', text: '改为“出发前确定承诺”：HAIL 实验（美国密歇根）' }), h('span.eid', { text: 'E106' })]),
      h('div', { style: 'display:flex;gap:60px;margin-top:10px' }, [
        h('div', { html: '<span class="small">申请</span><br><b class="num" style="font-size:46px;color:var(--ink)">26% → 68%</b>' }),
        h('div', { html: '<span class="small">入学</span><br><b class="num" style="font-size:46px;color:var(--ink)">12% → 27%</b>' }),
      ]),
    ]);
    body.append(goodLbl, gapLbl, r1, r2, turing, hail);
    return (T) => {
      draw(line, T.p(1, 0, 0.35, ease.inOut));
      nodes.forEach((g, i) => { g.style.opacity = String(T.p(1, 0.05 + i * 0.07, 0.2 + i * 0.07)); });
      const grow = T.p(1, 0.4, 0.85, ease.inOut);
      const collapse = T.p(3, 0, 0.4, ease.inOut);
      const xEnd = lerp(xs[1], xs[4], grow);
      const hh = 140 * grow * (1 - collapse);
      gap.setAttribute('d', `M${xs[1]} ${Y} L${xs[1] + 60} ${Y - hh} L${Math.max(xs[1] + 60, xEnd - 60)} ${Y - hh} L${xEnd} ${Y} Z`);
      gap.style.opacity = grow > 0 && collapse < 1 ? '1' : '0';
      const gh = 50 * T.p(3, 0.3, 0.6, ease.back);
      good.setAttribute('d', `M${xs[0]} ${Y} L${xs[0] + 40} ${Y - gh} L${xs[1] - 40} ${Y - gh} L${xs[1]} ${Y} Z`);
      good.style.opacity = gh > 0 ? '1' : '0';
      show(gapLbl, T.p(1, 0.75, 1) * (1 - collapse), { dy: 8 });
      show(goodLbl, T.p(3, 0.4, 0.7), { dy: 8 });
      show(r2, T.p(1, 0.55, 0.8), { dy: -12 });
      show(r1, T.p(1, 0.75, 1), { dy: -12 });
      show(turing, T.p(2, 0, 0.6), { dy: 14 });
      show(hail, T.p(3, 0.45, 0.85), { dy: 14 });
    };
  },
};

/* ------------------------------------------------------------------ 15 · what works */
const works = {
  id: 's15', section: 'inst', speaker: 'M5', budget: 60,
  kicker: '制度支持 ② · 什么有效',
  title: '有效的是<em>确定、前置、持续</em>，不是“提醒一下”',
  source: '有效：<b>E106</b> Dynarski et al. 2021 · <b>E112</b> Burland et al. 2023 · <b>E104</b> Hoxby & Turner 2013 · <b>E120</b> Denning et al. 2019 · <b>E111</b> Barr & Castleman 2025 ｜ 无效或反效果：<b>E105</b> Gurantz et al. 2021 · <b>E110</b> Bird et al. 2021 · <b>E123</b> Oreopoulos et al. 2020 · <b>E119</b> Cohodes & Goodman 2014 ｜ <b>C001</b> 麦考瑞大学校方报道',
  steps: [1.0, 2.0, 2.0, 1.4],
  notes: [
    '那什么样的支持真的有效？我们对照了欧美的一批实验和准实验研究。',
    '有效的一侧有共同点：无条件、提前告知的学费承诺；个性化的净价信息加免申请费；按经济需要发的助学金；从高中延续到大学的持续辅导。',
    '而总体没有效果的，是规模很大但很“轻”的干预：大规模个性化宣传、填表提醒短信、在线模块加短信辅导。更值得警惕的是，绑定本州公立学校的择优补贴，反而让一部分高分学生放弃了毕业率更高的学校，毕业率下降了。',
    '这些都是欧美本科阶段的研究，我们只比较机制，不把效应量搬到中国的海外硕博。一个正面个案是 Xin Yang：福建县域农业家庭，拿到麦考瑞的全额资助和过渡、语言支持，2026 年毕业——当然，这是海外本科个案。',
  ],
  redline: '别说“密歇根 HAIL 证明中国高校提前承诺就能让寒门出国翻倍”。',
  mount(body) {
    const col = (x, title, color) => h('div.abs', { style: `left:${x}px;top:290px;width:830px;font:700 26px/1 var(--sans);color:${color};display:flex;align-items:center;gap:14px` }, [
      h('span', { style: `width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:${color};color:var(--paper);font-size:22px`, text: title[0] }), h('span', { text: title.slice(1) }),
    ]);
    const hl = col(110, '✓有证据显示有效', 'var(--teal-d)');
    const hr = col(990, '✕总体无效，或适得其反', 'var(--red)');
    body.append(hl, hr);
    const mk = (x, y, t, d, id, color) => {
      const el = h('div.abs.card', { style: `left:${x}px;top:${y}px;width:820px;height:110px;padding:16px 24px;border-left:6px solid ${color};transform-origin:50% 0` }, [
        h('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [h('div', { style: 'font:700 24px/1.3 var(--sans);color:var(--ink)', text: t }), h('span.eid', { text: id })]),
        h('div', { style: 'font:400 19px/1.45 var(--sans);color:var(--ink2);margin-top:6px', text: d }),
      ]);
      body.append(el); return el;
    };
    const L = [
      ['无条件学费承诺，提前告知', '申请与入学显著提高（HAIL；大型公立大学实验）', 'E106 · E112'],
      ['个性化净价信息 + 免申请费', '约 6 美元一份，改变高成就低收入学生的申请与就读', 'E104'],
      ['按需要发放的助学金', '学位完成率与毕业后收入提高', 'E120'],
      ['高中到大学的持续深度辅导', '低收入学生学士学位完成率提高', 'E111'],
    ].map((r, i) => mk(110, 360 + i * 128, r[0], r[1], r[2], C.teal));
    const R = [
      ['大规模个性化宣传', '总体未改变实际入学模式', 'E105'],
      ['填表提醒短信；在线模块 + 短信辅导', '资助领取、入学或成绩未见明确总体效果', 'E110 · E123'],
      ['绑定本州公立校的择优补贴', '部分高分生放弃更好学校 → 毕业率下降', 'E119'],
    ].map((r, i) => mk(990, 360 + i * 128, r[0], r[1], r[2], C.red));
    const caveat = h('div.abs', { style: 'left:990px;top:760px;width:820px;display:flex;flex-direction:column;gap:12px' }, [
      h('span.chip', { style: 'border-color:var(--ink);color:var(--ink);align-self:flex-start', text: '均为欧美本科阶段：只比机制，不移植效应量' }),
      h('div.card', { style: 'padding:12px 20px;font:400 19px/1.45 var(--sans);color:var(--ink2)', html: '<span class="eid">C001</span>&nbsp; Xin Yang：福建县域农业家庭，麦考瑞全额资助 + 过渡 / 语言支持，2026 年毕业（海外本科个案）' }),
    ]);
    body.append(caveat);
    const flip = (el, p) => { el.style.opacity = String(clamp(p * 1.4)); el.style.transform = `perspective(900px) rotateX(${(1 - p) * -80}deg)`; el.style.visibility = p > 0 ? 'visible' : 'hidden'; };
    return (T) => {
      show(hl, T.p(1, 0, 0.3), { dx: -14, dy: 0 });
      L.forEach((el, i) => flip(el, T.p(1, 0.1 + i * 0.18, 0.45 + i * 0.18, ease.out)));
      show(hr, T.p(2, 0, 0.3), { dx: -14, dy: 0 });
      R.forEach((el, i) => flip(el, T.p(2, 0.1 + i * 0.22, 0.45 + i * 0.22, ease.out)));
      show(caveat, T.p(3, 0, 0.8), { dy: 12 });
    };
  },
};

/* ------------------------------------------------------------------ 16 · extensions: partial equalizer */
const partial = {
  id: 's16', section: 'inst', speaker: 'M5', budget: 50,
  kicker: 'EXTENSIONS · 批判与反思',
  title: '精英大学是<em>部分均衡器</em>，不是终点线',
  source: '<b>E114</b> Jia, Li & Meng 2025（中国，分数线断点回归）· <b>E122</b> Chetty et al. 2020（美国同校收入梯度）· <b>E20 / E51</b> Shen et al. 2022 · <b>E77–E78</b> Hu, Kao & Wu 2020',
  steps: [1.0, 2.6, 2.6, 1.2],
  notes: [
    '最后做一点批判和延伸：精英大学到底是不是“伟大的均衡器”？',
    '在进大学这一步，它确实有很强的拉平作用：中国的断点回归研究发现，刚好过精英大学分数线、入读精英大学，能把成年后的收入排名提高近 20 个百分位；美国数据也显示，同一所大学里学生之间的收入差距远小于跨学校的差距。',
    '但我们的证据显示，台阶并没有消失，而是“搬”到了下一道门：毕业之后的申请、录取、海外 offer，家庭背景再次拉开距离。',
    '所以我们的批判是：与其说精英大学是终点线上的拉平器，不如说它是一个“部分均衡器”——不平等没有消失，而是位移到了下一道关口。',
  ],
  redline: '别说“精英大学没用”；E114 是进入精英大学的收益，E122 是美国数据。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const GX = 960, BASE = 860;
    const R = rng(3);
    // left stairs (before college) flatten; right stairs (after) rise
    const L = s('path', { fill: 'none', stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' });
    const Rp = s('path', { fill: 'none', stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' });
    const gate = s('path', { d: `M${GX - 50} ${BASE} V700 A50 50 0 0 1 ${GX + 50} 700 V${BASE}`, fill: 'none', stroke: C.ink, 'stroke-width': 8 });
    svg.append(L, Rp, gate);
    const NS = 5, LW = (GX - 80 - 150) / NS, RW = (1790 - (GX + 80)) / NS;
    const stairs = (x0, w, hFn) => { let d = `M${x0} ${BASE - hFn(0)}`; for (let k = 0; k < NS; k++) { const y = BASE - hFn(k); if (k) d += ` V${y}`; d += ` H${x0 + (k + 1) * w}`; } return d; };
    const dots = Array.from({ length: 20 }, (_, i) => {
      const kind = i % 3; // 0 teal, 1 amber, 2 grey
      const c = s('circle', { r: 11, fill: kind === 0 ? C.teal : kind === 1 ? C.amber : C.grey });
      svg.append(c);
      return { c, score: (kind === 0 ? 0 : kind === 2 ? 1 : 2) + R() * 0.9, r: R() };
    });
    dots.slice().sort((a, b) => a.score - b.score).forEach((d, rk) => { d.k = Math.floor(rk / 4); d.j = rk % 4; });
    const l1 = h('div.abs', { style: 'left:150px;top:300px;width:760px' }, [
      h('div.lbl', { text: '进大学：校际差距被大幅压平' }),
      h('div', { style: 'font:400 22px/1.55 var(--sans);color:var(--ink2);margin-top:12px', html: '<span class="eid">E114</span> 入读精英大学 → 成年收入排名 <b class="num amber">+近 20</b> 个百分位（中国断点回归）<br><span class="eid">E122</span> 同校学生的收入梯度远小于跨校（美国）' }),
    ]);
    const l2 = h('div.abs', { style: 'left:1060px;top:300px;width:750px' }, [
      h('div.lbl', { text: '毕业后：台阶在下一道门重现' }),
      h('div', { style: 'font:400 22px/1.55 var(--sans);color:var(--ink2);margin-top:12px', html: '<span class="eid">E20 · E51 · E77–E78</span> 申请、申请者获录取、海外 offer 再次出现家庭梯度：优势家庭站上更高的台阶' }),
    ]);
    const gl = h('div.abs', { style: `left:${GX - 120}px;top:880px;width:240px;text-align:center;font:600 20px/1.3 var(--sans);color:var(--ink)`, text: '精英大学校门' });
    const big = h('div.abs', { style: 'left:110px;top:640px;width:760px;font:700 40px/1.35 var(--serif);color:var(--ink)', html: '不平等没有消失，<br>而是<span style="color:var(--amber-d)">位移</span>到下一道关口' });
    body.append(l1, l2, gl, big);
    return (T) => {
      gate.style.opacity = String(T.p(0, 0.3, 0.9)); show(gl, T.p(0, 0.5, 1));
      const flat = T.p(1, 0.3, 0.8, ease.inOut);
      L.setAttribute('d', stairs(150, LW, (k) => lerp(k * 50, 0, flat) + 0));
      L.style.opacity = String(T.p(0, 0.2, 0.8));
      const rise = T.p(2, 0.1, 0.6, ease.inOut);
      Rp.setAttribute('d', stairs(GX + 80, RW, (k) => k * 50 * rise));
      Rp.style.opacity = String(T.p(2, 0, 0.15));
      dots.forEach((d) => {
        const lx = 150 + d.k * LW + 30 + d.j * 34, ly = BASE - lerp(d.k * 50, 0, flat) - 13;
        const rx = GX + 80 + d.k * RW + 30 + d.j * 34, ry = BASE - d.k * 50 * rise - 13;
        const m = T.p(2, 0 + d.r * 0.15, 0.5 + d.r * 0.15, ease.inOut);
        const x = lerp(lx, rx, m), y = lerp(ly, ry, m) - Math.sin(Math.PI * m) * 120;
        d.c.setAttribute('cx', x); d.c.setAttribute('cy', y);
        d.c.style.opacity = String(T.p(0, 0.4, 1));
      });
      show(l1, T.p(1, 0, 0.4), { dy: 10 });
      show(l2, T.p(2, 0.4, 0.8), { dy: 10 });
      show(big, T.p(3, 0, 0.8), { dy: 14, blur: 4 });
    };
  },
};

/* ------------------------------------------------------------------ 17 · conclusion */
const conclusion = {
  id: 's17', section: 'end', speaker: 'M5', budget: 40,
  kicker: '结论 · CONCLUSIONS',
  title: '起跑线没有被拉平，而是<em>后移</em>了',
  source: '完整证据与分层依据：evidence/evidence-master.md（E01–E123）· analysis/group-research-synthesis.md',
  steps: [1.0, 1.4, 1.4, 1.4, 1.8],
  notes: [
    '最后总结。我们把结论按证据强度分成三层。',
    '第一层，证据最直接：同一所精英大学内部仍有机会梯度；北京高校的数据显示分化前置在申请和录取两关；控制成绩之后，家庭背景依然显著。',
    '第二层，是机制：海外路径要求提前备好资金、高度依赖家庭出资；社会资本要被动员才有用；“成绩”本身含有前期投入；资助如果出发后才到，可能先筛掉最缺现金的人。',
    '第三层，是我们还不能下结论的：精英校内部不同家庭的学生去了什么档次的项目，也就是 EMI，还缺同一批人的数据；家庭社会、文化资本的独立作用，以及国内高校资助到底能缩小多少差距，都有待检验。',
    '一句话：考进精英大学缩小了起点差距，但没有拉平出国深造的机会——家庭背景的影响前移到了申请与录取，并与成绩同时起作用。谢谢大家，欢迎提问。',
  ],
  redline: '第三层只说“待检验”，不要说成“已经发现”。',
  mount(body) {
    const tiers = [
      ['强 · 直接观察', 3, '同校内仍有梯度（北大 offer 构成）；分化前置在<b>申请与录取</b>（北京 15 校）；控制成绩后家庭背景仍显著。', 'E20 · E51 · E61 · E76–E79'],
      ['中 · 机制', 2, '资金要提前备齐且多来自家庭；资源要被<b>动员</b>才有用；“成绩”含前期投入；事后发放的资助可能筛掉最缺现金的人。', 'E70–E73 · E84 · E115–E118 · E92 · E109'],
      ['待检验 · 边界', 1, '精英校内分家庭背景的项目质量分化（EMI）；社会/文化资本的独立效应；国内资助的缩差效果。', '缺同队列分 SES 面板'],
    ].map(([tag, n, text, ids], i) => {
      const dots = [0, 1, 2].map((k) => `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;margin-right:6px;background:${k < n ? 'var(--ink)' : 'transparent'};border:2px solid var(--ink)"></span>`).join('');
      const el = h('div.abs.card', { style: `left:110px;top:${290 + i * 150}px;width:1700px;height:130px;display:flex;align-items:center;gap:30px;padding:0 34px` }, [
        h('div', { style: 'width:230px;flex:none' }, [h('div', { style: 'font:700 24px/1.3 var(--sans);color:var(--ink)', text: tag }), h('div', { style: 'margin-top:10px', html: dots })]),
        h('div', { style: 'flex:1;font:400 24px/1.5 var(--sans);color:var(--ink2)', html: text }),
        h('div', { style: 'width:260px;flex:none;text-align:right;font:600 15px/1.5 var(--num);color:var(--ink3)', text: ids }),
      ]);
      body.append(el); return el;
    });
    const band = h('div.abs', { style: 'left:0;right:0;top:760px;height:200px;background:var(--ink);display:flex;align-items:center;padding:0 110px;gap:60px' }, [
      h('div', { style: 'flex:1;font:700 34px/1.5 var(--serif);color:var(--paper)', html: '考进精英大学缩小了起点差距，但没有拉平出国深造的机会：家庭背景的影响<span style="color:#F0B95A">前移到申请与录取</span>，并与成绩同时起作用。' }),
      h('div', { style: 'flex:none;text-align:right;color:var(--paper)' }, [h('div', { style: 'font:700 40px/1.2 var(--serif)', text: '谢谢' }), h('div', { style: 'font:500 20px/1.4 var(--sans);opacity:.75;margin-top:6px', text: '欢迎提问 · Q&A' })]),
    ]);
    body.append(band);
    return (T) => {
      tiers.forEach((el, i) => show(el, T.p(1 + i, 0, 0.6), { dx: -30, dy: 0 }));
      const b = T.p(4, 0, 0.6, ease.inOut);
      band.style.clipPath = `inset(0 ${100 - b * 100}% 0 0)`;
      band.style.visibility = b > 0 ? 'visible' : 'hidden';
    };
  },
};

/* ------------------------------------------------------------------ 18 · references */
const refs = {
  id: 's18', section: 'end', speaker: 'M5', budget: 0,
  kicker: 'REFERENCES · 参考文献',
  title: '参考文献与证据编号',
  steps: [1.0],
  notes: ['（Q&A 期间可停留在结论页；需要时翻到本页展示来源。）'],
  redline: '',
  mount(body) {
    const wrap = h('div.abs', { style: 'left:110px;top:270px;width:1700px;columns:2;column-gap:60px' });
    REFS.forEach(([sid, text, eids]) => {
      wrap.append(h('div', { style: 'break-inside:avoid;margin-bottom:20px;font:400 17.5px/1.5 var(--sans);color:var(--ink2)' }, [
        h('div', { style: 'font:600 14px/1 var(--num);color:var(--amber-d);letter-spacing:.04em;margin-bottom:6px', text: `${sid}  →  ${eids}` }),
        h('div', { text }),
      ]));
    });
    body.append(wrap);
    return (T) => show(wrap, T.p(0, 0.3, 1), { dy: 14 });
  },
};

export default [timing, works, partial, conclusion, refs];
