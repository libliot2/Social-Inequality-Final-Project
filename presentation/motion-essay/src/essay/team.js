// Group and member details. Names appear on the team map, hand-off name straps,
// presenter view and credits. After changing any text, re-run
// `python3 tools/subset-fonts.py` so the bundled fonts contain the new characters.
import { L } from './lang.js';

export const GROUP = {
  no: L('第六组', 'Group 6'),
  en: 'Group 6',
  course: 'UCUG3801 Social Inequality and Social Mobility',
};

export const TEAM = [
  { id: 'M1', no: 1, name: 'Zebin Chen', module: L('现象与背景', 'Phenomenon & context'), part: L('开场 · 研究问题 · 第一章', 'opening · research question · Chapter 1'), cases: 'C028', checked: 'E51 · E76–E79 · E80 · E82' },
  { id: 'M2', no: 2, name: 'Zhiwei Ma', module: L('经济资本', 'Economic capital'), part: L('第二章', 'Chapter 2'), cases: 'C002 · C003 · C029 · C022–C026', checked: 'E70–E73' },
  { id: 'M3', no: 3, name: 'Qiuyu Zhao', module: L('社会与文化资本', 'Social & cultural capital'), part: L('第三章', 'Chapter 3'), cases: 'C005 · C030–C032', checked: 'E83–E85' },
  { id: 'M4', no: 4, name: 'Yueyang Rao', module: L('学业与家庭优势', 'Merit & family advantage'), part: L('第四章', 'Chapter 4'), cases: L('C027（回扣 C028）', 'C027 (with C028)'), checked: 'E20 · E61 · E115 · E117 · E118' },
  { id: 'M5', no: 5, name: 'Xiaoyu Fang', module: L('制度支持与结论', 'Institutions & conclusions'), part: L('第五章 · 终章', 'Chapter 5 · finale'), cases: 'C001', checked: 'E92 · E102 · E104–E123' },
];

export const GROUP_TASKS = L(
  ['123 条证据逐条核查', '图表与动画统一', 'Q&A 七题分工', '两次计时彩排'],
  ['Checked all 123 evidence entries', 'One visual system', 'Q&A: 7 questions shared out', 'Two timed rehearsals'],
);

export const member = (id) => TEAM.find((m) => m.id === id);
export const memberLabel = (m) => L(`成员 ${m.no}`, `Member ${m.no}`);

export const CHAPTERS = {
  pro: { k: 'PROLOGUE', t: L('序章 · 门后的台阶', 'Prologue · Steps Behind the Gate') },
  c1: { k: 'CHAPTER 01', t: L('第一章 · 门后还有差距吗', 'Ch. 1 · Is there still a gap?') },
  c2: { k: 'CHAPTER 02', t: L('第二章 · 钱：一次备齐', 'Ch. 2 · Money, all at once') },
  c3: { k: 'CHAPTER 03', t: L('第三章 · 接触得到，用得上吗', 'Ch. 3 · Within reach, but usable?') },
  c4: { k: 'CHAPTER 04', t: L('第四章 · 是成绩，还是家庭', 'Ch. 4 · Merit or family?') },
  c5: { k: 'CHAPTER 05', t: L('第五章 · 钱什么时候到', 'Ch. 5 · When does the money arrive?') },
  fin: { k: 'FINALE', t: L('终章 · 台阶搬到了哪里', 'Finale · Where did the steps go?') },
};
