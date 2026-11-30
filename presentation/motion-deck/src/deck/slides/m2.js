// Member 2 · economic capital (slides 7–9)
import { h, s, show, ease, clamp, lerp, draw, fmt, C } from '../core.js';
import { E, SIM } from '../data.js';

const svgFull = () => s('svg', { viewBox: '0 0 1920 1080', width: 1920, height: 1080, class: 'abs', style: 'left:0;top:0;overflow:visible' });
const gbp = (v) => '£' + fmt.int(v);

/* ------------------------------------------------------------------ 7 · threshold */
const threshold = {
  id: 's07', section: 'econ', speaker: 'M2', budget: 65,
  kicker: '经济资本 ① · 门槛',
  title: '出国读研要先证明<em>“拿得出钱”</em>，而且要一次备齐',
  source: '<b>E71</b> 财政部等 2013（全日制学硕学费原则上限，2014 秋起）· <b>E70</b> UK Appendix Student 资金门槛（2026-11-30 起，伦敦 £1,570 / 月，最多 9 个月）· <b>E72</b> UK MAC 2024（HESA 2021/22 年均标价）· 不同币种未换汇、不比较高度；首年合计为示意计算',
  steps: [1.0, 1.4, 3.0, 1.4],
  notes: [
    '我是 M2，讲经济资本。先看门槛。',
    '国内读全日制学术硕士，学费原则上限是每年 8,000 元人民币。',
    '去英国读授课型硕士，签证规则先要你证明生活费：在伦敦每月 1,570 英镑，最多算 9 个月，也就是 14,130 英镑；再加上第一年还没交的学费。英国授课硕士的年均学费，从排名 1000 名以外的 8,480 英镑，到前 100 名的 24,040 英镑。',
    '加起来，第一年大约要提前备好 2.3 万到 3.8 万英镑。这是我们根据规则做的示意计算，不是某个学生的实际花费。关键不只是“贵”，而是这笔钱要在申请签证前就拿得出来——这考验的是家庭的流动资金。',
  ],
  redline: '别把标价说成实付；别现场换算成人民币做精确比较（没有登记汇率来源）。',
  mount(body) {
    const left = h('div.abs.card', { style: 'left:110px;top:290px;width:520px;height:600px;padding:40px 44px' }, [
      h('div.lbl', { text: '国内 · 全日制学术硕士' }),
      h('div.num', { style: 'font-size:104px;line-height:1;margin-top:60px;color:var(--ink)', text: '¥8,000' }),
      h('div', { style: 'font:500 24px/1.4 var(--sans);color:var(--ink2);margin-top:14px', text: '每年学费 · 原则上限' }),
      h('div.small', { style: 'margin-top:120px;font-size:18px', text: '专业学位与此前已收费类型另有规则' }),
    ]);
    body.append(left);
    const right = h('div.abs.card', { style: 'left:680px;top:290px;width:1130px;height:600px;padding:40px 44px' }, [
      h('div.lbl', { text: '英国 · 授课型硕士 · 第一年需要提前准备（示意）' }),
    ]);
    body.append(right);
    const svg = s('svg', { width: 1130, height: 600, class: 'abs', style: 'left:0;top:0;overflow:visible' });
    right.append(svg);
    const X0 = 44, Y0 = 170, BH = 90;
    const scale = 1000 / SIM.firstYearHigh; // px per £
    const mw = E.E70.londonMonthly * scale;
    const months = [];
    for (let i = 0; i < E.E70.months; i++) {
      const r = s('rect', { x: X0 + i * mw + 1, y: Y0, width: mw - 2, height: BH, rx: 4, fill: C.ink2 });
      const t = s('text', { x: X0 + i * mw + mw / 2, y: Y0 + BH / 2 + 7, 'text-anchor': 'middle', 'font-size': 17, fill: C.paper, 'font-weight': 600 }); t.textContent = `${i + 1}月`;
      svg.append(r, t); months.push([r, t]);
    }
    const liv = E.E70.londonMonthly * E.E70.months * scale;
    const tLo = s('rect', { x: X0 + liv + 2, y: Y0, width: E.E72.rank1000 * scale - 2, height: BH, rx: 4, fill: C.amber });
    const tHi = s('rect', { x: X0 + liv + E.E72.rank1000 * scale + 2, y: Y0, width: (E.E72.top100 - E.E72.rank1000) * scale - 2, height: BH, rx: 4, fill: C.amberS, stroke: C.amber, 'stroke-width': 2, 'stroke-dasharray': '6 5' });
    svg.append(tLo, tHi);
    const brace1 = s('path', { d: `M${X0} ${Y0 + BH + 18} V${Y0 + BH + 30} H${X0 + liv} V${Y0 + BH + 18}`, fill: 'none', stroke: C.ink2, 'stroke-width': 2 });
    const brace2 = s('path', { d: `M${X0 + liv + 4} ${Y0 - 18} V${Y0 - 30} H${X0 + liv + E.E72.top100 * scale} V${Y0 - 18}`, fill: 'none', stroke: C.amber, 'stroke-width': 2 });
    svg.append(brace1, brace2);
    const lLiv = h('div.abs', { style: `left:${X0}px;top:${Y0 + BH + 44}px;width:${liv}px;font:600 22px/1.35 var(--sans);color:var(--ink)`, html: `生活资金证明 <span class="num">${gbp(SIM.londonLiving)}</span><br><span class="small" style="font-size:18px">伦敦 £1,570 × 最多 9 个月</span>` });
    const lTu = h('div.abs', { style: `left:${X0 + liv + 10}px;top:72px;width:640px;font:600 22px/1.35 var(--sans);color:var(--amber-d)`, html: `+ 首年学费：<span class="num">${gbp(E.E72.rank1000)}</span>（排名 1000+）～ <span class="num">${gbp(E.E72.top100)}</span>（前 100）` });
    const total = h('div.abs', { style: 'left:44px;top:400px;width:1050px;display:flex;align-items:flex-end;gap:26px' }, [
      h('div', { style: 'font:600 24px/1.3 var(--sans);color:var(--ink2);padding-bottom:14px', text: '首年合计约' }),
      h('div.num', { style: 'font-size:92px;line-height:1;color:var(--ink)', html: `${gbp(SIM.firstYearLow)}<span style="color:var(--ink3);font-size:60px"> – </span>${gbp(SIM.firstYearHigh)}` }),
    ]);
    const tags = h('div.abs', { style: 'left:44px;top:520px;display:flex;gap:12px' }, [
      h('span.chip.unk', { text: '示意计算 · Simulated' }), h('span.chip.unk', { text: '标价 ≠ 实付' }), h('span.chip', { text: '考验的是流动资金' }),
    ]);
    right.append(lLiv, lTu, total, tags);
    return (T) => {
      show(left, T.p(1, 0, 0.8), { dx: -20, dy: 0 });
      show(right, T.p(2, 0, 0.12), { dx: 20, dy: 0 });
      months.forEach(([r, t], i) => {
        const p = T.p(2, 0.08 + i * 0.045, 0.16 + i * 0.045, ease.back);
        r.setAttribute('transform', `translate(0 ${(1 - p) * -30})`); r.style.opacity = String(clamp(p * 1.5));
        t.style.opacity = String(clamp(p * 1.5));
      });
      brace1.style.opacity = String(T.p(2, 0.5, 0.6));
      show(lLiv, T.p(2, 0.5, 0.65), { dy: 10 });
      const tp = T.p(2, 0.62, 0.8, ease.out);
      tLo.setAttribute('width', Math.max(0, (E.E72.rank1000 * scale - 2) * tp));
      const tp2 = T.p(2, 0.78, 0.95, ease.out);
      tHi.setAttribute('width', Math.max(0, ((E.E72.top100 - E.E72.rank1000) * scale - 2) * tp2));
      brace2.style.opacity = String(T.p(2, 0.85, 1));
      show(lTu, T.p(2, 0.7, 0.9), { dy: -8 });
      show(total, T.p(3, 0, 0.6), { dy: 16, blur: 4 });
      show(tags, T.p(3, 0.4, 1), { dy: 10 });
    };
  },
};

/* ------------------------------------------------------------------ 8 · price gap + who pays */
const pricegap = {
  id: 's08', section: 'econ', speaker: 'M2', budget: 50,
  kicker: '经济资本 ② · 分层与出资',
  title: '海外内部也分层，<em>钱主要来自父母亲友</em>',
  source: '<b>E72</b> UK Migration Advisory Committee 2024，Figure 4.12（HESA 2021/22 国际授课型研究生年均学费）· <b>E73</b> Yang, Ye & He 2023, Table 2（江苏各届已选择海外读研的学士毕业生，加权；可多选，父母、亲属、朋友合并编码）',
  steps: [1.0, 2.2, 2.2],
  notes: [
    '第二点：“出国”本身也分层。',
    '同样是英国的国际授课型硕士，排名前 100 的院校年均学费 24,040 英镑，排名 1000 名以外是 8,480 英镑，相差 2.83 倍。家里能拿出多少钱，会影响你能去哪一档学校——这就是 EMI，有效维持的不平等：不平等不一定体现在“能不能出国”，也体现在“去哪一档”。',
    '钱从哪里来？江苏的毕业生调查里，已选择海外读研的学士毕业生，把父母或亲友资金列为主要来源的比例在 2015 到 2018 届都超过 91%，而且逐年上升。出国读研，本质上是一项家庭投资。',
  ],
  redline: '这是“已经出国者”的出资构成，不能推出“没出国的人缺钱”。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const base = 850, maxH = 440, bw = 170;
    const bars = [
      { x: 230, v: E.E72.rank1000, label: '排名 1000+', col: C.amberS, stroke: C.amber },
      { x: 520, v: E.E72.top100, label: '排名前 100', col: C.amber, stroke: C.amber },
    ].map((b) => {
      const r = s('rect', { x: b.x, width: bw, rx: 6, fill: b.col, stroke: b.stroke, 'stroke-width': 2 });
      svg.append(r);
      const vl = h('div.abs.num', { style: `left:${b.x - 40}px;width:${bw + 80}px;text-align:center;font-size:44px;color:var(--ink)`, text: gbp(b.v) });
      const nl = h('div.abs', { style: `left:${b.x - 40}px;top:${base + 14}px;width:${bw + 80}px;text-align:center;font:600 22px/1.2 var(--sans);color:var(--ink2)`, text: b.label });
      body.append(vl, nl);
      return { ...b, r, vl, nl, hh: (b.v / E.E72.top100) * maxH };
    });
    svg.append(s('path', { d: `M150 ${base} H800`, stroke: C.ink, 'stroke-width': 2 }));
    const ratio = h('div.abs', { style: 'left:330px;top:470px;transform-origin:center;font:700 40px/1 var(--num);color:var(--amber-d);background:var(--card);border:2px solid var(--amber);border-radius:999px;padding:12px 20px', text: `×${SIM.priceRatio.toFixed(2)}` });
    const lh = h('div.abs.lbl', { style: 'left:150px;top:300px', text: '英国国际授课硕士 · 年均学费' });
    body.append(ratio, lh);

    const rh = h('div.abs', { style: 'left:980px;top:300px;width:830px' }, [
      h('div.lbl', { text: '江苏 · 已选择海外读研的学士毕业生' }),
      h('div', { style: 'font:700 28px/1.35 var(--serif);color:var(--ink);margin-top:14px', text: '主要资金来源：父母 / 亲友' }),
    ]);
    body.append(rh);
    const rows = E.E73.parents.map((v, i) => {
      const y = 430 + i * 105;
      const yl = h('div.abs.num', { style: `left:980px;top:${y + 14}px;font-size:24px;color:var(--ink3)`, text: `${E.E73.years[i]} 届` });
      const bg = s('rect', { x: 1110, y: y + 4, width: 600, height: 52, rx: 8, fill: C.rule, opacity: 0.5 });
      const fg = s('rect', { x: 1110, y: y + 4, height: 52, rx: 8, fill: C.ink2 });
      const vl = h('div.abs.num', { style: `left:1110px;top:${y + 12}px;font-size:30px;color:var(--paper)`, text: fmt.pct(v) });
      svg.append(bg, fg);
      body.append(yl, vl);
      return { v, fg, vl, yl, bg };
    });
    return (T) => {
      show(lh, T.p(1, 0, 0.3));
      bars.forEach((b, i) => {
        const p = T.p(1, 0.1 + i * 0.2, 0.6 + i * 0.2, ease.out);
        const hh = b.hh * p;
        b.r.setAttribute('y', base - hh); b.r.setAttribute('height', Math.max(0, hh));
        b.vl.style.top = `${base - hh - 62}px`;
        show(b.vl, T.p(1, 0.5 + i * 0.2, 0.75 + i * 0.2)); show(b.nl, T.p(1, i * 0.2, 0.3 + i * 0.2));
      });
      const rp = T.p(1, 0.85, 1, ease.back);
      ratio.style.opacity = String(clamp(rp * 1.5)); ratio.style.transform = `scale(${0.5 + 0.5 * rp})`;
      show(rh, T.p(2, 0, 0.3), { dx: 20, dy: 0 });
      rows.forEach((r, i) => {
        const p = T.p(2, 0.15 + i * 0.12, 0.6 + i * 0.12, ease.out);
        r.fg.setAttribute('width', 600 * (r.v / 100) * p);
        r.bg.style.opacity = String(0.5 * T.p(2, 0.1, 0.3));
        show(r.yl, T.p(2, 0.1 + i * 0.12, 0.3 + i * 0.12));
        show(r.vl, T.p(2, 0.45 + i * 0.12, 0.65 + i * 0.12), { dx: -10, dy: 0 });
      });
    };
  },
};

/* ------------------------------------------------------------------ 9 · exit points */
const exits = {
  id: 's09', section: 'econ', speaker: 'M2', budget: 65,
  kicker: '经济资本 ③ · 真实轨迹',
  title: '他们在不同的关口离开，或<em>背着代价</em>留下',
  source: '案例为公开研究或手册记载的个人叙述，说明机制，不代表比例；unknown 字段见 evidence/case-bank.md · <b>C002/C003</b> Lan 2019 · <b>C028</b> 华科飞跃手册 2020 · <b>C029</b> Thomas 2026 · <b>C022–C026</b> Liu 2026 Appendix A',
  steps: [1.0, 1.4, 1.6, 1.6, 1.6, 1.6],
  notes: [
    '数字之外，我们把收集到的真实案例放回同一条管道上。',
    '还是这五个关口：意愿、准备、申请、offer、入学。',
    '在“准备”阶段，钱已经拉开差距：Lan 的研究里，一个家庭给语言强化预算约 5 万元，另一个家庭为航空项目支付约 68 万元。这两个是本科和航空的对照，用来说明前期投入的跨度。',
    '也是在准备之后，开场的 S 同学考虑家庭费用，转向了国内推免。',
    '有人走到了 offer 这一关：Thomas 研究里的 Yuan 拿到海外录取，父母了解学费后改变了态度，计划被搁置。',
    '而走到入学的人，也不是没有代价：Liu 访谈的 985/211 毕业生赴英读硕，有人主要靠借债，有人靠父母积蓄，有人花掉了自己的工作储蓄。',
  ],
  redline: 'C002/C003 不是精英校研究生案例；C029 本科院校 unknown——要说明它们是“机制对照”。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const Y = 560;
    const stages = ['意愿', '准备', '申请', 'offer', '入学'];
    const xs = [220, 580, 940, 1300, 1660];
    const line = s('path', { d: `M160 ${Y} H1760`, stroke: C.ink, 'stroke-width': 4, fill: 'none', pathLength: 1 });
    svg.append(line);
    const nodes = stages.map((t, i) => {
      const g = s('g');
      g.append(s('circle', { cx: xs[i], cy: Y, r: 30, fill: C.card, stroke: C.ink, 'stroke-width': 3.5 }));
      const tx = s('text', { x: xs[i], y: Y + 8, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: C.ink }); tx.textContent = t;
      g.append(tx); svg.append(g); return g;
    });
    const card = (x, y, w, id, title, text, col) => h('div.abs.card', { style: `left:${x}px;top:${y}px;width:${w}px;padding:20px 24px;border-left:6px solid ${col}` }, [
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [
        h('div', { style: 'font:700 24px/1.3 var(--sans);color:var(--ink)', text: title }), h('span.eid', { text: id })]),
      h('div', { style: 'font:400 20px/1.5 var(--sans);color:var(--ink2);margin-top:8px', html: text }),
    ]);
    const cs = [
      { el: card(330, 290, 560, 'C002 · C003', '前期投入的跨度', '语言强化预算约 <b>5 万元</b> vs 航空项目实付约 <b>68 万元</b>（本科 / 航空对照）', C.amber), conn: `M580 ${Y - 30} V445`, mark: [580, Y] },
      { el: card(330, 650, 560, 'C028', 'S 同学 · 准备后改道', '前 10% + 语言 + 交换 → 考虑家庭费用，转本校推免', C.red), conn: `M580 ${Y + 30} V650`, mark: [580, Y] },
      { el: card(1040, 290, 560, 'C029', 'Yuan · 拿到 offer 后搁置', '获海外录取，父母得知高额学费后改变态度，计划搁置', C.red), conn: `M1300 ${Y - 30} V445`, mark: [1300, Y] },
      { el: card(1180, 650, 630, 'C022–C026', '985/211 毕业生 · 读完英国硕士', '主要资金来源：<b>债务</b>（Wang、ShaSha、April）、<b>父母积蓄</b>（Messi）或<b>个人储蓄</b>（Olivia）', C.ink2), conn: `M1660 ${Y + 30} V650`, mark: [1660, Y] },
    ];
    cs.forEach((c) => {
      c.path = s('path', { d: c.conn, stroke: C.ink2, 'stroke-width': 2.5, 'stroke-dasharray': '5 6', fill: 'none' });
      c.dot = s('circle', { cx: c.mark[0], cy: c.mark[1], r: 42, fill: 'none', stroke: C.red, 'stroke-width': 3 });
      svg.append(c.path, c.dot); body.append(c.el);
    });
    return (T) => {
      draw(line, T.p(1, 0, 0.7, ease.inOut));
      nodes.forEach((g, i) => { g.style.opacity = String(T.p(1, 0.1 + i * 0.13, 0.3 + i * 0.13)); });
      cs.forEach((c, i) => {
        const k = 2 + i;
        const p = T.p(k, 0, 0.5, ease.back);
        show(c.el, p, { dy: c.el.style.top === '290px' ? -20 : 20 });
        c.path.style.opacity = String(T.p(k, 0, 0.3));
        const ring = T.p(k, 0, 0.6, ease.out);
        c.dot.style.opacity = String((1 - ring) * (ring > 0 ? 1 : 0));
        c.dot.setAttribute('r', 30 + 30 * ring);
      });
    };
  },
};

export default [threshold, pricegap, exits];
