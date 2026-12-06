// objectives.js — one job: the checklist the player can see filling up.
// Rendered into #objectives; the count also feeds the top bar ("2/4").

import { OBJECTIVES } from '../config.js';
import { objectivesDone, objectivesTotal, state } from '../story/flags.js';

export function renderObjectives() {
  const el = document.getElementById('objectives');
  if (!el) return;
  const done = {
    talk: state.talked,
    card: state.hasCard,
    key: state.hasKey,
    cabinet: state.cabinetOpen,
  };
  el.innerHTML = '';
  const head = document.createElement('div');
  head.className = 'obj-head';
  head.textContent =
    'OBJECTIVES ' + objectivesDone() + '/' + objectivesTotal();
  el.appendChild(head);
  for (const obj of OBJECTIVES) {
    const row = document.createElement('div');
    row.className = 'obj-row' + (done[obj.id] ? ' done' : '');
    const mark = document.createElement('span');
    mark.className = 'obj-mark';
    mark.textContent = done[obj.id] ? '☑' : '☐';
    const label = document.createElement('span');
    label.textContent = obj.label;
    row.appendChild(mark);
    row.appendChild(label);
    el.appendChild(row);
  }
}
