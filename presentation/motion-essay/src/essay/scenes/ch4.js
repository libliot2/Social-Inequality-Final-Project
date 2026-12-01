// 第四章 · 是成绩，还是家庭（成员 4）——三个几率比 → 锁定成绩 → BCSPS 分岔 → 成绩从哪里来
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, pop, draw, path, line, rect, arrow, count,
  C, ease, clamp, lerp, smooth, slot, note, camDiveIn, camPullOut, E, lens, forest,
} from './kit.js';

const SRC20 = '<b>E20</b> Shen et al. 2022, Table 3 Model 5 · 北大 2017 届，N = 1,367 · 获至少一个海外 offer 的几率比（odds ratio），三项均 p &lt; 0.01 · 核查状态 Partially Verified';
const SRC61 = '<b>E61</b> 李忠路 2016, Table 7 Model 2 · BCSPS 2010 / 2012 届，N = 4,177 · 多分类 logit，参照组 = 国内读研，控制 211 与成绩 · 与第一章漏斗同属 BCSPS 体系（2006 级重叠）';
const SRCUP = '<b>E115</b> Li, Meng, Mu &amp; Wang 2024（高考英语听力，DID）· <b>E118</b> Goodman, Gurantz &amp; Smith 2020（SAT 重考，RD）· <b>E117</b> Chetty, Deming &amp; Friedman 2026（Ivy-Plus）· 跨国跨阶段：只作机制对照';

const SRCHU = '<b>E77 · E78</b> Hu, Kao &amp; Wu 2020, Fig. 4（logit，平衡读研倾向；按原图读图重绘，附表 A4 未取得）· BCSPS 2006 级 · 路径为学生自选，不识别评审方式的因果效应';

export const coexist = {
  id: 'coexist', chapter: 'c4', speaker: 'M4', budget: 110, src: SRC20,
  beats: [
    { id: 'g0', dur: 2.8, strap: 'M4', src: '证据地图 · 第三章钉上：<b>E83–E85</b> 可接触 ≠ 可动员 · 案例 <b>C005 C030–C032</b>', note: '（交棒）我是成员 4。讲到这里，大家最自然的反驳是：拿 offer，靠的不就是成绩吗？我们回到 offer 这道门，看成绩和家庭的关系。' },
    { id: 'g1', dur: 2.0, note: '这个问题很合理。所以我们要看的是：在同时考虑成绩的时候，家庭背景还剩下多少作用。' },
    { id: 'g2', dur: 3.0, note: '北大的模型同时放进三样：本科 GPA、短期海外经历、自评家庭经济档位，三样都显著：GPA 每高 1 分几率比 4.014，有海外经历 2.174，家庭经济每升一档 1.755。单位不同，不能说“GPA 比家庭重要两倍多”。' },
    { id: 'g3', dur: 2.8, note: '重点在这里：在 GPA 和海外经历相同的同学之间比较，家庭经济每高一档，拿到海外 offer 的几率仍然乘以 1.755——是几率，不是概率。成绩和家庭并存，不是谁取代谁。' },
    { id: 'g4', dur: 2.8, src: SRC61, note: '再看 BCSPS 的另一组分析，以国内读研作参照：β 大于 0，就是比起国内读研更可能去海外。控制 211 和成绩后，家庭收入和父母教育的 β 都显著为正；“直接工作”没有这种梯度。它和第一章同属 BCSPS，不算独立复制。' },
    { id: 'g5', dur: 3.0, src: SRCHU, note: '为什么海外路径更放大家庭？第一章那篇论文对比了两种评审：国内考研以标准化考试为主，家庭 SES 的系数接近 0；海外申请是整体评估，申请和录取都明显大于 0。作者认为考试削弱了家庭作用；我们联系 Bourdieu：整体评估更容易把文化和经济资本兑换成“优秀”。但路径是自选的，这不是因果效应。' },
  ],
  redline: '别说“收入升一档，概率高 75.5%”（这是 odds，不是概率）；别比较 4.014 和 1.755 谁更重要。',
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['g1', ''],
      ['g2', '三样东西<mark>同时</mark>显著'],
      ['g3', '成绩相同时，家庭经济每高一档，几率 <mark>× 1.755</mark>'],
      ['g4', '海外这条路，比国内读研更<mark>放大家庭背景</mark>'],
      ['g5', '考试为主 vs 整体评估：<mark>评审方式</mark>不同，家庭的影响也不同'],
    ]);
    const bubble = put(F, 'div.bubble', { x: 960, y: 520, anchor: 'cc', html: '拿 offer，靠的不就是成绩吗？' });
    const bubK = put(F, 'div.kick', { x: 960, y: 380, anchor: 'tc', html: '最自然的反驳' });
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: '北大 2017 届 · Table 3 Model 5 · N = 1,367 · 获海外 offer 的<b>几率比（odds ratio）</b>' });
    const card = (i, unit, illo, val, label) => put(F, 'div.card', {
      x: 110 + i * 576, y: 260, w: 548, h: 400,
      html: `<div style="padding:26px 30px;position:relative;height:100%"><div class="kick">${unit}</div><div style="height:120px;margin-top:16px">${illo}</div>
        <div class="num" style="font-size:88px;margin-top:6px">× ${val}</div><div class="lbl" style="margin-top:12px">${label}</div>
        <div class="lock" style="position:absolute;right:24px;top:20px;opacity:0;font:700 17px/1 var(--sans);color:#F3EEE4;background:#17202B;border-radius:999px;padding:9px 14px;display:flex;align-items:center;gap:7px"><svg width="14" height="16" viewBox="0 0 14 16"><rect x="1" y="7" width="12" height="9" rx="2" fill="#F3EEE4"/><path d="M3.5 7V5a3.5 3.5 0 0 1 7 0v2" fill="none" stroke="#F3EEE4" stroke-width="2"/></svg>控制住</div></div>`,
    });
    const ruler = `<svg width="480" height="110"><line x1="20" y1="70" x2="460" y2="70" stroke="#17202B" stroke-width="2"/>${[2, 2.5, 3, 3.5, 4].map((v, k) => `<line x1="${20 + k * 110}" y1="62" x2="${20 + k * 110}" y2="78" stroke="#17202B" stroke-width="2"/><text x="${20 + k * 110}" y="102" text-anchor="middle" font-size="18" fill="#6A7380" font-family="Essay Num">${v.toFixed(1)}</text>`).join('')}<path d="M130,48 L130,40 L350,40 L350,48" fill="none" stroke="#C27A12" stroke-width="3"/><text x="240" y="30" text-anchor="middle" font-size="20" fill="#9A5F0C" font-weight="700">+1 分</text></svg>`;
    const toggle = `<div style="display:flex;align-items:center;gap:18px;margin-top:26px;font:500 22px/1 var(--sans);color:#394350"><span>没有</span><span style="position:relative;width:96px;height:48px;border-radius:24px;background:#C27A12"><i style="position:absolute;right:5px;top:5px;width:38px;height:38px;border-radius:50%;background:#FBF8F2"></i></span><span style="font-weight:700;color:#17202B">有</span></div>`;
    const ladder = `<svg width="480" height="110">${[0, 1, 2, 3, 4].map((k) => `<rect x="${20 + k * 92}" y="${86 - k * 16}" width="84" height="${16 + k * 16}" rx="3" fill="${k === 2 ? '#C27A12' : k === 1 ? '#E3B977' : '#E9E2D4'}"/>`).join('')}<text x="${20 + 1.5 * 92 + 42}" y="22" text-anchor="middle" font-size="20" fill="#9A5F0C" font-weight="700">+1 档</text></svg>`;
    const cards = [
      card(0, 'GPA', ruler, E.E20.gpaOR.toFixed(3), '本科 GPA 每高 1 分'),
      card(1, '短期海外经历', toggle, E.E20.abroadOR.toFixed(3), '本科期间有过短期海外经历'),
      card(2, '家庭经济（自评五档）', ladder, E.E20.econOR.toFixed(3), '自评家庭经济每高一档'),
    ];
    const units = put(F, 'div.hand', { x: 960, y: 690, anchor: 'tc', html: '单位各不相同 → 不能比谁大谁小' });
    const pv = put(F, 'div.chip.unk', { x: 1810, y: 700, anchor: 'tr', html: 'E20 · Partially Verified', style: 'font-size:15px' });
    const cmp = put(F, 'div', { x: 110, y: 700, w: 1700, html: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      ${[['同学甲', 2], ['同学乙', 3]].map(([n, tier]) => `<div class="card" style="padding:18px 24px;display:flex;align-items:center;gap:18px;font:500 22px/1.3 var(--sans)"><b style="font:700 26px/1 var(--serif)">${n}</b><span class="chip">GPA 相同</span><span class="chip">海外经历相同</span><span class="chip amber">家庭经济第 ${tier} 档</span></div>`).join('')}
      </div><div style="display:flex;justify-content:space-between;margin-top:16px"><span class="small">假设的两位同学（示意）</span><span class="hand s">几率（odds）× 1.755，不是“概率高 75.5%”</span></div>` });
    // g4: BCSPS fork
    const fsv = svgLayer(B);
    const O = [420, 560];
    const ends = [[1000, 330], [1000, 560], [1000, 790]];
    const br = ends.map((e, j) => path(fsv, `M${O} C${O[0] + 280},${O[1]} ${e[0] - 300},${e[1]} ${e[0]},${e[1]}`, { stroke: j === 0 ? C.amber : j === 1 ? C.ink3 : C.grey, 'stroke-width': j === 0 ? 7 : 4, 'stroke-linecap': 'round' }));
    const oN = put(F, 'div.card', { x: O[0], y: O[1], anchor: 'cr', w: 300, html: '<div style="padding:18px 22px"><div class="kick">BCSPS 2010 / 2012 届</div><div style="font:700 28px/1.3 var(--serif);margin-top:8px">毕业去向</div><div class="small">N = 4,177</div></div>' });
    const eN = ['海外读研', '国内读研 <span class="lbl s">（参照组）</span>', '直接工作'].map((t, j) => put(F, 'div', { x: ends[j][0] + 20, y: ends[j][1], anchor: 'cl', html: `<span style="font:700 34px/1 var(--serif)">${t}</span>` }));
    const chipsUp = put(F, 'div', { x: 1260, y: 330, anchor: 'cl', html: `<span class="chip amber">家庭收入（对数） β = +${E.E61.incomeB.toFixed(3)}***</span><br><span class="chip amber" style="margin-top:10px">父母大专及以上 β = +${E.E61.parentEduB.toFixed(3)}***</span>` });
    const bRead = put(F, 'div.hand.s', { x: 1260, y: 430, html: 'β &gt; 0：比起国内读研，更可能去海外' });
    const chipsDn = put(F, 'div', { x: 1260, y: 790, anchor: 'cl', html: '<span class="chip unk">收入、父母教育：无显著梯度</span>' });
    const fnote = note(F, 110, 870, '多分类 logit，控制 211 与成绩 · 与第一章漏斗同属 BCSPS 体系 → 互补切片，不算独立复制', 900);
    // g5: exam route vs holistic route, redrawn from Hu, Kao & Wu Fig. 4
    const FW = 620, fmin = -0.2, fmax = 1.5;
    const frow = (lbl, sub, v, col, tag, tagCls) => `<div style="display:grid;grid-template-columns:300px ${FW}px 170px;align-items:center;gap:24px;padding:16px 0;border-top:1.5px solid #E2D9C6">
      <div><div style="font:700 27px/1.2 var(--serif)">${lbl}</div><div class="small" style="font-size:17px;margin-top:4px">${sub}</div></div>
      <div>${forest(v, { w: FW, min: fmin, max: fmax, color: col, hgt: 30 })}</div><span class="chip ${tagCls}" style="font-size:16px;justify-self:start">${tag}</span></div>`;
    const fig = put(F, 'div.card', { x: 110, y: 216, w: 1180, html: `<div style="padding:22px 32px 26px"><div class="kick"><b>同一批 BCSPS 学生</b> · 家庭 SES 的系数 · 平衡读研倾向后</div>
      <div style="margin-top:14px"><div class="mono" style="font-size:14px;letter-spacing:.14em;color:#6A7380;margin:6px 0 2px">国内 · 考研（标准化考试为主）</div>
      ${frow('报名考研', '有读研意向者中', E.E77.gsee, '#8C9096', '≈ 0 · 不显著', 'unk')}
      ${frow('考研后录取', '参加考研者中', E.E77.gseeAdmit, '#6A7380', '微弱正向', '')}
      <div class="mono" style="font-size:14px;letter-spacing:.14em;color:#9A5F0C;margin:18px 0 2px">海外 · 申请（整体评估）</div>
      ${frow('申请海外项目', '有读研意向者中', E.E77.apply, '#C27A12', '显著 &gt; 0', 'amber')}
      ${frow('海外获录取', '申请者中', E.E77.admit, '#C27A12', '显著 &gt; 0', 'amber')}</div>
      <div class="mono" style="font-size:13px;color:#6A7380;margin-top:14px">按原文 Fig. 4 读图重绘：点 = 估计值，横线 = 95% 置信区间，竖线 = 0 · 不标具体数值</div></div>` });
    const authorC = put(F, 'div.card', { x: 1320, y: 216, w: 490, html: `<div style="padding:22px 26px"><div class="kick"><b>作者解释</b></div><div style="font:500 23px/1.5 var(--sans);margin-top:10px;color:#394350">以考试为主的评审，可能<b>削弱</b>家庭背景的作用</div></div>` });
    const ourC = put(F, 'div.card', { x: 1320, y: 410, w: 490, html: `<div style="padding:22px 26px"><div class="kick"><b>我们的理论联系</b> · Bourdieu</div><div style="font:500 23px/1.5 var(--sans);margin-top:10px;color:#394350">整体评估还看经历、推荐信与文书，更容易把家庭的<b class="amber">文化与经济资本</b>兑换成“优秀”</div></div>` });
    const capC = put(F, 'div', { x: 1320, y: 640, w: 490, html: `<div class="chip red" style="white-space:normal;line-height:1.45;font-size:18px;border-radius:12px;padding:12px 16px">走哪条路是学生自己选的 → 这是路径比较，不是评审方式的因果效应</div>` });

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
  id: 'merit', chapter: 'c4', speaker: 'M4', budget: 85, src: SRCUP,
  beats: [
    { id: 'h1', dur: 2.6, note: '第二个问题：就算控制了成绩，成绩本身是中立的吗？海外申请看重的“成就信号”——GPA、语言、科研、竞赛、交换——是从哪里来的？' },
    { id: 'h2', dur: 3.2, note: '三项研究都不是关于出国读研，但机制相同：中国高考分省加入英语听力，城乡入学差距相对扩大约 30%；美国低收入学生重考 SAT 更少，可解释约一成的收入入学差距；常春藤加顶尖私立校，同分时前 1% 家庭入学率是中产的两倍以上。只比机制，不搬效应量。' },
    { id: 'h3', pdf: true, dur: 2.4, src: '<b>C028</b> 华科飞跃手册 2020 · <b>C027</b> Casper，Liu 2026（S035）正文 pp.7–8、Appendix A #2 · 学历与基线未匹配，不是因果对照', note: '所以，“只看成绩”并不自动中立。开场的 S 同学说明，成绩够了也不能保证出国；而 Liu 研究里职校背景的 Casper，靠向亲友借款、动用家庭储蓄和留学期间打工，读完了英国硕士——有人在付出更高的代价。' },
    { id: 'h4', dur: 1.8, src: "社会学读法 · 数据事实：E20 E61 E77 E78 · 机制对照 E115 E117 E118 · 概念：Lecture 4（地位获得、人力资本、文化资本）· 解释为本组的理论联系", note: '在模型里，成绩是“后致”，家庭是“先赋”：两者同时起作用，成绩本身也被家庭资源浇灌，整体评估又给家庭资源更多兑换空间——“只看成绩”并不自动中立。回答不了的是：同一个人申请难度相近的国内外项目，结果会不会不同。' },
  ],
  redline: '别说“美国研究证明中国也一样”——只说机制相同，不搬效应量。S 与 Casper 不是匹配对照。',
  mount(ctx) {
    const { front, back, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['h1', '“成绩”本身是<mark>中立</mark>的吗？'],
      ['h2', '“成绩”本身，也被家庭资源<mark>提前浇灌</mark>'],
      ['h3', '“只看成绩”并不<mark>自动中立</mark>'],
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
    const tankL = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 40, anchor: 'tc', html: '<div style="font:700 36px/1 var(--serif);text-align:center">成就信号</div>' });
    const sig = put(F, 'div', { x: TANK.x + TANK.w / 2, y: TANK.y + 110, anchor: 'tc', w: 340, html: `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${['GPA', '语言', '科研', '竞赛', '交换'].map((t) => `<span class="chip">${t}</span>`).join('')}</div>` });
    const CARDS = [
      ['中国 · 高考英语听力', 'E115', '城乡大学入学差距<br>相对扩大约 <b class="amber">30%</b>'],
      ['美国 · SAT 重考', 'E118', '重考差异可解释约<br><b class="amber">一成</b>收入入学差距'],
      ['美国 · Ivy-Plus 录取', 'E117', '同分时，前 1% 家庭入学率<br>是中产的 <b class="amber">2 倍以上</b>'],
    ];
    const cards = CARDS.map((c, i) => put(F, 'div.card', { x: 110 + i * 576, y: 210, w: 548, h: 170, html: `<div style="padding:20px 26px"><div class="kick"><b>${c[1]}</b> · ${c[0]}</div><div style="font:700 30px/1.35 var(--serif);margin-top:12px">${c[2]}</div></div>` }));
    const pipes = [[384, 380, 860, 520], [960, 380, 960, 520], [1536, 380, 1060, 520]].map(([x1, y1, x2, y2]) => {
      const d = `M${x1},${y1} C${x1},${y1 + 90} ${x2},${y2 - 90} ${x2},${y2}`;
      const pipe = path(sv, d, { stroke: '#D9D0C1', 'stroke-width': 18, 'stroke-linecap': 'round' });
      const flow = path(sv, d, { stroke: C.amber, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-dasharray': '0.04 0.05' });
      return { pipe, flow };
    });
    const mech = put(F, 'div.chip.unk', { x: 960, y: 900, anchor: 'tc', html: '跨国、跨阶段：只比机制，不搬效应量', style: 'font-size:16px' });
    const pS = put(F, 'div.card', { x: 110, y: 540, w: 560, html: '<div style="padding:22px 26px"><div class="kick"><b>C028</b> · S 同学</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">专业约前 10% · 语言考试 · 海外交流<br>→ 考虑家庭费用，转向<b>本校推免</b></div></div>' });
    const pC = put(F, 'div.card', { x: 1250, y: 540, w: 560, html: '<div style="padding:22px 26px"><div class="kick"><b>C027</b> · Casper</div><div style="font:500 22px/1.55 var(--sans);margin-top:10px">职业院校背景 → 向亲友借款、动用家庭储蓄、留学期间兼职<br>→ 读完<b>英国硕士</b></div></div>' });
    const pn = put(F, 'div.hand.s.ink', { x: 1250, y: 760, html: '有人在付出更高的代价' });

    const lz = lens(F, 'h4', { ch: "第四章", title: "成绩和家庭<mark>同时</mark>起作用，“成绩”本身也带着<mark>家庭的印记</mark>", see: "北大：控制 GPA 与海外经历后，家庭经济每高一档，offer 几率 × 1.755（E20）<br>BCSPS：考研路径家庭 SES ≈ 0，海外路径显著（E77 E78）；上游研究：成绩信号受家庭资源影响（E115 E117 E118）", concept: "<b>先赋与后致</b>（Blau–Duncan）；<b>人力资本</b>（Becker）；<b>文化资本</b>（Bourdieu）", read: "“只看成绩”并不自动中立：后致的成绩里含有先赋的投入，整体评估又给家庭资源更多兑换空间", open: "同一学生申请难度相近的国内、海外项目，结果会不会不同？路径自选，现有研究无法识别" });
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
