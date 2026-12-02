#!/usr/bin/env node
// Build standalone team-briefing.html directly from repo ground truth:
// - evidence/evidence-master.md (E01-E123)
// - evidence/case-bank.md (C001-C032)
// - evidence/source-registry.md (S001-S140 + SR01-SR16)
// - presentation/motion-essay/src/essay/ (live EN + ZH scripts, timings, redlines, 8 Q&As)
// - analysis/group-research-synthesis.md & modules/*.md (structured synthesis & member packets)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function stripMdLinks(s = '') {
  return s
    .replace(/<a name="[^"]*"><\/a>/g, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/<(https?:\/\/[^>]+)>/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

function extractUrls(s = '') {
  const urls = [];
  for (const m of s.matchAll(/https?:\/\/[^\s)<>"]+/g)) {
    const u = m[0].replace(/[.,;]+$/, '');
    if (!urls.includes(u)) urls.push(u);
  }
  return urls;
}

function extractIds(s = '', prefix = 'E') {
  const re = prefix === 'S' ? /\b(SR?\d{2,3})\b/g : new RegExp(`\\b(${prefix}\\d{2,3})\\b`, 'g');
  const set = new Set();
  for (const m of s.matchAll(re)) set.add(m[1]);
  return [...set];
}

// ---------------------------------------------------------------------------
// 1. Parse Evidence Master (E01-E123)
// ---------------------------------------------------------------------------
const ON_SLIDE_E = new Set([
  'E20', 'E51', 'E58', 'E61', 'E69', 'E70', 'E71', 'E72', 'E73', 'E74', 'E75',
  'E76', 'E77', 'E78', 'E79', 'E80', 'E82', 'E83', 'E84', 'E85',
  'E92', 'E102', 'E104', 'E105', 'E106', 'E109', 'E110', 'E111', 'E112',
  'E114', 'E115', 'E117', 'E118', 'E119', 'E120', 'E122', 'E123',
]);
const RESTRICTED_E = new Set(['E64', 'E65', 'E66', 'E81', 'E86']);
const EARLY_MODULES = new Set(['Employment', 'Returns', 'Social Mobility']);

const MEMBER_E = {
  M1: {
    primary: ['E80', 'E82', 'E51', 'E76', 'E77', 'E78', 'E79'],
    backup: ['E20', 'E61', 'E114', 'E122', 'E01', 'E02', 'E03', 'E04', 'E05', 'E17', 'E18', 'E41', 'E42', 'E43', 'E44', 'E49', 'E52', 'E65', 'E81', 'E103'],
  },
  M2: {
    primary: ['E70', 'E71', 'E72', 'E73', 'E74', 'E75', 'E58', 'E69'],
    backup: ['E06', 'E07', 'E08', 'E09', 'E10', 'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E19', 'E20', 'E40', 'E51', 'E54', 'E55', 'E56', 'E57', 'E61', 'E62', 'E63', 'E64', 'E66', 'E67', 'E68'],
  },
  M3: {
    primary: ['E83', 'E84', 'E85'],
    backup: ['E86', 'E58', 'E65', 'E20', 'E17', 'E18', 'E37', 'E38', 'E39', 'E40', 'E53', 'E60', 'E61', 'E76', 'E77', 'E78', 'E79', 'E115', 'E117'],
  },
  M4: {
    primary: ['E20', 'E61', 'E77', 'E78', 'E115', 'E117', 'E118'],
    backup: ['E60', 'E68', 'E76', 'E79', 'E87', 'E18', 'E17', 'E51', 'E19', 'E74', 'E75', 'E114', 'E116', 'E121', 'E122'],
  },
  M5: {
    primary: ['E92', 'E102', 'E104', 'E105', 'E106', 'E109', 'E110', 'E111', 'E112', 'E114', 'E119', 'E120', 'E122', 'E123'],
    backup: ['E88', 'E89', 'E90', 'E91', 'E93', 'E94', 'E95', 'E96', 'E97', 'E98', 'E99', 'E100', 'E101', 'E103', 'E107', 'E108', 'E113', 'E116', 'E121', 'E20', 'E51', 'E76', 'E77', 'E78', 'E79'],
  },
};

function normCat(mod) {
  if (mod.startsWith('Academic Merit')) return 'Academic Merit';
  return mod || 'Other';
}

function parseEvidence() {
  const raw = read('evidence/evidence-master.md');
  const blocks = raw.split(/\n(?=## E\d+)/).slice(1);
  return blocks.map((b) => {
    const id = b.match(/^## (E\d+)/)[1];
    const metaLine = (b.match(/\n\*\*([^*]+)\*\*/) || [, ''])[1];
    const [modRaw = '', status = '', designType = ''] = metaLine.split('·').map((x) => x.trim());
    const afterMeta = b.slice(b.indexOf(metaLine) + metaLine.length + 2).trim();
    const firstBulletIdx = afterMeta.search(/\n- \*\*/);
    const summaryRaw = (firstBulletIdx >= 0 ? afterMeta.slice(0, firstBulletIdx) : afterMeta).trim();
    const fields = {};
    const bulletBlock = firstBulletIdx >= 0 ? afterMeta.slice(firstBulletIdx) : '';
    for (const m of bulletBlock.matchAll(/^- \*\*([^*]+)\*\*[　\s]+([\s\S]*?)(?=\n- \*\*|\n*$)/gm)) {
      fields[m[1].trim()] = m[2].trim();
    }
    const members = [];
    for (const [mid, cfg] of Object.entries(MEMBER_E)) {
      if (cfg.primary.includes(id) || cfg.backup.includes(id)) members.push(mid);
    }
    const primaryMembers = Object.entries(MEMBER_E)
      .filter(([, cfg]) => cfg.primary.includes(id))
      .map(([mid]) => mid);
    const cat = normCat(modRaw);
    const usage = ON_SLIDE_E.has(id)
      ? 'deck'
      : RESTRICTED_E.has(id) || status === 'Unverified'
        ? 'restricted'
        : EARLY_MODULES.has(cat)
          ? 'early'
          : 'backup';
    const srcField = fields['来源与定位'] || '';
    const sources = extractIds(srcField, 'S');
    const urls = extractUrls(srcField);
    return {
      id,
      module: modRaw,
      cat,
      status,
      designType,
      usage,
      members,
      primaryMembers,
      summary: stripMdLinks(summaryRaw),
      values: stripMdLinks(fields['数值与单位'] || ''),
      sample: stripMdLinks(fields['总体、样本与时间'] || ''),
      design: stripMdLinks(fields['研究设计'] || fields['变量与研究设计'] || ''),
      sourceText: stripMdLinks(srcField),
      sources,
      urls,
      inference: stripMdLinks(fields['支持的推断'] || ''),
      limits: stripMdLinks(fields['局限'] || ''),
      theory: stripMdLinks(fields['相关理论'] || fields['相关理论及证据'] || ''),
      audit: stripMdLinks([fields['贡献与核查'], fields['专项复核']].filter(Boolean).join(' ')),
    };
  });
}

// ---------------------------------------------------------------------------
// 2. Parse Case Bank (C001-C032)
// ---------------------------------------------------------------------------
const ON_SLIDE_C = new Set(['C001', 'C002', 'C003', 'C005', 'C022', 'C023', 'C024', 'C025', 'C026', 'C027', 'C028', 'C029', 'C030', 'C031', 'C032']);
const RESTRICTED_C = new Set(['C011', 'C019']);
const MEMBER_C = {
  M1: { primary: ['C028'], backup: ['C029'] },
  M2: { primary: ['C002', 'C003', 'C028', 'C029', 'C022', 'C023', 'C024', 'C025', 'C026'], backup: ['C021', 'C027', 'C001', 'C004', 'C006'] },
  M3: { primary: ['C005', 'C030', 'C031', 'C032'], backup: ['C004', 'C006', 'C012', 'C013', 'C014', 'C015', 'C028', 'C029'] },
  M4: { primary: ['C027', 'C028'], backup: ['C001', 'C021', 'C022', 'C023', 'C024', 'C025', 'C026', 'C030', 'C031', 'C032'] },
  M5: { primary: ['C001'], backup: ['C028', 'C029'] },
};

function parseCases() {
  const raw = read('evidence/case-bank.md');
  const map = new Map();

  // Standalone headings (## C001, ## C002, ## C003, ## C019, ### C021..C029)
  for (const m of raw.matchAll(/^#{2,3} (C\d{3})\n\n([\s\S]*?)(?=\n#{2,3} |\n*$)/gm)) {
    const id = m[1];
    const body = m[2].trim();
    const titleMatch = body.match(/^\*\*([^*]+)\*\*/);
    const title = titleMatch ? titleMatch[1].replace(/[。.]$/, '') : id;
    const text = stripMdLinks(body);
    let group = '核心路径案例';
    if (id === 'C001') group = '资助与过渡支持（公开报道）';
    else if (['C002', 'C003'].includes(id)) group = '前期投入与准备（S046）';
    else if (id === 'C019') group = '待核线索（不入主干）';
    else if (/^C02[1-7]$/.test(id)) group = '留英研究生融资路径（S035）';
    else if (['C028', 'C029'].includes(id)) group = '改道或搁置留学计划';
    map.set(id, {
      id,
      title,
      group,
      text,
      sources: extractIds(body, 'S'),
      evidences: extractIds(body, 'E'),
    });
  }

  // Table rows (<a name="c004"></a>C004 | ...)
  const lines = raw.split('\n');
  let curSec = '';
  for (const line of lines) {
    if (line.startsWith('## ')) curSec = line.replace(/^##\s+/, '').trim();
    const tm = line.match(/^\|\s*<a name="c\d+"><\/a>(C\d{3})\s*\|(.+)\|$/);
    if (!tm) continue;
    const id = tm[1];
    const cols = tm[2].split('|').map((c) => c.trim());
    const joined = cols.join(' ');
    let group = curSec;
    if (curSec.includes('S046')) group = '前期投入与准备（S046）';
    else if (curSec.includes('S032')) group = '返国就业与资本转换（S032 前期拓展）';
    else if (curSec.includes('S102')) group = '中美合办大学同校分流（S102）';
    const nameMatch = cols[0].match(/^([A-Za-z\u4e00-\u9fff]+（化名）)/);
    const title = nameMatch ? nameMatch[1] : `${id} · ${group}`;
    map.set(id, {
      id,
      title,
      group,
      background: stripMdLinks(cols[0] || ''),
      observed: stripMdLinks(cols[1] || ''),
      mechanism: stripMdLinks(cols[2] || ''),
      locator: stripMdLinks(cols[3] || ''),
      text: stripMdLinks(cols.join(' ｜ ')),
      sources: extractIds(joined + ' ' + curSec, 'S'),
      evidences: extractIds(joined, 'E'),
    });
  }

  const list = [...map.values()].sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
  return list.map((c) => {
    const members = Object.entries(MEMBER_C)
      .filter(([, cfg]) => cfg.primary.includes(c.id) || cfg.backup.includes(c.id))
      .map(([mid]) => mid);
    const primaryMembers = Object.entries(MEMBER_C)
      .filter(([, cfg]) => cfg.primary.includes(c.id))
      .map(([mid]) => mid);
    const usage = RESTRICTED_C.has(c.id)
      ? 'restricted'
      : ON_SLIDE_C.has(c.id)
        ? 'deck'
        : c.group.includes('S032')
          ? 'early'
          : 'backup';
    return { ...c, members, primaryMembers, usage };
  });
}

// ---------------------------------------------------------------------------
// 3. Parse Source Registry (S001-S140 + SR01-SR16)
// ---------------------------------------------------------------------------
function parseSources() {
  const raw = read('evidence/source-registry.md');
  const sources = {};
  const blocks = raw.split(/\n(?=### S\d+)/).slice(1);
  for (const b of blocks) {
    const id = b.match(/^### (S\d+)/)[1];
    const head = (b.match(/\n\*\*([^*]+)\*\*([^\n]*)/) || [, '', '']);
    const title = head[1].trim();
    const meta = head[2].replace(/^\s*·\s*/, '').trim();
    const urlLine = (b.match(/- \*\*出版标识与原址\*\*[　\s]+([^\n]+)/) || [, ''])[1];
    const availLine = (b.match(/- \*\*本地与可得性\*\*[　\s]+([^\n]+)/) || [, ''])[1];
    const evLine = (b.match(/- \*\*证据与报告\*\*[　\s]+([^\n]+)/) || [, ''])[1];
    sources[id] = {
      id,
      title,
      meta,
      urls: extractUrls(urlLine),
      locator: stripMdLinks(urlLine),
      avail: stripMdLinks(availLine),
      evidences: extractIds(evLine, 'E'),
    };
  }
  for (const line of raw.split('\n')) {
    const tm = line.match(/^\|\s*<a name="(sr\d+)"><\/a>(SR\d+)\s*\|(.+)\|$/);
    if (!tm) continue;
    const id = tm[2];
    const cols = tm[3].split('|').map((c) => stripMdLinks(c));
    sources[id] = {
      id,
      title: cols[0] || id,
      meta: `${cols[1] || ''} · 内部研究报告`,
      urls: [],
      locator: cols[2] || '',
      avail: cols[3] || '',
      evidences: extractIds(line, 'E'),
    };
  }
  return sources;
}

// ---------------------------------------------------------------------------
// 4. Import live presentation data (EN & ZH scripts, redlines, budgets, 8 Q&As)
// ---------------------------------------------------------------------------
async function loadPresentation() {
  const loadLang = (lang) => {
    const code = `
      globalThis.ESSAY_LANG = ${JSON.stringify(lang)};
      const { SCENES } = await import('./presentation/motion-essay/src/essay/scenes/index.js');
      const { QA } = await import('./presentation/motion-essay/src/essay/qa.js');
      const { TEAM, CHAPTERS } = await import('./presentation/motion-essay/src/essay/team.js');
      const out = {
        scenes: SCENES.map((sc) => ({
          id: sc.id,
          timedIndex: sc._timedIndex || null,
          chapter: sc.chapter,
          chapterTitle: (CHAPTERS[sc.chapter] || {}).t || '',
          speaker: sc.speaker,
          budget: sc.budget || 0,
          title: sc.title || sc.id,
          redline: sc.redline || '',
          beats: sc.beats.map((bt) => ({
            id: bt.id,
            pdf: !!bt.pdf,
            note: bt.note || '',
            src: (bt.src || sc.src || '').replace(/<[^>]+>/g, ''),
          })),
        })),
        qa: QA.map((x) => ({ ...x })),
        team: TEAM.map((m) => ({ ...m })),
      };
      process.stdout.write(JSON.stringify(out));
    `;
    const stdout = execFileSync(process.execPath, ['--input-type=module', '-e', code], { cwd: ROOT, encoding: 'utf8' });
    return JSON.parse(stdout);
  };
  const en = loadLang('en');
  const zh = loadLang('zh');

  // Merge EN + ZH scenes cleanly
  const scenes = en.scenes.map((sc, i) => {
    const z = zh.scenes[i];
    return {
      ...sc,
      titleZh: z.title,
      chapterTitleZh: z.chapterTitle,
      redlineZh: z.redline,
      beats: sc.beats.map((b, j) => ({
        ...b,
        noteZh: (z.beats[j] && z.beats[j].note) || '',
        srcZh: (z.beats[j] && z.beats[j].src) || '',
      })),
    };
  });

  const deckQa = en.qa.map((q, i) => ({
    id: `Q${i + 1}`,
    tier: 'core',
    who: q.who,
    go: q.go,
    qEn: q.q,
    qZh: zh.qa[i].q,
    aEn: q.a,
    aZh: zh.qa[i].a,
    eids: [...new Set([...extractIds(q.q + ' ' + q.a, 'E')])],
    cids: [...new Set([...extractIds(q.q + ' ' + q.a, 'C')])],
  }));

  return { scenes, deckQa, teamEn: en.team, teamZh: zh.team };
}

// ---------------------------------------------------------------------------
// 5. Curated Member Briefings, Extended Q&As, Thesis/Analysis/Conclusions
// ---------------------------------------------------------------------------
const MEMBER_META = [
  {
    id: 'M1', no: 1, name: 'Zebin Chen',
    roleEn: 'Phenomenon & Context', roleZh: '现象与背景',
    gates: ['apply', 'offer', 'enroll'],
    scenesRange: 'Scenes 1–5（开场 · 为什么问 · 分工 · 北大构成 · BCSPS 漏斗）',
    subQEn: 'Even after students enter an elite Chinese university, does family socioeconomic background still shape overseas postgraduate access — and at which exact gates does the gap appear?',
    subQZh: '进入精英大学之后，学生的海外深造机会是否仍有阶层差异？具体出现在意愿、准备、申请、录取还是入学哪一道关口？',
    mustProve: [
      '用真实个案 C028（华科前 10% S 同学）+ 清华 18.4%（E80）/ 北交大 16.28%（E82）确立选题规模与现实张力。',
      '搭好全组三概念骨架：地位获得模型（Blau–Duncan / Wisconsin）→ 资本引擎 → EMI（待检验视角）。',
      '用北大 2017 届（E51：优势家庭 69.7%→86.5%，工农 18.6%→7.3%）给出单校强线索，并用 BCSPS 15 校追踪（E76–E79）证明分层前置在「申请（277）」与「录取（251）」两关。',
    ],
    theoryLinks: [
      'Status Attainment Model（Blau & Duncan 1967，Lecture 4 pp.3–5）：把“本人教育 U”展开为五道教育转折关口。',
      'Wisconsin Model（Sewell et al.，Lecture 4 pp.8–9）：先赋背景不仅直接作用，还经由成绩、重要他人与抱负间接进入教育转折。',
    ],
    counterEvidence: [
      'E79 在 251 名已获录取者中未检出显著入学 SES 梯度 → 不可说“家庭在入学不重要”，应解释为小样本与申请前自选择（预算前置过滤）。',
      'E114 / E122 证明精英大学确实大幅缩小了“校际差距”，但未消除“校内毕业后深造分层”。',
    ],
    handoff: '在 f6 抛出悬念：“Why did 1,649 never apply? Let’s hand over to Zhiwei.” 交棒给 M2。',
  },
  {
    id: 'M2', no: 2, name: 'Zhiwei Ma',
    roleEn: 'Economic Capital', roleZh: '经济资本',
    gates: ['prep', 'apply', 'offer', 'enroll'],
    scenesRange: 'Scenes 6–8（钱：一次备齐 · 分档与出资 · 沿路真实案例）',
    subQEn: 'How does family ability to pay — especially up-front liquid wealth rather than yearly income — constrain preparation, application, tier choice, and enrollment?',
    subQZh: '家庭支付能力（特别是签证与出发前的流动资金存量）如何在准备、申请、院校分档与入学环节改变可行选项？',
    mustProve: [
      '对照国内全日制学硕 ¥8,000/年上限（E71）与英国学生签首年 £22,610–£38,170 模拟门槛（E70 + E72），强调“一次拿得出来”的流动性存量约束（Lecture 5 p.5）。',
      '主动定界：这里聚焦“自费授课型硕士”；全奖博士走另一条路，但前期语言/科研/申请准备同样耗费资源。',
      '展示横向价差（英国前 100 名学费是 1000 名以外的 2.83 倍，E72）与家庭出资结构（江苏已出国者 >90% 靠父母亲友，E73），再以 C002/C003 → C028 → C029（Yuan 原话）→ C022–C026 串起四关案例。',
    ],
    theoryLinks: [
      'Economic Capital & Stock vs. Flow（Lecture 4 p.12；Lecture 5 p.5）：签证资金证明考验的是可动用流动资产（存量），而非年薪（流量）。',
      'Effectively Maintained Inequality（EMI，Lucas 2001，Lecture 4 pp.38–40）：2.83 倍排名价差提示横向分层线索（诚实标明本土同队列数据仍待检验）。',
    ],
    counterEvidence: [
      'E73 的 91.4%–93.7% 是“已出国者”出资构成，不能反推“没出国的人都缺钱”。',
      'C022–C027 显示部分学生通过债务、个人工作储蓄与兼职完成学业，说明经济约束并非绝对铁律，但需付出更高风险与财务代价。',
    ],
    handoff: '在 k6 点出“stock vs. flow”后说：“Next, Qiuyu will look beyond money.” 交棒给 M3。',
  },
  {
    id: 'M3', no: 3, name: 'Qiuyu Zhao',
    roleEn: 'Social & Cultural Capital', roleZh: '社会与文化资本',
    gates: ['will', 'prep', 'apply'],
    scenesRange: 'Scenes 9–10（接触得到，用得上吗 · 同一所学校，两条路）',
    subQEn: 'How do family networks, campus peers, institutional habitus, and unwritten application scripts sort students inside the same university — and why does having a contact not equal mobilizing useful resources?',
    subQZh: '家庭人脉、校园同伴、制度惯习与隐性申请规则如何在同一校园内分流学生？为什么“接触得到关系”不等于“动员出有用资源”？',
    mustProve: [
      '用 Aron（C005）直观讲清 Nan Lin 核心命题：家人介绍的中介信息弱（reachable），语言班同伴给的具体申报经验才真正起作用（mobilized）。',
      '用北大 36 人访谈 + 11 场活动（E84）与精英校化学系访谈（E83）讲清 Bourdieu 制度惯习：校园在传递“应该去哪里”的隐性脚本，但能否进入脚本存在差异。',
      '用中外合办校 23 人访谈（E85，C030–C032）展示同一校园内，信息渠道、同伴比较与成本/学科权衡如何把学生分流为海外（13）与国内（10）。',
    ],
    theoryLinks: [
      'Social Capital（Nan Lin，Lecture 4 pp.18–23）：严格区分网络中可接触的资源（accessible）与特定行动中实际动员的资源（mobilized）。',
      'Cultural Capital & Institutional Habitus（Bourdieu，Lecture 4 p.29）：非明文的申请规则与“理所当然的升学脚本”让结构分流看上去像个人选择。',
    ],
    counterEvidence: [
      'C031 / C032 表明学科适配与国内就业认可是真实的理性偏好（竞争解释），不可把所有留国内选择简单归因于“缺资本”。',
      'E84 仅访谈优势家庭成功者、E85 为合办校且收入/GPA 未知 → 只能证明机制存在，无法估计社会与文化资本的独立净效应或比例。',
    ],
    handoff: '在 r5 抛出最强反驳：“Next, Yueyang asks the toughest counter-question: what about grades?” 交棒给 M4。（Q&A 主答 Q3、第一主答 Q8！）',
  },
  {
    id: 'M4', no: 4, name: 'Yueyang Rao',
    roleEn: 'Merit & Family Advantage', roleZh: '学业与家庭优势',
    gates: ['prep', 'apply', 'offer'],
    scenesRange: 'Scenes 11–12（成绩与家庭并存 · “成绩”从哪里来）',
    subQEn: 'When we hold grades and overseas exchange equal, does family background disappear? And are merit signals themselves (GPA, test scores, holistic portfolios) truly neutral?',
    subQZh: '控制住 GPA 和短期海外经历之后，家庭背景还显著吗？成绩、语言考试、整体评估等“成就信号”本身是否中立？',
    mustProve: [
      '直面最自然反驳“拿 offer 不就是看成绩吗？”：北大 Table 3 Model 5（E20，N=1,367）显示 GPA（OR=4.014）、短期海外经历（2.174）、家庭经济档位（1.755）同时显著——并存而非替代。',
      '用 BCSPS 两条补充证据强化机制：多分类 logit（E61）显示家庭背景显著推高海外读研 vs 国内读研；同一队列对比（E77/E78）显示标准化考研 SES 接近 0，而海外整体评估显著为正。',
      '追问“成绩上游”：中国高考英语听力扩大城乡差距约 30%（E115）、美国 SAT 重考解释约一成收入差距（E118）、Ivy-Plus 同分前 1% 入学率 2 倍+（E117），对照 S（C028）与 Casper（C027）。',
    ],
    theoryLinks: [
      'Ascription vs. Achievement（Blau–Duncan / Wisconsin，Lecture 4）：先赋与后致不是非此即彼，先赋资源会提前渗入后致“成就信号”。',
      'Human & Cultural Capital Conversion（Becker / Bourdieu）：海外整体评估（文书、推荐信、交流履历）比单一笔试更容易将家庭资本兑换为“优秀”。',
    ],
    counterEvidence: [
      'GPA 本身在各模型中确实是强预测因子，国内考试路径的家庭梯度也明显弱于海外申请。',
      'E68 在“合并国内外读研 vs 工作”模型中报告负的收入×成绩交互，但该模型未拆海外专属，不可写成“高 GPA 抵消出国劣势”。',
    ],
    handoff: '在 h4 收束后说：“Now Xiaoyu will ask whether university aid can close this gap.” 交棒给 M5。',
  },
  {
    id: 'M5', no: 5, name: 'Xiaoyu Fang',
    roleEn: 'Institutions & Conclusions', roleZh: '制度支持与结论',
    gates: ['prep', 'enroll'],
    scenesRange: 'Scenes 13–16（钱什么时候到 · 什么有效 · 部分均衡器批判 · 三层结论）',
    subQEn: 'Under what institutional design conditions can university aid and coaching actually narrow family-background gaps — and what are our three-tier conclusions and honest limits?',
    subQZh: '高校资助与指导在什么制度设计下才真正缩小差距？全组如何以三层证据强度收束结论并完成对“大拉平器”等迷思的批判？',
    mustProve: [
      '揭示“时间点即公平”：北大交流后发放（E109）、复旦回国后评估且 GPA≥3.8/TOEFL≥110（E92）构成垫资缺口；英国 Turing 首年 96% 受访高等教育学生仍动用计划外资金（E102）；密歇根 HAIL 申请前承诺免学费使申请率 26%→68%（E106）。',
      '对比欧美实验“有效（确定/前置/需求型/持续辅导：E104/E106/E111/E112/E120）”vs“无效或反效果（群发/短信/轻量模块/绑校择优：E105/E110/E119/E123）”，结合 Xin Yang（C001），给出本土低成本减摩建议（预支 + 早告知）。',
      '完成 Extensions 三大批判（部分均衡器 E114/E122、非中立成绩、二次筛选悖论）与终章模型回收的三层结论（实线强观测 / 虚线机制 / 问号待检验），以李华金句收尾。',
    ],
    theoryLinks: [
      'Institutions & Opportunity Structure + Liquidity Constraints（Lecture 5 p.5）：同一资助规则的发放时点与门槛顺序，决定谁被提前筛出。',
      'Partial Equalizer & Stratification Relocation（Extensions 批判）：精英大学缩小校际差距，却把分层位移到毕业后深造路径。',
    ],
    counterEvidence: [
      '中国五校只公开资助规则与门槛，缺乏分家庭背景的申请/获助/放弃分母与因果缩差评估，绝不可宣称“已证实缩小/扩大差距”。',
      '欧美本科 RCT（HAIL 等）与 C001（海外本科+竞赛+捐赠者接触）均不可直接搬运效应量至中国研究生。',
    ],
    handoff: '停在 z5 结论页进入 Q&A（不要切到黑屏；需要查文献时再按 → 翻到 c1 参考文献页，按 Q 呼出 Q&A 预案）。',
  },
];

const EXTENDED_QA = [
  {
    id: 'Q9', tier: 'extended', who: 'M2 / M4', go: 'money1',
    qEn: 'Q9 What about fully funded PhDs or CSC scholarships? Doesn’t focusing on UK taught master’s overstate the cash barrier?',
    qZh: 'Q9 那全奖博士或 CSC 国家公派呢？只算英国自费授课硕是不是夸大了资金门槛？',
    aEn: 'Great question — we explicitly separate self-funded taught master’s from funded PhDs in Chapter 2. Funded PhDs remove tuition and living-cost barriers after admission, which is a real upward track for strong students. Yet two frictions remain: (1) getting competitive for a funded PhD still depends on upstream research labs, exchanges, language tests, and application fees (prepare/apply gates, E20/E77/E115); and (2) even C028 (top 10% at HUST with an exchange) weighed his PhD odds against self-funded master’s cost and stayed home.',
    aZh: '很好的追问——我们在第二章已明确区分自费授课硕与全奖博士。全奖博确实能消除入学后的学费与生活费障碍，也是优秀学生的真实通道；但两道摩擦仍在：① 竞争全奖博本身依赖前置科研、交换、语言和申请投入（E20/E77/E115）；② 华科前 10% 的 S 同学（C028）正是在权衡全奖博概率与自费硕成本后改走本校推免。',
    eids: ['E20', 'E70', 'E72', 'E77', 'E115'], cids: ['C028'],
  },
  {
    id: 'Q10', tier: 'extended', who: 'M1 / M5', go: 'end',
    qEn: 'Q10 What happens AFTER they graduate abroad? Do returnees actually earn more or face job-market screening?',
    qZh: 'Q10 出国读研之后呢？海归回国在就业和收入上真的有优势，还是也会被筛选？',
    aEn: 'Career returns lie in our early exploration modules rather than our core causal claim (shown as “beyond this study” on the final model). Our repository documents mixed patterns: audit studies find returnees can receive lower or context-dependent callback rates depending on employer type and school rank (E29–E35), while wage analyses find positive premiums for overseas postgraduates in specific datasets (E21) alongside sharp institutional/rank sorting and family-network mobilization in job search (E37, E53, C007–C016). Because these studies track different cohorts, we keep access and labor-market returns strictly separate.',
    aZh: '毕业后的就业与收入回报属于我们前期探索模块（终章模型右侧标注“beyond this study”）。库内证据显示分化同样明显：简历审计发现海归回访率依雇主类型与院校层次而异（E29–E35）；收入研究在特定样本见到海外研究生溢价（E21），但求职中高度依赖院校排名筛选与家庭/校友网络动员（E37、E53、C007–C016）。因样本与队列不同，我们在汇报中严守边界、不把入口差距与就业回报硬拼成一条因果链。',
    eids: ['E21', 'E29', 'E30', 'E37', 'E53'], cids: ['C007', 'C012', 'C013'],
  },
  {
    id: 'Q11', tier: 'extended', who: 'M1 / M2', go: 'why',
    qEn: 'Q11 Between 2011 and 2026, China saw surging domestic grad applications, higher 保研 rates, and geopolitical shifts. Does your argument still hold today?',
    qZh: 'Q11 从 2011 到 2026，国内考研热、保研率上升、国际局势都在变，旧面板的结论今天还成立吗？',
    aEn: 'We acknowledge that 2011 BCSPS and 2017 PKU cannot measure exact 2026 effect sizes — that lack of a 2020s SES-stratified panel is a real data gap we highlight. However, two verified 2024–2026 facts show the structural mechanism has not disappeared: (1) study abroad remains a major track at elite campuses (18.4% at Tsinghua E80, 16.28% at BJTU E82 in 2024); and (2) up-front visa liquidity thresholds have risen (2026 UK London maintenance £1,570/mo E70; Canada C$23,448 E10). When domestic 保研 competition intensifies and overseas costs rise, family cushions can matter even more at the decision fork.',
    aZh: '我们完全承认 2011 年 BCSPS 和 2017 年北大调查无法估计 2026 年的精确效应量——缺 2020 年代分 SES 面板本身就是核心空白。但两条 2024–2026 一手事实说明结构张力仍在：① 精英校出海仍是主要轨道（2024 届清华 18.4% E80、北交大 16.28% E82）；② 英加签证流动资金门槛持续走高（2026 伦敦 £1,570/月 E70、加拿大 C$23,448 E10）。当国内保研更卷、海外现金门槛更高，家庭缓冲在分岔口依然关键。',
    eids: ['E80', 'E82', 'E70', 'E10', 'E76'], cids: ['C028'],
  },
  {
    id: 'Q12', tier: 'extended', who: 'M2 / M5', go: 'money2',
    qEn: 'Q12 You introduced EMI as one of your three course concepts, yet placed it in Tier 3 (“to be tested”). Why include it?',
    qZh: 'Q12 你们把 EMI 列为三大课堂概念之一，最后又放进“待检验”，为什么还要用它？',
    aEn: 'That is deliberate epistemic discipline. In Lecture 4, EMI asks whether inequality shifts from “whether you access a stage” to “which tier or quality you access.” We see strong structural hints — UK top-100 master’s fees average 2.83× those below rank 1,000 (E72), Jiangsu simulations show destination shifts with income (E19/E67), and PKU students actively sort by prestige (E84). Yet no single dataset links family SES, Chinese elite cohort, school rank, and net funding together. Calling EMI an “open lens” lets us apply the course concept honestly without overclaiming.',
    aZh: '这是有意保持的学术诚实。Lecture 4 的 EMI 追问不平等是否从“能不能进入”转向“进入哪一档质量”。我们看到了清晰线索——英国 Top 100 硕士学费是 1000 名外的 2.83 倍（E72）、江苏模拟显示目的地随收入变化（E19/E67）、北大受访者按声望分层筛选（E84）——但目前没有任何单一数据集把中国精英校同队列的家庭 SES、目的地排名与净资助联测在一起。把 EMI 明确标为“待检验视角”，既应用了课堂概念，又绝不越界吹嘘。',
    eids: ['E72', 'E19', 'E67', 'E84'], cids: [],
  },
  {
    id: 'Q13', tier: 'extended', who: 'M3 / M1', go: 'team',
    qEn: 'Q13 Why did you rely on published papers, handbooks, and official notices instead of interviewing classmates here at HKUST(GZ)?',
    qZh: 'Q13 为什么全部采用已发表文献、飞跃手册和校方公告，而没有亲自访谈港科广同学？',
    aEn: 'Under the course instructions (p. 3), real-life stories can come from academic papers, public reports, or interviews. Because family income, debt, and financial withdrawal are sensitive topics — and a handful of convenience interviews at one brand-new campus cannot establish population gradients — we paired peer-reviewed panel surveys (PKU E20/E51, BCSPS E76–E79/E61) with published ethnographic/handbook cases that passed IRB or public documentation (C001–C032), while checking every number back to original tables.',
    aZh: '课程说明第 3 页明确允许真实案例来自学术论文、公开报道或个人访谈。家庭收入、借债和因钱放弃留学属于敏感隐私，且单一新校区的少量便利访谈难以建立总体梯度；因此我们选择用同行评议追踪面板（北大 E20/E51、BCSPS E76–E79/E61）奠定总体事实，搭配经伦理审查或公开存档的真实人物轨迹（C001–C032），并逐一核回原表与原文页码。',
    eids: ['E20', 'E51', 'E76', 'E84', 'E85'], cids: ['C028', 'C029', 'C001'],
  },
  {
    id: 'Q14', tier: 'extended', who: 'M2 / M5', go: 'timing',
    qEn: 'Q14 How does “wealth stock vs. income flow” actually show up in your evidence if most surveys only measure family income?',
    qZh: 'Q14 大多数问卷只测家庭收入，你们凭什么强调“流动资产存量 vs. 收入流量”？',
    aEn: 'Exactly — that measurement gap is one of our key analytical critiques. Existing Chinese surveys (E20 self-rated income tiers, E61 2009 household income) only observe income flow, not liquid wealth. We infer the liquidity-stock bottleneck from three institutional and qualitative anchors: (1) visa rules requiring 9 months of living costs plus unpaid tuition held in cash before departure (E70, E10); (2) university exchange grants paid only after return (E92, E109) and UK Turing’s 96% unplanned-funds finding (E102); and (3) borrowers in Liu’s UK interviews (C022–C027) and Yuan’s post-offer pause (C029).',
    aZh: '这正是我们的核心方法论观察之一。现有中国调查（E20 自评收入档位、E61 家庭年收入）确实只测了收入流量而非流动资产；我们是从三条制度与质性锚点识别出“流动性存量瓶颈”：① 英加签证强制出发前账户冻结 9 个月生活费 + 未缴学费（E70、E10）；② 高校资助普遍在交流结束或回国后发放（E92、E109）且英国 Turing 96% 受访高等教育学生动用计划外资金（E102）；③ 留英借债个案（C022–C027）与录取后因学费搁置（C029）。',
    eids: ['E20', 'E61', 'E70', 'E10', 'E92', 'E109', 'E102'], cids: ['C022', 'C027', 'C029'],
  },
];

const REDLINES_8 = [
  { no: 1, topic: '构成比 ≠ 概率；OR ≠ 效应量排名', eids: ['E20', 'E51', 'E60', 'E61', 'E68'], members: ['M1', 'M4'],
    say: '农工家庭占全体受访者 18.6%、占海外 offer 获得者 7.3%（E51）；自报经济每升 1 档对应条件 odds 1.755 倍（E20）；E68 负交互针对“合并国内外读研 vs 工作”。',
    not: '“86.5% 精英家庭学生拿了 offer”“收入升一档概率高 75.5%”“GPA（4.014）比家庭（1.755）重要两倍多”“李忠路证明高 GPA 抵消出国劣势”。' },
  { no: 2, topic: 'BCSPS 同体系样本重叠', eids: ['E76', 'E77', 'E78', 'E79', 'E61', 'E68', 'E18'], members: ['M1', 'M4'],
    say: 'Hu（E76–E79）、李忠路（E61/E68）与 E18 同属 BCSPS 体系（2006/2008 级重叠），作多阶段/多结局互补切片。',
    not: '“三四项独立追踪研究反复证实了北京高校差距”。' },
  { no: 3, topic: '上游幸存者筛选与 46.1% 应答率', eids: ['E20', 'E51', 'E114', 'E116'], members: ['M1', 'M4', 'M5'],
    say: '在已历经严苛上游筛选（E114/E116）的北大 2017 届受访样本（应答率 46.1%）内部仍见显著梯度，说明精英校是“部分均衡器”。',
    not: '“北大样本证明精英大学根本没拉平起跑线”“中国顶尖校富家出国机会是农工 6.3 倍”。' },
  { no: 4, topic: 'E79 入学不显著与分母误读', eids: ['E79', 'E76', 'E74', 'E75'], members: ['M1', 'M2'],
    say: '251 名获录取者中 216 人入学（86.1%；占 277 名申请者 78.0%）；未检出显著 SES 关联不能等同于资金无障碍，更可能反映申请前自选择。',
    not: '“拿到 offer 后家庭背景就不影响入学了”“86.1% 的申请者最终入学”。' },
  { no: 5, topic: '评审方式与学生路径自选捆绑', eids: ['E78', 'E87', 'E117'], members: ['M4'],
    say: '海外整体评估路径呈现更强家庭梯度，与 Ivy-Plus 机制呼应（E117），但与学生自选和费用绑定，非纯评审规则因果效应。',
    not: '“Hu 等证明改用统一笔试就能拉平出国差距”“Hall（E87）证明中国申博不看 GPA 只看推荐信”。' },
  { no: 6, topic: '跨国跨阶段外推（欧美本科 → 中国硕博）', eids: ['E103', 'E104', 'E105', 'E106', 'E110', 'E111', 'E112', 'E119', 'E120', 'E123'], members: ['M4', 'M5'],
    say: '用欧美本科 RCT 与英国 Turing 作“制度设计机制对照”，效应量不直接移植至中国海外硕博。',
    not: '“密歇根 HAIL 证明中国高校提前承诺就能让寒门出国翻倍”“意大利研究证明中国 90% 差距在申请前”。' },
  { no: 7, topic: '五校规则文本 ≠ 本土缩差成效', eids: ['E88', 'E90', 'E91', 'E92', 'E96', 'E97', 'E109', 'E102'], members: ['M5'],
    say: '规则文本确认高绩优叠筛与事后发放条款；结合 Turing 96% 受访高等教育学生动用计划外资金（E102）提出流动性风险，本土缩差幅度待评估。',
    not: '“清华北大资助已有效缩小差距”“复旦北大报销制导致大批贫困生放弃”“96% 受访高校用了计划外资金”。' },
  { no: 8, topic: '未核/受限精确数字不入主干', eids: ['E64', 'E65', 'E66', 'E81', 'E86'], members: ['M1', 'M2', 'M3'],
    say: '背景规模优先用清华 18.4%（E80）与北交大 625/3,840（E82）；受限摘要仅作定性方向备查；C011、C019 不入主干案例。',
    not: '主干口播报北大 2024 届 18.38%、上交 22.18% 全体毕业生口径，或 SR16 未核附表精确数。' },
];

const SYNTHESIS = {
  rqEn: 'How does family socioeconomic background shape students’ access to overseas postgraduate education, even after they have entered elite Chinese universities?',
  rqZh: '即使已经进入中国的精英高校，家庭社会经济背景是否、以及如何继续影响其获得海外深造的机会？',
  thesisEn: 'Entering an elite Chinese university narrows between-school gaps, yet it does not level the playing field for overseas postgraduate education: socioeconomic disparities persist most clearly at the application and admission stages, where family resources operate alongside — rather than being replaced by — academic merit, especially in holistic overseas tracks compared with exam-based domestic routes. Driven by up-front liquidity constraints and unequal mobilization of social and cultural capital, these patterns suggest that institutional support cannot equalize access through nominal provision, light-touch nudges, or post-hoc reimbursement alone, while horizontal differentiation in program quality and funding (EMI) remains an open frontier for cohort-level testing.',
  thesisZh: '考入中国精英大学缩小了校际起跑差距，但并未彻底拉平海外深造的起跑线：现有最直接的证据表明，家庭社会经济背景仍与申请进入与录取阶段的机会差异显著相关，并与学业表现并存——相较考试主导的国内路径，依赖多维履历与前置资源的海外申请路径更易保留阶层梯度。这一分化由前置流动资金约束与社会文化资本的差异化动员共同推动，说明高校支持若停留在名义供给、轻量提醒或事后报销，难以自动转化为均等机会，其公平潜力高度依赖前置确定性资助与持续深度指导；而海外路径内部的质量与资助层级分化（EMI）则是亟待同队列检验的关键延伸。',
  tiers: [
    {
      level: 'Tier 1 · 强观察性直接结论',
      badge: 'SOLID ARROWS · DIRECT EVIDENCE',
      color: 'amber',
      items: [
        { title: '同校内部仍见显著海外 offer 梯度', text: '北大 2017 届（N=1,417，应答率 46.1%）：优势家庭占全体 69.7% → 占获海外 offer 者 86.5%；工农家庭 18.6% → 7.3%（E51）。控制 GPA 与短期海外经历后，自报经济每高一档 OR = 1.755（p<0.01，E20）。清华 18.4%（E80）、北交大 16.28%（E82）确认海外深造是精英校主要轨道。', eids: ['E51', 'E20', 'E80', 'E82'] },
        { title: '家庭分层高度前置在「申请」与「录取」两关', text: 'BCSPS 北京 15 校 2006 级（N=1,926）：277 申请 → 251 获录取（90.6%）→ 216 入学（占获录 86.1% / 占申请 78.0%，E76）。加权估计中家庭 SES 在申请（E77）和申请者获录取（E78）显著为正；251 名获录者入学未检出显著差异（E79，受小样本与申请前预算自选择约束）。', eids: ['E76', 'E77', 'E78', 'E79'] },
        { title: '学业与家庭并存，海外路径比国内读研更放大家庭背景', text: '北大 Model 5 中 GPA（OR=4.014）、短期海外经历（2.174）与家庭经济（1.755）同时显著（E20，单位不同不可排序）。同属 BCSPS 的多分类 logit（N=4,177，E61）显示控制 211 与成绩后，家庭收入与父母教育显著正向关联海外读研，对直接工作无梯度；同队列中海外整体评估梯度显著强于国内统考（E78）。', eids: ['E20', 'E61', 'E77', 'E78'] },
      ],
    },
    {
      level: 'Tier 2 · 中等机制与跨国/上游对照结论',
      badge: 'DASHED ARROWS · MECHANISMS',
      color: 'teal',
      items: [
        { title: '经济资本考验「前置流动资金存量」与融资代价', text: '国内全日制学硕原则上限 ¥8,000/年（E71）vs 英签首年模拟 £22,610–£38,170（E70/E72，且 Top 100 学费为 1000+ 的 2.83 倍）；江苏已出国者 >90% 靠父母亲友（E73）。个案呈现前期投入差（C002/C003）、准备后改道（C028）、录后因学费搁置（C029）与借债/储蓄融资（C022–C027）。', eids: ['E70', 'E71', 'E72', 'E73', 'E58', 'E69', 'E74', 'E75'] },
        { title: '社会与文化资本的关键在于「可接触 ≠ 可动员」', text: 'Aron（C005）显示同伴具体信息胜过家人介绍代理；精英校制度惯习（E83/E84）传递隐性升学脚本；合办校 23 人访谈（E85，C030–C032）展示信息与同伴比较如何把同一校园分流。', eids: ['E83', 'E84', 'E85'] },
        { title: '「学业成绩」本身被上游筛选与评估规则提前浇灌', text: '进入精英校已历经前置筛选（E114/E116）；中国高考英语听力扩大城乡差距约 30%（E115）、美国 SAT 重考解释约一成收入差距（E118）、Ivy-Plus 同分前 1% 入学率 2 倍+（E117）、PISA 2022 弱势生数学韧性仅 10%（E121）。', eids: ['E114', 'E115', 'E116', 'E117', 'E118', 'E121'] },
        { title: '制度支持的公平潜力取决于「前置确定性 + 需求定向 + 持续辅导」', text: '国内五校规则普遍高绩优叠筛（E91/E92/E97）与事后发放（E92/E96/E109）；英国 Turing 首年 96% 受访高等教育学生动用计划外资金（E102）。欧美实验对照：前置承诺/净价免申/需求型助学/持续辅导有效（E104/E106/E111/E112/E120），群发/短信/在线轻量模块零效应（E105/E110/E123），绑校择优反降毕业率（E119）。', eids: ['E92', 'E102', 'E104', 'E105', 'E106', 'E109', 'E110', 'E111', 'E112', 'E119', 'E120', 'E123'] },
      ],
    },
    {
      level: 'Tier 3 · 结构性空白与诚实边界',
      badge: 'QUESTION MARKS · TO BE TESTED',
      color: 'grey',
      items: [
        { title: '缺中国单校同队列分 SES 的全链条微观面板', text: '尚未有一套 2020 年代中国精英高校微观追踪数据，同时贯通“无意愿 → 申请 → offer → 资金落实/放弃原因 → 实际入学”。', eids: ['E20', 'E76', 'E79'] },
        { title: '中国精英校内部 EMI（项目质量/资助分层）待同队列检验', text: '缺乏把家庭 SES、目的地国家、院校排名、自费硕/全奖博与资助后净支出联测的同队列数据，EMI 在本研究中定位为“待检验视角”。', eids: ['E19', 'E67', 'E72', 'E84'] },
        { title: '社会/文化资本独立净效应与国内五校资助缩差因果均未识别', text: 'E84/E85 缺对照与家庭基线；国内五校只公开规则文本而无分家庭背景参与率与因果评估；毕业后就业与职业回报（E21–E53）位于本研究主范围之外。', eids: ['E84', 'E85', 'E90', 'E109'] },
      ],
    },
  ],
  concepts: [
    { no: '01', role: '骨架 · Skeleton', name: 'Status Attainment Model（Blau–Duncan / Wisconsin）', lec: 'Lecture 4 pp.3–5, 8–12', desc: '把“本人教育 U”拆解成五道教育转折关口（意愿 → 准备 → 申请 → offer → 入学），检视先赋出身的箭头何时重新进入。' },
    { no: '02', role: '引擎 · Engine', name: 'Human, Social & Cultural Capital + Stock/Flow', lec: 'Lecture 4 pp.12–30 · Lecture 5 p.5', desc: '经济流动存量（钱一次备齐）、可动员的社会网络（Nan Lin）、制度惯习与隐性申请脚本（Bourdieu），共同驱动资本跨校门转换。' },
    { no: '03', role: '标尺 · Open Yardstick', name: 'Educational Inequality · EMI（对照 MMI）', lec: 'Lecture 4 pp.35–40', desc: '不只问“能不能出国”，还追问“去哪一档院校与项目”（英国 2.83× 学费差、声望区隔）；诚实标明本土同队列联测仍待检验。' },
  ],
  extensions: [
    { myth: '精英大学 = 彻底拉平器', rewrite: '部分均衡器：不平等位移到下一道关口', proof: '中国断点入读精英校提升成年收入近 20 百分位（E114）、美国同校内差距小于跨校（E122）；但校内海外深造仍见阶层梯度（E20/E51/E77–E78）。' },
    { myth: '成绩 = 纯粹的个人努力', rewrite: '先赋资源提前渗进“成就信号”', proof: '高考英语听力改革（E115）、SAT 重考（E118）、Ivy-Plus 非学术评审（E117）与短期海外经历（E20）表明“优秀凭证”需要前置资本浇灌。' },
    { myth: '有资助项目 = 机会均等', rewrite: '先垫付、后报销造成“二次筛选悖论”', proof: '北大/复旦事后发放（E109/E92）+ Turing 96% 计划外资金（E102）+ 轻量提醒零效应（E105/E110/E123）vs 前置确定承诺有效（E106/E112）。' },
  ],
  gates: [
    { gate: '1. 意愿 Aspire', core: 'E18（意愿 vs 实现）、E61（海外 vs 国内读研）', backup: 'E65（合办校倾向）、E17（入校前家长期望）；缺入学基线与抱负动态追踪' },
    { gate: '2. 准备 Prepare', core: 'E20（短期海外经历 OR=2.174）、E58（前期投入）、E83/E84（制度脚本与网络）', backup: 'E85（校内同伴比较）、C002/C003/C005/C028；缺家庭分层投入与使用率' },
    { gate: '3. 申请 Apply', core: 'E76/E77（277/1,926，家庭 SES 显著 > 0）', backup: 'E103（意大利交换主要差距在申请前）、E115/E118；缺未申请 1,649 人退出原因' },
    { gate: '4. 录取 Offer', core: 'E51（北大 offer 构成 86.5% vs 7.3%）、E20（OR=1.755）、E78（251/277，SES 显著 > 0）', backup: 'E78 国内外评审路径对比、E117（Ivy-Plus 整体评估）；路径自选非纯评审因果' },
    { gate: '5. 入学 Enroll', core: 'E79（216/251，未检出显著 SES 梯度）、E70/E10（签证资金证明）、E74/E75（C028/C029）', backup: 'E69（C021–C027 融资代价）、E92/E109/E102（事后发放与垫资压力）' },
    { gate: '6. 分档 EMI（待检验）', core: 'E72（英硕 Top 100 学费 2.83×）、E73（>90% 父母亲友出资）', backup: 'E19/E67（江苏目的地模拟）、E66/E84/E94；缺精英校同队列 SES×质量×资助联测' },
    { gate: '7. 就业与流动（前期延伸）', core: '不在主干因果链内（终章标明 beyond this study）', backup: 'E21–E53（海归回访审计、工资溢价、雇主筛选与家庭关系动员）、C007–C020' },
  ],
};

// ---------------------------------------------------------------------------
// 6. Build the HTML
// ---------------------------------------------------------------------------
async function main() {
  const evidences = parseEvidence();
  const cases = parseCases();
  const sources = parseSources();
  const pres = await loadPresentation();

  const allQa = [...pres.deckQa, ...EXTENDED_QA];

  // Attach member scene/evidence/case/qa indices
  const members = MEMBER_META.map((m) => {
    const scenes = pres.scenes.filter((s) => s.speaker === m.id);
    const totalSec = scenes.reduce((a, s) => a + s.budget, 0);
    const totalWordsEn = scenes.reduce(
      (a, s) => a + s.beats.map((b) => b.note.replace(/\([^)]*\)/g, ' ')).join(' ').split(/\s+/).filter(Boolean).length,
      0,
    );
    const eCfg = MEMBER_E[m.id];
    const cCfg = MEMBER_C[m.id];
    const qas = allQa.filter((q) => q.who.includes(m.id));
    return {
      ...m,
      totalSec,
      totalWordsEn,
      wpm: totalSec ? Math.round((totalWordsEn / totalSec) * 60) : 0,
      scenes,
      primaryE: eCfg.primary,
      backupE: eCfg.backup,
      primaryC: cCfg.primary,
      backupC: cCfg.backup,
      qaIds: qas.map((q) => q.id),
    };
  });

  const DATA = {
    generatedAt: '2026-12-02',
    counts: {
      evidences: evidences.length,
      verified: evidences.filter((e) => e.status === 'Verified').length,
      partial: evidences.filter((e) => e.status === 'Partially Verified').length,
      unverified: evidences.filter((e) => e.status === 'Unverified').length,
      deckE: evidences.filter((e) => e.usage === 'deck').length,
      cases: cases.length,
      deckC: cases.filter((c) => c.usage === 'deck').length,
      sources: Object.keys(sources).length,
      qas: allQa.length,
    },
    members,
    evidences,
    cases,
    sources,
    allQa,
    redlines: REDLINES_8,
    synthesis: SYNTHESIS,
  };

  const jsonSafe = JSON.stringify(DATA).replace(/<\//g, '<\\/');

  const tplPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "team-briefing.template.html");
  const html = fs.readFileSync(tplPath, "utf8").replace("__BRIEFING_DATA__", () => jsonSafe);

  const outPath = path.join(ROOT, 'team-briefing.html');
  fs.writeFileSync(outPath, html, 'utf8');
  console.log(`Built ${outPath} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
  console.log('Summary:', DATA.counts);
}

main().catch((err) => { console.error(err); process.exit(1); });
