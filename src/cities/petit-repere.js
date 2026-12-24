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
    intro: "Bienvenue à Petit-Repère, détective stagiaire ! Une affaire toute simple : l'étui du Compas d'Or a disparu de l'école. Pour retrouver le voleur, il suffit de bien lire les coordonnées : l'abscisse d'abord, l'ordonnée ensuite.",
    steps: [
      { lvl: '6e', title: 'La maîtresse', at: [4, 4], who: { id: 'maitresse', name: 'La maîtresse', look: 'biblio', off: [-0.63, -0.63] },
        clue: "La maîtresse t'attend tout près du carrefour de coordonnées (4 ; 4) : abscisse 4, ordonnée 4. Va la voir !",
        hint: "L'abscisse se lit sur l'axe rouge, l'ordonnée sur l'axe bleu. Ici, les deux valent 4.",
        found: "« L'étui était sur mon bureau ce matin ! J'ai vu une ombre filer vers la Mairie : au point d'abscisse 9 et d'ordonnée 4. »",
        simple: { clue: "On a volé l'étui de l'école ! Va voir la maîtresse au point (4 ; 4).", hint: "Le 4 rouge et le 4 bleu : marche jusqu'à leur croisement.", found: "« Au voleur ! Il a filé vers le point (9 ; 4). »" } },
      { lvl: '6e', title: 'Devant la Mairie', at: [9, 4],
        clue: "Le voleur a filé vers le point d'abscisse 9 et d'ordonnée 4. Va inspecter ce point.",
        hint: "Depuis (4 ; 4), l'ordonnée ne change pas : reste sur la même rue et avance jusqu'à l'abscisse 9.",
        trace: 'pattes', found: "Des traces de pattes devant la Mairie ! Abscisse 9, ordonnée 4 : c'est bien le point (9 ; 4).",
        quiz: { q: 'Dans (9 ; 4), quel nombre est l\'abscisse ?', opts: ['9', '4', '13', '5'], ok: 0, why: "On écrit toujours l'abscisse en premier : dans (9 ; 4), l'abscisse est 9 et l'ordonnée est 4." },
        proof: [['seg', [4, 4], [9, 4]], ['pt', [4, 4], '(4 ; 4)'], ['pt', [9, 4], '(9 ; 4)']],
        simple: { clue: 'Le voleur a filé vers le point (9 ; 4).', hint: 'Reste sur la même rue, et marche vers la droite jusqu\'au 9 rouge.', found: 'Des traces de pattes ! Elles partent plus loin…',
          quiz: { q: 'Le nombre rouge s\'appelle l\'abscisse, le bleu l\'ordonnée. Dans (9 ; 4), quelle est l\'abscisse ?', opts: ['9', '4'], ok: 0, why: 'L\'abscisse s\'écrit toujours en premier.' } } },
      { lvl: '6e', title: 'Les traces de pattes', at: [14, 9], who: { id: 'epiciere', name: "L'épicière", look: 'fromagere', off: [0.63, 0.63] },
        clue: "Les traces partent du point (9 ; 4) : l'abscisse augmente de 5, puis l'ordonnée augmente de 5. Où mènent-elles ?",
        hint: "Abscisse : 9 + 5. Ordonnée : 4 + 5.",
        found: "« Un chat masqué est passé devant mon épicerie ! » 9 + 5 = 14 et 4 + 5 = 9 : les traces mènent en (14 ; 9).",
        proof: [['vec', [9, 4], [14, 4]], ['vec', [14, 4], [14, 9]], ['pt', [9, 4], 'départ'], ['pt', [14, 9], 'arrivée']],
        simple: { clue: 'Les traces vont 5 carreaux à droite, puis 5 en haut. Où mènent-elles ?', hint: 'Tu pars de (9 ; 4). À droite : 9 + 5. En haut : 4 + 5.', found: '« Un chat masqué ? Il est passé devant mon épicerie ! »' } },
      { lvl: '6e', title: "Le message de l'affiche", at: [4, 14], poster: { id: 'chat', msg: 'Rendez-vous au point (4 ; 14). Signé : Z.' },
        who: { id: 'boulangere', name: 'La boulangère', look: 'fleuriste', off: [-0.63, 0.63] },
        clue: "L'épicière : « Il a griffonné quelque chose sur l'affiche « Chat perdu », dans le square, près du point (6 ; 10). » Va lire l'affiche (bouton d'action), puis rends-toi où elle l'indique.",
        hint: "Place-toi devant le panneau d'affichage du square et appuie sur Espace. Le message donne une abscisse, puis une ordonnée.",
        found: "« Oui, il est venu ici ! Il m'a pris un croissant et il a filé. » Le message disait (4 ; 14) : abscisse 4, ordonnée 14.",
        proof: [['pt', [6, 10], 'affiche'], ['pt', [4, 14], '(4 ; 14)']] },
      { lvl: '6e', title: 'Le chien du maire', at: [9, 4], who: { id: 'livr', name: 'Le maire', look: 'maitre', off: [0.5, 0] },
        deliver: { item: { name: 'le chien du maire', kind: 'dog', col: '#b45309', col2: '#92400e' }, spots: [[14, 4], [4, 14], [14, 14]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien attend au point d'abscisse 14 et d'ordonnée 4. »` },
        clue: "Le chien du maire a suivi le voleur, puis il s'est perdu. Trois chiens se ressemblent : le sien attend au point d'abscisse 14 et d'ordonnée 4. Attention à ne pas inverser ! Prends-le (Espace) et ramène-le au maire, tout près du point (9 ; 4).",
        hint: "Abscisse 14 sur l'axe rouge, ordonnée 4 sur l'axe bleu : c'est (14 ; 4), pas (4 ; 14).",
        found: "« Filou ! Merci, détective. Il était bien en (14 ; 4) : l'abscisse d'abord. Mon chien a flairé le voleur : il se cache sur la rue d'ordonnée 14. »",
        proof: [['pt', [14, 4], 'le bon'], ['pt', [4, 14], 'inversé'], ['pt', [9, 4], '']] },
      { lvl: '6e', title: 'Au milieu de la rue', at: [9, 14], who: { id: 'chatzero', ...THIEF('Le Chat Zigzag', '#374151', '#111827'), off: [0.63, 0.63] },
        clue: "Le voleur se cache sur la rue d'ordonnée 14, tout près du point situé exactement au milieu entre la Boulangerie (4 ; 14) et le carrefour (14 ; 14).",
        hint: "Les deux points ont la même ordonnée, 14. Pour l'abscisse du milieu : (4 + 14) ÷ 2.",
        found: "Le Chat Zigzag ! « Miaou… bien joué. Je rends l'étui. Mais le Compas d'Or, lui, est au Musée de Géomé-Ville… et mes amis y sont déjà ! »",
        proof: [['seg', [4, 14], [14, 14]], ['pt', [4, 14], ''], ['pt', [14, 14], ''], ['pt', [9, 14], 'milieu']] }
    ]
  }
};
