/* Cherche, dans chaque ville, les faces qui clignoteraient à l'écran : deux dessus horizontaux de couleurs différentes, dans le même plan, qui se recouvrent.
   (Deux faces coplanaires se disputent chaque pixel : l'image scintille dès que la caméra bouge.) Lancé par npm test ; seul : node tools/coplanar.mjs [ville…]
   Ne sont pas vues : les faces verticales, et les pièces animées (C.anim). */
import { CITIES, CITY_ORDER, floorsOf, PLACES, QUESTS } from '../src/cities/index.js';
import { FURNITURE } from '../src/game/furniture.js';
import { maisonSave, whyNot } from '../src/game/maison.js';
import { prog } from '../src/game/save.js';

const only = process.argv.slice(2), EPS = 3e-4, MARGE = 0.02;
/* deux polygones se recouvrent-ils de plus que la marge ? Une droite portée par un côté qui les sépare prouve que non ; pour un polygone creux, le doute compte comme un recouvrement. */
const overlap = (A, B) => {
  for (const P of [A, B]) for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length], nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny); if (l < 1e-6) continue;
    let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
    for (const v of A) { const d = v[0] * nx + v[1] * ny; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }
    for (const v of B) { const d = v[0] * nx + v[1] * ny; b0 = Math.min(b0, d); b1 = Math.max(b1, d); }
    if (Math.min(a1, b1) - Math.max(a0, b0) < MARGE * l) return false;
  }
  return true;
};
/* la maison est bâtie deux fois : telle qu'un nouveau joueur la reçoit, puis toutes les enquêtes résolues, avec tous ses meubles */
const full = m => {
  for (const id of CITY_ORDER) prog(id).step = QUESTS[id].steps.length;
  const put = maisonSave().put = [];
  for (const f of FURNITURE) search: for (let y = 1; y < 14; y++) for (let x = 1; x < 14; x++) if ((f.rug || (x + y) % 2) && !whyNot(f.id, x, y)) { put.push({ id: f.id, x, y, r: put.length % 4 }); break search; }
  if (put.length !== FURNITURE.length) { bad++; console.error(`maison : ${FURNITURE.length - put.length} meuble(s) sans place`); }
  return m.build();
};
let bad = 0;
const all = [...CITIES, ...PLACES].filter(c => !only.length || only.includes(c.id)).flatMap(c => floorsOf(c).map(n => ({ id: c.floors ? `${c.id}, étage ${n}` : c.id, build: () => c.build(n) }))), home = PLACES.find(c => c.id === 'maison');
if (all.some(c => c.id === 'maison')) all.push({ id: 'maison complète', build: () => full(home) });
for (const c of all) {
  const C = c.build(), F = [];
  const add = (f, src) => {
    const zs = f.verts.map(v => v[2]);
    if (f.verts.length < 3 || Math.max(...zs) - Math.min(...zs) > 1e-5 || (f.n && f.n[2] < 0.5) || (f.alpha !== undefined && f.alpha < 1)) return;   /* un dessus, plat et opaque */
    const xs = f.verts.map(v => v[0]), ys = f.verts.map(v => v[1]);
    F.push({ z: zs[0], col: f.color, v: f.verts, src, bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] });
  };
  const walk = p => { if (p.faces) p.faces.forEach(f => add(f, 'objet')); for (const k of ['parts', 'subParts', 'children']) if (Array.isArray(p[k])) p[k].forEach(walk); };
  C.ground.forEach(f => add(f, 'sol')); C.parts.forEach(walk);
  F.sort((a, b) => a.z - b.z);
  const found = new Map();
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length && F[j].z - F[i].z < EPS; j++) {
    const a = F[i], b = F[j];
    if (a.col === b.col || a.bb[0] > b.bb[2] - MARGE || b.bb[0] > a.bb[2] - MARGE || a.bb[1] > b.bb[3] - MARGE || b.bb[1] > a.bb[3] - MARGE) continue;
    if (!overlap(a.v, b.v)) continue;
    const key = `hauteur ${a.z.toFixed(4)} : ${a.src} ${a.col} et ${b.src} ${b.col}, vers (${((a.bb[0] + a.bb[2]) / 2).toFixed(1)} ; ${((a.bb[1] + a.bb[3]) / 2).toFixed(1)})`;
    found.set(`${a.z.toFixed(4)} ${a.col} ${b.col}`, [key, (found.get(`${a.z.toFixed(4)} ${a.col} ${b.col}`) || [0, 0])[1] + 1]);
  }
  for (const [text, n] of found.values()) { bad++; console.error(`FACES COPLANAIRES — ${c.id} : ${text}${n > 1 ? ` (${n} fois)` : ''}`); }
}
if (bad) process.exit(1);
console.log('faces coplanaires : aucune');
