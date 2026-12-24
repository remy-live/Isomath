/* Île Zéro — l'origine O est au centre (repère décalé : C.math = { ox: 9, oy: 9 }).
   Thèmes : nombres relatifs, quatre quadrants, symétries par rapport aux axes. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBoxPart, makeCylPart, makeGroupPart, makePyramid } from '../geom/primitives.js';
import { gridCity } from '../world/grid-city.js';
import { colCirc, G } from '../world/kit.js';
import { makePath, roundedLoop } from '../world/paths.js';

export default {
  id: 'zero',
  label: 'Île Zéro', icon: '✛', meta: 'Origine O au centre • abscisses et ordonnées relatives', yaw: 0.55, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      spawn: { x: 9, y: 8.3, yaw: 1.57 },
      id: 'zero', seed: 23, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15], ped: { x: [9], y: [9] }, island: true,
      pal: { base: '#f3e6b8', prom: '#e9dcc0' },
      lots: [
        ['house 1 S', 'shop bakery S gable', 'park', 'shop florist S mansard', 'house 3 S', "lm chateaudeau S | Château d'Eau @15,15"],
        ['lm stade S | Stade @3,12', 'lm biblio S | Bibliothèque @6,12', 'shop cafe S mansard', 'shop bookshop S gable', 'lm ecole S | École @12,12', 'house 4 S'],
        ['house 2 E', 'park fountain', 'shop icecream E flat', 'shop grocery W gable', 'park statue', 'house 0 W'],
        ['shop boutique E mansard', 'house 5 N', 'shop pharmacy E flat', 'shop cafe W mansard', 'house 1 N', 'park'],
        ['house 3 N', 'shop grocery N gable', 'park kiosk', 'house 2 N', 'lm theatre N | Théâtre @12,6', 'lm hopital N | Hôpital @15,6'],
        ['park', 'house 4 N', 'lm pagode N | Pagode @9,3', 'shop surf N flat 1', 'house 0 N', 'trees']
      ],
      after(C2) {
        for (const r of [3, 6, 12, 15]) { G.zebra(C2, r, 9, 0.5, 0.42, 0); G.zebra(C2, 9, r, 0.5, 0.42, Math.PI / 2); }
        C2.parts.push(makeGroupPart([makeCylPart(9, 9, 0, 0.3, 0.1, 12, '#d6d3d1', '#e7e5e4'), makeBoxPart(8.88, 8.88, 0.1, 0.24, 0.24, 0.6, '#faf3e4', '#e5dcc9'), makePyramid(9, 9, 0.7, 0.12, 0.12, 0.26, '#d4af37')]));
        colCirc(C2, 9, 9, 0.3); C2.pois.push({ name: 'Borne Zéro O', x: 9, y: 9, z: 1.2, ax: 9, ay: 9 });
      }
    });
    C.math = { ox: 9, oy: 9 };
    const loop = (a, b, ccw) => { const p = roundedLoop([[a, a], [b, a], [b, b], [a, b]], 0.45, 6); return makePath(ccw ? p : p.slice().reverse(), true); };
    C.traffic = [
      { type: 'bus', path: loop(3, 15, true), s: 2, v: 1.0, col: '#1f6feb' }, { type: 'car', path: loop(3, 15, true), s: 20, v: 1.3, col: '#d13448' }, { type: 'scooter', path: loop(3, 15, true), s: 36, v: 1.5, col: '#6d28d9' },
      { type: 'taxi', path: loop(3, 15, false), s: 8, v: 1.25, col: '#facc15' }, { type: 'bike', path: loop(3, 15, false), s: 30, v: 0.85, col: '#16a34a' },
      { type: 'van', path: loop(6, 12, true), s: 3, v: 1.05, col: '#f8fafc' }, { type: 'sport', path: loop(6, 12, false), s: 12, v: 1.5, col: '#0891b2' }, { type: 'icecream', path: loop(6, 12, true), s: 15, v: 0.9, col: '#f472b6' }
    ];
    const sea = roundedLoop([[-1.9, -1.9], [19.9, -1.9], [19.9, 19.9], [-1.9, 19.9]], 2.5, 8);
    C.boats = [{ type: 'mouche', path: makePath(sea, true), s: 5, v: 0.8 }, { type: 'vedette', path: makePath(sea.slice().reverse(), true), s: 30, v: 1.1 }, { type: 'barque', path: makePath(sea, true), s: 50, v: 0.45 }];
    C.clip = [-9, -9, 27, 27];
    C.spots = [
      { x: 9.6, y: 9.6, z: 0.2, icon: '0️⃣', title: 'Borne Zéro', desc: 'Ici, l’abscisse et l’ordonnée valent 0 : c’est l’origine du repère.' },
      { x: 2.3, y: 2.3, z: 0.2, icon: '❄️', title: 'Quartier des négatifs', desc: 'Dans ce coin de l\'île, les deux coordonnées sont négatives.' },
      { x: 15.7, y: 15.7, z: 0.2, icon: '☀️', title: 'Quartier des positifs', desc: 'Dans ce coin de l\'île, les deux coordonnées sont positives.' },
      { x: 9.7, y: 15.2, z: 0.2, icon: '📏', title: 'Axe des ordonnées', desc: 'Sur cette promenade, l’abscisse vaut toujours 0.' }
    ];
    C.seagulls = 4;
    return C;
  },
  quest: {
    title: 'Le Raton des Relatifs', piece: 'la mine de crayon',
    intro: "Sur l'Île Zéro, le point O (0 ; 0) est au centre. À gauche de O, les abscisses sont négatives ; en bas, les ordonnées sont négatives.",
    steps: [
      { lvl: '5e', title: 'Abscisse négative', at: [-3, 3], who: { id: 'biblio', name: 'La bibliothécaire', look: 'biblio', off: [-0.63, 0.63] },
        clue: "Va au carrefour de la Bibliothèque : le point (−3 ; 3).",
        hint: "L'abscisse −3 est à 3 carreaux à gauche de O. L'ordonnée 3 est à 3 carreaux au-dessus.",
        found: "« Il a lu un livre sur les symétries, puis il est parti juste en face. »" },
      { lvl: '5e', title: "Miroir sur l'axe des ordonnées", at: [3, 3], who: { id: 'maitre', name: "Le maître d'école", look: 'maitre', off: [0.63, 0.63] },
        clue: "Trouve le symétrique du point (−3 ; 3) par rapport à l'axe bleu, celui des ordonnées.",
        hint: "L'ordonnée ne change pas. L'abscisse devient son opposé.",
        found: "« Je l'ai vu ! Il est reparti en face, de l'autre côté de l'axe rouge. »",
        proof: [['axis', [0, -8.5], [0, 8.5]], ['seg', [-3, 3], [3, 3]], ['pt', [-3, 3], '(−3 ; 3)'], ['pt', [3, 3], '(3 ; 3)']] },
      { lvl: '5e', title: "Miroir sur l'axe des abscisses", at: [3, -3],
        clue: "Trouve le symétrique du point (3 ; 3) par rapport à l'axe rouge, celui des abscisses.",
        hint: "Cette fois, l'abscisse ne change pas. L'ordonnée devient son opposé.",
        trace: 'papier', found: "Un papier froissé : « J'ajoute −9 à mon abscisse et 6 à mon ordonnée. »",
        proof: [['axis', [-8.5, 0], [8.5, 0]], ['seg', [3, 3], [3, -3]], ['pt', [3, 3], '(3 ; 3)'], ['pt', [3, -3], '(3 ; −3)']] },
      { lvl: '5e', title: 'Additionner des relatifs', at: [-6, 3], who: { id: 'arbitre', name: "L'arbitre du Stade", look: 'arbitre', off: [-0.63, 0.63] },
        clue: "Il était en (3 ; −3). Il ajoute −9 à son abscisse et 6 à son ordonnée. Où est-il ?",
        hint: "Abscisse : 3 + (−9). Ordonnée : (−3) + 6.",
        found: "« Il vient de filer vers le point opposé à celui d'ici ! »",
        quiz: { q: 'Sur la rue y = 3, quelle distance sépare les points (−6 ; 3) et (6 ; 3) ?', opts: ['0 m', '600 m', '1 200 m', '3 600 m'], ok: 2, why: '6 − (−6) = 12 carreaux, soit 1 200 m.' },
        proof: [['seg', [3, -3], [-6, -3], 1], ['seg', [-6, -3], [-6, 3], 1], ['pt', [3, -3], '(3 ; −3)'], ['pt', [-6, 3], '(−6 ; 3)']] },
      { lvl: '5e', title: 'Le chat du pêcheur', at: [-3, 0], who: { id: 'livr', name: 'Le pêcheur', look: 'pecheur', off: [0.5, 0] },
        deliver: { item: { name: 'le chat du pêcheur', kind: 'cat', col: '#94a3b8', col2: '#475569' }, spots: [[4, 0], [3, -4], [6, -4]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien était au symétrique du point (−4 ; 0) par rapport à l'origine. »` },
        clue: "Le chat du pêcheur est au symétrique de (−4 ; 0) par rapport à O. Rapporte-le au pêcheur, près de (−3 ; 0).",
        hint: "Par rapport à O, les deux nombres deviennent leurs opposés. L'opposé de −4, c'est 4.",
        found: "« Sardine ! Merci. Il a vu une barque filer vers l'autre rive. »",
        proof: [['pt', [4, 0], 'le bon'], ['pt', [-3, 0], '']] },
      { lvl: '5e', title: 'Les opposés', at: [6, -3], who: { id: 'raton', ...THIEF('Le Raton Relatif', '#9ca3af', '#e5e7eb'), off: [0.63, -0.63] },
        clue: "Trouve le point dont l'abscisse et l'ordonnée sont les opposées de celles de (−6 ; 3).",
        hint: "L'opposé de −6 est 6. L'opposé de 3 est −3.",
        found: "Le Raton Relatif ! « Moins par moins… je m'y perds moi-même. Voilà la mine du Compas ! »",
        proof: [['seg', [-6, 3], [6, -3]], ['pt', [-6, 3], '(−6 ; 3)'], ['pt', [0, 0], 'O'], ['pt', [6, -3], '(6 ; −3)']] }
    ]
  
  }
};
