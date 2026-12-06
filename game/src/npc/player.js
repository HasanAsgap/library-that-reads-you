// player.js — one job: Ember Marlow, the night reader. She reads by
// silhouette: satchel + scarf, and she walks to whatever you click, then
// uses it in the same click (rubric: walking and using answer at once).

import { LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

const WALK_SPEED = 340; // px per second

export function updateEmber(dt) {
  const e = state.ember;
  if (e.targetX === null) {
    e.walking = false;
    return;
  }
  const dx = e.targetX - e.x;
  if (Math.abs(dx) < 4) {
    e.x = e.targetX;
    e.targetX = null;
    e.walking = false;
    return;
  }
  e.facing = dx > 0 ? 1 : -1;
  e.walking = true;
  e.x += Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
}

export function drawEmber(ctx, t) {
  const e = state.ember;
  const x = e.x;
  const y = e.y;
  const bob = e.walking ? Math.sin(t * 14) * 3 : Math.sin(t * 1.6) * 1.2;

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs (walking swing).
  const swing = e.walking ? Math.sin(t * 14) * 9 : 0;
  ctx.strokeStyle = '#2a2118';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 34);
  ctx.lineTo(x - 8 + swing, y);
  ctx.moveTo(x + 4, y - 34);
  ctx.lineTo(x + 8 - swing, y);
  ctx.stroke();

  // Coat: deep plum, flared.
  ctx.fillStyle = '#4a2b4d';
  ctx.beginPath();
  ctx.moveTo(x - 16, y - 36);
  ctx.quadraticCurveTo(x - 20, y - 78, x - 9, y - 82);
  ctx.lineTo(x + 9, y - 82);
  ctx.quadraticCurveTo(x + 20, y - 78, x + 16, y - 36);
  ctx.closePath();
  ctx.fill();
  // Scarf: amber, the silhouette's signature.
  ctx.fillStyle = '#c97e2e';
  ctx.fillRect(x - 11, y - 80, 22, 7);
  ctx.fillRect(x + e.facing * 8, y - 74, 5, 16);

  // Satchel on the far hip.
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(x - e.facing * 18, y - 58, 12, 16);
  ctx.fillStyle = '#c9a24a';
  ctx.fillRect(x - e.facing * 18, y - 58, 12, 3);

  // Head + hair bun.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - 92, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e1c12';
  ctx.beginPath();
  ctx.arc(x, y - 95, 10, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - e.facing * 8, y - 100, 4, 0, Math.PI * 2);
  ctx.fill();

  // A small candle-lantern in her hand, swaying.
  const lx = x + e.facing * 16;
  const ly = y - 52 + bob;
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + e.facing * 10, y - 66);
  ctx.lineTo(lx, ly - 6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(242,176,78,0.25)';
  ctx.beginPath();
  ctx.arc(lx, ly, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f2b04e';
  ctx.beginPath();
  ctx.arc(lx, ly, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Name tag — she must read as a character at a glance.
  ctx.fillStyle = 'rgba(10,16,20,0.75)';
  ctx.fillRect(x - 52, y - 128, 104, 18);
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('EMBER MARLOW', x, y - 115);
}

// Walk to an x, then run the pending action on arrival.
export function walkTo(x, pendingAction) {
  const e = state.ember;
  e.targetX = x;
  e.pending = pendingAction || null;
  if (Math.abs(e.x - x) < 4) {
    e.targetX = null;
    e.walking = false;
  }
}

export function emberArrived() {
  return state.ember.targetX === null && !state.ember.walking;
}
