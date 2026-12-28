/* La Station Kepler — une station spatiale : modules d'habitation, coupoles, champs de panneaux solaires, antennes qui tournent, fusée sur son pas de tir,
   une coursive couverte (tunnel) et un satellite en orbite. Le ciel est noir (C.bg).
   Thèmes : durées d'orbite, division (pesanteur lunaire), compte à rebours, fractions, modules mis bout à bout. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animDish, animOrbit } from '../world/rides.js';

export default {
  id: 'station',
  label: 'La Station Kepler', icon: '🛰️', meta: '1 carreau = 100 m • Coursives : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'station', seed: 373, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#2a3048', lot: '#343b57', pave: '#566086', road: '#3d456a', grass: '#343b57', mark: '#22d3ee', skirtA: '#161a2b', skirtB: '#101322', hill: '#64748b', hillTop: '#94a3b8', tunnel: '#f97316', bare: true },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm panneaux S', 'lm module S', 'lm antenne S | Grande Antenne @9,15', 'lm module S', 'lm panneaux S', 'lm coupole S'],
        ['lm module S', 'lm piliers S', 'hill V', 'lm coupole S | Coupole @12,12', 'lm panneaux S', 'lm module S'],
        ['lm serres S | Serre @3,9', 'lm module S', 'hill V', 'lm piliers S', 'lm module S', 'lm panneaux S'],
        ['lm panneaux N', 'lm module N | Module de Vie @6,6', 'lm piliers N', 'lm module N', 'lm fusee N | Hangar des Fusées @15,6', 'lm panneaux N'],
        ['lm module N', 'lm piliers N', 'lm coupole N', 'lm observatoire N | Laboratoire @12,3', 'lm module N', 'lm fusee N'],
        ["lm sas N | Sas d'Entrée @3,3", 'lm module N', 'lm panneaux N', 'lm module N', 'lm panneaux N', 'lm antenne N | Antenne Relais @15,3']
      ]
    });
    C.indoor = true; C.noDecor = true; C.bg = [0.03, 0.04, 0.09];   /* dans l'espace : ni météo, ni oiseaux, ni mobilier de rue ; le noir tout autour */
    animDish(C, C.pois.find(p => p.name === 'Grande Antenne')); animDish(C, C.pois.find(p => p.name === 'Antenne Relais')); animOrbit(C, { x: 9, y: 9 }, 7.5, 2.8); animOrbit(C, { x: 9, y: 9 }, 4.5, 3.4);
    C.traffic = [{ type: 'van', path: laneX(6, 1), s: 3, v: 0.6, col: '#e2e8f0' }, { type: 'scooter', path: laneX(12, -1), s: 8, v: 0.9, col: '#f97316' }, { type: 'van', path: laneY(9, 1), s: 5, v: 0.6, col: '#22d3ee' }];
    C.boats = []; C.nWalkers = 14;
    C.spots = [
      { x: 10.5, y: 13.5, z: 0.9, icon: '🔭', title: 'Sous la coupole', desc: 'La station fait le tour de la Terre en 90 minutes : 16 levers de Soleil par jour.' },
      { x: 13.5, y: 7.5, z: 1.8, icon: '🚀', title: 'Au pied de la fusée', desc: 'Dix, neuf, huit… un compte à rebours de 10 secondes, c\'est un sixième de minute.' }
    ];
    return C;
  },
  quest: {
    title: 'Alerte sur la Station Kepler', piece: 'la lentille',
    intro: "Alerte sur la Station Kepler : le Chat Comète flotte de module en module avec la lentille du Compas !",
    steps: [
      { lvl: '6e', title: 'La commandante', at: [3, 3], who: { id: 'commandante', name: 'La commandante', look: 'commandante', off: [0.63, 0.63] },
        clue: "La commandante t'attend près du carrefour (3 ; 3).",
        hint: "Abscisse 3 sur l'axe rouge, ordonnée 3 sur l'axe bleu.",
        found: "« Un passager clandestin ! Il est à bord depuis 9 heures. »" },
      { lvl: '5e', title: 'Neuf heures en orbite', at: [6, 6], who: { id: 'cosmonaute', name: 'Le cosmonaute', look: 'cosmonaute', off: [0.63, -0.63] },
        tool: 'calculatrice', clue: "La station fait un tour de la Terre en 90 minutes. Abscisse : combien de tours en 9 heures ? Ordonnée : le même nombre.",
        hint: "9 heures, c'est 9 × 60 = 540 minutes. Combien de fois 90 dans 540 ?",
        found: "« Il a mangé ma purée en tube ! Et il a pris un scaphandre de 90 kg. »",
        proof: [['pt', [6, 6], '540 ÷ 90 = 6']] },
      { lvl: '6e', title: 'Six fois moins lourd', at: [15, 6],
        clue: "Sur la Lune, tout pèse 6 fois moins. Abscisse : ce qu'y pèserait un scaphandre de 90 kg. Ordonnée : 6.",
        hint: "6 fois moins : 90 ÷ 6.",
        trace: 'pattes+mot', found: "Des traces de pattes ! Et l'écran affiche : « Décollage à 14 h 57. »",
        proof: [['seg', [6, 6], [15, 6]], ['pt', [15, 6], '90 ÷ 6 = 15']] },
      { lvl: '6e', title: 'Compte à rebours', at: [12, 12], who: { id: 'astronome', name: "L'astronome", look: 'astronome', off: [0.63, -0.63] },
        clue: "Il est 14 h 45. La fusée décolle à 14 h 57. Abscisse : combien de minutes restent ? Ordonnée : le même nombre.",
        hint: "57 − 45.",
        found: "« Il a mis des poils sur mon télescope ! Il parlait de salades… »",
        proof: [['pt', [12, 12], '57 − 45 = 12']] },
      { lvl: '6e', title: 'Les plants de la serre', at: [3, 9], who: { id: 'botaniste', name: 'La botaniste', look: 'botaniste', off: [0.63, 0.63] },
        clue: "La serre a 12 plants. Abscisse : un quart sont des salades. Ordonnée : le reste, des tomates.",
        hint: "Salades : 12 ÷ 4. Tomates : 12 moins ce nombre.",
        found: "« Il a croqué une tomate de l'espace ! Mais le laboratoire a besoin de toi. »",
        proof: [['pt', [3, 9], '3 salades ; 9 tomates']] },
      { lvl: '6e', title: 'Le chien-robot', at: [12, 3], who: { id: 'scientifique', name: 'La scientifique', look: 'ingenieure', off: [-0.63, 0.63] },
        deliver: { item: { name: 'le chien-robot du laboratoire', kind: 'dog', col: '#cbd5e1', col2: '#22d3ee' }, spots: [[15, 12], [12, 15], [15, 15]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 1,5 × 10 et d'ordonnée 120 ÷ 10. »` },
        clue: "Le chien-robot. Abscisse : 1,5 × 10. Ordonnée : 120 ÷ 10. Ramène-le près de (12 ; 3).",
        hint: "1,5 × 10, c'est dix fois un et demi. Et combien de fois 10 dans 120 ?",
        found: "« Bip ! À la base, Pixel. Merci. Le chat a tapé quelque chose sur l'ordinateur ! »",
        proof: [['pt', [15, 12], '(15 ; 12)']] },
      { lvl: '5e', title: "L'écran de l'ordinateur de bord", at: [17, 1],
        clue: "Abscisse : =A1*2+1, avec 8 dans la case A1. Ordonnée : x vaut 7, et l'on enlève 3 fois 2.",
        hint: "L'étoile veut dire « multiplié par » : 8 × 2 + 1. Puis 7 − 2 − 2 − 2.",
        trace: 'patte+mot', found: "Une empreinte sur le clavier, et un mot : « Comptez les modules du couloir. »",
        quiz: { q: 'La cellule A1 contient 5. Qu\'affiche la formule =A1*3-4 ?', opts: ['11', '3', '-5', '12'], ok: 0, why: 'On remplace A1 par 5 : 5 × 3 − 4 = 15 − 4 = 11.' },
        proof: [['pt', [17, 1], '(17 ; 1)']] },
      { lvl: '6e', title: 'Les modules bout à bout', at: [9, 15], who: { id: 'chatcomete', ...THIEF('Le Chat Comète', '#e2e8f0', '#22d3ee'), off: [0.63, -0.63] },
        tool: 'calculatrice', clue: "Un couloir de 135 m est fait de modules de 15 m. Abscisse : leur nombre. Ordonnée : la longueur d'un module.",
        hint: "Combien de fois 15 dans 135 ? Essaie 15 × 9.",
        found: "Le Chat Comète, sur la Grande Antenne ! « Houston, j'ai un problème. Tenez, votre lentille. »",
        proof: [['pt', [9, 15], '135 ÷ 15 = 9']] }
    ]
  }
};
