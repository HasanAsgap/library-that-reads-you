// flags.js — one job: the game's memory. Madam Ivo reads these flags, so
// her dialogue changes with everything the player has done (rubric: an NPC
// who remembers what you did).

import { DAWN_SECONDS, LAYOUT } from '../config.js';

export const state = {
  started: false,
  muted: false,
  talked: false,
  hasCard: false,
  hasKey: false,
  cabinetUnlocked: false,
  cabinetOpen: false,
  bookChosen: false,
  bookReturned: false,
  ending: null, // 'go' | 'kept' | null
  dawnSeconds: DAWN_SECONDS,
  dialogue: '',
  whisperIndex: 0,
  dials: [0, 0, 0],
  showDials: false,
  showBooks: false,
  ember: {
    x: LAYOUT.emberStart.x,
    y: LAYOUT.emberStart.y,
    targetX: null,
    pending: null, // action id to run on arrival
    walking: false,
    facing: -1,
  },
  shot: null, // 'cover' | 'dialogue' | 'cabinet' | 'ending' | null
  seed: 1,
  hintsOn: true,
};

export function objectivesDone() {
  let n = 0;
  if (state.talked) n++;
  if (state.hasCard) n++;
  if (state.hasKey) n++;
  if (state.cabinetOpen) n++;
  return n;
}

export function objectivesTotal() {
  return 4;
}

export function resetState() {
  state.started = false;
  state.muted = false;
  state.talked = false;
  state.hasCard = false;
  state.hasKey = false;
  state.cabinetUnlocked = false;
  state.cabinetOpen = false;
  state.bookChosen = false;
  state.bookReturned = false;
  state.ending = null;
  state.dawnSeconds = DAWN_SECONDS;
  state.dialogue = '';
  state.whisperIndex = 0;
  state.dials = [0, 0, 0];
  state.showDials = false;
  state.showBooks = false;
  state.ember.x = LAYOUT.emberStart.x;
  state.ember.y = LAYOUT.emberStart.y;
  state.ember.targetX = null;
  state.ember.pending = null;
  state.ember.walking = false;
  state.ember.facing = -1;
  state.shot = null;
  state.seed = 1;
  state.hintsOn = true;
}
