// Inline SVG charts, drawn from the same numbers the tables show,
// so a bar can never disagree with the figure beside it.
import { rupiahShort } from "./format.js";

// Donut chart of spending by category. slices: [{label, value, colour}]
export function donutChart(slices, total) {
  const size = 220;
  const centre = size / 2;
  const radius = 84;
  const inner = 58;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  let parts = "";
  for (const s of slices) {
    if (s.value <= 0 || total <= 0) continue;
    const frac = s.value / total;
    const len = frac * circumference;
    const gap = frac >= 1 ? 0 : 2;
    parts += '<circle cx="' + centre + '" cy="' + centre + '" r="' + radius +
      '" fill="none" stroke="' + s.colour + '" stroke-width="26" stroke-dasharray="' +
      Math.max(0, len - gap).toFixed(1) + ' ' + (circumference - Math.max(0, len - gap)).toFixed(1) +
      '" stroke-dashoffset="' + (-offset).toFixed(1) +
      '" transform="rotate(-90 ' + centre + ' ' + centre + ')" />';
    offset += len;
  }
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category chart" class="donut">' +
    '<circle cx="' + centre + '" cy="' + centre + '" r="' + radius + '" fill="none" stroke="#e8e2d4" stroke-width="26" />' +
    parts +
    '<text x="' + centre + '" y="' + (centre - 4) + '" text-anchor="middle" class="donut-total">' + rupiahShort(total) + '</text>' +
    '<text x="' + centre + '" y="' + (centre + 18) + '" text-anchor="middle" class="donut-label">spent this month</text>' +
    '</svg>';
}

// Horizontal planned-vs-actual bars for one category.
export function planBar(planned, actual) {
  const max = Math.max(planned, actual, 1);
  const plannedPct = Math.round((planned / max) * 100);
  const actualPct = Math.round((actual / max) * 100);
  const over = actual > planned;
  return '<svg viewBox="0 0 300 44" class="planbars" role="img" aria-label="Planned versus actual bar">' +
    '<rect x="0" y="4" width="' + (plannedPct * 3) + '" height="12" rx="6" fill="#c9d6c6" />' +
    '<rect x="0" y="26" width="' + (actualPct * 3) + '" height="12" rx="6" fill="' + (over ? "#b3543f" : "#1b5e3b") + '" />' +
    '</svg>';
}

// Simple progress bar (savings goals, budget used).
export function progressBar(frac, colour) {
  const p = Math.max(0, Math.min(1, frac));
  return '<div class="progress" role="progressbar" aria-valuenow="' + Math.round(p * 100) +
    '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + (p * 100).toFixed(1) +
    '%;background:' + colour + '"></span></div>';
}
