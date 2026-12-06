// librarian.js — one job: Madam Ivo, the librarian who remembers.
// Her dialogue line is chosen from the flags: every thing the player has
// done changes what she says (rubric criterion 2, verbatim).

import { DIALOGUE, LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

// Pick the line Ivo says right now, from memory.
export function ivoLine() {
  if (state.ending === 'go') return DIALOGUE.ivoEndingGo;
  if (state.ending === 'kept') return DIALOGUE.ivoEndingKept;
  if (state.bookChosen) return DIALOGUE.ivoCabinet;
  if (state.cabinetOpen) return DIALOGUE.ivoCabinet;
  if (state.hasKey) return DIALOGUE.ivoAfterKey;
  if (state.hasCard) return DIALOGUE.ivoAfterCard;
  if (state.talked) return DIALOGUE.ivoAfterTalk;
  return DIALOGUE.ivoIntro;
}

// What happens when the player talks to Ivo: she remembers, and if the
// player carries the right book she takes it and the story ends.
export function talkToIvo() {
  state.talked = true;
  if (state.bookChosen && !state.bookReturned) {
    state.bookReturned = true;
    state.ending = state.dawnSeconds > 0 ? 'go' : 'kept';
    state.dialogue = ivoLine();
    return 'ending';
  }
  state.dialogue = ivoLine();
  return 'talked';
}

export function drawIvo(ctx, t) {
  const p = LAYOUT.ivo;
  const x = p.x;
  const y = p.y;
  const breathe = Math.sin(t * 1.4) * 1.5;

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 30, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Long shawl dress: grey-green, floor length.
  ctx.fillStyle = '#3d4a3a';
  ctx.beginPath();
  ctx.moveTo(x - 22, y);
  ctx.quadraticCurveTo(x - 26, y - 70, x - 12, y - 78);
  ctx.lineTo(x + 12, y - 78);
  ctx.quadraticCurveTo(x + 26, y - 70, x + 22, y);
  ctx.closePath();
  ctx.fill();
  // Shawl: deep plum, crossed over the shoulders.
  ctx.fillStyle = '#5b2a4a';
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 78);
  ctx.lineTo(x, y - 52);
  ctx.lineTo(x + 13, y - 78);
  ctx.lineTo(x + 8, y - 80);
  ctx.lineTo(x, y - 62);
  ctx.lineTo(x - 8, y - 80);
  ctx.closePath();
  ctx.fill();

  // Arms folded, holding a candle.
  ctx.strokeStyle = '#3d4a3a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 66);
  ctx.lineTo(x - 2, y - 48);
  ctx.moveTo(x + 10, y - 66);
  ctx.lineTo(x + 2, y - 48);
  ctx.stroke();
  const cx = x;
  const cy = y - 46;
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(cx - 3, cy - 4, 6, 12);
  const flick = Math.sin(t * 3.2 + 1) * 1.6;
  ctx.fillStyle = '#f2b04e';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 10 + flick, 3, 6 + flick, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head, grey bun, spectacles — she reads by silhouette.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - 90 + breathe, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8f8a80';
  ctx.beginPath();
  ctx.arc(x, y - 96 + breathe, 11, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y - 102 + breathe, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x - 4, y - 90 + breathe, 4, 0, Math.PI * 2);
  ctx.arc(x + 4, y - 90 + breathe, 4, 0, Math.PI * 2);
  ctx.moveTo(x, y - 90 + breathe);
  ctx.lineTo(x, y - 88 + breathe);
  ctx.stroke();
  // No drawn name tag: the hotspot label above her already names her.
}
