// MotionHarness entry: the whole presentation is one scene on one timeline.
import { createDeck } from './deck/deck.js';

export default function ({ root, pixelRatio }) {
  root.style.cssText += ';position:relative;width:1920px;height:1080px;overflow:hidden;background:#F4EFE6';
  const deck = createDeck(root, { pixelRatio });
  return {
    prepareFrame(time) { deck.render(time); },
    dispose() { deck.dispose(); },
  };
}
