// Generates the Party Themes logo set as pure-path SVGs (no font needed to view them) + PNGs.
import opentype from 'opentype.js';
import fs from 'fs';
import { Resvg } from '@resvg/resvg-js';

const font = opentype.parse(fs.readFileSync('node_modules/@fontsource/bagel-fat-one/files/bagel-fat-one-latin-400-normal.woff').buffer);
const OUT = 'site/assets/brand';
fs.mkdirSync(OUT, { recursive: true });

const C = { pink: '#FF3D8B', pinkHi: '#FF7AB2', grape: '#5B21B6', deep: '#2A0E52', lemon: '#FFD23F', lagoon: '#12C2B5', icing: '#FFF6FB' };

// Bouncy word: each glyph gets a little lift + tilt so the word "dances"
function bouncyWord(text, size, x0, y0, seed = 0) {
  let x = x0; const parts = [];
  [...text].forEach((ch, i) => {
    const g = font.charToGlyph(ch);
    const adv = g.advanceWidth * size / font.unitsPerEm;
    const lift = Math.sin((i + seed) * 1.7) * size * 0.045;
    const rot = Math.sin((i + seed) * 2.3) * 4.5;
    const d = g.getPath(0, 0, size).toPathData(2);
    parts.push({ d, x, y: y0 - lift, rot, cx: adv / 2, cy: -size * 0.35 });
    x += adv - size * 0.02;
  });
  return { parts, width: x - x0 };
}
const glyphs = (w, fill, dx = 0, dy = 0, extra = '') => w.parts.map(p =>
  `<path transform="translate(${(p.x + dx).toFixed(1)} ${(p.y + dy).toFixed(1)}) rotate(${p.rot.toFixed(2)} ${p.cx.toFixed(1)} ${p.cy.toFixed(1)})" d="${p.d}" fill="${fill}" ${extra}/>`).join('');

// 3D extruded word: stacked depth copies, then face, then gloss
function word3D(w, faceId) {
  let s = '';
  for (let k = 9; k >= 1; k--) s += glyphs(w, k > 6 ? '#1C0838' : C.deep, k * 0.9, k * 1.1);
  s += glyphs(w, `url(#${faceId})`, 0, 0, `stroke="${C.deep}" stroke-width="1.2" paint-order="stroke"`);

  return s;
}

function balloon(cx, cy, r, col, hi, id, tilt = 0) {
  return `<g transform="rotate(${tilt} ${cx} ${cy + r * 1.3})">
   <defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${col}"/><stop offset="1" stop-color="${shade(col)}"/></radialGradient></defs>
   <path d="M${cx} ${cy - r * 1.18} C ${cx + r * 1.05} ${cy - r * 1.18}, ${cx + r * 1.1} ${cy + r * 0.25}, ${cx + r * 0.18} ${cy + r * 1.05} L ${cx} ${cy + r * 1.12} L ${cx - r * 0.18} ${cy + r * 1.05} C ${cx - r * 1.1} ${cy + r * 0.25}, ${cx - r * 1.05} ${cy - r * 1.18}, ${cx} ${cy - r * 1.18} Z" fill="url(#${id})"/>
   <path d="M${cx - r * .14} ${cy + r * 1.1} L ${cx + r * .14} ${cy + r * 1.1} L ${cx + r * .2} ${cy + r * 1.27} L ${cx - r * .2} ${cy + r * 1.27} Z" fill="${shade(col)}"/>
   <ellipse cx="${cx - r * .38}" cy="${cy - r * .55}" rx="${r * .2}" ry="${r * .34}" transform="rotate(-28 ${cx - r * .38} ${cy - r * .55})" fill="#fff" opacity=".85"/>
   <circle cx="${cx - r * .12}" cy="${cy - r * .9}" r="${r * .06}" fill="#fff" opacity=".7"/>
  </g>`;
}
function shade(hex) { const n = parseInt(hex.slice(1), 16); const f = .62; return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) * f).toString(16).padStart(2, '0')).join(''); }

function mark(ox, oy, s = 1) {
  // three balloons + curly strings converging to a bow, plus confetti
  const T = (x, y) => `${ox + x * s} ${oy + y * s}`;
  return `<g>
  <path d="M${T(70, 110)} C ${T(62, 140)}, ${T(80, 150)}, ${T(78, 172)}" stroke="${C.deep}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>
  <path d="M${T(116, 106)} C ${T(106, 134)}, ${T(86, 146)}, ${T(80, 172)}" stroke="${C.deep}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>
  <path d="M${T(40, 131)} C ${T(52, 150)}, ${T(70, 152)}, ${T(79, 172)}" stroke="${C.deep}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>
  <path d="M${T(79, 172)} c ${-14 * s} ${6 * s}, ${-14 * s} ${22 * s}, 0 ${20 * s} s ${10 * s} ${-14 * s}, ${-4 * s} ${-10 * s}" stroke="${C.deep}" stroke-width="${2.4 * s}" fill="none" stroke-linecap="round"/>
  ${balloon(ox + 38 * s, oy + 86 * s, 34 * s, C.lagoon, '#9DF5EC', 'bL' + ox, -14)}
  ${balloon(ox + 116 * s, oy + 58 * s, 36 * s, C.lemon, '#FFF1A8', 'bY' + ox, 12)}
  ${balloon(ox + 70 * s, oy + 52 * s, 44 * s, C.pink, '#FFC2DA', 'bP' + ox, -2)}
  <rect x="${ox + 150 * s}" y="${oy + 120 * s}" width="${9 * s}" height="${16 * s}" rx="${2 * s}" fill="${C.pink}" transform="rotate(32 ${ox + 154 * s} ${oy + 128 * s})"/>
  <circle cx="${ox + 8 * s}" cy="${oy + 28 * s}" r="${5 * s}" fill="${C.lemon}"/>
  <path d="M${T(160, 18)} l ${6 * s} ${12 * s} l ${-13 * s} ${-2 * s} z" fill="${C.lagoon}"/>
  <rect x="${ox + 4 * s}" y="${oy + 168 * s}" width="${14 * s}" height="${6 * s}" rx="${3 * s}" fill="${C.grape}" transform="rotate(-24 ${ox + 10 * s} ${oy + 170 * s})"/>
  </g>`;
}

function defsFor(id, w) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.pinkHi}"/><stop offset=".55" stop-color="${C.pink}"/><stop offset="1" stop-color="#E0115F"/></linearGradient>
  <clipPath id="${id}-clip"><rect x="-50" y="-500" width="3000" height="${500}"/></clipPath>`;
}

function tag(x, y, text, size, rot) {
  const p = font.getPath(text, 0, 0, size); const bb = p.getBoundingBox();
  const w = bb.x2 - bb.x1, h = size * 1.05, pad = size * .5;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
   <path d="M${-pad} ${-h * .78} H ${w + pad} l ${pad * .7} ${h * .5} l ${-pad * .7} ${h * .5} H ${-pad} l ${pad * .7} ${-h * .5} z" fill="${C.deep}" transform="translate(3 4)"/>
   <path d="M${-pad} ${-h * .78} H ${w + pad} l ${pad * .7} ${h * .5} l ${-pad * .7} ${h * .5} H ${-pad} l ${pad * .7} ${-h * .5} z" fill="${C.lemon}" stroke="${C.deep}" stroke-width="2"/>
   <path d="${p.toPathData(2)}" fill="${C.deep}"/></g>`;
}

// ---- Horizontal lockup (header) ----
function horizontal(dark) {
  const w1 = bouncyWord('Party', 86, 196, 92, 0);
  const w2 = bouncyWord('Themes', 86, 200, 176, 3);
  const W = Math.max(w1.width, w2.width) + 236;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(W)} 240" role="img" aria-label="Party Themes Classic">
  <title>Party Themes Classic</title><defs>${defsFor('fH', 0)}</defs>
  ${mark(6, 14, 1)}
  ${word3D(w1, 'fH')}${word3D(w2, 'fH')}
  ${tag(W - 150, 222, 'classic', 30, -5)}
  </svg>`;
  return svg;
}
// ---- Stacked lockup (social / signage) ----
function stacked() {
  const w1 = bouncyWord('Party', 120, 0, 0, 0), w2 = bouncyWord('Themes', 120, 0, 0, 3);
  const W = 640;
  const place = (w, y) => { const off = (W - w.width) / 2; w.parts.forEach(p => { p.x += off; p.y += y; }); return w; };
  place(w1, 418); place(w2, 538);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 640" role="img" aria-label="Party Themes Classic"><title>Party Themes Classic</title>
  <defs>${defsFor('fS')}</defs>
  ${mark(W / 2 - 150, 20, 1.65)}
  ${word3D(w1, 'fS')}${word3D(w2, 'fS')}
  ${tag(W / 2 + 40, 604, 'classic', 40, -4)}</svg>`;
}
const markOnly = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200"><title>Party Themes Classic</title>${mark(4, 6, 1)}</svg>`;
const favicon = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${C.deep}"/>${balloon(32, 26, 17, C.pink, '#FFC2DA', 'fv', -6)}<path d="M33 48 c-4 4 4 6 0 12" stroke="${C.lemon}" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;

const files = { 'logo-horizontal.svg': horizontal(), 'logo-stacked.svg': stacked(), 'logo-mark.svg': markOnly(), 'favicon.svg': favicon() };
for (const [n, s] of Object.entries(files)) fs.writeFileSync(`${OUT}/${n}`, s);
const png = (svg, w, name, bg) => fs.writeFileSync(`${OUT}/${name}`, new Resvg(svg, { fitTo: { mode: 'width', value: w }, background: bg }).render().asPng());
png(files['logo-horizontal.svg'], 1600, 'logo-horizontal.png');
png(files['logo-stacked.svg'], 1200, 'logo-stacked.png');
png(files['logo-stacked.svg'], 1200, 'logo-stacked-on-icing.png', C.icing);
png(files['favicon.svg'], 180, 'apple-touch-icon.png');
png(files['favicon.svg'], 512, 'icon-512.png');
console.log('ok');
