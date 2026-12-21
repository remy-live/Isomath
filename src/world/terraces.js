/* Villes à étages (Mont-Gradin, Butte-Carrée) : escaliers, parapets et maisons posées en hauteur.
   Un escalier : { x, y (centre de son emprise de 1 × 1), L (étage de départ), up: [ux, uy] (sens de la montée), name }.
   La ville fournit C.zAt (avec stairZ) et met C.terraced à true pour que le quadrillage suive chaque étage. */
import { makeClassicHouse } from '../geom/buildings.js';
import { makeBoxPart, makeGroupPart } from '../geom/primitives.js';
import { placeParts } from '../render/gl.js';
import { colRect, HOUSE_STYLES } from './kit.js';

export const STEPS = 6;                                                 /* marches dessinées par escalier */
const STONE = '#c4b8a4', STONE_TOP = '#d6cfc2';

/* altitude sur l'escalier s au point (x ; y), ou null si le point n'est pas dessus */
export function stairZ(s, x, y, H) {
  const t = (x - s.x) * s.up[0] + (y - s.y) * s.up[1] + 0.5, side = Math.abs((x - s.x) * s.up[1] - (y - s.y) * s.up[0]);
  return side <= 0.5 && t >= 0 && t < 1 ? s.L * H + (Math.floor(t * STEPS) + 1) / STEPS * H : null;
}

/* les marches, les deux rampes (solides) et l'étiquette de chaque escalier */
export function buildStairs(C, stairs, H) {
  C.stepped = (x, y) => stairs.some(s => stairZ(s, x, y, H) !== null);   /* pas d'ombre portée sur les marches (render/shadows.js) */
  for (const s of stairs) {
    const z0 = s.L * H, alongX = s.up[0] !== 0, rising = s.up[0] + s.up[1] > 0;
    for (let i = 0; i < STEPS; i++) {
      const a = rising ? -0.5 + i / STEPS : 0.5 - (i + 1) / STEPS, h = (i + 1) / STEPS * H, col = i % 2 ? '#d6cfc2' : '#cfc7b8';
      C.parts.push(alongX ? makeBoxPart(s.x + a, s.y - 0.5, z0, 1 / STEPS, 1, h, col, '#ebe5d8') : makeBoxPart(s.x - 0.5, s.y + a, z0, 1, 1 / STEPS, h, col, '#ebe5d8'));
    }
    for (const d of [-0.56, 0.56]) {
      if (alongX) { C.parts.push(makeBoxPart(s.x - 0.5, s.y + d - 0.05, z0, 1, 0.1, H + 0.16, '#b9ad98', STONE_TOP)); colRect(C, s.x, s.y + d, 1, 0.1); }
      else { C.parts.push(makeBoxPart(s.x + d - 0.05, s.y - 0.5, z0, 0.1, 1, H + 0.16, '#b9ad98', STONE_TOP)); colRect(C, s.x + d, s.y, 0.1, 1); }
    }
    C.labels.push({ name: s.name, x: s.x, y: s.y, z: z0 + H + 0.5, small: true });
  }
}

/* parapet (solide) en haut d'un mur : le long de la droite « at », de « from » à « to », ouvert d'un carreau devant chaque escalier (cuts).
   alongX : le mur suit l'axe des abscisses ; inward (+1 ou −1) : de quel côté se trouve l'étage du haut. */
export function parapet(C, alongX, at, from, to, z, cuts, inward) {
  const xs = [from, ...[...cuts].sort((a, b) => a - b).flatMap(c => [c - 0.5, c + 0.5]), to], c0 = at + 0.03 * inward;
  for (let k = 0; k < xs.length; k += 2) {
    const a = xs[k], b = xs[k + 1];
    if (alongX) { C.parts.push(makeBoxPart(a, c0 - 0.07, z, b - a, 0.14, 0.14, STONE, STONE_TOP)); colRect(C, (a + b) / 2, c0, b - a, 0.14); }
    else { C.parts.push(makeBoxPart(c0 - 0.07, a, z, 0.14, b - a, 0.14, STONE, STONE_TOP)); colRect(C, c0, (a + b) / 2, 0.14, b - a); }
  }
}

/* une maison posée à l'altitude z, porte tournée vers les ordonnées décroissantes */
export function terraceHouse(C, x, y, z, style, w = 1.3, d = 1.1) {
  const s = HOUSE_STYLES[style % HOUSE_STYLES.length], g = makeClassicHouse(0, 0, w, d, s[4], s[0], s[1], s[2], s[3], 0);
  C.parts.push(makeGroupPart(placeParts([g], x, y, Math.PI, 1, z))); colRect(C, x, y, w + 0.06, d + 0.06);
}

/* un bâtiment nommé où l'on entre pour une épreuve (game/trials.js) ; (ax ; ay) : le point entier devant sa porte */
export function terraceHall(C, x, y, z, style, name, trial, ax, ay) {
  terraceHouse(C, x, y, z, style, 1.6, 1.2);
  C.pois.push({ name, x, y, z: z + 1.9, ax, ay });
  (C.doors ||= []).push({ x: x - 0.37, y: y - 0.85, name, trial });
}
