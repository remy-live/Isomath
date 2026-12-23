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
    intro: "Alerte rouge sur la Station Kepler : le Chat Comète flotte de module en module avec la lentille du Compas d'Or ! Orbites, pesanteur, compte à rebours : chaque calcul te donne les coordonnées du module suivant.",
    steps: [
      { lvl: '6e', title: 'La commandante', at: [3, 3], who: { id: 'commandante', name: 'La commandante', look: 'commandante', off: [0.63, 0.63] },
        clue: "Commence par le Sas d'Entrée : la commandante t'attend tout près du carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un passager clandestin ! Cela fait 9 heures qu'il est à bord. La station fait le tour de la Terre en 90 minutes : le nombre de tours qu'il a faits est l'abscisse du module où il se cache, et aussi son ordonnée. »" },
      { lvl: '5e', title: 'Neuf heures en orbite', at: [6, 6], who: { id: 'cosmonaute', name: 'Le cosmonaute', look: 'cosmonaute', off: [0.63, -0.63] },
        clue: "La station fait un tour de la Terre en 90 minutes. Le nombre de tours faits en 9 heures est l'abscisse du module, et aussi son ordonnée.",
        hint: '9 heures = 9 × 60 = 540 minutes. Combien de fois 90 minutes ?',
        found: "« Il a mangé ma purée en tube ! » 540 ÷ 90 = 6 tours : le Module de Vie est en (6 ; 6). « Il a pris un scaphandre de 90 kg. Sur la Lune, tout pèse 6 fois moins : ce que pèserait le scaphandre là-bas, en kilogrammes, est l'abscisse de l'endroit où il est parti. Son ordonnée ne change pas. »",
        proof: [['pt', [6, 6], '540 ÷ 90 = 6']] },
      { lvl: '6e', title: 'Six fois moins lourd', at: [15, 6],
        clue: "Sur la Lune, tout pèse 6 fois moins. Un scaphandre de 90 kg y pèserait un nombre de kilogrammes égal à l'abscisse du lieu suivant ; son ordonnée est la même que celle du Module de Vie, qui est au point (6 ; 6).",
        hint: '6 fois moins : on divise par 6.',
        trace: 'pattes+mot', found: "Des traces de pattes sur le pas de tir du Hangar des Fusées ! 90 ÷ 6 = 15 kg : (15 ; 6). L'écran affiche : « Décollage à 14 h 57. Il est 14 h 45. » Et un mot : « Les minutes qui restent : mon abscisse et mon ordonnée. »",
        proof: [['seg', [6, 6], [15, 6]], ['pt', [15, 6], '90 ÷ 6 = 15']] },
      { lvl: '6e', title: 'Compte à rebours', at: [12, 12], who: { id: 'astronome', name: "L'astronome", look: 'astronome', off: [0.63, -0.63] },
        clue: "Le décollage est à 14 h 57 et il est 14 h 45. Le nombre de minutes qui restent est l'abscisse du lieu suivant, et aussi son ordonnée.",
        hint: 'De 14 h 45 à 14 h 57 : 57 − 45.',
        found: "« Il a mis des poils sur mon télescope ! » 57 − 45 = 12 minutes : la Coupole est en (12 ; 12). « Il parlait de salades. La serre compte 12 plants : un quart sont des salades, c'est l'abscisse de la serre. Tout le reste, ce sont des tomates : c'est son ordonnée. »",
        proof: [['pt', [12, 12], '57 − 45 = 12']] },
      { lvl: '6e', title: 'Les plants de la serre', at: [3, 9], who: { id: 'botaniste', name: 'La botaniste', look: 'botaniste', off: [0.63, 0.63] },
        clue: "La serre compte 12 plants. Un quart sont des salades : ce nombre est l'abscisse de la serre. Le reste, ce sont des tomates : leur nombre est son ordonnée.",
        hint: 'Un quart de 12 : 12 ÷ 4. Le reste : 12 moins ce nombre.',
        found: "« Il a croqué une tomate de l'espace ! » 12 ÷ 4 = 3 salades et 12 − 3 = 9 tomates : la Serre est en (3 ; 9). « La coursive de sa cachette mesure 135 m, faite de modules de 15 m mis bout à bout. » Mais le Laboratoire t'appelle à l'interphone : on a besoin de toi !",
        proof: [['pt', [3, 9], '3 salades ; 9 tomates']] },
      { lvl: '6e', title: 'Le chien-robot', at: [12, 3], who: { id: 'scientifique', name: 'La scientifique', look: 'ingenieure', off: [-0.63, 0.63] },
        deliver: { item: { name: 'le chien-robot du laboratoire', kind: 'dog', col: '#cbd5e1', col2: '#22d3ee' }, spots: [[15, 12], [12, 15], [15, 15]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 1,5 × 10 et d'ordonnée 120 ÷ 10. »` },
        clue: "Aide la scientifique : son chien-robot s'est échappé. Il y en a trois dans les coursives ; le sien est au carrefour d'abscisse 1,5 × 10 et d'ordonnée 120 ÷ 10. Va le chercher (Espace) et ramène-le devant le Laboratoire, tout près du point (12 ; 3).",
        hint: 'Multiplier par 10 décale la virgule d\'un rang : 1,5 × 10 = 15. Diviser 120 par 10 : on enlève le zéro.',
        found: "« Bip ! Retour à la base, Pixel. » 1,5 × 10 = 15 et 120 ÷ 10 = 12 : il était en (15 ; 12). « Merci ! Et le clandestin ? Il a pianoté sur l'ordinateur de bord : l'écran affiche encore une formule de tableur et un petit script. »",
        proof: [['pt', [15, 12], '(15 ; 12)']] },
      { lvl: '5e', title: "L'écran de l'ordinateur de bord", at: [17, 1],
        clue: "L'ordinateur de bord affiche deux lignes. Abscisse : le nombre qu'affiche la formule de tableur =A1*2+1 quand la cellule A1 contient 8. Ordonnée : la valeur de x à la fin du script « Mettre x à 7. Répéter 3 fois : enlever 2 à x. »",
        hint: "Dans la formule, remplace A1 par 8 ; l'étoile veut dire « multiplié par ». Pour le script, note la valeur de x après chaque tour de boucle.",
        trace: 'patte+mot', found: "8 × 2 + 1 = 17. Et x vaut 7, puis 5, 3 et 1 : le point (17 ; 1). Une empreinte de patte sur le clavier, et un mot : « Comptez les modules de la coursive. »",
        quiz: { q: 'La cellule A1 contient 5. Qu\'affiche la formule =A1*3-4 ?', opts: ['11', '3', '-5', '12'], ok: 0, why: 'On remplace A1 par 5 : 5 × 3 − 4 = 15 − 4 = 11.' },
        proof: [['pt', [17, 1], '(17 ; 1)']] },
      { lvl: '6e', title: 'Les modules bout à bout', at: [9, 15], who: { id: 'chatcomete', ...THIEF('Le Chat Comète', '#e2e8f0', '#22d3ee'), off: [0.63, -0.63] },
        clue: "La coursive qui mène à la cachette mesure 135 m ; elle est faite de modules de 15 m mis bout à bout. Le nombre de modules est l'abscisse du carrefour tout près de la cachette ; la longueur d'un module, en mètres, est son ordonnée.",
        hint: 'Combien de fois 15 dans 135 ? Essaie 15 × 9.',
        found: "Le Chat Comète, accroché à la Grande Antenne ! 135 ÷ 15 = 9 modules de 15 m : (9 ; 15). « Miaou… Houston, j'ai un problème. Tenez, votre lentille. »",
        proof: [['pt', [9, 15], '135 ÷ 15 = 9']] }
    ]
  }
};
