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
const TITLES = {
  open: '冷开场 · S 同学', why: '为什么值得问', team: '分工', offer: '同一届北大毕业生', funnel: '差距出现在哪一关',
  money1: '一次备齐的钱', money2: '分档与出资', cases: '沿路的真实案例', net: '接触得到，用得上吗', fork: '同一所学校，两条路',
  coexist: '成绩与家庭并存', merit: '成绩从哪里来', timing: '资助什么时候到', works: '什么有效', equal: '部分均衡器（拓展与批判）',
  end: '三层结论', credits: '参考文献',
};
let timed = 0;
SCENES.forEach((s) => { s.title = TITLES[s.id] || s.id; if (s.budget) s._timedIndex = ++timed; });
