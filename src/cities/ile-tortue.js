/* Île Tortue — une petite île presque déserte : quatre chemins de sable, cinq bâtiments, des bois, la plage et les mouettes. Pas de voitures.
   Thèmes (6e-5e) : repérage, déplacement, symétrie par rapport à une droite et à un point, milieu, égale distance. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity } from '../world/grid-city.js';
import { PROP } from '../world/kit.js';

export default {
  id: 'tortue',
  label: 'Île Tortue', icon: '🐢', meta: '1 carreau = 100 m • Chemins : 5 et 13', yaw: 0.7, pitch: 0.8, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'tortue', seed: 41, rx: [5, 13], ry: [5, 13], ped: { x: [5, 13], y: [5, 13] }, island: true,
      spawn: { x: 5.63, y: 4.37, yaw: 1.2 },
      lots: [
        ['trees', 'house 3 S', 'lm phare S | Phare de la Tortue @13,13'],
        ['house 1 E', 'park', 'trees'],
        ['shop surf N gable 1 | Cabane de plage @5,5', 'trees', 'house 4 N']
      ],
      /* la clairière du milieu : un palmier, deux transats, un puits */
      after(C2) { PROP.palm(C2, 10.6, 7.4); PROP.palm(C2, 7.2, 10.8); PROP.beach(C2, 7.4, 7.6, 0, 0.5, '#f97316'); PROP.beach(C2, 10.8, 10.6, 0, 2.4, '#0284c7'); PROP.well(C2, 9, 11.4); }
    });
    C.traffic = []; C.boats = []; C.seagulls = 6; C.nWalkers = 6;
    C.spots = [
      { x: 9, y: 9, z: 0.3, icon: '🐢', title: 'La tortue', desc: "Une vieille tortue traverse la clairière : 2 m par minute. Pour 100 m, il lui faut 50 minutes." },
      { x: 16.2, y: 1.8, z: 0.2, icon: '🦀', title: 'Crabe', desc: 'Il marche de côté : toujours parallèlement au rivage.' }
    ];
    return C;
  },
  quest: {
    title: "Le Trésor de l'Île Tortue", piece: 'la pointe de rechange',
    intro: "Quatre chemins de sable, un phare… et un voleur qui croyait être tranquille. Un morceau du Compas est sur l'île !",
    steps: [
      { lvl: '6e', title: 'Le pêcheur', at: [5, 5], who: { id: 'pecheur', name: 'Le pêcheur', look: 'pecheur', off: [-0.63, -0.63] },
        clue: "Le pêcheur répare ses filets au croisement (5 ; 5).",
        hint: "Abscisse 5 sur l'axe rouge, ordonnée 5 sur l'axe bleu.",
        found: "« Quelqu'un a filé sur ce chemin ! Il a avancé de 8 carreaux, tout droit. »" },
      { lvl: '6e', title: 'Sur le chemin du bas', at: [13, 5],
        clue: "Pars du croisement (5 ; 5). Abscisse : 8 de plus. Ordonnée : la même.",
        hint: "Abscisse : 5 + 8. L'ordonnée reste 5.",
        trace: 'pas', found: "Des empreintes dans le sable !",
        quiz: { q: "Il a parcouru 8 carreaux. Rappel : 1 carreau = 100 m. Quelle distance, en mètres ?", opts: ['800 m', '80 m', '8 000 m', '108 m'], ok: 0, why: '8 × 100 m = 800 m.' },
        proof: [['vec', [5, 5], [13, 5]], ['pt', [5, 5], ''], ['pt', [13, 5], '(13 ; 5)']] },
      { lvl: '5e', title: 'Le reflet du phare', at: [13, 13], who: { id: 'gardienne', name: 'La gardienne du phare', look: 'cheffe', off: [0.63, 0.63] },
        clue: "Les empreintes mènent au symétrique de (13 ; 5) par rapport à la droite d'ordonnée 9.",
        hint: "(13 ; 5) est à 4 carreaux de cette droite. Va à 4 carreaux de l'autre côté, même abscisse.",
        found: "« Il est passé au pied de mon phare ! Mon chien l'a suivi, et il n'est pas revenu… »",
        proof: [['axis', [0, 9], [18, 9]], ['seg', [13, 5], [13, 13], 1], ['pt', [13, 5], ''], ['pt', [13, 13], 'symétrique']] },
      { lvl: '5e', title: 'Le chien de la gardienne', at: [13, 9], who: { id: 'livr', name: 'La gardienne du phare', look: 'cheffe', off: [0.5, 0] },
        deliver: { item: { name: 'le chien de la gardienne', kind: 'dog', col: '#f5f5f4', col2: '#d6d3d1' }, spots: [[9, 13], [5, 13], [13, 5]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien attend au milieu du segment qui relie (5 ; 13) et (13 ; 13). »` },
        clue: "Le chien est au milieu de (5 ; 13) et (13 ; 13). Ramène-le à la gardienne, en (13 ; 9).",
        hint: "Les deux points ont la même ordonnée. Abscisse du milieu : (5 + 13) ÷ 2.",
        found: "« Écume ! Te voilà ! Il a flairé le voleur : de l'autre côté de l'île. »",
        proof: [['seg', [5, 13], [13, 13]], ['pt', [9, 13], 'le bon'], ['pt', [13, 9], '']] },
      { lvl: '5e', title: "De l'autre côté de l'île", at: [5, 9],
        clue: "Le voleur est au symétrique de (13 ; 9) par rapport au centre de l'île, (9 ; 9).",
        hint: "De (13 ; 9) à (9 ; 9) : −4, et rien. Refais le même chemin depuis (9 ; 9).",
        trace: 'pelle', found: "Une pelle est plantée dans le sable !",
        proof: [['seg', [13, 9], [5, 9]], ['pt', [13, 9], ''], ['pt', [9, 9], 'centre'], ['pt', [5, 9], 'symétrique']] },
      { lvl: '5e', title: 'À égale distance', at: [9, 5], who: { id: 'chattortue', ...THIEF('Le Chat Corsaire', '#b45309', '#78350f'), off: [0.63, 0.63] },
        clue: "Le trésor est sur le chemin, à la même distance de (5 ; 5) et de (13 ; 5).",
        hint: "Les deux points ont la même ordonnée. Abscisse du milieu : (5 + 13) ÷ 2.",
        found: "Le Chat Corsaire ! « Mon île déserte ne l'était pas assez… Tiens, la pointe de rechange du Compas. »",
        proof: [['seg', [5, 5], [13, 5]], ['pt', [5, 5], ''], ['pt', [13, 5], ''], ['pt', [9, 5], 'trésor']] }
    ]
  }
};
