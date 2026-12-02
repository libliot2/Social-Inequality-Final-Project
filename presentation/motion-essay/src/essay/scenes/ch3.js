// 第三章 · 接触得到，用得上吗（成员 3）——Aron 的关系网 → 校园网络与惯习 → 合办校的分流
import {
  h, s, put, svgLayer, rise, fade, wipe, hls, io, stamp, draw, path, line, circ, arrow,
  C, ease, clamp, lerp, smooth, rng, form, slot, note, camDiveIn, camPullOut, E, lens, L, EN,
} from './kit.js';

const SRC_ARON = L('<b>C005</b> Aron（Lan 2019 化名，S046）· 小城市出身；融资、录用与长期结果 unknown · 概念：Nan Lin（社会资本）', '<b>C005</b> Aron (pseudonym in Lan 2019, S046) · from a small city; funding, admission and long-run outcomes unknown · concept: Nan Lin (social capital)');
const SRC_CAMPUS = L('<b>E84</b> Liu, Huang &amp; Shen 2022：北大 36 名已获无条件海外 offer 者访谈 + 11 场活动观察（受访者家庭均属优势阶层）· <b>E83</b> Li, Shen &amp; Xie 2021 · 概念：Bourdieu（文化资本、制度惯习）', '<b>E84</b> Liu, Huang &amp; Shen 2022: interviews with 36 PKU students holding unconditional overseas offers + 11 observed events (all from advantaged families) · <b>E83</b> Li, Shen &amp; Xie 2021 · concept: Bourdieu (cultural capital, institutional habitus)');
const SRC_FORK = L('<b>E85</b> Lai &amp; Jung 2025（S102）：单所中美合作高校 23 名有深造计划的本科生访谈；Table 1 为选择方向（13 海外 · 5 境内合作办学 · 5 境内其他），不是录取结果 · <b>C030–C032</b> 本人叙述', '<b>E85</b> Lai &amp; Jung 2025 (S102): interviews with 23 undergraduates planning further study at one Sino-US joint university; Table 1 gives chosen direction (13 abroad · 5 domestic joint programmes · 5 other domestic), not admission results · <b>C030–C032</b> own accounts');

// campus network: centre + four clusters
const CEN = [1320, 560];
const CL = [
  { name: L('同伴', 'Peers'), x: 1080, y: 360 }, { name: L('校友', 'Alumni'), x: 1590, y: 380 },
  { name: L('讲座 · 海报', 'Talks · posters'), x: 1060, y: 760 }, { name: L('校园活动', 'Campus events'), x: 1580, y: 760 },
];
const NC = 64;
const cr = rng(31);
const campusPts = Array.from({ length: NC }, (_, i) => { const c = CL[i % 4]; const a = cr() * 6.283, d = 30 + cr() * 70; return [c.x + Math.cos(a) * d, c.y + Math.sin(a) * d * 0.7]; });
const inScript = Array.from({ length: NC }, (_, i) => (i * 37) % 10 < 6);

export const net = {
  id: 'net', chapter: 'c3', speaker: 'M3', budget: 70, src: SRC_ARON,
  beats: [
    { id: 's0', dur: 2.8, strap: 'M3', src: L('证据地图 · 第二章钉上：<b>E70–E73</b> 一次备齐 · 家庭出资 · 案例 <b>C002 C003 C029 C022–C026</b>', 'Evidence map · pinned from Ch. 2: <b>E70–E73</b> funds up front, family-paid · cases <b>C002 C003 C029 C022–C026</b>'), note: L('（交棒）我是成员 3，负责社会资本和文化资本。钱是一种资源，但资源还包括“认识谁、知道什么”。我们回到第一道门：意愿。', '(Hand-off) I’m Member 3, on social and cultural capital. Money is one resource; so are who you know and what you know. Back to the first gate: aspiration.') },
    { id: 's1', dur: 2.6, note: L('先看 Lan 研究里的 Aron，来自小城市。家里的熟人给他推荐了一家留学代理，但这家代理对他要去的地方其实经验有限——家庭网络“接触”到了，信息质量却很弱。', 'Take Aron, from a small city, in Lan’s study. A family acquaintance recommended a study-abroad agent — but the agent knew little about his destination. The family network reached help; the information was weak.') },
    { id: 's2', dur: 2.4, pdf: true, note: L('真正帮上忙的，是他在语言学校遇到的同伴，给了他申报的具体信息。用 Nan Lin 的话说，社会资本不是你认识谁，而是网络里的资源能不能被动员起来。接触得到，不等于用得上。', 'What really helped were peers at his language school, who gave him concrete application advice. In Nan Lin’s terms, social capital is not who you know, but which resources in the network can be mobilized. Reachable is not usable.') },
    { id: 's3', dur: 2.8, src: SRC_CAMPUS, note: L('精英高校本身也提供网络。北大研究访谈了 36 位拿到无条件 offer 的学生、观察了 11 场活动：信息来自同伴、校友、讲座和海报，活动还在传递“应该去哪里”的规范——这就是 Bourdieu 说的制度惯习。', 'Elite universities supply networks too. A PKU study interviewed 36 students with unconditional offers and observed 11 events: information came from peers, alumni, talks and posters, and the events also taught norms about where one should go — what Bourdieu calls institutional habitus.') },
    { id: 's4', dur: 1.8, src: SRC_CAMPUS, note: L('但这些资源对每个人都“在那儿”，用不用得上，取决于你有没有被带进这套升学脚本。需要说明：这项研究只访谈了成功者，而且都来自优势家庭，所以它告诉我们机制，不告诉我们比例。', 'These resources are “there” for everyone; whether you can use them depends on being drawn into this script. Note: the study only interviewed successful students, all from advantaged families — it shows a mechanism, not a proportion.') },
  ],
  redline: L('别说“家庭关系没用”——C005 只说明家人介绍的这家代理信息弱，属于个案机制。E84 没有失败者和工农家庭对照。', 'Do not say family ties are useless: C005 only shows this one agent gave weak information — a case-level mechanism. E84 has no unsuccessful or worker/farmer comparison group.'),
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer'), B = h('div.layer'), ARON = h('div.layer');
    front.append(F, ARON); back.append(B);
    const st = slot(F, [
      ['s1', L('家里的关系，<mark>接触到了</mark>……', 'Family ties <mark>reached</mark> help…')],
      ['s2', L('接触得到 <mark>≠</mark> 用得上', 'Reachable <mark>≠</mark> usable')],
      ['s3', L('精英高校也在传递<mark>“应该去哪里”</mark>', 'Elite campuses also teach <mark>“where you should go”</mark>')],
      ['s4', L('资源都在那儿，<mark>用不用得上</mark>是另一回事', 'The resources are there; <mark>using them</mark> is another matter')],
    ]);
    // Aron's network
    const sv = svgLayer(ARON);
    const A = [760, 600], FAM = [430, 400], AG = [430, 790], PEER = [1150, 380];
    const eFam = path(sv, `M${A} L${FAM}`, { stroke: C.ink2, 'stroke-width': 3 });
    const eAg = path(sv, `M${FAM} L${AG}`, { stroke: C.ink3, 'stroke-width': 2.5, 'stroke-dasharray': '0.02 0.015' });
    const eAgA = path(sv, `M${AG} L${A}`, { stroke: C.ink4, 'stroke-width': 2, 'stroke-dasharray': '0.015 0.02' });
    const ePeer = path(sv, `M${PEER} L${A}`, { stroke: C.amber, 'stroke-width': 7, 'stroke-linecap': 'round' });
    const pulses = [0, 1, 2, 3].map(() => circ(sv, 0, 0, 7, { fill: '#F7E27A', stroke: C.amberD, 'stroke-width': 2 }));
    const node = (x, y, r, fill, ring) => { const g = s('g', {}, [circ(sv, x, y, r, { fill }), ring ? circ(sv, x, y, r + 10, { fill: 'none', stroke: fill, 'stroke-width': 2.5 }) : null]); sv.append(g); return g; };
    const nA = node(...A, 18, C.ink, true), nF = node(...FAM, 13, C.ink2), nG = s('g'), nP = node(...PEER, 14, C.amberD);
    nG.append(s('rect', { x: AG[0] - 15, y: AG[1] - 15, width: 30, height: 30, rx: 5, fill: C.ink3 }));
    sv.append(nG);
    const lA = put(ARON, 'div', { x: A[0] + 34, y: A[1] + 6, html: `<div style="font:700 34px/1 var(--serif)">Aron</div><div class="lbl s" style="margin-top:8px">${L('小城市 · C005', 'small city · C005')}</div>` });
    const lF = put(ARON, 'div.lbl', { x: FAM[0], y: FAM[1] - 34, anchor: 'bc', html: L('家人的熟人', 'Family acquaintance') });
    const lG = put(ARON, 'div', { x: AG[0], y: AG[1] + 30, anchor: 'tc', html: `<div class="lbl" style="text-align:center">${L('留学代理', 'Study-abroad agent')}</div><div class="small" style="text-align:center">${L('对目的地经验有限', 'little experience of the destination')}</div>` });
    const weak = put(ARON, 'div.hand.s', { x: 520, y: 690, html: L('信息弱', 'weak info'), rot: -28 });
    const lP = put(ARON, 'div.lbl', { x: PEER[0], y: PEER[1] - 32, anchor: 'bc', html: L('语言学校的同伴', 'Peers at language school') });
    const info = put(ARON, 'div.hand.s', { x: 990, y: 520, html: L('具体的申报信息', 'concrete application advice'), rot: -24 });
    const lin = put(F, 'div.card', { x: 1260, y: 600, w: 540, h: 190, html: `<div style="padding:24px 28px"><div class="kick"><b>${L('课程概念 · 社会资本', 'COURSE CONCEPT · SOCIAL CAPITAL')}</b> · Nan Lin</div><div style="font:700 ${EN ? 27 : 36}px/1.3 var(--serif);margin-top:14px">${L('社会资本 = 网络中<br><span style="color:#9A5F0C">可被动员</span>的资源', 'Social capital = resources in a network<br>that can be <span style="color:#9A5F0C">mobilized</span>')}</div></div>` });

    // campus network
    const csv = svgLayer(B);
    const spokes = CL.map((c) => path(csv, `M${CEN} L${c.x},${c.y}`, { stroke: C.rule, 'stroke-width': 3 }));
    const cen = put(F, 'div.chip.ink', { x: CEN[0], y: CEN[1], anchor: 'cc', html: L('精英校园', 'Elite campus'), style: 'font-size:22px;padding:12px 22px' });
    const clL = CL.map((c) => put(F, 'div.lbl', { x: c.x, y: c.y + (c.y < 560 ? -96 : 86), anchor: 'cc', html: c.name }));
    const blob = put(B, 'div', { x: 960, y: 250, w: 760, h: 640, style: 'border-radius:46% 54% 50% 50% / 52% 46% 54% 48%;background:radial-gradient(closest-side,rgba(242,221,182,.85),rgba(242,221,182,.35));border:2px dashed #C27A12' });
    const blobL = put(F, 'div.chip.amber', { x: 1340, y: 236, anchor: 'tc', html: L('升学脚本：同伴 · 校友 · 规范', 'The script: peers · alumni · norms'), style: 'font-size:17px' });
    const bour = put(F, 'div.card', { x: 110, y: 640, w: 680, h: 200, html: `<div style="padding:24px 28px"><div class="kick"><b>${L('课程概念 · 文化资本', 'COURSE CONCEPT · CULTURAL CAPITAL')}</b> · Bourdieu</div><div style="font:700 ${EN ? 26 : 34}px/1.3 var(--serif);margin-top:14px">${L('制度惯习：学校在告诉你<br>“应该去哪里、去哪种学校”', 'Institutional habitus: the school tells you<br>where to go, and to which kind of school')}</div></div>` });
    const e84 = note(F, 110, 870, L('北大 36 名已获无条件 offer 者 + 11 场活动观察 · 只有成功者、均来自优势家庭 → 说明机制，不说明比例', '36 PKU students with unconditional offers + 11 events · successful, advantaged students only → a mechanism, not a proportion'), 680);
    const hs = put(F, 'div.hand.s', { x: 110, y: 560, html: L('用不用得上，取决于是否被带进这套脚本', 'usable only if you are drawn into the script') });

    const camp = dots.group('campus', NC);
    const cOn = form(NC, (i) => ({ x: campusPts[i][0], y: campusPts[i][1], r: 6, c: '#394350' }));
    const cStart = form(NC, (i) => ({ x: CEN[0], y: CEN[1], r: 2, c: '#394350', a: 0 }));
    const cScript = form(NC, (i) => ({ x: campusPts[i][0], y: campusPts[i][1], r: inScript[i] ? 6.5 : 5.5, c: inScript[i] ? C.ink : '#B9B4AA' }));
    camp.key('s3', cStart, { a: 0, b: 0.01, view }).key('s3', cOn, { a: 0.3, b: 0.85, stagger: 0.5, view, arc: 40 })
      .key('s4', (prev) => {
        // pull the "outside" dots out of the blob
        const out = form(NC, (i) => {
          const [x, y] = campusPts[i];
          if (inScript[i]) return { x, y, r: 6.5, c: C.ink };
          const dx = x - 1340, dy = y - 570, len = Math.hypot(dx, dy) || 1;
          return { x: 1340 + dx / len * 380, y: 570 + dy / len * 330, r: 5.5, c: '#B9B4AA' };
        });
        return out;
      }, { a: 0.1, b: 0.8, stagger: 0.4, view, arc: 20 });
    void cScript;

    return (T) => {
      const cam = camDiveIn(T, 's1', 'will', 6);
      view.m = cam.m; view.alpha = T.started('s1') ? cam.a : 0;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      // Aron network
      const shrink = T.P('s3', 0, 0.5, ease.inOut);
      ARON.style.transform = shrink ? `matrix(${lerp(1, 0.62, shrink)},0,0,${lerp(1, 0.62, shrink)},${lerp(0, -40, shrink)},${lerp(0, 40, shrink)})` : '';
      ARON.style.opacity = String(lerp(1, 0.35, shrink) * (1 - T.P('s4', 0, 0.4)) * (1 - exit));
      const p1 = (a, b) => T.P('s1', a, b, ease.inOut);
      fade(nA, p1(0.35, 0.6)); fade(nF, p1(0.45, 0.65)); fade(nG, p1(0.6, 0.8));
      [eFam, eAg, eAgA].forEach((e, i) => { const p = p1(0.45 + i * 0.12, 0.7 + i * 0.1); draw(e, p); e.style.visibility = p > 0 ? 'visible' : 'hidden'; });
      io(lA, p1(0.45, 0.75), 0, { blur: 0 }); io(lF, p1(0.5, 0.75), 0, { blur: 0 }); io(lG, p1(0.65, 0.9), 0, { blur: 0 });
      wipe(weak, p1(0.8, 1));
      const p2 = T.P('s2', 0.1, 0.6, ease.inOut);
      fade(nP, T.P('s2', 0, 0.3)); io(lP, T.P('s2', 0.05, 0.35), 0, { blur: 0 });
      draw(ePeer, p2); ePeer.style.visibility = p2 > 0 ? 'visible' : 'hidden';
      pulses.forEach((c, k) => {
        const on = T.done('s2') ? 1 : T.P('s2', 0.5, 0.8);
        const u = ((T.amb * 0.45 + k / 4) % 1);
        c.setAttribute('cx', lerp(PEER[0], A[0], u)); c.setAttribute('cy', lerp(PEER[1], A[1], u));
        c.style.opacity = String(on * Math.sin(Math.PI * u));
        c.style.visibility = on > 0 ? 'visible' : 'hidden';
      });
      wipe(info, T.P('s2', 0.55, 0.85));
      io(lin, T.P('s2', 0.6, 1), Math.max(exit, T.P('s3', 0, 0.3)), { dx: 30, dy: 0 });
      // campus
      spokes.forEach((sp, i) => { const p = T.P('s3', 0.15 + i * 0.05, 0.5 + i * 0.05, ease.inOut); draw(sp, p); sp.style.visibility = p > 0 ? 'visible' : 'hidden'; sp.style.opacity = String(1 - exit); });
      io(cen, T.P('s3', 0.1, 0.4), exit, { blur: 0 });
      clL.forEach((l, i) => io(l, T.P('s3', 0.4 + i * 0.06, 0.7 + i * 0.05), exit, { blur: 0 }));
      io(bour, T.P('s3', 0.55, 0.95), exit, { dy: 30 });
      io(e84, T.P('s3', 0.7, 1), exit, { blur: 0 });
      const bp = T.P('s4', 0.05, 0.6);
      fade(blob, bp * (1 - exit)); blob.style.transform = `scale(${lerp(0.85, 1, bp)})`;
      io(blobL, T.P('s4', 0.4, 0.8), exit, { blur: 0 });
      wipe(hs, T.P('s4', 0.55, 1, ease.linear) * (1 - exit));
    };
  },
};

// ---- the fork in one Sino-foreign campus ---------------------------------------
const UPD = 'M640,560 C800,560 820,290 1000,290 L1780,290';
const LOD = 'M640,560 C800,560 820,830 1000,830 L1780,830';
export const fork = {
  id: 'fork', chapter: 'c3', speaker: 'M3', budget: 80, src: SRC_FORK,
  beats: [
    { id: 'r1', dur: 2.6, note: L('第二个场景：同一所学校的学生，会被分到两条路上。这是一所中美合作办学的大学，研究者访谈了 23 名有深造计划的本科生。', 'Second scene: students of one university sorted onto two roads. This is a Sino-US joint university; researchers interviewed 23 undergraduates planning further study.') },
    { id: 'r2', dur: 2.8, note: L('其中 13 人选择海外方向，10 人选择境内——5 人是境内合作办学项目，5 人是境内其他项目。注意这是他们选择的方向，不是录取结果。', 'Thirteen chose to go abroad, ten to stay in China — five in domestic joint programmes, five elsewhere. These are chosen directions, not admission results.') },
    { id: 'r3', dur: 2.8, note: L('往上走的一位，把合办校学习和自己的海外竞争力联系起来，拿到了美国常春藤 offer。往下走的也有理由：一位计算机方向的同学和传统高校的朋友比课程，觉得不匹配；一位想学翻译的同学比较了中文教学、成本和国内认可，倾向国内硕士。', 'Upward, one student linked the joint university to their edge abroad and won an Ivy League offer. Downward, a computing student found the courses a poor fit next to friends at traditional universities, and a would-be translator weighed teaching language, cost and recognition, and chose home.') },
    { id: 'r4', pdf: true, dur: 1.8, note: L('要诚实：他们的家庭收入、GPA、奖助都不知道，而且这是合办校，不是传统 985。它说明的是：信息、比较对象和成本感知会把同一个校园里的人分流——横向分化的一个提示。', 'We do not know their income, GPA or aid, and this is a joint university, not a traditional 985. It shows how information, comparisons and perceived cost sort one campus.') },
    { id: 'r5', dur: 1.8, src: L('社会学读法 · 案例 C005 C030–C032 · 证据 E83–E85 · 概念：Lecture 4 pp.18–23（Lin）、p.29（Bourdieu）· 解释为本组的理论联系', 'Sociological reading · cases C005 C030–C032 · evidence E83–E85 · concepts: Lecture 4 pp.18–23 (Lin), p.29 (Bourdieu) · the reading is our theoretical link'), note: L('用 Lin 和 Bourdieu 来读：社会资本要能被动员才算数，文化资本包括知道“该去哪里、怎么申请”。所以出身影响的还有信息和目标，常常表现成“我自己选的”。边界是：这些多是成功者访谈和个案，只说明机制，不给比例。', 'With Lin and Bourdieu: social capital counts only when mobilized, and cultural capital includes knowing where to go and how to apply. So origin shapes information and goals — which often looks like “my own choice”. These are mechanisms, not proportions.') },
  ],
  redline: L('别说“C030 因为家里有钱拿到常春藤”——家庭背景 unknown；也别把 13/10 当作录取结果。', 'Do not say C030 got into the Ivy League because their family was rich — background unknown; and 13/10 are choices, not admissions.'),
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer'), B = h('div.layer');
    front.append(F); back.append(B);
    const st = slot(F, [
      ['r1', L('同一所学校，<mark>两条路</mark>', 'One campus, <mark>two roads</mark>')],
      ['r4', L('信息、比较对象与成本感知，把同一校园的人<mark>分流</mark>', 'Information, comparisons and perceived cost <mark>sort</mark> one campus')],
    ]);
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: L('单所中美合作高校 · <b>23</b> 名有深造计划的本科生 · 选择方向', 'ONE SINO-US JOINT UNIVERSITY · <b>23</b> UNDERGRADUATES PLANNING FURTHER STUDY · CHOSEN DIRECTION') });
    const campus = put(B, 'div', { x: 150, y: 400, w: 400, h: 320, style: 'border:2.5px solid #17202B;border-radius:28px;background:rgba(251,248,242,.75)' });
    const campusL = put(F, 'div.lbl', { x: 350, y: 380, anchor: 'bc', html: L('一所中美合作高校', 'A Sino-US joint university') });
    const emptied = put(F, 'div', { x: 350, y: 560, anchor: 'cc', html: `<div style="font:700 30px/1.4 var(--serif);color:#9AA0A8;text-align:center">${L('23 人<br>→ 两个方向', '23 students<br>→ two directions')}</div>` });
    const sv = svgLayer(B);
    const exitRoad = path(sv, 'M550,560 L640,560', { stroke: C.ink, 'stroke-width': 4 });
    const up = path(sv, UPD, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const lo = path(sv, LOD, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const upL = put(F, 'div', { x: 1780, y: 250, anchor: 'br', html: `<span style="font:700 34px/1 var(--serif)">${L('海外方向', 'Abroad')}</span> <span class="num" style="font-size:40px;margin-left:10px">13</span>` });
    const loL = put(F, 'div', { x: 1780, y: 862, anchor: 'tr', html: `<span style="font:700 34px/1 var(--serif)">${L('境内', 'In China')}</span> <span class="num" style="font-size:40px;margin:0 10px">10</span><span class="lbl s">${L('合作办学 5 · 其他 5', 'joint programmes 5 · other 5')}</span>` });
    const choice = put(F, 'div.chip.unk', { x: 110, y: 760, html: L('选择方向 ≠ 录取结果', 'chosen direction ≠ admission result'), style: 'font-size:16px' });
    const voice = (x, y, w, id, html) => put(F, 'div.card', { x, y, w, html: `<div style="padding:18px 22px"><div class="kick"><b>${id}</b> · ${L('本人叙述（大意）', 'OWN ACCOUNT (PARAPHRASED)')}</div><div style="font:500 ${EN ? 19 : 22}px/1.5 var(--sans);margin-top:10px;color:#17202B">${html}</div></div>` });
    const v1 = voice(1020, 330, 560, 'C030', L('把在合办校学习和自己的<b>海外竞争力</b>联系起来 → 拿到美国常春藤院校 offer', 'Linked the joint university to their <b>competitiveness abroad</b> → offer from a US Ivy League school'));
    const v2 = voice(860, 620, 440, 'C031', L('计算机方向：和<b>传统高校的朋友</b>比较课程，觉得方向不够匹配 → 倾向国内', 'Computing: compared courses with <b>friends at traditional universities</b>, found a poor fit → leaned domestic'));
    const v3 = voice(1330, 620, 440, 'C032', L('想学翻译：比较中文教学、<b>成本效益</b>、国内认可 → 倾向国内硕士', 'Translation: weighed Chinese-medium teaching, <b>value for money</b>, recognition at home → domestic master’s'));
    const unk = [v1, v2, v3].map((v) => put(v, 'div.stamp.grey', { html: L('unknown<small>家庭 · GPA · 奖助</small>', 'unknown<small>family · GPA · aid</small>'), style: 'font-size:16px;right:-14px;bottom:-30px;background:rgba(243,238,228,.85)' }));
    const not985 = put(F, 'div.hand.s.ink', { x: 110, y: 820, html: L('合办校，不是传统 985', 'a joint university, not a traditional 985') });
    const lat = put(F, 'div.chip.amber', { x: 110, y: 880, html: L('→ 横向分化（EMI）的提示', '→ a hint of horizontal differentiation (EMI)'), style: 'font-size:17px' });

    // dots: campus network -> 23 students -> two roads
    const camp = dots.group('campus', NC);
    const in23 = (i) => i < 23;
    const fSchool = form(NC, (i) => in23(i) ? { x: 210 + (i % 6) * 54 + (Math.floor(i / 6) % 2) * 27, y: 450 + Math.floor(i / 6) * 62, r: 8.5, c: C.ink } : { x: 350, y: 560, r: 2, c: '#B9B4AA', a: 0 });
    const fRoads = form(NC, (i) => {
      if (!in23(i)) return { x: 350, y: 560, r: 2, c: '#B9B4AA', a: 0 };
      if (i < 13) return { x: 1530 + i * 19, y: 290, r: 8, c: C.ink };
      return { x: 1600 + (i - 13) * 19, y: 830, r: 8, c: C.ink };
    });
    camp.key('r1', fSchool, { a: 0.05, b: 0.8, stagger: 0.5, view, arc: 80 })
      .key('r2', fRoads, { a: 0.3, b: 1, stagger: 0.45, order: 'index', view, arc: 30 });
    if (ctx.next) camp.key(ctx.next, 'fade', { a: 0.1, b: 0.5 });

    const lz = lens(F, 'r5', {
      ch: L('第三章', 'CHAPTER 3'),
      title: L('资源“在那儿”还不够，要能<mark>被动员</mark>、被带进<mark>升学脚本</mark>', 'Resources being “there” is not enough: they must be <mark>mobilized</mark>, inside <mark>the script</mark>'),
      see: L('Aron：家庭网络接触到代理，有用信息来自同伴（C005）；北大成功者的信息来自同伴、校友与活动（E84）<br>合办校 23 名有深造计划者：13 人海外、10 人境内（E85）', 'Aron: family ties reached an agent; useful advice came from peers (C005). Successful PKU students got information from peers, alumni and events (E84)<br>Joint university, 23 planning further study: 13 abroad, 10 in China (E85)'),
      concept: L('<b>社会资本</b>（Lin）：可接触 ≠ 可动员；<b>文化资本与惯习</b>（Bourdieu）：知道“该去哪里、怎么申请”', '<b>Social capital</b> (Lin): reachable ≠ mobilized; <b>cultural capital and habitus</b> (Bourdieu): knowing where to go and how to apply'),
      read: L('出身影响的不只是钱，还有信息与“理所当然”的目标；分流因此常常看起来像“自己的选择”', 'Origin shapes not only money but information and “taken-for-granted” goals — so sorting often looks like “my own choice”'),
      open: L('家庭社会、文化资本的独立作用：现有证据多为成功者访谈与个案，无法给出比例', 'The independent effect of family social and cultural capital: evidence is mostly successful students and single cases, so no proportions'),
    });
    return (T) => {
      if (T.started(ctx.next)) { const c = camPullOut(T, ctx.next, 'will', 5); view.m = c.m; view.alpha = c.a; }
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kick, T.P('r1', 0.4, 0.8), exit, { blur: 0 });
      fade(campus, T.P('r1', 0, 0.4) * (1 - exit)); io(campusL, T.P('r1', 0.3, 0.7), exit, { blur: 0 });
      const rp = T.P('r2', 0, 0.5, ease.inOut);
      [exitRoad, up, lo].forEach((e) => { draw(e, rp); e.style.visibility = rp > 0 ? 'visible' : 'hidden'; e.style.opacity = String(1 - exit); });
      io(emptied, T.P('r2', 0.75, 1), exit, { blur: 0 });
      io(upL, T.P('r2', 0.7, 1), exit, { blur: 0 }); io(loL, T.P('r2', 0.75, 1), exit, { blur: 0 });
      io(choice, T.P('r2', 0.8, 1), exit, { blur: 0 });
      [v1, v2, v3].forEach((v, i) => io(v, T.P('r3', 0.05 + i * 0.22, 0.45 + i * 0.22), exit, { dy: 24 }));
      unk.forEach((u, i) => stamp(u, T.P('r4', 0.05 + i * 0.12, 0.35 + i * 0.12) * (1 - exit), -5));
      wipe(not985, T.P('r4', 0.4, 0.8, ease.linear) * (1 - exit));
      io(lat, T.P('r4', 0.6, 1), exit, { blur: 0 });
      lz(T, exit);
    };
  },
};
