/* Butte-Carrée — la ville en pyramide : trois étages carrés emboîtés, reliés par six escaliers, pas de voitures.
   Rez-de-chaussée : toute la carte (altitude 0 m) ; premier étage : abscisses et ordonnées de 4 à 14 (12 m) ; sommet : de 7 à 11 (24 m).
   Escaliers vers le premier étage au milieu des quatre côtés ; vers le sommet à gauche et à droite. L'Observatoire a une porte (épreuve).
   La ville a deux axes de symétrie (abscisse 9, ordonnée 9) et un centre (9 ; 9).
   Thèmes (5e) : symétrie axiale et centrale, déplacement, centre d'un carré, périmètre, altitudes (nombres relatifs). */
import { fmtCoord, GRID } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { POSTERS } from '../game/posters.js';
import { G, newCity, PROP } from '../world/kit.js';
import { buildStairs, parapet, stairZ, terraceHall, terraceHouse } from '../world/terraces.js';

const H = 0.6;                                                          /* hauteur d'un étage */
const SQ = [[0, GRID], [4, 14], [7, 11]];                               /* les trois carrés emboîtés */
const STAIRS = [
  { x: 9, y: 3.5, L: 0, up: [0, 1], name: 'Escalier du bas' }, { x: 9, y: 14.5, L: 0, up: [0, -1], name: 'Escalier du haut' },
  { x: 3.5, y: 9, L: 0, up: [1, 0], name: 'Escalier de gauche' }, { x: 14.5, y: 9, L: 0, up: [-1, 0], name: 'Escalier de droite' },
  { x: 6.5, y: 9, L: 1, up: [1, 0], name: 'Vers le sommet' }, { x: 11.5, y: 9, L: 1, up: [-1, 0], name: 'Vers le sommet' }
];
const inSq = (L, x, y) => x >= SQ[L][0] && x <= SQ[L][1] && y >= SQ[L][0] && y <= SQ[L][1];
const level = (x, y) => (inSq(2, x, y) ? 2 : inSq(1, x, y) ? 1 : 0);

export default {
  id: 'butte',
  label: 'Butte-Carrée', icon: '🔺', meta: '1 carreau = 100 m • 3 étages : 0 m, 12 m, 24 m', yaw: 0.7, pitch: 0.8, showGrid: true, showAxes: true,
  build() {
    const C = newCity('butte'); C.terraced = true;
    C.zAt = (x, y) => { for (const s of STAIRS) { const z = stairZ(s, x, y, H); if (z !== null) return z; } return level(x, y) * H; };
    C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > GRID - 0.06 || y > GRID - 0.06;
    C.roadAt = () => 0;
    /* --- le socle, puis chaque étage : son dallage, ses quatre murs, son parapet ouvert devant les escaliers --- */
    const PAVE = ['#dfe8d2', '#e9e2d3', '#efe9dc'], WALL = '#c4b8a4';
    const wall = (ax, ay, bx, by, z0, z1, col) => G.quad(C, [ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1], col);
    const ring = (a, b, z0, z1, c1, c2) => { wall(a, a, b, a, z0, z1, c1); wall(b, a, b, b, z0, z1, c2); wall(b, b, a, b, z0, z1, c1); wall(a, b, a, a, z0, z1, c2); };
    ring(0, GRID, -0.88, 0, '#7c8b9c', '#64748b');
    for (let L = 0; L < 3; L++) {
      const [a, b] = SQ[L], z = L * H;
      G.rect(C, a, a, b, b, z, PAVE[L]);
      if (!L) continue;
      ring(a, b, z - H, z, WALL, '#b5a892');
      /* un côté n'est ouvert que devant un escalier qui y arrive : il monte vers ce côté, depuis l'étage du dessous */
      const cuts = (ux, uy) => STAIRS.filter(s => s.L === L - 1 && s.up[0] === ux && s.up[1] === uy).map(s => (ux ? s.y : s.x));
      parapet(C, true, a, a, b, z, cuts(0, 1), 1); parapet(C, true, b, a, b, z, cuts(0, -1), -1);
      parapet(C, false, a, a, b, z, cuts(1, 0), 1); parapet(C, false, b, a, b, z, cuts(-1, 0), -1);
    }
    /* une allée claire autour du rez-de-chaussée, une place dallée au sommet */
    G.rect(C, 1.5, 1.5, GRID - 1.5, 2.5, 0.003, '#efe9dc'); G.rect(C, 1.5, GRID - 2.5, GRID - 1.5, GRID - 1.5, 0.003, '#efe9dc');
    G.rect(C, 1.5, 2.5, 2.5, GRID - 2.5, 0.003, '#efe9dc'); G.rect(C, GRID - 2.5, 2.5, GRID - 1.5, GRID - 2.5, 0.003, '#efe9dc');
    G.rect(C, 7.6, 7.6, 10.4, 9.4, 2 * H + 0.003, '#f6f1e6');
    buildStairs(C, STAIRS, H);
    /* --- bâtiments (porte tournée vers les ordonnées décroissantes) --- */
    const house = (x, y, style) => terraceHouse(C, x, y, level(x, y) * H, style);
    for (const [x, y, st] of [[5.5, 0.9, 3], [12.5, 0.9, 1], [0.9, 6.5, 5], [17.1, 12, 2], [5.5, 17, 4], [12.5, 17, 0], [0.9, 12.5, 1], [17.1, 5.5, 3]]) house(x, y, st);
    for (const [x, y, st] of [[5.1, 5, 4], [12.9, 5, 1], [12.6, 13.1, 5]]) house(x, y, st);
    terraceHall(C, 5.4, 13.2, H, 2, 'Horlogerie de la Butte', 'horloger', 5, 12);
    terraceHall(C, 9, 10.2, 2 * H, 0, 'Observatoire', 'observatoire', 9, 9);
    /* --- mobilier et végétation (les objets posés au sol restent au rez-de-chaussée) --- */
    PROP.stall(C, 6.5, 2.9, 0, '#d13448', '#ffffff', 'fruits'); PROP.bench(C, 11.5, 1.2, 0); PROP.board(C, 14.6, 1.1, 0, POSTERS.find(p => p.id === 'course'));
    PROP.clock(C, 10.6, 2.6, 0); PROP.well(C, 1.2, 9.6); PROP.bench(C, 7.4, 16.8, 0);
    PROP.fountain(C, 9, 5.6, 0.36, H); PROP.fountain(C, 9, 12.4, 0.36, H);
    for (const [x, y, k] of [[1, 1, 'round'], [17, 1, 'pine'], [1, 17, 'pine'], [17, 17, 'round'], [3, 5, 'round'], [15, 4.6, 'pine'], [3, 13.4, 'pine'], [15, 14, 'round'], [8, 0.8, 'round'], [10.4, 17.2, 'pine'], [0.8, 3.4, 'pine'], [17.2, 8.2, 'round'],
      [4.6, 7.6, 'pine'], [4.6, 10.6, 'round'], [13.4, 7.6, 'round'], [13.4, 10.6, 'pine'], [7.4, 4.6, 'round'], [10.6, 13.4, 'round'], [7.5, 10.5, 'pine'], [10.5, 7.5, 'round']]) PROP.tree(C, x, y, k, undefined, level(x, y) * H);
    for (const [x, y] of [[8.3, 2.7], [9.7, 15.3], [2.7, 9.7], [15.3, 8.3], [2, 3], [16, 15], [3, 16], [15, 2.6], [5, 8.3], [13, 9.7], [7.5, 5], [10.5, 13], [7.5, 8.2], [10.5, 9.8]]) PROP.lamp(C, x, y, level(x, y) * H);
    C.wander = [[2, 4], [7, 2], [11, 2.2], [16, 4], [2, 14], [7, 16], [11, 15.8], [16, 13], [2.2, 8], [15.8, 10.4], [5, 7], [5, 11], [8, 5], [10, 5.2], [13, 8], [13, 11.6], [8, 13], [10.4, 12.6], [8.2, 8], [9.8, 8.4]].map(([x, y]) => ({ x, y }));
    C.nWalkers = 10;
    C.spots = [
      { x: 9, y: 3.5, z: H + 0.6, icon: '🔢', title: 'Le compteur de marches', desc: 'Soixante marches de 20 cm pour chaque étage : 12 m de montée à chaque fois.' },
      { x: 9, y: 5.6, z: H + 0.9, icon: '⛲', title: 'Les deux fontaines', desc: "Elles sont symétriques l'une de l'autre par rapport au centre de la ville." },
      { x: 10.2, y: 7.8, z: 2 * H + 0.4, icon: '🔭', title: 'Le sommet', desc: 'À 24 m, on voit que la ville est faite de trois carrés : 18, 10 et 4 carreaux de côté.' }
    ];
    C.spawn = { x: 2.6, y: 1.5, yaw: 1.2 };
    return C;
  },
  quest: {
    title: 'Le Sommet des Trois Carrés', piece: 'la bague striée',
    intro: "Butte-Carrée est une pyramide de trois carrés : le rez-de-chaussée (altitude 0 m), le premier étage (12 m) et le sommet (24 m). Tout y est symétrique… ce qui devrait t'aider. Un morceau du Compas d'Or est caché ici, et l'Observatoire a une porte 🚪 : entre, une épreuve t'attend !",
    steps: [
      { lvl: '6e', title: 'Le guide', at: [2, 2], who: { id: 'guide', name: 'Le guide', look: 'chef', off: [-0.6, -0.6] },
        clue: "Le guide de la Butte t'attend au rez-de-chaussée, au point (2 ; 2).",
        hint: "Abscisse 2 sur l'axe rouge, ordonnée 2 sur l'axe bleu : tout près de toi.",
        found: "« Ici, tout est symétrique ! Le voleur le sait : il a couru jusqu'au symétrique de ce point par rapport à la droite d'abscisse 9, celle du grand escalier. »" },
      { lvl: '5e', title: "De l'autre côté de l'escalier", at: [16, 2],
        clue: "Le voleur a couru jusqu'au symétrique du point (2 ; 2) par rapport à la droite d'abscisse 9.",
        hint: "(2 ; 2) est à 7 carreaux de la droite d'abscisse 9. Son symétrique est à 7 carreaux de l'autre côté, avec la même ordonnée.",
        trace: 'craie', found: "Une trace de craie ! 9 + 7 = 16 : le point (16 ; 2).",
        quiz: { q: "Le premier étage est un carré de 10 carreaux de côté. Rappel : 1 carreau = 100 m. Quel est son périmètre ?", opts: ['4 000 m', '1 000 m', '400 m', '10 000 m'], ok: 0, why: 'Un côté : 10 × 100 m = 1 000 m. Périmètre : 4 × 1 000 m = 4 000 m.' },
        proof: [['axis', [9, 0], [9, 18]], ['seg', [2, 2], [16, 2], 1], ['pt', [2, 2], ''], ['pt', [16, 2], 'symétrique']] },
      { lvl: '5e', title: 'Au premier étage', at: [12, 12], who: { id: 'jardiniere', name: 'La jardinière', look: 'fleuriste', off: [0.6, -0.6] },
        clue: "Depuis (16 ; 2), le voleur a fait ce déplacement : abscisse −4, ordonnée +10. Il faudra monter un escalier.",
        hint: "Abscisse : 16 − 4. Ordonnée : 2 + 10. Les escaliers vers le premier étage sont au milieu de chaque côté.",
        found: "« Il est passé par ici ! » 16 − 4 = 12 et 2 + 10 = 12 : le point (12 ; 12). « Il a fait peur au chat du jardinier, qui s'est sauvé. »",
        proof: [['vec', [16, 2], [12, 2]], ['vec', [12, 2], [12, 12]], ['pt', [16, 2], 'départ'], ['pt', [12, 12], 'arrivée']] },
      { lvl: '5e', title: 'Le chat du jardinier', at: [6, 12], who: { id: 'livr', name: 'Le jardinier', look: 'pecheur', off: [0.5, 0] },
        deliver: { item: { name: 'le chat du jardinier', kind: 'cat', col: '#9ca3af', col2: '#e5e7eb' }, spots: [[12, 6], [6, 6], [13, 9]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (6 ; 12), par rapport au centre de la ville, (9 ; 9). »` },
        clue: "Trois chats gris se promènent au premier étage. Celui du jardinier est au symétrique du point (6 ; 12) par rapport au centre de la ville, (9 ; 9). Va le chercher (Espace) et ramène-le au jardinier, en (6 ; 12).",
        hint: "De (6 ; 12) à (9 ; 9) : +3 en abscisse, −3 en ordonnée. Refais le même déplacement à partir de (9 ; 9).",
        found: "« Nuage ! » Il était bien en (12 ; 6) : 9 + 3 = 12 et 9 − 3 = 6. « Le voleur ? Il est monté tout en haut. »",
        proof: [['seg', [6, 12], [12, 6]], ['pt', [6, 12], ''], ['pt', [9, 9], 'centre'], ['pt', [12, 6], 'le bon']] },
      { lvl: '5e', title: 'Au sommet', at: [9, 9],
        clue: "Le voleur s'est arrêté au point situé à égale distance des quatre coins du premier étage : (4 ; 4), (14 ; 4), (14 ; 14) et (4 ; 14).",
        hint: "C'est le centre du carré : le milieu d'une diagonale. (4 + 14) ÷ 2 pour l'abscisse comme pour l'ordonnée.",
        trace: 'pattes', found: "Te voilà au sommet, devant l'Observatoire : (4 + 14) ÷ 2 = 9, le point (9 ; 9). Mais le voleur est déjà reparti : il ne reste que des traces de pattes…",
        quiz: { q: "Tu es au sommet, à l'altitude 24 m. Le voleur a une cachette dans une cave, à l'altitude −6 m. Quel est l'écart d'altitude ?", opts: ['30 m', '18 m', '24 m', '−30 m'], ok: 0, why: '24 − (−6) = 24 + 6 = 30 m.' },
        proof: [['seg', [4, 4], [14, 14], 1], ['seg', [14, 4], [4, 14], 1], ['pt', [4, 4], ''], ['pt', [14, 14], ''], ['pt', [9, 9], 'centre']] },
      { lvl: '5e', title: 'Tout en bas', at: [2, 16], who: { id: 'chatbutte', ...THIEF('Le Chat Sommet', '#57534e', '#292524'), off: [-0.6, 0.6] },
        clue: "Il est redescendu au rez-de-chaussée ! Il se cache au symétrique du point (16 ; 2) par rapport au centre de la ville, (9 ; 9).",
        hint: "De (16 ; 2) à (9 ; 9) : −7 en abscisse, +7 en ordonnée. Refais le même déplacement à partir de (9 ; 9).",
        found: "Le Chat Sommet ! « Miaou… Trois carrés, six escaliers, et tu m'as retrouvé. » 9 − 7 = 2 et 9 + 7 = 16. « Tiens, la bague striée du Compas. »",
        proof: [['seg', [16, 2], [2, 16]], ['pt', [16, 2], ''], ['pt', [9, 9], 'centre'], ['pt', [2, 16], 'symétrique']] }
    ]
  }
};
