// NusaStat — Statistik Indonesia. One job: draw charts as plain SVG strings.
// No library, no canvas, no network: every chart is computed from the series
// in data.js and inlined into the page.
const GREEN = '#0e5e46';
const AMBER = '#d97706';
const BLUE = '#2563eb';
const GRID = '#e5ddc9';
const AXIS = '#8a9a90';

function fmt(n) {
  return String(n).replace('.', ',');
}

function fmtDec(n, decimals) {
  if (decimals === undefined || decimals === null) return fmt(n);
  return Number(n).toFixed(decimals).replace('.', ',');
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  const norm = m / pow;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return step * pow;
}

function chartShell(width, height, inner) {
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik">${inner}</svg>`;
}

// Vertical bars with a value label on top of each bar. The bar of
// highlightYear (when given) is drawn in amber so a year filter is visible.
// decimals forces a fixed number of decimals on the value labels (e.g. 3,70
// instead of 3,7); changeLabels adds the year-on-year change above each bar.
export function barChart({ years, values, label, color = GREEN, height = 300, highlightYear = null, decimals = null, changeLabels = false }) {
  const width = 640;
  const padL = 56, padR = 16, padT = 30, padB = 34;
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const zeroY = padT + ((max - 0) / (max - min)) * plotH;
  const n = values.length;
  const slot = plotW / n;
  const barW = Math.min(64, slot * 0.62);
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const y = padT + ((max - v) / (max - min)) * plotH;
    g += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="${AXIS}">${fmt(Math.round(v * 10) / 10)}</text>`;
  }
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = v >= 0 ? padT + ((max - v) / (max - min)) * plotH : zeroY;
    const h = Math.max(1, Math.abs(v) / (max - min) * plotH);
    const fill = v < 0 ? '#b3382e' : (years[i] === highlightYear ? AMBER : color);
    const stroke = years[i] === highlightYear ? ' stroke="#92400e" stroke-width="2"' : '';
    g += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"${stroke}/>`;
    g += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 7).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#14231c">${fmtDec(v, decimals)}</text>`;
    if (changeLabels && i > 0) {
      const d = Math.round((v - values[i - 1]) * 10) / 10;
      g += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 24).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${GREEN}">+${fmt(d)}</text>`;
    }
    g += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="13" fill="${AXIS}">${years[i]}</text>`;
  });
  g += `<text x="${padL}" y="18" font-size="14" font-weight="700" fill="#14231c">${label}</text>`;
  return chartShell(width, height, g);
}

// Line chart with dots and value labels. The dot of highlightYear (when
// given) is drawn larger in amber so a year filter is visible.
// decimals forces a fixed number of decimals on the value labels.
export function lineChart({ years, values, label, color = GREEN, height = 300, highlightYear = null, decimals = null }) {
  const width = 640;
  const padL = 56, padR = 20, padT = 30, padB = 34;
  const max = niceMax(values);
  const min = Math.min(0, ...values);
  const plotH = height - padT - padB;
  const plotW = width - padL - padR;
  const x = (i) => padL + (plotW * i) / (values.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * plotH;
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${AXIS}">${fmt(Math.round(v * 10) / 10)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  g += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    const hot = years[i] === highlightYear;
    g += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${hot ? 8 : 5}" fill="#fff" stroke="${hot ? AMBER : color}" stroke-width="3"/>`;
    g += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 11).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="#14231c">${fmtDec(v, decimals)}</text>`;
    g += `<text x="${x(i).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="13" fill="${AXIS}">${years[i]}</text>`;
  });
  g += `<text x="${padL}" y="18" font-size="14" font-weight="700" fill="#14231c">${label}</text>`;
  return chartShell(width, height, g);
}

// Donut with a legend. Slices are drawn as stroke-dasharray arcs on a circle.
export function donutChart({ parts, label, height = 280 }) {
  const width = 640;
  const cx = 150, cy = height / 2, r = 92, stroke = 42;
  const total = parts.reduce((s, p) => s + p.value, 0);
  const C = 2 * Math.PI * r;
  let offset = 0;
  let g = `<text x="16" y="22" font-size="14" font-weight="700" fill="#14231c">${label}</text>`;
  parts.forEach((p) => {
    const frac = p.value / total;
    const len = frac * C;
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
  });
  g += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#14231c">${fmt(Math.round(total * 10) / 10)}%</text>`;
  g += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${AXIS}">total 100%</text>`;
  parts.forEach((p, i) => {
    const y = 56 + i * 30;
    g += `<rect x="300" y="${y - 11}" width="14" height="14" rx="3" fill="${p.color}"/>`;
    g += `<text x="322" y="${y + 1}" font-size="14" fill="#14231c">${p.label}</text>`;
    g += `<text x="620" y="${y + 1}" text-anchor="end" font-size="14" font-weight="700" fill="#14231c">${fmt(p.value)}%</text>`;
  });
  return chartShell(width, height, g);
}

export const PALETTE = { green: GREEN, amber: AMBER, blue: BLUE };
