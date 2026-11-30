// Member 3 · social & cultural capital (slides 10–11)
import { h, s, show, ease, clamp, lerp, draw, cubic, cubicD, rng, C } from '../core.js';

const svgFull = () => s('svg', { viewBox: '0 0 1920 1080', width: 1920, height: 1080, class: 'abs', style: 'left:0;top:0;overflow:visible' });

function node(svg, x, y, r, label, sub, fill = C.card, stroke = C.ink) {
  const g = s('g');
  g.append(s('circle', { cx: x, cy: y, r, fill, stroke, 'stroke-width': 3 }));
  const t = s('text', { x, y: y + (sub ? -2 : 8), 'text-anchor': 'middle', 'font-size': 23, 'font-weight': 700, fill: fill === C.ink ? C.paper : C.ink }); t.textContent = label;
  g.append(t);
  if (sub) { const t2 = s('text', { x, y: y + 26, 'text-anchor': 'middle', 'font-size': 17, fill: C.ink3 }); t2.textContent = sub; g.append(t2); }
  svg.append(g);
  return g;
}

/* ------------------------------------------------------------------ 10 · network */
const network = {
  id: 's10', section: 'social', speaker: 'M3', budget: 80,
  kicker: '社会与文化资本 ① · 动员',
  title: '接触得到，<em>不等于用得上</em>',
  source: '<b>C005</b> Aron（Lan 2019 化名，小城市出身；融资 unknown）· <b>E84</b> Liu, Huang & Shen 2022：北大 36 名获无条件 offer 者访谈 + 11 场活动观察 · <b>E83</b> Li, Shen & Xie 2021 · 质性材料：说明机制，不估计效应大小',
  steps: [1.0, 2.0, 2.0, 2.0],
  notes: [
    '我是 M3，讲社会资本和文化资本。我们的关键词是：可接触，不等于有效动员。',
    '先看 Lan 研究里的 Aron，来自小城市。家里的熟人给他推荐了一家留学代理，但这家代理对目的地其实没什么经验——家庭网络“接触”到了，信息质量却很弱。',
    '真正帮上忙的，是他在语言学校遇到的同伴，给了他申报的具体信息。用 Nan Lin 的话说，社会资本不是你认识谁，而是网络里的资源能不能被动员起来。',
    '精英高校本身也提供网络：北大的研究观察到，学生通过同伴、校友、讲座海报获取信息，校园活动还在传递“应该去哪里”的规范，也就是 Bourdieu 说的制度惯习。但这些资源对每个人都“在那儿”，用不用得上，取决于你有没有被带进这套脚本。',
  ],
  redline: '别说“家庭关系没用”——C005 只说明家人介绍的这家代理信息弱，属于个案机制。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const me = [800, 610];
    const fam = [330, 420], agent = [330, 800], peer = [1240, 400];
    const campus = [[1170, 760], [1320, 840], [1300, 680]];
    const lFamAgent = s('path', { d: `M${fam[0]} ${fam[1] + 60} L${agent[0]} ${agent[1] - 60}`, stroke: C.ink3, 'stroke-width': 3, fill: 'none', pathLength: 1 });
    const lAgentMe = s('path', { d: `M${agent[0] + 60} ${agent[1] - 20} L${me[0] - 70} ${me[1] + 30}`, stroke: C.grey, 'stroke-width': 2.5, 'stroke-dasharray': '4 10', fill: 'none' });
    const lPeerMe = s('path', { d: `M${peer[0] - 66} ${peer[1] + 30} L${me[0] + 68} ${me[1] - 30}`, stroke: C.ink, 'stroke-width': 9, fill: 'none', pathLength: 1, 'stroke-linecap': 'round' });
    const lCampus = campus.map((c) => s('path', { d: `M${c[0]} ${c[1]} L${me[0] + 70} ${me[1] + 20}`, stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '8 8', fill: 'none' }));
    svg.append(lFamAgent, lAgentMe, lPeerMe, ...lCampus);
    const gMe = node(svg, me[0], me[1], 72, '学生', null, C.ink, C.ink);
    const gFam = node(svg, fam[0], fam[1], 70, '家人熟人', '推荐代理');
    const gAgent = node(svg, agent[0], agent[1], 70, '留学代理', '经验有限');
    const gPeer = node(svg, peer[0], peer[1], 84, '语言学校同伴', '申报信息');
    const gCampus = campus.map((c, i) => node(svg, c[0], c[1], 46, ['同伴', '校友', '讲座'][i], null, C.amberS, C.amber));
    // pulses travelling from peer to student
    const pulses = Array.from({ length: 5 }, () => { const c = s('circle', { r: 9, fill: C.amber }); svg.append(c); return c; });
    const weak = h('div.abs.chip.unk', { style: 'left:420px;top:640px;font-size:19px', text: '弱信息' });
    const strong = h('div.abs.chip', { style: 'left:950px;top:440px;font-size:19px;border-color:var(--ink);color:var(--ink);font-weight:700', text: '真正的申报信息' });
    const caseTag = h('div.abs', { style: 'left:110px;top:300px' }, [h('span.eid', { text: 'C005 · Aron' })]);
    const side = h('div.abs', { style: 'left:1440px;top:330px;width:380px' }, [
      h('div.card', { style: 'padding:24px 26px' }, [
        h('div.lbl', { text: 'NAN LIN · 社会资源' }),
        h('div', { style: 'font:700 30px/1.35 var(--serif);color:var(--ink);margin-top:12px', html: '网络中的资源<br><span class="amber">能否被动员</span>' }),
      ]),
      h('div.card', { style: 'padding:24px 26px;margin-top:20px' }, [
        h('div.lbl', { text: 'BOURDIEU · 制度惯习' }),
        h('div', { style: 'font:400 21px/1.5 var(--sans);color:var(--ink2);margin-top:12px', text: '校园活动传递“应该去哪里”的规范；资源在场，但脚本要有人带你进入' }),
      ]),
    ]);
    const cLbl = h('div.abs.chip.amber', { style: 'left:1000px;top:900px;font-size:19px', text: '精英校资源：可接触，未必被动员（E84）' });
    body.append(weak, strong, caseTag, side, cLbl);
    return (T) => {
      gMe.style.opacity = String(T.p(0, 0.3, 0.9));
      show(caseTag, T.p(1, 0, 0.3));
      gFam.style.opacity = String(T.p(1, 0, 0.3));
      draw(lFamAgent, T.p(1, 0.2, 0.5));
      gAgent.style.opacity = String(T.p(1, 0.4, 0.6));
      lAgentMe.style.opacity = String(T.p(1, 0.6, 0.9));
      show(weak, T.p(1, 0.75, 1), { dy: 8 });
      gPeer.style.opacity = String(T.p(2, 0, 0.3));
      draw(lPeerMe, T.p(2, 0.2, 0.55, ease.inOut));
      show(strong, T.p(2, 0.55, 0.8), { dy: 8 });
      const on = T.p(2, 0.5, 0.6);
      pulses.forEach((c, i) => {
        const ph = (((T.since(2) * 0.55) + i / pulses.length) % 1 + 1) % 1;
        const x = lerp(peer[0] - 66, me[0] + 68, ph), y = lerp(peer[1] + 30, me[1] - 30, ph);
        c.setAttribute('cx', x); c.setAttribute('cy', y);
        c.style.opacity = String(on * Math.sin(Math.PI * ph));
      });
      gCampus.forEach((g, i) => { g.style.opacity = String(T.p(3, i * 0.1, 0.3 + i * 0.1)); });
      lCampus.forEach((l, i) => { l.style.opacity = String(T.p(3, 0.2 + i * 0.1, 0.45 + i * 0.1)); l.style.strokeDashoffset = String(-T.since(3) * 20); });
      show(cLbl, T.p(3, 0.4, 0.7), { dy: 8 });
      show(side, T.p(3, 0.5, 0.9), { dx: 20, dy: 0 });
    };
  },
};

/* ------------------------------------------------------------------ 11 · fork */
const fork = {
  id: 's11', section: 'social', speaker: 'M3', budget: 85,
  kicker: '社会与文化资本 ② · 分流',
  title: '同一所学校，<em>两条路</em>',
  source: '<b>E85</b> Lai & Jung 2025（单所中美合作高校 23 名有深造计划的本科生访谈；Table 1 为选择方向：13 海外、5 境内合作办学、5 境内其他）· <b>C030–C032</b> 本人叙述 · 合作办学本科，不是传统 985/211 样本',
  steps: [1.0, 1.6, 2.6, 1.4],
  notes: [
    '第二个场景：同一所学校的学生，会被分到两条路上。',
    '这是一所中美合作高校，研究者访谈了 23 名有深造计划的本科生。',
    '其中 13 人选择海外方向，10 人选择境内。往上走的一位，把在合办校学习和自己的海外竞争力联系起来，最后拿到了美国常春藤院校的 offer。往下走的人也有清楚的理由：一位计算机学生和传统高校的朋友比较课程后，觉得本校课程不匹配自己的方向；一位想学翻译的同学，比较了中文教学、成本效益和国内认可，倾向国内硕士。',
    '这里要诚实：他们的家庭收入、GPA、奖助我们都不知道，而且这是合办校，不是传统 985。我们用它说明：同一个校园里，信息、比较对象和对成本的感知，会把人分流——这种分流就是我们关心的“横向分化”。',
  ],
  redline: '别说“C030 因为家里有钱拿到常春藤”——家庭背景 unknown；也别把 13/10 当作录取结果。',
  mount(body) {
    const svg = svgFull(); body.append(svg);
    const G = [430, 600];
    const up = [[620, 600], [900, 600], [1000, 380], [1380, 380]];
    const dn = [[620, 600], [900, 600], [1000, 820], [1380, 820]];
    const pUp = s('path', { d: cubicD(up), stroke: C.ink, 'stroke-width': 6, fill: 'none', pathLength: 1, 'stroke-linecap': 'round' });
    const pDn = s('path', { d: cubicD(dn), stroke: C.ink, 'stroke-width': 6, fill: 'none', pathLength: 1, 'stroke-linecap': 'round' });
    const stem = s('path', { d: `M${G[0] + 70} 600 H620`, stroke: C.ink, 'stroke-width': 6, fill: 'none', pathLength: 1 });
    // gate
    const gate = s('g');
    gate.append(s('path', { d: `M${G[0] - 80} 700 V560 A80 80 0 0 1 ${G[0] + 80} 560 V700`, fill: 'none', stroke: C.ink, 'stroke-width': 8 }),
      s('path', { d: `M${G[0] - 110} 700 H${G[0] + 110}`, stroke: C.ink, 'stroke-width': 4 }));
    svg.append(stem, pUp, pDn, gate);
    const gLbl = h('div.abs', { style: 'left:250px;top:730px;width:360px;text-align:center;font:700 24px/1.3 var(--sans);color:var(--ink)', html: '同一所中美合作高校<br><span class="small" style="font-size:18px">23 名有深造计划的本科生</span>' });
    const R = rng(5);
    const dots = Array.from({ length: 23 }, (_, i) => {
      const c = s('circle', { r: 11, fill: i < 13 ? C.ink : C.ink2 });
      svg.append(c);
      return { c, up: i < 13, k: i < 13 ? i : i - 13, hx: G[0] + (R() - 0.5) * 110, hy: 630 + (R() - 0.5) * 80 };
    });
    const upCard = h('div.abs.card', { style: 'left:1420px;top:270px;width:400px;padding:22px 26px' }, [
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [h('div.num', { style: 'font-size:46px;color:var(--ink)', text: '13 人' }), h('span.eid', { text: 'C030' })]),
      h('div', { style: 'font:700 24px/1.35 var(--sans);color:var(--ink);margin-top:6px', text: '选择海外方向' }),
      h('div', { style: 'font:400 19px/1.5 var(--sans);color:var(--ink2);margin-top:8px', text: '一位把合办校经历与海外竞争力相连，获美国常春藤院校 offer' }),
    ]);
    const dnCard = h('div.abs.card', { style: 'left:1420px;top:690px;width:400px;padding:22px 26px' }, [
      h('div', { style: 'display:flex;justify-content:space-between;align-items:center' }, [h('div.num', { style: 'font-size:46px;color:var(--ink)', text: '10 人' }), h('span.eid', { text: 'C031 · C032' })]),
      h('div', { style: 'font:700 24px/1.35 var(--sans);color:var(--ink);margin-top:6px', text: '选择境内方向' }),
      h('div', { style: 'font:400 19px/1.5 var(--sans);color:var(--ink2);margin-top:8px', text: '课程适配（计算机）；中文教学、成本效益与国内认可（翻译）' }),
    ]);
    const unk = h('div.abs', { style: 'left:110px;top:830px;display:flex;gap:12px' }, [
      h('span.chip.unk', { text: '家庭收入 · GPA · 奖助：unknown' }), h('span.chip.unk', { text: '13 / 10 是选择方向，不是录取结果' }),
    ]);
    body.append(gLbl, upCard, dnCard, unk);
    return (T) => {
      gate.style.opacity = String(T.p(0, 0.2, 0.8));
      show(gLbl, T.p(1, 0, 0.5), { dy: 10 });
      dots.forEach((d, i) => {
        const pin = T.p(1, 0.2 + i * 0.02, 0.5 + i * 0.02, ease.back);
        let x = d.hx, y = d.hy - (1 - pin) * 40;
        const st = (d.k / (d.up ? 13 : 10)) * 0.4 + 0.15;
        const p = T.p(2, st, st + 0.45, ease.inOut);
        if (p > 0) {
          const P = d.up ? up : dn;
          const n = d.up ? 13 : 10;
          const qEnd = 1 - (n - 1 - d.k) * 0.045;
          if (p < 0.25) { const q = p / 0.25; x = lerp(d.hx, 620, q); y = lerp(d.hy, 600, q); }
          else { const q = (p - 0.25) / 0.75; [x, y] = cubic(P, q * qEnd); }
        }
        d.c.setAttribute('cx', x); d.c.setAttribute('cy', y);
        d.c.style.opacity = String(clamp(pin * 1.4));
      });
      draw(stem, T.p(2, 0, 0.15));
      draw(pUp, T.p(2, 0.1, 0.45, ease.inOut)); draw(pDn, T.p(2, 0.1, 0.45, ease.inOut));
      show(upCard, T.p(2, 0.6, 0.85), { dx: 20, dy: 0 });
      show(dnCard, T.p(2, 0.7, 0.95), { dx: 20, dy: 0 });
      show(unk, T.p(3, 0, 0.8), { dy: 12 });
    };
  },
};

export default [network, fork];
