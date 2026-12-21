/* Décor d'une fête dans une ville (voir game/fetes.js) :
   - une zone à thème là où il y a le plus de place (place, parc, esplanade) : marché de Noël autour du grand sapin, coin des citrouilles, jardin de Pâques ;
   - des objets disséminés dans les espaces dégagés ; des ampoules de couleur sur les lampadaires à Noël ;
   - des pièces animées : étoile qui tourne, fantômes qui flottent, lapin qui bondit.
   Mêmes règles que world/decor.js : rien sur une chaussée ni un trottoir, chaque objet solide a son emprise, les points d'enquête restent dégagés.
   C.fete = { id, item, zone: [x, y] } sert au reste du jeu (passants costumés, chauves-souris, affaire express « chasse »). */
import { M4 } from '../core/math3d.js';
import { GRID, mulberry32 } from '../core/util.js';
import { bunnyParts, ghostParts, makeBasket, makeCauldron, makeChalet, makeEgg, makeGift, makePumpkin, makeScarecrow, makeSnowman, makeXmasTree, starParts } from '../geom/fetes.js';
import { makeBoxPart, makeGroupPart } from '../geom/primitives.js';
import { colCirc, colDist, colRect } from './kit.js';

const GIFT_COLS = [['#dc2626', '#fde047'], ['#16a34a', '#f8fafc'], ['#2563eb', '#f472b6'], ['#f8fafc', '#dc2626']];
const EGG_COLS = [['#fde047', '#f472b6'], ['#93c5fd', '#fef08a'], ['#86efac', '#c084fc'], ['#fdba74', '#67e8f9']];

const TEXT = {
  noel: ['Grand sapin de Noël', "Le grand sapin : 3 étages de 12 boules, soit 3 × 12 = 36 boules. Tout en haut, une étoile qui tourne."],
  halloween: ['Coin des citrouilles', "Un épouvantail, un chaudron qui fume et des citrouilles. Recette de la soupe : 1 citrouille pour 4 personnes, donc 3 citrouilles pour 12."],
  paques: ['Jardin de Pâques', "Un œuf géant à bandes : 3 bandes jaunes et 2 bandes roses. Le lapin en a caché d'autres dans toute la ville…"]
};

/* (x, y) peut-il recevoir un objet de rayon r ? Sol plat, hors chaussée et hors trottoir (0,3 de marge), loin des obstacles et des points à garder */
function spotFree(C, x, y, r, clear) {
  if (x < 0.5 || y < 0.5 || x > GRID - 0.5 || y > GRID - 0.5 || C.blocked(x, y) || !C.inside(x, y) || Math.abs(C.zAt(x, y)) > 0.02) return false;
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, px = x + Math.cos(a) * (r + 0.3), py = y + Math.sin(a) * (r + 0.3); if (C.roadAt(px, py) > 0 || C.blocked(px, py) || Math.abs(C.zAt(px, py)) > 0.02) return false; }
  return C.roadAt(x, y) === 0 && !C.col.some(c => colDist(c, x, y) < r + 0.1) && clear.every(p => Math.hypot(p[0] - x, p[1] - y) > r + p[2]);
}

export function festive(C, fete, keep = []) {
  if (!fete || C.noDecor) return;
  const rnd = mulberry32(C.id.length * 211 + fete.id.length * 7);
  /* points à garder dégagés : [x, y, marge] */
  const clear = [...keep.map(p => [p[0], p[1], 0.7]), ...C.pois.map(p => [p.x, p.y, 0.5]), ...C.wander.map(w => [w.x, w.y, 0.3]), [C.spawn.x, C.spawn.y, 0.6]];
  const ok = (x, y, r) => spotFree(C, x, y, r, clear);
  /* --- la zone : l'endroit où l'on peut poser le plus d'objets autour d'un même centre (place, parc, esplanade) --- */
  const ringPts = (x, y) => { const o = []; for (const [n, rr] of [[1, 0], [6, 0.45], [8, 0.8], [10, 1.15], [12, 1.5]]) for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + rr; o.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } return o; };
  let zone = C.feteLot || null, best = 5;   /* ville quadrillée : le square réservé par world/grid-city.js */
  for (let t = 0; t < 400 && !C.feteLot; t++) {
    const x = 1.5 + rnd() * (GRID - 3), y = 1.5 + rnd() * (GRID - 3);
    /* autant de place que possible, mais pas trop loin du départ du détective */
    const n = ringPts(x, y).filter(p => ok(p[0], p[1], 0.2)).length - 0.5 * Math.hypot(x - C.spawn.x, y - C.spawn.y);
    if (n > best) { best = n; zone = [x, y]; }
  }
  C.fete = { id: fete.id, item: fete.item, zone, name: TEXT[fete.id][0] };
  const put = (part, x, y, r) => { C.parts.push(part); colCirc(C, x, y, r); };
  if (zone) {
    /* chaque objet de la zone prend la première place libre, du centre vers l'extérieur */
    const spots = ringPts(zone[0], zone[1]), take = r => { const i = spots.findIndex(p => ok(p[0], p[1], r)); return i < 0 ? null : spots.splice(i, 1)[0]; };
    const place = (r, make) => { const p = take(r); if (p) put(make(p[0], p[1]), p[0], p[1], r); return p; };
    let main = null;
    if (fete.id === 'noel') {
      main = place(0.42, (x, y) => makeXmasTree(x, y, 1));
      if (main) C.anim.push({ parts: starParts(), fn: t => M4.mul(M4.T(main[0], main[1], 1.4), M4.RZ(t * 1.5)) });
      for (let k = 0; k < 2; k++) { const p = take(0.5); if (p) { C.parts.push(makeChalet(p[0], p[1], k ? '#166534' : '#b91c1c')); colRect(C, p[0], p[1], 0.86, 0.72); } }
      place(0.15, makeSnowman);
      for (let k = 0; k < 6; k++) { const c = GIFT_COLS[k % 4]; place(0.11, (x, y) => makeGift(x, y, 0.13 + (k % 2) * 0.04, c[0], c[1])); }
    } else if (fete.id === 'halloween') {
      main = place(0.15, makeScarecrow); place(0.2, makeCauldron);
      for (let k = 0; k < 8; k++) { const r = 0.09 + (k % 3) * 0.03; place(r + 0.02, (x, y) => makePumpkin(x, y, r, k % 2 === 0)); }
      if (main) for (let g = 0; g < 2; g++) C.anim.push({ parts: ghostParts(), fn: t => { const a = t * (0.5 + g * 0.2) + g * 3; return M4.mul(M4.T(main[0] + Math.cos(a) * 0.9, main[1] + Math.sin(a) * 0.9, 0.8 + 0.12 * Math.sin(t * 2 + g)), M4.RZ(a + Math.PI / 2), M4.RX(0.15 * Math.sin(t * 1.7 + g))); } });
    } else {
      main = place(0.32, (x, y) => makeEgg(x, y, 0.3, '#fde047', '#f472b6')); place(0.17, makeBasket);
      for (let k = 0; k < 7; k++) { const c = EGG_COLS[k % 4]; place(0.09, (x, y) => makeEgg(x, y, 0.07, c[0], c[1])); }
      /* le lapin fait le tour de l'œuf géant en bondissant */
      if (main) C.anim.push({ parts: bunnyParts(), fn: t => { const a = t * 0.9, hop = Math.abs(Math.sin(t * 5)); return M4.mul(M4.T(main[0] + Math.cos(a) * 0.42, main[1] + Math.sin(a) * 0.42, 0.1 * hop), M4.RZ(a + Math.PI / 2), M4.RY(-0.25 * hop)); } });
    }
    if (main) C.looks.push({ k: 'fete', x: main[0], y: main[1], r: 0.9, name: TEXT[fete.id][0], text: TEXT[fete.id][1] });
  }
  /* --- objets disséminés dans le reste de la ville --- */
  const placed = [];
  for (let t = 0, n = 0; t < 4000 && n < 22; t++) {
    const x = 0.7 + rnd() * (GRID - 1.4), y = 0.7 + rnd() * (GRID - 1.4);
    if ((zone && Math.hypot(zone[0] - x, zone[1] - y) < 2.2) || placed.some(p => Math.hypot(p[0] - x, p[1] - y) < 1.2) || !ok(x, y, 0.2)) continue;
    if (fete.id === 'noel') { if (n % 3 === 0) put(makeXmasTree(x, y, 0.55), x, y, 0.16); else if (n % 3 === 1) put(makeSnowman(x, y), x, y, 0.15); else { const c = GIFT_COLS[n % 4]; put(makeGift(x, y, 0.16, c[0], c[1]), x, y, 0.11); } }
    else if (fete.id === 'halloween') put(makePumpkin(x, y, 0.1 + (n % 3) * 0.03, n % 2 === 0), x, y, 0.13);
    else { const c = EGG_COLS[n % 4]; put(makeEgg(x, y, 0.09 + (n % 2) * 0.03, c[0], c[1]), x, y, 0.12); }
    placed.push([x, y]); n++;
  }
  /* --- lampadaires : ampoules de couleur (Noël), lanternes orange (Halloween), rubans pastel (Pâques) --- */
  const cols = fete.id === 'noel' ? ['#ef4444', '#22c55e', '#facc15', '#3b82f6'] : fete.id === 'halloween' ? ['#f97316', '#a855f7', '#f97316', '#84cc16'] : ['#f9a8d4', '#fde047', '#93c5fd', '#86efac'];
  for (const l of C.lamps) C.parts.push(makeGroupPart([[0.07, 0], [-0.07, 0], [0, 0.07], [0, -0.07]].map(([dx, dy], k) => makeBoxPart(l.x + dx - 0.018, l.y + dy - 0.018, l.z - 0.1, 0.036, 0.036, 0.036, cols[k], cols[k], { includeBottom: true }))));
}
