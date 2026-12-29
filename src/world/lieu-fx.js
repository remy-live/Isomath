/* Petites animations des manipulations d'un lieu (game/gadgets.js) : ce qui apparaît, bouge, jaillit ou s'envole quand on actionne un objet.
   Chaque fonction ajoute des pièces animées au lieu (L.anim) ; elles lisent l'avancement du gadget (gadgetU : 0 au repos, de 0 à 1 pendant l'animation,
   1 tant qu'un interrupteur est sur marche). Les positions sont données dans le repère de l'énigme, comme tout le reste du lieu. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';

const HIDE = M4.S(0);

/* des pièces visibles seulement pendant l'animation (ou tant que l'interrupteur est sur marche) ; m(u, t) : leur mouvement autour de (x ; y ; z) */
export function fxShow(L, g, parts, x, y, z, m) {
  L.anim(parts, t => { const u = gadgetU(g); return u > 0 && (g.toggle || u < 1) ? M4.mul(M4.T(L.X(x), L.Y(y), z), m ? m(u, t) : M4.I()) : HIDE; });
}

/* des pièces toujours visibles, qui bougent pendant l'animation : m(u, t) rend leur mouvement autour de (x ; y ; z) */
export function fxMove(L, g, parts, x, y, z, m) { L.anim(parts, t => M4.mul(M4.T(L.X(x), L.Y(y), z), m(gadgetU(g), t))); }

/* un jaillissement : n petits cubes qui partent de (x ; y ; z) en cloche, sans arrêt tant que l'animation dure (eau, étincelles, confettis) */
export function fxSpray(L, g, x, y, z, n, cols, reach, hgt, o = {}) {
  const s = o.size || 0.035, rate = o.rate || 1.1, a0 = o.dir ?? null, fan = o.fan ?? TAU;
  for (let i = 0; i < n; i++) {
    const a = a0 === null ? i * 2.399 : a0 + (i / (n - 1 || 1) - 0.5) * fan, r = reach * (0.5 + 0.5 * ((i * 7) % 5) / 4), col = cols[i % cols.length];
    L.anim([makeBoxPart(-s / 2, -s / 2, 0, s, s, s, col, col, { includeBottom: true })], t => {
      const u = gadgetU(g); if (u <= 0 || (!g.toggle && u >= 1)) return HIDE;
      const k = (t * rate + i / n) % 1; return M4.T(L.X(x) + Math.cos(a) * r * k, L.Y(y) + Math.sin(a) * r * k, z + 4 * hgt * k * (1 - k));
    });
  }
}

/* ce qui monte en se balançant, en boucle tant que l'animation dure : notes de musique, bulles, fumée */
export function fxRise(L, g, x, y, z, n, cols, hgt, o = {}) {
  const s = o.size || 0.05, rate = o.rate || 0.45;
  for (let i = 0; i < n; i++) {
    const col = cols[i % cols.length], ph = i * 1.7;
    L.anim([makeBoxPart(-s / 2, -s / 2, 0, s, s, s, col, col, { includeBottom: true })], t => {
      const u = gadgetU(g); if (u <= 0 || (!g.toggle && u >= 1)) return HIDE;
      const k = (t * rate + i / n) % 1, w = (o.spread || 0.18) * k;
      return M4.mul(M4.T(L.X(x) + Math.sin(t * 2 + ph) * w, L.Y(y) + Math.cos(t * 1.6 + ph) * w, z + hgt * k), M4.S(1 - k * 0.6));
    });
  }
}

/* des flammes qui dansent tant que c'est allumé (feu de camp, cerceau de feu, torche) : n cônes autour de (x ; y ; z) */
export function fxFlames(L, g, x, y, z, n, r, hgt) {
  L.glow(x, y, z + hgt * 0.5, hgt * 2.8, '255,170,70', () => gadgetU(g));
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU, col = ['#f97316', '#facc15', '#ef4444'][i % 3];
    L.anim([makeConePart(0, 0, 0, hgt * 0.32, hgt, 6, col, { closeBottom: true })], t => {
      const u = gadgetU(g); if (u <= 0) return HIDE;
      return M4.mul(M4.T(L.X(x) + Math.cos(a) * r, L.Y(y) + Math.sin(a) * r, z), M4.S(u * (0.8 + 0.25 * Math.sin(t * 9 + i * 2.1)), u * (0.8 + 0.25 * Math.sin(t * 9 + i * 2.1)), u * (0.75 + 0.45 * Math.sin(t * 7 + i * 1.3) ** 2)));
    });
  }
}

/* un ballon de baudruche (ou un lampion rond) : une boule, son nœud et sa ficelle, posé à l'origine */
export const balloonParts = (col, r = 0.07) => [makeDomePart(0, 0, 0, r, r, r * 1.25, 8, 4, col, { closeBottom: true }), makeBoxPart(-0.012, -0.012, -0.03, 0.024, 0.024, 0.03, col, col, { includeBottom: true }), makeRodPart([0, 0, -0.03], [0, 0, -0.26], 0.004, '#64748b')];

/* un objet à ramasser, qui flotte et tourne lentement tant qu'il n'est pas pris (q : le gadget rendu par L.gadget, item: true) */
export function fxItem(L, q, parts) {
  let z = null;   /* sa terrasse, lue une fois le relief posé */
  L.anim(parts, t => q.taken ? HIDE : M4.mul(M4.T(q.x, q.y, (z ??= L.sol(q.x - L.ox, q.y - L.oy)) + 0.05 + 0.03 * Math.sin(t * 2.4 + q.x)), M4.RZ(t * 0.8 + q.y)));
}

/* une roue dentée posée à plat : rayon, nombre de dents. Deux roues s'engrènent si leur pas est le même (rayon ÷ dents constant) et si leurs centres sont à r1 + r2 + 0,07. */
export const gearParts = (r, n, col, top) => [makeCylPart(0, 0, 0.01, r, 0.06, Math.max(12, n), col, top), makeCylPart(0, 0, 0.07, r * 0.25, 0.03, 8, '#44403c', '#57534e'),
  ...Array.from({ length: n }, (_, k) => { const a = k / n * TAU; return makeRotZBox(Math.cos(a) * (r + 0.035), Math.sin(a) * (r + 0.035), 0.01, 0.09, 0.07, 0.06, a, col, top); })];
