// Member 4 · academic merit vs family advantage (slides 12–13)
import { h, s, show, ease, clamp, lerp, draw, cubic, cubicD, C } from '../core.js';
import { E } from '../data.js';

const svgFull = () => s('svg', { viewBox: '0 0 1920 1080', width: 1920, height: 1080, class: 'abs', style: 'left:0;top:0;overflow:visible' });

/* ------------------------------------------------------------------ 12 · merit and family coexist */
const coexist = {
  id: 's12', section: 'merit', speaker: 'M4', budget: 100,
  kicker: '学业与家庭 ① · 并存',
  title: '控制成绩之后，<em>家庭背景仍然起作用</em>',
  source: '左：Shen et al. 2022, Table 3 Model 5（北大 2017 届，N = 1,367，odds ratio，均 p<0.01）<b>E20</b>（Partially Verified）· 右：李忠路 2016, Table 7 Model 2（BCSPS 2010/2012 届，N = 4,177，多分类 logit 系数，*** p<0.001）<b>E61</b> · 两图单位不同；右图与第 6 页同属 BCSPS 体系',
  steps: [1.0, 2.2, 2.6, 2.6],
  notes: [
    '我是 M4。大家最自然的反驳是：拿 offer 靠的是成绩吧？我们来看成绩和家庭的关系。',
    '北大的回归模型同时放进了三样东西：本科 GPA、有没有本科短期海外经历、以及自评的家庭经济档位。三样都显著。GPA 每高 1 分，几率比是 4.014；有短期海外经历是 2.174；家庭经济每升一档是 1.755。注意三者的单位完全不同，所以不能说“GPA 比家庭重要两倍多”。',
    '我们的重点在这里：把 GPA 和海外经历“锁住”，也就是在成绩相同的同学之间比较，家庭经济每高一档，拿到海外 offer 的几率仍然乘以 1.755。成绩和家庭是并存的，不是谁取代谁。',
    '右边是北京高校 BCSPS 的另一组分析，以国内读研作参照。控制了学校和成绩之后，家庭收入和父母教育仍然显著地把人推向海外读研；而“直接工作 vs 国内读研”就没有这种梯度。也就是说，海外这条路，比国内读研更放大家庭背景。',
  ],
  redline: '别说“收入升一档，概率高 75.5%”（这是 odds，不是概率）；别比较 4.014 和 1.755 谁更重要。',
  mount(body) {
    const lbox = h('div.abs', { style: 'left:110px;top:290px;width:860px' }, [h('div.lbl', { text: '北大 2017 届 · 获至少一个海外 offer 的几率比（Model 5）' })]);
    body.append(lbox);
    const rows = [
      ['本科 GPA', '每高 1 分', E.E20.gpaOR, false],
      ['本科短期海外经历', '有 vs 无', E.E20.abroadOR, false],
      ['家庭经济档位（自评五档）', '每升一档', E.E20.econOR, true],
    ].map(([name, unit, v, fam], i) => {
      const y = 350 + i * 150;
      const lock = h('div', { style: 'width:52px;height:52px;border-radius:12px;display:grid;place-items:center;font:700 26px/1 var(--sans);background:var(--ink);color:var(--paper);flex:none', text: '锁' });
      const val = h('div.num', { style: `font-size:60px;width:220px;text-align:right;color:${fam ? 'var(--amber-d)' : 'var(--ink)'}`, text: '×' + v.toFixed(3) });
      const el = h('div.abs.card', { style: `left:110px;top:${y}px;width:860px;height:126px;display:flex;align-items:center;gap:24px;padding:0 30px;${fam ? 'border:2px solid var(--amber);background:#FBF3E4' : ''}` }, [
        fam ? h('div', { style: 'width:52px;flex:none' }) : lock,
        h('div', { style: 'flex:1' }, [h('div', { style: 'font:700 27px/1.3 var(--sans);color:var(--ink)', text: name }), h('div.small', { style: 'font-size:19px;margin-top:4px', text: unit })]),
        val,
      ]);
      body.append(el);
      return { el, lock, val, v, fam };
    });
    const stepper = h('div.abs', { style: 'left:140px;top:820px;display:flex;align-items:center;gap:18px' });
    const tiers = [1, 2, 3, 4, 5].map((k) => { const d = h('div', { style: 'width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font:700 22px/1 var(--num);border:2px solid var(--amber);color:var(--amber-d);background:var(--card)', text: String(k) }); stepper.append(d); return d; });
    const stLbl = h('div', { style: 'font:600 21px/1.3 var(--sans);color:var(--ink2);margin-left:14px', html: '成绩相同，家庭高一档 → 几率 <b class="num amber" style="font-size:30px">×1.755</b>' });
    stepper.append(stLbl);
    const unitChip = h('div.abs.chip', { style: 'left:690px;top:290px;font-size:17px;border-color:var(--ink);color:var(--ink)', text: '单位不同 · 不比大小' });
    body.append(stepper, unitChip);

    // right: E61 fork
    const svg = svgFull(); body.append(svg);
    const O = [1150, 600];
    const pA = [[O[0] + 80, O[1]], [1300, 600], [1320, 420], [1460, 420]];
    const pB = [[O[0] + 80, O[1]], [1300, 600], [1320, 780], [1460, 780]];
    const a = s('path', { d: cubicD(pA), stroke: C.amber, 'stroke-width': 12, fill: 'none', pathLength: 1, 'stroke-linecap': 'round' });
    const b = s('path', { d: cubicD(pB), stroke: C.grey, 'stroke-width': 3, fill: 'none', pathLength: 1, 'stroke-dasharray': '1', 'stroke-linecap': 'round' });
    const origin = s('circle', { cx: O[0], cy: O[1], r: 78, fill: C.card, stroke: C.ink, 'stroke-width': 3 });
    const ot = s('text', { x: O[0], y: O[1] - 6, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 700, fill: C.ink }); ot.textContent = '国内读研';
    const ot2 = s('text', { x: O[0], y: O[1] + 24, 'text-anchor': 'middle', 'font-size': 17, fill: C.ink3 }); ot2.textContent = '（参照组）';
    svg.append(a, b, origin, ot, ot2);
    const right = h('div.abs', { style: 'left:1050px;top:290px;width:760px' }, [h('div.lbl', { text: 'BCSPS 2010/2012 届 · 毕业去向（以国内读研为参照）' })]);
    const cA = h('div.abs.card', { style: 'left:1480px;top:330px;width:340px;padding:18px 22px;border-left:6px solid var(--amber)' }, [
      h('div', { style: 'font:700 25px/1.3 var(--sans);color:var(--ink)', text: '海外读研' }),
      h('div', { style: 'font:400 19px/1.65 var(--sans);color:var(--ink2);margin-top:6px', html: '家庭收入（对数）<b class="num amber">β = +0.498***</b><br>父母大专及以上 <b class="num amber">β = +0.677***</b><br>学业成绩 <span class="num" style="color:var(--ink3)">β = −0.204（不显著）</span>' }),
    ]);
    const cB = h('div.abs.card', { style: 'left:1480px;top:720px;width:340px;padding:18px 22px;border-left:6px solid var(--grey)' }, [
      h('div', { style: 'font:700 25px/1.3 var(--sans);color:var(--ink)', text: '直接工作' }),
      h('div', { style: 'font:400 19px/1.6 var(--sans);color:var(--ink3);margin-top:6px', text: '家庭收入、父母教育：均未显著' }),
    ]);
    const ctrl = h('div.abs.small', { style: 'left:1040px;top:710px;width:240px;font-size:17px', text: '已控制 211 高校与学业成绩' });
    body.append(right, cA, cB, ctrl);

    return (T) => {
      show(lbox, T.p(1, 0, 0.3));
      rows.forEach((r, i) => {
        show(r.el, T.p(1, 0.1 + i * 0.2, 0.5 + i * 0.2), { dx: -24, dy: 0 });
        const cnt = T.p(1, 0.2 + i * 0.2, 0.7 + i * 0.2, ease.out);
        r.val.textContent = '×' + lerp(1, r.v, cnt).toFixed(3);
      });
      show(unitChip, T.p(1, 0.85, 1, ease.back), { dy: -8 });
      // lock merit, fade them back, step the family tier
      const lk = T.p(2, 0, 0.25, ease.back);
      rows.forEach((r) => {
        if (!r.fam) { r.lock.style.transform = `scale(${0.3 + 0.7 * lk})`; r.lock.style.opacity = String(lk); r.el.style.opacity = String(lerp(1, 0.45, T.p(2, 0.2, 0.4)) * T.p(1, 0.1, 0.5)); }
        else r.lock.style.opacity = '0';
      });
      show(stepper, T.p(2, 0.25, 0.45), { dy: 10 });
      const mv = T.p(2, 0.45, 0.75, ease.inOut);
      tiers.forEach((d, k) => {
        const on = k === 1 ? 1 - mv : k === 2 ? mv : 0;
        d.style.background = on > 0.5 ? 'var(--amber)' : 'var(--card)';
        d.style.color = on > 0.5 ? 'var(--paper)' : 'var(--amber-d)';
        d.style.transform = `scale(${1 + 0.18 * Math.sin(Math.PI * on)})`;
      });
      show(stLbl, T.p(2, 0.7, 0.95), { dx: -10, dy: 0 });
      // right panel
      show(right, T.p(3, 0, 0.25));
      origin.style.opacity = ot.style.opacity = ot2.style.opacity = String(T.p(3, 0.05, 0.3));
      draw(a, T.p(3, 0.25, 0.6, ease.inOut));
      b.style.opacity = String(T.p(3, 0.4, 0.6));
      draw(b, T.p(3, 0.35, 0.65, ease.inOut));
      show(cA, T.p(3, 0.55, 0.8), { dx: 20, dy: 0 });
      show(cB, T.p(3, 0.65, 0.9), { dx: 20, dy: 0 });
      show(ctrl, T.p(3, 0.7, 1));
    };
  },
};

/* ------------------------------------------------------------------ 13 · merit is pre-shaped */
const preshaped = {
  id: 's13', section: 'merit', speaker: 'M4', budget: 80,
  kicker: '学业与家庭 ② · 成绩从哪里来',
  title: '“成绩”本身，也被家庭资源<em>提前浇灌</em>',
  source: '<b>E115</b> Li, Meng, Mu & Wang 2024（中国高考英语听力分省推行，DID）· <b>E118</b> Goodman, Gurantz & Smith 2020（美国 SAT 重考，RD）· <b>E117</b> Chetty, Deming & Friedman 2026（美国 Ivy-Plus 录取）· 跨国、跨阶段研究：只作机制对照，不移植效应量',
  steps: [1.0, 1.6, 3.0, 1.4],
  notes: [
    '第二个问题：如果说控制了成绩，那成绩本身是中立的吗？',
    '这三项研究都不是关于出国读研的，但它们揭示同一个机制。',
    '第一，中国高考在 1999 到 2003 年分省加入英语听力，农村考生排名下降，城乡大学入学差距相对扩大了约 30%。第二，美国 SAT：低收入学生重考得更少，研究估计消除重考率差异，可以缩小大约一成的收入入学差距。第三，美国 Ivy-Plus 高校：同样的 SAT 分数，父母收入前 1% 的学生入学率是中产家庭的两倍以上，主要来自校友优先、体育特招和非学术评分。',
    '所以，海外申请看重的那些“成就信号”——GPA、语言、科研、竞赛、交换——本身就需要前期的经济和文化资本去浇灌。“只看成绩”并不自动中立。开场的 S 同学证明成绩不能保证出国；而 Liu 研究里职校背景的 Casper 靠借款和兼职读完英国硕士，说明有人在付出更高代价。',
  ],
  redline: '别说“意大利/美国研究证明中国也一样”——只说机制相同，不搬效应量。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const cards = [
      ['E115 · 中国高考', '加入英语听力后，城乡大学入学差距扩大约 <b class="num amber">30%</b>'],
      ['E118 · 美国 SAT', '低收入学生重考更少；消除重考差异可缩小约 <b class="num amber">10%</b> 的收入入学差距'],
      ['E117 · 美国 Ivy-Plus', '同分下，父母收入前 1% 的入学率是中产的 <b class="num amber">2 倍以上</b>'],
    ].map(([t, d], i) => {
      const el = h('div.abs.card', { style: `left:110px;top:${300 + i * 190}px;width:640px;height:160px;padding:22px 28px` }, [
        h('div.lbl', { text: t }), h('div', { style: 'font:400 24px/1.5 var(--sans);color:var(--ink2);margin-top:12px', html: d }),
      ]);
      body.append(el);
      return el;
    });
    // capsule
    const CX = 1110, CY = 330, CW = 560, CH = 460, RR = 60;
    const clip = s('clipPath', { id: 'capclip' }); clip.append(s('rect', { x: CX, y: CY, width: CW, height: CH, rx: RR }));
    const defs = s('defs'); defs.append(clip); svg.append(defs);
    const fill = s('path', { fill: C.amberS, 'clip-path': 'url(#capclip)' });
    const outline = s('rect', { x: CX, y: CY, width: CW, height: CH, rx: RR, fill: 'none', stroke: C.ink, 'stroke-width': 4 });
    svg.append(fill, outline);
    const streams = [0, 1, 2].map((i) => {
      const y0 = 380 + i * 190;
      const P = [[760, y0], [900, y0], [960, 560], [CX + 10, 560 + (i - 1) * 60]];
      const p = s('path', { d: cubicD(P), stroke: C.amber, 'stroke-width': 6, fill: 'none', 'stroke-dasharray': '14 12', 'stroke-linecap': 'round' });
      svg.append(p);
      return p;
    });
    const capText = h('div.abs', { style: `left:${CX}px;top:${CY + 60}px;width:${CW}px;text-align:center` }, [
      h('div.lbl', { text: '海外申请看到的“成就信号”' }),
      h('div', { style: 'font:700 36px/1.6 var(--serif);color:var(--ink);margin-top:22px', html: 'GPA · 语言 · 科研<br>竞赛 · 交换经历' }),
    ]);
    const capLbl = h('div.abs', { style: `left:${CX}px;top:${CY + CH + 20}px;width:${CW}px;text-align:center;font:600 22px/1.3 var(--sans);color:var(--amber-d)`, text: '先赋资源先进入“成绩”，再以“成就”的名义被评审' });
    const cap2 = h('div.abs', { style: 'left:110px;top:890px;display:flex;gap:12px' }, [
      h('span.chip', { style: 'border-color:var(--ink);color:var(--ink)', text: '“只看成绩”并不自动中立' }),
      h('span.chip.unk', { text: '跨国、跨阶段：只比机制' }),
      h('span.eid', { style: 'align-self:center', text: '对照 C028 · C027' }),
    ]);
    body.append(capText, capLbl, cap2);
    return (T) => {
      outline.style.opacity = String(T.p(1, 0, 0.4));
      show(capText, T.p(1, 0.2, 0.7), { dy: 12 });
      cards.forEach((c, i) => show(c, T.p(2, i * 0.18, i * 0.18 + 0.25), { dx: -24, dy: 0 }));
      streams.forEach((p, i) => {
        p.style.opacity = String(T.p(2, 0.15 + i * 0.18, 0.3 + i * 0.18));
        p.style.strokeDashoffset = String(-Math.max(0, T.since(2)) * 60);
      });
      const lvl = T.p(2, 0.3, 1, ease.inOut);
      const top = CY + CH - CH * 0.78 * lvl;
      const ph = T.since(2) * 3;
      let d = `M${CX} ${CY + CH + 10} L${CX} ${top}`;
      for (let x = 0; x <= CW; x += 20) d += ` L${CX + x} ${(top + Math.sin(ph + x / 45) * 7 * (lvl > 0 && lvl < 1 ? 1 : 0.4)).toFixed(1)}`;
      d += ` L${CX + CW} ${CY + CH + 10} Z`;
      fill.setAttribute('d', d);
      fill.style.opacity = lvl > 0 ? '1' : '0';
      show(capLbl, T.p(2, 0.85, 1), { dy: 8 });
      show(cap2, T.p(3, 0, 0.8), { dy: 12 });
    };
  },
};

export default [coexist, preshaped];
