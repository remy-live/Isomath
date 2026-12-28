/* Les lieux emblématiques du monde (la Tour Eiffel…) : une plaque y donne les vrais nombres du monument, et l'on s'en sert pour calculer le reste. */
import { makeBallPart, makeBoxPart, makeRodPart, makeRotZBox } from '../geom/primitives.js';

const BRONZE = '#a16207', PIERRE = '#d6d3d1';
/* La plaque : un pupitre de pierre et sa feuille de bronze, tournée vers l'allée (du côté des petites ordonnées).
   o : x, y (le pupitre), name, text (ce qu'on en dit la première fois), rows ([[ce que c'est, le nombre], …]), source.
   Une étape qui s'en sert porte see: 'plaque' : la bulle propose alors de la lire (game/bulle.js). */
export function plaque(C, L, o) {
  const X = L.X(o.x), Y = L.Y(o.y), html = `<table class="dlg-table plaque">${o.rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>${o.source ? `<small class="plaque-source">${o.source}</small>` : ''}`;
  C.parts.push(makeBoxPart(X - 0.34, Y - 0.12, 0, 0.68, 0.3, 0.42, PIERRE, PIERRE), makeBoxPart(X - 0.4, Y - 0.18, 0, 0.8, 0.42, 0.07, '#a8a29e', '#a8a29e'), makeRotZBox(X, Y + 0.02, 0.42, 0.74, 0.34, 0.05, 0, '#78716c', BRONZE), makeBoxPart(X - 0.32, Y - 0.1, 0.47, 0.64, 0.24, 0.012, '#eab308', '#facc15', { includeBottom: true }),
    ...[0, 1, 2, 3].map(k => makeRodPart([X - 0.26, Y + 0.09 - k * 0.055, 0.487], [X + (k % 2 ? 0.14 : 0.24), Y + 0.09 - k * 0.055, 0.487], 0.007, '#713f12')), ...[[-0.33, -0.11], [0.33, -0.11], [-0.33, 0.15], [0.33, 0.15]].map(([a, b]) => makeBallPart(X + a, Y + b, 0.478, 0.017, 6, 4, '#713f12')));
  L.solidRect(o.x, o.y, 0.76, 0.4);
  return L.gadget({ id: 'plaque', x: o.x, y: o.y - 0.7, at: [o.x, o.y, 0.95], r: 0.5, name: o.name, verb: 'Lire', icon: '📜', dur: 0.8, text: o.text, figure: html, again: o.again || 'Les vrais nombres du monument.' });
}
