// Print the deck timeline and write mh.json duration. Run: node tools/timeline.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { buildTimeline } from '../src/deck/deck.js';
const tl = buildTimeline();
const cfgPath = new URL('../mh.json', import.meta.url);
const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
Object.assign(cfg, { width: 1920, height: 1080, fps: 30, duration: Math.ceil(tl.duration * 10) / 10 });
writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
console.log(JSON.stringify({ duration: tl.duration, slides: tl.slides.length, stops: tl.stops.length, stopTimes: tl.stops.map((s) => +s.t.toFixed(3)) }));
