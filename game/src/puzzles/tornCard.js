// tornCard.js — one job: the number hidden in the torn due-date card.
// The stamp reads "MAR 17". March is the third month, so the brass dials
// of the Forbidden Cabinet read 3 · 1 · 7. The puzzle is solved from the
// story (a date stamp), never by combining everything with everything.

import { CARD_STAMP, DIAL_CODE } from '../config.js';

// Derive the dial code from the stamp text, so the rule lives in one place.
export function dialCodeFromCard(stamp) {
  const months = {
    JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6,
    JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12,
  };
  const m = /^([A-Z]{3})\s+(\d{2})$/.exec(stamp);
  if (!m) return null;
  const month = months[m[1]];
  if (!month) return null;
  const day = Number(m[2]);
  // Month as one dial, day as two dials: MAR 17 -> [3, 1, 7].
  return [month, Math.floor(day / 10), day % 10];
}

export function cardCode() {
  return dialCodeFromCard(CARD_STAMP);
}

export function dialsMatch(dials) {
  const code = cardCode();
  return dials.length === 3 && dials.every((d, i) => d === code[i]);
}

export function cardHint() {
  return 'The stamp reads ' + CARD_STAMP + ' — March is the third month.';
}

export function expectedCode() {
  return DIAL_CODE;
}
