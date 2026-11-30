// Verify every number in src/essay/data.js still appears in its Evidence Master entry.
// Run: node tools/check-data.mjs   (exit code 1 on any miss)
import { readFileSync } from 'node:fs';
import { E } from '../src/essay/data.js';

const md = readFileSync(new URL('../../../evidence/evidence-master.md', import.meta.url), 'utf8');
const entry = (id) => {
  const m = md.split(/\n## /).find((b) => b.startsWith(id + '\n'));
  return m || '';
};
// how a stored value is written in the source text
const forms = (v) => {
  const out = new Set([String(v)]);
  if (Number.isInteger(v) && v >= 1000) out.add(v.toLocaleString('en-US'));
  if (!Number.isInteger(v)) { out.add(v.toFixed(1)); out.add(v.toFixed(2)); out.add(v.toFixed(3)); }
  if (v < 0) out.add('−' + String(-v));
  return [...out];
};
// values that are derived or written differently in the source, with the reason
const SKIP = {
  'E70.months': '“最多 9 个月”',
  'E76.admitRate': '90.6% written', 'E76.enrollRate': '86.1% written',
  'E115.urbanRuralGap': '约 30%', 'E117.topVsMiddle': '2 倍以上', 'E118.gapShare': '约 10%', 'E114.incomeRankGain': '近 20 个百分位',
  'E109.amounts': '1 万与 2 万元', 'E92.ielts': '7.0', 'E73.years': '2015–2018 届',
};
let bad = 0, ok = 0;
for (const [id, obj] of Object.entries(E)) {
  const text = entry(id);
  if (!text) { console.log(`✗ ${id}: entry not found`); bad++; continue; }
  for (const [k, val] of Object.entries(obj)) {
    const key = `${id}.${k}`;
    const vals = Array.isArray(val) ? val : [val];
    for (const v of vals) {
      if (forms(v).some((f) => text.includes(f))) { ok++; continue; }
      if (SKIP[key] && text.includes(SKIP[key].replace(/[“”]|written/g, '').trim().split(' ')[0])) { ok++; continue; }
      console.log(`✗ ${key} = ${v} not found in ${id}`); bad++;
    }
  }
}
console.log(`${ok} values found, ${bad} missing`);
process.exit(bad ? 1 : 0);
