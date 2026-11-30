// Every number shown on a slide comes from here. Each entry names its Evidence ID
// in ../../../../evidence/evidence-master.md; tools/check-data.mjs re-reads that
// file and fails if a value is no longer found there.

export const E = {
  // ---- Phenomenon ------------------------------------------------------------
  E80: { tsinghuaAbroad2024: 18.4 },                       // 清华 2024 届本科 出国（境）深造
  E82: { bjtuAbroad: 625, bjtuGrads: 3840, bjtuPct: 16.28 }, // 北交大 2024 届
  E51: {
    n: 1417,
    advantaged: [69.7, 86.5],   // 干部管理 + 专业：受访者 → 获海外 offer 者
    workerFarmer: [18.6, 7.3],  // 城市工薪 + 农业
  },
  E76: { tracked: 1926, applied: 277, admitted: 251, enrolled: 216, admitRate: 90.6, enrollRate: 86.1 },
  // ---- Economic capital ------------------------------------------------------
  E71: { domesticCap: 8000 },                       // 元/生·年，全日制学硕原则上限
  E70: { londonMonthly: 1570, outsideMonthly: 1203, months: 9 },
  E72: { top100: 24040, rank1000: 8480 },           // £/年，英国国际授课硕年均学费
  E73: { parents: [91.4, 92.7, 93.5, 93.7], years: [2015, 2016, 2017, 2018] },
  // ---- Academic merit --------------------------------------------------------
  E20: { n: 1367, response: 46.1, econOR: 1.755, gpaOR: 4.014, abroadOR: 2.174 }, // 应答率在 E20 记录（1,417/3,074）
  E61: { n: 4177, incomeB: 0.498, parentEduB: 0.677, gradeB: -0.204 },
  E115: { urbanRuralGap: 30 },
  E117: { topVsMiddle: 2 },
  E118: { gapShare: 10 },
  E114: { eliteAccessRatio: 2.3, incomeRankGain: 20 },
  // ---- Institutions ----------------------------------------------------------
  E109: { amounts: [1, 2] },                        // 万元，交流结束后一次发放
  E92: { gpa: 3.8, toefl: 110, ielts: 7.0 },
  E102: { unplannedFunds: 96 },
  E106: { apply: [26, 68], enroll: [12, 27] },
};

// Derived, clearly labelled as simulated on the slide.
export const SIM = {
  londonLiving: E.E70.londonMonthly * E.E70.months,                   // £14,130
  firstYearLow: E.E70.londonMonthly * E.E70.months + E.E72.rank1000,  // £22,610
  firstYearHigh: E.E70.londonMonthly * E.E70.months + E.E72.top100,   // £38,170
  priceRatio: E.E72.top100 / E.E72.rank1000,                          // 2.83
};

export const REFS = [
  ['S021', 'Shen, W., Liu, Y., Liu, Y., & Huang, Y. (2022). Elite mobility and conversions of different forms of capital: Study abroad amongst elite graduates from Peking University. Studies in Higher Education.', 'E20 · E51'],
  ['S095', 'Hu, A., Kao, G., & Wu, X. (2020). Can greater reliance on test scores ameliorate the association between family background and access to post-collegiate education? Evidence from the Beijing College Students Panel Survey.', 'E76–E79'],
  ['S081', '李忠路（2016）. 家庭背景、学业表现与研究生教育机会获得.', 'E61'],
  ['S096 · S098', '清华大学（2025）2024 届毕业生就业数据；北京交通大学（2025）2024 届毕业生就业质量年度报告.', 'E80 · E82'],
  ['S089 · S087 · S090', '财政部等（2013）关于完善研究生教育投入机制的意见；UK Home Office, Immigration Rules Appendix Student；UK MAC (2024) Graduate route: rapid review.', 'E71 · E70 · E72'],
  ['S020', 'Yang, S., Ye, X., & He, D. (2023). Global pathways: International graduate school choice of Chinese outbound students.', 'E73'],
  ['S046 · S035 · S094 · S093', 'Lan, S. (2019); Liu, C. (2026); Thomas, J. R. (2026); 华中科技大学 OEI&SES 飞跃手册 (2020).', 'C002–C003 · C022–C027 · C029 · C028'],
  ['S100 · S101 · S102', 'Li, Shen & Xie (2021); Liu, Huang & Shen (2022) Building halos; Lai & Jung (2025) Pathways to master’s education.', 'E83–E85 · C005 · C030–C032'],
  ['S131 · S132 · S134 · S135', 'Jia, Li & Meng (2025); Li, Meng, Mu & Wang (2024); Chetty, Deming & Friedman (2026); Goodman, Gurantz & Smith (2020).', 'E114 · E115 · E117 · E118'],
  ['S109 · S126 · S119', '复旦鸿文赴美交流资助（2026）；北京大学 2026–27 海外学习项目资助通知；DfE (2024) Turing Scheme evaluation of year 1.', 'E92 · E109 · E102'],
  ['S121–S123 · S127–S129', 'Hoxby & Turner (2013); Gurantz et al. (2021); Dynarski et al. (2021); Bird et al. (2021); Barr & Castleman (2025); Burland et al. (2023).', 'E104–E106 · E110–E112'],
  ['S136 · S137 · S139 · S140', 'Cohodes & Goodman (2014); Denning, Marx & Turner (2019); Chetty et al. (2020); Oreopoulos et al. (2020).', 'E119 · E120 · E122 · E123'],
];
