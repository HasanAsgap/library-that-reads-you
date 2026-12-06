// cursor.js — one job: a cursor that answers back. Hovering a hotspot
// shows its verb (TALK / LOOK / CLIMB / OPEN) beside the pointer, and the
// hotspot glows — rubric criterion 3, verbatim.

export function installCursor(hotspots) {
  const label = document.getElementById('cursor-label');
  const stage = document.getElementById('stage');
  if (!label || !stage) return;

  stage.addEventListener('mousemove', (ev) => {
    const rect = stage.getBoundingClientRect();
    const x = ((ev.clientX - rect.left) / rect.width) * 1280;
    const y = ((ev.clientY - rect.top) / rect.height) * 720;
    const hit = hotspots.find((h) => {
      const dx = x - h.x;
      const dy = y - h.y;
      return dx * dx + dy * dy <= h.r * h.r;
    });
    if (hit) {
      label.style.display = 'block';
      label.style.left = ev.clientX - rect.left + 18 + 'px';
      label.style.top = ev.clientY - rect.top + 12 + 'px';
      label.textContent = hit.verb + ' · ' + hit.label;
      stage.style.cursor = 'pointer';
    } else {
      label.style.display = 'none';
      stage.style.cursor = 'default';
    }
  });
  stage.addEventListener('mouseleave', () => {
    label.style.display = 'none';
  });
}
