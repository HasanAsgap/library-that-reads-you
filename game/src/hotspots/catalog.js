// catalog.js — one job: the Card Catalog hotspot. The torn due-date card
// lives in drawer 7 — the story's first puzzle step, found by looking, not
// by combining everything with everything.

import { DIALOGUE, LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

export const CATALOG_HOTSPOT = {
  id: 'catalog',
  label: 'CARD CATALOG',
  sub: '12 drawers · 1 torn card',
  verb: 'LOOK',
  x: LAYOUT.catalog.x,
  y: LAYOUT.catalog.y,
  r: LAYOUT.catalog.r,
};

export function useCatalog() {
  if (!state.hasCard) {
    state.hasCard = true;
    state.dialogue = DIALOGUE.catalogFound;
    return { got: 'card', line: DIALOGUE.catalogFound };
  }
  state.dialogue = DIALOGUE.catalogLocked;
  return { got: null, line: DIALOGUE.catalogLocked };
}
