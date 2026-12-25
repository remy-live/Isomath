/* La cabine d'un ascenseur (game/etages.js) : boiseries, miroir, banquette, appliques, tableau de boutons ; et ses portes vitrées, qui coulissent.
   Tout est centré en (0 ; 0), le sol à la hauteur 0 ; w : la largeur, d : la profondeur. L'entrée est du côté des petites ordonnées ; ce côté et la gauche sont vitrés, bas, pour voir dedans. */
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';

const OR = '#d9b13b', OR2 = '#f3d36b', BOIS = '#8a5a33', BOIS2 = '#a8703d', VELOURS = '#9f1239', MIROIR = '#cfe8f5', HT = 1.0;
const boite = (x, y, z, w, d, h, col, top = col, o) => makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, col, top, { includeBottom: z > 0.05, ...o });

export function cabineParts(w, d) {
  const iw = w - 0.08, id = d - 0.06, X = iw / 2, Y = id / 2, P = [];
  P.push(boite(0, 0, 0, iw, id, 0.03, BOIS, '#6b4426'), boite(0, 0, 0.03, iw - 0.16, id - 0.16, 0.006, OR, OR), boite(0, 0, 0.036, iw - 0.24, id - 0.24, 0.006, VELOURS, VELOURS));   /* le plancher et son tapis bordé d'or */
  /* le fond : trois panneaux de bois, un grand miroir ; à droite : les boiseries et le tableau de boutons */
  P.push(boite(0, Y - 0.02, 0.03, iw, 0.04, HT - 0.03, BOIS, OR), boite(X - 0.02, -0.02, 0.03, 0.04, id - 0.04, HT - 0.03, BOIS, OR));
  for (const x of [-0.47, 0.47]) P.push(boite(x * w / 1.5, Y - 0.045, 0.1, 0.3, 0.012, 0.76, BOIS2));
  P.push(boite(0, Y - 0.046, 0.26, 0.56, 0.014, 0.6, OR), boite(0, Y - 0.056, 0.3, 0.48, 0.012, 0.52, MIROIR));
  for (const y of [-0.3, 0.26]) P.push(boite(X - 0.045, y, 0.1, 0.012, 0.32, 0.76, BOIS2));
  P.push(boite(X - 0.056, -0.3, 0.3, 0.014, 0.24, 0.44, OR2)); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) P.push(makeBallPart(X - 0.066, -0.35 + j * 0.1, 0.4 + i * 0.11, 0.028, 7, 4, i === 1 && j ? '#16a34a' : '#fffaf0'));
  /* la rampe, les deux appliques, le toit réduit à sa corniche : on voit dedans */
  P.push(makeRodPart([-X + 0.05, Y - 0.1, 0.22], [X - 0.1, Y - 0.1, 0.22], 0.014, OR), makeRodPart([X - 0.1, Y - 0.1, 0.22], [X - 0.1, -Y + 0.62, 0.22], 0.014, OR));
  for (const x of [-0.36, 0.36]) P.push(makeConePart(x, Y - 0.09, 0.8, 0.03, 0.05, 8, OR), makeBallPart(x, Y - 0.09, 0.88, 0.045, 8, 5, '#fef3c7'));
  /* la gauche : une vitre basse, sa main courante ; quatre montants et leurs boules */
  P.push(boite(-X + 0.015, 0, 0.03, 0.02, id - 0.06, 0.4, '#bfe3f2', '#bfe3f2', { alpha: 0.38 }), boite(-X + 0.015, 0, 0.43, 0.035, id - 0.02, 0.03, OR));
  for (const [x, y] of [[-X, -Y], [X, -Y], [-X, Y], [X, Y]]) P.push(makeCylPart(x, y, 0, 0.032, HT + 0.02, 8, OR, OR2, { smooth: true }), makeBallPart(x, y, HT + 0.05, 0.045, 8, 5, OR2));
  /* une banquette de velours au fond à gauche */
  P.push(makeBlobPart(-X + 0.3, Y - 0.2, 0.2, 0.22, 0.12, 0.055, 10, 4, '#be123c'), ...[-0.14, 0.14].map(x => boite(-X + 0.3 + x, Y - 0.2, 0.03, 0.035, 0.14, 0.13, BOIS)));
  /* au-dessus du miroir : l'enseigne, une flèche vers le haut, une vers le bas */
  P.push(boite(0, Y - 0.02, HT, 0.5, 0.05, 0.2, '#14532d', OR), makeConePart(-0.1, Y - 0.055, HT + 0.05, 0.05, 0.1, 4, '#86efac'), makeConePart(0.1, Y - 0.055, HT + 0.15, 0.05, -0.1, 4, '#86efac'));
  return P;
}

/* un battant : une vitre dans un cadre doré, large de la moitié de l'entrée */
export const porteParts = w => [boite(0, 0, 0.05, w / 2 - 0.07, 0.014, 0.74, '#bfe3f2', '#bfe3f2', { alpha: 0.34 }), ...[-1, 1].map(s => boite(s * (w / 4 - 0.03), 0, 0.02, 0.03, 0.028, 0.8, OR)), boite(0, 0, 0.02, w / 2 - 0.09, 0.028, 0.035, OR), boite(0, 0, 0.785, w / 2 - 0.09, 0.028, 0.035, OR2)];
