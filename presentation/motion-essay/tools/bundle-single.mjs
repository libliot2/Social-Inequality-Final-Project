#!/usr/bin/env node
// Bundle the interactive motion essay player (HTML + CSS + all ES modules + WOFF2 fonts)
// into a single self-contained HTML file that can be opened directly via file://
// without running a local HTTP server.
//
// Usage:
//   node presentation/motion-essay/tools/bundle-single.mjs [output.html] [--en]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PLAYER_DIR = path.join(ROOT, 'player');
const FONTS_DIR = path.join(ROOT, 'assets', 'fonts');
const args = process.argv.slice(2);
const EN_DEFAULT = args.includes('--en');
const outArg = args.find((a) => !a.startsWith('--'));
const DEFAULT_OUT = path.resolve(ROOT, '..', EN_DEFAULT ? 'Steps-Behind-the-Gate-EN.html' : '门后的台阶-单文件放映版.html');
const OUT_FILE = path.resolve(outArg || DEFAULT_OUT);
let tmpSeq = 0;

// 1. Collect all WOFF2 fonts as base64 data URIs
const fontFiles = fs.readdirSync(FONTS_DIR).filter((f) => f.endsWith('.woff2')).sort();
const fontMap = {};
for (const f of fontFiles) {
  const buf = fs.readFileSync(path.join(FONTS_DIR, f));
  fontMap[f] = `data:font/woff2;base64,${buf.toString('base64')}`;
}

// 2. Recursively discover and transform ES modules starting from player/player.js
const modules = new Map(); // id -> transformed source

function normId(absPath) {
  return path.relative(ROOT, absPath).split(path.sep).join('/');
}

function resolveDep(fromAbs, spec) {
  const target = path.resolve(path.dirname(fromAbs), spec);
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target;
  if (fs.existsSync(target + '.js')) return target + '.js';
  throw new Error(`Cannot resolve "${spec}" from "${fromAbs}"`);
}

function parseNamedList(str) {
  return str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((item) => {
      const m = item.match(/^(\w+)\s+as\s+(\w+)$/);
      return m ? { imported: m[1], local: m[2] } : { imported: item, local: item };
    });
}

function transformModule(absPath) {
  const id = normId(absPath);
  if (modules.has(id)) return;
  modules.set(id, null); // placeholder for cycle safety

  let code = fs.readFileSync(absPath, 'utf8');
  const deps = [];
  const req = (spec) => {
    const depAbs = resolveDep(absPath, spec);
    deps.push(depAbs);
    return `require(${JSON.stringify(normId(depAbs))})`;
  };

  // Inline base64 fonts in styles.js
  if (id === 'src/essay/styles.js') {
    code = code.replace(
      /const font = \(f\) => new URL\(`[^`]+`, import\.meta\.url\)\.href;/,
      'const font = (f) => window.__ESSAY_FONTS__[f] || "";'
    );
  }

  // Transform: export * from '...'
  code = code.replace(/^export\s+\*\s+from\s+['"]([^'"]+)['"]\s*;?/gm, (_, spec) => {
    return `Object.assign(exports, ${req(spec)});`;
  });

  // Transform: export { a, b as c } from '...'
  code = code.replace(/^export\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]\s*;?/gm, (_, list, spec) => {
    const items = parseNamedList(list);
    const tmp = `__re_${++tmpSeq}`;
    const assigns = items.map((x) => `exports.${x.local} = ${tmp}.${x.imported};`).join(' ');
    return `const ${tmp} = ${req(spec)}; ${assigns}`;
  });

  // Transform: import * as ns from '...'
  code = code.replace(/^import\s+\*\s+as\s+(\w+)\s+from\s+['"]([^'"]+)['"]\s*;?/gm, (_, ns, spec) => {
    return `const ${ns} = ${req(spec)};`;
  });

  // Transform: import def, { a, b } from '...'
  code = code.replace(/^import\s+(\w+)\s*,\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]\s*;?/gm, (_, def, list, spec) => {
    const items = parseNamedList(list);
    const tmp = `__im_${++tmpSeq}`;
    const binds = [`const ${def} = ${tmp}.default;`].concat(
      items.map((x) => `const ${x.local} = ${tmp}.${x.imported};`)
    );
    return `const ${tmp} = ${req(spec)}; ${binds.join(' ')}`;
  });

  // Transform: import { a, b as c } from '...' (single or multi-line)
  code = code.replace(/^import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]\s*;?/gm, (_, list, spec) => {
    const items = parseNamedList(list);
    const destruct = items
      .map((x) => (x.imported === x.local ? x.local : `${x.imported}: ${x.local}`))
      .join(', ');
    return `const { ${destruct} } = ${req(spec)};`;
  });

  // Transform: import def from '...'
  code = code.replace(/^import\s+(\w+)\s+from\s+['"]([^'"]+)['"]\s*;?/gm, (_, def, spec) => {
    return `const ${def} = ${req(spec)}.default;`;
  });

  // Transform: export default ...
  code = code.replace(/^export\s+default\s+/gm, 'exports.default = ');

  // Transform: export function name(
  const exportedNames = [];
  code = code.replace(/^export\s+function\s+(\w+)/gm, (_, name) => {
    exportedNames.push(name);
    return `function ${name}`;
  });

  // Transform: export const/let/var name = ... (handles single declaration per export)
  code = code.replace(/^export\s+(const|let|var)\s+(\w+)/gm, (_, kw, name) => {
    exportedNames.push(name);
    return `${kw} ${name}`;
  });

  // Transform: export { a, b as c };
  code = code.replace(/^export\s*\{([^}]+)\}\s*;?/gm, (_, list) => {
    const items = parseNamedList(list);
    return items.map((x) => `exports.${x.local} = ${x.imported};`).join(' ');
  });

  if (exportedNames.length) {
    code += '\n' + exportedNames.map((n) => `exports.${n} = ${n};`).join('\n') + '\n';
  }

  modules.set(id, code);
  for (const depAbs of deps) transformModule(depAbs);
}

const entryAbs = path.join(PLAYER_DIR, 'player.js');
transformModule(entryAbs);

// 3. Assemble standalone HTML
const htmlTemplate = fs.readFileSync(path.join(PLAYER_DIR, 'index.html'), 'utf8');
const playerCss = fs.readFileSync(path.join(PLAYER_DIR, 'player.css'), 'utf8');

const moduleEntries = [];
for (const [id, code] of modules.entries()) {
  moduleEntries.push(`${JSON.stringify(id)}: function(require, exports) {\n${code}\n}`);
}

const bundleJs = `(function() {
  ${EN_DEFAULT ? `window.__ESSAY_DEFAULT_LANG__ = 'en';` : ''}
  window.__ESSAY_FONTS__ = ${JSON.stringify(fontMap)};
  var __mods = {\n${moduleEntries.join(',\n')}\n  };
  var __cache = {};
  function require(id) {
    if (__cache[id]) return __cache[id];
    var fn = __mods[id];
    if (!fn) throw new Error('Missing bundled module: ' + id);
    var exp = {};
    __cache[id] = exp;
    fn(require, exp);
    return exp;
  }
  require(${JSON.stringify(normId(entryAbs))});
})();`;

const safeBundleJs = bundleJs.replace(/<\/script/gi, '<\\/script');

let outHtml = htmlTemplate
  .replace(
    /<link\s+rel="stylesheet"\s+href="player\.css"\s*\/?>/,
    `<style>\n${playerCss}\n</style>`
  )
  .replace(
    /<script\s+type="module"\s+src="player\.js"><\/script>/,
    `<script>\n${safeBundleJs}\n</script>`
  );

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, outHtml, 'utf8');

const sizeKB = (Buffer.byteLength(outHtml, 'utf8') / 1024).toFixed(1);
console.log(`Bundled ${modules.size} modules + ${fontFiles.length} fonts -> ${OUT_FILE} (${sizeKB} KB)`);
