import { L } from './lang.js';

// Every number shown on screen comes from here. Each entry names its Evidence
// ID in evidence/evidence-master.md; tools/check-data.mjs re-reads that file and
// fails if a value is no longer found in its entry.

export const E = {
  // ---- Context ---------------------------------------------------------------
  E80: { tsinghuaAbroad2024: 18.4 },                         // 清华 2024 届本科 出国（境）深造
  E82: { bjtuAbroad: 625, bjtuGrads: 3840, bjtuPct: 16.28 },  // 北交大 2024 届本科
  // ---- Chapter 1: phenomenon ---------------------------------------------------
  E51: { n: 1417, advantaged: [69.7, 86.5], workerFarmer: [18.6, 7.3] }, // 受访者 → 获海外 offer 者（构成比）
  E20: { n: 1367, response: 46.1, econOR: 1.755, gpaOR: 4.014, abroadOR: 2.174 },
  E76: { tracked: 1926, applied: 277, admitted: 251, enrolled: 216, admitRate: 90.6, enrollRate: 86.1, baseline: 2279, schools: 15, strata: 6 },
  // Hu, Kao & Wu 2020: SES index items, controls, and exact family-SES logit coefficients + 95% CI from Online Appendix Table A4 / A5
  E77: { sesItems: 5, controls: 13, apply: [1.220, 1.019, 1.421], admit: [0.825, 0.582, 1.068], gsee: [0.004, -0.067, 0.075], gseeAdmit: [0.108, 0.013, 0.203], applyOR: 3.39, applyOLS: 4.1 },
  E78: { admit: [0.826, 0.579, 1.073], admitOR: 2.28, admitOLS: 13.8, gseeAdmit: [0.142, 0.045, 0.239], gseeAdmitOLS: 2.7 },
  // ---- Chapter 2: economic capital --------------------------------------------
  E71: { domesticCap: 8000 },                                // 元 / 生·年，全日制学硕原则上限
  E70: { londonMonthly: 1570, months: 9 },                    // £ / 月，2026-11-30 起；最多 9 个月
  E72: { top100: 24040, rank1000: 8480 },                     // £ / 年，英国国际授课硕年均学费
  E73: { parents: [91.4, 92.7, 93.5, 93.7], years: [2015, 2016, 2017, 2018] },
  // ---- Chapter 3: social & cultural capital -----------------------------------
  E84: { interviewed: 36, events: 11 },
  E85: { students: 23, abroad: 13, sinoForeign: 5, domesticOther: 5 },
  // ---- Chapter 4: merit ------------------------------------------------------
  E61: { n: 4177, incomeB: 0.498, parentEduB: 0.677 },
  E115: { urbanRuralGap: 30 },
  E117: { topVsMiddle: 2 },
  E118: { gapShare: 10 },
  // ---- Chapter 5 + finale -----------------------------------------------------
  E109: { amounts: [1, 2] },                                  // 万元，交流结束后一次发放
  E92: { gpa: 3.8, toefl: 110, ielts: 7.0 },
  E102: { unplannedFunds: 96 },
  E106: { apply: [26, 68], enroll: [12, 27] },
  E114: { eliteAccessRatio: 2.3, incomeRankGain: 20 },
};

// Derived for one slide, labelled "示意计算 / Simulated" on screen.
export const SIM = {
  londonLiving: E.E70.londonMonthly * E.E70.months,                    // £14,130
  firstYearLow: E.E70.londonMonthly * E.E70.months + E.E72.rank1000,   // £22,610
  firstYearHigh: E.E70.londonMonthly * E.E70.months + E.E72.top100,    // £38,170
  priceRatio: E.E72.top100 / E.E72.rank1000,                           // 2.83
};

// Largest-remainder rounding to whole cells (each waffle cell ≈ 1%)
export function cells(pcts, total = 100) {
  const base = pcts.map((p) => Math.floor(p));
  let left = total - base.reduce((a, b) => a + b, 0);
  const order = pcts.map((p, i) => [p - Math.floor(p), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; k < order.length && left > 0; k++, left--) base[order[k][1]]++;
  return base;
}

// Titles as recorded in evidence/source-registry.md (Chinese-language sources keep
// their original title; the English film adds a translated title in brackets)
export const REFS = [
  [L('北大与北京高校', 'Peking University and Beijing colleges'), [
    ['S021', 'Shen, Liu, Liu & Huang (2022). Elite Mobility and Conversions of Different Forms of Capital: An Investigation of Patterns of Study Abroad amongst Elite Graduates from Peking University in China.', 'E20 · E51'],
    ['S095', 'Hu, Kao & Wu (2020). Can greater reliance on test scores ameliorate the association between family background and access to post-collegiate education? Survey evidence from the Beijing College Students Panel Survey.', 'E76–E79'],
    ['S081', L('李忠路（2016）. 家庭背景、学业表现与研究生教育机会获得.', 'Li, Zhonglu (2016). 家庭背景、学业表现与研究生教育机会获得 [Family background, academic performance and access to graduate education]. Society.'), 'E61'],
    ['S096 · S098', L('清华大学（2025）就业数据新鲜出炉，看看清华毕业生都在哪儿？；北京交通大学（2025）2024 届毕业生就业质量年度报告.', 'Tsinghua University (2025). Graduate destination data [in Chinese]; Beijing Jiaotong University (2025). 2024 Graduate Employment Quality Report [in Chinese].'), 'E80 · E82'],
  ]],
  [L('经济资本', 'Economic capital'), [
    ['S087 · S088', 'UK Home Office. Immigration Rules: Appendix Student; Statement of changes to the Immigration Rules: HC 584 (2026).', 'E70'],
    ['S089 · S090', L('财政部等（2013）关于完善研究生教育投入机制的意见；UK Migration Advisory Committee (2024). Graduate route: rapid review.', 'Ministry of Finance et al. (2013). Opinions on improving the funding mechanism for graduate education [in Chinese]; UK Migration Advisory Committee (2024). Graduate route: rapid review.'), 'E71 · E72'],
    ['S020', 'Yang, Ye & He (2023). Global pathways: new evidence on the international graduate school choice of Chinese outbound students.', 'E73'],
  ]],
  [L('案例', 'Cases'), [
    ['S093', L('华中科技大学 OEI&SES 飞跃手册编委会（2020）. 华中科技大学 OEI&SES 飞跃手册（2020 版）§1.4.', 'HUST OEI & SES Editorial Board (2020). HUST OEI & SES Study-Abroad Handbook, 2020 edition, §1.4 [in Chinese].'), 'C028'],
    ['S046', 'Lan (2019). State-mediated Brokerage System in China’s Self-funded Study Abroad Market.', 'C002 · C003 · C005'],
    ['S094', 'Thomas (2026). The Gendered Ways Families Reduce International Migration and Mobility.', 'C029'],
    ['S035', 'Liu (2026). Navigating structure and agency: disadvantaged Chinese students’ motivations for international education mobility.', 'C022–C027'],
    ['S047–S049', 'Macquarie University. Xin Yang’s Journey; Ritchie’s Odyssey: A Scholarship Story.', 'C001'],
  ]],
  [L('社会与文化资本', 'Social and cultural capital'), [
    ['S100 · S101', 'Li, Shen & Xie (2021). Why students leave Chinese elite universities for doctoral studies abroad; Liu, Huang & Shen (2022). Building Halos.', 'E83 · E84'],
    ['S102', 'Lai & Jung (2025). Pathways to master’s education.', 'E85 · C030–C032'],
  ]],
  [L('学业与上游筛选', 'Merit and upstream selection'), [
    ['S132', 'Li, Meng, Mu & Wang (2024). English Language Requirement and Educational Inequality: Evidence from 16 Million College Applicants in China.', 'E115'],
    ['S135', 'Goodman, Gurantz & Smith (2020). Take Two! SAT Retaking and College Enrollment Gaps.', 'E118'],
    ['S134', 'Chetty, Deming & Friedman (2026). Diversifying Society’s Leaders? The Determinants and Causal Effects of Admission to Highly Selective Private Colleges.', 'E117'],
    ['S131 · S139', 'Jia, Li & Meng (2025). Elite College Education and Social Mobility in China; Chetty, Friedman, Saez, Turner & Yagan (2020). Income Segregation and Intergenerational Mobility Across Colleges in the United States.', 'E114 · E122'],
  ]],
  [L('制度支持', 'Institutional support'), [
    ['S126 · S109', L('北京大学 2026–27 EAP 学生海外学习项目资助通知；复旦鸿文赴美交流资助 2026.', 'Peking University (2026). EAP overseas study funding notice 2026–27 [in Chinese]; Fudan University (2026). Hongwen US exchange grant [in Chinese].'), 'E109 · E92'],
    ['S119', 'DfE. Turing Scheme evaluation of year 1.', 'E102'],
    ['S123 · S129 · S121', 'Dynarski et al. (2021). Closing the Gap; Burland et al. (2023). The Power of Certainty; Hoxby & Turner (2013). Expanding College Opportunities for High-Achieving, Low-Income Students.', 'E106 · E112 · E104'],
    ['S137 · S128', 'Denning, Marx & Turner (2019). ProPelled; Barr & Castleman (2025). Increasing Degree Attainment among Low-Income Students.', 'E120 · E111'],
    ['S122 · S127 · S140 · S136', 'Gurantz et al. (2021); Bird et al. (2021). Nudging at scale; Oreopoulos et al. (2020); Cohodes & Goodman (2014). Merit Aid, College Quality, and College Completion.', 'E105 · E110 · E123 · E119'],
  ]],
  [L('课程概念', 'Course concepts'), [
    ['S091 · S092', L('UCUG3801 Lecture 4–5：Blau & Duncan 地位获得模型与 Wisconsin 模型；人力、社会（Lin）与文化（Bourdieu）资本；EMI（Lucas）与 MMI。', 'UCUG3801 Lectures 4–5: Blau & Duncan status attainment model and the Wisconsin model; human, social (Lin) and cultural (Bourdieu) capital; EMI (Lucas) and MMI.'), L('概念', 'concepts')],
  ]],
];
