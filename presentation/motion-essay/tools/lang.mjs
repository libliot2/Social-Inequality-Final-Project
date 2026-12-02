// Switch the MotionHarness entry between the Chinese and English film.
//   node tools/lang.mjs en   → mh.json entry = src/scene-en.js
//   node tools/lang.mjs zh   → mh.json entry = src/scene.js
// mh preview / mh render / tools/export-pdf.mjs then use that language.
import { readFileSync, writeFileSync } from 'node:fs';
const lang = process.argv[2] === 'en' ? 'en' : 'zh';
const p = new URL('../mh.json', import.meta.url);
const j = JSON.parse(readFileSync(p, 'utf8'));
j.entry = lang === 'en' ? 'src/scene-en.js' : 'src/scene.js';
writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log(`mh.json entry → ${j.entry}`);
