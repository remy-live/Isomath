/* Mont-Gradin — la ville en terrasses : trois niveaux reliés par des escaliers, pas de voitures.
   Terrasse du bas : ordonnées de 0 à 6 (altitude 0 m) ; du milieu : de 6 à 12 (12 m) ; du haut : de 12 à 18 (24 m).
   Escaliers (60 marches de 20 cm) : abscisses 3, 9 et 15 entre le bas et le milieu ; 6 et 12 entre le milieu et le haut.
   Quatre bâtiments ont une porte et une épreuve (C.doors, game/trials.js).
   Thèmes : repérage, milieu, symétries, nombres relatifs (altitudes), proportionnalité (marches). */
import { fmtCoord, GRID } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { POSTERS } from '../game/posters.js';
import { makeClassicHouse } from '../geom/buildings.js';
import { makeBoxPart, makeGroupPart } from '../geom/primitives.js';
import { placeParts } from '../render/gl.js';
import { colRect, G, HOUSE_STYLES, newCity, PROP } from '../world/kit.js';

const H = 0.6;                                                          /* hauteur d'une terrasse */
const STAIRS = [{ x: 3, y0: 5, L: 0 }, { x: 9, y0: 5, L: 0 }, { x: 15, y0: 5, L: 0 }, { x: 6, y0: 11, L: 1 }, { x: 12, y0: 11, L: 1 }];
const STEPS = 6;

export default {
  id: 'gradin',
  label: 'Mont-Gradin', icon: '⛰', meta: '1 carreau = 100 m • 3 terrasses : 0 m, 12 m, 24 m', yaw: 0.7, pitch: 0.8, showGrid: true, showAxes: true,
  build() {
    const C = newCity('gradin'); C.terraced = true;
    const level = y => (y >= 12 ? 2 : y >= 6 ? 1 : 0);
    C.zAt = (x, y) => {
      for (const s of STAIRS) if (Math.abs(x - s.x) <= 0.5 && y >= s.y0 && y < s.y0 + 1) return s.L * H + (Math.floor((y - s.y0) * STEPS) + 1) / STEPS * H;
      return level(y) * H;
    };
    C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > GRID - 0.06 || y > GRID - 0.06;
    C.roadAt = () => 0;
    /* --- les trois terrasses, leurs murs de soutènement et le socle --- */
    const PAVE = ['#e9e2d3', '#e3dccb', '#ddd5c2'], WALL = '#c4b8a4';
    for (let L = 0; L < 3; L++) G.rect(C, 0, L * 6, GRID, L * 6 + 6, L * H, PAVE[L]);
    for (let L = 1; L < 3; L++) G.quad(C, [0, L * 6, (L - 1) * H], [GRID, L * 6, (L - 1) * H], [GRID, L * 6, L * H], [0, L * 6, L * H], WALL);
    const side = (ax, ay, bx, by, zt, col) => G.quad(C, [ax, ay, zt], [bx, by, zt], [bx, by, -0.88], [ax, ay, -0.88], col);
    side(0, 0, GRID, 0, 0, '#7c8b9c'); side(GRID, GRID, 0, GRID, 2 * H, '#7c8b9c');
    for (let L = 0; L < 3; L++) for (const x of [0, GRID]) side(x, L * 6, x, L * 6 + 6, L * H, '#64748b');
    /* une allée plus claire au milieu de chaque terrasse, et un parterre d'herbe au fond */
    for (let L = 0; L < 3; L++) { G.rect(C, 0.4, L * 6 + 2.5, GRID - 0.4, L * 6 + 3.5, L * H + 0.003, '#efe9dc'); if (L < 2) G.rect(C, 0.4, L * 6 + 0.4, GRID - 0.4, L * 6 + 1.4, L * H + 0.003, '#d3e6c6'); }
    /* --- escaliers : six marches, deux rampes --- */
    for (const s of STAIRS) {
      const z0 = s.L * H;
      for (let i = 0; i < STEPS; i++) C.parts.push(makeBoxPart(s.x - 0.5, s.y0 + i / STEPS, z0, 1, 1 / STEPS, (i + 1) / STEPS * H, i % 2 ? '#d6cfc2' : '#cfc7b8', '#ebe5d8'));
      for (const d of [-0.56, 0.56]) { C.parts.push(makeBoxPart(s.x + d - 0.05, s.y0, z0, 0.1, 1, H + 0.16, '#b9ad98', '#d6cfc2')); colRect(C, s.x + d, s.y0 + 0.5, 0.1, 1); }
      C.labels.push({ name: `Escalier ${s.x}`, x: s.x, y: s.y0 + 0.5, z: z0 + H + 0.5, small: true });
    }
    /* --- parapets en haut de chaque mur, ouverts devant les escaliers --- */
    for (let L = 1; L < 3; L++) {
      const cuts = STAIRS.filter(s => s.L === L - 1).map(s => s.x).sort((a, b) => a - b), xs = [0, ...cuts.flatMap(x => [x - 0.5, x + 0.5]), GRID];
      for (let k = 0; k < xs.length; k += 2) { const a = xs[k], b = xs[k + 1]; C.parts.push(makeBoxPart(a, L * 6 - 0.04, L * H, b - a, 0.14, 0.14, WALL, '#d6cfc2')); colRect(C, (a + b) / 2, L * 6 + 0.03, b - a, 0.14); }
    }
    /* --- bâtiments (porte tournée vers le bas de la ville) --- */
    const house = (x, y, style, w = 1.3, d = 1.1) => {
      const s = HOUSE_STYLES[style % HOUSE_STYLES.length], g = makeClassicHouse(0, 0, w, d, s[4], s[0], s[1], s[2], s[3], 0);
      C.parts.push(makeGroupPart(placeParts([g], x, y, Math.PI, 1, level(y) * H))); colRect(C, x, y, w + 0.06, d + 0.06);
    };
    /* un bâtiment nommé, avec une porte où l'on entre pour une épreuve */
    const hall = (x, y, style, name, trial, ax, ay) => {
      house(x, y, style, 1.6, 1.2);
      C.pois.push({ name, x, y, z: level(y) * H + 1.9, ax, ay });
      C.doors.push({ x: x - 0.37, y: y - 0.85, name, trial });
    };
    C.doors = [];
    hall(6, 4.2, 4, 'Atelier du géomètre', 'atelier', 6, 3); house(12, 4.2, 1); house(1.6, 1.4, 3);
    hall(9, 10.3, 0, 'Bibliothèque', 'biblio', 9, 9); hall(14, 10.3, 2, 'Horlogerie', 'horloger', 14, 9); house(3.4, 10.3, 5); house(16.6, 7.6, 1);
    hall(9, 16.3, 0, 'Salle du Trésor', 'tresor', 9, 15); house(4, 16.3, 3); house(14, 16.3, 5); house(16.6, 13.6, 2);
    /* --- mobilier et végétation (les objets posés au sol restent sur la terrasse du bas) --- */
    PROP.stall(C, 15.2, 1.2, 0, '#d13448', '#ffffff', 'fruits'); PROP.stall(C, 13.4, 1.2, 0, '#16a34a', '#fefce8', 'flowers');
    PROP.bench(C, 9, 0.9, 0); PROP.board(C, 4.2, 0.9, 0, POSTERS.find(p => p.id === 'course')); PROP.clock(C, 10.6, 3, 0); PROP.well(C, 16.4, 4.3);
    PROP.fountain(C, 5, 8, 0.4, H); PROP.fountain(C, 15.4, 15, 0.34, 2 * H);
    for (const [x, y, k] of [[1, 3.2, 'round'], [17, 2.6, 'pine'], [8, 4.4, 'round'], [10.6, 4.6, 'pine'], [1.2, 8.6, 'pine'], [7, 10.6, 'round'], [11.6, 7.2, 'round'], [17, 10.2, 'round'], [1.4, 15, 'round'], [6.4, 16.8, 'pine'], [11.6, 16.8, 'round'], [17, 16.6, 'pine'], [2.4, 13.2, 'round']]) PROP.tree(C, x, y, k, undefined, level(y) * H);
    for (const [x, y] of [[4.3, 5.3], [10.3, 5.3], [13.7, 5.3], [4.7, 11.3], [13.3, 11.3], [2, 7], [16, 9], [3, 14], [15, 13], [7, 2], [12, 2]]) PROP.lamp(C, x, y, level(y) * H);
    C.wander = [[2, 2], [7, 3], [11, 3], [16, 3], [3, 4.2], [15, 4.4], [2, 8], [7, 8.5], [11, 8.5], [16, 8.6], [9, 7.2], [6, 10], [12, 9.6], [2, 14], [7, 14], [11, 14], [16, 15.5], [5, 13], [13, 13]].map(([x, y]) => ({ x, y }));
    C.nWalkers = 10;
    C.spots = [
      { x: 9, y: 5.5, z: H + 0.6, icon: '🧮', title: 'Le compteur de marches', desc: 'Un enfant compte : « 58, 59, 60 ! » Soixante marches de 20 cm : 12 m de montée.' },
      { x: 5, y: 8, z: H + 0.9, icon: '⛲', title: 'La fontaine de la terrasse', desc: "L'eau tombe de la terrasse du haut : 12 m de chute." },
      { x: 16.5, y: 16.9, z: 2 * H + 0.4, icon: '🔭', title: 'Le belvédère', desc: 'De la terrasse du haut, à 24 m, on voit toute la ville… et les deux étages du dessous.' }
    ];
    C.spawn = { x: 9, y: 1.6, yaw: 1.57 };
    return C;
  },
  quest: {
    title: 'Les Marches du Trésor', piece: 'la vis centrale',
    intro: "Mont-Gradin est bâtie sur trois terrasses : celle du bas (altitude 0 m), celle du milieu (12 m) et celle du haut (24 m). Des escaliers de 60 marches les relient. Un morceau du Compas d'Or est caché ici… Et dans cette ville, certains bâtiments ont une porte 🚪 : entre, une épreuve t'attend !",
    steps: [
      { lvl: '6e', title: 'La marchande du bas', at: [3, 3], who: { id: 'marchande', name: 'La marchande', look: 'fleuriste', off: [-0.6, -0.6] },
        clue: "Commence par la terrasse du bas : la marchande t'attend au point (3 ; 3).",
        hint: "Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu. Tu es déjà sur la bonne terrasse.",
        found: "« Le voleur est monté par l'escalier ! Il allait vers la Bibliothèque : elle est au milieu du segment qui relie mon étal (3 ; 3) au point (15 ; 15). »" },
      { lvl: '5e', title: 'Au milieu de la ville', at: [9, 9],
        clue: "La Bibliothèque est devant le milieu du segment qui relie (3 ; 3) et (15 ; 15). Va à ce milieu : il faudra monter un escalier.",
        hint: "Milieu : (3 + 15) ÷ 2 pour l'abscisse, (3 + 15) ÷ 2 pour l'ordonnée. Les escaliers vers la terrasse du milieu sont aux abscisses 3, 9 et 15.",
        found: "Te voilà devant la Bibliothèque, sur la terrasse du milieu : ((3 + 15) ÷ 2 ; (3 + 15) ÷ 2) = (9 ; 9).",
        quiz: { q: "Tu viens de monter un escalier de 60 marches de 20 cm chacune. De combien de mètres es-tu monté ?", opts: ['12 m', '120 m', '1,2 m', '80 m'], ok: 0, why: '60 × 20 cm = 1 200 cm, soit 12 m.' },
        proof: [['seg', [3, 3], [15, 15]], ['pt', [3, 3], ''], ['pt', [15, 15], ''], ['pt', [9, 9], 'milieu']] },
      { lvl: '6e', title: "L'horloger", at: [14, 9], who: { id: 'horloger', name: "L'horloger", look: 'maitre', off: [0.6, -0.6] },
        clue: "Sur la même terrasse : l'horloger est au point qui a la même ordonnée que (9 ; 9), et une abscisse plus grande de 5.",
        hint: "L'ordonnée reste 9. L'abscisse : 9 + 5.",
        found: "« Il est passé devant ma boutique en courant ! Il a fait peur au chat de la bibliothécaire, qui s'est sauvé tout en haut. » 9 + 5 = 14 : le point (14 ; 9).",
        proof: [['vec', [9, 9], [14, 9]], ['pt', [9, 9], ''], ['pt', [14, 9], '(14 ; 9)']] },
      { lvl: '5e', title: 'Le chat de la bibliothécaire', at: [9, 9], who: { id: 'livr', name: 'La bibliothécaire', look: 'biblio', off: [0.5, 0] },
        deliver: { item: { name: 'le chat de la bibliothécaire', kind: 'cat', col: '#f59e0b', col2: '#fde68a' }, spots: [[6, 15], [12, 15], [3, 15]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique du point (12 ; 15) par rapport à la droite d'abscisse 9. »` },
        clue: "Trois chats identiques se promènent sur la terrasse du haut. Celui de la bibliothécaire est au symétrique du point (12 ; 15) par rapport à la droite d'abscisse 9. Monte le chercher (Espace pour le prendre) et ramène-le à la bibliothécaire, en (9 ; 9).",
        hint: "Le point (12 ; 15) est à 3 carreaux de la droite d'abscisse 9. Son symétrique est à 3 carreaux de l'autre côté, avec la même ordonnée. Les escaliers vers le haut sont aux abscisses 6 et 12.",
        found: "« Mon Gribouille ! Il était bien en (6 ; 15) : 9 − 3 = 6, et l'ordonnée ne change pas. Merci ! J'ai vu le voleur redescendre tout en bas. »",
        proof: [['axis', [9, 12], [9, 18]], ['seg', [12, 15], [6, 15], 1], ['pt', [12, 15], ''], ['pt', [6, 15], 'le bon'], ['pt', [9, 9], '']] },
      { lvl: '5e', title: 'Tout en bas', at: [15, 3],
        clue: "Le voleur est redescendu sur la terrasse du bas : il s'est arrêté au symétrique du point (3 ; 15) par rapport au centre de la ville, (9 ; 9).",
        hint: "De (3 ; 15) à (9 ; 9) : +6 en abscisse, −6 en ordonnée. Refais le même déplacement à partir de (9 ; 9).",
        found: "Une vis dorée est tombée ici ! (3 ; 15) → (9 ; 9) → (15 ; 3) : deux fois le même déplacement.",
        quiz: { q: "Le voleur est passé de la terrasse du haut (24 m) à celle du bas (0 m). De combien son altitude a-t-elle changé ?", opts: ['−24 m', '+24 m', '−12 m', '0 m'], ok: 0, why: "Il descend : 0 − 24 = −24 m." },
        proof: [['seg', [3, 15], [15, 3]], ['pt', [3, 15], ''], ['pt', [9, 9], 'centre'], ['pt', [15, 3], 'symétrique']] },
      { lvl: '5e', title: 'Entre deux escaliers', at: [9, 14], who: { id: 'chatgradin', ...THIEF('Le Chat Perché', '#44403c', '#1c1917'), off: [0.6, 0.6] },
        clue: "Fausse piste ! Le voleur est remonté tout en haut. Il se cache sur la droite d'ordonnée 14, à la même distance des deux escaliers du haut, dont les pieds sont en (6 ; 11) et (12 ; 11).",
        hint: "À la même distance de deux points de même ordonnée : son abscisse est au milieu, (6 + 12) ÷ 2.",
        found: "Le Chat Perché ! « Miaou… Trois terrasses, cinq escaliers, et tu m'as quand même trouvé. Tiens, voilà la vis centrale du Compas. »",
        proof: [['axis', [9, 11], [9, 18]], ['pt', [6, 11], ''], ['pt', [12, 11], ''], ['pt', [9, 14], 'cachette']] }
    ]
  }
};
