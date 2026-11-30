// Group and member details: fill in the names once here and every place that
// shows them (team map, hand-off name straps, presenter view, credits) updates.
// After changing any text, re-run `python3 tools/subset-fonts.py` so the
// bundled fonts contain the new characters.

export const GROUP = {
  no: '第六组',
  en: 'Group 6',
  course: 'UCUG3801 Social Inequality and Social Mobility',
};

export const TEAM = [
  { id: 'M1', no: 1, name: '', module: '现象与背景', part: '开场 · 研究问题 · 第一章', cases: 'C028', checked: 'E51 · E76–E79 · E80 · E82' },
  { id: 'M2', no: 2, name: '', module: '经济资本', part: '第二章', cases: 'C002 · C003 · C029 · C022–C026', checked: 'E70–E73' },
  { id: 'M3', no: 3, name: '', module: '社会与文化资本', part: '第三章', cases: 'C005 · C030–C032', checked: 'E83–E85' },
  { id: 'M4', no: 4, name: '', module: '学业与家庭优势', part: '第四章', cases: 'C027（回扣 C028）', checked: 'E20 · E61 · E115 · E117 · E118' },
  { id: 'M5', no: 5, name: '', module: '制度支持与结论', part: '第五章 · 终章', cases: 'C001', checked: 'E92 · E102 · E104–E123' },
];

export const GROUP_TASKS = ['123 条证据逐条核查', '图表与动画统一', 'Q&A 七题分工', '两次计时彩排'];

export const member = (id) => TEAM.find((m) => m.id === id);

export const CHAPTERS = {
  pro: { k: 'PROLOGUE', t: '序章 · 门后的台阶' },
  c1: { k: 'CHAPTER 01', t: '第一章 · 门后还有差距吗' },
  c2: { k: 'CHAPTER 02', t: '第二章 · 钱：一次备齐' },
  c3: { k: 'CHAPTER 03', t: '第三章 · 接触得到，用得上吗' },
  c4: { k: 'CHAPTER 04', t: '第四章 · 是成绩，还是家庭' },
  c5: { k: 'CHAPTER 05', t: '第五章 · 钱什么时候到' },
  fin: { k: 'FINALE', t: '终章 · 台阶搬到了哪里' },
};
