// Q&A prep (from analysis/group-research-synthesis.md §四.2). `go` = scene id to jump to.
import { L } from './lang.js';

export const QA = [
  { q: L('Q1 你们是在否定精英大学的向上流动价值吗？', 'Q1 Are you saying elite universities do not help mobility?'), who: 'M1 / M4', go: 'equal',
    a: L('不否定。区分“校际拉平”和“校内残余分层”：E114（断点入读精英大学，成年收入排名 +近 20 百分位）和 E122 说明精英大学大幅缩小校际差距；但 E20/E51/E77–E78 显示它是部分均衡器而非终点拉平器，不平等位移到毕业后深造路径。',
      'No. We separate levelling between universities from stratification that remains inside them. E114 (just clearing the elite-university cutoff raises adult income rank by nearly 20 percentiles) and E122 show elite universities sharply narrow gaps between schools. But E20, E51 and E77–E78 show they are partial equalizers, not finish lines: inequality moves to the postgraduate stage.') },
  { q: L('Q2 E79 拿到 offer 后入学不显著，岂不是和经济约束矛盾？', 'Q2 E79 finds no family gap at enrollment. Doesn’t that contradict the money story?'), who: 'M2', go: 'funnel',
    a: L('恰恰说明约束是前置的：① 251 人小样本，不显著 ≠ 零效应；② 预期性自选择：负担不起的人在申请前（E77、E61）就退出或改走保研（C028），进入 E79 分母的人已被预算筛过；③ 录取后家庭态度改变仍可能中断入学（C029）。',
      'It suggests the constraint acts earlier. (1) With 251 admits, “not significant” is not “zero”. (2) Anticipatory self-selection: students who cannot afford it drop out before applying (E77, E61) or switch to a domestic recommendation (C028), so the E79 sample is already budget-filtered. (3) Families can still withdraw support after an offer (C029).') },
  { q: L('Q3 低收入学生选国内保研，不是更理性的偏好吗？', 'Q3 Isn’t choosing a domestic place simply a rational preference for lower-income students?'), who: 'M3', go: 'fork',
    a: L('承认学科适配与就业稳定是真实的竞争解释（C031/C032）。但 E78 在已经递交海外申请的人里仍见录取梯度；C028 在完成语言和交换后因费用改道；按 Wisconsin 模型与 Bourdieu，偏好本身受信息和抗风险能力塑造（适应性偏好）。',
      'Subject fit and job security are real competing explanations (C031, C032). But E78 still finds an admission gradient among students who did apply abroad; C028 changed course over cost after finishing language tests and an exchange; and in the Wisconsin model and Bourdieu, preferences themselves are shaped by information and the capacity to bear risk (adaptive preferences).') },
  { q: L('Q4 GPA 的 OR=4.014 比家庭 1.755 大得多，不就是成绩更重要？', 'Q4 GPA’s OR of 4.014 dwarfs family’s 1.755. So isn’t merit what matters?'), who: 'M4', go: 'coexist',
    a: L('① 单位不同（GPA 每整 1 分 vs 自评经济每 1 档），不能直接比数值；② 我们的论点是“并存”，控制 GPA 与短期海外经历后家庭档位仍显著；③ E115、E118 表明成绩指标本身已嵌入前期资源。',
      '(1) The units differ — one full GPA point versus one self-rated income tier — so the numbers cannot be ranked. (2) Our claim is coexistence: the family tier stays significant with GPA and short-term overseas experience held constant. (3) E115 and E118 show the merit measures themselves already carry earlier family resources.') },
  { q: L('Q5 数据是不是太旧？BCSPS 几篇是不是重复计数？', 'Q5 Isn’t the data old, and aren’t the BCSPS papers double-counted?'), who: 'M1', go: 'funnel',
    a: L('坦白：E76–E79、E61/E68、E18 同属 BCSPS 体系（2006/2008 级重叠），不作独立复制计数，而是同一追踪体系的互补切片。结合 2024 届高比例出国深造（E80/E82）和 2026 年英加资金门槛（E70/E10/E72），结构性张力仍在；缺 2020 年代同队列分 SES 面板本身就是核心数据缺口。',
      'Fair point. E76–E79, E61/E68 and E18 all come from BCSPS (overlapping 2006/2008 cohorts), so we treat them as complementary slices of one panel, not independent replications. With high study-abroad rates for the class of 2024 (E80, E82) and 2026 UK and Canadian proof-of-funds rules (E70, E10, E72), the structural tension remains; the lack of a 2020s panel split by SES is itself the core data gap.') },
  { q: L('Q6 用北美本科 / 欧洲交换的研究外推中国海外硕博合理吗？', 'Q6 Can US undergraduate or European exchange studies speak to Chinese postgraduates abroad?'), who: 'M5', go: 'works',
    a: L('严格区分：效应量不可移植，制度机制可以对照。国内五校只公开规则、没有因果评估，所以用北美 RCT 与英国 Turing 检验“轻量信息 vs 前置确定承诺”“事后报销 vs 预支”的机制方向，并区分自费授课硕与全奖研究博。',
      'We keep them apart: effect sizes do not transfer, mechanisms can be compared. The five Chinese universities publish rules but no causal evaluations, so we use US RCTs and the UK Turing evaluation only for the direction of mechanisms — light information versus up-front guarantees, reimbursement versus advance payment — and we separate self-funded taught master’s from funded PhDs.') },
  { q: L('Q7 高校预算有限，具体怎么改才不制造新不公？', 'Q7 Budgets are limited. What would you change without creating new unfairness?'), who: 'M5', go: 'timing',
    a: L('低新增成本的“减摩”：① 支付前置化——把交流后发放（北大 E109、复旦 E92）改为出发前预支或直付，覆盖签证与保险；② 确定性前置——申请季前对在库困难生明确资助额度（参考 E106/E112）；③ 把轻量通知升级为持续申请辅导（E111 vs E123），并警惕绑校择优补贴的质量替代（E119）。',
      'Low-cost “friction reduction”: (1) pay up front — turn post-exchange reimbursement (PKU E109, Fudan E92) into an advance or direct payment that covers visa and insurance; (2) give certainty early — tell registered low-income students their aid amount before the application season (see E106, E112); (3) replace light reminders with sustained application coaching (E111 vs E123), and beware merit aid tied to one school (E119).') },
  { q: L('Q8 你们的不少案例来自非 985、合办校或本科生，这和“精英校硕博”的研究问题不跑偏吗？', 'Q8 Several of your cases are non-elite, joint-university, or undergraduate students — doesn’t that stretch your population?'), who: 'M3 / M2', go: 'cases',
    a: L('核心总体证据全部严格锚定中国精英高校：北大 2017 届（E51/E20）、BCSPS 北京 15 校（E76–E79/E61）、华科 S 同学（C028）和 5 名 985/211 留英受访者（C022–C026）。其余案例（如 Lan 的 C002/C003/C005、中外合办校 C030–C032、Casper 与 Xin Yang）只用来拆解流动性、关系动员与持续支持机制，从未用来推断精英校比例。',
      'Our core population claims rest strictly on elite Chinese universities: PKU’s class of 2017 (E51, E20), BCSPS across 15 Beijing universities (E76–E79, E61), HUST’s Student S (C028), and five 985/211 UK interviewees (C022–C026). Outside cases (Lan’s C002/C003/C005, joint-university C030–C032, Casper, and Xin Yang) illustrate mechanisms — liquidity, network mobilization, and sustained aid — and are never used to estimate elite-university shares.') },
];
