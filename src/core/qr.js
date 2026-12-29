/* Un code QR (norme ISO/IEC 18004), en mode octets et correction d'erreurs « L », pour montrer une adresse à scanner. qrSvg(texte) rend le dessin ; qrModules(texte), la grille de vrais et de faux.
   Étapes : les octets, complétés jusqu'à la taille d'une version ; les octets de correction (Reed-Solomon) par blocs, entrelacés ; la grille, ses repères, puis le masque qui la rend la plus facile à lire. */
const PAR_BLOC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];   /* octets de correction par bloc, version par version */
const BLOCS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25];
/* combien d'octets, données et correction, tiennent dans la grille d'une version */
const octets = v => { let n = (16 * v + 128) * v + 64; if (v > 1) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v > 6) n -= 36; } return Math.floor(n / 8); };
const utiles = v => octets(v) - PAR_BLOC[v] * BLOCS[v];

/* le corps à 256 éléments : le produit de deux octets */
const fois = (a, b) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((b >>> i) & 1) * a; } return z; };
function diviseur(n) { const R = Array(n).fill(0); R[n - 1] = 1; let r = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { R[j] = fois(R[j], r); if (j + 1 < n) R[j] ^= R[j + 1]; } r = fois(r, 2); } return R; }
function reste(D, div) { const R = div.map(() => 0); for (const b of D) { const f = b ^ R.shift(); R.push(0); div.forEach((c, i) => { R[i] ^= fois(c, f); }); } return R; }

function motsDe(texte) {
  const T = [...new TextEncoder().encode(texte)]; let v = 1; while (v <= 40 && T.length * 8 + 4 + (v < 10 ? 8 : 16) > utiles(v) * 8) v++; if (v > 40) throw new Error('texte trop long pour un code QR');
  const bits = [], met = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); }, N = utiles(v) * 8; met(4, 4); met(T.length, v < 10 ? 8 : 16); T.forEach(b => met(b, 8)); met(0, Math.min(4, N - bits.length)); met(0, (8 - bits.length % 8) % 8); for (let p = 0xec; bits.length < N; p ^= 0xec ^ 0x11) met(p, 8);
  const D = []; for (let i = 0; i < N; i += 8) D.push(bits.slice(i, i + 8).reduce((a, b) => a * 2 + b, 0));
  /* les blocs : les premiers sont plus courts d'un octet */
  const nb = BLOCS[v], ec = PAR_BLOC[v], tout = octets(v), courts = nb - tout % nb, l = Math.floor(tout / nb), div = diviseur(ec), B = []; for (let i = 0, k = 0; i < nb; i++) { const d = D.slice(k, k + l - ec + (i < courts ? 0 : 1)); k += d.length; B.push([d, reste(d, div)]); }
  const S = []; for (let i = 0; i <= l - ec; i++) for (const [d] of B) if (i < d.length) S.push(d[i]); for (let i = 0; i < ec; i++) for (const [, e] of B) S.push(e[i]); return { v, S };
}

const MASQUES = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
export function qrModules(texte) {
  const { v, S } = motsDe(texte), n = 17 + 4 * v, M = Array.from({ length: n }, () => Array(n).fill(false)), F = M.map(r => r.slice()), pose = (x, y, b) => { M[y][x] = !!b; F[y][x] = true; };   /* F : les cases réservées aux repères */
  for (let i = 0; i < n; i++) { pose(6, i, i % 2 === 0); pose(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < n && y >= 0 && y < n) pose(x, y, d !== 2 && d !== 4); }
  if (v > 1) { const k = Math.floor(v / 7) + 2, pas = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (k * 2 - 2)) * 2, P = [6]; for (let p = n - 7; P.length < k; p -= pas) P.splice(1, 0, p);
    P.forEach((cx, i) => P.forEach((cy, j) => { if ((i === 0 && j === 0) || (i === 0 && j === k - 1) || (i === k - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) pose(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); })); }
  if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const x = n - 11 + i % 3, y = Math.floor(i / 3), on = (b >>> i) & 1; pose(x, y, on); pose(y, x, on); } }
  const format = m => { const d = 1 << 3 | m; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (d << 10 | r) ^ 0x5412, bit = i => (b >>> i) & 1;   /* 1 : le niveau de correction L */
    for (let i = 0; i <= 5; i++) pose(8, i, bit(i)); pose(8, 7, bit(6)); pose(8, 8, bit(7)); pose(7, 8, bit(8)); for (let i = 9; i < 15; i++) pose(14 - i, 8, bit(i)); for (let i = 0; i < 8; i++) pose(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) pose(8, n - 15 + i, bit(i)); pose(8, n - 8, true); };
  format(0); let i = 0;
  for (let droite = n - 1; droite >= 1; droite -= 2) { if (droite === 6) droite = 5; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) { const x = droite - j, y = ((droite + 1) & 2) === 0 ? n - 1 - k : k; if (!F[y][x] && i < S.length * 8) { M[y][x] = !!((S[i >>> 3] >>> (7 - (i & 7))) & 1); i++; } } }
  const masquer = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && MASQUES[m](x, y) === 0) M[y][x] = !M[y][x]; };
  /* ce qui gêne un lecteur : de longues suites, des carrés unis, de faux repères, trop de noir ou trop de blanc */
  const gene = () => { let g = 0, noirs = 0; const suite = l => { let k = 1; for (let q = 1; q <= n; q++) { if (q < n && l[q] === l[q - 1]) k++; else { if (k >= 5) g += k - 2; k = 1; } } const t = l.map(b => (b ? 1 : 0)).join(''); for (const f of ['10111010000', '00001011101']) for (let q = t.indexOf(f); q >= 0; q = t.indexOf(f, q + 1)) g += 40; };
    for (let y = 0; y < n; y++) { suite(M[y]); suite(M.map(r => r[y])); for (let x = 0; x < n; x++) { if (M[y][x]) noirs++; if (x && y && M[y][x] === M[y - 1][x] && M[y][x] === M[y][x - 1] && M[y][x] === M[y - 1][x - 1]) g += 3; } } return g + 10 * Math.floor(Math.abs(noirs * 20 - n * n * 10) / (n * n)); };
  let bon = 0, min = Infinity; for (let m = 0; m < 8; m++) { masquer(m); format(m); const g = gene(); if (g < min) { min = g; bon = m; } masquer(m); } masquer(bon); format(bon); return M;
}
export function qrSvg(texte) { const M = qrModules(texte), n = M.length, d = M.map((l, y) => l.map((b, x) => (b ? `M${x + 4} ${y + 4}h1v1h-1z` : '')).join('')).join(''); return `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="Code QR à scanner" shape-rendering="crispEdges"><rect width="${n + 8}" height="${n + 8}" fill="#fff"/><path d="${d}" fill="#0f172a"/></svg>`; }
