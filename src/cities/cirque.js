/* Le Cirque Pythagore — le Grand Chapiteau, la piste aux chevaux, l'école de trapèze, le canon, la ménagerie et les roulottes.
   Thèmes : rangées de gradins (division), cadence du jongleur, partage d'un tour complet (360°), prix unitaire, moitié. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';
import { animAnimals, animTrapeze } from '../world/rides.js';

export default {
  id: 'cirque',
  label: 'Le Cirque Pythagore', icon: '🎪', meta: '1 carreau = 100 m • Allées : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'cirque', seed: 269, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#e9dfc4', lot: '#e3d7b8', pave: '#efe7d1', road: '#dccfae', grass: '#d8e3b8' },
      spawn: { x: 6.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm roulotte S | Roulottes @3,15', 'lm roulotte S', 'trees', 'lm cage S | Ménagerie @12,15', 'lm roulotte S', 'parking'],
        ['trees', 'lm trapeze S | École de Trapèze @6,12', 'park fountain', 'lm roulotte S', 'shop cafe S flat | Buvette du Cirque @15,12', 'trees'],
        ['lm roulotte S', 'park statue', 'lm chapiteau S | Grand Chapiteau @9,9', 'lm piste S | Piste aux Chevaux @12,9', 'trees', 'lm roulotte S'],
        ['lm canon N | Canon @3,6', 'trees', 'lm piste N', 'park fountain', 'lm roulotte N', 'shop boutique N flat | Costumes @15,6'],
        ['trees', 'lm roulotte N', 'shop grocery N gable | Confiserie @9,6', 'trees', 'lm kiosque N | Orchestre @12,3', 'trees'],
        ['parking', 'shop bookshop N flat | Caisse du Cirque @6,3', 'trees', 'lm roulotte N', 'lm cage N', 'parking']
      ]
    });
    /* ce qui bouge (world/rides.js) : les chevaux tournent sur la piste, la voltigeuse se balance */
    animAnimals(C, C.pois.find(p => p.name === 'Piste aux Chevaux'), 'cheval', 4, { r: 0.46, speed: 0.55, z: 0.02 });
    animTrapeze(C, C.pois.find(p => p.name === 'École de Trapèze'));
    C.traffic = [
      { type: 'van', path: laneX(3, 1), s: 2, v: 0.75, col: '#dc2626' }, { type: 'bike', path: laneX(12, -1), s: 7, v: 0.8, col: '#7c3aed' },
      { type: 'icecream', path: laneY(6, 1), s: 4, v: 0.7, col: '#f472b6' }, { type: 'bike', path: laneY(15, -1), s: 10, v: 0.8, col: '#facc15' }
    ];
    C.boats = []; C.nWalkers = 22;
    C.spots = [
      { x: 10.5, y: 10.5, z: 0.5, icon: '🐎', title: 'Le tour de piste', desc: 'Quatre chevaux également répartis sur la piste : 360 ÷ 4 = 90 degrés entre deux chevaux.' },
      { x: 4.5, y: 13.5, z: 1.4, icon: '🤸', title: 'Là-haut', desc: 'Le trapèze met 4 secondes pour un aller-retour : 15 allers-retours par minute.' }
    ];
    return C;
  },
  quest: {
    title: 'Le numéro disparu du Cirque Pythagore', piece: 'la vis de réglage',
    intro: "Ce soir, grande première au Cirque Pythagore… mais le Chat Funambule a filé avec la vis de réglage du Compas d'Or, cachée dans le coffre du magicien ! Gradins, jonglage, tours de piste : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'Monsieur Loyal', at: [6, 3], who: { id: 'loyal', name: 'Monsieur Loyal', look: 'loyal', off: [0.63, 0.63] },
        clue: "Commence par la Caisse du Cirque : Monsieur Loyal t'attend au carrefour (6 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Mesdames et messieurs… un voleur ! Il s'est caché sous les gradins. Il y a 81 places, rangées en 9 rangées égales. Le nombre de places par rangée est l'abscisse du lieu, et aussi son ordonnée. »" },
      { lvl: '6e', title: 'Sous les gradins', at: [9, 9], who: { id: 'jongleur', name: 'Le jongleur', look: 'jongleur', off: [0.63, -0.63] },
        clue: "Les gradins comptent 81 places, réparties en 9 rangées égales. Le nombre de places par rangée est l'abscisse du lieu, et aussi son ordonnée.",
        hint: 'Quel nombre, multiplié par 9, donne 81 ?',
        found: "« Hop, hop, hop ! Il m'a fait rater ma figure ! » 81 ÷ 9 = 9 : le Grand Chapiteau est en (9 ; 9). « Je lance 3 balles par seconde. Le nombre de lancers que je fais en 4 secondes est l'abscisse de l'endroit où il a couru. Son ordonnée ne change pas. »",
        proof: [['pt', [9, 9], '81 ÷ 9 = 9']] },
      { lvl: '6e', title: 'Trois balles par seconde', at: [12, 9],
        clue: "Le jongleur lance 3 balles par seconde. Le nombre de lancers en 4 secondes est l'abscisse du lieu suivant ; son ordonnée ne change pas.",
        hint: '3 lancers chaque seconde, pendant 4 secondes.',
        found: "Des traces de pattes dans le sable de la Piste aux Chevaux ! 3 × 4 = 12 : (12 ; 9). Sur la barrière, un mot : « Pour le grand final, 24 chevaux se placent régulièrement autour de la piste. L'angle entre deux chevaux voisins, en degrés, est mon abscisse. Et 360 ÷ 30, mon ordonnée. »",
        proof: [['seg', [9, 9], [12, 9]], ['pt', [12, 9], '3 × 4 = 12']] },
      { lvl: '5e', title: 'Vingt-quatre chevaux', at: [15, 12], who: { id: 'serveurcirque', name: 'Le serveur de la Buvette', look: 'serveur', off: [-0.63, 0.63] },
        clue: "24 chevaux se placent régulièrement autour de la piste ronde. L'angle entre deux chevaux voisins, en degrés, est l'abscisse du lieu ; son ordonnée est 360 ÷ 30.",
        hint: 'Un tour complet mesure 360° : on le partage en 24 angles égaux.',
        found: "« Il a commandé pour toute la troupe ! » 360 ÷ 24 = 15° et 360 ÷ 30 = 12 : la Buvette est en (15 ; 12). « Enfin… 3 barbes à papa, pour 18 € en tout. Le nombre de barbes à papa est l'abscisse de l'endroit où il est parti ; le prix d'une seule, en euros, est son ordonnée. »",
        quiz: { q: 'Et si 4 chevaux seulement se placent régulièrement autour de la piste ?', opts: ['90° entre deux chevaux', '45° entre deux chevaux', '4° entre deux chevaux', '360° entre deux chevaux'], ok: 0, why: '360 ÷ 4 = 90 : les quatre chevaux sont aux quatre « coins » de la piste, à angle droit les uns des autres.' },
        proof: [['pt', [15, 12], '360 ÷ 24 = 15°']] },
      { lvl: '6e', title: 'Trois barbes à papa', at: [3, 6], who: { id: 'canonnier', name: "L'homme-canon", look: 'canonnier', off: [0.63, 0.63] },
        clue: "Le voleur a acheté 3 barbes à papa pour 18 € en tout. Le nombre de barbes à papa est l'abscisse du lieu ; le prix d'une seule, en euros, est son ordonnée.",
        hint: 'Le prix d\'une barbe à papa : 18 ÷ 3.',
        found: "« Il voulait essayer mon canon ! » 18 ÷ 3 = 6 € : le Canon est en (3 ; 6). « Je vole 3 secondes à 4 mètres par seconde : cette distance, en mètres, est l'abscisse de sa cachette. Le grand mât mesure 30 m : la moitié est son ordonnée. » Mais la trapéziste t'appelle : elle a besoin de toi !",
        proof: [['pt', [3, 6], '18 ÷ 3 = 6']] },
      { lvl: '6e', title: 'Le chien savant', at: [6, 12], who: { id: 'acrobate', name: 'La trapéziste', look: 'acrobate', off: [0.63, -0.63] },
        deliver: { item: { name: 'le chien savant', kind: 'dog', col: '#f8fafc', col2: '#ec4899' }, spots: [[15, 6], [6, 15], [15, 9]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 5 × 3 et d'ordonnée 2 × 3. »` },
        clue: "Avant de calculer ce vol, aide la trapéziste : son chien savant a quitté l'École de Trapèze. Trois caniches blancs trottent dans le cirque ; le sien est au carrefour d'abscisse 5 × 3 et d'ordonnée 2 × 3. Va le chercher (Espace) et ramène-le devant l'École de Trapèze, en (6 ; 12).",
        hint: "5 × 3 pour l'abscisse, 2 × 3 pour l'ordonnée. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Virgule ! Il sait compter jusqu'à dix, vous savez. » 5 × 3 = 15 et 2 × 3 = 6 : il était en (15 ; 6). « Merci ! Et votre voleur ? Refaites le calcul de l'homme-canon. »",
        proof: [['pt', [15, 6], '(15 ; 6)']] },
      { lvl: '6e', title: "Le vol de l'homme-canon", at: [12, 15], who: { id: 'chatfunambule', ...THIEF('Le Chat Funambule', '#7c3aed', '#fde047'), off: [-0.63, -0.63] },
        clue: "L'homme-canon vole 3 secondes à 4 mètres par seconde : la distance, en mètres, est l'abscisse de la cachette. Le grand mât mesure 30 m : la moitié de sa hauteur est son ordonnée.",
        hint: '3 × 4 pour la distance. 30 ÷ 2 pour la moitié du mât.',
        found: "Le Chat Funambule, en équilibre sur la roulotte de la Ménagerie ! 3 × 4 = 12 m et 30 ÷ 2 = 15 m : (12 ; 15). « Miaou… quel numéro, n'est-ce pas ? Tenez, votre vis. Et applaudissez ! »",
        proof: [['pt', [12, 15], '3 × 4 ; 30 ÷ 2']] }
    ]
  }
};
