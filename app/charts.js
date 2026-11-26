// charts.js — small SVG chart builders. No library, no network: pure SVG strings.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return m * p;
}

// Line chart: points = [{x: label, y: number}], unit shown on the axis.
export function lineChart(points, opts) {
  const w = opts.width || 720;
  const h = opts.height || 260;
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const max = niceMax(Math.max(...points.map((p) => p.y)) * 1.05);
  const min = opts.min ?? 0;
  const x = (i) => padL + ((w - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="#e3e8ef" stroke-width="1"/>`
      + `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#667085">${fmtAxis(v, opts.unit)}</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.y).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(min)} L${x(0).toFixed(1)},${y(min)} Z`;
  const dots = points.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.y)}" r="3.5" fill="#0b6e5d"><title>${p.x}: ${p.y}${opts.unit ? ' ' + opts.unit : ''}</title></circle>`).join('');
  const labels = points.map((p, i) => (i % 2 === 0 || i === points.length - 1)
    ? `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#667085">${esc(p.x)}</text>` : '').join('');
  const last = points[points.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Line chart')}" class="chart">`
    + grid
    + `<path d="${area}" fill="#0b6e5d" fill-opacity="0.08"/>`
    + `<path d="${line}" fill="none" stroke="#0b6e5d" stroke-width="2.5" stroke-linejoin="round"/>`
    + dots + labels
    + `<text x="${x(points.length - 1) - 4}" y="${y(last.y) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="#0b3d33">${last.y}${opts.unit ? ' ' + opts.unit : ''}</text>`
    + `</svg>`;
}

function fmtAxis(v, unit) {
  if (unit === '$tn') return '$' + trimNum(v) + 'tn';
  if (unit === 'm') return trimNum(v) + 'm';
  return trimNum(v);
}

function trimNum(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

// Horizontal bar chart: rows = [{label, value, note}], value in the given unit.
export function barChart(rows, opts) {
  const w = opts.width || 720;
  const rowH = 34;
  const h = opts.height || rows.length * rowH + 36;
  const padL = 190, padR = 70, padT = 8;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.08);
  const barW = (v) => ((w - padL - padR) * v) / max;
  let out = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Bar chart')}" class="chart">`;
  rows.forEach((r, i) => {
    const yy = padT + i * rowH;
    out += `<text x="${padL - 10}" y="${yy + 17}" text-anchor="end" font-size="12" fill="#1d2939">${esc(r.label)}</text>`
      + `<rect x="${padL}" y="${yy + 4}" width="${Math.max(2, barW(r.value))}" height="18" rx="4" fill="${i === 0 ? '#b7791f' : '#0b6e5d'}"/>`
      + `<text x="${padL + barW(r.value) + 8}" y="${yy + 17}" font-size="12" font-weight="700" fill="#0b3d33">${r.value}${opts.unit ? ' ' + opts.unit : ''}</text>`;
    if (r.note) out += `<text x="${padL}" y="${yy + 31}" font-size="10.5" fill="#667085">${esc(r.note)}</text>`;
  });
  out += `<text x="${padL}" y="${h - 6}" font-size="11" fill="#667085">${esc(opts.foot || '')}</text></svg>`;
  return out;
}

// Small donut for a single share (used on the overview for the urban share).
export function donut(share, label, color) {
  const r = 34, c = 2 * Math.PI * r;
  const off = c * (1 - share);
  return `<svg viewBox="0 0 100 100" class="donut" role="img" aria-label="${esc(label)} ${Math.round(share * 100)} percent">`
    + `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#e3e8ef" stroke-width="11"/>`
    + `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${color}" stroke-width="11" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 50 50)" stroke-linecap="round"/>`
    + `<text x="50" y="47" text-anchor="middle" font-size="17" font-weight="800" fill="#0b3d33">${Math.round(share * 100)}%</text>`
    + `<text x="50" y="63" text-anchor="middle" font-size="8.5" fill="#667085">${esc(label)}</text></svg>`;
}
