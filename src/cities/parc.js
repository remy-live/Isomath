/* Géoland — le grand parc d'attractions : Grand Huit, Tour Infernale, Bateau Pirate, Tasses Folles, Grande Roue, Carrousel, tout tourne.
   Thèmes : conversions de tailles, vitesse (distance ÷ durée), files d'attente, pourcentages, durées. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animCarousel, animCoaster, animCups, animDropTower, animPirateShip, animWheel } from '../world/rides.js';

export default {
  id: 'parc',
  label: 'Géoland', icon: '🎢', meta: '1 carreau = 100 m • Allées : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'parc', seed: 283, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#e6e0f0', lot: '#ded7ea', pave: '#f0ebf6', road: '#d9d2e6', hill: '#9d8fb8' },
      spawn: { x: 9.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm tourchute S | Tour Infernale @3,15', 'trees', 'lm montagnesrusses S | Grand Huit @9,15', 'lm montagnesrusses S', 'park fountain', 'lm granderoue S | Grande Roue @15,15'],
        ['trees', 'shop icecream S flat | Glaces @6,12', 'lm manege S | Carrousel @9,12', 'park fountain', 'lm tasses S | Tasses Folles @12,12', 'trees'],
        ['lm bateaupirate S | Bateau Pirate @3,9', 'park statue', 'shop cafe S mansard | Restaurant @9,9', 'trees', 'lm chapiteau S | Théâtre de Magie @15,9', 'trees'],
        ['hill H', 'hill H', 'park fountain', 'lm theatre N | Maison Hantée @12,6', 'trees', 'lm tourchute N | Petite Tour @15,6'],
        ['lm manege N | Petit Manège @3,6', 'trees', 'shop boutique N flat | Boutique @9,6', 'park kiosk', 'lm bateaupirate N', 'trees'],
        ['parking', 'shop bookshop N flat | Caisses @6,3', 'lm mairie N | Entrée de Géoland @9,3', 'trees', 'parking', 'parking']
      ]
    });
    /* tout ce qui bouge (world/rides.js) */
    const poi = n => C.pois.find(p => p.name === n);
    animWheel(C, poi('Grande Roue')); animCarousel(C, poi('Carrousel')); animCarousel(C, poi('Petit Manège')); animCoaster(C, poi('Grand Huit'));
    animPirateShip(C, poi('Bateau Pirate')); animDropTower(C, poi('Tour Infernale')); animDropTower(C, poi('Petite Tour')); animCups(C, poi('Tasses Folles'));
    C.traffic = [
      { type: 'icecream', path: laneX(6, 1), s: 3, v: 0.75, col: '#f472b6' }, { type: 'trottinette', path: laneX(12, -1), s: 8, v: 0.9, col: '#7c3aed' },
      { type: 'van', path: laneY(3, 1), s: 5, v: 0.8, col: '#facc15' }, { type: 'bike', path: laneY(12, -1), s: 11, v: 0.8, col: '#06b6d4' }
    ];
    C.boats = []; C.nWalkers = 28;
    C.spots = [
      { x: 7.5, y: 16.5, z: 0.9, icon: '🎢', title: 'Au sommet du Grand Huit', desc: '600 m de rails en 50 secondes : 12 mètres par seconde, plus de 43 km/h.' },
      { x: 1.5, y: 16.5, z: 2.2, icon: '🗼', title: 'Tout en haut', desc: 'La nacelle monte en 15 secondes et redescend en 3 : cinq fois plus vite.' }
    ];
    return C;
  },
  quest: {
    title: 'Panne générale à Géoland', piece: 'le curseur',
    intro: "À Géoland, toutes les attractions s'arrêtent d'un coup : le Chat Looping a volé le curseur du Compas d'Or, qui servait de clé générale ! Tailles, vitesses, files d'attente : chaque calcul te donne les coordonnées de l'attraction suivante.",
    steps: [
      { lvl: '6e', title: 'La mascotte', at: [9, 3], who: { id: 'mascotte', name: 'Géo la mascotte', look: 'mascotte', off: [0.63, 0.63] },
        clue: "Commence par l'Entrée de Géoland : Géo la mascotte t'attend au carrefour (9 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat a couru vers l'attraction interdite aux moins de 1,20 m ! Il mesure 135 cm. Le nombre de centimètres dont il dépasse la toise est l'ordonnée de cette attraction ; son abscisse est 9. »" },
      { lvl: '6e', title: 'La toise', at: [9, 15], who: { id: 'operateur', name: "L'opérateur du Grand Huit", look: 'operateur', off: [0.63, -0.63] },
        clue: "Il faut mesurer au moins 1,20 m. Le voleur mesure 135 cm : le nombre de centimètres dont il dépasse la toise est l'ordonnée de l'attraction ; son abscisse est 9.",
        hint: '1,20 m = 120 cm. Puis 135 − 120.',
        found: "« Il est monté dans le dernier wagon ! » 135 − 120 = 15 cm : le Grand Huit est en (9 ; 15). « Mon train parcourt les 600 m de rails en 50 secondes. Sa vitesse, en mètres par seconde, est l'abscisse de l'attraction où il est allé ensuite, et aussi son ordonnée. »",
        proof: [['pt', [9, 15], '135 − 120 = 15']] },
      { lvl: '5e', title: 'La vitesse du train', at: [12, 12],
        clue: "Le train du Grand Huit parcourt 600 m en 50 secondes. Sa vitesse, en mètres par seconde, est l'abscisse du lieu suivant, et aussi son ordonnée.",
        hint: 'Vitesse = distance ÷ durée : 600 ÷ 50.',
        found: "Une tasse tourne toute seule aux Tasses Folles… avec des poils de chat dedans ! 600 ÷ 50 = 12 m/s : (12 ; 12). Sur le siège, son ticket de file : « 45 personnes devant vous. Le bateau en emmène 15 par tour, et chaque tour dure 3 minutes. » Au dos : « Nombre de tours à attendre : mon abscisse. Minutes d'attente : mon ordonnée. »",
        quiz: { q: 'À 12 m/s, quelle distance le train parcourt-il en 10 secondes ?', opts: ['120 m', '22 m', '1,2 m', '600 m'], ok: 0, why: '12 mètres chaque seconde, pendant 10 secondes : 12 × 10 = 120 m.' },
        proof: [['pt', [12, 12], '600 ÷ 50 = 12']] },
      { lvl: '6e', title: "La file d'attente", at: [3, 9], who: { id: 'capitaine', name: 'Le capitaine du Bateau Pirate', look: 'capitaine', off: [0.63, 0.63] },
        clue: "45 personnes attendent. Le bateau en emmène 15 par tour, et chaque tour dure 3 minutes. Le nombre de tours à attendre est l'abscisse du lieu ; le nombre de minutes d'attente est son ordonnée.",
        hint: '45 ÷ 15 tours. Puis 3 minutes par tour.',
        found: "« À l'abordage ! Il a fait trois tours, le bougre. » 45 ÷ 15 = 3 tours et 3 × 3 = 9 minutes : le Bateau Pirate est en (3 ; 9). « Il avait faim : un menu à 8 € et une boisson à 4 €. Ce prix est l'abscisse de l'endroit où il s'est caché ensuite. Avec ses 50 % de réduction, il a payé son ordonnée. »",
        proof: [['pt', [3, 9], '45 ÷ 15 = 3']] },
      { lvl: '5e', title: 'Moitié prix', at: [12, 6], who: { id: 'fantome', name: 'Le gardien de la Maison Hantée', look: 'moine', off: [-0.63, 0.63] },
        clue: "Un menu à 8 € et une boisson à 4 € : le prix total, en euros, est l'abscisse du lieu. Avec 50 % de réduction, le prix payé est son ordonnée.",
        hint: '8 + 4 pour le total. 50 % de réduction : on paie la moitié.',
        found: "« Hou… il a eu si peur qu'il est ressorti en courant ! » 8 + 4 = 12 € et 12 ÷ 2 = 6 € : la Maison Hantée est en (12 ; 6). « Il parlait d'une tour de 45 m, dont la nacelle monte de 3 m par seconde. » Mais le magicien te fait signe : il a besoin de toi !",
        proof: [['pt', [12, 6], '12 € ; 6 €']] },
      { lvl: '5e', title: 'Le chat du magicien', at: [15, 9], who: { id: 'magicien', name: 'Le magicien', look: 'magicien', off: [-0.63, 0.63] },
        deliver: { item: { name: 'le chat du magicien', kind: 'cat', col: '#111827', col2: '#f8fafc' }, spots: [[6, 6], [6, 9], [9, 6]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est 30 % de 20 et l'ordonnée le triple de 2. »` },
        clue: "Avant de monter dans la tour, aide le magicien : son chat noir a disparu… pour de vrai. Trois chats noirs rôdent dans le parc ; le sien est au carrefour dont l'abscisse est 30 % de 20 et l'ordonnée le triple de 2. Va le chercher (Espace) et ramène-le devant le Théâtre de Magie, en (15 ; 9).",
        hint: '10 % de 20, c\'est 2 : 30 %, c\'est trois fois plus. Le triple de 2 : 3 × 2.',
        found: "« Abracadabra ! Te revoilà, Hasard. » 30 % de 20 = 6 et 3 × 2 = 6 : il était en (6 ; 6). « Merci, détective. Votre voleur ? Pensez à la tour de 45 m. »",
        proof: [['pt', [6, 6], '(6 ; 6)']] },
      { lvl: '6e', title: 'La montée de la tour', at: [3, 15], who: { id: 'chatlooping', ...THIEF('Le Chat Looping', '#dc2626', '#fde047'), off: [0.63, -0.63] },
        clue: "La tour mesure 45 m et sa nacelle monte de 3 m par seconde. La durée de la montée, en secondes, est l'ordonnée de la cachette ; son abscisse en est le cinquième.",
        hint: '45 ÷ 3 pour la durée. Puis divise par 5.',
        found: "Le Chat Looping, agrippé au pied de la Tour Infernale ! 45 ÷ 3 = 15 secondes et 15 ÷ 5 = 3 : (3 ; 15). « Miaou… j'ai le vertige. Reprenez votre curseur, et rallumez tout ! »",
        proof: [['pt', [3, 15], '45 ÷ 3 = 15 s']] }
    ]
  }
};
