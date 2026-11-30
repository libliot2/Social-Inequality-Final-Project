// Export one PNG per build step with `mh preview`, then print them to a PDF
// (one page per step) with headless Chrome. Run from the project directory:
//   node tools/export-pdf.mjs [output.pdf] [--final]
// --final keeps only the last build of each slide (handout / upload version).
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildTimeline } from '../src/deck/deck.js';

const args = process.argv.slice(2);
const FINAL = args.includes('--final');
const out = resolve(args.find((a) => !a.startsWith('--')) || (FINAL ? 'exports/deck-slides.pdf' : 'exports/deck-steps.pdf'));
const tl = buildTimeline();
const stops = FINAL ? tl.stops.filter((s, i, a) => !a[i + 1] || a[i + 1].slide !== s.slide) : tl.stops;
const times = stops.map((s) => +s.t.toFixed(3));
const dir = resolve(`.tmp/pdf-${Date.now()}`);
mkdirSync(dir, { recursive: true });
// mh preview accepts at most 32 times per call
const files = [];
for (let i = 0; i < times.length; i += 32) {
  const sub = resolve(dir, `b${i}`);
  const res = JSON.parse(execFileSync('mh', ['preview', '--times', JSON.stringify(times.slice(i, i + 32)), '--output-dir', sub], { encoding: 'utf8', maxBuffer: 1 << 26 }).trim().split('\n').pop());
  res.frames.forEach((f) => {
    const png = resolve(sub, f.file), jpg = png.replace(/\.png$/, '.jpg');
    // JPEG pages keep the PDF small enough to upload (macOS sips)
    try { execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '86', png, '--out', jpg], { stdio: 'ignore' }); files.push(jpg); } catch { files.push(png); }
  });
}
const res = { frames: files };
const pages = files.map((f) => `<div class="p"><img src="${f}"></div>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>@page{size:1920px 1080px;margin:0}html,body{margin:0}.p{width:1920px;height:1080px;page-break-after:always}.p img{width:1920px;height:1080px;display:block}</style>${pages}`;
const htmlPath = resolve(dir, 'pages.html');
writeFileSync(htmlPath, html);
const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'].find(existsSync);
if (!chrome) throw new Error('Chrome or Edge not found');
mkdirSync(resolve(out, '..'), { recursive: true });
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, `file://${htmlPath}`], { stdio: 'ignore' });
console.log(JSON.stringify({ pdf: out, pages: res.frames.length, bytes: readFileSync(out).length }));
