/* Les lieux emblématiques du monde (la Tour Eiffel…) : une plaque y donne les vrais nombres du monument, et l'on s'en sert pour calculer le reste. */
import { TAU, typo } from '../core/util.js';
import { finalizePart, makeBallPart, makeBoxPart, makeLathePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';

const BRONZE = '#a16207', PIERRE = '#d6d3d1';
/* La plaque : un pupitre de pierre et sa feuille de bronze, tournée vers l'allée (du côté des petites ordonnées).
   o : x, y (le pupitre), name, text (ce qu'on en dit la première fois), rows ([[ce que c'est, le nombre], …]), source.
   Une étape qui s'en sert porte see: 'plaque' : la bulle propose alors de la lire (game/bulle.js). */
export function plaque(C, L, o) {
  const X = L.X(o.x), Y = L.Y(o.y), html = `<table class="dlg-table plaque">${o.rows.map(([a, b]) => `<tr><th>${typo(a)}</th><td>${typo(b)}</td></tr>`).join('')}</table>${o.source ? `<small class="plaque-source">${o.source}</small>` : ''}`;
  C.parts.push(makeBoxPart(X - 0.34, Y - 0.12, 0, 0.68, 0.3, 0.42, PIERRE, PIERRE), makeBoxPart(X - 0.4, Y - 0.18, 0, 0.8, 0.42, 0.07, '#a8a29e', '#a8a29e'), makeRotZBox(X, Y + 0.02, 0.42, 0.74, 0.34, 0.05, 0, '#78716c', BRONZE), makeBoxPart(X - 0.32, Y - 0.1, 0.47, 0.64, 0.24, 0.012, '#eab308', '#facc15', { includeBottom: true }),
    ...[0, 1, 2, 3].map(k => makeRodPart([X - 0.26, Y + 0.09 - k * 0.055, 0.487], [X + (k % 2 ? 0.14 : 0.24), Y + 0.09 - k * 0.055, 0.487], 0.007, '#713f12')), ...[[-0.33, -0.11], [0.33, -0.11], [-0.33, 0.15], [0.33, 0.15]].map(([a, b]) => makeBallPart(X + a, Y + b, 0.478, 0.017, 6, 4, '#713f12')));
  L.solidRect(o.x, o.y, 0.76, 0.4);
  return L.gadget({ id: 'plaque', x: o.x, y: o.y - 0.7, at: [o.x, o.y, 0.95], r: 0.5, name: o.name, verb: 'Lire', icon: '📜', dur: 0.8, text: o.text, figure: html, again: o.again || 'Les vrais nombres du monument.' });
}

/* ---------- des morceaux d'architecture, communs aux monuments (coordonnées du monde ou d'un objet, au choix) ---------- */
/* un prisme : la base pts ([[x, y], …], dans le sens direct), haut de h ; mur, toit : ses couleurs */
export const prisme = (pts, z, h, mur, toit = mur) => finalizePart([{ verts: pts.map(([x, y]) => [x, y, z + h]), color: toit }, ...pts.map(([x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return { verts: [[x, y, z], [u, v, z], [u, v, z + h], [x, y, z + h]], color: mur }; })]);
/* un carré de demi-côté r aux coins coupés de c */
export const octogone = (x, y, r, c) => [[-r + c, -r], [r - c, -r], [r, -r + c], [r, r - c], [r - c, r], [-r + c, r], [-r, r - c], [-r, -r + c]].map(([a, b]) => [x + a, y + b]);
/* Une baie plate posée sur une façade : (x ; y) est au pied, au milieu ; ang : vers où la façade regarde ; w, h : largeur et hauteur ; pointe : 0 en plein cintre, 1 en ogive ; e : de combien elle dépasse du mur */
export function baie(x, y, z, w, h, ang, col, pointe = 1, e = 0.006) {
  const n = [Math.cos(ang), Math.sin(ang)], r = w / 2, g = h - r * (pointe ? 1.15 : 1), A = Array.from({ length: 11 }, (_, k) => { const a = Math.PI * k / 10, u = Math.cos(a); return [u * r, g + (pointe ? r * 1.15 * (1 - Math.abs(u) ** 1.7) : r * Math.sin(a))]; });
  const verts = [[-r, 0], [r, 0], ...A].map(([u, v]) => [x + n[0] * e - n[1] * u, y + n[1] * e + n[0] * u, z + v]); return finalizePart([{ verts, color: col, noEdge: w < 0.12 }], { center: [x - n[0], y - n[1], z + h / 2] });
}
/* un bulbe : une coupole renflée et sa flèche dorée */
export const bulbe = (x, y, z, r, h, col, fleche = 0.2, or = '#e0b040') => [makeLathePart(x, y, z, [[0.86, 0], [0.97, 0.14], [1, 0.28], [0.95, 0.44], [0.8, 0.6], [0.55, 0.76], [0.26, 0.9], [0.06, 1]].map(([a, b]) => [a * r, b * h]), r > 0.3 ? 26 : 12, col, { smooth: true }), ...(fleche ? [makeRodPart([x, y, z + h * 0.98], [x, y, z + h + fleche], Math.max(0.006, r * 0.03), or), makeBallPart(x, y, z + h + fleche * 0.45, Math.max(0.012, r * 0.07), 8, 5, or)] : [])];
/* un petit kiosque : n colonnes, un toit plat et son bulbe */
export const kiosque = (x, y, z, r, h, col, n = 6) => [...Array.from({ length: n }, (_, k) => makeRodPart([x + Math.cos(k / n * TAU) * r, y + Math.sin(k / n * TAU) * r, z], [x + Math.cos(k / n * TAU) * r, y + Math.sin(k / n * TAU) * r, z + h], Math.max(0.01, r * 0.12), col, { sides: 5 })), makeLathePart(x, y, z + h, [[r * 1.35, 0], [r * 1.35, h * 0.12], [r * 1.05, h * 0.2]], 10, col), ...bulbe(x, y, z + h * 1.18, r * 1.05, r * 1.35, col, r * 0.7)];
/* un médaillon : un disque plat posé sur une façade (cadran, rosace) ; (x ; y ; z) est son centre, ang : vers où il regarde, e : de combien il dépasse */
export const medaillon = (x, y, z, r, ang, col, e = 0.006, n = 24) => { const c = Math.cos(ang), s = Math.sin(ang); return finalizePart([{ verts: Array.from({ length: n }, (_, k) => { const t = k / n * TAU, u = Math.cos(t) * r; return [x + c * e - s * u, y + s * e + c * u, z + Math.sin(t) * r]; }), color: col, noEdge: r < 0.2 }], { center: [x - c, y - s, z] }); };
