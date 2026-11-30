// MotionHarness entry: the whole presentation is one scene on one timeline.
import { createEssay } from './essay/engine.js';

export default function ({ root, pixelRatio }) {
  root.style.cssText += ';position:relative;width:1920px;height:1080px;overflow:hidden;background:#F3EEE4';
  const essay = createEssay(root, { pixelRatio });
  return {
    prepareFrame(time) { essay.render(time); },
    dispose() { essay.dispose(); },
  };
}
