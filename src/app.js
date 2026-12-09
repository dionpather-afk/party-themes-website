// Party Themes Classic — shop list, planner, hours, WhatsApp hand-off.
import { startBalloons } from './balloons3d.js';

const SHOP = {
  whatsapp: '27315770202',            // WhatsApp, calls and customer care (confirmed by TLC)
  tz: 'Africa/Johannesburg',
  // [day 0=Sun..6=Sat]: list of [open, close] in minutes
  hours: { 0: [[600, 900]], 1: [[480, 1020]], 2: [[480, 1020]], 3: [[480, 1020]], 4: [[480, 1020]], 5: [[480, 720], [810, 1020]], 6: [[480, 870]] }
};
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// ---------- Illustrations (inline SVG, so the site needs no stock photos) ----------
const ink = '#2A0E52', P = '#FF3D8B', Y = '#FFD23F', L = '#12C2B5', G = '#7B3FE4', W = '#FFFFFF', S = ' stroke="#2A0E52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const balloon = (x, y, r, c) => `<path d="M${x} ${y - r * 1.2}c${r * 1.05} 0 ${r * 1.1} ${r * 1.45} ${r * .18} ${r * 2.25}h${-r * .36}C${x - r * 1.1} ${y + r * 1.25} ${x - r * 1.05} ${y - r * 1.2} ${x} ${y - r * 1.2}z" fill="${c}"${S}/><ellipse cx="${x - r * .4}" cy="${y - r * .5}" rx="${r * .18}" ry="${r * .32}" fill="#fff" opacity=".8" transform="rotate(-25 ${x - r * .4} ${y - r * .5})"/>`;
const svg = (b) => `<svg viewBox="0 0 120 120" aria-hidden="true">${b}</svg>`;
const ART = {
  latex: svg(`<path d="M40 70c4 18-6 26 2 44M66 62c-6 20 6 30-2 52M88 74c2 16-4 24 2 40"${S} fill="none"/>${balloon(40, 40, 22, P)}${balloon(88, 48, 20, Y)}${balloon(64, 32, 24, L)}`),
  number: svg(`<path d="M34 20h40c16 0 16 22 0 24l-14 2c12 2 22 8 22 24 0 26-44 30-52 8l12-6c6 12 26 10 26-2 0-10-10-12-22-12v-12c14 0 20-2 20-8 0-8-18-8-22 0z" fill="${Y}"${S}/><path d="M40 28h18" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M58 98v18"${S}/>`),
  helium: svg(`<rect x="34" y="50" width="40" height="62" rx="14" fill="${L}"${S}/><rect x="44" y="34" width="20" height="18" rx="4" fill="#C9C1D8"${S}/><path d="M64 40h18v8H64"${S} fill="#C9C1D8"/>${balloon(94, 26, 14, P)}<path d="M94 52c-4 10 4 14-6 22"${S} fill="none"/><path d="M42 66h24M42 76h16" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`),
  bunting: svg(`<path d="M8 26c34 18 70 18 104 0"${S} fill="none"/><path d="M16 30 26 62l12-28z" fill="${P}"${S}/><path d="M42 37 52 70l12-32z" fill="${Y}"${S}/><path d="M70 37 78 70l12-33z" fill="${L}"${S}/><path d="M96 30 102 62l10-34z" fill="${G}"${S}/><path d="M14 80h92v26H14z" fill="#fff"${S}/><path d="M26 93h68" stroke="${P}" stroke-width="6" stroke-linecap="round"/>`),
  topper: svg(`<path d="M30 70h60v36H30z" fill="#FFC2DA"${S}/><path d="M30 80c10 8 20-8 30 0s20-8 30 0" fill="none"${S}/><path d="M44 70V40M76 70V40"${S}/><path d="M28 18h64v24H28z" fill="${Y}"${S}/><text x="60" y="36" text-anchor="middle" font-family="Bagel,sans-serif" font-size="15" fill="${ink}">YAY!</text>`),
  candles: svg(`<path d="M18 92h84v18H18z" fill="#FFC2DA"${S}/>${[34, 52, 70, 88].map((x, i) => `<rect x="${x - 5}" y="${48 + i % 2 * 8}" width="10" height="${44 - i % 2 * 8}" rx="3" fill="${[L, Y, P, G][i]}"${S}/><path d="M${x} ${40 + i % 2 * 8}c-6-8 0-14 0-18 0 4 6 10 0 18z" fill="#FF9F1C"${S}/>`).join('')}`),
  piping: svg(`<path d="M26 22 92 40 60 104z" fill="#F1E8FF"${S}/><path d="M60 104l4 12-10-6z" fill="#C9C1D8"${S}/><path d="M26 22c18 4 52 12 66 18" stroke="${P}" stroke-width="10" stroke-linecap="round"/><path d="M42 44l26 8M46 60l16 5" stroke="${G}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`),
  fondant: svg(`<path d="M14 64c0-22 92-22 92 0v26c0 22-92 22-92 0z" fill="#FFC2DA"${S}/><ellipse cx="60" cy="64" rx="46" ry="14" fill="#FFE3EF"${S}/><path d="M60 26c8 0 14 6 14 14H46c0-8 6-14 14-14z" fill="${L}"${S}/><path d="M38 40h44"${S}/>`),
  sprinkles: svg(`<path d="M34 34h52v74H34z" fill="#fff"${S}/><path d="M30 20h60v16H30z" fill="${P}"${S}/>${Array.from({ length: 16 }, (_, i) => `<rect x="${40 + (i * 13) % 38}" y="${44 + Math.floor(i / 4) * 15}" width="9" height="4" rx="2" fill="${[P, Y, L, G][i % 4]}" transform="rotate(${(i * 47) % 180} ${44 + (i * 13) % 38} ${46 + Math.floor(i / 4) * 15})"/>`).join('')}`),
  pans: svg(`<ellipse cx="60" cy="76" rx="48" ry="16" fill="#C9C1D8"${S}/><path d="M12 60v16c0 9 21 16 48 16s48-7 48-16V60" fill="#E3DDEE"${S}/><ellipse cx="60" cy="60" rx="48" ry="16" fill="#B3A8C9"${S}/><ellipse cx="60" cy="60" rx="14" ry="5" fill="#E3DDEE"${S}/>`),
  stand: svg(`<ellipse cx="60" cy="50" rx="48" ry="10" fill="#fff"${S}/><path d="M50 60h20l-4 36h-12z" fill="#fff"${S}/><ellipse cx="60" cy="100" rx="28" ry="8" fill="#fff"${S}/><path d="M28 20h64v24c-20 6-44 6-64 0z" fill="${P}"${S}/><path d="M28 28c10 6 20-6 32 0s22-6 32 0" fill="none" stroke="#fff" stroke-width="4"/><circle cx="60" cy="16" r="6" fill="#E0115F"${S}/>`),
  cups: svg(`<path d="M18 30h36l-6 78H24z" fill="${L}"${S}/><path d="M66 30h36l-6 78H72z" fill="${P}"${S}/>${[34, 82].map(x => `<path d="M${x - 10} 54h20M${x - 9} 70h18" stroke="#fff" stroke-width="4" stroke-dasharray="3 6" stroke-linecap="round"/>`).join('')}`),
  plates: svg(`<ellipse cx="60" cy="70" rx="52" ry="34" fill="${Y}"${S}/><ellipse cx="60" cy="66" rx="52" ry="34" fill="#fff"${S}/><ellipse cx="60" cy="66" rx="34" ry="21" fill="#FFF4C7"${S}/><path d="M18 52l4 4M100 52l-4 4M60 32v6" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`),
  napkins: svg(`<path d="M18 40 60 22l42 18-42 18z" fill="${G}"${S}/><path d="M18 40v36l42 22V58z" fill="#9B6BFF"${S}/><path d="M102 40v36L60 98V58z" fill="#B794FF"${S}/><path d="M30 52l18 10M72 72l18-10" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`),
  cloth: svg(`<path d="M10 40h100l-8 58H18z" fill="${P}"${S}/><path d="M10 40c0 10 10 12 20 6s20 6 30 0 20 6 30 0 20-4 20-6" fill="none"${S}/><path d="M24 60h72M28 78h64" stroke="#fff" stroke-width="4" stroke-dasharray="8 8"/><rect x="40" y="22" width="40" height="18" rx="4" fill="${Y}"${S}/>`),
  bags: svg(`<path d="M24 44h72l-6 64H30z" fill="${Y}"${S}/><path d="M44 44c0-24 32-24 32 0" fill="none"${S}/><circle cx="60" cy="76" r="14" fill="${P}"${S}/><path d="M54 76l4 4 8-9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
  boxes: svg(`<path d="M20 52h80v56H20z" fill="${L}"${S}/><path d="M14 38h92v16H14z" fill="#3FE0D2"${S}/><path d="M60 38v70" stroke="${P}" stroke-width="10"/><path d="M60 38c-24-26-34 0 0 0 34 0 24-26 0 0z" fill="${P}"${S}/>`),
  shred: svg(`<path d="M16 66c0-8 88-8 88 0l-6 42H22z" fill="#C9C1D8"${S}/>${Array.from({ length: 14 }, (_, i) => `<path d="M${24 + i * 6} ${66 - (i % 3) * 6}c${(i % 2 ? 10 : -10)} -14 ${(i % 2 ? -6 : 6)} -24 ${(i % 2 ? 6 : -4)} -38" fill="none" stroke="${[P, Y, L, G, '#fff'][i % 5]}" stroke-width="4" stroke-linecap="round"/>`).join('')}`),
  stickers: svg(`<rect x="18" y="16" width="84" height="92" rx="10" fill="#fff"${S}/><path d="M38 34l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z" fill="${Y}"${S}/><circle cx="80" cy="44" r="12" fill="${P}"${S}/><path d="M30 88c6-14 22-14 28 0z" fill="${L}"${S}/><path d="M72 76c0-6 14-6 14 0 0 8-7 14-7 14s-7-6-7-14z" fill="${G}"${S}/>`),
  hats: svg(`<path d="M24 104 46 26l22 78z" fill="${P}"${S}/><path d="M60 104 78 38l18 66z" fill="${L}"${S}/><circle cx="46" cy="24" r="7" fill="${Y}"${S}/><circle cx="78" cy="36" r="7" fill="${Y}"${S}/><path d="M34 80l22-8M30 92l30-10M70 84l18-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`),
  snacks: svg(`<path d="M30 30h60l-6 80H36z" fill="#fff"${S}/><path d="M30 30h60l-2 24H32z" fill="#E0115F"${S}/><path d="M38 64h8l-2 40h-6zM56 64h8v40h-8zM74 64h8l-2 40h-6z" fill="#FFC2DA"/>${[[40, 26], [56, 20], [72, 26], [48, 14], [64, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFF4C7"${S}/>`).join('')}<text x="60" y="47" text-anchor="middle" font-family="Bagel,sans-serif" font-size="11" fill="#fff">POP!</text>`),
  nuts: svg(`<path d="M22 50h76l-8 58H30z" fill="${Y}"${S}/><path d="M18 40h84v12H18z" fill="${ink}"/>${[[40, 34], [56, 28], [72, 34], [62, 40], [46, 42]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#D9A441"${S}/>`).join('')}<path d="M40 76h40" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`)
};

const AISLES = [
  { id: 'all', name: 'Everything', c: '#2A0E52' },
  { id: 'deco', name: 'Decorations', c: P, tint: '#FFE3EF' },
  { id: 'bake', name: 'Baking', c: Y, tint: '#FFF4C7' },
  { id: 'table', name: 'Tableware', c: L, tint: '#D5F7F3' },
  { id: 'gift', name: 'Gifts & party bags', c: G, tint: '#EDE3FF' },
  { id: 'snack', name: 'Sweets & snacks', c: '#E0115F', tint: '#FFE9E0' }
];
const ITEMS = [
  { id: 'latex', a: 'deco', name: 'Latex balloons', d: 'Packs in every colour, from pastel to metallic.', tag: 'Best seller', k: 'balloon helium colour gold silver' },
  { id: 'number', a: 'deco', name: 'Foil number balloons', d: 'Numbers 0 to 9 in gold, silver and rose gold.', k: 'balloon birthday age foil gold rose' },
  { id: 'helium', a: 'deco', name: 'Helium balloons', d: 'Ask us about filling your balloons.', k: 'balloon gas float' },
  { id: 'bunting', a: 'deco', name: 'Banners & buntings', d: 'Happy Birthday, baby shower and custom-look banners.', k: 'banner flags sign' },
  { id: 'topper', a: 'deco', name: 'Cake toppers', d: 'Glitter words, numbers and themed toppers.', k: 'cake decoration' },
  { id: 'candles', a: 'deco', name: 'Birthday candles', d: 'Classic, number and sparkler-style candles.', k: 'cake birthday' },
  { id: 'hats', a: 'deco', name: 'Party hats & props', d: 'Hats, blowers and photo-booth props.', k: 'kids fun' },
  { id: 'piping', a: 'bake', name: 'Piping bags & nozzles', d: 'Disposable and reusable bags, nozzle sets.', k: 'icing decorating cake' },
  { id: 'fondant', a: 'bake', name: 'Fondant & icing', d: 'Ready-to-roll fondant and icing in colours.', k: 'cake sugar paste' },
  { id: 'sprinkles', a: 'bake', name: 'Sprinkles', d: 'Hundreds and thousands, pearls and mixes.', tag: 'Bakers love', k: 'decor cupcakes' },
  { id: 'pans', a: 'bake', name: 'Baking pans & tins', d: 'Round, square and novelty cake tins.', k: 'cake tin oven' },
  { id: 'stand', a: 'table', name: 'Cake stands', d: 'Single and tiered stands for the main table.', k: 'display wedding' },
  { id: 'cups', a: 'table', name: 'Party cups', d: 'Paper and plastic cups in themes and colours.', k: 'drink' },
  { id: 'plates', a: 'table', name: 'Party plates', d: 'Side and dinner plates to match your theme.', k: 'paper disposable' },
  { id: 'napkins', a: 'table', name: 'Serviettes', d: 'Napkins in solid colours and prints.', k: 'napkins' },
  { id: 'cloth', a: 'table', name: 'Tablecloths', d: 'Plastic and fabric-look covers for any table.', k: 'table cover' },
  { id: 'bags', a: 'gift', name: 'Party & gift bags', d: 'Bags for party packs and presents.', tag: 'Kids parties', k: 'party pack goodie' },
  { id: 'boxes', a: 'gift', name: 'Gift boxes', d: 'Boxes for favours, sweets and presents.', k: 'favour present' },
  { id: 'shred', a: 'gift', name: 'Shredded paper', d: 'Colourful filler for hampers and bags.', k: 'hamper filler' },
  { id: 'stickers', a: 'gift', name: 'Stickers', d: 'Sheets of fun stickers for bags and invites.', k: 'kids' },
  { id: 'snacks', a: 'snack', name: 'Love Me Candies popcorn', d: 'Savoury treats from our neighbours, Love Me Candies.', tag: 'Made in Durban', k: 'popcorn snack sweets love me candies' },
  { id: 'nuts', a: 'snack', name: 'Love Me Candies nuts & snacks', d: 'Nuts and savoury snacks for party tables and packs.', k: 'peanuts snack love me candies' }
];
const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const tintOf = (it) => AISLES.find(a => a.id === it.a).tint;

// ---------- List (kept in this browser only) ----------
let list = {};
try { list = JSON.parse(localStorage.getItem('pt-list') || '{}'); } catch (e) { list = {}; }
const save = () => { try { localStorage.setItem('pt-list', JSON.stringify(list)); } catch (e) {} };
const count = () => Object.values(list).reduce((a, b) => a + b, 0);

function setQty(id, q) {
  if (q <= 0) delete list[id]; else list[id] = Math.min(q, 999);
  save(); renderBadge(); renderLines(); syncCard(id);
}

// ---------- Shop grid ----------
const $ = (s, r = document) => r.querySelector(s);
const grid = $('#grid'), q = $('#q');
let aisle = 'all';

$('#aisles').innerHTML = AISLES.map(a => `<button class="aisle" type="button" data-aisle="${a.id}" aria-pressed="${a.id === 'all'}" style="--c:${a.c}"><span class="dot"></span>${a.name}</button>`).join('');
$('#aisles').addEventListener('click', e => {
  const b = e.target.closest('[data-aisle]'); if (!b) return;
  aisle = b.dataset.aisle;
  document.querySelectorAll('.aisle').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderGrid();
});
q.addEventListener('input', renderGrid);

function cardControls(it) {
  const n = list[it.id] || 0;
  return n ? `<div class="qty" role="group" aria-label="${it.name} quantity"><button type="button" data-dec="${it.id}" aria-label="One less">−</button><output>${n}</output><button type="button" data-inc="${it.id}" aria-label="One more">+</button></div><span class="added">On your list</span>`
    : `<button class="btn small" type="button" data-add="${it.id}">Add to my list</button>`;
}
function renderGrid() {
  const term = q.value.trim().toLowerCase();
  const shown = ITEMS.filter(it => (aisle === 'all' || it.a === aisle) && (!term || (it.name + ' ' + it.d + ' ' + it.k).toLowerCase().includes(term)));
  grid.innerHTML = shown.length ? shown.map(it => `
    <article class="item" style="--tint:${tintOf(it)}" id="card-${it.id}">
      ${it.tag ? `<span class="tag">${it.tag}</span>` : ''}
      <div class="art">${ART[it.id]}</div>
      <h3>${it.name}</h3><p>${it.d}</p>
      <div class="row" data-row="${it.id}">${cardControls(it)}</div>
    </article>`).join('')
    : `<div class="empty-search">Nothing matches “${q.value.replace(/[<>&"]/g, '')}”. We stock far more than we can show here, so add it to the notes on your list and ask us.</div>`;
}
function syncCard(id) { const r = document.querySelector(`[data-row="${id}"]`); if (r) r.innerHTML = cardControls(byId[id]); }
document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]'), inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (add) { setQty(add.dataset.add, 1); burst(add); toast(`${byId[add.dataset.add].name} added to your list`); }
  if (inc) setQty(inc.dataset.inc, (list[inc.dataset.inc] || 0) + 1);
  if (dec) setQty(dec.dataset.dec, (list[dec.dataset.dec] || 0) - 1);
});

// ---------- Planner ----------
const OCC = [
  { id: 'birthday', name: 'Birthday', extra: [['number', () => 2], ['candles', () => 1], ['topper', () => 1], ['bunting', () => 1]] },
  { id: 'kids', name: 'Kiddies party', extra: [['bags', g => g], ['stickers', g => Math.ceil(g / 10)], ['hats', g => g], ['snacks', g => Math.ceil(g / 2)]] },
  { id: 'baby', name: 'Baby shower', extra: [['bunting', () => 1], ['boxes', g => g], ['stand', () => 1], ['topper', () => 1]] },
  { id: 'wedding', name: 'Wedding or engagement', extra: [['cloth', g => Math.ceil(g / 8)], ['stand', () => 2], ['boxes', g => g], ['helium', () => 1]] },
  { id: 'eid', name: 'Eid', extra: [['bunting', () => 2], ['boxes', g => g], ['nuts', g => Math.ceil(g / 5)]] },
  { id: 'diwali', name: 'Diwali', extra: [['bunting', () => 2], ['boxes', g => g], ['snacks', g => Math.ceil(g / 5)]] },
  { id: 'xmas', name: 'Christmas', extra: [['bags', g => Math.ceil(g / 2)], ['shred', () => 2], ['hats', g => g]] },
  { id: 'yearend', name: 'Year-end function', extra: [['cloth', g => Math.ceil(g / 8)], ['bunting', () => 2], ['snacks', g => Math.ceil(g / 4)]] }
];
let occ = OCC[0], guests = 30, plan = [];
$('#occasions').innerHTML = OCC.map((o, i) => `<button class="occasion" type="button" data-occ="${o.id}" aria-pressed="${i === 0}" style="--tilt:${[-3, 2, -1, 3, -2, 1, -3, 2][i]}deg">${o.name}</button>`).join('');
$('#occasions').addEventListener('click', e => {
  const b = e.target.closest('[data-occ]'); if (!b) return;
  occ = OCC.find(o => o.id === b.dataset.occ);
  document.querySelectorAll('.occasion').forEach(x => x.setAttribute('aria-pressed', x === b)); renderPlan();
});
$('#guests').addEventListener('input', e => { guests = +e.target.value; $('#guests-out').textContent = guests; renderPlan(); });
function renderPlan() {
  const g = guests, round10 = n => Math.ceil(n / 10) * 10;
  const base = [['latex', Math.max(1, Math.ceil(g / 20)), 'packs'], ['plates', round10(g)], ['cups', round10(g * 2)], ['napkins', round10(g * 2)]];
  const extra = occ.extra.map(([id, f]) => [id, f(g)]);
  const merged = {}; [...base, ...extra].forEach(([id, n, unit]) => { merged[id] = { n: (merged[id]?.n || 0) + n, unit: unit || merged[id]?.unit }; });
  plan = Object.entries(merged);
  $('#plan-name').textContent = `${occ.name} for ${g}`;
  $('#plan-list').innerHTML = plan.map(([id, v]) => `<li><span>${byId[id].name}</span><b>${v.n}${v.unit ? ' ' + v.unit : ''}</b></li>`).join('');
}
$('#plan-add').addEventListener('click', e => {
  plan.forEach(([id, v]) => { list[id] = (list[id] || 0) + v.n; });
  const note = $('#notes'); if (!note.value.includes(occ.name)) note.value = `${occ.name} for about ${guests} people. ${note.value}`.trim();
  save(); renderBadge(); renderLines(); renderGrid(); burst(e.currentTarget); toast('Starter list added. Open “My list” to check it.');
});

// ---------- Drawer + WhatsApp ----------
const drawer = $('#drawer');
let lastFocus;
function openList() { lastFocus = document.activeElement; drawer.classList.add('open'); renderLines(); $('.panel header button', drawer).focus(); document.body.style.overflow = 'hidden'; }
function closeList() { drawer.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
$('#open-list').addEventListener('click', openList);
drawer.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeList(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) closeList(); });

function renderBadge() { const b = $('#badge'), n = Object.keys(list).length; b.hidden = !n; b.textContent = n; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
function renderLines() {
  const ids = Object.keys(list);
  $('#lines').innerHTML = ids.length ? ids.map(id => `<div class="line"><div class="mini" style="--tint:${tintOf(byId[id])}">${ART[id]}</div><div><b>${byId[id].name}</b></div><div class="qty" role="group" aria-label="${byId[id].name} quantity"><button type="button" data-dec="${id}" aria-label="One less">−</button><output>${list[id]}</output><button type="button" data-inc="${id}" aria-label="One more">+</button></div></div>`).join('')
    : `<div class="empty">Your list is empty. Add items from the shop or use the party planner, then send it to us here.</div>`;
  updateSend();
}
function message() {
  const name = $('#name').value.trim(), how = document.querySelector('input[name=how]:checked').value, notes = $('#notes').value.trim();
  const lines = Object.entries(list).map(([id, n]) => `• ${n} x ${byId[id].name}`);
  return [`Hi Party Themes! ${name ? `This is ${name}. ` : ''}I'd like to order:`, ...lines, '', how + '.', notes && `Notes: ${notes}`, '', 'Please confirm stock and the total. Thank you!'].filter(x => x !== false && x !== '' || x === '').join('\n').replace(/\n{3,}/g, '\n\n');
}
function updateSend() {
  const s = $('#send'), has = Object.keys(list).length;
  s.href = has ? `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message())}` : '#';
  s.setAttribute('aria-disabled', !has); s.style.opacity = has ? 1 : .5;
}
['#name', '#notes'].forEach(s => $(s).addEventListener('input', updateSend));
document.querySelectorAll('input[name=how]').forEach(r => r.addEventListener('change', updateSend));
$('#send').addEventListener('click', e => { if (!Object.keys(list).length) { e.preventDefault(); toast('Add something to your list first.'); } });
document.querySelectorAll('[data-wa]').forEach(a => { a.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent('Hi Party Themes! I have a question:')}`; a.target = '_blank'; a.rel = 'noopener'; });

// ---------- Hours + live status ----------
function nowSA() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: SHOP.tz, weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = t => p.find(x => x.type === t).value;
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), min: (+get('hour') % 24) * 60 + +get('minute') };
}
const hhmm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
function renderHours() {
  const { day, min } = nowSA();
  $('#hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<tr class="${d === day ? 'today' : ''}"><td>${DAY[d]}${d === day ? ' (today)' : ''}</td><td>${SHOP.hours[d].map(([a, b]) => `${hhmm(a)} to ${hhmm(b)}`).join(', ')}</td></tr>`).join('');
  const open = SHOP.hours[day].find(([a, b]) => min >= a && min < b);
  const st = $('#status');
  st.classList.toggle('open', !!open);
  $('#status-text').innerHTML = open ? `Open now<span class="long">, until ${hhmm(open[1])}</span>` : `Closed now<span class="long">, but your WhatsApp list still reaches us</span>`;
}

// ---------- FAQ (also published as structured data for Google and AI answers) ----------
const FAQ = [
  ['Where is Party Themes Classic?', 'We are at 25 Peter Road, off Inanda Road, in Springfield Park, Durban, right next door to Love Me Candies.'],
  ['Can I order on WhatsApp?', 'Yes. Add items to your list on this website and press “Send my list on WhatsApp”, or message us on 031 577 0202. We confirm stock and the total before you come in.'],
  ['Can I still order when the shop is closed?', 'Yes. Send your list any time, including after hours and on public holidays. We reply as soon as we are back in the shop.'],
  ['Do you sell helium balloons?', 'Yes, we stock helium balloons, latex balloons and foil number balloons. Ask us on WhatsApp about filling.'],
  ['Do you sell in bulk?', 'Yes. Decorators, bakers, schools and businesses buy in bulk from us. Send your quantities and we will quote.'],
  ['Do you deliver?', 'Ask us on WhatsApp with your area and we will let you know what is possible for your order.'],
  ['What baking supplies do you stock?', 'Piping bags and nozzles, fondant and icing, sprinkles, and baking pans and tins, plus cake stands and toppers.']
];
$('#faq').innerHTML = FAQ.map(([qq, a]) => `<details><summary>${qq}</summary><p>${a}</p></details>`).join('');
$('#faq-ld').textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([qq, a]) => ({ '@type': 'Question', name: qq, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// ---------- Little celebrations ----------
let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 2400); }
function burst(el) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('i'); b.className = 'bit';
    b.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${[P, Y, L, G][i % 4]};--x:${(Math.random() - .5) * 180}px;--y:${-Math.random() * 140 - 20}px;--r:${Math.random() * 720}deg`;
    document.body.appendChild(b); setTimeout(() => b.remove(), 850);
  }
}

// ---------- Boot ----------
renderGrid(); renderPlan(); renderBadge(); renderHours(); setInterval(renderHours, 60000);
const stage = $('#stage');
let pops = 0;
const ok = startBalloons(stage, { onPop: () => { if (++pops === 3) toast('Pop! Running low? Latex balloons are in the shop.'); } });
if (!ok) { $('.fallback', stage).hidden = false; $('.hint', stage).remove(); }
