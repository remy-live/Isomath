/* L'extérieur d'un immeuble à étages (game/etages.js) : la façade d'un étage, vue quand on est au-dessus, la rue autour, le socle sous le dernier sous-sol.
   Tout est donné dans le monde : a et b, les deux bords du carré ; z va de 0 (le sol de l'étage) à H (celui de l'étage d'au-dessus). */
import { makeBallPart, makeBoxPart, makeCylPart, makeDomePart } from '../geom/primitives.js';

const T = 0.12;
/* les quatre murs d'un étage, en boîtes jointives */
const murs = (a, b, z, h, col, top) => [makeBoxPart(a, a, z, b - a, T, h, col, top), makeBoxPart(a, b - T, z, b - a, T, h, col, top), makeBoxPart(a, a + T, z, T, b - a - 2 * T, h, col, top), makeBoxPart(b - T, a + T, z, T, b - a - 2 * T, h, col, top)];
/* un objet plat contre chacun des quatre murs, à la place u (de 0 à b − a) : largeur w, de z à z + h, épaisseur e */
const contre = (a, b, u, w, z, h, e, col, faces = [0, 1, 2, 3]) => faces.map(f => (f === 0 ? makeBoxPart(a + u - w / 2, a - e, z, w, e, h, col, col, { includeBottom: true }) : f === 1 ? makeBoxPart(a - e, a + u - w / 2, z, e, w, h, col, col, { includeBottom: true })
  : f === 2 ? makeBoxPart(a + u - w / 2, b, z, w, e, h, col, col, { includeBottom: true }) : makeBoxPart(b, a + u - w / 2, z, e, w, h, col, col, { includeBottom: true })));

export function facadeParts(n, a, b, H) {
  const L = b - a, P = [];
  if (n < 0) {   /* sous la terre : le béton, deux couches de terre, et des soupiraux */
    P.push(...murs(a, b, 0, H, '#8b8f98', '#6b7280')); for (const [z, h, col] of [[0.12, 0.22, '#7a5c40'], [0.62, 0.2, '#8f6d4b']]) P.push(...contre(a, b, L / 2, L, z, h, 0.02, col));
    for (let u = 1.5; u < L; u += 3.5) P.push(...contre(a, b, u, 0.6, H - 0.3, 0.16, 0.03, '#1f2937'));
    return P;
  }
  P.push(...murs(a, b, 0, H, n ? '#f3e6cf' : '#e3cda6', '#c9a66b'), ...contre(a, b, L / 2, L + 0.12, H - 0.12, 0.12, 0.07, '#c9a66b'));
  for (let u = 1; u < L; u += 1) {
    if (n) P.push(...contre(a, b, u, 0.5, 0.22, 0.62, 0.025, '#fffaf0'), ...contre(a, b, u, 0.38, 0.28, 0.5, 0.04, n % 2 ? '#7fb3d5' : '#f6c667'), ...contre(a, b, u, 0.56, 0.17, 0.05, 0.07, '#c9a66b'));
    else if (u % 2) P.push(...contre(a, b, u, 1.1, 0.06, 0.72, 0.025, '#fffaf0'), ...contre(a, b, u, 0.94, 0.1, 0.62, 0.04, '#8ecae6'), ...contre(a, b, u, 1.2, 0.8, 0.1, 0.22, '#b91c1c'));
  }
  return P;
}

/* la rue, derrière et sur les côtés : on ne la voit que depuis le rez-de-chaussée ou au-dessus */
export function rueParts(a, b, H) {
  const m = 3.4, P = [], flat = (x, y, w, d, z, h, col) => P.push(makeBoxPart(x, y, z, w, d, h, col, col));
  flat(b, a, m, b - a + m, -H, H - 0.02, '#6f9b56'); flat(a, b, b - a, m, -H, H - 0.02, '#6f9b56');   /* la pelouse, sur son épaisseur de terre */
  flat(b + 0.05, a + 0.2, 0.7, b - a - 0.4, -0.02, 0.015, '#d8cdb4'); flat(a + 0.2, b + 0.05, b - a - 0.4, 0.7, -0.02, 0.015, '#d8cdb4');   /* le trottoir */
  for (const [x, y, s] of [[b + 1.7, a + 1.5, 1], [b + 2.4, a + 4.6, 1.25], [b + 1.6, a + 7.8, 0.9], [b + 2.2, b + 1.9, 1.3], [a + 7.6, b + 1.8, 1], [a + 4.4, b + 2.4, 1.2], [a + 1.4, b + 1.6, 0.95]])
    P.push(makeCylPart(x, y, -0.02, 0.09 * s, 0.4 * s, 8, '#7c5a3a', '#7c5a3a', { smooth: true }), makeBallPart(x, y, 0.72 * s, 0.46 * s, 9, 6, '#4f9a4a'), makeBallPart(x + 0.22 * s, y - 0.14 * s, 0.56 * s, 0.28 * s, 8, 5, '#5fae55'));
  for (const [x, y] of [[b + 1.2, a + 3], [b + 1.2, a + 6.2], [a + 3, b + 1.2], [a + 6, b + 1.2]]) P.push(makeDomePart(x, y, -0.02, 0.24, 0.24, 0.24, 8, 3, '#3f8a45', { closeBottom: true }));
  return P;
}

export const socleParts = (a, b) => [makeBoxPart(a - 0.15, a - 0.15, -0.32, b - a + 0.3, b - a + 0.3, 0.3, '#57534e', '#44403c')];
