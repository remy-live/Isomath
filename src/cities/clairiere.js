/* La Clairière — le petit monde où l'on apprend (game/ile.js) : le départ guidé, et une leçon par notion. Une île d'herbe presque vide. Au début, il n'y a que le détective et le chat ;
   l'axe des abscisses pousse, puis l'axe des ordonnées, puis le quadrillage ; et une maison, une seule, quand on apprend à tourner autour.
   Coordonnées de 0 à 6, origine dans le coin ; ou de −3 à 3, origine au centre, pour les nombres négatifs (clairiere0). Les fleurs et les arbres sont au bord, hors du quadrillage : rien ne gêne la lecture. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { makeBallPart, makeConePart, makeCylPart } from '../geom/primitives.js';
import { G, placeHouse } from '../world/kit.js';
import { makeLieu } from '../world/lieu.js';

const HERBE = '#b7e39a', SABLE = '#f7e7b9', TERRE = '#d9c08a', ECUME = '#c4eef4', MER = '#93dbe8';
export const MAISON = [4.2, 4];

/* origin : 'coin' (les nombres vont de 0 à 6) ou 'centre' (de −3 à 3). L'île est la même : U place ce qui la décore, compté depuis son coin. */
function ile(id, origin) {
  const U = v => v + 6, { C, L } = makeLieu(id, { half: 3, origin, ground: HERBE, bg: MER, seed: 3, walkers: 0, marge: 0.4 }); C.clip = [U(-4), U(-4), U(10), U(10)];   /* les nombres des axes et les fleurs débordent du quadrillage */
  /* un contour arrondi, un peu irrégulier, de rayon moyen r */
  const rond = (r, n = 72) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, k = r + 0.13 * Math.sin(a * 5 + 1) + 0.08 * Math.sin(a * 9); return [U(2.8) + Math.cos(a) * k, U(2.8) + Math.sin(a) * k]; });
  const dessous = (pts, z0, z1, col) => pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; G.quad(C, [...p, z1], [...q, z1], [...q, z0], [...p, z0], col); });
  const herbe = rond(4.75), sable = rond(5.2), ecume = rond(5.75);
  G.poly(C, ecume, -0.3, ECUME); G.poly(C, sable, -0.14, SABLE); dessous(sable, -0.14, -0.3, TERRE); G.poly(C, herbe, 0, HERBE); dessous(herbe, 0, -0.14, '#8fc574');
  /* au bord : des bouquets d'arbres au fond, des pâquerettes, deux rochers */
  const arbre = (x, y, s, col) => C.parts.push(makeCylPart(U(x), U(y), 0, 0.06 * s, 0.3 * s, 7, '#8a5a33', '#8a5a33', { smooth: true }), makeBallPart(U(x), U(y), 0.55 * s, 0.36 * s, 10, 6, col));
  const sapin = (x, y, s) => C.parts.push(makeCylPart(U(x), U(y), 0, 0.05 * s, 0.2 * s, 6, '#8a5a33', '#8a5a33'), makeConePart(U(x), U(y), 0.16 * s, 0.32 * s, 0.5 * s, 8, '#4f9d69', { closeBottom: true }), makeConePart(U(x), U(y), 0.46 * s, 0.24 * s, 0.42 * s, 8, '#5fb07a', { closeBottom: true }));
  arbre(6.7, 5.0, 1.15, '#6fbf73'); arbre(5.9, 6.35, 0.95, '#86cf7f'); sapin(4.9, 6.75, 1.1); sapin(6.95, 3.9, 0.9); arbre(1.4, 6.75, 1, '#7cc678');
  for (const [x, y] of [[7, 2.9], [6.75, 1.4], [5.9, -0.95], [2.6, 6.95], [3.6, 7.05]]) for (const [dx, dy, c] of [[0, 0, '#ffffff'], [0.26, 0.14, '#fde047'], [-0.18, 0.22, '#f9a8d4']]) {
    C.parts.push(makeCylPart(U(x + dx), U(y + dy), 0, 0.016, 0.12, 5, '#5f9e58', '#5f9e58'), makeBallPart(U(x + dx), U(y + dy), 0.16, 0.075, 7, 4, c));
  }
  /* la maison : ses morceaux quittent le décor, elle sort de terre quand le départ le demande (grow : de 0 à 1), avec son emprise */
  const n = C.parts.length, m = C.col.length, ch = C.chimneys.length; placeHouse(C, U(MAISON[0]), U(MAISON[1]), 1.25, 1.05, Math.PI, 1);
  const parts = C.parts.splice(n), col = C.col.splice(m), [hx, hy] = [U(MAISON[0]), U(MAISON[1])]; C.chimneys.length = ch;
  C.house = { grow: 0, parts, col };
  L.anim(parts, () => { const k = Math.max(0.0001, C.house.grow); return M4.mul(M4.T(hx, hy, 0), M4.S(k, k, k), M4.T(-hx, -hy, 0)); });
  if (origin === 'coin') L.spawn(3, 0.9); else L.spawn(0, -2);
  return C;
}

const lieu = (id, origin) => ({
  id, place: true, mini: true, label: 'La Clairière', icon: '🌱', meta: 'Pour apprendre', yaw: 0.7, pitch: 0.82, showGrid: false, showAxes: true,
  build: () => ile(id, origin), quest: { title: 'La Clairière', steps: [] }
});
export default lieu('clairiere', 'coin');
export const clairiere0 = lieu('clairiere0', 'centre');
