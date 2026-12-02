// Film language: 'zh' (default) or 'en'. Every on-screen string and speaker
// note is written as L('中文', 'English') next to its layout, so both versions
// share one set of animations.
//   browser:          player/?lang=en   (presenter and preview windows inherit it)
//   MotionHarness:    entry src/scene-en.js sets it before the film loads
//   Node tools:       ESSAY_LANG=en node tools/…
function pick() {
  if (globalThis.ESSAY_LANG) return globalThis.ESSAY_LANG;
  try { const q = new URLSearchParams(globalThis.location ? globalThis.location.search : '').get('lang'); if (q) return q; } catch (e) { /* no location */ }
  try { if (globalThis.process && globalThis.process.env && globalThis.process.env.ESSAY_LANG) return globalThis.process.env.ESSAY_LANG; } catch (e) { /* no env */ }
  if (globalThis.__ESSAY_DEFAULT_LANG__) return globalThis.__ESSAY_DEFAULT_LANG__;
  return 'zh';
}
export const LANG = pick() === 'en' ? 'en' : 'zh';
export const EN = LANG === 'en';
export const L = (zh, en) => (EN ? en : zh);
