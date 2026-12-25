// Scènes pixel art 256x192. Aucun personnage n'est représenté, seulement lieux, objets et éléments.
const W = 256, H = 192;
let g;
const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
const rnd = s => { const v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const C = (cx, cy, r, c) => { for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); R(cx - w, cy + y, w * 2 + 1, 1, c); } };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const skyCache = {};
function sky(...cols) {
  const k = cols.join();
  if (!skyCache[k]) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const q = cv.getContext('2d');
    for (let y = 0; y < H; y++) {
      const p = y / H * (cols.length - 1), i = Math.floor(p), f = p - i;
      q.fillStyle = cols[i]; q.fillRect(0, y, W, 1);
      q.fillStyle = cols[Math.min(i + 1, cols.length - 1)];
      for (let x = 0; x < W; x++) if (f > (BAYER[(y % 4) * 4 + x % 4] + .5) / 16) q.fillRect(x, y, 1, 1);
    }
    skyCache[k] = cv;
  }
  g.drawImage(skyCache[k], 0, 0);
}
const NIGHT = ['#080b24', '#141a45', '#2b2f6b'], DAY = ['#3f8fd0', '#7cc0e4', '#d3ecec'],
  DAWN = ['#2c3a78', '#a2568a', '#f08a5d', '#ffd27a'], DUSK = ['#1b1a4a', '#6a2f6b', '#d8573f', '#ffb454'];
function stars(t, n = 70, max = 120) {
  for (let i = 0; i < n; i++) { const on = Math.sin(t * 2 + i * 1.7) > -.6; R(rnd(i) * W, rnd(i + 99) * max, i % 9 ? 1 : 2, i % 9 ? 1 : 2, on ? '#fff6d8' : '#6f78b8'); }
}
function ridge(base, amp, seed, c, f = .03) {
  for (let x = 0; x < W; x += 2) { const h = (Math.sin(x * f + seed) + Math.sin(x * f * 2.3 + seed * 2) * .5 + Math.sin(x * f * 5 + seed * 3) * .2) * amp; const y = Math.round((base + h) / 2) * 2; R(x, y, 2, H - y, c); }
}
function peak(cx, base, w, h, c, sh, round = .8) { // contour irrégulier, arête brisée
  const nz = (i, s) => { const k = i / 13, a = Math.floor(k), f = k - a; return rnd(a + s) * (1 - f) + rnd(a + 1 + s) * f - .5; };
  for (let i = 0; i < h; i += 2) {
    const hw = Math.pow((i + 3) / h, round) * w / 2, l = hw + nz(i, cx) * 22 * Math.min(1, i / 20 + .2), r = hw + nz(i, cx + 50) * 22 * Math.min(1, i / 20 + .2), m = nz(i, cx + 90) * Math.min(hw, 40);
    R(cx - l, base - h + i, l + r, 2, c); R(cx + m, base - h + i, r - m, 2, sh);
    if (rnd(i + cx + 7) > .45) R(cx - l * (.25 + rnd(i) * .6), base - h + i, 6 + rnd(i + 2) * 10, 2, sh);
  }
}
function cloud(x, y, c) { x = ((x % 310) + 310) % 310 - 45; R(x, y + 5, 42, 6, c); R(x + 7, y + 1, 18, 5, c); R(x + 20, y + 3, 14, 4, c); }
function water(y, h, a, b, t, x0 = 0, w = W) {
  R(x0, y, w, h, a);
  for (let i = 0; i < h * w / 150; i++) { const l = 4 + rnd(i) * 10, x = (rnd(i + 5) * w + t * (4 + rnd(i) * 5)) % (w - l); R(x0 + x, y + 2 + rnd(i + 50) * (h - 3), l, 1, b); }
}
function palm(x, y, h, c = '#2f7d45', tr = '#7a4f2c') {
  for (let i = 0; i < h; i += 3) R(x + (i / h) * 3, y - i, 4, 3, i % 6 ? tr : '#93653a');
  const X = x + 5, Y = y - h;
  for (let i = 0; i < 14; i++) { const d = Math.round(i * i / 12); R(X + i, Y - 3 + d, 2, 3, c); R(X - i, Y - 3 + d, 2, 3, c); R(X + i * .7, Y - 5 - i * .4 + d * .5, 2, 2, c); R(X - i * .7, Y - 5 - i * .4 + d * .5, 2, 2, c); }
  R(X - 2, Y, 2, 3, '#c9752d'); R(X + 2, Y + 1, 2, 3, '#c9752d');
}
function tree(x, y, r, c = '#2f7d45', hi = '#58a85a') { R(x - 2, y - r, 4, r, '#6b4327'); C(x, y - r - r * .6 | 0, r, c); C(x - r * .3 | 0, y - r * 1.9 | 0, r * .5 | 0, hi); }
function flames(t, base, n, h) {
  for (const [k, c] of [[1, '#8f1d1d'], [.7, '#e2571e'], [.4, '#ffc33d']])
    for (let i = 0; i < n; i++) { const w = W / n, hh = h * k * (.55 + .45 * Math.sin(t * 5 + i * 2.1) * rnd(i + 3) + rnd(i) * .35); for (let j = 0; j < hh; j += 2) { const q = (1 - j / hh) * w * .8; R(i * w + w / 2 - q / 2 + Math.sin(t * 6 + j * .15 + i) * 2, base - j, q, 2, c); } }
}
function drops(t, n, c, vx, vy, w, h) { for (let i = 0; i < n; i++) R(((rnd(i) * W + t * vx) % W + W) % W, ((rnd(i + 40) * H + t * vy) % H + H) % H, w, h, c); }
function sun(x, y, r, c = '#ffe08a') { g.globalAlpha = .25; C(x, y, r + 8, c); g.globalAlpha = 1; C(x, y, r, c); }
function house(x, y, w, h, c, sh, dome) { R(x, y - h, w, h, c); R(x + w - 5, y - h, 5, h, sh); if (dome) for (let i = 0; i < w / 2 - 3; i++) { const q = Math.sqrt((w / 2 - 3) ** 2 - i * i); R(x + w / 2 - q, y - h - i, q * 2, 1, c); } else R(x - 1, y - h - 2, w + 2, 3, sh); R(x + w / 2 - 3, y - 11, 6, 11, '#3b2433'); if (h > 28) R(x + 5, y - h + 8, 4, 6, '#ffd27a'); }
function town(y, seed, ruined) { for (let i = 0; i < 9; i++) { const h = 20 + rnd(i + seed) * 34, w = 22 + rnd(i * 3 + seed) * 12; house(i * 29 - 4, y, w, h, ruined ? '#8b7a72' : '#d9a878', ruined ? '#665a58' : '#a8745a', !ruined && i % 3 === 1); if (ruined) for (let j = 0; j < 5; j++) R(i * 29 - 6 + j * 7, y - h - 5, 7, rnd(i * 7 + j) * 20 + 4, '#c9a98f'); } }
function mush(cx, cy, t) { // livre ouvert, sans faux texte
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .12; g.globalAlpha = .16; for (let d = 30; d < 130; d += 3) R(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 4, 4, '#ffe9a8'); } g.globalAlpha = 1;
  R(cx - 53, cy - 28, 106, 62, '#6d2230'); R(cx - 48, cy - 32, 46, 60, '#fff3d2'); R(cx + 2, cy - 32, 46, 60, '#fff3d2'); R(cx - 2, cy - 30, 4, 60, '#d4b98a');
  for (const s of [-44, 6]) { R(cx + s, cy - 28, 38, 52, '#c99a3c'); R(cx + s + 2, cy - 26, 34, 48, '#fff3d2'); for (let i = 0; i < 6; i++) R(cx + s + 6, cy - 21 + i * 7, 26, 2, '#8c7b66'); }
}
function caveHill(c, sh, mouth = '#120d1c', h = 128) { ridge(150, 5, 4, sh); peak(140, 168, 250, h, c, sh, .5); R(0, 164, W, 28, sh); for (let i = 0; i < 44; i++) { const q = Math.sqrt(1 - (i / 44) ** 2) * 31; R(128 - q, 166 - i, q * 2, 1, mouth); } }
function dog(x, y, t) { const c = '#c58b52'; R(x, y - 9, 25, 9, c); R(x + 22, y - 16, 10, 10, c); R(x + 30, y - 12, 6, 5, c); R(x + 35, y - 12, 2, 2, '#20151c'); R(x + 22, y - 18, 4, 6, '#7d5231'); R(x + 28, y - 14, 2, 2, '#20151c'); R(x + 22, y - 3, 19, 3, '#dba76c'); R(x - 6, y - 5 - (Math.sin(t * 3) > 0 ? 2 : 0), 7, 3, c); }
function boat(x, y, hole, t) { y += Math.round(Math.sin(t * 1.5) * 2); for (let i = 0; i < 20; i++) R(x + i, y + i, 100 - i * 2, 1, i % 5 ? '#85512f' : '#5e3622'); R(x + 48, y - 72, 4, 72, '#5e3622'); for (let i = 0; i < 52; i++) R(x + 54, y - 66 + i, i * .75, 1, i % 12 < 2 ? '#d8c49a' : '#f6e7c1'); if (hole) { R(x + 24, y + 6, 13, 9, '#150f1f'); R(x + 21, y + 9, 4, 3, '#150f1f'); R(x + 36, y + 5, 4, 4, '#150f1f'); } }
function road(c, sh) { for (let i = 0; i < 62; i++) { const w = 4 + i * 1.3, x = 128 + Math.sin(i * .07) * 26 * (1 - i / 80); R(x - w / 2, 130 + i, w, 1, i % 9 ? c : sh); } }
function gardenBase(t) { sky(...DAY); sun(212, 32, 11); cloud(t * 3, 24, '#fff'); cloud(t * 2 + 150, 46, '#eef8f6'); ridge(112, 6, 2, '#7fb58a'); R(0, 124, W, 68, '#5aa653'); }
function vines(x, n, dead) { for (let i = 0; i < n; i++) { const X = x + i * 22; R(X, 132, 2, 26, '#6b4327'); R(X, 132, 23, 2, '#6b4327'); if (!dead) { R(X + 1, 129, 21, 7, '#3b8a47'); for (let j = 0; j < 3; j++) { R(X + 4 + j * 6, 136, 4, 4, '#7a3b8f'); R(X + 5 + j * 6, 140, 2, 2, '#7a3b8f'); } } } }
function barrier(h, glow, broken) { for (let r = 0; r < h / 10; r++) for (let i = 0; i < 8; i++) { if (broken && rnd(r * 9 + i) < r * .13) continue; R(82 + i * 12 - (r % 2) * 5, 160 - r * 10, 11, 9, glow ? (rnd(r + i * 5) > .5 ? '#ff9a3d' : '#d8482a') : (rnd(r + i * 5) > .5 ? '#8d6f62' : '#6f5a5c')); } }
function pass(t) { peak(30, 168, 170, 150, '#6d5a7c', '#4b3e61'); peak(226, 168, 170, 150, '#6d5a7c', '#4b3e61'); R(0, 164, W, 28, '#a77b56'); }

const S = {
  livre(t) { sky('#1a1440', '#4a2a6a', '#b06a5a'); stars(t, 40); mush(128, 98, t); },
  prairie(t) { gardenBase(t); tree(40, 140, 15); tree(218, 146, 18); for (let i = 0; i < 90; i++) R(rnd(i) * W, 142 + rnd(i + 9) * 48 + Math.sin(t * 2 + i) * .8, 3, 3, ['#ffd23f', '#ff6f7d', '#fff', '#b678e0'][i % 4]); },
  aride(t) { sky('#c98a4c', '#e8b878', '#f7dfae'); sun(190, 40, 13, '#fff3c4'); ridge(122, 6, 1, '#c08a54'); ridge(142, 4, 5, '#a86f42'); for (let i = 0; i < 30; i++) { const x = rnd(i) * W, y = 152 + rnd(i + 9) * 36; R(x, y, 10, 1, '#74452c'); R(x + 5, y, 1, 5, '#74452c'); } drops(t, 25, '#f2d29a', 30, 0, 3, 1); },
  caverne(t) { sky(...DUSK); stars(t, 25, 50); caveHill('#7c5a6b', '#553f58'); },
  caverneNuit(t) { sky(...NIGHT); stars(t); C(208, 34, 12, '#f5ecc8'); C(203, 31, 10, '#141a45'); caveHill('#3d3d6b', '#282a50', '#05050f'); },
  caverneSoleil(t) { sky(...DAY); const p = (t * .08) % 1; sun(20 + p * 216, 60 - Math.sin(p * Math.PI) * 40, 11); caveHill('#a8805f', '#7c5b50'); },
  chien(t) { sky(...DAWN); caveHill('#8a6470', '#5b435c'); dog(108, 172, t); },
  interieur(t) { sky('#0d0a18', '#1c1530', '#2a2040'); ridge(150, 5, 3, '#191327'); for (let i = 0; i < 16; i++) { const h = 10 + rnd(i) * 34; for (let j = 0; j < h; j += 2) R(i * 16 + j * .15, j, 16 - j * .3, 2, '#120d20'); } g.globalAlpha = .13 + Math.sin(t) * .03; for (let i = 0; i < 150; i++) R(190 - i * .75, i, 26 + i * .35, 1, '#ffe9a8'); g.globalAlpha = 1; for (let i = 0; i < 24; i++) R(90 + rnd(i) * 100, (rnd(i + 7) * 150 + t * 4) % 150, 1, 1, '#fff0b8'); },
  ville(t) { sky(...DAY); cloud(t * 3, 26, '#fff'); ridge(100, 10, 3, '#a8b8a0'); town(156, 2); R(0, 156, W, 36, '#c4905e'); },
  piece(t) { S.ville(t); g.globalAlpha = .5; R(0, 0, W, H, '#1a1430'); g.globalAlpha = 1; const w = Math.abs(Math.cos(t * 1.2)) * 34 + 3; for (let y = -34; y <= 34; y++) { const q = Math.sqrt(1 - (y / 35) ** 2); R(128 - w * q, 92 + y, w * q * 2, 1, '#8e99ab'); if (Math.abs(y) < 30) R(128 - w * .82 * q, 92 + y, w * 1.64 * q, 1, '#e4ebf2'); } R(128 - w * .3, 82, w * .6, 20, '#aab5c6'); },
  sanctuaire(t) { sky(...DAWN); caveHill('#8a6470', '#5b435c', '#120d1c', 100); house(118, 74, 44, 22, '#f0d5a5', '#c49a72', 1); },
  cosmos(t) { sky('#05061a', '#120f3a', '#2a1a55'); stars(t, 150, H); C(70, 70, 20, '#d58a5a'); R(54, 66, 34, 3, '#b0663f'); R(52, 74, 36, 2, '#eab27c'); C(190, 128, 30, '#2f7fc0'); C(180, 120, 10, '#58a85a'); C(202, 138, 8, '#58a85a'); C(196, 112, 5, '#eef8f6'); },
  aube(t) { sky(...DAWN); sun(128, 126 - Math.sin(t * .3) * 4, 20, '#fff0b0'); cloud(t * 2, 40, '#f7a889'); ridge(134, 7, 2, '#7a4668'); ridge(154, 5, 6, '#4c2f55'); },
  lunes(t) { sky(...NIGHT); stars(t, 90, H); for (let i = 0; i < 7; i++) { const x = 28 + i * 33, y = 100 - Math.sin(i / 6 * Math.PI) * 44; C(x, y | 0, 11, '#f5ecc8'); if (i !== 3) C((x + (i < 3 ? -1 : 1) * (3 + (i < 3 ? i : 6 - i) * 5)) | 0, y | 0, 11, '#141a45'); } ridge(160, 6, 4, '#0b0d28'); },
  feu(t) { sky('#12050c', '#3a0d14', '#7a1c18'); R(0, 40, 28, 152, '#23101a'); R(228, 40, 28, 152, '#23101a'); for (let i = 0; i < 12; i++) { R(0, 46 + i * 13, 28, 1, '#4b1c22'); R(228, 46 + i * 13, 28, 1, '#4b1c22'); } flames(t, 192, 12, 96); drops(t, 30, '#ffb03d', 5, -28, 2, 2); },
  jardin(t) { sky('#6fc3d8', '#bfe8d8', '#fff2c4'); sun(128, 44, 16, '#fffbe0'); ridge(112, 7, 2, '#8fd0a0'); R(0, 124, W, 68, '#4fae62'); for (let i = 0; i < 68; i++) R(128 - 7 - i * .5, 124 + i, 14 + i, 1, (i + Math.floor(t * 8)) % 9 < 2 ? '#d8f6ff' : '#53b4dd'); palm(26, 162, 58); palm(220, 162, 62); palm(62, 142, 36); palm(186, 142, 38); for (let i = 0; i < 60; i++) { const x = rnd(i) * W; if (Math.abs(x - 128) > 48) R(x, 164 + rnd(i + 4) * 26, 3, 3, ['#ffd23f', '#ff8fa3', '#fff'][i % 3]); } },
  deuxJardins(t) { gardenBase(t); vines(4, 4); vines(162, 4); water(124, 68, '#4aa5d6', '#c9f0ff', t, 116, 24); for (const x of [8, 40, 72, 156, 190, 224]) palm(x, 128, 34); for (let i = 0; i < 60; i++) { const x = i * 4.3; if (x < 108 || x > 144) R(x, 168 + (i % 3) * 5, 2, 14, '#e2bd4a'); } },
  foudre(t) { sky('#14142c', '#33304f', '#5b4a5c'); for (let i = 0; i < 6; i++) cloud(i * 52 + t * 6, 8 + i % 2 * 12, '#262640'); R(0, 124, W, 68, '#3d5b40'); vines(4, 4); vines(162, 4); for (const x of [30, 78, 180, 226]) palm(x, 128, 34, '#2b5538'); if (t % 1.8 < .5) { let x = 130; for (let y = 24; y < 128; y += 6) { x += (rnd(y + Math.floor(t / 1.8)) - .5) * 16; R(x, y, 4, 7, '#fff7b8'); } flames(t, 134, 14, 10); } },
  ruine(t) { sky('#6a5a6b', '#a58a80', '#d3b48c'); ridge(118, 5, 2, '#927a68'); R(0, 124, W, 68, '#8a6a4c'); vines(4, 4, 1); vines(162, 4, 1); for (const x of [30, 78, 180, 226]) { R(x, 104, 4, 26, '#4d382c'); R(x - 8, 128, 20, 3, '#4d382c'); } for (let i = 0; i < 20; i++) R(116 + rnd(i) * 22, 126 + rnd(i + 3) * 64, 8, 1, '#553b2b'); drops(t, 25, '#cbb092', 14, 5, 2, 1); },
  pluie(t) { const dry = (t % 12) > 6; if (dry) sky('#c98a4c', '#e8c088', '#f7dfae'); else sky('#4d6f8c', '#86a8b4', '#bcd0c4'); R(0, 136, W, 56, dry ? '#b98b52' : '#57984f'); for (let i = 0; i < 42; i++) { const h = 12 + rnd(i) * 22; R(i * 6 + 2 + (dry ? 3 : 0), 158 - h, 2, h, dry ? '#e0b765' : '#2f7d45'); } if (dry) drops(t, 60, '#f7e3a4', 70, -6, 4, 1); else { cloud(t * 4, 12, '#dce5e8'); cloud(t * 3 + 140, 24, '#c7d4da'); drops(t, 70, '#dff3ff', -12, 130, 1, 5); } },
  richesse(t) { sky(...DUSK); ridge(140, 5, 2, '#5a3558'); R(0, 158, W, 34, '#3d2645'); for (let r = 0; r < 9; r++) for (let i = 0; i < 9 - r; i++) { const x = 60 + i * 16 + r * 8; R(x, 160 - r * 7, 14, 6, '#e8b338'); R(x + 1, 160 - r * 7, 12, 2, (i + r + Math.floor(t * 3)) % 7 ? '#ffdc72' : '#fff'); } },
  montagnes(t) { sky('#3a1c34', '#93404a', '#e08a52'); for (let i = 0; i < 4; i++) { const x = ((i * 84 + t * 14) % 340) - 42; peak(x | 0, 150, 100, 60 + i * 12, '#6b4454', '#472f45'); } R(0, 146, W, 46, '#c98f5c'); drops(t, 50, '#eabf8c', 50, 0, 5, 1); },
  plaine(t) { sky('#e0a060', '#f4cf94', '#fff0cc'); R(0, 116, W, 76, '#d8a56c'); for (let i = 0; i < 9; i++) R(0, 118 + i * i, W, 1, '#c28d56'); g.globalAlpha = .4; C(128, 60, 34 + Math.round(Math.sin(t) * 2), '#fffbe6'); g.globalAlpha = 1; C(128, 60, 24, '#fffbe6'); },
  gouffre(t) { sky('#201430', '#5b2c48', '#a5503f'); ridge(110, 4, 3, '#59384c'); for (let i = 0; i < 82; i++) { const w = 22 + i * .7 + rnd(i) * 5; R(128 - w, 110 + i, w * 2, 1, i > 50 ? '#7a1c18' : '#0e0814'); } flames(t, 200, 5, 12); },
  voile(t) { sky('#15122b', '#2c2748', '#4a3a5c'); mush(128, 98, t * .3); for (let i = 0; i < 32; i++) { g.globalAlpha = .62; const o = Math.sin(t + i * .5) * 3; R(i * 8, 0, 8, 170 + o, i % 2 ? '#1c1736' : '#272048'); } g.globalAlpha = 1; },
  citesRuinees(t) { sky('#77667c', '#c09488', '#efc797'); town(160, 5, 1); R(0, 156, W, 36, '#9c7658'); drops(t, 30, '#ecd0a6', 20, 3, 2, 1); },
  deuxMers(t) { sky(...DAY); sun(210, 30, 11); cloud(t * 3, 34, '#fff'); water(92, 100, '#2a77b8', '#a6dcf4', t); for (let i = 0; i < 100; i++) { const x = 128 + Math.sin(i * .12 + t) * 5 - i * .2; R(0, 92 + i, x, 1, i % 11 === Math.floor(t * 3) % 11 ? '#c7fff0' : '#2fa79b'); R(x, 92 + i, 3, 1, '#f2fbff'); } },
  poisson(t) { sky('#2f8fc4', '#1a5f9c', '#0e3666'); for (let i = 0; i < 6; i++) { g.globalAlpha = .12; for (let j = 0; j < 150; j += 2) R(20 + i * 42 + j * .3, j, 12, 2, '#dff6ff'); } g.globalAlpha = 1; const x = (t * 24) % 320 - 40, y = 96 + Math.sin(t * 2) * 8; for (let i = 0; i < x - 6; i += 7) R(i, 96 + Math.sin(i * .08) * 5, 4, 3, '#bfeaff'); for (let i = -9; i <= 9; i++) { const q = Math.sqrt(1 - (i / 10) ** 2) * 19; R(x - q, y + i, q * 2, 1, i < 0 ? '#c8d8e0' : '#93aebd'); } for (let i = 0; i < 10; i++) R(x - 28 + i, y - 9 + i * .7, 2, 18 - i * 1.4, '#93aebd'); R(x + 10, y - 4, 3, 3, '#10203a'); ridge(176, 4, 2, '#c4a36c'); },
  rocher(t) { sky(...DUSK); water(116, 76, '#2c4f86', '#f0a878', t); peak(74, 176, 130, 92, '#6d5a66', '#483d50'); R(0, 170, W, 22, '#c4976a'); },
  chemin(t) { sky(...DAY); sun(48, 34, 11); cloud(t * 3 + 60, 30, '#fff'); ridge(112, 9, 1, '#9fb890'); R(0, 128, W, 64, '#c9a068'); road('#ecd0a0', '#d6b582'); palm(36, 160, 42); palm(214, 156, 38); },
  traces(t) { sky(...DAWN); water(96, 30, '#5f6aa8', '#ffd9b0', t); R(0, 124, W, 68, '#e2b884'); const n = Math.floor(t * 2) % 14; for (let i = 0; i <= n; i++) { const x = 226 - i * 15, y = 178 - i * 3.4 + (i % 2) * 7; R(x, y, 7, 3, '#a87a50'); R(x - 3, y, 2, 2, '#a87a50'); } },
  bateau(t) { sky(...DAY); cloud(t * 3, 26, '#fff'); boat(78, 122, 0, t); water(136, 56, '#2a77b8', '#a6dcf4', t); },
  bateauTroue(t) { sky('#4d6f8c', '#9ab4bc', '#dcdcc4'); cloud(t * 5, 20, '#e8eef0'); boat(78, 118, 1, t); water(136, 56, '#275f92', '#9cc8e0', t); },
  flotte(t) { sky(...DUSK); g.save(); g.translate(150, 62); g.scale(.6, .6); boat(20, 78, 0, t + 1); g.restore(); boat(26, 122, 1, t); water(136, 56, '#2f3f78', '#f0a878', t); },
  village(t) { sky(...DUSK); ridge(110, 8, 3, '#5a3558'); town(154, 7); g.globalAlpha = .35; R(0, 0, W, 156, '#2a1845'); g.globalAlpha = 1; R(0, 154, W, 38, '#4c2f4a'); road('#8a5f66', '#744e5a'); },
  mur(t) { sky(...DAWN); ridge(118, 7, 3, '#8a5868'); R(0, 160, W, 32, '#a5734f'); for (let r = 0; r < 9; r++) for (let i = 0; i < 9; i++) if (r < 7 || rnd(r * 5 + i) > .4) R(66 + i * 14 + r * r * .45 + (r % 2) * 5, 152 - r * 10, 13, 9, rnd(r * 3 + i) > .5 ? '#c99b70' : '#ae7f5b'); if (Math.sin(t * 2) > 0) for (let i = 0; i < 5; i++) R(190 + rnd(i) * 26, 156 - rnd(i + 5) * 8, 4, 3, '#ae7f5b'); },
  tresor(t) { sky(...DAY); R(0, 100, W, 92, '#6f4a35'); R(0, 100, W, 6, '#5aa653'); for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) R(60 + i * 14 + (r % 2) * 5, 91 - r * 10, 13, 9, rnd(r * 3 + i) > .5 ? '#d8ad80' : '#bd8d66'); R(94, 132, 72, 44, '#3b251c'); R(104, 148, 50, 24, '#8a5229'); R(104, 156, 50, 3, '#e8b338'); for (let i = 0; i < 16; i++) R(106 + i * 3, 143 + rnd(i) * 5, 4, 4, (i + Math.floor(t * 4)) % 5 ? '#ffcf4d' : '#fff'); for (let i = 0; i < 30; i++) R(rnd(i) * W, 112 + rnd(i + 2) * 78, 4, 2, '#573828'); },
  separation(t) { sky(...DUSK); ridge(112, 8, 1, '#6a3b5c'); R(0, 126, W, 66, '#a8694f'); for (let i = 0; i < 66; i++) { const s = Math.max(0, 40 - i) * 2.4, w = 5 + i * .5; R(128 - s - w / 2, 126 + i, w, 1, '#e8b483'); R(128 + s - w / 2, 126 + i, w, 1, '#e8b483'); } },
  terres(t) { sky(...DAY); cloud(t * 4, 18, '#fff'); peak(60, 130, 130, 84, '#8f8fb0', '#6b6c92'); peak(170, 130, 150, 100, '#8f8fb0', '#6b6c92'); R(0, 126, W, 66, '#8fb468'); road('#ead7a0', '#d0ba80'); },
  couchant(t) { sky(...DUSK); sun(128, 108, 26, '#ffcf5e'); R(0, 122, W, 70, '#2b1b2c'); for (let i = 0; i < 40; i++) { const q = Math.sin(i / 40 * Math.PI) * 96; R(128 - q, 128 + i, q * 2, 1, '#4b3230'); if (i % 4 === 0) R(128 - 26 + Math.sin(t * 2 + i) * 5, 128 + i, 52 - i * .6, 2, '#f0953f'); } },
  levant(t) { sky('#5a4a90', '#e88a68', '#ffd98a', '#fff0b8'); sun(128, 112, 28, '#fffbe0'); ridge(132, 3, 2, '#d99a5c'); ridge(156, 4, 5, '#b87444'); },
  defile(t) { sky(...DAY); pass(t); },
  forge(t) { sky('#1a1230', '#4b2440', '#8f3f38'); pass(t); barrier(60, 1); flames(t, 172, 12, 16); drops(t, 24, '#ffc45c', 4, -26, 2, 2); },
  barriere(t) { sky(...DAY); pass(t); barrier(90, 0); },
  barriereRompue(t) { sky('#3a1c34', '#93404a', '#e08a52'); pass(t); barrier(90, 0, 1); drops(t, 34, '#d9a77c', 6, 24, 3, 2); },
  vagues(t) { sky('#1c1a38', '#4b3a5c', '#94604f'); for (let k = 0; k < 6; k++) for (let x = 0; x < W; x += 2) { const y = 78 + k * 20 + Math.sin(x * .05 + t * (1.4 + k * .2) + k * 2) * 11; R(x, y, 2, H - y, ['#33476f', '#2c3f68', '#26365e', '#202d53', '#1a2547', '#141c3a'][k]); R(x, y, 2, 2, '#c9d9e8'); } },
  poussiere(t) { sky('#4a3b48', '#86685f', '#c49a74'); ridge(158, 4, 3, '#6b4f48'); drops(t, 140, '#ecd3a6', 34, -7, 2, 2); drops(t * .6, 90, '#a88468', 34, -7, 3, 1); },
  balance(t) { sky('#1a1440', '#4a3566', '#a87868'); const d = Math.round(Math.sin(t) * 5); R(126, 46, 5, 110, '#e0b04a'); R(98, 154, 61, 8, '#b8862f'); C(128, 44, 5, '#ffdc72'); for (let i = -66; i <= 66; i += 2) R(128 + i, 54 + i / 66 * d, 3, 3, '#e0b04a'); for (const s of [-66, 66]) { const y = 54 + s / 66 * d; for (let i = 0; i < 40; i += 2) { R(128 + s - i * .5, y + i, 1, 2, '#ffdc72'); R(128 + s + i * .5, y + i, 1, 2, '#ffdc72'); } for (let i = 0; i < 9; i++) R(128 + s - 24 + i * 2, y + 40 + i, 48 - i * 4, 1, '#e0b04a'); } },
  encre(t) { sky('#101538', '#2c3a78', '#7a6a9c'); stars(t, 50, 90); water(112, 80, '#0d1433', '#6d7fd0', t); for (let i = 0; i < 80; i++) { const x = 128 + i * .7, y = 122 - i; R(x, y, 5, 1, '#e8d5a4'); if (i > 26) R(x + 4, y, Math.sin((i - 26) / 54 * Math.PI) * 17, 1, i % 6 ? '#fff6e0' : '#cfc0a0'); } for (let i = 0; i < 4; i++) R(128 - i * 12 - 10, 122 + i * 3, 20 + i * 24, 1, '#aab6f0'); },
};

// Une image par verset : "de[-à] scène | légende"
const MAP = `1 livre | Le Livre révélé
2 livre | Un Livre d'une parfaite droiture
3 jardin | Une récompense qui demeure
4 livre | L'avertissement
5 voile | Une parole sans savoir
6 traces | Sur leurs traces
7 prairie | La parure de la terre
8 aride | Un sol aride
9 caverne | La caverne et ar-Raqîm
10 caverne | Le refuge
11 interieur | Le long sommeil
12 interieur | Le réveil
13 aube | De jeunes croyants
14 cosmos | Seigneur des cieux et de la terre
15 ville | La cité
16 caverneNuit | Vers la caverne
17 caverneSoleil | Le soleil s'écarte de la caverne
18 chien | Le chien, pattes étendues au seuil
19 piece | La pièce d'argent
20 ville | Discrétion en ville
21 sanctuaire | Un sanctuaire au-dessus d'eux
22 chien | Combien étaient-ils ?
23 aube | « Demain... »
24 aube | Si Allah le veut
25 lunes | Trois cents ans, et neuf de plus
26 cosmos | L'inconnaissable des cieux et de la terre
27 livre | Réciter ce qui est révélé
28 aube | Matin et soir
29 feu | Le Feu et ses murailles
30 jardin | Les bonnes œuvres
31 jardin | Les jardins du séjour éternel
32 deuxJardins | Deux jardins de vignes
33 deuxJardins | Le ruisseau entre les deux
34 richesse | « Je possède plus que toi »
35 deuxJardins | « Ceci ne périra jamais »
36 deuxJardins | L'illusion de l'Heure lointaine
37 poussiere | Créé de poussière
38 aube | « Il est mon Seigneur »
39 deuxJardins | Mâ shâ Allah
40 foudre | Un châtiment venu du ciel
41 ruine | L'eau disparue
42 ruine | Les treilles effondrées
43 ruine | Sans secours
44 aube | La protection appartient à Allah
45 pluie | L'eau, la plante, puis le vent
46 richesse | Les biens, parure de ce monde
47 montagnes | Les montagnes en marche
48 plaine | La présentation, en rangs
49 livre | Le registre déposé
50 cosmos | Le refus d'Iblis
51 cosmos | La création des cieux et de la terre
52 gouffre | L'abîme
53 feu | Le Feu en vue
54 livre | Toutes sortes d'exemples
55 aube | La guidée est venue
56 livre | Annonce et avertissement
57 voile | Les cœurs voilés
58 plaine | Un terme fixé
59 citesRuinees | Les cités disparues
60 deuxMers | Le confluent des deux mers
61 poisson | Le poisson reprend la mer
62 chemin | La fatigue du voyage
63 rocher | Le rocher
64 traces | Retour sur leurs pas
65 rocher | La rencontre
66 chemin | Suivre pour apprendre
67 chemin | La patience
68 chemin | Ce que l'on n'embrasse pas
69 chemin | La promesse de patience
70 chemin | Ne pas questionner
71 bateauTroue | Le bateau percé
72 bateau | Le premier rappel
73 bateau | L'oubli
74 village | Le jeune garçon
75 village | Le deuxième rappel
76 village | La dernière excuse
77 mur | Le mur sur le point de s'écrouler
78 separation | La séparation
79 flotte | Le roi qui saisit les bateaux
80 village | Des parents croyants
81 aube | Un enfant meilleur
82 tresor | Le trésor des orphelins
83 terres | Dhul-Qarnayn
84 terres | La puissance sur terre
85 terres | Il suivit une voie
86 couchant | Le couchant, la source boueuse
87 couchant | La justice
88 couchant | La plus belle récompense
89 terres | Il suivit une autre voie
90 levant | Le levant, sans abri du soleil
91 levant | Allah embrasse tout de Sa science
92 terres | De nouveau en route
93 defile | Entre les deux montagnes
94 defile | Ya'jûj et Ma'jûj
95 defile | L'appel à l'aide
96 forge | Les blocs de fer et le feu
97 barriere | La barrière infranchissable
98 barriereRompue | Quand viendra la promesse
99 vagues | Comme des vagues
100 feu | L'Enfer présenté
101 voile | Les yeux voilés
102 feu | La demeure des négateurs
103 poussiere | Les plus grands perdants
104 poussiere | L'effort égaré
105 balance | Des œuvres sans poids
106 feu | La rétribution
107 jardin | Les jardins du Firdaws
108 jardin | Pour l'éternité
109 encre | Si la mer était de l'encre
110 aube | L'espoir de la rencontre`.split('\n').map(l => { const [a, cap] = l.split(' | '); const [n, s] = a.split(' '); return { n: +n, s, cap }; });

function drawVerse(ctx, n, t) { g = ctx; g.globalAlpha = 1; S[MAP[n - 1].s](t); }
