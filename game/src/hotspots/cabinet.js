// cabinet.js — one job: the Forbidden Cabinet hotspot. Locked until the
// player brings the brass key AND the number from the torn card; then the
// three dials open it and three books wait inside.

import { DIALOGUE, LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

export const CABINET_HOTSPOT = {
  id: 'cabinet',
  label: 'FORBIDDEN CABINET',
  sub: 'locked · 3 brass dials',
  verb: 'OPEN',
  x: LAYOUT.cabinet.x,
  y: LAYOUT.cabinet.y,
  r: LAYOUT.cabinet.r,
};

export function useCabinet() {
  if (state.cabinetOpen) {
    state.showBooks = true;
    state.dialogue = DIALOGUE.ivoCabinet;
    return { opened: true, line: DIALOGUE.ivoCabinet };
  }
  if (!state.hasKey) {
    state.dialogue = DIALOGUE.cabinetLockedNoKey;
    return { opened: false, line: DIALOGUE.cabinetLockedNoKey };
  }
  if (!state.hasCard) {
    state.dialogue = DIALOGUE.cabinetLockedNoCard;
    return { opened: false, line: DIALOGUE.cabinetLockedNoCard };
  }
  // Key in hand, number in pocket: the dials are the puzzle now.
  state.showDials = true;
  state.dialogue = DIALOGUE.cabinetLockedNoCard;
  return { opened: false, dials: true, line: DIALOGUE.cabinetLockedNoCard };
}

// Called when the player turns a dial; returns true when the cabinet opens.
export function setDial(index, value) {
  state.dials[index] = ((value % 10) + 10) % 10;
  return false;
}
