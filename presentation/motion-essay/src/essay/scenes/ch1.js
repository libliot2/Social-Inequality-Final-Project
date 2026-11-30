// 第一章 · 门后还有差距吗：北大 offer 构成（E51）→ BCSPS 漏斗（E76–E79）
import {
  h, put, svgLayer, rise, fade, wipe, hls, io, draw, path, line, arrow, count, text,
  C, ease, clamp, lerp, smooth, rng, form, slot, camDiveIn, camPullOut, E, cells,
} from './kit.js';

const SRC51 = '<b>E51</b> Shen et al. 2022, Table 2 · 北大 2017 届本科毕业生调查，有效问卷 1,417（应答率 46.1%）· 构成比：两列各自为分母 · 每格 ≈ 1%（最大余数法取整）';
const SRC76 = '<b>E76–E79</b> Hu, Kao &amp; Wu 2020, Fig.4–5 · BCSPS 北京 15 校 2006 级，2011 年第三波追踪 1,926 人 · SES 关联为加权估计 · 与第四章 E61 同属 BCSPS 体系，不算独立复制';

// waffle geometry
const WL = 190, WR = 1330, WY = 300, SP = 34;
const cellXY = (x0, k) => [x0 + (k % 10) * SP, WY + Math.floor(k / 10) * SP];
const yOf = (v) => 640 - v * 3.4; // slope-chart scale: 0% at 640, 100% at 300
const [aL, tL, oL] = cells([E.E51.advantaged[0], E.E51.workerFarmer[0], 100 - E.E51.advantaged[0] - E.E51.workerFarmer[0]]);
const [aR, tR, oR] = cells([E.E51.advantaged[1], E.E51.workerFarmer[1], 100 - E.E51.advantaged[1] - E.E51.workerFarmer[1]]);
const colAt = (k, a, o) => (k < a ? 'amber' : k < a + o ? '#B9B4AA' : 'teal');

export const offer = {
  id: 'offer', chapter: 'c1', speaker: 'M1', budget: 35, src: SRC51,
  beats: [
    { id: 'a1', dur: 3.0, note: '先看最直接的证据：北京大学 2017 届本科毕业生调查，有效问卷 1,417 份。左边是全体受访者的家庭职业构成：干部、管理和专业家庭占 69.7%，城市工薪和农业家庭占 18.6%。' },
    { id: 'a2', dur: 2.8, note: '右边换成“至少拿到一个海外 offer 的人”：优势家庭升到 86.5%，工农家庭降到 7.3%。同一所学校、同一届，offer 明显向优势家庭集中。' },
    { id: 'a3', dur: 1.8, note: '注意读法：这是构成比，两列各有各的分母，不能说成“优势家庭有 86.5% 拿到了 offer”。另外应答率是 46.1%，我们把它当作强线索，不当作全体北大学生的精确值。' },
  ],
  redline: '别说“86.5% 的精英家庭学生拿了 offer”，也别说“富家出国概率是农工的 N 倍”。',
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer'), Bk = h('div.layer');
    front.append(F); back.append(Bk);
    const st = slot(F, [
      ['a1', '先看同一所学校、<mark>同一届</mark>毕业生'],
      ['a2', '同一届北大毕业生，海外 offer 向<em>优势家庭</em>集中'],
    ]);
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: '北京大学 2017 届本科毕业生调查 · 有效问卷 <b>1,417</b> · 应答率 46.1%' });
    const lL = put(F, 'div.lbl.l', { x: WL - 14, y: 250, html: '全体受访者' });
    const lR = put(F, 'div.lbl.l', { x: WR - 14, y: 250, html: '获至少一个海外 offer 者' });
    const legend = put(F, 'div', { x: WL - 14, y: 652, html: '<span class="chip amber" style="font-size:16px">■ 干部 · 管理 · 专业家庭</span> <span class="chip teal" style="font-size:16px;margin-left:8px">■ 城市工薪 · 农业家庭</span> <span class="chip" style="font-size:16px;margin-left:8px;color:#8C877E">■ 其他</span>' });

    const wafL = dots.group('wafL', 100), wafR = dots.group('wafR', 100);
    const FL = form(100, (k) => { const [x, y] = cellXY(WL, k); return { x, y, r: 14, sq: 1, c: colAt(k, aL, oL) }; });
    const FR = form(100, (k) => { const [x, y] = cellXY(WR, k); return { x, y, r: 14, sq: 1, c: colAt(k, aR, oR) }; });
    wafL.key('a1', FL, { a: 0.45, b: 1, stagger: 0.6, order: 'index', view, arc: 0 }).key('f1', 'fade', { a: 0, b: 0.2 });
    wafR.key('a2', FL, { a: 0, b: 0.01, view })
      .key('a2', FR, { a: 0.05, b: 0.75, stagger: 0.5, order: 'index', view, arc: 120 })
      .key('f1', 'fade', { a: 0, b: 0.2 });

    // slope chart between the waffles
    const sv = svgLayer(F);
    const X1 = 690, X2 = 1140;
    const axis = line(sv, X1 - 20, 640, X2 + 20, 640, { stroke: C.rule, 'stroke-width': 2 });
    const la = path(sv, `M${X1},${yOf(69.7)} L${X2},${yOf(86.5)}`, { stroke: C.amber, 'stroke-width': 5, 'stroke-linecap': 'round' });
    const lt = path(sv, `M${X1},${yOf(18.6)} L${X2},${yOf(7.3)}`, { stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' });
    const num = (x, y, v, col, anchor) => put(F, 'div.num', { x, y, anchor, html: v.toFixed(1) + '%', style: `font-size:44px;color:${col}` });
    const nA1 = num(X1 - 18, yOf(69.7), 69.7, C.amberD, 'cr'), nT1 = num(X1 - 18, yOf(18.6), 18.6, C.tealD, 'cr');
    const nA2 = num(X2 + 18, yOf(86.5), 86.5, C.amberD, 'cl'), nT2 = num(X2 + 18, yOf(7.3), 7.3, C.tealD, 'cl');

    // honest-narrator notes
    const h1 = put(F, 'div.hand', { x: 1150, y: 730, html: '构成比 ≠ 拿到 offer 的概率' });
    const h2 = put(F, 'div.hand.s', { x: 1150, y: 784, html: '两列各自为分母：受访者 1,417 人 vs. 获 offer 者' });
    const h3 = put(F, 'div.hand.s.ink', { x: 176, y: 742, html: '应答率 46.1% → 当作强线索，不当作精确值' });
    const ar = arrow(svgLayer(F), 1300, 724, 1420, 652, { bend: -0.2 });

    return (T) => {
      const cam = camDiveIn(T, 'a1', 'offer', 6, 'top');
      view.m = cam.m; view.alpha = cam.a;
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kick, T.P('a1', 0.55, 0.9), exit, { blur: 0 });
      io(lL, T.P('a1', 0.5, 0.85), exit, { blur: 0 });
      io(legend, T.P('a1', 0.7, 1), exit, { blur: 0 });
      io(lR, T.P('a2', 0.1, 0.5), exit, { blur: 0 });
      const lp = T.P('a2', 0.35, 0.9, ease.inOut);
      [la, lt].forEach((e) => { draw(e, lp); e.style.visibility = lp > 0 ? 'visible' : 'hidden'; e.style.opacity = String(1 - exit); });
      axis.style.opacity = String(T.P('a2', 0.2, 0.5) * (1 - exit));
      io(nA1, T.P('a2', 0.25, 0.5), exit, { blur: 0, dx: 10, dy: 0 }); io(nT1, T.P('a2', 0.3, 0.55), exit, { blur: 0, dx: 10, dy: 0 });
      io(nA2, T.P('a2', 0.7, 0.95), exit, { blur: 0, dx: -10, dy: 0 }); io(nT2, T.P('a2', 0.75, 1), exit, { blur: 0, dx: -10, dy: 0 });
      if (!T.done('a2')) { count(nA2, T.P('a2', 0.6, 1), 69.7, 86.5, (v) => v.toFixed(1) + '%'); count(nT2, T.P('a2', 0.6, 1), 18.6, 7.3, (v) => v.toFixed(1) + '%'); }
      else { nA2.textContent = '86.5%'; nT2.textContent = '7.3%'; }
      wipe(h1, T.P('a3', 0.05, 0.45, ease.linear) * (1 - exit));
      wipe(h2, T.P('a3', 0.35, 0.75, ease.linear) * (1 - exit));
      wipe(h3, T.P('a3', 0.55, 1, ease.linear) * (1 - exit));
      ar.set(T.P('a3', 0.3, 0.55) * (1 - exit));
    };
  },
};

// ---- funnel ------------------------------------------------------------------
const N = E.E76.tracked, NA = E.E76.applied, NB = E.E76.admitted, NC = E.E76.enrolled;
const rr = rng(76);
const order = Array.from({ length: N }, (_, i) => i).sort(() => rr() - 0.5);
const stage = new Uint8Array(N); // 0 none, 1 applied, 2 admitted, 3 enrolled
order.slice(0, NA).forEach((i, k) => { stage[i] = k < NC ? 3 : k < NB ? 2 : 1; });
const GX = [780, 1120, 1460];
const block = (i) => { const c = i % 46, r = Math.floor(i / 46); return [150 + c * 10.6, 300 + r * 10.6]; };
const cluster = (x0, k) => { const c = k % 20, r = Math.floor(k / 20); return [x0 + c * 12.6, 400 + r * 12.6]; };

export const funnel = {
  id: 'funnel', chapter: 'c1', speaker: 'M1', budget: 45, src: SRC76,
  beats: [
    { id: 'f1', dur: 2.8, note: '第二组证据换成北京 15 所高校的追踪调查 BCSPS，2006 级，追踪到 1,926 人。每个点就是一个学生。' },
    { id: 'f2', dur: 2.8, note: '第一关：申请。1,926 人里有 277 人申请了海外研究生项目。研究者平衡了读研倾向之后，家庭社会经济地位越高，越可能申请——这一关的梯度是显著的。' },
    { id: 'f3', dur: 2.4, note: '第二关：录取。277 个申请者里，251 人至少拿到一个录取，占 90.6%。即使只看已经申请的人，家庭 SES 和获录取依然正相关。' },
    { id: 'f4', dur: 2.4, note: '第三关：入学。251 人里 216 人入学，占 86.1%。这一关没有检测到显著的家庭差异。' },
    { id: 'f5', dur: 2.6, note: '但“没测出来”不等于“没有影响”：样本只有 251 人，而且负担不起的人，很可能在申请之前就已经退出了。所以我们说：差距被前置到了申请和录取两关。' },
  ],
  redline: '别说“86.1% 的申请者入学了”（分母是获录取者，占申请者是 78.0%）；别说“拿到 offer 后家庭就不重要了”。',
  mount(ctx) {
    const { front, back, dots, view } = ctx;
    const F = h('div.layer');
    front.append(F);
    const st = slot(F, [
      ['f1', '换一组追踪数据：差距出现在<mark>哪一关</mark>？'],
      ['f5', '差距被<mark>前置</mark>到了申请与录取两关'],
    ]);
    const kick = put(F, 'div.kick', { x: 110, y: 196, html: '另一组数据 · BCSPS 北京 15 校 2006 级 · 2011 年追踪 <b>1,926</b> 人 · 一个点 = 一个学生' });
    const sv = svgLayer(F);
    const G = GX.map((x, j) => {
      const g = path(sv, `M${x},${290} L${x},${790}`, { stroke: C.ink, 'stroke-width': 3 });
      const name = put(F, 'div', { x, y: 238, anchor: 'tc', html: `<div style="font:700 32px/1 var(--serif);text-align:center">${['申请', '获录取', '入学'][j]}</div>` });
      const n = put(F, 'div', { x: x + 40, y: 300, html: '' });
      const tag = put(F, `div.chip.${j < 2 ? 'amber' : 'unk'}`, { x: x + 40, y: 800 - 0, html: j < 2 ? '家庭 SES ↑ 显著' : '未检出显著差异', style: 'font-size:17px' });
      return { g, name, n, tag };
    });
    G[0].n.innerHTML = `<div class="num" style="font-size:52px">277</div><div class="small" style="margin-top:6px">/ 1,926 人申请海外研究生项目</div>`;
    G[1].n.innerHTML = `<div class="num" style="font-size:52px">251</div><div class="small" style="margin-top:6px">/ 277 = <b>90.6%</b> 获录取</div>`;
    G[2].n.innerHTML = `<div class="num" style="font-size:52px">216</div><div class="small" style="margin-top:6px">/ 251 = <b>86.1%</b> 入学</div>`;
    G[1].tag.innerHTML = '家庭 SES ↑ 显著（申请者内部）';
    const hNs = put(F, 'div.hand', { x: 1420, y: 856, html: '不显著 ≠ 没影响（n = 251）' });
    const hPre = put(F, 'div.hand', { x: 150, y: 806, html: '负担不起的人，可能在申请前就退出' });
    const ill = put(F, 'div.chip.unk', { x: 150, y: 864, html: '示意：淡青色点不是数据', style: 'font-size:15px' });

    const coh = dots.group('cohort', N);
    const pos0 = form(N, (i) => {
      const tile = i % 200, k = tile % 100;
      const left = tile < 100;
      const x0 = left ? WL : WR;
      const [x, y] = cellXY(x0, k);
      const c = left ? colAt(k, aL, oL) : colAt(k, aR, oR);
      return { x: x + ((i * 7) % 19) - 9, y: y + ((i * 13) % 19) - 9, r: 2.6, c, a: 0.9 };
    });
    const LIGHT = '#CFC8BB';
    const fBlock = form(N, (i) => { const [x, y] = block(i); return { x, y, r: 3.4, c: '#394350' }; });
    const kA = [], kB = [], kC = [];
    const fA = form(N, (i) => {
      if (stage[i] >= 1) { const k = kA.push(i) - 1; const [x, y] = cluster(GX[0] + 40, k); return { x, y, r: 4, c: C.ink }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    // students who stop at a gate gather in a small block under it
    const stopIdx1 = order.slice(NB, NA), stopIdx2 = order.slice(NC, NB);
    const stopPos = (x0, k) => [x0 + (k % 14) * 12.6, 640 + Math.floor(k / 14) * 12.6];
    const fB = form(N, (i) => {
      if (stage[i] >= 2) { const k = kB.push(i) - 1; const [x, y] = cluster(GX[1] + 40, k); return { x, y, r: 4, c: C.ink }; }
      if (stage[i] === 1) { const [x, y] = stopPos(GX[0] + 40, stopIdx1.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    const fC = form(N, (i) => {
      if (stage[i] === 3) { const k = kC.push(i) - 1; const [x, y] = cluster(GX[2] + 40, k); return { x, y, r: 4, c: C.ink }; }
      if (stage[i] === 2) { const [x, y] = stopPos(GX[1] + 40, stopIdx2.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      if (stage[i] === 1) { const [x, y] = stopPos(GX[0] + 40, stopIdx1.indexOf(i)); return { x, y, r: 3.8, c: '#A9A296' }; }
      const [x, y] = block(i); return { x, y, r: 3.2, c: LIGHT };
    });
    const stopL = [put(F, 'div.small', { x: GX[0] + 40, y: 680, html: `未获录取 ${NA - NB}` }), put(F, 'div.small', { x: GX[1] + 40, y: 680, html: `获录取未入学 ${NB - NC}` })];
    const notL = put(F, 'div.small', { x: 150, y: 760, html: `未申请 ${(N - NA).toLocaleString('en-US')}` });
    coh.key('f1', pos0, { a: 0, b: 0.12, stagger: 0.2, view, arc: 0 })
      .key('f1', fBlock, { a: 0.12, b: 0.9, stagger: 0.55, order: 'x', view, arc: 80 })
      .key('f2', fA, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 40 })
      .key('f3', fB, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 30 })
      .key('f4', fC, { a: 0.05, b: 0.85, stagger: 0.5, order: 'x', view, arc: 30 });
    if (ctx.next) coh.key(ctx.next, 'fade', { a: 0.15, b: 0.55, stagger: 0.3 });
    // illustrative ghosts: students who never reach the first gate
    const ghost = dots.group('ghost', 40);
    const gr = rng(9);
    const gStart = form(40, (i) => ({ x: 600 + gr() * 40, y: 330 + i * 11, r: 4, c: 'teal', a: 0 }));
    const gMid = form(40, (i) => ({ x: 650 + (i % 5) * 18 + gr() * 6, y: 340 + Math.floor(i / 5) * 46 + gr() * 10, r: 4.2, c: 'teal', a: 0.85 }));
    const gGone = form(40, (i) => ({ x: 690 + (i % 5) * 14, y: 350 + Math.floor(i / 5) * 46, r: 3, c: 'teal', a: 0.22 }));
    ghost.key('f5', gStart, { a: 0, b: 0.01 }).key('f5', gMid, { a: 0.02, b: 0.45, stagger: 0.4, view }).key('f5', gGone, { a: 0.5, b: 1, stagger: 0.5, view, arc: 0 });
    if (ctx.next) ghost.key(ctx.next, 'fade', { a: 0, b: 0.3 });

    return (T) => {
      if (T.started(ctx.next)) { const c = camPullOut(T, ctx.next, 'apply', 5); view.m = c.m; view.alpha = c.a; }
      const exit = T.P(ctx.next, 0, 0.3);
      st(T, exit);
      io(kick, T.P('f1', 0.4, 0.8), exit, { blur: 0 });
      const steps = ['f2', 'f3', 'f4'];
      G.forEach((g, j) => {
        const p = T.P(steps[j], 0, 0.4, ease.inOut);
        draw(g.g, p); g.g.style.visibility = p > 0 ? 'visible' : 'hidden';
        io(g.name, T.P(steps[j], 0, 0.35), exit, { blur: 0, dy: -10 });
        io(g.n, T.P(steps[j], 0.55, 0.95), exit, { blur: 0, dx: -10, dy: 0 });
        io(g.tag, T.P(steps[j], 0.75, 1), exit, { blur: 0 });
      });
      io(stopL[0], T.P('f3', 0.6, 0.9), exit, { blur: 0 }); io(stopL[1], T.P('f4', 0.6, 0.9), exit, { blur: 0 });
      io(notL, T.P('f2', 0.7, 1), exit, { blur: 0 });
      wipe(hNs, T.P('f5', 0.55, 0.9, ease.linear) * (1 - exit));
      wipe(hPre, T.P('f5', 0.2, 0.6, ease.linear) * (1 - exit));
      io(ill, T.P('f5', 0.4, 0.7), exit, { blur: 0 });
    };
  },
};
