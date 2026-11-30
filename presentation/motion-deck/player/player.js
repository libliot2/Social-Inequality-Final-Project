// Live player for the MotionHarness deck. It runs the same scene code as the
// video export and, on each click, plays project time from one stop to the next.
//   index.html              audience view
//   index.html?presenter    presenter view (opened with P)
//   index.html?embed        static preview used inside the presenter view
import { createDeck, TIMELINE, HOLD } from '../src/deck/deck.js';
import { SLIDES, SECTIONS } from '../src/deck/slides/index.js';
import { QA } from '../src/deck/qa.js';

const qs = new URLSearchParams(location.search);
const MODE = qs.has('presenter') ? 'presenter' : qs.has('embed') ? 'embed' : 'main';
document.documentElement.dataset.mode = MODE;
const STOPS = TIMELINE.stops;
const LAST = STOPS.length - 1;
const $ = (id) => document.getElementById(id);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* ignore */ } return null; };

/* ------------------------------------------------------------------ stage */
const stage = $('stage');
let deck = null;
if (MODE !== 'presenter') {
  const fitScale = Math.min(innerWidth / 1920, innerHeight / 1080);
  deck = createDeck(stage, { pixelRatio: Math.min(3, Math.max(1, (devicePixelRatio || 1) * Math.max(1, fitScale))) });
}
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(${(innerWidth - 1920 * s) / 2}px,${(innerHeight - 1080 * s) / 2}px) scale(${s})`;
}
addEventListener('resize', fit);
fit();

/* ------------------------------------------------------------------ state */
let cur = 0;          // stop index
let t = STOPS[0].t;   // current project time
let anim = null;      // {from, to, start}

function render(time) { t = time; if (deck) deck.render(time); }

function startTimeFor(k) {
  // where playback begins when moving from stop k-1 to stop k
  const s = STOPS[k];
  const prev = STOPS[k - 1];
  if (prev && prev.slide === s.slide) return prev.t + HOLD;     // identical frame to prev stop
  return TIMELINE.slides[s.slide].start;                         // new slide starts from its first frame
}

function tick(now) {
  if (!anim) return;
  const tt = Math.min(anim.to, anim.from + (now - anim.start) / 1000);
  render(tt);
  if (tt >= anim.to) { anim = null; return; }
  requestAnimationFrame(tick);
}

function goStop(k, { play = false, silent = false } = {}) {
  k = Math.max(0, Math.min(LAST, k));
  if (anim) { anim = null; render(STOPS[cur].t); }
  const playable = play && k === cur + 1 && MODE === 'main';
  cur = k;
  if (playable) {
    anim = { from: startTimeFor(k), to: STOPS[k].t, start: performance.now() };
    render(anim.from);
    requestAnimationFrame(tick);
  } else render(STOPS[k].t);
  if (MODE === 'main') {
    const h = `#/${STOPS[k].slide + 1}/${STOPS[k].step}`;
    if (location.hash !== h) history.replaceState(null, '', h);
  }
  if (!silent) broadcast();
  document.dispatchEvent(new CustomEvent('deck:change'));
}
const next = () => goStop(cur + 1, { play: true });
const prev = () => goStop(cur - 1);
const stopOf = (slide, step) => STOPS.findIndex((s) => s.slide === slide && s.step === step);

function fromHash() {
  const m = location.hash.match(/^#\/(\d+)(?:\/(\d+))?/);
  if (!m) return 0;
  const k = stopOf(+m[1] - 1, +(m[2] || 0));
  return k < 0 ? 0 : k;
}

/* ------------------------------------------------------------------ messaging */
let presenterWin = null;
const post = (w, msg) => { try { if (w && !w.closed) w.postMessage(msg, '*'); } catch (e) { /* ignore */ } };
function broadcast() {
  const msg = { type: 'deck:state', k: cur };
  if (MODE === 'main') post(presenterWin, msg);
  if (MODE === 'presenter') post(window.opener, msg);
}
addEventListener('message', (e) => {
  const d = e.data;
  if (!d || typeof d.type !== 'string' || !d.type.startsWith('deck:')) return;
  if (d.type === 'deck:state') goStop(d.k, { play: MODE === 'main' && d.k === cur + 1, silent: true });
  else if (d.type === 'deck:goto') goStop(d.k, { silent: true });
  else if (d.type === 'deck:hello' && MODE === 'main') { presenterWin = e.source; post(presenterWin, { type: 'deck:ack' }); post(presenterWin, { type: 'deck:state', k: cur }); }
  else if (d.type === 'deck:black' && MODE === 'main') setBlack(d.on);
});

/* ------------------------------------------------------------------ chrome */
let toastT = 0;
function toast(msg, ms = 1800) { const el = $('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); }
let black = false;
function setBlack(on) { black = on; $('black').classList.toggle('on', on); }
function openPresenter() {
  const base = location.href.split('#')[0].split('?')[0];
  presenterWin = open(`${base}?presenter#/${STOPS[cur].slide + 1}/${STOPS[cur].step}`, 'deck-presenter', 'width=1500,height=940');
  if (!presenterWin) toast('弹窗被拦截：请允许弹出窗口后再按 P', 3500);
}

let typed = '', typedT = 0;
addEventListener('keydown', (e) => {
  if (MODE === 'embed') return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) return;
  const k = e.key;
  if (/^[0-9]$/.test(k)) { typed += k; clearTimeout(typedT); typedT = setTimeout(() => { typed = ''; }, 2000); toast(`跳到第 ${typed} 页 · 回车确认`); return; }
  if (k === 'Enter' && typed) { const s = stopOf(+typed - 1, 0); typed = ''; if (s >= 0) goStop(s); e.preventDefault(); return; }
  typed = '';
  let handled = true;
  switch (k) {
    case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': case 'Enter': case 'n': next(); break;
    case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': prev(); break;
    case 'Home': goStop(0); break;
    case 'End': goStop(stopOf(SLIDES.findIndex((x) => x.id === 's17'), SLIDES.find((x) => x.id === 's17').steps.length - 1)); break;
    case 'f': case 'F': if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}); else document.exitFullscreen?.(); break;
    case 'b': case 'B': case '.': if (MODE === 'presenter') { black = !black; post(window.opener, { type: 'deck:black', on: black }); } else setBlack(!black); break;
    case 'p': case 'P': if (MODE === 'main') openPresenter(); else handled = false; break;
    case '?': case 'h': case 'H': $('help').classList.toggle('on'); break;
    case 'Escape': $('help').classList.remove('on'); handled = false; break;
    default: handled = false;
  }
  if (handled) e.preventDefault();
  else if (MODE === 'presenter' && presenterKey) presenterKey(e);
});
let tx = null;
addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 60) (dx < 0 ? next : prev)(); });
if (MODE === 'main') stage.addEventListener('click', () => next());

/* ------------------------------------------------------------------ presenter view */
let presenterKey = null;
function buildPresenter() {
  document.body.classList.add('pv');
  document.title = '演讲者视图 · ' + document.title;
  const budgets = SLIDES.map((s) => s.budget || 0);
  const TOTAL = budgets.reduce((a, b) => a + b, 0);
  const endAt = []; budgets.reduce((a, b, i) => (endAt[i] = a + b), 0);
  const secLabel = (key) => (SECTIONS.find((x) => x.key === key) || {}).label || '';
  const pv = document.createElement('div');
  pv.id = 'pv';
  pv.innerHTML = `
    <header>
      <span class="num" id="pv-num"></span><span class="ttl" id="pv-ttl"></span><span class="step" id="pv-step"></span>
      <span class="spk" id="pv-spk"></span><span class="conn" id="pv-conn">○ 独立排练模式</span><span class="grow"></span>
      <button data-a="prev">◀</button><button data-a="next" class="primary">下一步 ▶</button>
      <button data-a="timer" id="pv-timer">开始计时 ⏱</button><button data-a="reset">重置</button>
      <button data-a="smaller">A−</button><button data-a="bigger">A+</button>
      <button data-a="black" id="pv-black">黑屏</button><button data-a="qa" id="pv-qa-btn">Q&amp;A</button>
    </header>
    <main>
      <section class="left">
        <div class="frame"><span class="tag">NOW</span><iframe id="pv-cur" title="当前"></iframe></div>
        <div class="under">
          <div class="frame" id="pv-nextwrap"><span class="tag" id="pv-nextlbl">NEXT</span><iframe id="pv-next" title="下一步"></iframe></div>
          <div class="clocks">
            <div><small id="pv-rem-l">本页剩余</small><span class="big" id="pv-rem">0:00</span></div>
            <div class="bar"><i id="pv-bar"></i></div>
            <div class="row3"><div><small>总用时 / 目标</small><b id="pv-total">0:00</b></div><div><small>节奏</small><b id="pv-pace">—</b></div><div><small>本人段落</small><b id="pv-seg">0:00</b></div></div>
            <div class="handoff" id="pv-handoff"></div>
          </div>
        </div>
      </section>
      <section class="notes" id="pv-notes"></section>
    </main>
    <footer id="pv-tl"></footer>
    <div class="qa" id="pv-qa"></div>`;
  document.body.append(pv);
  const base = location.href.split('#')[0].split('?')[0];
  const curF = $('pv-cur'), nextF = $('pv-next');
  curF.src = `${base}?embed#/1/0`; nextF.src = `${base}?embed#/1/0`;
  let font = +(store('mh.pv.font') || 22);
  pv.style.setProperty('--pv-font', font + 'px');

  // timeline strip
  const tl = $('pv-tl');
  SLIDES.forEach((s, i) => {
    if (!s.budget) return;
    const d = document.createElement('div');
    d.style.flex = String(s.budget);
    if (i > 0 && SLIDES[i - 1].speaker !== s.speaker) d.classList.add('seg');
    d.dataset.i = i;
    d.title = `${i + 1} · ${s.speaker} · 预算 ${s.budget}s`;
    d.innerHTML = `<i></i><span>${i + 1} ${s.speaker}</span><em></em>`;
    d.addEventListener('click', () => goStop(stopOf(i, 0)));
    tl.append(d);
  });

  // Q&A
  const qa = $('pv-qa');
  qa.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:8px"><b>Q&amp;A 预案（7 题）</b><span style="font-size:12px;color:#8d949e">Esc 关闭 · 先认边界，再给证据锚点（每题 35–45 秒）</span></div>` +
    QA.map((x, n) => `<details><summary>${x.q}</summary><div class="who">主答：${x.who}</div><div class="ans">${x.a}</div><button data-go="${x.go}" style="margin-top:8px">跳到相关页 ↗</button></details>`).join('');
  qa.addEventListener('click', (e) => { const b = e.target.closest('button[data-go]'); if (b) goStop(stopOf(SLIDES.findIndex((s) => s.id === b.dataset.go), 0)); });
  const toggleQA = (on) => { const v = typeof on === 'boolean' ? on : !qa.classList.contains('on'); qa.classList.toggle('on', v); $('pv-qa-btn').classList.toggle('on', v); };

  // timer (survives reload)
  const N = SLIDES.length;
  const T = { on: false, total: 0, per: new Array(N).fill(0), last: performance.now() };
  try { const sv = JSON.parse(sessionStorage.getItem('mh.pv.timer') || 'null'); if (sv && sv.per && sv.per.length === N) { Object.assign(T, { total: sv.total, per: sv.per, on: sv.on }); } } catch (e) { /* ignore */ }
  const save = () => { try { sessionStorage.setItem('mh.pv.timer', JSON.stringify({ total: T.total, per: T.per, on: T.on })); } catch (e) { /* ignore */ } };
  const fmt = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const setTimer = (on) => { T.on = on; T.last = performance.now(); $('pv-timer').textContent = on ? '暂停 ⏸' : T.total ? '继续 ⏱' : '开始计时 ⏱'; $('pv-timer').classList.toggle('on', on); save(); };
  const resetTimer = () => { T.total = 0; T.per = new Array(N).fill(0); setTimer(false); };
  setInterval(() => {
    const now = performance.now();
    const si = STOPS[cur].slide;
    if (T.on) { const dt = now - T.last; T.total += dt; T.per[si] += dt; }
    T.last = now;
    const b = budgets[si] * 1000, rem = b - T.per[si];
    if (b) { $('pv-rem-l').textContent = rem >= 0 ? '本页剩余' : '本页超时'; $('pv-rem').textContent = (rem < 0 ? '+' : '') + fmt(Math.abs(rem)); $('pv-rem').className = 'big ' + (rem < 0 ? 'bad' : rem < 10000 ? 'warn' : 'good'); }
    else { $('pv-rem-l').textContent = '本页（不计时）'; $('pv-rem').textContent = fmt(T.per[si]); $('pv-rem').className = 'big'; }
    const r = b ? T.per[si] / b : 0;
    $('pv-bar').style.width = Math.min(100, r * 100) + '%';
    $('pv-bar').style.background = r > 1 ? '#ff7a6e' : r > 0.85 ? '#f5c04a' : '#6fd08c';
    $('pv-total').textContent = `${fmt(T.total)} / ${fmt(TOTAL * 1000)}`;
    $('pv-total').className = T.total > 17 * 60000 ? 'bad' : T.total > 16 * 60000 ? 'warn' : '';
    const pace = T.total - endAt[si] * 1000;
    $('pv-pace').textContent = !T.total ? '—' : pace > 0 ? `落后 ${fmt(pace)}` : `富余 ${fmt(-pace)}`;
    $('pv-pace').className = !T.total ? '' : pace > 15000 ? 'bad' : pace > 0 ? 'warn' : 'good';
    // speaker segment
    const spk = SLIDES[si].speaker;
    let segUsed = 0, segBudget = 0;
    SLIDES.forEach((s, i) => { if (s.speaker === spk && s.budget) { segUsed += T.per[i]; segBudget += s.budget; } });
    $('pv-seg').textContent = `${fmt(segUsed)} / ${fmt(segBudget * 1000)}`;
    $('pv-seg').className = segUsed > segBudget * 1000 ? 'bad' : '';
    tl.querySelectorAll('div').forEach((el) => {
      const i = +el.dataset.i; const rr = budgets[i] ? T.per[i] / (budgets[i] * 1000) : 0;
      const f = el.querySelector('i'); f.style.width = Math.min(100, rr * 100) + '%'; f.classList.toggle('over', rr > 1);
      el.querySelector('em').textContent = T.per[i] > 500 ? `${fmt(T.per[i])}/${fmt(budgets[i] * 1000)}` : `${budgets[i]}s`;
      el.classList.toggle('cur', i === si);
    });
    save();
  }, 250);
  if (T.on || T.total) setTimer(T.on);

  // notes
  const notesEl = $('pv-notes');
  function update() {
    const s = STOPS[cur], sl = SLIDES[s.slide];
    post(curF.contentWindow, { type: 'deck:goto', k: cur });
    const nk = Math.min(LAST, cur + 1);
    post(nextF.contentWindow, { type: 'deck:goto', k: nk });
    const newSlide = nk !== cur && STOPS[nk].slide !== s.slide;
    $('pv-nextwrap').classList.toggle('newslide', newSlide);
    $('pv-nextlbl').textContent = nk === cur ? 'END' : newSlide ? `下一页 · ${SLIDES[STOPS[nk].slide].speaker}` : `下一步 ${STOPS[nk].step} / ${sl.steps.length - 1}`;
    $('pv-num').textContent = `${s.slide + 1} / ${SLIDES.length}`;
    $('pv-ttl').textContent = (sl.title || '封面').replace(/<[^>]+>/g, '');
    $('pv-step').textContent = sl.steps.length > 1 ? `步骤 ${s.step} / ${sl.steps.length - 1}` : '';
    $('pv-spk').textContent = `${sl.speaker} · ${secLabel(sl.section)}`;
    // handoff hint on the last slide of a speaker
    const nxt = SLIDES[s.slide + 1];
    const ho = $('pv-handoff');
    if (nxt && nxt.speaker !== sl.speaker) { ho.textContent = `本页讲完交给 ${nxt.speaker} · ${secLabel(nxt.section)}`; ho.classList.add('on'); } else ho.classList.remove('on');
    notesEl.innerHTML = `<div class="hdr"><span>讲稿 · 第 ${s.slide + 1} 页 · ${sl.speaker}</span><span>预算 ${sl.budget || 0}s · ${sl.notes.join('').length} 字</span></div>` +
      sl.notes.map((n, k) => `<p class="${k < s.step ? 'past' : k === s.step ? 'cur' : 'future'}"><span class="mk">${k === 0 ? '▶' : '+' + k}</span>${n}</p>`).join('') +
      (sl.redline ? `<div class="red">⚠ 别这样说：${sl.redline}</div>` : '') +
      (sl.id === 's17' ? '<p style="color:#8d949e;font-size:.7em">讲完停在本页进入 Q&amp;A · 按 Q 打开预案</p>' : '');
    const c = notesEl.querySelector('p.cur'); if (c) notesEl.scrollTo({ top: Math.max(0, c.offsetTop - notesEl.clientHeight * 0.2), behavior: 'smooth' });
    if (!T.on && !T.total && cur > 0) setTimer(true);
  }
  document.addEventListener('deck:change', update);
  curF.addEventListener('load', update); nextF.addEventListener('load', update);

  // connection
  let lastAck = 0;
  addEventListener('message', (e) => { if (e.data && e.data.type === 'deck:ack') lastAck = Date.now(); });
  setInterval(() => {
    const c = $('pv-conn');
    if (!window.opener || window.opener.closed) { c.textContent = '○ 独立排练模式'; c.className = 'conn'; return; }
    post(window.opener, { type: 'deck:hello' });
    const ok = Date.now() - lastAck < 4000;
    c.textContent = ok ? '● 观众窗口已连接' : '○ 正在连接…'; c.className = 'conn' + (ok ? ' on' : '');
  }, 1500);

  pv.querySelector('header').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const a = b.dataset.a;
    if (a === 'prev') prev(); else if (a === 'next') next();
    else if (a === 'timer') setTimer(!T.on); else if (a === 'reset') resetTimer();
    else if (a === 'smaller' || a === 'bigger') { font = Math.max(14, Math.min(40, font + (a === 'bigger' ? 2 : -2))); pv.style.setProperty('--pv-font', font + 'px'); store('mh.pv.font', String(font)); }
    else if (a === 'black') { black = !black; post(window.opener, { type: 'deck:black', on: black }); b.classList.toggle('on', black); }
    else if (a === 'qa') toggleQA();
    b.blur();
  });
  presenterKey = (e) => {
    const k = e.key;
    if (k === 't' || k === 'T') setTimer(!T.on);
    else if (k === 'r' || k === 'R') resetTimer();
    else if (k === 'q' || k === 'Q') toggleQA();
    else if (k === 'Escape') toggleQA(false);
    else if (k === '+' || k === '=') pv.querySelector('[data-a="bigger"]').click();
    else if (k === '-') pv.querySelector('[data-a="smaller"]').click();
    else return;
    e.preventDefault();
  };
  update();
}

/* ------------------------------------------------------------------ boot */
cur = fromHash();
render(STOPS[cur].t);
if (MODE === 'presenter') buildPresenter();
if (MODE === 'main') {
  let seen = false;
  try { seen = sessionStorage.getItem('mh.hint') === '1'; sessionStorage.setItem('mh.hint', '1'); } catch (e) { /* ignore */ }
  if (!seen) setTimeout(() => toast('→ / 空格：下一步 · P：演讲者视图 · F：全屏 · ?：帮助', 3200), 600);
}
if (MODE === 'embed') addEventListener('hashchange', () => goStop(fromHash(), { silent: true }));
window.player = { goStop, next, prev, state: () => ({ cur, t, stop: STOPS[cur] }) };
