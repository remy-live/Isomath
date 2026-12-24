/* Petit-Repère — le village d'initiation : trois rues dans chaque sens, des enquêtes très simples pour apprendre à lire des coordonnées.
   Thèmes (6e) : abscisse et ordonnée, déplacement d'un point, lire une affiche, milieu sur une même rue. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { POSTERS } from '../game/posters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { PROP } from '../world/kit.js';

export default {
  id: 'village',
  label: 'Petit-Repère', icon: '🏡', meta: '1 carreau = 100 m • Rues : 4, 9 et 14', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      spawn: { x: 4.63, y: 3.37, yaw: 1.2 },
      id: 'village', seed: 23, rx: [4, 9, 14], ry: [4, 9, 14],
      lots: [
        ['house 1 S', 'vieux', 'house 3 S', 'trees'],
        ['shop bakery N gable | Boulangerie @4,14', 'park', 'vieux', 'house 2 S'],
        ['lm ecole N | École @4,9', 'park fountain', 'shop grocery N gable | Épicerie @14,9', 'vieux'],
        ['house 0 N', 'lm mairie N | Mairie @9,4', 'house 4 N', 'trees']
      ],
      /* le panneau d'affichage du village, dans le square : l'affiche « Chat perdu » sert à l'étape 4 */
      after(C2) { PROP.board(C2, 6, 10.6, 0, POSTERS.find(p => p.id === 'chat')); }
    });
    C.traffic = [
      { type: 'car', path: laneX(9, 1), s: 3, v: 1.1, col: '#d13448' }, { type: 'bike', path: laneY(9, -1), s: 5, v: 0.8, col: '#16a34a' },
      { type: 'van', path: laneX(4, -1), s: 8, v: 0.95, col: '#f8fafc' }
    ];
    C.boats = [];
    C.spots = [
      { x: 6.5, y: 6.5, z: 0.5, icon: '⛲', title: 'La fontaine du village', desc: 'Elle est au centre du square, entre les rues 4 et 9.' },
      { x: 11.5, y: 16.2, z: 0.1, icon: '🐔', title: 'Poule en vadrouille', desc: 'Elle traverse le vieux quartier… en zigzag, jamais en ligne droite.' }
    ];
    return C;
  },
  quest: {
    title: "L'Étui disparu", piece: "l'étui",
    intro: "L'étui du Compas d'Or a disparu de l'école de Petit-Repère. Lis bien les points : l'abscisse d'abord, l'ordonnée ensuite.",
    steps: [
      { lvl: '6e', title: 'La maîtresse', at: [4, 4], who: { id: 'maitresse', name: 'La maîtresse', look: 'biblio', off: [-0.63, -0.63] },
        clue: "La maîtresse t'attend près du carrefour (4 ; 4). Va la voir !",
        hint: "Le 4 rouge et le 4 bleu : marche jusqu'à leur croisement.",
        found: "« L'étui était sur mon bureau ! Une ombre a filé vers la Mairie, au point (9 ; 4). »" },
      { lvl: '6e', title: 'Devant la Mairie', at: [9, 4],
        clue: "Le voleur a filé vers le point (9 ; 4). Va fouiller là-bas.",
        hint: "Depuis (4 ; 4), l'ordonnée ne change pas : reste sur la même rue, jusqu'à l'abscisse 9.",
        trace: 'pattes', found: "Des traces de pattes devant la Mairie ! Elles partent plus loin…",
        quiz: { q: 'Dans (9 ; 4), quel nombre est l\'abscisse ?', opts: ['9', '4', '13', '5'], ok: 0, why: "On écrit toujours l'abscisse en premier : dans (9 ; 4), l'abscisse est 9 et l'ordonnée est 4." },
        proof: [['seg', [4, 4], [9, 4]], ['pt', [4, 4], '(4 ; 4)'], ['pt', [9, 4], '(9 ; 4)']] },
      { lvl: '6e', title: 'Les traces de pattes', at: [14, 9], who: { id: 'epiciere', name: "L'épicière", look: 'fromagere', off: [0.63, 0.63] },
        clue: "Depuis (9 ; 4), l'abscisse augmente de 5, puis l'ordonnée augmente de 5. Où mènent les traces ?",
        hint: "Abscisse : 9 + 5. Ordonnée : 4 + 5.",
        found: "« Un chat masqué ? Il est passé devant mon épicerie, oui ! »",
        proof: [['vec', [9, 4], [14, 4]], ['vec', [14, 4], [14, 9]], ['pt', [9, 4], 'départ'], ['pt', [14, 9], 'arrivée']] },
      { lvl: '6e', title: "Le message de l'affiche", at: [4, 14], poster: { id: 'chat', msg: 'Rendez-vous au point (4 ; 14). Signé : Z.' },
        who: { id: 'boulangere', name: 'La boulangère', look: 'fleuriste', off: [-0.63, 0.63] },
        clue: "Le chat a écrit sur l'affiche « Chat perdu » du square, près de (6 ; 10). Lis-la, puis va où elle dit.",
        hint: "Le message donne l'abscisse, puis l'ordonnée.",
        found: "« Oui, il est venu ici ! Il m'a pris un croissant, et il a filé. »",
        proof: [['pt', [6, 10], 'affiche'], ['pt', [4, 14], '(4 ; 14)']] },
      { lvl: '6e', title: 'Le chien du maire', at: [9, 4], who: { id: 'livr', name: 'Le maire', look: 'maitre', off: [0.5, 0] },
        deliver: { item: { name: 'le chien du maire', kind: 'dog', col: '#b45309', col2: '#92400e' }, spots: [[14, 4], [4, 14], [14, 14]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien attend au point d'abscisse 14 et d'ordonnée 4. »` },
        clue: "Le chien du maire attend en (14 ; 4). Ramène-le au maire, près de (9 ; 4). Attention, d'autres chiens lui ressemblent !",
        hint: "Le 14 rouge et le 4 bleu : (14 ; 4), et non (4 ; 14).",
        found: "« Filou ! Merci, détective. Il a flairé le voleur : il se cache sur la rue d'ordonnée 14. »",
        proof: [['pt', [14, 4], 'le bon'], ['pt', [4, 14], 'inversé'], ['pt', [9, 4], '']] },
      { lvl: '6e', title: 'Au milieu de la rue', at: [9, 14], who: { id: 'chatzero', ...THIEF('Le Chat Zigzag', '#374151', '#111827'), off: [0.63, 0.63] },
        clue: "Le voleur se cache près du milieu de la rue, entre (4 ; 14) et (14 ; 14).",
        hint: "L'ordonnée reste 14. Abscisse du milieu : (4 + 14) ÷ 2.",
        found: "Le Chat Zigzag ! « Je rends l'étui. Mais le Compas, lui, est au Musée de Géomé-Ville… et mes amis y sont déjà ! »",
        proof: [['seg', [4, 14], [14, 14]], ['pt', [4, 14], ''], ['pt', [14, 14], ''], ['pt', [9, 14], 'milieu']] }
    ]
  }
};
