// shots.js — one job: photo mode. ?shot=cover|dialogue|cabinet|ending&seed=1
// stages a moment through the game's own state, then holds the frame — the
// same pattern the racing winner documents. Deterministic: fixed dawn
// times, fixed whispers, no ticking clock, no title screen.

import { DIALOGUE } from '../config.js';
import { state } from '../story/flags.js';
import { ivoLine } from '../npc/librarian.js';

// Apply a shot preset to the shared state. Returns the shot name or null.
export function applyShot(params) {
  const shot = params.get('shot');
  if (!shot) return null;
  const seed = Number(params.get('seed') || '1');
  state.seed = Number.isFinite(seed) ? seed : 1;
  state.shot = shot;
  state.started = true;

  if (shot === 'cover') {
    // Mid-game: card + key found, cabinet still shut, Ivo remembering.
    state.talked = true;
    state.hasCard = true;
    state.hasKey = true;
    state.dawnSeconds = 252; // DAWN IN 04:12
    state.whisperIndex = 1;
    state.dialogue = DIALOGUE.ivoAfterCard;
    state.ember.x = 900;
    state.ember.facing = -1;
  } else if (shot === 'dialogue') {
    // Talking to Ivo at her desk, one step in — a different memory line
    // from the cover (she has only just sent Ember to the catalog).
    state.talked = true;
    state.dawnSeconds = 277; // DAWN IN 04:37
    state.whisperIndex = 0;
    state.dialogue = DIALOGUE.ivoAfterTalk;
    state.ember.x = 900;
    state.ember.facing = -1;
  } else if (shot === 'cabinet') {
    // The "aha" moment: dials set 3-1-7, cabinet open, three books waiting.
    state.talked = true;
    state.hasCard = true;
    state.hasKey = true;
    state.cabinetUnlocked = true;
    state.cabinetOpen = true;
    state.dials = [3, 1, 7];
    state.showBooks = true;
    state.dawnSeconds = 178; // DAWN IN 02:58
    state.whisperIndex = 2;
    state.dialogue = DIALOGUE.ivoCabinet;
    state.ember.x = 980;
    state.ember.facing = 1;
  } else if (shot === 'ending') {
    // Dawn through the window, the book returned, the library letting go.
    state.talked = true;
    state.hasCard = true;
    state.hasKey = true;
    state.cabinetUnlocked = true;
    state.cabinetOpen = true;
    state.bookChosen = true;
    state.bookReturned = true;
    state.ending = 'go';
    state.dawnSeconds = 0;
    state.whisperIndex = 3;
    state.dialogue = ivoLine();
    state.ember.x = 412;
    state.ember.facing = -1;
  } else {
    state.shot = null;
    return null;
  }
  return shot;
}

export function isPhotoMode() {
  return state.shot !== null;
}

// Fixed clock for photo mode so the frame never changes between renders.
export function shotTime() {
  return 1.0;
}
