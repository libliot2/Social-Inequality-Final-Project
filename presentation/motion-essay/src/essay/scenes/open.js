// 序章 · 冷开场：李华（虚构）的作文题 → 现实里的“李华”：S 同学（C028）→ 岔路 → 拉远成人流与片名 → 起跑线裂成台阶
import {
  h, s, put, svgLayer, rise, fade, wipe, type, typeRich, stamp, hls, io, draw, path, line, arrow,
  C, ease, clamp, lerp, smooth, I, compose, lerpView, css, form, rng, win, L, EN,
} from './kit.js';
import { GROUP } from '../team.js';

// ---- the crowd: 320 students, colour = family background (illustrative) ----
export const CROWD = 320;
const cr = rng(7);
export const crowdCol = Array.from({ length: CROWD }, (_, i) => (i === 0 ? 'ink' : cr() < 0.44 ? 'amber' : cr() < 0.55 ? 'teal' : 'ink'));
// resource score used to sort the illustrative stairs (amber high, teal low)
export const crowdScore = crowdCol.map((c, i) => (i === 0 ? 0.5 : ({ amber: 0.68, teal: 0.3, ink: 0.5 })[c] + (cr() - 0.5) * 0.5));
const rank = crowdScore.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
export const crowdStep = new Array(CROWD);
rank.forEach((idx, k) => { crowdStep[idx] = Math.floor((k / CROWD) * 5); });

// stairs geometry shared with the finale
export function stairsForm(x0, base, stepW = 178, rise_ = 70, { flat = false, alpha = 1 } = {}) {
  const slot = new Array(5).fill(0);
  return form(CROWD, (i) => {
    const st = crowdStep[i];
    const k = slot[st]++;
    const col = k % 16, row = Math.floor(k / 16);
    const sy = base - (flat ? 0 : st * rise_);
    return { x: x0 + st * stepW + 8 + col * 10.5, y: sy - 9 - row * 11, r: 4.2, c: crowdCol[i], a: alpha };
  });
}
export const stairsPath = (x0, base, stepW = 178, rise_ = 70) => {
  let d = `M${x0 - 30},${base}`;
  for (let j = 0; j < 5; j++) { const y = base - j * rise_; d += ` L${x0 + j * stepW},${y} L${x0 + (j + 1) * stepW - 6},${y}`; if (j < 4) d += ` L${x0 + (j + 1) * stepW - 6},${y - rise_}`; }
  return d;
};

const SRC_C028 = L('<b>C028</b> · 华中科技大学 OEI&SES 飞跃手册（2020 版）§1.4 pp.20–21 · 本人自述，说明机制，不代表比例', '<b>C028</b> · HUST OEI &amp; SES Study-Abroad Handbook (2020) §1.4 pp.20–21 · his own account; shows a mechanism, not a proportion');

export default {
  id: 'open', chapter: 'pro', speaker: 'M1', budget: 55,
  beats: [
    { id: 'o0', dur: 1.6, hud: false, note: L('（全黑，一个光点）大家好，我们是第六组。先请出一位老朋友。', '(Dark screen, one light.) Hello, we are Group 6. First, an old friend.') },
    { id: 'oL', dur: 3.0, hud: false, pdf: true, src: L('李华：高考英语书面表达题里的常客，虚构人物，不设案例号；本片用他串联叙事，所有证据另有出处', 'Li Hua: the stock name in Chinese English-exam writing prompts; fictional, no case number. He threads the story; all evidence has its own source'), note: L('李华。考过高考英语的都给他写过信——“假如你是李华”。这次，他自己想出国读研了。李华是虚构的，证据全是真的。', 'Meet Li Hua: every Chinese English exam says “Suppose you are Li Hua”, and he is always writing to a foreign pen pal. Now he wants to study abroad himself. He is fictional; our evidence is real.') },
    { id: 'o1', dur: 2.6, src: SRC_C028, note: L('现实里的“李华”之一：手册里的 S 同学，华科光电本科，专业约前 10%，考过语言，交换过一学期——按标准答案，他准备好了。', 'One real Li Hua is “S”, from a student handbook: an optoelectronics student at HUST, top 10% of his major, language test done, a semester abroad. By the textbook, he was ready.') },
    { id: 'o2', dur: 3.4, src: SRC_C028, note: L('但在岔路口，他放弃了出国。他列出的重要理由之一，是不想让家里承担较大费用；他也比较了科研和读博前景，最后拿了本校推免。', 'But at the fork he stayed. One main reason he gave: not wanting his family to bear a large cost. He also weighed research and PhD prospects, and took a home-school master’s place.') },
    { id: 'o3', dur: 2.0, pdf: true, src: SRC_C028, note: L('他是否正式申请、家庭收入多少，都是 unknown。个案不证明比例，只引出问题：成绩够了，家庭还起作用吗？', 'Whether he applied and what his family earns are unknown. One case proves no proportion; it only raises the question: when grades are enough, does family still matter?') },
    { id: 'o4', dur: 3.6, hud: false, pdf: true, note: L('（片名）S 只是穿过这扇门的人群中的一个。我们的题目：门后的台阶。', '(Title) S is one face in the crowd walking through this gate. Our title: Steps Behind the Gate.') },
    { id: 'o5', dur: 2.8, src: L('示意图：点的颜色代表家庭背景（琥珀 = 优势家庭，青蓝 = 工农家庭，墨色 = 其他 / 未分类）；台阶高度不是数据，下面逐章用证据检验', 'Illustration: dot colour = family background (amber = advantaged, teal = worker or farmer families, ink = other / unclassified). Step heights are not data; each chapter tests this with evidence'), note: L('一句话预告：同一扇校门之后，大家并不站在同一级台阶上。下面用数据检验。', 'Our claim in one line: behind the same gate, students do not stand on the same step. Now, the data.') },
  ],
  redline: L('别说“他因为穷才没出国”：家庭收入 unknown，只能说“他把家庭费用列为重要理由之一”。李华是虚构的，不能当证据。台阶是示意，不是数据。', 'Do not say “he stayed because he was poor”: family income is unknown; say he listed family cost as one main reason. Li Hua is fictional, never evidence. The steps are an illustration, not data.'),
  mount(ctx) {
    const { back, front, over, dots, night } = ctx;
    // ---------------- A: close-up world (panned), plus fixed overlays
    const aB = h('div.layer'), aF = h('div.layer'), aO = h('div.layer'), aFix = h('div.layer');
    back.append(aB); front.append(aF, aFix); over.append(aO);
    const roadSvg = svgLayer(aB, 2600, 1080);
    roadSvg.setAttribute('width', 2600); roadSvg.setAttribute('viewBox', '0 0 2600 1080');
    const FORK = 1700;
    const road = path(roadSvg, `M-200,700 L${FORK},700`, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const roadBand = line(roadSvg, -200, 700, FORK, 700, { stroke: '#E2D9C6', 'stroke-width': 30, 'stroke-linecap': 'round' });
    roadSvg.insertBefore(roadBand, road);
    const upD = `M${FORK},700 C${FORK + 180},700 ${FORK + 260},470 ${FORK + 460},470 L2380,470`;
    const loD = `M${FORK},700 C${FORK + 180},700 ${FORK + 260},900 ${FORK + 460},900 L2380,900`;
    const up = path(roadSvg, upD, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const lo = path(roadSvg, loD, { stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' });
    const upDash = path(roadSvg, upD, { stroke: C.paper, 'stroke-width': 6, 'stroke-dasharray': '0.012 0.012', opacity: 0 });
    const upLbl = put(aF, 'div.st.m', { x: 2400, y: 470, anchor: 'cl', html: L('海外深造', 'Study abroad') });
    const loLbl = put(aF, 'div.st.m', { x: 2400, y: 900, anchor: 'cl', html: L('本校推免 <span class="lbl" style="font-weight:400">· 光学工程硕士</span>', 'Home-school place<br><span class="lbl" style="font-weight:400">recommended master’s · optical engineering</span>') });

    // identity + credentials
    const kick = put(aF, 'div.kick', { x: 500, y: 330, html: 'CASE FILE · <b>C028</b>' });
    const who = put(aF, 'div', { x: 500, y: 360, html: L('<div class="st xl">S 同学</div><div class="lbl l" style="margin-top:6px">华中科技大学 · 光电本科</div>', '<div class="st xl">Student S</div><div class="lbl l" style="margin-top:6px">HUST · optoelectronics undergraduate</div>') });
    const CREDS = L(['专业加权排名约<b class="hl" style="--hl:0%;background-image:linear-gradient(#F7E27A,#F7E27A)"> 前 10% </b>', '参加过语言考试', '海外交流一学期'],
      ['Ranked about <b class="hl" style="--hl:0%;background-image:linear-gradient(#F7E27A,#F7E27A)"> top 10% </b> of his major', 'Language test taken', 'One semester on exchange abroad']);
    const creds = CREDS.map((c, i) => put(aF, 'div.chip', { x: 1060, y: 360 + i * 78, html: `<span style="display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#17202B;color:#F3EEE4;font:700 16px/1 var(--num)">✓</span>${c}`, style: 'font-size:26px;padding:12px 22px 12px 12px;transform-origin:0 50%' }));
    const credPos = creds.map((_, i) => [1060, 360 + i * 78]);

    // S: lives in the "over" layer so it can glow on the dark opening
    const S = put(aO, 'div', { x: 560, y: 700, anchor: 'cc', html: '<i></i><b></b><span>S</span>' });
    S.style.cssText += ';width:22px;height:22px';
    S.innerHTML = '<i style="position:absolute;inset:-26px;border-radius:50%;background:radial-gradient(circle,rgba(240,185,90,.55),rgba(240,185,90,0) 70%)"></i><b style="position:absolute;inset:0;border-radius:50%;background:#F0B95A"></b><em style="position:absolute;inset:-10px;border-radius:50%;border:2.5px solid #17202B;opacity:0"></em><span style="position:absolute;left:50%;top:-44px;transform:translateX(-50%);font:500 20px/1 var(--mono);color:#17202B;opacity:0">S</span>';
    const [Sglow, Sdot, Sring, Stag] = S.children;
    const o0txt = put(aO, 'div', { x: 64, y: 44, html: `<span style="font:500 15px/1 var(--mono);letter-spacing:.2em;color:rgba(243,238,228,.55)">UCUG3801 · ${L(GROUP.no + ' · ', '')}${GROUP.en.toUpperCase()}</span>` });

    // oL: Li Hua's exam prompt, lit on the dark stage (fictional framing device)
    const LH = h('div.layer');
    over.append(LH);
    const lhK = put(LH, 'div', { x: 1210, y: 226, anchor: 'tc', html: `<div style="font:500 16px/1 var(--mono);letter-spacing:.22em;color:#F0B95A;text-align:center">${L('全中国最有名的同学', 'THE MOST FAMOUS STUDENT IN CHINA')}</div>` });
    const paper = put(LH, 'div', { x: 800, y: 270, w: 820, h: 470, rot: -1.4, style: 'background:#FBF7EC;border-radius:4px;box-shadow:0 40px 90px -30px rgba(0,0,0,.75),0 0 0 1px rgba(255,255,255,.04);background-image:repeating-linear-gradient(transparent 0 47px,rgba(120,150,190,.22) 47px 48px);background-position:0 150px' });
    paper.innerHTML = `<div style="padding:30px 46px">
      <div style="display:flex;justify-content:space-between;align-items:baseline;font:500 15px/1 var(--mono);letter-spacing:.14em;color:#8C877E"><span>${L('第二节　书面表达（满分 25 分）', 'SECTION 2 · WRITING (25 POINTS)')}</span><span>UCUG3801 · ${GROUP.en}</span></div>
      <div class="pq" style="font:500 ${EN ? 27 : 30}px/1.6 var(--serif);color:#17202B;margin-top:26px">${L('假如你是<u style="text-decoration-color:#B4412E;text-underline-offset:6px">李华</u>，刚刚考进一所精英大学。你的外国笔友 Peter 来信，问你毕业后要不要去他的国家读研。请给他回信。', 'Suppose you are <u style="text-decoration-color:#B4412E;text-underline-offset:6px">Li Hua</u>. You have just entered an elite university. Your pen pal Peter writes to ask whether you will come to his country for graduate school. Write him a reply.')}</div>
      <div style="font:400 18px/1 var(--sans);color:#6A7380;margin-top:18px">${L('注意：词数 80 左右。', 'Note: about 80 words.')}</div></div>`;
    const pq = paper.querySelector('.pq');
    const lhHand = put(LH, 'div.hand', { x: 836, y: 776, rot: -2, html: L('李华：给 Peter 写了十几年信，这次想自己去一趟。', 'Li Hua: “Years of letters to Peter. This time I’d like to go myself.”'), style: 'color:#F0B95A' });
    const lhStamp = put(LH, 'div.stamp', { x: 1430, y: 640, html: L('虚构人物<small>FICTIONAL · 不作证据</small>', 'FICTIONAL<small>NOT EVIDENCE</small>') });

    // hand notes at the fork
    const hand1 = put(aF, 'div.hand', { x: FORK + 30, y: 300, html: L('“不想让家里承担较大的费用”', '“I didn’t want my family to bear a large cost”') });
    const hand1b = put(aF, 'div.small', { x: FORK + 34, y: 352, html: L('本人列出的重要理由之一（大意）', 'one of the main reasons he listed (paraphrased)') });
    const hand2 = put(aF, 'div.hand.s.ink', { x: FORK + 30, y: 392, html: L('也比较了：科研经历 · 带奖博士预期 · 国内外硕士性价比', 'also weighed: research record · funded-PhD odds · value of a master’s at home') });
    const arrSvg = svgLayer(aF, 2600, 1080);
    const arr = arrow(arrSvg, FORK + 60, 440, FORK + 8, 660, { bend: 0.2 });

    // fixed overlays for o3
    const file = put(aFix, 'div.file', { x: 140, y: 230, w: 860, h: 430 });
    file.innerHTML = `<div class="tape" style="left:360px;top:-16px;transform:rotate(-3deg)"></div>
      <div style="padding:34px 40px">
        <div class="fh">${L('CASE FILE · C028 · 华中科技大学 OEI&SES 飞跃手册（2020）§1.4', 'CASE FILE · C028 · HUST OEI &amp; SES HANDBOOK (2020) §1.4')}</div>
        <div class="fl" style="margin-top:26px">
          <span>${L('已知', 'KNOWN')}</span><div>${L('光电本科 · 专业加权约前 10% · 参加过语言考试 · 海外交流一学期 · 获本校光学工程硕士推免', 'Optoelectronics BSc · top ~10% of major · language test · one semester abroad · recommended master’s place at home')}</div>
          <span>${L('本人陈述', 'OWN ACCOUNT')}</span><div>${L('把“避免家庭承担较大费用”列为放弃海外深造的重要理由之一', 'Listed “sparing my family a large cost” as one main reason for not going abroad')}</div>
          <span>${L('是否正式申请', 'APPLIED?')}</span><div style="height:52px"></div>
          <span>${L('家庭收入资产', 'FAMILY MEANS')}</span><div style="height:52px"></div>
        </div></div>`;
    const st1 = put(file, 'div.stamp.grey', { x: 230, y: 268, html: 'UNKNOWN' });
    const st2 = put(file, 'div.stamp.grey', { x: 230, y: 336, html: 'UNKNOWN' });
    const q3 = put(aFix, 'div.st.l', { x: 1080, y: 300, w: 720, html: L('成绩够了，<mark>家庭背景</mark>还会起作用吗？', 'Grades were enough. Does <mark>family background</mark> still matter?') });
    const q3n = put(aFix, 'div.hand.s.ink', { x: 150, y: 690, html: L('个案只说明机制，不代表比例', 'one case shows a mechanism, not a proportion') });

    // ---------------- B: wide shot (crowd, gate, title, stairs)
    const bB = h('div.layer'), bF = h('div.layer');
    back.append(bB); front.append(bF);
    const gSvg = svgLayer(bB);
    const GX = 700;
    const ground = line(gSvg, 0, 900, 1920, 900, { stroke: C.rule, 'stroke-width': 2 });
    const gate = s('g', { fill: C.ink }, [
      s('path', { d: `M${GX - 170},${470} L${GX + 170},${470} L${GX + 140},${430} L${GX - 140},${430}Z` }),
      s('rect', { x: GX - 150, y: 478, width: 300, height: 22 }),
      s('rect', { x: GX - 120, y: 506, width: 34, height: 394 }),
      s('rect', { x: GX + 86, y: 506, width: 34, height: 394 }),
    ]);
    gSvg.append(gate);
    const stairs = path(gSvg, stairsPath(890, 860), { stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' });
    const lineStart = line(gSvg, 870, 860, 1790, 860, { stroke: C.ink, 'stroke-width': 3 });
    const title = put(bF, 'div', { x: 960, y: 92, anchor: 'tc', html: L(`<div style="font:900 156px/1 var(--serif);letter-spacing:.06em;text-align:center">门后的台阶</div>`, `<div style="font:900 118px/1 var(--serif);letter-spacing:-.01em;text-align:center">Steps Behind the Gate</div>`) });
    const sub = put(bF, 'div', { x: 960, y: 250, anchor: 'tc', w: 1600, html: L('<div style="font:500 34px/1.3 var(--sans);text-align:center;color:#394350">进了精英大学，出国深造的起跑线就拉平了吗？</div>', '<div style="font:500 32px/1.3 var(--sans);text-align:center;color:#394350">Once you are in an elite university, is the starting line for study abroad level?</div>') });
    const en = put(bF, 'div.kick', { x: 960, y: 322, anchor: 'tc', html: L('Does getting into an elite university level the playing field? — Family background &amp; overseas postgraduate access', '门后的台阶 · Family background and access to overseas postgraduate study'), style: 'letter-spacing:.08em;text-transform:none;font-size:17px' });
    const grp = put(bF, 'div.chip.ink', { x: 960, y: 368, anchor: 'tc', html: `${GROUP.no} · ${GROUP.course}`, style: 'font-size:17px' });
    const stmt = put(bF, 'div.st.xl', { x: 960, y: 150, anchor: 'tc', html: L('同一扇校门 <mark>≠</mark> 同一级台阶', 'Same gate <mark>≠</mark> same step'), style: 'white-space:nowrap' });
    const lineLbl = put(bF, 'div.lbl', { x: 880, y: 880, html: L('门后：同一条起跑线？', 'Behind the gate: one starting line?') });
    const ill = put(bF, 'div.chip.unk', { x: 1790, y: 930, anchor: 'tr', html: L('示意 · 不是数据 · 下面逐章检验', 'Illustration · not data · tested chapter by chapter'), style: 'font-size:16px' });

    // ---------------- crowd dots
    const viewB = { m: I };
    const crowd = dots.group('crowd', 320);
    const r0 = rng(11);
    const river = form(CROWD, (i) => {
      if (i === 0) return { x: 520, y: 760, r: 5.5, c: 'ink', ring: 1 };
      const u = r0(), v = r0();
      return { x: -60 + u * 700, y: 760 + (v - 0.5) * 250 * (0.45 + 0.55 * (1 - u)), r: 5, c: crowdCol[i] };
    });
    const r1 = rng(12);
    const lineF = form(CROWD, (i) => {
      const col = i % 40, row = Math.floor(i / 40);
      return { x: 900 + col * 22 + (r1() - 0.5) * 3, y: 848 - row * 14, r: 4.6, c: crowdCol[i], ring: i === 0 ? 0.6 : 0 };
    });
    crowd.key('o4', river, { a: 0.0, b: 0.3, stagger: 0.6, view: viewB, arc: 0 })
      .key('o5', lineF, { a: 0, b: 0.48, stagger: 0.55, order: '-x', view: viewB, arc: 60 })
      .key('o5', stairsForm(890, 860), { a: 0.52, b: 1, stagger: 0.4, order: 'x', view: viewB, arc: 20 });

    // S world path
    const SPATH = (u, v) => {
      if (v <= 0) return [lerp(560, FORK, u), 700];
      const t = v, w = 1 - t;
      const P = [[FORK, 700], [FORK + 180, 700], [FORK + 260, 900], [FORK + 460, 900]];
      return [w ** 3 * P[0][0] + 3 * w * w * t * P[1][0] + 3 * w * t * t * P[2][0] + t ** 3 * P[3][0], w ** 3 * P[0][1] + 3 * w * w * t * P[1][1] + 3 * w * t * t * P[2][1] + t ** 3 * P[3][1]];
    };
    const S_END_SCREEN = [FORK + 460 - 1080, 900];
    const A_END = { a: 0.2, e: 520 - 0.2 * S_END_SCREEN[0], f: 760 - 0.2 * S_END_SCREEN[1] };
    const M_B = { a: 5, e: -A_END.e * 5, f: -A_END.f * 5 };

    return (T) => {
      // ---------- night / iris
      const irisP = T.P('o1', 0, 0.62, ease.inOut);
      if (!T.done('o1')) night.set({ a: 1, x: 560, y: 700, r: irisP * 2300 });
      fade(o0txt, T.P('o0', 0.3, 1) * (1 - T.P('o1', 0, 0.3)));
      const lhOut = T.P('o1', 0, 0.35, ease.inOut);
      LH.style.opacity = String(1 - lhOut);
      LH.style.transform = lhOut ? `translate(${-120 * lhOut}px,${-60 * lhOut}px) scale(${1 - 0.08 * lhOut})` : '';
      LH.style.visibility = T.started('oL') && lhOut < 1 ? 'visible' : 'hidden';
      io(lhK, T.P('oL', 0.05, 0.3), 0, { blur: 0, dy: 10 });
      io(paper, T.P('oL', 0.08, 0.42), 0, { dy: 70, blur: 6 });
      typeRich(pq, T.P('oL', 0.3, 0.8, ease.linear));
      wipe(lhHand, T.P('oL', 0.78, 0.97, ease.linear));
      stamp(lhStamp, T.P('oL', 0.84, 1), -9);

      // ---------- S walk + camera pan
      const walk = T.P('o2', 0.02, 0.5, ease.inOut);
      const turn = T.P('o2', 0.66, 1, ease.inOut);
      const [sx, sy] = SPATH(walk, turn);
      const pan = -1080 * T.P('o2', 0.04, 0.64, ease.inOut);
      const panT = `translate(${pan}px,0)`;
      aB.style.transform = aF.style.transform = aO.style.transform = panT;
      S.style.left = sx + 'px'; S.style.top = sy + 'px';
      const lit = T.P('o1', 0.2, 0.7);
      fade(S, T.P('o0', 0, 0.6));
      Sglow.style.opacity = String(1 - lit);
      Sdot.style.background = lit > 0 ? (lit < 1 ? `rgb(${Math.round(lerp(240, 23, lit))},${Math.round(lerp(185, 32, lit))},${Math.round(lerp(90, 43, lit))})` : C.ink) : '#F0B95A';
      Sring.style.opacity = String(lit);
      Stag.style.opacity = String(T.P('o1', 0.5, 0.9) * (1 - T.P('o4', 0, 0.2)));

      // ---------- close-up content
      const roadOn = T.P('o1', 0.35, 0.9, ease.inOut);
      draw(road, roadOn); roadBand.style.opacity = String(roadOn);
      [road, roadBand].forEach((e) => { e.style.visibility = roadOn > 0 ? 'visible' : 'hidden'; });
      const forkOn = T.P('o2', 0.3, 0.6, ease.inOut);
      draw(up, forkOn); draw(lo, forkOn);
      up.style.visibility = lo.style.visibility = forkOn > 0 ? 'visible' : 'hidden';
      const choose = T.P('o2', 0.7, 1);
      up.style.stroke = choose > 0 ? `rgba(23,32,43,${lerp(1, 0.28, choose)})` : C.ink;
      upDash.setAttribute('opacity', String(choose));
      rise(upLbl, T.P('o2', 0.45, 0.75), { dx: 20, dy: 0 });
      upLbl.style.opacity = String(T.P('o2', 0.45, 0.75) * lerp(1, 0.35, choose));
      rise(loLbl, T.P('o2', 0.5, 0.8), { dx: 20, dy: 0 });

      const credOut = T.P('o2', 0, 0.3);
      io(kick, T.P('o1', 0.3, 0.7), credOut, { dy: 10, blur: 0 });
      io(who, T.P('o1', 0.38, 0.85), credOut);
      const dock = T.P('o2', 0.0, 0.42, ease.inOut);
      creds.forEach((c, i) => {
        const p = T.P('o1', 0.55 + i * 0.12, 0.8 + i * 0.07);
        if (!p) { c.style.visibility = 'hidden'; return; }
        c.style.visibility = 'visible';
        const tx = lerp(credPos[i][0], sx + 34, dock), ty = lerp(credPos[i][1], sy - 178 + i * 40, dock);
        c.style.left = tx + 'px'; c.style.top = ty + 'px';
        const sc = lerp(1, 0.56, dock) * lerp(1.4, 1, ease.spring(p));
        c.style.opacity = String(clamp(p * 3) * (1 - T.P('o3', 0, 0.4) * 0.75));
        c.style.transform = `scale(${sc})`;
        const hlEl = c.querySelector('.hl'); if (hlEl) hlEl.style.setProperty('--hl', (T.P('o1', 0.85, 1) * 100) + '%');
      });
      wipe(hand1, T.P('o2', 0.5, 0.68, ease.linear));
      fade(hand1b, T.P('o2', 0.62, 0.75));
      wipe(hand2, T.P('o2', 0.6, 0.8, ease.linear));
      arr.set(T.P('o2', 0.55, 0.7));

      // ---------- o3 overlays + dim
      const dim = T.P('o3', 0, 0.5);
      const zout = T.P('o4', 0, 0.22);
      [aB, aF].forEach((e) => { e.style.opacity = String(lerp(1, 0.2, dim)); });
      [hand1, hand1b, hand2].forEach((e) => { if (dim) e.style.opacity = String(lerp(1, 0.2, dim)); });
      io(file, T.P('o3', 0.05, 0.6), zout, { dx: -40, dy: 0 });
      stamp(st1, T.P('o3', 0.45, 0.75)); stamp(st2, T.P('o3', 0.55, 0.85), -4);
      io(q3, T.P('o3', 0.3, 0.85), zout, { dy: 24 });
      hls(q3, T.P('o3', 0.7, 1));
      io(q3n, T.P('o3', 0.6, 1), zout);

      // ---------- o4 zoom out: A shrinks into the crowd, B (wide shot) zooms in
      const zq = T.P('o4', 0, 0.78, ease.inOut);
      const A = lerpView(I, A_END, zq);
      const Am = css(A);
      [aB, aF, aO].forEach((e) => { e.style.transformOrigin = '0 0'; });
      aB.style.transform = aF.style.transform = aO.style.transform = `${Am} ${panT}`;
      const aAlpha = 1 - T.P('o4', 0.32, 0.7);
      aO.style.opacity = String(aAlpha);
      if (T.started('o4')) { aB.style.opacity = String(0.2 * aAlpha); aF.style.opacity = String(0.2 * aAlpha); }
      viewB.m = compose(A, M_B);
      const bShow = T.P('o4', 0.1, 0.5);
      bB.style.transform = bF.style.transform = css(viewB.m);
      bB.style.opacity = String(bShow);
      bB.style.visibility = bShow > 0 ? 'visible' : 'hidden';

      // title then statement
      const tOut = T.P('o5', 0, 0.25);
      io(title, T.P('o4', 0.62, 0.95), tOut, { dy: 30, blur: 10 });
      io(sub, T.P('o4', 0.72, 1), tOut);
      io(en, T.P('o4', 0.78, 1), tOut, { blur: 0 });
      io(grp, T.P('o4', 0.82, 1), tOut, { blur: 0 });
      const exit = T.P(ctx.next, 0, 0.4);
      io(stmt, T.P('o5', 0.5, 0.9), exit, { dy: 24 });
      hls(stmt, T.P('o5', 0.75, 1));
      io(lineLbl, T.P('o5', 0.2, 0.45) * (1 - T.P('o5', 0.5, 0.65)), 0, { blur: 0 });
      io(ill, T.P('o5', 0.75, 1), exit, { blur: 0 });
      const lp = T.P('o5', 0.12, 0.45) * (1 - T.P('o5', 0.5, 0.6));
      lineStart.style.opacity = String(lp);
      draw(stairs, T.P('o5', 0.5, 0.95, ease.inOut));
      stairs.style.visibility = T.started('o5') ? 'visible' : 'hidden';
      stairs.style.opacity = String(1 - exit);
      gate.style.opacity = String(1 - exit);
      ground.style.opacity = String(1 - exit);
    };
  },
};
