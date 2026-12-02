// Scene order = film order. Each scene: { id, chapter, speaker, budget, beats, mount }
// beats: { id, dur (animation seconds), note (speaker script), src?, strap?, hud?, pdf? }
import open from './open.js';
import { why, team } from './intro.js';
import { offer, funnel } from './ch1.js';
import { money1, money2, cases } from './ch2.js';
import { net, fork } from './ch3.js';
import { coexist, merit } from './ch4.js';
import { timing, works } from './ch5.js';
import { equal, end, credits } from './finale.js';

export const SCENES = [open, why, team, offer, funnel, money1, money2, cases, net, fork, coexist, merit, timing, works, equal, end, credits];

// short titles for the presenter view
import { L } from '../lang.js';
const TITLES = {
  open: L('冷开场 · 李华与 S 同学', 'Cold open · Li Hua and S'), why: L('为什么值得问', 'Why ask this'), team: L('分工', 'Who did what'),
  offer: L('同一届北大毕业生', 'One PKU cohort'), funnel: L('差距出现在哪一关', 'Where the gap appears'),
  money1: L('一次备齐的钱', 'Money up front'), money2: L('分档与出资', 'Tiers and who pays'), cases: L('沿路的真实案例', 'Real cases on the road'),
  net: L('接触得到，用得上吗', 'Reachable vs usable'), fork: L('同一所学校，两条路', 'One campus, two roads'),
  coexist: L('成绩与家庭并存', 'Merit and family together'), merit: L('成绩从哪里来', 'Where merit comes from'),
  timing: L('资助什么时候到', 'When aid arrives'), works: L('什么有效', 'What works'), equal: L('部分均衡器（拓展与批判）', 'Partial equalizer (extensions)'),
  end: L('三层结论', 'Three-tier conclusions'), credits: L('参考文献', 'References'),
};
let timed = 0;
SCENES.forEach((s) => { s.title = TITLES[s.id] || s.id; if (s.budget) s._timedIndex = ++timed; });
