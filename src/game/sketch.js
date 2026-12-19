/* Crayon : le brouillon du détective. Points accrochés au quadrillage, segments, droites, gomme.
   Utiliser le crayon ne coûte aucune étoile : chercher en traçant, c'est ce qu'on veut encourager.
   Les tracés sont en coordonnées du repère maths, entières ; ils s'effacent à chaque nouvelle affaire ou ville. */
import { toMath } from './coords.js';

export const SKETCH = { on: false, tool: 'pt', items: [], pending: null };

export const SKETCH_TOOLS = [['pt', '• Point'], ['seg', '／ Segment'], ['line', '↔ Droite'], ['erase', '⌫ Gomme']];

export const snapMath = w => { const m = toMath(w.x, w.y); return [Math.round(m[0]), Math.round(m[1])]; };

const same = (a, b) => a[0] === b[0] && a[1] === b[1];

/* distance (repère maths) d'un point à un tracé, pour la gomme */
function distTo(it, p) {
  if (it.k === 'pt') return Math.hypot(p[0] - it.a[0], p[1] - it.a[1]);
  const ax = it.a[0], ay = it.a[1], bx = it.b[0] - ax, by = it.b[1] - ay, L = bx * bx + by * by || 1;
  let t = ((p[0] - ax) * bx + (p[1] - ay) * by) / L; if (it.k === 'seg') t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (ax + bx * t), p[1] - (ay + by * t));
}

/* Un clic sur le plan avec le crayon ; renvoie un petit texte pour la barre d'état */
export function sketchTap(w) {
  const m = toMath(w.x, w.y), p = [Math.round(m[0]), Math.round(m[1])];
  if (SKETCH.tool === 'erase') {
    let best = -1, bd = 0.45;
    SKETCH.items.forEach((it, i) => { const d = distTo(it, m); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) SKETCH.items.splice(best, 1);
    SKETCH.pending = null;
    return best >= 0 ? 'Tracé effacé.' : 'Rien à effacer ici.';
  }
  if (SKETCH.tool === 'pt') {
    const k = SKETCH.items.findIndex(it => it.k === 'pt' && same(it.a, p));
    if (k >= 0) SKETCH.items.splice(k, 1); else SKETCH.items.push({ k: 'pt', a: p });
    return k >= 0 ? 'Point retiré.' : 'Point posé.';
  }
  if (!SKETCH.pending) { SKETCH.pending = p; return 'Clique le second point.'; }
  if (same(SKETCH.pending, p)) { SKETCH.pending = null; return 'Tracé annulé.'; }
  SKETCH.items.push({ k: SKETCH.tool, a: SKETCH.pending, b: p }); SKETCH.pending = null;
  return SKETCH.tool === 'seg' ? 'Segment tracé.' : 'Droite tracée.';
}

export function clearSketch() { SKETCH.items = []; SKETCH.pending = null; }
