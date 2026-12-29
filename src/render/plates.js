/* Les nombres des axes (et ceux des dalles d'un lieu) sont peints AU SOL, dans la scène 3D : une petite plaque de couleur et ses chiffres.
   Ce qui se tient dessus les cache (personnages, objets, bâtiments), les ombres tombent dessus, et ils restent lisibles en vue « Dans ses pas ».
   Chaque texte a son maillage, construit une fois ; à chaque image, la plaque est tournée d'un quart de tour pour se lire de gauche à droite.
   Le liseré, le fond et les chiffres sont dans UN SEUL plan : séparés d'un cheveu, ils clignotaient en vue rapprochée. La plaque est donc dessinée
   avec les faces translucides (alpha : sans écrire la profondeur, dans l'ordre du maillage : liseré, fond, chiffres), et posée à côté de l'axe, jamais dessus.
   Ses faces sont de la sorte 1,02 : la neige ne les recouvre pas (render/gl.js). */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { axesShown, PLAN } from '../game/plan.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { GLR } from './gl.js';
import { PLACING } from '../ui/maison-panel.js';
import { axeY, colDist, zAxe } from '../world/kit.js';

/* Chiffres tracés au trait, dans une case large de 0,56 et haute de 1 (y vers le haut) : une ou deux lignes brisées par signe */
const ROND = [[0.28, 1], [0.47, 0.93], [0.54, 0.75], [0.54, 0.25], [0.47, 0.07], [0.28, 0], [0.09, 0.07], [0.02, 0.25], [0.02, 0.75], [0.09, 0.93], [0.28, 1]];
const SIX = [[0.48, 0.94], [0.32, 1], [0.16, 0.93], [0.05, 0.7], [0.03, 0.3], [0.1, 0.1], [0.28, 0], [0.46, 0.08], [0.54, 0.3], [0.48, 0.52], [0.3, 0.6], [0.12, 0.52], [0.04, 0.36]];
const GLYPH = {
  0: [ROND], O: [ROND],
  1: [[[0.1, 0.76], [0.34, 1], [0.34, 0]]],
  2: [[[0.04, 0.76], [0.12, 0.93], [0.28, 1], [0.44, 0.93], [0.52, 0.76], [0.46, 0.56], [0.03, 0], [0.54, 0]]],
  3: [[[0.05, 0.86], [0.2, 0.98], [0.36, 1], [0.5, 0.9], [0.52, 0.72], [0.42, 0.57], [0.24, 0.52]], [[0.24, 0.52], [0.44, 0.46], [0.54, 0.3], [0.5, 0.11], [0.34, 0], [0.18, 0.02], [0.03, 0.14]]],
  4: [[[0.4, 0], [0.4, 1], [0.02, 0.3], [0.56, 0.3]]],
  5: [[[0.5, 1], [0.1, 1], [0.06, 0.55], [0.26, 0.62], [0.44, 0.56], [0.54, 0.36], [0.5, 0.14], [0.34, 0], [0.16, 0.02], [0.03, 0.14]]],
  6: [SIX],
  7: [[[0.03, 1], [0.54, 1], [0.2, 0]]],
  8: [[[0.28, 0.54], [0.44, 0.62], [0.5, 0.78], [0.43, 0.94], [0.28, 1], [0.13, 0.94], [0.06, 0.78], [0.12, 0.62], [0.28, 0.54]], [[0.28, 0.54], [0.47, 0.44], [0.54, 0.26], [0.46, 0.07], [0.28, 0], [0.1, 0.07], [0.02, 0.26], [0.09, 0.44], [0.28, 0.54]]],
  9: [SIX.map(p => [0.56 - p[0], 1 - p[1]])],
  '−': [[[0.06, 0.5], [0.5, 0.5]]], ',': [[[0.3, 0.1], [0.22, -0.12]]], ' ': [],
  '×': [[[0.09, 0.3], [0.47, 0.7]], [[0.09, 0.7], [0.47, 0.3]]], '÷': [[[0.05, 0.5], [0.51, 0.5]], [[0.28, 0.79], [0.28, 0.8]], [[0.28, 0.2], [0.28, 0.21]]], '+': [[[0.05, 0.5], [0.51, 0.5]], [[0.28, 0.73], [0.28, 0.27]]], '=': [[[0.05, 0.64], [0.51, 0.64]], [[0.05, 0.36], [0.51, 0.36]]],
  '(': [[[0.4, 1.05], [0.22, 0.8], [0.17, 0.5], [0.22, 0.2], [0.4, -0.05]]], ')': [[[0.16, 1.05], [0.34, 0.8], [0.39, 0.5], [0.34, 0.2], [0.16, -0.05]]], '²': [[[0.1, 0.98], [0.2, 1.1], [0.34, 1.04], [0.34, 0.9], [0.1, 0.66], [0.38, 0.66]]]
};
const H = 0.19, ADV = 0.135, PEN = 0.02;   /* hauteur d'un chiffre, pas d'un chiffre au suivant, demi-épaisseur du trait (en carreaux) */
const MESH = new Map(), TALL = 0.41, MARGE = 0.07, TICK = 0.11;   /* hauteur d'une plaque et largeur de son liseré ; demi-longueur d'une graduation */
/* tous les signes de ce texte savent-ils s'écrire sur une plaque ? */
export const plateKnows = txt => [...txt].every(c => GLYPH[c]);
export const plateWidth = txt => 0.24 + 0.13 * txt.length + MARGE;   /* largeur d'une plaque, liseré compris : elle s'élargit pour « 12 » ou « −3 » */

const roundRect = (w, h, r, z, col) => {
  const pts = [];
  for (const [cx, cy, a0] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI], [w / 2 - r, -h / 2 + r, Math.PI * 1.5]])
    for (let k = 0; k <= 3; k++) { const a = a0 + k / 3 * Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z]); }
  return { verts: pts, color: col, noEdge: true, n: [0, 0, 1], kind: 1.02 };
};

/* la plaque d'un texte, centrée à l'origine, à plat : un liseré blanc, le fond de couleur, les chiffres blancs, dans cet ordre et dans le même plan */
function plateMesh(txt, col) {
  const key = txt + col; if (MESH.has(key)) return MESH.get(key);
  const w = plateWidth(txt), faces = [roundRect(w, TALL, 0.11, 0, '#ffffff'), roundRect(w - MARGE, TALL - MARGE, 0.08, 0, col)], z = 0;
  [...txt].forEach((ch, i) => {
    const x0 = (i - (txt.length - 1) / 2) * ADV - 0.28 * H, P = p => [x0 + p[0] * H, (p[1] - 0.5) * H];
    for (const line of GLYPH[ch] || []) {
      const L = line.map(P);
      for (let k = 0; k < L.length - 1; k++) {
        const [ax, ay] = L[k], [bx, by] = L[k + 1], l = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / l * PEN, ny = (bx - ax) / l * PEN;
        faces.push({ verts: [[ax + nx, ay + ny, z], [ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z]], color: '#ffffff', noEdge: true, n: [0, 0, 1], kind: 1.02 });
      }
      for (const [x, y] of L) faces.push({ verts: Array.from({ length: 8 }, (_, k) => [x + Math.cos(k / 8 * TAU) * PEN, y + Math.sin(k / 8 * TAU) * PEN, z]), color: '#ffffff', noEdge: true, n: [0, 0, 1], kind: 1.02 });
    }
  });
  const m = GLR.mesh([{ faces }]); MESH.set(key, m); return m;
}

/* une plaque posée ailleurs que sur un axe (les numéros des étages : game/etages.js), à la place que donne M */
export const pushPlate = (I, txt, col, M, o) => I.push({ mesh: plateMesh(txt, col), M, alpha: true, noLine: true, air: true, ...o });

/* À chaque image : les plaques des deux axes (une graduation sur trois quand la ville est vue de loin, sauf si on y lit des coordonnées à écrire), l'origine, les nombres des dalles */
export function pushPlates(I, cam) {
  const C = W.C, P = W.player, { ox, oy } = C.math, [A0, A1] = C.land, step = cam.persp || C.mini || A1 - A0 <= 10 || S.zoom >= 1.5 || PLACING.id ? 1 : 3, seenAt = cam.persp ? 1 : 26 / (cam.scale * TALL),   /* seenAt : la taille qu'il faut pour lire un nombre de loin */
    big = PLACING.id || C.mini ? (A0 < ox ? 1.15 : 1.5) : Math.max(1.3, Math.min(step === 1 ? 1.5 : 3, seenAt)), z = 0.036;   /* au-dessus des axes (0,03) et de leurs graduations ; big : on pose un meuble ou l'on débute, il faut pouvoir lire chaque nombre de loin */
  /* le quart de tour qui fait lire le texte de gauche à droite à l'écran */
  const o = cam.proj(P.x, P.y, 0); let rot = 0, best = -Infinity;
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, q = cam.proj(P.x + Math.cos(a), P.y + Math.sin(a), 0), d = q.x - o.x; if (d > best) { best = d; rot = a; } }
  const R = M4.mul(M4.RZ(rot), M4.S(big, big, 1)), lying = Math.abs(Math.sin(rot)) > 0.5, near = (x, y) => !cam.persp || Math.hypot(x - P.x, y - P.y) < 9;
  const under = (x, y) => C.col.some(k => colDist(k, x, y) < -0.12);   /* sous un chapiteau, dans un bâtiment : rien à peindre */
  const put = (x, y, txt, col) => { if (near(x, y) && !under(x, y)) I.push({ mesh: plateMesh(txt, col), M: M4.mul(M4.T(x, y, z + zAxe(C, x, y)), R), alpha: true, noLine: true, air: true }); };   /* air : le dernier nombre dépasse un peu du bord de la ville, il reste entier */
  /* Une plaque se pose contre son axe, juste après la graduation, sans jamais le recouvrir : son écart dépend du côté qu'elle lui présente
     (tournée d'un quart de tour, c'est sa longueur qui est en travers). spanX, spanY : ses demi-dimensions le long des abscisses et des ordonnées. */
  const spanX = txt => (lying ? TALL : plateWidth(txt)) * big / 2, spanY = txt => (lying ? plateWidth(txt) : TALL) * big / 2, gap = TICK + 0.04, out = C.gridOut || C.mini ? -1 : 1;   /* out : sur la plage d'une mini-ville, ou dans le vide autour d'une île ronde, les plaques passent à l'extérieur des axes, et ne touchent plus les maisons */
  const axes = axesShown() && !PLAN.on, [B0, B1] = axeY(C), seen = (i, o, a, b, u, v) => i >= u && i <= v && (i >= o ? i - o <= W.axes[a].k * (v - o) : o - i <= W.axes[b].k * (o - u));   /* plan : les nombres sont écrits à l'écran, plus gros (render/guide-marks.js) */
  for (let i = A0; axes && i <= A1; i++) {   /* sans les axes, il ne reste que les nombres peints du lieu (dalles, cadran) */
    if ((i - ox) % step !== 0) continue;
    if (i !== ox && seen(i, ox, 0, 2, A0, A1)) { const t = fmtCoord(i - ox); put(i, oy + out * (gap + spanY(t)), t, '#c81e3a'); }
    if (i !== oy && seen(i, oy, 1, 3, B0, B1)) { const t = fmtCoord(i - oy); put(ox + out * (gap + spanX(t)), i, t, '#1558d6'); }
  }
  if (axes && W.axes[0].k > 0) put(ox + out * (gap + spanX('O')), oy + out * (gap + spanY('O')), 'O', '#0f172a');
  for (const ft of C.floorText || []) if (!(ft.off && ft.off())) put(ft.x, ft.y, ft.txt, ft.col);   /* off() : le nombre disparaît (dalle brisée) */
}
