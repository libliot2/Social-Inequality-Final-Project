import m1 from './m1.js';
import m2 from './m2.js';
import m3 from './m3.js';
import m4 from './m4.js';
import m5 from './m5.js';

// roadmap sections, in speaking order
export const SECTIONS = [
  { key: 'intro', label: '开场与问题' },
  { key: 'phen', label: '现象与背景' },
  { key: 'econ', label: '经济资本' },
  { key: 'social', label: '社会与文化资本' },
  { key: 'merit', label: '学业与家庭' },
  { key: 'inst', label: '制度支持与反思' },
  { key: 'end', label: '结论' },
];

export const SLIDES = [...m1, ...m2, ...m3, ...m4, ...m5];
