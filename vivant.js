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
  bourse(t) { // sac d'argent fermé par un cordon, piles de pièces d'argent à plat devant
    for (let i = 0; i < 9; i++) R(-6 - Math.abs(4 - i) * .5 - (i < 3 ? 3 - i : 0), -22 + i, 13 + Math.abs(4 - i) + (i < 3 ? 6 - i * 2 : 0), 1, i < 2 ? '#c98d55' : '#a5693a');
    for (let i = 0; i < 31; i++) { const q = i / 30, w = 5 + 14 * Math.sin(Math.min(1, q * 1.25) * Math.PI / 2) - (q > .85 ? (q - .85) * 26 : 0); R(-w, -11 + i, w * 2 + 1, 1, '#a5693a'); R(-w + 2, -11 + i, 4, 1, '#c98d55'); R(w - 5, -11 + i, 5, 1, '#7d4c28'); }
    R(-7, -14, 15, 3, '#ffd24d'); R(5, -12, 2, 7, '#ffd24d'); R(8, -12, 2, 5, '#d9a52c');
    C(0, 3, 8, '#7d8ba3'); C(0, 3, 7, '#eef3fa'); C(0, 3, 5, '#c9d4e2'); eclat(0, 3, 3, '#fff'); R(-1, 2, 3, 3, '#fff');
    for (const [x, n] of [[-16, 3], [17, 2]]) for (let k = 0; k < n; k++) { L(x, 19 - k * 4, 8, 3, '#7d8ba3'); L(x, 18 - k * 4, 8, 2, '#dfe7f1'); L(x, 18 - k * 4, 4, 1, '#fff'); }
    const z = sin(t * 1.6); if (z > .4) eclat(-12, 7, (z - .4) * 6);
  },
  livre(t) { pagesOuvertes(); const k = cos(t * 1.6 % Math.PI); const w = 18 * k; for (let i = 0; i < Math.abs(w); i++) R(w > 0 ? i : -i, -14 - sin(i / 18 * 3) * 3 * (1 - Math.abs(k)), 1, 25, i % 5 ? '#fffaf0' : '#e6d5ae'); },
  parchemin(t, p) { const h = Math.min(1, p * 1.5) * 28; R(-13, -14, 26, h, '#f6e2b0'); for (let i = 0; i < 6; i++) if (4 + i * 4 < h) R(-9, -10 + i * 4, i % 3 === 2 ? 11 : 18, 1, '#8c6b45'); R(-16, -18, 32, 5, '#c99a5a'); R(-16, -15 + h, 32, 5, '#c99a5a'); for (const y of [-18, -15 + h]) { R(-18, y, 3, 5, '#7a4f2c'); R(15, y, 3, 5, '#7a4f2c'); } },
  coeur(t) { const b = 1 + Math.max(0, sin(t * 5)) * .14; coeur(b, '#e8415a', '#ffc2cc'); },
  coeurVoile(t) { coeur(1, '#a13a55', '#d98a9c'); for (let i = 0; i < 11; i++) R(-20 + i * 4, -18 + sin(t * 2 + i * .7) * 2, 4, 30, i % 2 ? '#2b2348cc' : '#3b315fcc'); },
  or(t) { for (const [x, n] of [[-13, 3], [13, 4], [0, 7]]) for (let i = 0; i < n; i++) { L(x, 14 - i * 4, 9, 3, '#a8741c'); L(x, 13 - i * 4, 9, 3, (i + (t * 4 | 0)) % 6 ? '#ffd24d' : '#fff8d0'); } eclat(-14, -2, 2 + sin(t * 5) * 2); eclat(6, -17, 2 + sin(t * 5 + 2) * 2); },
  aliment(t) { L(0, 13, 22, 6, '#7c92b8'); L(0, 11, 22, 6, '#eef4ff'); L(-7, 4, 13, 8, '#a8622a'); L(-7, 2, 13, 7, '#e8a552'); for (let i = 0; i < 3; i++) ligne(-14 + i * 6, 2, -11 + i * 6, -3, 2, '#ffdf9a'); C(11, 3, 7, '#c22f3a'); C(10, 1, 5, '#f0595a'); R(8, -2, 3, 3, '#ffd6cf'); R(11, -7, 2, 4, '#6b4327'); L(15, -6, 4, 2, '#6cc46a'); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) R(-13 + i * 7 + sin(t * 3 + j * .5 + i) * 2, -7 - j - (t * 5 % 3), 2, 1, `rgba(255,255,255,${.6 - j * .05})`); eclat(18, -14, 3 + sin(t * 5) * 2, '#fff8c8'); eclat(-19, -9, 3 + sin(t * 5 + 2) * 2, '#fff8c8'); },
  panier(t) { for (let a = 0; a <= 30; a++) R(cos(a / 30 * Math.PI) * 17, 2 - sin(a / 30 * Math.PI) * 20, 3, 3, '#7a4f2c'); L(-9, -3, 9, 6, '#e8a552'); L(-9, -5, 7, 3, '#ffd28a'); C(5, -4, 6, '#e8415a'); C(13, -2, 5, '#ffb03d'); R(3, -7, 2, 2, '#ffd6cf'); for (let i = 0; i < 17; i++) { const w = 20 - i * .4; for (let x = -w; x < w; x += 4) R(x, 1 + i, 4, 1, (Math.floor((x + 40) / 4) + (i / 3 | 0)) % 2 ? '#b8793d' : '#d9a05c'); } eclat(17, -12, 2 + sin(t * 5) * 2); },
  fruit(t) { const s = sin(t * 2) * 1.5; C(s | 0, 3, 14, '#b3262f'); C((s - 1) | 0, 1, 12, '#ea4b4b'); L(s - 6, -4, 3, 4, '#ffb5a8'); R(s - 1, -18, 3, 8, '#6b4327'); L(s + 9, -15, 8, 4, '#4fae62'); L(s + 9, -16, 5, 2, '#a5e88a'); },
  raisin: grappe,
  epi(t) { for (const x of [-11, 0, 11]) { const s = sin(t * 2 + x) * 3; ligne(x * .5, 20, x + s, -8, 2, '#b88a2c'); for (let i = 0; i < 6; i++) { L(x + s - 3, -4 - i * 3, 2, 2, '#e8b338'); L(x + s + 3, -5 - i * 3, 2, 2, '#ffdc72'); } } },
  pousse(t, p) { const k = Math.min(1, p / 1.6), h = 24 * k, s = sin(t * 2) * 2 * k; L(0, 18, 17, 4, '#5e3b26'); L(0, 17, 13, 2, '#8a5a38'); ligne(0, 16, s, 16 - h, 3, '#3f9a4c'); if (k > .3) for (const [y, d] of [[.45, -1], [.7, 1]]) { L(d * 8 * k + s * y, 16 - h * y, 8 * k | 0, 4 * k | 0, '#4fbf5c'); L(d * 8 * k + s * y, 15 - h * y, 5 * k | 0, 1, '#b4f09a'); } if (k > .85) { const f = Math.min(1, (p - 1.36) * 2); for (let i = 0; i < 6; i++) C(s + cos(i * TAU / 6 + t * .4) * 6 * f | 0, 14 - h + sin(i * TAU / 6 + t * .4) * 6 * f | 0, 4 * f | 0, '#ff9ab8'); C(s | 0, 14 - h | 0, 3, '#ffe27a'); } },
  fleur(t, p) { const f = Math.min(1, p) * (1 + sin(t * 2) * .05); ligne(0, 22, 0, 2, 3, '#3f9a4c'); L(-7, 15, 6, 3, '#4fbf5c'); L(7, 11, 6, 3, '#4fbf5c'); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + sin(t) * .2; C(cos(a) * 11 * f | 0, -5 + sin(a) * 11 * f | 0, 5 * f | 0, i % 2 ? '#ff7fa8' : '#ffb3cc'); } C(0, -5, 5, '#ffd23f'); R(-2, -8, 2, 2, '#fff6c0'); },
  arbreMort(t) { ligne(0, 20, sin(t) * .8, -6, 5, '#5b4032'); for (const [y, x, h] of [[4, -14, 12], [0, 13, 13], [-6, -8, 13], [-6, 7, 12]]) ligne(0, y, x + sin(t * 1.4 + x) * 1.2, y - h, 2, '#6f5040'); for (let i = 0; i < 3; i++) { const q = (t * .4 + i / 3) % 1; R(-12 + i * 10 + sin(t * 3 + i) * 4, -14 + q * 34, 3, 2, '#c9803a'); } L(0, 20, 14, 3, '#a8794c'); },
  source(t) { L(0, 14, 22, 7, '#7c8aa0'); L(0, 12, 19, 5, '#46a8dc'); for (let i = 0; i < 26; i++) { const q = (t * .9 + i / 26) % 1, d = i % 2 ? 1 : -1; R(d * q * (8 + i % 7), 10 - sin(q * Math.PI) * (22 + i % 5 * 2), 2, 3, i % 3 ? '#8fdcff' : '#fff'); } },
  tarie(t) { L(0, 13, 22, 7, '#8a7560'); L(0, 11, 19, 5, '#4a3426'); for (let i = 0; i < 5; i++) ligne(-14 + i * 7, 9, -11 + i * 7, 15, 1, '#22150f'); const q = t * .6 % 1; g.globalAlpha = 1 - q; R(-1, -10 + q * 18, 3, 4, '#6cc4f0'); g.globalAlpha = 1; },
  coupe(t) { tri(0, -13, 30, 19, '#6a4a3a', 1); L(0, -13, 15, 3, '#ff8a2a'); L(sin(t * 3) * 3, -13, 8, 1, '#ffe27a'); R(-2, 4, 4, 11, '#6a4a3a'); L(0, 16, 10, 2, '#6a4a3a'); for (let i = 0; i < 6; i++) { const q = (t * .8 + i / 6) % 1; g.globalAlpha = 1 - q; R(-10 + i * 4, -16 - q * 9, 3, 3, i % 2 ? '#ffb03d' : '#8a7a88'); } g.globalAlpha = 1; },
  poisson(t) { const s = sin(t * 7) * 3, y = sin(t * 2.5) * 3; for (let i = 0; i < 12; i++) R(-22 + i, y - 11 + i * .8 + s * (1 - i / 12), 2, 22 - i * 1.6, '#4f86a8'); L(3, y, 17, 10, '#5f9cc0'); L(3, y + 3, 14, 6, '#d6ecf2'); for (let i = 0; i < 4; i++) L(-6 + i * 5, y - 3, 2, 2, '#9fd4ea'); tri(1, y - 15, 12, 6, '#4f86a8'); R(12, y - 4, 4, 4, '#fff'); R(14, y - 3, 2, 2, '#10203a'); for (let i = 0; i < 3; i++) { const q = (t * .7 + i / 3) % 1; C(21 + sin(t * 3 + i) | 0, y - q * 20 | 0, 1 + i % 2, '#dff6ff'); } },
  lampe(t) { const f = sin(t * 8) + sin(t * 13); C(0, 2, 17, '#ffcf5e55'); R(-3, -21, 6, 3, '#8a5a2c'); tri(0, -18, 22, 7, '#c98a3c'); R(-10, -11, 20, 23, '#3b2433'); R(-8, -10, 16, 21, '#ffb84a'); R(-1, -11, 2, 23, '#8a5a2c'); feu(0, 9, 9, 15 + f, t); R(-12, 12, 24, 5, '#c98a3c'); },
  bougieEteinte(t, p) { R(-6, -2, 12, 20, '#a9a0a8'); R(2, -2, 4, 20, '#857c88'); R(-13, 17, 26, 4, '#6b5560'); R(-1, -6, 2, 5, '#33202a'); if (p < 1.3) feu(0, -5, 9 * (1 - p / 1.3), 16 * (1 - p / 1.3), t); else for (let j = 0; j < 17; j++) R(sin(t * 2 + j * .4) * j * .25, -7 - j, 2, 1, `rgba(200,195,215,${.8 - j * .045})`); },
  sablier(t) { const q = (t % 6) / 6; R(-14, -21, 28, 4, '#c98a3c'); R(-14, 17, 28, 4, '#c98a3c'); tri(0, -17, 24, 17, '#cfe6f4', 1); tri(0, 0, 24, 17, '#cfe6f4'); const h = 13 * (1 - q); tri(0, -h | 0, h * 1.5, h | 0 || 1, '#f0b84a', 1); R(-1, 0, 2, 16, '#f0b84a'); const b = 2 + q * 11; for (let i = 0; i < b; i++) { const w = Math.min(22, (i + 1) * 22 / b); R(-w / 2, 17 - b + i, w, 1, '#f0b84a'); } R(-8, -14, 2, 5, '#fff'); },
  flamme(t) { feu(0, 20, 27, 38 + sin(t * 7) * 3, t); for (let i = 0; i < 7; i++) { const q = (t * .8 + i / 7) % 1; R(-14 + i * 5 + sin(t * 3 + i) * 3, 14 - q * 36, 2, 2, '#ffd86a'); } },
  oeil(t) { const o = t % 3 < .14 ? 1 : 10; L(0, 0, 21, o + 2, '#2a1c3a'); L(0, 0, 19, o, '#fff'); if (o > 1) { const x = sin(t * 1.3) * 6; C(x | 0, 0, 8, '#3f8fd0'); C(x | 0, 0, 4, '#10142c'); R(x - 4, -5, 3, 3, '#fff'); } },
  oeilVoile(t) { E.oeil(1); for (let i = 0; i < 12; i++) R(-24 + i * 4, -17 + sin(t * 2 + i * .8) * 2, 4, 33, i % 2 ? '#201a3acc' : '#352c58cc'); },
  bracelet(t) { for (let a = 0; a < 60; a++) { const q = a * TAU / 60; R(cos(q) * 16 - 3, sin(q) * 12 - 3, 6, 7, sin(q) > 0 ? '#ffd24d' : '#b07c1e'); } for (let i = 0; i < 5; i++) { const q = .3 + i * .63; C(cos(q) * 16 | 0, sin(q) * 12 | 0, 2, i % 2 ? '#4fd08a' : '#ff6f7d'); } const q = t * 2 % TAU; eclat(cos(q) * 16, sin(q) * 12, 4); },
  habit(t) { const s = i => sin(t * 2 + i * .2) * i * .06; for (let i = 0; i < 36; i++) { const w = i < 5 ? 6 + i : i < 14 ? 20 - (i - 5) * .4 : 10 + (i - 14) * .5; R(-w + s(i), -18 + i, w * 2, 1, i % 12 === 11 ? '#ffd24d' : '#2fa060'); R(-w * .5 + s(i), -18 + i, 3, 1, '#7ce0a0'); } R(-2, -18, 4, 35, '#ffd24d'); L(0, -18, 5, 2, '#174f34'); },
  divan() { R(-22, -7, 8, 20, '#a83a5a'); R(14, -7, 8, 20, '#a83a5a'); R(-16, -14, 32, 16, '#c9507a'); for (let i = 0; i < 3; i++) R(-13 + i * 10, -11, 7, 9, '#e888a8'); R(-16, 1, 32, 11, '#e06a90'); R(-22, 11, 44, 3, '#ffd24d'); R(-20, 14, 4, 6, '#c98a3c'); R(16, 14, 4, 6, '#c98a3c'); L(-12, -1, 5, 4, '#ffe27a'); L(12, -1, 5, 4, '#6cd4b8'); },
  couronne(t) { for (const x of [-15, 0, 15]) { tri(x, -14, 14, 20, '#ffc93d'); C(x, -14, 3, x ? '#e8415a' : '#4fb8f0'); } R(-20, 4, 40, 11, '#ffc93d'); R(-20, 12, 40, 3, '#b07c1e'); for (let i = 0; i < 4; i++) R(-14 + i * 9, 6, 4, 4, i % 2 ? '#e8415a' : '#4fd08a'); eclat(-10 + (t * 20 % 40), 2, 3); },
  edifice(t, p) { const n = Math.min(7, p * 5); for (let r = 0; r < n; r++) for (let i = 0; i < 6; i++) R(-19 + i * 6.5, 15 - r * 4, 6, 3, (r + i) % 3 ? '#f0d5a5' : '#d4ac7c'); if (n >= 7) { for (let i = 0; i < 12; i++) { const q = Math.sqrt(144 - i * i); R(-q, -12 - i * .9, q * 2, 1, i < 3 ? '#c49a52' : '#e8c47a'); } R(-1, -24, 2, 3, '#ffe27a'); R(-5, 5, 10, 14, '#4a2a30'); C(0, 5, 5, '#4a2a30'); } },
  pierres(t) { [[-13, 13, 8], [12, 12, 9], [0, 14, 7], [-3, 2, 8]].forEach(([x, y, r]) => { L(x, y, r, r - 2, '#5d5568'); L(x - 1, y - 1, r - 2, r - 4, '#8d849a'); R(x - 4, y - 4, 4, 2, '#b8b0c4'); }); const q = t * .9 % 1; L(-18 + q * 30, -12 - sin(q * Math.PI) * 8, 4, 3, '#8d849a'); },
  idole(t) { R(-12, -14, 24, 28, '#7d7688'); R(6, -14, 6, 28, '#5d5568'); R(-9, -20, 18, 7, '#8d849a'); R(-17, 13, 34, 7, '#5d5568'); let x = 2; for (let y = -19; y < 14; y += 3) { x += (rnd(y + 50) - .5) * 9; x = Math.max(-8, Math.min(8, x)); R(x, y, 2, 4, '#1b1420'); } for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; R(-11 + i * 7, 2 + q * 17, 2, 2, '#a59db0'); } },
  fer(t, p) { const f = (x, y, c, h) => { R(x, y, 20, 9, c); R(x + 2, y - 2, 16, 3, h); }; f(-21, 10, '#5a6478', '#a5b2c8'); f(1, 10, '#5a6478', '#a5b2c8'); f(-10, 10 - 11 - Math.max(0, 1 - p) * 14, '#6a7488', '#b8c6dc'); f(-10, -12 - Math.max(0, 2 - p) * 14, '#5a6478', '#a5b2c8'); eclat(8, -13, 2 + sin(t * 5) * 2); },
  cuivre(t) { R(-20, -17, 26, 15, '#4a3a48'); R(-17, -20, 20, 4, '#ff9a3d'); R(5, -19, 7, 4, '#ff9a3d'); for (let i = 0; i < 30; i++) R(9 + sin(t * 8 + i * .4), -17 + i, 5, 1, i % 6 === (t * 20 | 0) % 6 ? '#fff2a8' : '#ff8a2a'); L(6, 15, 17, 5, '#d8482a'); L(6, 14, 13, 3, '#ffb03d'); for (let i = 0; i < 6; i++) { const q = (t * 1.5 + i / 6) % 1; R(10 + cos(i * 2) * q * 13, 12 - sin(q * Math.PI) * 13, 2, 2, '#ffe27a'); } },
  trompe(t) { for (let i = 0; i < 34; i++) { const h = 3 + (i / 33) ** 2.4 * 22, y = 9 - sin(i / 33 * 1.7) * 13; R(-21 + i, y - h / 2, 1, h, i % 9 === 4 ? '#b07c1e' : '#ffcf4d'); R(-21 + i, y - h / 2, 1, Math.max(1, h * .25), '#fff2a8'); } for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; g.globalAlpha = 1 - q; for (let a = -.8; a < .8; a += .12) R(12 + cos(a) * (3 + q * 9), -4 + sin(a) * (10 + q * 12), 2, 2, '#fff'); } g.globalAlpha = 1; },
  mains(t) { const y = sin(t * 2) * 1.5; for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) L(s * (5 + i * 4), y - 7 + Math.abs(i - 1.5) * 2, 1, 9, '#e0a880'); L(s * 11, y + 5, 8, 8, '#e0a880'); L(s * 11, y + 4, 5, 5, '#f4c8a4'); R(s * 11 - 6, y + 12, 12, 9, '#4668cc'); } for (let i = 0; i < 7; i++) { const q = (t * .6 + i / 7) % 1; g.globalAlpha = 1 - q; R(-12 + i * 4, y - 3 - q * 19, 2, 2, '#fff2a8'); } g.globalAlpha = 1; },
  argile(t, p) { const k = Math.min(1, p / 1.5); L(0, 18, 18, 4, '#6d4a32'); for (let i = 0; i < 30 * k; i++) { const w = 7 + sin(i / 30 * Math.PI) * 10 + (i > 25 ? 3 : 0); R(-w, 17 - i, w * 2, 1, i % 7 ? '#b8713f' : '#8f5230'); R(-w * .5 + sin(t * 4) * 4, 17 - i, 3, 1, '#e8a878'); } },
  registre(t) { g.save(); g.translate(0, 2); pagesOuvertes('#ffe9c0'); g.restore(); for (let i = 0; i < 10; i++) { const k = (t * 5) % 12; if (i < k) R(i < 5 ? -16 : 4, -8 + i % 5 * 4, 12, 2, i % 3 ? '#8d1f2c' : '#38488f'); } },
  barriere(t, p) { for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) if (r * 4 + i < p * 16) R(-21 + i * 11 + r % 2 * -2, 15 - r * 6, 10, 5, (r + i) % 3 ? '#8a94a8' : '#c07a4a'); const x = t * 20 % 70 - 35; if (Math.abs(x) < 18) R(x, -20, 2, 38, '#ffffff55'); },
};
// Couleur de la lueur (r,v,b) ; doré par défaut. Les choses sombres n'éclairent pas.
const LUEUR = { flamme: '255,130,60', cuivre: '255,130,60', coupe: '255,110,60', coeur: '255,150,170', source: '150,220,255', poisson: '150,220,255', bourse: '225,238,255' };
const SOMBRE = new Set(['coeurVoile', 'oeilVoile', 'bougieEteinte', 'arbreMort', 'tarie', 'idole', 'pierres', 'registre']);

/* Ambiances : tout l'écran */
const A = {
  lumiere(t) { for (let i = 0; i < 6; i++) { const x = 28 + i * 40 + sin(t * .5 + i) * 10; g.globalAlpha *= 1; for (let y = 0; y < 170; y += 3) { R(x + y * .16, y, 14 + y * .06, 3, `rgba(255,236,160,${(.2 + sin(t * 2 + i * 1.7) * .08) * (1 - y / 190)})`); } } for (let i = 0; i < 34; i++) { const q = (t * .13 + rnd(i)) % 1; R(rnd(i + 5) * W + sin(t + i) * 5, q * H, i % 4 ? 1 : 2, i % 4 ? 1 : 2, '#fff6c0'); } },
  papillons(t) { for (let i = 0; i < 7; i++) { const x = (rnd(i) * W + t * (9 + i * 2)) % (W + 20) - 10, y = 112 + rnd(i + 3) * 60 + sin(t * 2 + i) * 10, w = 2 + Math.abs(sin(t * 11 + i)) * 5, c = ['#ff9a3d', '#ffd24d', '#8fdcff', '#ff9ab8'][i % 4]; R(x - w, y - 4, w, 5, c); R(x + 1, y - 4, w, 5, c); R(x - w * .7, y + 1, w * .7, 3, '#fff2c8'); R(x + 1, y + 1, w * .7, 3, '#fff2c8'); R(x, y - 4, 1, 8, '#33202a'); } },
  petales(t) { for (let i = 0; i < 34; i++) { const q = (t * (.1 + rnd(i) * .08) + rnd(i + 8)) % 1; R(rnd(i + 2) * W + sin(t * 1.5 + i) * 12, q * H, 3, 2, ['#ffb3cc', '#ff7fa8', '#fff', '#ffe27a'][i % 4]); } },
  feuilles(t) { for (let i = 0; i < 46; i++) { const x = (rnd(i) * W + t * (55 + rnd(i + 1) * 60)) % (W + 20) - 10; R(x, 90 + rnd(i + 2) * 95 + sin(t * 4 + i) * 7, 4, 2, ['#c9803a', '#e0b765', '#a8622a'][i % 3]); } for (let i = 0; i < 9; i++) { const x = (rnd(i + 30) * W + t * 130) % (W + 60) - 60; R(x, 100 + rnd(i + 31) * 80, 40, 1, '#ffffff55'); } },
  pluie(t) { drops(t, 80, '#c9ecff', -14, 150, 1, 6); for (let i = 0; i < 16; i++) { const q = (t * 2 + rnd(i)) % 1; R(rnd(i + 1 + Math.floor(t * 2 + rnd(i))) * W, 176 + rnd(i) * 12, 2 + q * 5, 1, '#e8fbff'); } },
  sommeil(t) { for (let i = 0; i < 5; i++) { const q = (t * .22 + i / 5) % 1, x = 60 + i * 34 + sin(t + i) * 8, y = 170 - q * 90, s = 4 + q * 6; g.globalAlpha = sin(q * Math.PI); R(x, y, s, 2, '#dfe4ff'); ligne(x + s - 1, y + 1, x + 1, y + s, 2, '#dfe4ff'); R(x, y + s, s, 2, '#dfe4ff'); } g.globalAlpha = 1; },
  pas(t) { const n = (t * 2.4) % 17; for (let i = 0; i < n; i++) { g.globalAlpha = Math.max(.15, 1 - (n - i) / 14); const x = 12 + i * 14, y = 174 + (i % 2) * 7; L(x, y, 3, 2, '#fff0c8'); R(x + 4, y - 1, 2, 2, '#fff0c8'); } g.globalAlpha = 1; },
  herbes(t, p) { const k = Math.min(1, p / 2); for (let i = 0; i < 74; i++) { const h = (8 + rnd(i) * 24) * k, x = i * 3.5; ligne(x, H, x + sin(t * 2 + i * .4) * 4 * k, H - h, 2, i % 3 ? '#3f9a4c' : '#7cc85a'); if (i % 5 === 0 && k > .8) C(x + sin(t * 2 + i * .4) * 4 | 0, H - h | 0, 2, ['#ff7fa8', '#ffe27a', '#fff'][i % 3]); } },
  or(t) { for (let i = 0; i < 26; i++) { const q = (t * (.3 + rnd(i) * .2) + rnd(i + 4)) % 1, w = 1 + Math.abs(cos(t * 6 + i)) * 4; R(rnd(i + 1) * W - w / 2, q * H, w, 5, i % 4 ? '#ffd24d' : '#fff6c8'); } },
  rangs(t) { for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) R(10 + i * 21 + r % 2 * 6, 132 + r * 14 + sin(t * 2 + i + r) * 1.5, 4 + r, 4 + r, sin(t * 4 + i * 3 + r) > -.7 ? '#fff6d8' : '#e8b85a'); },
};

/* Phrases : « fragment de la traduction > élément ». Objet seul, ~ambiance, =décor. ^ : dès le début. Fragments dans l'ordre du verset.
   Peu, et seulement des choses que le verset nomme : un verset absent d'ici garde simplement son décor. */
const VIE = Array.from({ length: 110 }, () => []);
`1 le Livre>livre
2 Un Livre>livre ; punition>flamme ; bonnes œuvres>pousse
3 demeureront>~petales
6 discours>livre
7 embellir>fleur ; embellir>~papillons
8 ^>=prairie ; aride>=aride ; aride>arbreMort
9 Caverne>lampe ; Raquîm>parchemin
10 donne-nous>mains ; miséricorde>~lumiere
11 caverne>~sommeil
12 ressuscités>~lumiere ; durée>sablier
13 récit>livre
14 cœurs>coeur
15 divinités>idole
16 adorent>idole ; la caverne>lampe ; miséricorde>~lumiere
17 se couche>=couchant ; spacieuse>=interieur
18 dorment>=interieur ; dorment>~sommeil ; leur chien>=chien
19 ^>=interieur ; ressuscitâmes>~lumiere ; à la ville>=ville ; argent>bourse ; aliment>aliment
20 lapideront>pierres
21 Construisez>edifice ; sanctuaire>=sanctuaire
23 demain>=levant
24 invoque>mains
25 ^>=caverneNuit ; trois cents>=lunes
27 récite>livre
28 invoquent>mains ; cœur inattentif>coeurVoile
29 ^>=livre ; un Feu>=feu ; métal>coupe
30 œuvres>pousse
31 ruisseaux>source ; bracelets>bracelet ; habits>habit ; divans>divan
32 vignes>raisin ; champs>epi
33 récolte>panier ; jaillir>source
34 fruits>fruit ; biens>or
35 jardin>raisin
37 terre>argile
39 jardin>raisin ; biens>or
40 ^>=deuxJardins ; calamité>=foudre
41 tarisse>tarie
42 treilles>~feuilles
45 ^>=pluieVerte ; une eau>~pluie ; végétation>pousse ; végétation>~herbes ; desséchée>=seche ; vents>~feuilles
46 biens>or ; œuvres>pousse
47 nivelée>=plaine
48 rangs>~rangs
49 livre>registre
50 Adam>argile ; Iblis>flamme
52 ^>=plaine ; vallée>=gouffre
54 Coran>livre
55 pardon>mains ; Anciens>=citesRuinees
56 messagers>parchemin ; versets>livre
57 versets>livre ; voiles>coeurVoile
58 miséricorde>~lumiere ; terme>sablier
61 ^>=deuxMers ; poisson>poisson ; dans la mer>=poisson
62 déjeuner>aliment
63 dans la mer>=poisson
64 traces>~pas
65 science>livre
66 suivre>~pas
71 ^>=chemin ; bateau>=bateau ; brèche>=bateauTroue
74 tua>bougieEteinte
77 ^>=chemin ; village>=village ; manger>aliment ; un mur>=mur ; redressa>=murDroit
79 roi>couronne
82 ^>=mur ; trésor>=tresor
86 ^>=terres ; Couchant>=couchant
88 œuvre>pousse
90 ^>=terres ; Levant>=levant
94 tribut>or ; barrière>barriere
96 ^>=defile ; blocs de fer>fer ; comblé>=barriere ; fournaise>=forge ; cuivre>cuivre
98 ^>=barriere ; nivellera>=barriereRompue
99 Trompe>trompe ; rassemblerons>=plaine ; rassemblerons>~rangs
101 yeux>oeilVoile
107 Jardins>fleur
108 demeureront>~petales
110 bonnes actions>pousse`.split('\n').forEach(l => { const k = l.indexOf(' '); VIE[l.slice(0, k) - 1] = l.slice(k + 1).split(' ; ').map(c => { const [f, e] = c.split('>'); return { f, type: e[0] === '=' ? 'decor' : e[0] === '~' ? 'air' : 'objet', e: e.replace(/^[=~]/, '') }; }); });

// Variantes de décors liées à un mot
S.pluieVerte = t => S.pluie(t, false);
S.seche = t => S.pluie(t, true);
S.murDroit = t => S.mur(t, true);

/* ---------- Mise en scène ---------- */
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return x; };
const atelier = toile(56, 56), contour = toile(56, 56), fini = toile(60, 60), avant = toile(W, H), calque = toile(W, H);
// Tout est doux : un seul objet et une seule ambiance à la fois, qui se fondent lentement l'un dans l'autre
const LENT = .45, FONDU = 1.6, TENIR = 3.5, DUREE = 14; // vitesse des mouvements ; secondes de fondu, de présence minimale et maximale
let acteurs = [], scene = 0, decor = '', rangDecor = -1, bascule = -99, fondu = FONDU, avantT = 0;
// pos(cue) : rang de la lettre qui déclenche ; renvoie la liste prête pour un verset
function reperer(tr) { // tr : la traduction affichée ; le rang ne compte pas les espaces
  return cues => { let d = 0; return cues.map(c => { if (c.f === '^') return { ...c, pos: -1, ne: null }; let i = tr.indexOf(c.f, d); if (i < 0) return null; d = i; return { ...c, pos: tr.slice(0, i).replace(/ /g, '').length + Math.min(2, c.f.length - 1), ne: null }; }).filter(Boolean); };
}
let trad = '';
function monter(n, tr) { if (scene === n && trad === tr) return; if (scene !== n) rangDecor = -1; trad = tr; scene = n; acteurs = reperer(tr)(VIE[n - 1]).map(a => ({ ...a, o: 0, du: null })); }
const doux = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function sprite(a, t, p, x, y, s, alpha) {
  const c = g; g = atelier; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, 56, 56); g.translate(28, 28); E[a.e](t, p); g.setTransform(1, 0, 0, 1, 0, 0); g = c;
  contour.globalCompositeOperation = 'source-over'; contour.clearRect(0, 0, 56, 56); contour.drawImage(atelier.canvas, 0, 0); contour.globalCompositeOperation = 'source-in'; contour.fillStyle = '#120c20'; contour.fillRect(0, 0, 56, 56);
  fini.clearRect(0, 0, 60, 60); for (const [i, j] of [[1, 2], [3, 2], [2, 1], [2, 3]]) fini.drawImage(contour.canvas, i, j); fini.drawImage(atelier.canvas, 2, 2);
  const w = Math.round(60 * s); g.globalAlpha = alpha; g.imageSmoothingEnabled = false; g.drawImage(fini.canvas, Math.round(x - w / 2), Math.round(y - w / 2), w, w); g.globalAlpha = 1;
}
function lueur(a, t, x, y, alpha) { // halo immobile qui respire lentement
  if (SOMBRE.has(a.e)) return;
  const c = LUEUR[a.e] || '255,222,130', r = 60 + sin(t * .9) * 4, d = g.createRadialGradient(x, y, 6, x, y, r);
  d.addColorStop(0, `rgba(${c},.55)`); d.addColorStop(.5, `rgba(${c},.2)`); d.addColorStop(1, `rgba(${c},0)`);
  g.globalAlpha = alpha; g.fillStyle = d; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1;
}
// Dessine le verset. rang : lettres déjà affichées de la traduction ; fige : sans mouvement
function drawVerse(ctx, n, t, rang = -1, fige) {
  g = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  const dt = Math.max(0, Math.min(.2, t - avantT)); avantT = t;
  const cites = scene === n ? acteurs.filter(a => rang > a.pos) : [];
  // Décor : on laisse le temps de voir le précédent
  const dernier = cites.findLastIndex(a => a.type === 'decor');
  let vu = Math.min(rangDecor, dernier);
  if (dernier !== vu && (fige || cites[dernier].pos < 0 || t - bascule > TENIR)) vu = dernier;
  const nom = vu < 0 ? MAP[n - 1].s : cites[vu].e, cle = n + nom;
  if (cle !== decor) {
    if (decor && !fige) { avant.globalAlpha = 1; avant.drawImage(ctx.canvas, 0, 0); bascule = t; fondu = decor.startsWith(n + '') && parseInt(decor) === n ? FONDU : .8; } else bascule = -99;
    decor = cle; acteurs.forEach(a => { a.o = 0; a.du = null; });
  }
  rangDecor = vu;
  S[nom](t * LENT);
  // Une ambiance et un objet au plus, ceux des derniers mots cités dans ce décor
  const jeu = cites.slice(vu + 1, dernier > vu ? dernier : undefined);
  for (const type of ['air', 'objet']) {
    const tous = acteurs.filter(a => a.type === type), present = tous.find(a => a.du !== null && a.actif);
    let but = jeu.findLast(a => a.type === type) || null;
    if (but && but.du !== null && !but.actif) but = null; // déjà montré
    if (present && but !== present && jeu.includes(present) && t - present.du < TENIR && !fige) but = present;
    if (type === 'objet' && but && but.du !== null && t - but.du > DUREE && !fige) but = null;
    for (const a of tous) {
      if (!cites.includes(a)) { if (a.o <= 0) a.du = null; }
      if (a !== but) { a.actif = false; a.o = fige ? 0 : Math.max(0, a.o - dt / FONDU); }
    }
    if (but && (fige || but.actif || tous.every(a => a === but || a.o < .15))) { if (!but.actif) { but.actif = true; but.du = t; } but.o = fige ? 1 : Math.min(1, but.o + dt / FONDU); }
    for (const a of tous) if (a.o > 0 && a.du !== null) {
      const o = doux(a.o), p = t - a.du;
      if (type === 'air') { const c = g; calque.setTransform(1, 0, 0, 1, 0, 0); calque.globalAlpha = 1; calque.clearRect(0, 0, W, H); g = calque; A[a.e](t * LENT, p * .6); g = c; g.globalAlpha = o * .75; g.drawImage(calque.canvas, 0, 0); g.globalAlpha = 1; }
      else { const y = 148 + (a.actif ? (1 - o) * 7 : 0) + sin(t * .8) * 1.5; lueur(a, t, 128, y, o); sprite(a, t * LENT, fige ? 9 : p * .7, 128, y, 1.15, o); }
    }
  }
  const q = (t - bascule) / fondu; if (q >= 0 && q < 1) { g.globalAlpha = 1 - doux(q); g.drawImage(avant.canvas, 0, 0); g.globalAlpha = 1; }
}
