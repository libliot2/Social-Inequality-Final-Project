// Shared helpers. Every visual is a pure function of time: the same local time
// always produces the same frame, so the deck can seek, step back or export.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;

export const ease = {
  linear: (p) => p,
  out: (p) => 1 - (1 - p) ** 3,
  in: (p) => p ** 3,
  inOut: (p) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2),
  expo: (p) => (p >= 1 ? 1 : 1 - 2 ** (-10 * p)),
  back: (p) => { const c = 1.6; return 1 + (c + 1) * (p - 1) ** 3 + c * (p - 1) ** 2; },
};

// progress of `t` inside [a, b], eased
export function prog(t, a, b, fn = ease.out) {
  if (b <= a) return t >= b ? 1 : 0;
  return fn(clamp((t - a) / (b - a)));
}

// deterministic pseudo random
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SVGNS = 'http://www.w3.org/2000/svg';

// h('div.card.big', {style:'…'}, [children]) — tiny DOM builder
export function h(spec, attrs, children) {
  const [tag, ...cls] = spec.split('.');
  const el = document.createElement(tag || 'div');
  if (cls.length) el.className = cls.join(' ');
  applyAttrs(el, attrs);
  append(el, children);
  return el;
}

export function s(spec, attrs, children) {
  const [tag, ...cls] = spec.split('.');
  const el = document.createElementNS(SVGNS, tag);
  if (cls.length) el.setAttribute('class', cls.join(' '));
  applyAttrs(el, attrs, true);
  append(el, children);
  return el;
}

function applyAttrs(el, attrs, svg) {
  if (!attrs) return;
  for (const k in attrs) {
    const v = attrs[k];
    if (v == null) continue;
    if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (svg || k.startsWith('data-') || k === 'style' || k === 'class') el.setAttribute(k, v);
    else el[k] = v;
  }
}

function append(el, children) {
  if (children == null) return;
  (Array.isArray(children) ? children : [children]).forEach((c) => {
    if (c == null || c === false) return;
    el.append(typeof c === 'string' ? document.createTextNode(c) : c);
  });
}

// Set opacity + transform in one call. p = visibility 0..1
export function show(el, p, { dx = 0, dy = 24, scale = 0, blur = 0 } = {}) {
  el.style.opacity = String(p);
  const k = 1 - p;
  const sc = scale ? 1 - scale * k : 1;
  el.style.transform = `translate(${dx * k}px, ${dy * k}px)` + (scale ? ` scale(${sc})` : '');
  el.style.filter = blur ? `blur(${blur * k}px)` : '';
  el.style.visibility = p <= 0.001 ? 'hidden' : 'visible';
}

export const fmt = {
  int: (v) => Math.round(v).toLocaleString('en-US'),
  pct: (v, d = 1) => v.toFixed(d) + '%',
  fix: (v, d = 3) => v.toFixed(d),
};

// point on a cubic bezier P = [[x,y] x4]
export function cubic(P, t) {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * P[0][0] + b * P[1][0] + c * P[2][0] + d * P[3][0], a * P[0][1] + b * P[1][1] + c * P[2][1] + d * P[3][1]];
}
export const cubicD = (P) => `M${P[0]} C${P[1]} ${P[2]} ${P[3]}`;

// mix two hex colours
export function mix(c1, c2, p) {
  const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16);
  const r = Math.round(lerp(a >> 16, b >> 16, p)), g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, p)), bl = Math.round(lerp(a & 255, b & 255, p));
  return `rgb(${r},${g},${bl})`;
}

export const C = {
  ink: '#17202B', ink2: '#394350', ink3: '#6A7380', rule: '#D9D0C1', paper: '#F4EFE6', card: '#FBF8F2',
  amber: '#C27A12', amberD: '#9A5F0C', amberS: '#F2DDB6', teal: '#2A7585', tealD: '#1D5966', tealS: '#D3E6E8',
  grey: '#A9AEB4', light: '#D6D0C6', red: '#B4412E', redS: '#F3D9D2',
};

// SVG path draw-on: requires pathLength="1" on the element
export function draw(el, p) {
  el.style.strokeDasharray = '1';
  el.style.strokeDashoffset = String(1 - clamp(p));
}
