// "One dot = one student". A canvas particle system: each group has a fixed
// number of particles and a list of formations keyed to beats. Between two
// formations every particle travels on a slight arc with its own delay, and its
// colour, size, opacity and shape (round dot <-> waffle square) blend.
import { clamp, lerp, ease, rng, rgb, C } from './core.js';

const hash = (str) => { let x = 2166136261; for (const ch of str) x = Math.imul(x ^ ch.charCodeAt(0), 16777619); return x >>> 0; };
const COL = {};
const col = (c) => (Array.isArray(c) ? c : COL[c] || (COL[c] = rgb(c.startsWith('#') ? c : C[c])));

// build a formation: fn(i) -> {x, y, r, c, a, sq, ring}
export function form(n, fn) {
  const F = { n, X: new Float32Array(n), Y: new Float32Array(n), R: new Float32Array(n), A: new Float32Array(n), S: new Float32Array(n), G: new Float32Array(n), CR: new Float32Array(n), CG: new Float32Array(n), CB: new Float32Array(n) };
  for (let i = 0; i < n; i++) {
    const d = fn(i) || {};
    F.X[i] = d.x ?? 960; F.Y[i] = d.y ?? 540; F.R[i] = d.r ?? 6; F.A[i] = d.a ?? 1; F.S[i] = d.sq ?? 0; F.G[i] = d.ring ?? 0;
    const c = col(d.c || 'ink'); F.CR[i] = c[0]; F.CG[i] = c[1]; F.CB[i] = c[2];
  }
  return F;
}
const cloneForm = (F, patch) => {
  const G = { n: F.n };
  for (const k of ['X', 'Y', 'R', 'A', 'S', 'G', 'CR', 'CG', 'CB']) G[k] = F[k].slice();
  if (patch) patch(G);
  return G;
};

export function createDots(canvas, pixelRatio = 1) {
  const g2 = canvas.getContext('2d');
  const groups = [];

  const byName = {};
  function group(name, n, opt = {}) {
    if (byName[name]) { if (byName[name].n !== n) throw new Error(`dots ${name}: size mismatch`); return byName[name]; }
    const r = rng(hash(name));
    const g = { name, n, keys: [], resolved: false, z: opt.z || 0, phase: new Float32Array(n), arcS: new Float32Array(n), rnd: new Float32Array(n) };
    for (let i = 0; i < n; i++) { g.phase[i] = r() * 6.283; g.arcS[i] = r() * 2 - 1; g.rnd[i] = r(); }
    // form: a formation, 'fade' (previous positions, invisible) or a function(prev) -> formation
    g.key = (beat, formation, o = {}) => {
      g.keys.push({ beat, form: formation, a: o.a ?? 0, b: o.b ?? 1, stagger: o.stagger ?? 0.35, order: o.order || 'rnd', arc: o.arc ?? 36, ease: o.ease || ease.inOut, view: o.view || null, jit: o.jit ?? 0.6 });
      return g;
    };
    groups.push(g);
    byName[name] = g;
    return g;
  }

  function resolve(g, tl) {
    g.keys.forEach((k) => { const b = tl.byId[k.beat]; if (!b) throw new Error(`dots ${g.name}: unknown beat ${k.beat}`); k.t0 = b.start + k.a * b.dur; k.t1 = b.start + k.b * b.dur; });
    g.keys.sort((x, y) => x.t0 - y.t0);
    g.keys.forEach((k, i) => {
      const prev = g.keys[i - 1];
      if (k.form === 'fade') k.F = cloneForm(prev.F, (G) => G.A.fill(0));
      else if (typeof k.form === 'function') k.F = k.form(prev && prev.F);
      else k.F = k.form;
      if (k.F.n !== g.n) throw new Error(`dots ${g.name}: formation size ${k.F.n} != ${g.n}`);
      // per-particle delay order (0..1)
      const n = g.n;
      const ord = new Float32Array(n);
      if (k.order === 'rnd') for (let j = 0; j < n; j++) ord[j] = g.rnd[j];
      else if (k.order === 'x' || k.order === 'y' || k.order === '-x') {
        const src = k.order === 'y' ? k.F.Y : k.F.X;
        let lo = Infinity, hi = -Infinity;
        for (let j = 0; j < n; j++) { lo = Math.min(lo, src[j]); hi = Math.max(hi, src[j]); }
        for (let j = 0; j < n; j++) { const v = (src[j] - lo) / (hi - lo || 1); ord[j] = k.order === '-x' ? 1 - v : v; ord[j] = ord[j] * 0.85 + g.rnd[j] * 0.15; }
      } else if (typeof k.order === 'function') for (let j = 0; j < n; j++) ord[j] = clamp(k.order(j, k.F));
      else if (k.order === 'index') for (let j = 0; j < n; j++) ord[j] = j / Math.max(1, n - 1);
      k.ord = ord;
    });
    g.resolved = true;
  }

  function render(T, tl) {
    g2.setTransform(1, 0, 0, 1, 0, 0);
    g2.clearRect(0, 0, canvas.width, canvas.height);
    g2.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    const t = T.t, amb = T.amb;
    for (const g of groups) {
      if (!g.resolved) resolve(g, tl);
      let k = -1;
      for (let i = g.keys.length - 1; i >= 0; i--) if (t >= g.keys[i].t0) { k = i; break; }
      if (k < 0) continue;
      const cur = g.keys[k], prev = g.keys[k - 1];
      const p = cur.t1 > cur.t0 ? clamp((t - cur.t0) / (cur.t1 - cur.t0)) : 1;
      const B = cur.F, Aa = prev ? prev.F : cloneForm(B, (G) => G.A.fill(0));
      const mB = cur.view ? cur.view.m : null;
      const mA = prev && prev.view ? prev.view.m : null;
      const st = cur.stagger, arc = cur.arc, jit = cur.jit;
      for (let i = 0; i < g.n; i++) {
        const q = p >= 1 ? 1 : cur.ease(clamp((p - cur.ord[i] * st) / (1 - st || 1)));
        let ax = Aa.X[i], ay = Aa.Y[i], ar = Aa.R[i];
        if (mA) { ax = mA.a * ax + mA.e; ay = mA.a * ay + mA.f; ar *= mA.a; }
        let bx = B.X[i], by = B.Y[i], br = B.R[i];
        if (mB) { bx = mB.a * bx + mB.e; by = mB.a * by + mB.f; br *= mB.a; }
        const al = lerp(Aa.A[i], B.A[i], q);
        if (al < 0.004) continue;
        let x = lerp(ax, bx, q), y = lerp(ay, by, q);
        if (q > 0 && q < 1 && arc) {
          const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
          const o = Math.sin(Math.PI * q) * arc * g.arcS[i] * Math.min(1, len / 200);
          x += (-dy / len) * o; y += (dx / len) * o;
        }
        if (jit) { x += jit * Math.sin(amb * 0.9 + g.phase[i]); y += jit * Math.cos(amb * 0.73 + g.phase[i] * 1.3); }
        const r = lerp(ar, br, q);
        if (r <= 0.05) continue;
        const sq = lerp(Aa.S[i], B.S[i], q);
        const cr = lerp(Aa.CR[i], B.CR[i], q) | 0, cg = lerp(Aa.CG[i], B.CG[i], q) | 0, cb = lerp(Aa.CB[i], B.CB[i], q) | 0;
        g2.fillStyle = `rgba(${cr},${cg},${cb},${al.toFixed(3)})`;
        g2.beginPath();
        if (sq > 0.02) g2.roundRect(x - r, y - r, 2 * r, 2 * r, lerp(r, r * 0.16, sq));
        else g2.arc(x, y, r, 0, 6.2832);
        g2.fill();
        const ring = lerp(Aa.G[i], B.G[i], q);
        if (ring > 0.01) {
          g2.strokeStyle = `rgba(${cr},${cg},${cb},${(al * ring).toFixed(3)})`;
          g2.lineWidth = 2.5;
          g2.beginPath(); g2.arc(x, y, r + 7 + 2 * Math.sin(amb * 2.2), 0, 6.2832); g2.stroke();
        }
      }
    }
  }

  return { group, render };
}
