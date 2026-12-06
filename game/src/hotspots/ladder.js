// ladder.js — one job: the Brass Ladder hotspot. Climb it and the top shelf
// gives up the brass key — the story's second step.

import { DIALOGUE, LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

export const LADDER_HOTSPOT = {
  id: 'ladder',
  label: 'BRASS LADDER',
  sub: 'the top shelf whispers',
  verb: 'CLIMB',
  x: LAYOUT.ladder.x,
  y: LAYOUT.ladder.y,
  r: LAYOUT.ladder.r,
};

export function useLadder() {
  if (!state.hasKey) {
    state.hasKey = true;
    state.dialogue = DIALOGUE.ladderTaken;
    return { got: 'key', line: DIALOGUE.ladderTaken };
  }
  state.dialogue = DIALOGUE.ladderEmpty;
  return { got: null, line: DIALOGUE.ladderEmpty };
}
