/* Décor ajouté automatiquement à toutes les villes : colonnes d'affiches, panneaux, vélos garés, bacs à fleurs, boîtes aux lettres.
   On ne pose un objet que dans un espace dégagé (place, parc, esplanade) :
   - loin de toute chaussée et de tout trottoir (rien ne se construit sur une chaussée ou un trottoir) ;
   - loin des autres obstacles, de façon à ne jamais fermer un passage ;
   - loin des points d'enquête, des témoins, des lieux nommés et du départ du détective.
   Une ville peut s'en passer (C.noDecor, ex. Pythagoria dont chaque case compte) ou ajouter ses propres points interdits (C.keepClear). */
import { mulberry32 } from '../core/util.js';
import { posterAt } from '../game/posters.js';
import { colDist, PROP } from './kit.js';

const KINDS = ['morris', 'clock', 'bikes', 'well', 'board', 'swing', 'planter', 'signpost', 'slide', 'mailbox', 'barrels', 'board', 'bikes', 'planter'];
const FLOWERS = ['#ec4899', '#f43f5e', '#a855f7', '#f97316'];
const BIKE_COLS = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#0f766e', '#7c3aed'];

/* (x, y) est-il au milieu d'un espace libre de rayon r ? */
function open(C, x, y, r) {
  if (x < r + 0.3 || y < r + 0.3 || x > C.size - r - 0.3 || y > C.size - r - 0.3) return false;
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * Math.PI * 2;
    for (const rr of [0, r * 0.5, r]) {
      const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      if (C.blocked(px, py) || !C.inside(px, py) || C.roadAt(px, py) > 0 || C.zAt(px, py) < -0.05 || Math.abs(C.zAt(px, py)) > 0.05) return false;
    }
  }
  /* trottoir : rien à moins de 0,8 d'une chaussée */
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; if (C.roadAt(x + Math.cos(a) * 0.8, y + Math.sin(a) * 0.8) > 0) return false; }
  return !C.col.some(c => colDist(c, x, y) < r);
}

/* keep : points à laisser dégagés, en coordonnées monde [[x, y]…] */
export function decorate(C, keep = []) {
  if (C.noDecor) return;
  const rnd = mulberry32(C.id.length * 131 + 17), placed = [], far = (x, y, d) => placed.every(p => Math.hypot(p[0] - x, p[1] - y) > d);
  const clear = [...keep, ...(C.keepClear || []), ...C.pois.map(p => [p.x, p.y]), ...C.wander.map(w => [w.x, w.y]), [C.spawn.x, C.spawn.y]];
  const n = C.decorCount ?? 12;
  for (let t = 0; t < 900 && placed.length < n; t++) {
    const x = 0.8 + rnd() * (C.size - 1.6), y = 0.8 + rnd() * (C.size - 1.6);
    if (!far(x, y, 2.2) || clear.some(p => Math.hypot(p[0] - x, p[1] - y) < 0.95)) continue;
    if (!open(C, x, y, 0.85)) continue;
    const kind = KINDS[placed.length % KINDS.length], ang = Math.round(rnd() * 4) * Math.PI / 2 + (rnd() - 0.5) * 0.3;
    if (kind === 'morris') PROP.morris(C, x, y, [0, 1, 2, 3].map(k => posterAt(rnd() * 1000 + k)));
    else if (kind === 'board') PROP.board(C, x, y, ang, posterAt(rnd() * 1000));
    else if (kind === 'bikes') PROP.bikes(C, x, y, ang, [0, 1, 2].slice(0, 2 + Math.floor(rnd() * 2)).map(() => BIKE_COLS[Math.floor(rnd() * BIKE_COLS.length)]));
    else if (kind === 'planter') PROP.planter(C, x, y, ang, FLOWERS[Math.floor(rnd() * FLOWERS.length)]);
    else if (kind === 'well') PROP.well(C, x, y);
    else PROP[kind](C, x, y, ang);   /* boîte aux lettres, horloge, panneau indicateur, balançoire, toboggan, tonneaux */
    placed.push([x, y]);
  }
}
