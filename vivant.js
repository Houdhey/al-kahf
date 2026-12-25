// Ce dont parle la phrase prend vie dans l'image, au moment où le mot apparaît.
// Comme pour les scènes : aucun personnage représenté, seulement des objets, la nature et la lumière.
const TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
const L = (cx, cy, rx, ry, c) => { for (let y = -ry; y <= ry; y++) { const w = rx * Math.sqrt(1 - (y / (ry + .5)) ** 2); R(cx - w, cy + y, w * 2 + 1, 1, c); } };
const tri = (cx, y, w, h, c, bas) => { for (let i = 0; i < h; i++) { const q = (bas ? 1 - i / h : (i + 1) / h) * w; R(cx - q / 2, y + i, q, 1, c); } };
const ligne = (x0, y0, x1, y1, e, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) R(x0 + (x1 - x0) * i / n - e / 2, y0 + (y1 - y0) * i / n - e / 2, e, e, c); };
const eclat = (x, y, a, c = '#fff') => { R(x, y - a, 1, a * 2 + 1, c); R(x - a, y, a * 2 + 1, 1, c); };
const feu = (x, y, w, h, t) => { for (const [k, c] of [[1, '#d8371f'], [.72, '#ff8a2a'], [.42, '#ffe27a']]) for (let j = 0; j < h * k; j++) { const f = j / (h * k), q = w * k * (1 - f) ** .7 * (f < .2 ? .7 + f * 1.5 : 1); R(x - q / 2 + sin(t * 9 + j * .3) * f * 3, y - j, q, 1, c); } };
const coeur = (k, c, hi) => { for (const s of [-1, 1]) C(s * 7 * k | 0, -5 * k | 0, 8 * k | 0, c); tri(0, -3 * k | 0, 30 * k, 20 * k | 0, c, 1); if (hi) { R(-11 * k, -9 * k, 5, 3, hi); R(-12 * k, -7 * k, 3, 4, hi); } };
const pagesOuvertes = (c = '#fff3d2') => { R(-21, -11, 42, 25, '#7a2636'); R(-19, -14, 18, 25, c); R(1, -14, 18, 25, c); R(-1, -13, 2, 25, '#d4b98a'); for (let i = 0; i < 5; i++) { R(-16, -10 + i * 4, 12, 1, '#9c8a70'); R(4, -10 + i * 4, 12, 1, '#9c8a70'); } };
const bulle = (c, b, t) => { R(-19, -15, 38, 23, b); R(-17, -17, 34, 27, b); R(-17, -14, 34, 21, c); R(-15, -15, 30, 23, c); tri(-7, 9, 12, 8, b, 1); for (let i = 0; i < 3; i++) R(-11 + i * 9, -5 - Math.max(0, sin(t * 5 - i)) * 4, 5, 5, b); };
const grappe = t => { const s = sin(t * 2) * 1.5; R(-1, -21, 3, 8, '#6b4327'); L(8, -16, 8, 4, '#4fae62'); L(9, -17, 5, 2, '#8fdc8a'); [5, 4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 7 + s * r / 3, y = -9 + r * 6; C(x | 0, y, 4, '#7a3b9f'); C(x | 0, y, 3, '#a45ad0'); R(x - 2, y - 2, 2, 2, '#e9c4ff'); } }); };

/* Objets : dessinés autour de (0,0), dans un carré de 48. t = temps, p = secondes depuis l'apparition */
const E = {
  livre(t) { pagesOuvertes(); const k = cos(t * 1.6 % Math.PI); const w = 18 * k; for (let i = 0; i < Math.abs(w); i++) R(w > 0 ? i : -i, -14 - sin(i / 18 * 3) * 3 * (1 - Math.abs(k)), 1, 25, i % 5 ? '#fffaf0' : '#e6d5ae'); },
  parchemin(t, p) { const h = Math.min(1, p * 1.5) * 28; R(-13, -14, 26, h, '#f6e2b0'); for (let i = 0; i < 6; i++) if (4 + i * 4 < h) R(-9, -10 + i * 4, i % 3 === 2 ? 11 : 18, 1, '#8c6b45'); R(-16, -18, 32, 5, '#c99a5a'); R(-16, -15 + h, 32, 5, '#c99a5a'); for (const y of [-18, -15 + h]) { R(-18, y, 3, 5, '#7a4f2c'); R(15, y, 3, 5, '#7a4f2c'); } },
  coeur(t) { const b = 1 + Math.max(0, sin(t * 5)) * .14; coeur(b, '#e8415a', '#ffc2cc'); },
  coeurBrise(t) { const d = 2 + sin(t * 2); g.save(); g.beginPath(); g.rect(-30, -30, 30, 60); g.clip(); g.translate(-d, 0); coeur(1, '#8d4a68', '#c58aa5'); g.restore(); g.save(); g.beginPath(); g.rect(0, -30, 30, 60); g.clip(); g.translate(d, d); coeur(1, '#74395a'); g.restore(); for (let i = 0; i < 5; i++) R(-1 + (i % 2 ? 2 : -2), -9 + i * 5, 2, 5, '#1d1024'); R(-12, 12 + (t * 14) % 12, 3, 4, '#8fd0ff'); },
  coeurVoile(t) { coeur(1, '#a13a55', '#d98a9c'); for (let i = 0; i < 11; i++) R(-20 + i * 4, -18 + sin(t * 2 + i * .7) * 2, 4, 30, i % 2 ? '#2b2348cc' : '#3b315fcc'); },
  piece(t) { const w = Math.abs(cos(t * 2.4)); for (let y = -17; y <= 17; y++) { const q = Math.sqrt(1 - (y / 17.5) ** 2) * 17 * w + 2; R(-q, y, q * 2, 1, '#8593aa'); if (Math.abs(y) < 14) R(-q * .78, y, q * 1.56, 1, '#e8f0f8'); } R(-5 * w - 1, -6, 10 * w + 2, 12, '#a9b8cc'); eclat(8 * w, -9, 3 + sin(t * 6) * 2); },
  or(t) { for (const [x, n] of [[-13, 3], [13, 4], [0, 7]]) for (let i = 0; i < n; i++) { L(x, 14 - i * 4, 9, 3, '#a8741c'); L(x, 13 - i * 4, 9, 3, (i + (t * 4 | 0)) % 6 ? '#ffd24d' : '#fff8d0'); } eclat(-14, -2, 2 + sin(t * 5) * 2); eclat(6, -17, 2 + sin(t * 5 + 2) * 2); },
  aliment(t) { L(0, 13, 22, 6, '#7c92b8'); L(0, 11, 22, 6, '#eef4ff'); L(-7, 4, 13, 8, '#a8622a'); L(-7, 2, 13, 7, '#e8a552'); for (let i = 0; i < 3; i++) ligne(-14 + i * 6, 2, -11 + i * 6, -3, 2, '#ffdf9a'); C(11, 3, 7, '#c22f3a'); C(10, 1, 5, '#f0595a'); R(8, -2, 3, 3, '#ffd6cf'); R(11, -7, 2, 4, '#6b4327'); L(15, -6, 4, 2, '#6cc46a'); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) R(-13 + i * 7 + sin(t * 3 + j * .5 + i) * 2, -7 - j - (t * 5 % 3), 2, 1, `rgba(255,255,255,${.6 - j * .05})`); eclat(18, -14, 3 + sin(t * 5) * 2, '#fff8c8'); eclat(-19, -9, 3 + sin(t * 5 + 2) * 2, '#fff8c8'); },
  panier(t) { for (let a = 0; a <= 30; a++) R(cos(a / 30 * Math.PI) * 17, 2 - sin(a / 30 * Math.PI) * 20, 3, 3, '#7a4f2c'); L(-9, -3, 9, 6, '#e8a552'); L(-9, -5, 7, 3, '#ffd28a'); C(5, -4, 6, '#e8415a'); C(13, -2, 5, '#ffb03d'); R(3, -7, 2, 2, '#ffd6cf'); for (let i = 0; i < 17; i++) { const w = 20 - i * .4; for (let x = -w; x < w; x += 4) R(x, 1 + i, 4, 1, (Math.floor((x + 40) / 4) + (i / 3 | 0)) % 2 ? '#b8793d' : '#d9a05c'); } eclat(17, -12, 2 + sin(t * 5) * 2); },
  fruit(t) { const s = sin(t * 2) * 1.5; C(s | 0, 3, 14, '#b3262f'); C((s - 1) | 0, 1, 12, '#ea4b4b'); L(s - 6, -4, 3, 4, '#ffb5a8'); R(s - 1, -18, 3, 8, '#6b4327'); L(s + 9, -15, 8, 4, '#4fae62'); L(s + 9, -16, 5, 2, '#a5e88a'); },
  raisin: grappe,
  epi(t) { for (const x of [-11, 0, 11]) { const s = sin(t * 2 + x) * 3; ligne(x * .5, 20, x + s, -8, 2, '#b88a2c'); for (let i = 0; i < 6; i++) { L(x + s - 3, -4 - i * 3, 2, 2, '#e8b338'); L(x + s + 3, -5 - i * 3, 2, 2, '#ffdc72'); } } },
  pousse(t, p) { const k = Math.min(1, p / 1.6), h = 24 * k, s = sin(t * 2) * 2 * k; L(0, 18, 17, 4, '#5e3b26'); L(0, 17, 13, 2, '#8a5a38'); ligne(0, 16, s, 16 - h, 3, '#3f9a4c'); if (k > .3) for (const [y, d] of [[.45, -1], [.7, 1]]) { L(d * 8 * k + s * y, 16 - h * y, 8 * k | 0, 4 * k | 0, '#4fbf5c'); L(d * 8 * k + s * y, 15 - h * y, 5 * k | 0, 1, '#b4f09a'); } if (k > .85) { const f = Math.min(1, (p - 1.36) * 2); for (let i = 0; i < 6; i++) C(s + cos(i * TAU / 6 + t * .4) * 6 * f | 0, 14 - h + sin(i * TAU / 6 + t * .4) * 6 * f | 0, 4 * f | 0, '#ff9ab8'); C(s | 0, 14 - h | 0, 3, '#ffe27a'); } },
  fleur(t, p) { const f = Math.min(1, p) * (1 + sin(t * 2) * .05); ligne(0, 22, 0, 2, 3, '#3f9a4c'); L(-7, 15, 6, 3, '#4fbf5c'); L(7, 11, 6, 3, '#4fbf5c'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + sin(t) * .2; C(cos(a) * 11 * f | 0, -5 + sin(a) * 11 * f | 0, 5 * f | 0, i % 2 ? '#ff7fa8' : '#ffb3cc'); } C(0, -5, 5, '#ffd23f'); R(-2, -8, 2, 2, '#fff6c0'); },
  arbreMort(t) { ligne(0, 20, sin(t) * .8, -6, 5, '#5b4032'); for (const [y, x, h] of [[4, -14, 12], [0, 13, 13], [-6, -8, 13], [-6, 7, 12]]) ligne(0, y, x + sin(t * 1.4 + x) * 1.2, y - h, 2, '#6f5040'); for (let i = 0; i < 3; i++) { const q = (t * .4 + i / 3) % 1; R(-12 + i * 10 + sin(t * 3 + i) * 4, -14 + q * 34, 3, 2, '#c9803a'); } L(0, 20, 14, 3, '#a8794c'); },
  goutte(t) { const s = 1 + sin(t * 3) * .06; tri(0, -20, 18 * s, 18, '#4ab4ec'); C(0, 4, 12 * s | 0, '#4ab4ec'); C(-1, 3, 9, '#7fd4ff'); L(-5, 0, 2, 5, '#e8fbff'); for (let i = 1; i < 3; i++) { g.globalAlpha = 1 - (t % 1); R(-10 * i - (t % 1) * 4, 20, 6, 1, '#c9f0ff'); R(6 * i + (t % 1) * 4, 20, 6, 1, '#c9f0ff'); g.globalAlpha = 1; } },
  source(t) { L(0, 14, 22, 7, '#7c8aa0'); L(0, 12, 19, 5, '#46a8dc'); for (let i = 0; i < 26; i++) { const q = (t * .9 + i / 26) % 1, d = i % 2 ? 1 : -1; R(d * q * (8 + i % 7), 10 - sin(q * Math.PI) * (22 + i % 5 * 2), 2, 3, i % 3 ? '#8fdcff' : '#fff'); } },
  tarie(t) { L(0, 13, 22, 7, '#8a7560'); L(0, 11, 19, 5, '#4a3426'); for (let i = 0; i < 5; i++) ligne(-14 + i * 7, 9, -11 + i * 7, 15, 1, '#22150f'); const q = t * .6 % 1; g.globalAlpha = 1 - q; R(-1, -10 + q * 18, 3, 4, '#6cc4f0'); g.globalAlpha = 1; },
  coupe(t) { tri(0, -13, 30, 19, '#6a4a3a', 1); L(0, -13, 15, 3, '#ff8a2a'); L(sin(t * 3) * 3, -13, 8, 1, '#ffe27a'); R(-2, 4, 4, 11, '#6a4a3a'); L(0, 16, 10, 2, '#6a4a3a'); for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; g.globalAlpha = 1 - q; R(-10 + i * 4, -16 - q * 9, 3, 3, i % 2 ? '#ffb03d' : '#8a7a88'); } g.globalAlpha = 1; },
  poisson(t) { const s = sin(t * 7) * 3, y = sin(t * 2.5) * 3; for (let i = 0; i < 12; i++) R(-22 + i, y - 11 + i * .8 + s * (1 - i / 12), 2, 22 - i * 1.6, '#4f86a8'); L(3, y, 17, 10, '#5f9cc0'); L(3, y + 3, 14, 6, '#d6ecf2'); for (let i = 0; i < 4; i++) L(-6 + i * 5, y - 3, 2, 2, '#9fd4ea'); tri(1, y - 15, 12, 6, '#4f86a8'); R(12, y - 4, 4, 4, '#fff'); R(14, y - 3, 2, 2, '#10203a'); for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; C(21 + sin(t * 3 + i) | 0, y - q * 20 | 0, 1 + i % 2, '#dff6ff'); } },
  chien(t) { g.save(); g.translate(-17, 14); g.scale(1.05, 1.05); dog(0, 0, t * 2); g.restore(); },
  lampe(t) { const f = sin(t * 8) + sin(t * 13); C(0, 2, 17, '#ffcf5e55'); R(-3, -21, 6, 3, '#8a5a2c'); tri(0, -18, 22, 7, '#c98a3c'); R(-10, -11, 20, 23, '#3b2433'); R(-8, -10, 16, 21, '#ffb84a'); R(-1, -11, 2, 23, '#8a5a2c'); feu(0, 9, 9, 15 + f, t); R(-12, 12, 24, 5, '#c98a3c'); },
  bougieEteinte(t, p) { R(-6, -2, 12, 20, '#a9a0a8'); R(2, -2, 4, 20, '#857c88'); R(-13, 17, 26, 4, '#6b5560'); R(-1, -6, 2, 5, '#33202a'); if (p < 1.3) feu(0, -5, 9 * (1 - p / 1.3), 16 * (1 - p / 1.3), t); else for (let j = 0; j < 17; j++) R(sin(t * 2 + j * .4) * j * .25, -7 - j, 2, 1, `rgba(200,195,215,${.8 - j * .045})`); },
  sablier(t) { const q = (t % 6) / 6; R(-14, -21, 28, 4, '#c98a3c'); R(-14, 17, 28, 4, '#c98a3c'); tri(0, -17, 24, 17, '#cfe6f4', 1); tri(0, 0, 24, 17, '#cfe6f4'); const h = 13 * (1 - q); tri(0, -h | 0, h * 1.5, h | 0 || 1, '#f0b84a', 1); R(-1, 0, 2, 16, '#f0b84a'); const b = 2 + q * 11; for (let i = 0; i < b; i++) { const w = Math.min(22, (i + 1) * 22 / b); R(-w / 2, 17 - b + i, w, 1, '#f0b84a'); } R(-8, -14, 2, 5, '#fff'); },
  lune(t) { C(0, 0, 18, '#f5ecc8'); C(8, -4, 15, '#141a45'); for (const [x, y, k] of [[8, -6, 1], [14, 5, 2], [4, 6, 3]]) eclat(x, y, 1 + Math.max(0, sin(t * 3 + k)) * 3, '#fff6d8'); },
  soleil(t) { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + t * .5, d = 17 + sin(t * 4 + i) * 2; ligne(cos(a) * 14, sin(a) * 14, cos(a) * d * 1.2, sin(a) * d * 1.2, 3, i % 2 ? '#ffb03d' : '#ffd86a'); } C(0, 0, 13, '#ffc93d'); C(-1, -1, 10, '#ffe88a'); L(-5, -5, 3, 2, '#fff'); },
  etoile(t) { const k = 1 + sin(t * 3) * .08; for (let y = -20; y <= 20; y++) for (let x = -20; x <= 20; x++) { const a = Math.atan2(x, -y), d = Math.hypot(x, y) / k, m = Math.abs(((a / TAU * 5 % 1) + 1.5) % 1 - .5) * 2; const r = 8.5 + 11 * (1 - Math.min(m, 1)) ** 1.0; if (d < r) R(x, y, 1, 1, d < r - 4 ? (x + y < -4 ? '#fffbe0' : '#ffe27a') : '#f0a83a'); } },
  globe(t) { C(0, 0, 19, '#2f7fc0'); g.save(); g.beginPath(); g.arc(0, 0, 18, 0, TAU); g.clip(); for (let i = 0; i < 3; i++) { const x = ((i * 27 + t * 9) % 81) - 40; L(x, -5 + i * 4, 9, 7, '#4fae62'); L(x + 7, 6, 5, 6, '#4fae62'); L(x - 3, -7 + i * 4, 4, 2, '#9ade7c'); } for (let i = 0; i < 3; i++) R(((i * 24 + t * 14) % 70) - 35, -11 + i * 10, 14, 2, '#ffffffcc'); g.restore(); L(-8, -10, 4, 3, '#ffffff66'); },
  flamme(t) { feu(0, 20, 27, 38 + sin(t * 7) * 3, t); for (let i = 0; i < 7; i++) { const q = (t * .8 + i / 7) % 1; R(-14 + i * 5 + sin(t * 3 + i) * 3, 14 - q * 36, 2, 2, '#ffd86a'); } },
  fumee(t) { for (let i = 0; i < 9; i++) { const q = (t * .35 + i / 9) % 1; g.globalAlpha = .85 * (1 - q); C(sin(t + i * 2) * 8 * (.4 + q) | 0, 16 - q * 36 | 0, 4 + q * 9 | 0, i % 2 ? '#3a2b4a' : '#58466a'); } g.globalAlpha = 1; },
  nuage(t) { const x = sin(t) * 2; for (const [a, b, r] of [[-11, 0, 8], [0, -5, 11], [12, 0, 8]]) C(a + x | 0, b - 5, r, '#e8f2f8'); R(x - 18, -4, 38, 8, '#e8f2f8'); R(x - 16, 1, 34, 3, '#b3c6d6'); for (let i = 0; i < 9; i++) R(-15 + i * 4, 6 + (t * 30 + i * 7) % 14, 1, 4, '#8fdcff'); },
  orage(t) { const x = sin(t) * 2, f = t % 1.1 < .35; for (const [a, b, r] of [[-11, 0, 8], [0, -5, 11], [12, 0, 8]]) C(a + x | 0, b - 5, r, f ? '#8a84b0' : '#4b4768'); R(x - 18, -4, 38, 8, f ? '#8a84b0' : '#4b4768'); if (f) { ligne(4, 4, -3, 12, 3, '#fff7b8'); ligne(-3, 12, 4, 12, 3, '#ffe27a'); ligne(4, 12, -3, 22, 3, '#fff7b8'); } },
  bulle(t) { bulle('#ffffff', '#38488f', t); },
  mensonge(t) { const s = sin(t * 14) > .6 ? 1 : 0; g.save(); g.translate(s, 0); bulle('#4a2a4e', '#1b0f22', t); for (let i = 0; i < 3; i++) R(-11 + i * 9, -4, 5, 5, '#d8482a'); g.restore(); for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4) % 1; g.globalAlpha = 1 - q; C(-14 + i * 9, -16 - q * 7 | 0, 2, '#6a4a70'); } g.globalAlpha = 1; },
  question(t) { const y = sin(t * 3) * 2; for (let a = -3.3; a < 1.25; a += .08) R(cos(a) * 9 - 2, y - 9 + sin(a) * 9 - 2, 5, 5, '#ffd23f'); R(-2, y - 1, 5, 8, '#ffd23f'); R(-2, y + 11, 5, 5, '#fff2a8'); },
  oreille(t) { L(0, -4, 12, 15, '#d99a72'); L(1, -4, 9, 12, '#f0bf98'); L(2, -5, 5, 7, '#b87450'); L(-1, 11, 6, 7, '#e6ad84'); for (let i = 0; i < 3; i++) { g.globalAlpha = Math.max(0, sin(t * 3 - i)); R(16 + i * 3, -10 - i * 2, 2, 12 + i * 4, '#bfe8ff'); } g.globalAlpha = 1; },
  sourd(t) { E.oreille(0); g.save(); for (let i = 0; i < 9; i++) R(-16 + i * 4, -20 + sin(t * 2 + i) * 2, 4, 36, i % 2 ? '#1d1a45aa' : '#2b2868aa'); g.restore(); ligne(-17, 17, 17, -17, 4, '#ff6a5a'); },
  oeil(t) { const o = t % 3 < .14 ? 1 : 10; L(0, 0, 21, o + 2, '#2a1c3a'); L(0, 0, 19, o, '#fff'); if (o > 1) { const x = sin(t * 1.3) * 6; C(x | 0, 0, 8, '#3f8fd0'); C(x | 0, 0, 4, '#10142c'); R(x - 4, -5, 3, 3, '#fff'); } },
  oeilVoile(t) { E.oeil(1); for (let i = 0; i < 12; i++) R(-24 + i * 4, -17 + sin(t * 2 + i * .8) * 2, 4, 33, i % 2 ? '#201a3acc' : '#352c58cc'); },
  coffre(t, p) { const o = Math.min(1, Math.max(0, p - .5) * 2) * 9; if (o) { for (let i = 0; i < 5; i++) { g.globalAlpha = .3 + sin(t * 4 + i) * .1; ligne(-8 + i * 4, -4, -20 + i * 10, -23, 3, '#fff2a8'); } g.globalAlpha = 1; } R(-19, -9 - o, 38, 10, '#6d3d1f'); R(-17, -11 - o, 34, 9, '#a5642f'); R(-3, -11 - o, 6, 10, '#ffcf4d'); if (o) for (let i = 0; i < 9; i++) C(-14 + i * 3.5 | 0, -1 - i % 2 * 2, 3, (i + (t * 5 | 0)) % 5 ? '#ffd24d' : '#fff'); R(-19, 0, 38, 18, '#8a5229'); R(-19, 0, 38, 3, '#c98a3c'); R(-19, 15, 38, 3, '#6d3d1f'); R(-4, 1, 8, 8, '#ffcf4d'); R(-1, 4, 2, 3, '#4a2a16'); },
  joyau(t) { tri(0, -15, 38, 10, '#9af0e0'); R(-19, -5, 38, 2, '#e8fffa'); tri(0, -3, 38, 21, '#3cc4b4', 1); tri(0, -3, 17, 21, '#7cf0dc', 1); tri(-4, -15, 12, 10, '#d8fff6'); const x = (t * 26 % 60) - 30; for (let i = 0; i < 12; i++) if (Math.abs(x + i * .5) < 12) R(x + i * .5, -8 + i, 3, 1, '#fff'); eclat(15, -14, 2 + sin(t * 5) * 3); },
  bracelet(t) { for (let a = 0; a < 60; a++) { const q = a * TAU / 60; R(cos(q) * 16 - 3, sin(q) * 12 - 3, 6, 7, sin(q) > 0 ? '#ffd24d' : '#b07c1e'); } for (let i = 0; i < 5; i++) { const q = .3 + i * .63; C(cos(q) * 16 | 0, sin(q) * 12 | 0, 2, i % 2 ? '#4fd08a' : '#ff6f7d'); } const q = t * 2 % TAU; eclat(cos(q) * 16, sin(q) * 12, 4); },
  habit(t) { const s = i => sin(t * 2 + i * .2) * i * .06; for (let i = 0; i < 36; i++) { const w = i < 5 ? 6 + i : i < 14 ? 20 - (i - 5) * .4 : 10 + (i - 14) * .5; R(-w + s(i), -18 + i, w * 2, 1, i % 12 === 11 ? '#ffd24d' : '#2fa060'); R(-w * .5 + s(i), -18 + i, 3, 1, '#7ce0a0'); } R(-2, -18, 4, 35, '#ffd24d'); L(0, -18, 5, 2, '#174f34'); },
  divan() { R(-22, -7, 8, 20, '#a83a5a'); R(14, -7, 8, 20, '#a83a5a'); R(-16, -14, 32, 16, '#c9507a'); for (let i = 0; i < 3; i++) R(-13 + i * 10, -11, 7, 9, '#e888a8'); R(-16, 1, 32, 11, '#e06a90'); R(-22, 11, 44, 3, '#ffd24d'); R(-20, 14, 4, 6, '#c98a3c'); R(16, 14, 4, 6, '#c98a3c'); L(-12, -1, 5, 4, '#ffe27a'); L(12, -1, 5, 4, '#6cd4b8'); },
  couronne(t) { for (const x of [-15, 0, 15]) { tri(x, -14, 14, 20, '#ffc93d'); C(x, -14, 3, x ? '#e8415a' : '#4fb8f0'); } R(-20, 4, 40, 11, '#ffc93d'); R(-20, 12, 40, 3, '#b07c1e'); for (let i = 0; i < 4; i++) R(-14 + i * 9, 6, 4, 4, i % 2 ? '#e8415a' : '#4fd08a'); eclat(-10 + (t * 20 % 40), 2, 3); },
  balance(t) { const d = sin(t * 1.4) * 5; R(-2, -18, 4, 34, '#c98a2c'); R(-12, 16, 24, 4, '#a8741c'); C(0, -18, 3, '#ffdc72'); ligne(-17, -13 + d, 17, -13 - d, 3, '#ffd24d'); for (const s of [-1, 1]) { const y = -13 - s * d; ligne(s * 17, y, s * 17 - 7, y + 14, 1, '#ffe9a8'); ligne(s * 17, y, s * 17 + 7, y + 14, 1, '#ffe9a8'); for (let i = 0; i < 5; i++) R(s * 17 - 8 + i, y + 14 + i, 16 - i * 2, 1, '#ffd24d'); } },
  boussole(t, p) { C(0, 0, 20, '#a8741c'); C(0, 0, 17, '#fff3d2'); for (let i = 0; i < 8; i++) R(cos(i * TAU / 8) * 14 - 1, sin(i * TAU / 8) * 14 - 1, 2, 2, '#7a4f2c'); const a = -Math.PI / 2 + sin(t * 6) * .12 + 7 * Math.exp(-p * 2); for (let i = 0; i < 13; i++) { R(cos(a) * i - 2, sin(a) * i - 2, 4 - i / 4, 4 - i / 4, '#e8415a'); R(-cos(a) * i - 2, -sin(a) * i - 2, 4 - i / 4, 4 - i / 4, '#38488f'); } C(0, 0, 2, '#ffd24d'); },
  panneau(t) { R(-2, -18, 5, 40, '#7a4f2c'); R(-18, -16, 32, 11, '#d9a05c'); tri(0, 0, 0, 0, '#000'); for (let i = 0; i < 6; i++) R(14 + i, -16 + i, 1, 11 - i * 2, '#d9a05c'); R(-14, -11, 24 + sin(t * 4) * 2, 2, '#7a4f2c'); R(-14, 0, 30, 9, '#b8793d'); for (let i = 0; i < 5; i++) R(-15 - i, i, 1, 9 - i * 2, '#b8793d'); R(-11, 4, 22, 1, '#6b4327'); L(0, 21, 12, 2, '#5aa653'); },
  cheminClair(t) { for (let i = 0; i < 38; i++) { const w = 5 + i * .75; R(-w / 2, -18 + i, w, 1, (i - (t * 12 | 0) + 999) % 8 < 3 ? '#fff6c8' : '#e8b85a'); } eclat(0, -18, 4 + sin(t * 4) * 3, '#fff'); },
  maison(t) { R(-17, -4, 34, 24, '#e0b07c'); R(9, -4, 8, 24, '#b07c58'); tri(0, -20, 42, 16, '#b04a3a'); R(-5, 6, 9, 14, '#4a2a30'); R(-14, 2, 6, 7, sin(t * 7) > -.8 ? '#ffe27a' : '#ffb84a'); R(8, 2, 6, 7, '#ffd24d'); R(10, -20, 5, 10, '#8a5a48'); for (let i = 0; i < 4; i++) { const q = (t * .5 + i / 4) % 1; g.globalAlpha = .7 * (1 - q); C(12 + sin(t + i) * 3 | 0, -20 - q * 5 | 0, 1 + q * 2 | 0, '#fff'); } g.globalAlpha = 1; },
  edifice(t, p) { const n = Math.min(7, p * 5); for (let r = 0; r < n; r++) for (let i = 0; i < 6; i++) R(-19 + i * 6.5, 15 - r * 4, 6, 3, (r + i) % 3 ? '#f0d5a5' : '#d4ac7c'); if (n >= 7) { for (let i = 0; i < 12; i++) { const q = Math.sqrt(144 - i * i); R(-q, -12 - i * .9, q * 2, 1, i < 3 ? '#c49a52' : '#e8c47a'); } R(-1, -24, 2, 3, '#ffe27a'); R(-5, 5, 10, 14, '#4a2a30'); C(0, 5, 5, '#4a2a30'); } },
  porte(t, p) { const o = Math.min(1, p) * 13; R(-17, -20, 34, 40, '#8a7a90'); R(-13, -16, 26, 36, '#fff2b8'); for (let i = 0; i < 4; i++) { g.globalAlpha = .4 + sin(t * 3 + i) * .2; R(-10 + i * 6, -16, 3, 36, '#fff'); } g.globalAlpha = 1; R(-13, -16, 13 - o * .8, 36, '#7a4f2c'); R(o * .8, -16, 13 - o * .8, 36, '#93653a'); },
  mur(t) { for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) R(-20 + i * 10 + r % 2 * 4 + (r > 3 ? sin(t * 9) * (r - 3) * .5 : 0), 14 - r * 6, 9, 5, (r + i) % 3 ? '#c99b70' : '#a5764f'); },
  pierres(t) { [[-13, 13, 8], [12, 12, 9], [0, 14, 7], [-3, 2, 8]].forEach(([x, y, r]) => { L(x, y, r, r - 2, '#5d5568'); L(x - 1, y - 1, r - 2, r - 4, '#8d849a'); R(x - 4, y - 4, 4, 2, '#b8b0c4'); }); const q = t * .9 % 1; L(-18 + q * 30, -12 - sin(q * Math.PI) * 8, 4, 3, '#8d849a'); },
  idole(t) { R(-12, -14, 24, 28, '#7d7688'); R(6, -14, 6, 28, '#5d5568'); R(-9, -20, 18, 7, '#8d849a'); R(-17, 13, 34, 7, '#5d5568'); let x = 2; for (let y = -19; y < 14; y += 3) { x += (rnd(y + 50) - .5) * 9; x = Math.max(-8, Math.min(8, x)); R(x, y, 2, 4, '#1b1420'); } for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; R(-11 + i * 7, 2 + q * 17, 2, 2, '#a59db0'); } },
  bouclier(t) { for (let i = 0; i < 38; i++) { const w = i < 18 ? 17 : 17 * Math.sqrt(1 - ((i - 18) / 20) ** 2); R(-w, -19 + i, w * 2, 1, '#d4a43a'); if (i > 2 && i < 34) R(-w + 3, -19 + i, w * 2 - 6, 1, '#3868c0'); if (i > 2 && i < 34) R(0, -19 + i, w - 3, 1, '#2a4f98'); } eclat(0, -3, 8, '#ffe27a'); C(0, -3, 3, '#fff6c8'); const x = t * 24 % 60 - 30; if (Math.abs(x) < 12) R(x, -14, 3, 20, '#ffffff66'); },
  hache(t) { g.save(); g.rotate(-.5 + Math.max(0, sin(t * 4)) * .7); R(-2, -16, 5, 38, '#8a5229'); R(-1, -16, 1, 38, '#c98a52'); for (let i = 0; i < 15; i++) R(3, -17 + i, 6 + sin(i / 14 * Math.PI) * 9, 1, i % 14 ? '#c8d4e0' : '#7f8ea0'); R(14, -14, 2, 9, '#fff'); g.restore(); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; R(12 + q * 9, 4 + i * 3 - q * 8, 3, 2, '#d9a05c'); } },
  fer(t, p) { const f = (x, y, c, h) => { R(x, y, 20, 9, c); R(x + 2, y - 2, 16, 3, h); }; f(-21, 10, '#5a6478', '#a5b2c8'); f(1, 10, '#5a6478', '#a5b2c8'); f(-10, 10 - 11 - Math.max(0, 1 - p) * 14, '#6a7488', '#b8c6dc'); f(-10, -12 - Math.max(0, 2 - p) * 14, '#5a6478', '#a5b2c8'); eclat(8, -13, 2 + sin(t * 5) * 2); },
  cuivre(t) { R(-20, -17, 26, 15, '#4a3a48'); R(-17, -20, 20, 4, '#ff9a3d'); R(5, -19, 7, 4, '#ff9a3d'); for (let i = 0; i < 30; i++) R(9 + sin(t * 8 + i * .4), -17 + i, 5, 1, i % 6 === (t * 20 | 0) % 6 ? '#fff2a8' : '#ff8a2a'); L(6, 15, 17, 5, '#d8482a'); L(6, 14, 13, 3, '#ffb03d'); for (let i = 0; i < 6; i++) { const q = (t * 1.5 + i / 6) % 1; R(10 + cos(i * 2) * q * 13, 12 - sin(q * Math.PI) * 13, 2, 2, '#ffe27a'); } },
  soufflet(t) { const k = 7 + sin(t * 4) * 5; tri(-7, 0, 1, 1, '#000'); for (let i = 0; i < 24; i++) R(-20 + i, -k * (1 - i / 30) - 1, 1, k * 2 * (1 - i / 30) + 2, i % 5 < 2 ? '#6b4327' : '#a5642f'); R(4, -3, 10, 6, '#7f8ea0'); if (cos(t * 4) < 0) for (let i = 0; i < 4; i++) R(15 + (t * 30 + i * 3) % 9, -5 + i * 3, 5, 1, '#fff'); },
  trompe(t) { for (let i = 0; i < 34; i++) { const h = 3 + (i / 33) ** 2.4 * 22, y = 9 - sin(i / 33 * 1.7) * 13; R(-21 + i, y - h / 2, 1, h, i % 9 === 4 ? '#b07c1e' : '#ffcf4d'); R(-21 + i, y - h / 2, 1, Math.max(1, h * .25), '#fff2a8'); } for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; g.globalAlpha = 1 - q; for (let a = -.8; a < .8; a += .12) R(12 + cos(a) * (3 + q * 9), -4 + sin(a) * (10 + q * 12), 2, 2, '#fff'); } g.globalAlpha = 1; },
  bateau(t) { g.save(); g.translate(0, sin(t * 2) * 2); g.rotate(sin(t * 1.5) * .06); R(-1, -21, 3, 28, '#5e3622'); for (let i = 0; i < 20; i++) { R(3, -19 + i, i * .8 + sin(t * 2) * 1.5, 1, i % 7 === 5 ? '#e8415a' : '#fff3d2'); R(-3 - i * .5, -15 + i, i * .5, 1, '#e8d5a8'); } for (let i = 0; i < 10; i++) R(-20 + i, 6 + i, 40 - i * 2, 1, i % 4 ? '#93592f' : '#5e3622'); g.restore(); for (let i = 0; i < 12; i++) R(-23 + i * 4, 17 + sin(t * 3 + i) * 1.5, 4, 5, i % 3 ? '#3f8fd0' : '#a6dcf4'); },
  bateauTroue(t) { E.bateau(t); C(-5, 11, 4, '#120c18'); for (let i = 0; i < 6; i++) { const q = (t * 1.4 + i / 6) % 1; R(-5 + (i % 2 ? 1 : -1) * q * 9, 9 - sin(q * Math.PI) * 11, 2, 3, '#bfeaff'); } },
  plume(t) { g.save(); g.translate(sin(t * 3) * 5, cos(t * 6)); for (let i = 0; i < 34; i++) { const w = sin(Math.max(0, i - 2) / 32 * Math.PI) * 7; if (i < 26) R(14 - i * .7 - w * .6, -20 + i, w * 1.6, 1, i % 5 ? '#fff6e0' : '#cfe0f4'); R(14 - i * .7, -20 + i, 2, 1, i > 25 ? '#5b3a28' : '#c9b48a'); } g.restore(); for (let i = 0; i < 26; i++) if (i < (t * 12) % 34) R(-16 + i, 19 + sin(i * .7), 2, 1, '#8fa8ff'); },
  duvet(t) { g.save(); g.translate(sin(t * 1.5) * 9, cos(t * 3) * 3); g.rotate(sin(t * 1.5) * .5); for (let i = 0; i < 36; i++) { const w = sin(i / 36 * Math.PI) * 7; R(-w, -18 + i, w * 2, 1, i % 6 ? '#fdfdff' : '#c8d8f0'); } R(0, -18, 1, 40, '#a9b8cc'); g.restore(); },
  encrier(t) { R(-14, -3, 28, 21, '#38488f'); R(-14, -3, 5, 21, '#6a80cc'); R(-8, -10, 16, 8, '#2a3672'); L(0, -10, 9, 2, '#0d1433'); for (let i = 0; i < 28; i++) { const w = sin(i / 28 * Math.PI) * 5; R(4 + i * .3 - w / 2 + sin(t * 2) * 1.5, -9 - i * .5, w + 2, 1, '#fff6e0'); } for (let i = 0; i < 3; i++) R(-10 + i * 9, 18 + (t * 6 + i * 2) % 4, 3, 2, '#1d2a66'); },
  baton(t) { g.save(); g.rotate(sin(t * 3) * .14); R(-2, -17, 4, 39, '#93592f'); R(-1, -17, 1, 39, '#d9a05c'); for (let a = 0; a < 20; a++) R(5 + cos(a / 20 * -Math.PI) * 6 - 1, -17 + sin(a / 20 * -Math.PI) * 6 - 1, 4, 4, '#93592f'); g.restore(); L(0, 21, 9, 1, '#c9a068'); },
  mains(t) { const y = sin(t * 2) * 1.5; for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) L(s * (5 + i * 4), y - 7 + Math.abs(i - 1.5) * 2, 1, 9, '#e0a880'); L(s * 11, y + 5, 8, 8, '#e0a880'); L(s * 11, y + 4, 5, 5, '#f4c8a4'); R(s * 11 - 6, y + 12, 12, 9, '#4668cc'); } for (let i = 0; i < 7; i++) { const q = (t * .6 + i / 7) % 1; g.globalAlpha = 1 - q; R(-12 + i * 4, y - 3 - q * 19, 2, 2, '#fff2a8'); } g.globalAlpha = 1; },
  mainsVides(t) { const d = sin(t * 5) * 3; for (const s of [-1, 1]) { g.save(); g.translate(s * (10 - d), 0); g.rotate(s * .5 + sin(t * 5) * .2); for (let i = 0; i < 4; i++) L(-6 + i * 4, -8 + Math.abs(i - 1.5) * 2, 1, 8, '#b88a70'); L(0, 4, 8, 7, '#b88a70'); g.restore(); } },
  cle(t) { g.save(); g.rotate(sin(t * 2) * .3); for (let a = 0; a < 40; a++) R(cos(a * TAU / 40) * 7 - 2, -11 + sin(a * TAU / 40) * 7 - 2, 4, 4, '#ffd24d'); R(-2, -3, 4, 24, '#ffd24d'); R(2, 12, 6, 3, '#ffd24d'); R(2, 18, 8, 3, '#ffd24d'); g.restore(); eclat(8, -16, 2 + sin(t * 5) * 2); },
  chaine(t) { for (let i = 0; i < 5; i++) { const y = sin(t * 3 + i * .8) * 2; for (let a = 0; a < 24; a++) R(-18 + i * 9 + cos(a * TAU / 24) * 6 - 1, y + sin(a * TAU / 24) * (i % 2 ? 3 : 7) - 1, 3, 3, i % 2 ? '#6a7488' : '#a5b2c8'); } },
  infini(t) { for (let i = 0; i < 90; i++) { const a = i * TAU / 90, k = 1 / (1 + sin(a) ** 2); R(cos(a) * 20 * k - 2, sin(a) * cos(a) * 24 * k - 2, 5, 5, ((i / 90 - t * .4) % 1 + 1) % 1 > .75 ? '#fff' : '#ffd24d'); } },
  montagne(t) { g.save(); g.translate(0, 0); tri(-7, -13, 32, 32, '#7d7a9c'); tri(9, -5, 26, 24, '#5f5c80'); tri(-7, -13, 9, 9, '#fff'); g.restore(); R(-14 + sin(t) * 4, 2, 16, 3, '#ffffffaa'); R(2 - sin(t) * 4, 9, 14, 2, '#ffffff88'); },
  montagneMarche(t) { g.save(); g.translate(sin(t * 2) * 6, -Math.abs(sin(t * 8)) * 3); E.montagne(t); g.restore(); for (let i = 0; i < 8; i++) { const q = (t + i / 8) % 1; g.globalAlpha = 1 - q; C(-18 + i * 5, 19 - q * 5 | 0, 1 + q * 3 | 0, '#d8b48a'); } g.globalAlpha = 1; },
  papillon(t) { const w = Math.abs(sin(t * 9)), x = sin(t * 1.5) * 5, y = cos(t * 2.2) * 5; for (const s of [-1, 1]) { L(x + s * 9 * w, y - 5, 9 * w | 0, 8, '#ff9a3d'); L(x + s * 7 * w, y + 6, 6 * w | 0, 6, '#ffd24d'); L(x + s * 10 * w, y - 6, 4 * w | 0, 3, '#fff2c8'); } R(x - 1, y - 9, 3, 19, '#33202a'); ligne(x, y - 9, x - 5, y - 15, 1, '#33202a'); ligne(x, y - 9, x + 5, y - 15, 1, '#33202a'); },
  oiseau(t) { const w = sin(t * 8) * 9; L(0, 2, 12, 7, '#fdfdff'); C(11, -3, 5, '#fdfdff'); tri(-13, -1, 9, 9, '#d8e4f4'); R(16, -3, 5, 3, '#ffb03d'); R(12, -5, 2, 2, '#20151c'); for (let i = 0; i < 13; i++) R(-7 + i * .7, 1 - w * i / 9, 9 - i * .4, 2, i % 4 ? '#e8f0fa' : '#b8c8dc'); },
  vrai(t) { C(0, 0, 20, '#2fa060'); C(0, 0, 17, '#4fd08a'); ligne(-9, 0, -3, 7, 5, '#fff'); ligne(-3, 7, 10, -8, 5, '#fff'); eclat(15, -15, 3 + sin(t * 5) * 2); },
  faux(t) { const s = sin(t * 12) > .7 ? 1 : 0; C(s, 0, 20, '#8d1f2c'); C(s, 0, 17, '#d8415a'); ligne(-7 + s, -7, 8 + s, 8, 5, '#fff'); ligne(8 + s, -7, -7 + s, 8, 5, '#fff'); },
  argile(t, p) { const k = Math.min(1, p / 1.5); L(0, 18, 18, 4, '#6d4a32'); for (let i = 0; i < 30 * k; i++) { const w = 7 + sin(i / 30 * Math.PI) * 10 + (i > 25 ? 3 : 0); R(-w, 17 - i, w * 2, 1, i % 7 ? '#b8713f' : '#8f5230'); R(-w * .5 + sin(t * 4) * 4, 17 - i, 3, 1, '#e8a878'); } },
  poids(t) { const y = -Math.abs(sin(t * 1.5)) * 8; g.globalAlpha = .75; R(-5, y - 14, 10, 5, '#a59db0'); for (let i = 0; i < 22; i++) R(-9 - i * .35, y - 8 + i, 18 + i * .7, 1, '#8d849a'); g.globalAlpha = 1; for (let i = 0; i < 6; i++) { const q = (t * .7 + i / 6) % 1; g.globalAlpha = 1 - q; R(-14 + i * 5, y + 8 - q * 22, 2, 2, '#fff'); } g.globalAlpha = 1; },
  registre(t) { g.save(); g.translate(0, 2); pagesOuvertes('#ffe9c0'); g.restore(); for (let i = 0; i < 10; i++) { const k = (t * 5) % 12; if (i < k) R(i < 5 ? -16 : 4, -8 + i % 5 * 4, 12, 2, i % 3 ? '#8d1f2c' : '#38488f'); } },
  barriere(t, p) { for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) if (r * 4 + i < p * 16) R(-21 + i * 11 + r % 2 * -2, 15 - r * 6, 10, 5, (r + i) % 3 ? '#8a94a8' : '#c07a4a'); const x = t * 20 % 70 - 35; if (Math.abs(x) < 18) R(x, -20, 2, 38, '#ffffff55'); },
  empreintes(t) { for (let i = 0; i < 6; i++) if (i < (t * 2.5) % 8) { const x = -18 + i * 7, y = 14 - i * 6 + (i % 2) * 7; L(x, y, 3, 2, '#fff0c8'); R(x + 4, y - 2, 2, 2, '#fff0c8'); } },
  rocher(t) { L(0, 10, 21, 12, '#483d50'); L(-3, 4, 16, 13, '#6d5a66'); L(-6, -1, 8, 6, '#93808c'); L(9, 14, 8, 6, '#5a4a56'); for (let i = 0; i < 8; i++) { const q = (t * .8 + i / 8) % 1; R(-22 + i * 6, 20 - sin(q * Math.PI) * 9, 2, 2, '#dff6ff'); } },
};
// Couleur de la lueur ; doré par défaut. Les choses sombres n'éclairent pas.
const LUEUR = { flamme: '#ff7a2a', cuivre: '#ff7a2a', coupe: '#ff5a2a', coeur: '#ff8aa0', goutte: '#8fdcff', source: '#8fdcff', poisson: '#8fdcff', joyau: '#8ff0dc', fleur: '#ffb3cc', pousse: '#b4f09a', habit: '#8ff0b0', raisin: '#d9a5ff', piece: '#e8f4ff', duvet: '#e8f4ff', oiseau: '#e8f4ff', lune: '#cfd8ff', globe: '#8fc8ff', encrier: '#8fa8ff', plume: '#c8d4ff', vrai: '#a5f0c0', bouclier: '#a5c4ff', bulle: '#dfe8ff', nuage: '#cfe8f8', bateau: '#cfe8f8' };
const SOMBRE = new Set('coeurBrise coeurVoile fumee mensonge sourd oeilVoile bougieEteinte arbreMort tarie idole pierres faux poids orage chaine mainsVides registre bateauTroue hache montagneMarche mur'.split(' '));

/* Ambiances : tout l'écran */
const A = {
  lumiere(t) { for (let i = 0; i < 6; i++) { const x = 28 + i * 40 + sin(t * .5 + i) * 10; g.globalAlpha *= 1; for (let y = 0; y < 170; y += 3) { R(x + y * .16, y, 14 + y * .06, 3, `rgba(255,236,160,${(.2 + sin(t * 2 + i * 1.7) * .08) * (1 - y / 190)})`); } } for (let i = 0; i < 34; i++) { const q = (t * .13 + rnd(i)) % 1; R(rnd(i + 5) * W + sin(t + i) * 5, q * H, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#fff6c0'); } },
  papillons(t) { for (let i = 0; i < 7; i++) { const x = (rnd(i) * W + t * (9 + i * 2)) % (W + 20) - 10, y = 112 + rnd(i + 3) * 60 + sin(t * 2 + i) * 10, w = 2 + Math.abs(sin(t * 11 + i)) * 5, c = ['#ff9a3d', '#ffd24d', '#8fdcff', '#ff9ab8'][i % 4]; R(x - w, y - 4, w, 5, c); R(x + 1, y - 4, w, 5, c); R(x - w * .7, y + 1, w * .7, 3, '#fff2c8'); R(x + 1, y + 1, w * .7, 3, '#fff2c8'); R(x, y - 4, 1, 8, '#33202a'); } },
  petales(t) { for (let i = 0; i < 34; i++) { const q = (t * (.1 + rnd(i) * .08) + rnd(i + 8)) % 1; R(rnd(i + 2) * W + sin(t * 1.5 + i) * 12, q * H, 3, 2, ['#ffb3cc', '#ff7fa8', '#fff', '#ffe27a'][i % 4]); } },
  feuilles(t) { for (let i = 0; i < 46; i++) { const x = (rnd(i) * W + t * (55 + rnd(i + 1) * 60)) % (W + 20) - 10; R(x, 90 + rnd(i + 2) * 95 + sin(t * 4 + i) * 7, 4, 2, ['#c9803a', '#e0b765', '#a8622a'][i % 3]); } for (let i = 0; i < 9; i++) { const x = (rnd(i + 30) * W + t * 130) % (W + 60) - 60; R(x, 100 + rnd(i + 31) * 80, 40, 1, '#ffffff55'); } },
  pluie(t) { drops(t, 80, '#c9ecff', -14, 150, 1, 6); for (let i = 0; i < 16; i++) { const q = (t * 2 + rnd(i)) % 1; R(rnd(i + 1 + Math.floor(t * 2 + rnd(i))) * W, 176 + rnd(i) * 12, 2 + q * 5, 1, '#e8fbff'); } },
  filantes(t) { for (let i = 0; i < 5; i++) { const q = (t * .45 + i * .23) % 1; const x = 20 + i * 55 + q * 60, y = 12 + i * 11 + q * 90; for (let j = 0; j < 18; j++) R(x - j * 1.6, y - j * 2.2, 2, 2, `rgba(255,246,200,${(1 - j / 18) * (1 - q)})`); } for (let i = 0; i < 26; i++) if (sin(t * 3 + i * 2) > .5) eclat(rnd(i) * W, rnd(i + 9) * H, 2, '#fff6d8'); },
  lanternes(t) { for (let i = 0; i < 7; i++) { const x = 20 + i * 36, y = 168 + (i % 2) * 8 + sin(t * 2 + i) * 2; R(x - 7, y - 9, 15, 17, `rgba(255,200,90,${.22 + sin(t * 6 + i) * .06})`); R(x - 3, y - 6, 7, 10, '#6b4327'); R(x - 2, y - 5, 5, 8, sin(t * 9 + i * 2) > -.5 ? '#ffe27a' : '#ffb84a'); R(x - 1, y - 9, 3, 3, '#c98a3c'); } },
  deuxGroupes(t) { for (const s of [0, 1]) for (let i = 0; i < 4; i++) { const x = 26 + s * 142 + i * 21, y = 166 + (i % 2) * 9 + sin(t * 2 + i) * 2; R(x - 6, y - 8, 13, 15, s ? '#7fc8ff44' : '#ffc85a44'); R(x - 3, y - 6, 7, 10, '#4a3440'); R(x - 2, y - 5, 5, 8, s ? '#a5dcff' : '#ffe27a'); } },
  sommeil(t) { for (let i = 0; i < 5; i++) { const q = (t * .22 + i / 5) % 1, x = 60 + i * 34 + sin(t + i) * 8, y = 170 - q * 90, s = 4 + q * 6; g.globalAlpha = sin(q * Math.PI); R(x, y, s, 2, '#dfe4ff'); ligne(x + s - 1, y + 1, x + 1, y + s, 2, '#dfe4ff'); R(x, y + s, s, 2, '#dfe4ff'); } g.globalAlpha = 1; },
  flammes(t) { flames(t, 194, 13, 46); drops(t, 26, '#ffb03d', 6, -34, 2, 2); },
  ombre(t) { for (let i = 0; i < 18; i++) { const q = (t * .12 + i / 18) % 1; g.globalAlpha = .34 * sin(q * Math.PI); C(rnd(i) * W + sin(t + i) * 12 | 0, H - q * 130 | 0, 14 + rnd(i + 4) * 14 | 0, '#170c22'); } g.globalAlpha = 1; },
  vents(t) { for (let i = 0; i < 20; i++) { const x = (rnd(i) * W + t * (110 + rnd(i + 1) * 80)) % (W + 80) - 80; R(x, 80 + rnd(i + 2) * 105 + sin(t * 2 + i) * 4, 26 + rnd(i + 3) * 40, 1, '#ffffff66'); } drops(t, 60, '#e8c890', 90, 6, 3, 1); },
  eclairs(t) { if (t % 1.3 < .18) R(0, 0, W, H, '#ffffff55'); if (t % 1.3 < .4) { let x = 60 + rnd(Math.floor(t / 1.3)) * 140; for (let y = 0; y < 150; y += 6) { x += (rnd(y + Math.floor(t / 1.3)) - .5) * 18; R(x, y, 4, 7, '#fff7b8'); } } },
  oiseaux(t) { for (let i = 0; i < 6; i++) { const x = (t * 22 + i * 34) % (W + 60) - 30, y = 104 + Math.abs(i - 2.5) * 6 + sin(t * 1.5 + i) * 3, w = sin(t * 9 + i) * 3; for (const s of [-1, 1]) ligne(x, y, x + s * 6, y - w, 2, '#fdfdff'); } },
  pas(t) { const n = (t * 2.4) % 17; for (let i = 0; i < n; i++) { g.globalAlpha = Math.max(.15, 1 - (n - i) / 14); const x = 12 + i * 14, y = 174 + (i % 2) * 7; L(x, y, 3, 2, '#fff0c8'); R(x + 4, y - 1, 2, 2, '#fff0c8'); } g.globalAlpha = 1; },
  herbes(t, p) { const k = Math.min(1, p / 2); for (let i = 0; i < 74; i++) { const h = (8 + rnd(i) * 24) * k, x = i * 3.5; ligne(x, H, x + sin(t * 2 + i * .4) * 4 * k, H - h, 2, i % 3 ? '#3f9a4c' : '#7cc85a'); if (i % 5 === 0 && k > .8) C(x + sin(t * 2 + i * .4) * 4 | 0, H - h | 0, 2, ['#ff7fa8', '#ffe27a', '#fff'][i % 3]); } },
  poussieres(t) { drops(t, 130, '#ecd3a6', 40, -14, 2, 2); },
  vaguesHautes(t) { for (let k = 0; k < 3; k++) for (let x = 0; x < W; x += 2) { const y = 150 + k * 13 + sin(x * .05 + t * (2 + k * .4) + k * 2) * 8; R(x, y, 2, H - y, ['#3f8fd0aa', '#2f74b4aa', '#235a94aa'][k]); R(x, y, 2, 2, '#e8fbff'); } },
  secousse(t) { drops(t, 26, '#a8866a', 0, 120, 3, 3); },
  or(t) { for (let i = 0; i < 26; i++) { const q = (t * (.3 + rnd(i) * .2) + rnd(i + 4)) % 1, w = 1 + Math.abs(cos(t * 6 + i)) * 4; R(rnd(i + 1) * W - w / 2, q * H, w, 5, i % 4 ? '#ffd24d' : '#fff6c8'); } },
  rangs(t) { for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) R(10 + i * 21 + r % 2 * 6, 132 + r * 14 + sin(t * 2 + i + r) * 1.5, 4 + r, 4 + r, sin(t * 4 + i * 3 + r) > -.7 ? '#fff6d8' : '#e8b85a'); },
  roi(t) { for (let i = 0; i < 8; i++) { const x = (i * 36 + t * 10) % (W + 30) - 20; R(x, 112, 2, 40, '#5e3622'); for (let j = 0; j < 20; j++) R(x + 2 + j, 113 + sin(t * 5 + j * .4) * 1.5, 1, 12 - Math.abs(j - 10) * .2, j % 6 ? '#e8415a' : '#ffd24d'); } },
};

/* Phrases : « fragment de la traduction > élément ». Objet seul, ~ambiance, =décor. ^ : dès le début. Les fragments sont dans l'ordre du verset. */
const VIE = `1 fait descendre>~lumiere ; le Livre>livre ; tortuosité>cheminClair
2 Un Livre>livre ; droiture>cheminClair ; punition>flamme ; annoncer>~lumiere ; bonnes œuvres>pousse ; récompense>joyau
3 demeureront>fleur ; demeureront>~petales ; éternellement>infini
4 avertir>flamme ; disent>bulle ; enfant>mensonge
5 savent rien>question ; parole>mensonge ; bouches>~ombre ; mensonge>faux
6 chagrin>coeurBrise ; détournent>~pas ; discours>livre
7 la terre>globe ; embellir>fleur ; embellir>~papillons ; éprouver>balance ; meilleurs>etoile
8 ^>=prairie ; ^>~papillons ; transformer>=aride ; transformer>~vents ; aride>arbreMort
9 Caverne>lampe ; Raquîm>parchemin ; extraordinaire>etoile ; prodiges>~filantes
10 jeunes gens>~lanternes ; dirent>bulle ; donne-nous>mains ; miséricorde>=interieur ; miséricorde>~lumiere ; droiture>boussole
11 assourdi>sourd ; caverne>~sommeil ; années>sablier
12 ressuscités>~lumiere ; ressuscités>soleil ; groupes>~deuxGroupes ; calculer>sablier
13 récit>livre ; vérité>vrai ; jeunes gens>~lanternes ; croyaient>coeur ; se diriger>boussole
14 cœurs>coeur ; levés>~lanternes ; dire>bulle ; des cieux>etoile ; des cieux>~filantes ; la terre>globe ; divinité>idole ; transgresserions>faux
15 divinités>idole ; preuve>question ; mensonge>mensonge ; mensonge>~ombre
16 séparés>~pas ; adorent>idole ; la caverne>lampe ; miséricorde>~lumiere ; adoucissement>duvet
17 le soleil>soleil ; caverne>montagne ; se couche>=couchant ; se couche>~oiseaux ; spacieuse>=interieur ; spacieuse>lampe ; merveilles>etoile ; merveilles>~filantes ; guide>boussole ; égare>~ombre ; bonne voie>cheminClair
18 éveillés>oeil ; dorment>=interieur ; dorment>~sommeil ; leur chien>=chien ; leur chien>chien ; fuyant>~pas ; effroi>~ombre
19 ^>=interieur ; ressuscitâmes>~lumiere ; interrogent>question ; Combien>sablier ; un jour>soleil ; sait mieux>livre ; à la ville>=ville ; à la ville>~oiseaux ; argent>piece ; aliment>aliment ; pur>~lumiere ; nourrir>panier ; tact>duvet ; éveil>oeil
20 attrapent>chaine ; lapideront>pierres ; religion>idole ; réussirez>~ombre ; jamais>faux
21 découverts>oeil ; promesse>parchemin ; vérité>vrai ; Heure>sablier ; disputèrent>bulle ; Construisez>edifice ; connaît mieux>livre ; sanctuaire>=sanctuaire ; sanctuaire>~lumiere
22 trois>~lanternes ; chien>chien ; conjecturant>question ; cinq>~lanternes ; sept>~filantes ; connaît mieux>livre ; discute>bulle ; consulte>faux
23 chose>bulle ; demain>=levant ; demain>soleil
24 Si Allah>mains ; invoque>~lumiere ; oublies>sablier ; guide>boussole ; correct>cheminClair
25 caverne>=caverneNuit ; caverne>~sommeil ; trois cents>=lunes ; trois cents>sablier ; ajoutèrent>lune
26 combien>sablier ; Inconnaissable>etoile ; Inconnaissable>~filantes ; la terre>globe ; allié>bouclier ; commandement>parchemin
27 récite>livre ; Livre>~lumiere ; changer>vrai ; refuge>bouclier
28 patience>sablier ; invoquent>mains ; matin>soleil ; soir>lune ; yeux>oeil ; brillant>joyau ; vie sur terre>~or ; cœur inattentif>coeurVoile ; passion>flamme
29 ^>=livre ; vérité>vrai ; croie>coeur ; mécroie>coeurVoile ; un Feu>=feu ; flammes>flamme ; boire>~ombre ; métal>coupe ; demeure>~flammes
30 croient>coeur ; œuvres>pousse ; récompense>joyau ; bien>~petales
31 jardins>fleur ; jardins>~papillons ; ruisseaux>source ; bracelets>bracelet ; habits>habit ; divans>divan ; récompense>joyau ; demeure>~petales
32 deux hommes>~deuxGroupes ; vignes>raisin ; palmiers>~oiseaux ; champs>epi ; champs>~papillons
33 récolte>panier ; jaillir>source
34 fruits>fruit ; compagnon>bulle ; biens>or ; puissant>couronne ; clan>~lanternes
35 jardin>raisin ; coupable>coeurVoile ; périr>infini
36 Heure>sablier ; ramène>~pas ; meilleur>joyau ; jardin>raisin
37 compagnon>bulle ; mécréant>coeurVoile ; terre>argile ; sperme>goutte ; façonné>~lumiere
38 moi>coeur ; mon Seigneur>mains ; associe>vrai
39 jardin>raisin ; jardin>~papillons ; volonté>mains ; biens>or
40 ^>=deuxJardins ; meilleur>fleur ; du ciel>nuage ; calamité>=foudre ; calamité>orage ; calamité>~eclairs ; glissant>~pluie
41 eau>goutte ; tarisse>tarie ; tarisse>~vents
42 récolte>arbreMort ; mains>mainsVides ; dépensé>or ; treilles>~feuilles ; souhaite>coeurBrise ; associé>idole
43 groupe>~deuxGroupes ; secourir>bouclier ; punition>~ombre ; lui-même>mainsVides
44 protection>bouclier ; récompense>joyau ; résultat>~lumiere
45 ^>=pluieVerte ; vie>fleur ; une eau>nuage ; une eau>~pluie ; végétation>pousse ; végétation>~herbes ; desséchée>=seche ; desséchée>arbreMort ; vents>~feuilles
46 biens>or ; enfants>papillon ; ornement>~or ; œuvres>pousse ; récompense>joyau ; espérance>~lumiere
47 montagnes>montagneMarche ; montagnes>~poussieres ; nivelée>=plaine ; nivelée>~vents ; rassemblerons>~rangs
48 rangs>~rangs ; créés>argile ; prétendiez>mensonge ; promesses>parchemin
49 livre>registre ; effrayés>~ombre ; Malheur>bulle ; mentionner>plume ; trouveront>oeil ; tort>balance
50 Anges>~filantes ; Adam>argile ; Iblis>flamme ; révolta>~ombre ; descendance>fumee ; ennemis>faux ; échange>balance
51 cieux>etoile ; cieux>~filantes ; la terre>globe ; aides>faux ; égarent>~ombre
52 ^>=plaine ; Appelez>trompe ; associés>idole ; répondront>sourd ; vallée>=gouffre ; perdition>~flammes
53 le Feu>flamme ; tomberont>~flammes ; échappatoire>chaine
54 Coran>livre ; exemples>parchemin ; exemples>~lumiere ; disputeur>bulle
55 empêché>chaine ; guide>boussole ; pardon>mains ; Anciens>=citesRuinees ; Anciens>~poussieres ; châtiment>orage
56 messagers>parchemin ; bonne nouvelle>~lumiere ; avertir>flamme ; faux arguments>mensonge ; vérité>vrai ; versets>livre
57 versets>livre ; dos>~pas ; mains>mainsVides ; voiles>coeurVoile ; oreilles>sourd ; bonne voie>cheminClair ; jamais>~ombre
58 miséricorde>coeur ; miséricorde>~lumiere ; châtiment>orage ; terme>sablier ; refuge>porte
59 villes>maison ; périr>~secousse ; injustices>balance ; rendez-vous>sablier ; destruction>~poussieres
60 Moïse>baton ; arrêterai>~pas ; confluent>~vaguesHautes ; deux mers>goutte ; années>sablier
61 ^>=deuxMers ; confluent>~vaguesHautes ; poisson>poisson ; dans la mer>=poisson
62 dépassé>~pas ; déjeuner>aliment ; fatigue>goutte ; voyage>baton
63 rocher>rocher ; oublié>question ; poisson>poisson ; Diable>fumee ; Diable>~ombre ; dans la mer>=poisson ; dans la mer>~vaguesHautes
64 cherchions>oeil ; retournèrent>~pas ; traces>empreintes
65 grâce>~lumiere ; science>livre
66 suivre>~pas ; apprennes>livre ; direction>boussole
67 patient>sablier
68 endurerais>sablier ; connaissance>livre
69 Allah>mains ; patient>sablier ; ordres>parchemin
70 suis>~pas ; interroge>question ; mention>bulle
71 ^>=chemin ; partirent>~pas ; bateau>=bateau ; bateau>bateau ; brèche>=bateauTroue ; brèche>hache ; noyer>~vaguesHautes ; noyer>bateauTroue ; monstrueuse>bulle
72 dit>bulle ; patience>sablier
73 oubli>question ; difficulté>pierres
74 partirent>~pas ; enfant>papillon ; tua>bougieEteinte ; tua>~ombre ; innocent>duvet ; affreuse>coeurBrise
75 dit>bulle ; patience>sablier
76 interroge>question ; accompagne>~pas ; séparer>panneau
77 ^>=chemin ; partirent>~pas ; village>=village ; village>maison ; manger>aliment ; refusèrent>porte ; un mur>=mur ; un mur>mur ; écrouler>~secousse ; redressa>=murDroit ; redressa>~lumiere ; salaire>or
78 séparation>panneau ; interprétation>livre ; patience>sablier
79 bateau>bateau ; mer>~vaguesHautes ; défectueux>hache ; roi>couronne ; roi>~roi ; saisissait>chaine
80 garçon>papillon ; père et mère>maison ; croyants>coeur ; craint>~ombre ; rébellion>flamme
81 échange>~lumiere ; pur>fleur ; affectueux>coeur ; affectueux>~petales
82 ^>=mur ; mur>mur ; ville>maison ; trésor>=tresor ; trésor>coffre ; père>coeur ; maturité>pousse ; extraient>cle ; leur trésor>~or ; miséricorde>~lumiere ; interprétation>livre
83 interrogent>question ; Dûl-Qarnayn>couronne ; mémorable>livre
84 puissance>couronne ; terre>globe ; libre voie>cheminClair
85 voie>cheminClair ; voie>~pas
86 ^>=terres ; Couchant>=couchant ; le soleil>soleil ; source>source ; source>~oiseaux ; peuplade>~lanternes ; Dûl-Qarnayn>couronne ; châties>flamme ; bienveillance>coeur
87 injuste>balance ; châtierons>chaine ; ramené>~pas ; châtiment>flamme ; terrible>~flammes
88 croit>coeur ; œuvre>pousse ; récompense>joyau ; ordres>parchemin ; faciles>duvet
89 suivit>~pas ; voie>cheminClair
90 ^>=terres ; Levant>=levant ; le soleil>soleil ; peuplade>~lanternes ; voile>~lumiere
91 embrassons>~lumiere ; Science>livre
92 suivit>~pas ; voie>cheminClair
93 Barrières>montagne ; peuplade>~lanternes ; langage>bulle
94 dirent>bulle ; désordre>~secousse ; désordre>flamme ; tribut>or ; barrière>barriere
95 conféré>joyau ; force>mains ; remblai>barriere
96 ^>=defile ; blocs de fer>fer ; comblé>=barriere ; Soufflez>soufflet ; Soufflez>~vents ; fournaise>=forge ; fournaise>flamme ; cuivre>cuivre ; déverse>~flammes
97 escalader>barriere ; ébrécher>hache
98 ^>=barriere ; miséricorde>~lumiere ; promesse>sablier ; nivellera>=barriereRompue ; nivellera>~secousse ; vérité>vrai
99 déferler>~vaguesHautes ; Trompe>trompe ; rassemblerons>=plaine ; rassemblerons>~rangs
100 présenterons>~flammes ; Enfer>flamme
101 yeux>oeilVoile ; penser>~ombre ; entendre>sourd
102 mécru>coeurVoile ; alliés>faux ; Enfer>flamme ; résidence>~flammes
103 perdants>balance ; œuvres>~vents
104 effort>pierres ; égaré>~vents ; imaginent>question
105 signes>livre ; rencontre>parchemin ; vaines>poids ; poids>balance ; poids>~poussieres
106 Enfer>flamme ; raillerie>mensonge ; signes>livre ; messagers>parchemin
107 croient>coeur ; œuvres>pousse ; Jardins>fleur ; Jardins>~papillons ; Paradis>~lumiere
108 demeureront>fleur ; demeureront>~petales ; éternellement>infini ; changement>oiseau
109 la mer>~vaguesHautes ; encre>encrier ; écrire>plume ; paroles>livre ; épuiserait>goutte ; renfort>~vaguesHautes
110 humain>argile ; révélé>~lumiere ; révélé>livre ; unique>coeur ; rencontrer>cheminClair ; bonnes actions>pousse ; adoration>mains`.split('\n').map(l => l.slice(l.indexOf(' ') + 1).split(' ; ').map(c => { const [f, e] = c.split('>'); return { f, type: e[0] === '=' ? 'decor' : e[0] === '~' ? 'air' : 'objet', e: e.replace(/^[=~]/, '') }; }));

// Variantes de décors liées à un mot
S.pluieVerte = t => S.pluie(t, false);
S.seche = t => S.pluie(t, true);
S.murDroit = t => S.mur(t, true);

/* ---------- Mise en scène ---------- */
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; };
const atelier = toile(56, 56), contour = toile(56, 56), avant = toile(W, H);
let acteurs = [], decor = '', bascule = -9, scene = 0; // acteurs : éléments du verset, dans l'ordre d'apparition
// pos(cue) : rang de la lettre qui déclenche ; renvoie la liste prête pour un verset
function reperer(tr) { // tr : la traduction affichée ; le rang ne compte pas les espaces
  return cues => { let d = 0; return cues.map(c => { if (c.f === '^') return { ...c, pos: -1, ne: null }; let i = tr.indexOf(c.f, d); if (i < 0) return null; d = i; return { ...c, pos: tr.slice(0, i).replace(/ /g, '').length + Math.min(2, c.f.length - 1), ne: null }; }).filter(Boolean); };
}
let trad = '';
function monter(n, tr) { if (scene === n && trad === tr) return; trad = tr; scene = n; acteurs = reperer(tr)(VIE[n - 1]); }
function sprite(a, t, p, x, y, s, alpha) {
  if (s < .03 || alpha <= 0) return;
  const c = g; g = atelier; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, 56, 56); g.translate(28, 28); E[a.e](t, p); g.setTransform(1, 0, 0, 1, 0, 0); g = c;
  contour.globalCompositeOperation = 'source-over'; contour.clearRect(0, 0, 56, 56); contour.drawImage(atelier.canvas, 0, 0); contour.globalCompositeOperation = 'source-in'; contour.fillStyle = '#120c20'; contour.fillRect(0, 0, 56, 56);
  const w = Math.round(56 * s), X = Math.round(x - w / 2), Y = Math.round(y - w / 2);
  g.globalAlpha = alpha; g.imageSmoothingEnabled = false;
  for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(contour.canvas, X + i, Y + j, w, w);
  g.drawImage(atelier.canvas, X, Y, w, w); g.globalAlpha = 1;
}
function lueur(a, t, p, x, y, s) {
  if (SOMBRE.has(a.e)) { g.globalAlpha = .3 * Math.min(1, p * 2) * s; C(x | 0, y | 0, 30 * s | 0, '#0c0618'); g.globalAlpha = 1; return; }
  const c = LUEUR[a.e] || '#ffd86a', k = Math.min(1, p * 2) * s, b = sin(t * 2.5) * 2;
  for (let i = 0; i < 10; i++) { const q = i * TAU / 10 + t * .35, l = (38 + sin(t * 3 + i * 2) * 6) * k; g.globalAlpha = .22; for (let d = 14; d < l; d += 2) { const e = 1 + d * .12; R(x + cos(q) * d - e / 2, y + sin(q) * d - e / 2, e, e, c); } }
  for (const [r, o] of [[34, .13], [27, .17], [20, .24]]) { g.globalAlpha = o; C(x | 0, y | 0, Math.max(0, (r + b) * k | 0), c); }
  g.globalAlpha = 1;
  for (let i = 0; i < 6; i++) { const z = sin(t * 3 + i * 2.3); if (z > .1) eclat(x + cos(i * 1.9) * 33 * s, y + sin(i * 2.7) * 25 * s, z * 3, '#fffbe0'); }
}
// Dessine le verset. rang : lettres déjà affichées de la traduction ; deja : rang où commence la partie affichée
function drawVerse(ctx, n, t, rang = -1, deja = 0, fige) {
  g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  let d = 0;
  if (scene === n) for (const a of acteurs) {
    if (rang > a.pos) { if (a.ne === null) { a.ne = fige || a.pos < 0 || (a.pos < deja) ? t - 9 : t + d; if (a.ne >= t) d += .22; a.x = null; } } else a.ne = null;
  }
  const la = scene === n ? acteurs.filter(a => a.ne !== null) : [], i = la.findLastIndex(a => a.type === 'decor'), nom = i < 0 ? MAP[n - 1].s : la[i].e;
  if (nom + (i < 0 ? n : '') !== decor) { if (decor && !fige) { avant.globalAlpha = 1; avant.drawImage(ctx.canvas, 0, 0); bascule = t; } else bascule = -9; decor = nom + (i < 0 ? n : ''); }
  const jeu = la.slice(i + 1).filter(a => t >= a.ne), airs = jeu.filter(a => a.type === 'air').slice(-2), objets = jeu.filter(a => a.type === 'objet');
  const tremble = airs.some(a => a.e === 'secousse' && !fige) ? Math.round(sin(t * 50) * 1.5) : 0;
  g.save(); g.translate(tremble, 0); S[nom](t); g.restore();
  for (const a of airs) if (!['pluie', 'petales', 'feuilles', 'or'].includes(a.e)) voile(a, t);
  // Le dernier objet est au centre ; les deux précédents se rangent sur les côtés
  const N = objets.length;
  objets.forEach((a, k) => {
    const r = N - 1 - k, p = t - a.ne, but = r === 0 ? [128, 146, 1.1] : r === 1 ? [48, 154, .74] : r === 2 ? [208, 154, .74] : [a.x ?? 128, 176, 0];
    if (a.x == null || fige) [a.x, a.y, a.s] = but; else { a.x += (but[0] - a.x) * .2; a.y += (but[1] - a.y) * .2; a.s += (but[2] - a.s) * .2; }
    const e = p < .7 ? 1 - Math.exp(-p * 9) * cos(p * 17) : 1, y = a.y + sin(t * 2 + k) * 2;
    if (a.s < .03) return;
    lueur(a, t, p, a.x, y, a.s); sprite(a, t, Math.max(0, p), a.x, y, a.s * e, 1);
    if (p < .8 && !fige) { const q = p / .8; g.globalAlpha = 1 - q; for (let j = 0; j < 16; j++) { const z = j * TAU / 16; R(a.x + cos(z) * (10 + q * 46), y + sin(z) * (10 + q * 36), 3, 3, j % 2 ? '#fff' : LUEUR[a.e] || '#ffd86a'); } g.globalAlpha = 1; }
  });
  for (const a of airs) if (['pluie', 'petales', 'feuilles', 'or'].includes(a.e)) voile(a, t);
  const q = (t - bascule) / .6; if (q >= 0 && q < 1) { g.globalAlpha = 1 - q; g.drawImage(avant.canvas, 0, 0); g.globalAlpha = 1; }
}
const voileT = toile(W, H);
function voile(a, t) { // une ambiance, en fondu
  const p = t - a.ne, c = g; if (p >= .8) { g.save(); A[a.e](t, p); g.restore(); g.globalAlpha = 1; return; }
  voileT.globalAlpha = 1; voileT.clearRect(0, 0, W, H); g = voileT; A[a.e](t, p); g = c; g.globalAlpha = p / .8; g.drawImage(voileT.canvas, 0, 0); g.globalAlpha = 1;
}
