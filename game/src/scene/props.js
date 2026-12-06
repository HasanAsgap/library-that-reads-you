// props.js — one job: draw the three hotspots and the librarian's desk as
// painted furniture. The cabinet changes state (locked / dials / open).

import { LAYOUT } from '../config.js';
import { state } from '../story/flags.js';

const WOOD = '#5a3d24';
const WOOD_DARK = '#3c2716';
const BRASS = '#c9a24a';
const PAPER = '#e8d9b0';

export function drawCardCatalog(ctx) {
  const c = LAYOUT.catalog;
  // A tall drawer cabinet, twelve drawers, one torn open.
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(c.x - 62, c.y - 96, 124, 196);
  ctx.fillStyle = WOOD;
  ctx.fillRect(c.x - 56, c.y - 90, 112, 184);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const dx = c.x - 50 + col * 36;
      const dy = c.y - 84 + row * 44;
      ctx.fillStyle = row === 1 && col === 1 ? '#2a1a0e' : '#6b4a2c';
      ctx.fillRect(dx, dy, 32, 38);
      ctx.strokeStyle = BRASS;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx, dy, 32, 38);
      // Drawer pull.
      ctx.fillStyle = BRASS;
      ctx.fillRect(dx + 12, dy + 15, 8, 8);
      // Tiny label card.
      ctx.fillStyle = PAPER;
      ctx.fillRect(dx + 6, dy + 4, 20, 8);
    }
  }
  // The torn drawer hangs open, glowing faintly.
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(c.x - 50, c.y - 40, 32, 38);
  ctx.strokeStyle = '#f2b04e';
  ctx.lineWidth = 2;
  ctx.strokeRect(c.x - 50, c.y - 40, 32, 38);
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  ctx.moveTo(c.x - 44, c.y - 38);
  ctx.lineTo(c.x - 30, c.y - 30);
  ctx.lineTo(c.x - 44, c.y - 22);
  ctx.closePath();
  ctx.fill();
  // Brass plaque.
  ctx.fillStyle = BRASS;
  ctx.fillRect(c.x - 58, c.y + 104, 116, 18);
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CARD CATALOG', c.x, c.y + 117);
}

export function drawBrassLadder(ctx) {
  const l = LAYOUT.ladder;
  // A tall brass ladder leaning on the right shelves.
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(l.x - 26, l.y + 190);
  ctx.lineTo(l.x - 8, l.y - 150);
  ctx.moveTo(l.x + 26, l.y + 190);
  ctx.lineTo(l.x + 44, l.y - 150);
  ctx.stroke();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 5;
  for (let i = 0; i < 7; i++) {
    const y = l.y + 150 - i * 46;
    const t = (l.y + 190 - y) / 340;
    const x1 = l.x - 26 + t * 18;
    const x2 = l.x + 26 + t * 18;
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.stroke();
  }
  // The brass key glints on the top rung — until taken.
  if (!state.hasKey) {
    const kx = l.x + 26;
    const ky = l.y - 128;
    const g = ctx.createRadialGradient(kx, ky, 2, kx, ky, 26);
    g.addColorStop(0, 'rgba(242,176,78,0.9)');
    g.addColorStop(1, 'rgba(242,176,78,0)');
    ctx.fillStyle = g;
    ctx.fillRect(kx - 28, ky - 28, 56, 56);
    ctx.fillStyle = '#f2c96a';
    ctx.beginPath();
    ctx.arc(kx, ky, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(kx - 2, ky + 6, 4, 12);
    ctx.fillRect(kx - 2, ky + 14, 10, 3);
    ctx.fillRect(kx - 2, ky + 19, 7, 3);
  }
  ctx.fillStyle = BRASS;
  ctx.fillRect(l.x - 58, l.y + 196, 128, 18);
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRASS LADDER', l.x + 6, l.y + 209);
}

export function drawForbiddenCabinet(ctx) {
  const c = LAYOUT.cabinet;
  // A black-lacquered cabinet with three brass dials and a skull keyhole.
  ctx.fillStyle = '#17120e';
  ctx.fillRect(c.x - 70, c.y - 70, 140, 150);
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  ctx.strokeRect(c.x - 70, c.y - 70, 140, 150);
  ctx.strokeStyle = 'rgba(201,162,74,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(c.x - 62, c.y - 62, 124, 134);
  if (!state.cabinetOpen) {
    // Three brass dials.
    for (let i = 0; i < 3; i++) {
      const dx = c.x - 40 + i * 40;
      ctx.fillStyle = '#2c2113';
      ctx.beginPath();
      ctx.arc(dx, c.y - 20, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = BRASS;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#f2c96a';
      ctx.font = 'bold 16px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(state.dials[i]), dx, c.y - 14);
    }
    // Keyhole.
    ctx.fillStyle = BRASS;
    ctx.beginPath();
    ctx.arc(c.x, c.y + 34, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(c.x - 2, c.y + 34, 4, 12);
    ctx.fillStyle = state.hasKey ? '#7ec850' : '#c0392b';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.hasKey ? 'KEY FITS' : 'LOCKED', c.x, c.y + 66);
  } else {
    // Open: warm light spills out, three books inside.
    const g = ctx.createLinearGradient(c.x - 62, 0, c.x + 62, 0);
    g.addColorStop(0, 'rgba(242,176,78,0.12)');
    g.addColorStop(0.5, 'rgba(242,176,78,0.4)');
    g.addColorStop(1, 'rgba(242,176,78,0.12)');
    ctx.fillStyle = g;
    ctx.fillRect(c.x - 62, c.y - 62, 124, 134);
    const cols = ['#7a3b2e', '#2e5d4b', '#31456b'];
    for (let i = 0; i < 3; i++) {
      const bx = c.x - 52 + i * 40;
      ctx.fillStyle = cols[i];
      ctx.fillRect(bx, c.y - 44, 30, 96);
      ctx.fillStyle = 'rgba(232,217,176,0.8)';
      ctx.fillRect(bx + 3, c.y - 38, 24, 4);
    }
    ctx.fillStyle = '#f2c96a';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('OPEN — CHOOSE ONE', c.x, c.y + 66);
  }
  ctx.fillStyle = BRASS;
  ctx.fillRect(c.x - 78, c.y + 86, 156, 18);
  ctx.fillStyle = '#241a10';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('FORBIDDEN CABINET', c.x, c.y + 99);
}

export function drawLibrarianDesk(ctx, t) {
  // Ivo's desk: candles, inkwell, a stack of returned books, the due-date stamp.
  const dx = 330;
  const dy = 520;
  ctx.fillStyle = WOOD_DARK;
  ctx.fillRect(dx - 110, dy, 220, 14);
  ctx.fillStyle = WOOD;
  ctx.fillRect(dx - 104, dy + 14, 12, 74);
  ctx.fillRect(dx + 92, dy + 14, 12, 74);
  // Stack of books.
  ctx.fillStyle = '#7a3b2e';
  ctx.fillRect(dx + 52, dy - 26, 54, 12);
  ctx.fillStyle = '#2e5d4b';
  ctx.fillRect(dx + 56, dy - 38, 48, 12);
  ctx.fillStyle = '#31456b';
  ctx.fillRect(dx + 50, dy - 50, 56, 12);
  // Inkwell + quill.
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(dx - 70, dy - 6, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(dx - 70, dy - 12);
  ctx.quadraticCurveTo(dx - 58, dy - 34, dx - 44, dy - 40);
  ctx.stroke();
  // Two candles with a living flame.
  for (const cx of [dx - 96, dx + 96]) {
    ctx.fillStyle = '#e8d9b0';
    ctx.fillRect(cx - 4, dy - 30, 8, 30);
    const flick = Math.sin(t * 3 + cx) * 2;
    ctx.fillStyle = '#f2b04e';
    ctx.beginPath();
    ctx.ellipse(cx, dy - 38 + flick, 4, 8 + flick, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbe9a8';
    ctx.beginPath();
    ctx.ellipse(cx, dy - 36 + flick, 2, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The due-date stamp.
  ctx.fillStyle = '#3c2716';
  ctx.fillRect(dx - 8, dy - 18, 34, 18);
  ctx.fillStyle = PAPER;
  ctx.font = 'bold 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DUE', dx + 9, dy - 6);
}
