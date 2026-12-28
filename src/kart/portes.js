/* Les portes de calcul : combien de files, où on les pose autour du circuit, à quoi elles ressemblent, et ce qui y change pendant la course (les rideaux de lumière, les réponses).
   P.files : le nombre de réponses, donc de files (3, 4 ou 5, au choix du joueur). La file 0 est à gauche. */
import { M4 } from '../core/math3d.js';
import { clamp, tintOf } from '../core/util.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { KART } from './grand-prix.js';
import { cadre, ecartS } from './piste.js';
import { MESH } from '../render/actors.js';
import { plateWidth, pushPlate } from '../render/plates.js';

export const FILES = ['#0f766e', '#b45309', '#7c3aed', '#be123c', '#1d4ed8'];   /* la couleur de chaque file ; l'écran reprend les mêmes (ui/kart-panel.js) */
export const REPONSES = [3, 4, 5];
export const largeurFile = P => 2 * P.w / P.files;
export const centreFile = (P, f) => ((P.files - 1) / 2 - f) * largeurFile(P);   /* l'écart du milieu de la file f */
export const fileDe = (P, d) => clamp(Math.floor((P.w - d) / largeurFile(P)), 0, P.files - 1);

/* ---------- où les poser ---------- */
const AVANT = 13, APRES = 5;   /* pas de porte juste après la ligne de départ, ni sur la grille */
/* Des portes à peu près tous les « ecart » carreaux. sauts : [{ s, vol }], là où l'on décolle : ni sur la rampe, ni en l'air. On essaie de décaler l'ensemble, puis chaque porte un peu, pour les avoir plutôt en ligne droite. */
export function placerPortes(P, ecart, sauts) {
  const n = Math.max(3, Math.round(P.len / ecart)), pas = P.len / n, libre = s => s > AVANT && s < P.len - APRES && sauts.every(t => { const e = ((s - t.s + 3) % P.len + P.len) % P.len; return e > 3 + t.vol + 2; });
  const virage = s => { let v = 0; for (let k = -2; k <= 2; k++) v += Math.abs(cadre(P, s + k * 0.8 + P.len).courbe); return v; };   /* 0 en ligne droite */
  let mieux = null;
  for (let o = 0; o < pas; o += 0.5) {
    let cout = 0; const L = [];
    for (let i = 0; i < n; i++) {
      let ici = null; for (let e = -pas * 0.16; e <= pas * 0.16; e += 0.5) { const s = o + i * pas + e; if (!libre(s)) continue; const c = virage(s) * 3 + (e / pas) ** 2 * 8; if (!ici || c < ici.c) ici = { s, c }; }
      cout += ici ? ici.c : 6; if (ici) L.push(ici.s);
    }
    if (!mieux || cout < mieux.cout) mieux = { cout, L };
  }
  return mieux.L;
}
/* à quelle distance est la prochaine porte, depuis s ? */
export const avantPorte = (P, portes, s) => portes.reduce((m, q) => Math.min(m, ((q.s - s) % P.len + P.len) % P.len), Infinity);

/* ---------- le portique : un montant entre deux files, une poutre, et les opérations ---------- */
export function portique(P, col, neon) {
  const w = P.w, n = P.files, l = largeurFile(P), out = [], kind = neon ? 4 : 0, K = p => { for (const f of p.faces) f.kind = kind; return p; };
  for (let k = 0; k <= n; k++) { const y = -w + k * l + (k === 0 ? -0.1 : k === n ? 0.1 : 0), r = k === 0 || k === n ? 0.055 : 0.04; out.push(makeCylPart(0, y, 0, r, 1.5, 10, '#f8fafc', '#f8fafc', { smooth: true }), K(makeCylPart(0, y, 0, r + 0.025, 0.16, 10, col, col, { smooth: true }))); }
  out.push(K(makeBoxPart(-0.08, -w - 0.22, 1.5, 0.16, 2 * w + 0.44, 0.24, col, col, { includeBottom: true })));
  for (let f = 0; f < n; f++) out.push(K(makeBoxPart(-0.095, centreFile(P, f) - l / 2 + 0.1, 1.55, 0.19, l - 0.2, 0.13, FILES[f], FILES[f])));
  const T = (y, segs) => { for (const [a, b] of segs) out.push(K(makeRodPart([0, y + a[0], 1.95 + a[1]], [0, y + b[0], 1.95 + b[1]], 0.035, '#fde047', { sides: 6 }))); }, r = 0.11;
  T(w * 0.75, [[[-r, 0], [r, 0]], [[0, -r], [0, r]]]); T(w * 0.25, [[[-r, 0], [r, 0]]]); T(-w * 0.25, [[[-r, -r], [r, r]], [[-r, r], [r, -r]]]); T(-w * 0.75, [[[-r, 0], [r, 0]], [[0, 0.09], [0, 0.13]], [[0, -0.13], [0, -0.09]]]);
  return out;
}

/* ---------- pendant la course ---------- */
/* chaque passage a son rideau de lumière et sa réponse, tournée vers les karts ; le rideau qu'on vient de traverser éclate */
export function pushPortes(I, oeil) {
  const { P, portes } = KART.piste, l = largeurFile(P);
  for (const q of portes) {
    if (!q.q) continue; const c = cadre(P, q.s), yaw = Math.atan2(c.ty, c.tx), e = KART.moi ? ecartS(P, q.s, KART.moi.s) : 0, neuf = clamp((KART.t - q.vu) / 0.8, 0, 1), cible = q === KART.porte, voile = clamp((c.tx * (c.x - oeil[0]) + c.ty * (c.y - oeil[1]) - 0.2) / 1.3, 0, 1);   /* voile : le rideau s'efface quand la caméra le traverse */
    for (let f = 0; f < P.files; f++) {
      const d = centreFile(P, f), x = c.x + c.nx * d, y = c.y + c.ny * d, r = tintOf(FILES[f]), vient = q.vu > -5 && neuf < 1 && f === q.file, a = (vient ? 0.6 * (1 - neuf) ** 2 : 0.2 + (cible ? 0.12 + 0.06 * Math.sin(KART.t * 5) : 0)) * (KART.moi && Math.abs(e) < 6 ? voile : 1), col = vient ? (q.bon ? [0.3, 1, 0.5] : [1, 0.25, 0.2]) : r.map(v => 0.35 + 0.65 * v);
      I.push({ mesh: MESH.cube, M: M4.mul(M4.T(x, y, c.z + 0.75 + (vient ? neuf * 0.3 : 0)), M4.RZ(yaw), M4.S(0.03, l - 0.12, 1.48 * (vient ? 1 + neuf * 0.6 : 1))), tint: [col[0], col[1], col[2], a], alpha: true, flat: true, noLine: true, air: true });
      if (KART.phase !== 'menu' && e > -0.2 && neuf >= 1) { const txt = q.q.choix[f], k = Math.min(1.95, l * 0.97 / plateWidth(txt)); pushPlate(I, txt, FILES[f], [c.ty * k, -c.tx * k, 0, 0, 0, 0, k, 0, -c.tx, -c.ty, 0, 0, x - c.tx * 0.06, y - c.ty * 0.06, c.z + 0.86, 1], { flat: true }); }
    }
  }
}
