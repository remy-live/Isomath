/* La Fête foraine — une ville de fête : Grande Roue qui tourne, manège, chapiteau rayé, stands et confiseries.
   Thèmes : des calculs en situation (prix, durées, pourcentages, aire, heures), dont le résultat donne chaque fois les coordonnées du lieu suivant. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'foire',
  label: 'La Fête foraine', icon: '🎡', meta: '1 carreau = 100 m • Allées : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'foire', seed: 83, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      spawn: { x: 12.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['house 0 S', 'lm pagode S | Palais des Glaces @6,15', 'park fountain', 'lm chateaudeau S', 'shop icecream S flat | Glacier @12,15', 'house 3 S'],
        ['lm chapiteau S | Grand Chapiteau @3,12', 'house 2 S', 'lm manege S | Manège @9,12', 'shop cafe S mansard | Crêperie @12,12', 'parking | Parking de la Foire @15,12', 'house 1 S'],
        ['house 4 S', 'lm granderoue S | Grande Roue @6,9', 'park fountain', 'lm kiosque S | Kiosque à Musique @12,9', 'shop boutique S mansard | Stand de Tir @15,9', 'house 2 S'],
        ['house 1 N', 'shop grocery N gable | Confiserie @3,9', 'lm theatre N | Train Fantôme @9,9', 'park fountain', 'house 0 N', 'house 3 N'],
        ['lm stade N | Arène des Autos @3,6', 'house 2 N', 'shop bakery N gable | Gaufrier @9,6', 'park fountain', 'shop florist N gable | Barbe à Papa @15,6', 'house 4 N'],
        ['lm gare N | Petit Train @3,3', 'house 0 N', 'lm mairie N | Entrée de la Foire @9,3', 'shop bookshop N mansard | Billetterie @12,3', 'house 1 N', 'lm phare N | Phare de la Foire @15,3']
      ]
    });
    /* ce qui tourne : la Grande Roue (autour de son axe horizontal) et le plateau du Manège */
    const roue = C.pois.find(p => p.name === 'Grande Roue'), man = C.pois.find(p => p.name === 'Manège'), wheel = [], horses = [], R = 0.98;
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU, b = (i + 1) / 12 * TAU, p = [Math.cos(a) * R, 0, Math.sin(a) * R], q = [Math.cos(b) * R, 0, Math.sin(b) * R];
      for (const y of [-0.09, 0.09]) wheel.push(makeRodPart([p[0], y, p[2]], [q[0], y, q[2]], 0.022, '#f8fafc'), makeRodPart([0, y, 0], [p[0], y, p[2]], 0.014, '#cbd5e1'));
      const col = ['#dc2626', '#2563eb', '#16a34a', '#f59e0b'][i % 4]; wheel.push(makeBoxPart(p[0] - 0.07, -0.08, p[2] - 0.07, 0.14, 0.16, 0.14, col, col, { includeBottom: true }));   /* les nacelles */
    }
    C.anim.push({ parts: wheel, fn: t => M4.mul(M4.T(roue.x, roue.y, 1.15), M4.RY(t * 0.35)) });
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU, x = Math.cos(a) * 0.5, y = Math.sin(a) * 0.5, col = ['#f8fafc', '#fde047', '#93c5fd'][i % 3];
      horses.push(makeCylPart(x, y, 0, 0.012, 0.6, 6, '#facc15', '#facc15'), makeBoxPart(x - 0.09, y - 0.04, 0.18 + (i % 2) * 0.08, 0.18, 0.08, 0.1, col, col), makeBoxPart(x + 0.06, y - 0.03, 0.26 + (i % 2) * 0.08, 0.07, 0.06, 0.09, col, col));
    }
    C.anim.push({ parts: horses, fn: t => M4.mul(M4.T(man.x, man.y, 0.09), M4.RZ(t * 0.7)) });
    C.traffic = [
      { type: 'icecream', path: laneX(3, 1), s: 3, v: 0.85, col: '#f472b6' }, { type: 'bike', path: laneX(6, -1), s: 6, v: 0.9, col: '#16a34a' },
      { type: 'van', path: laneX(15, 1), s: 9, v: 0.95, col: '#fde047' }, { type: 'scooter', path: laneY(3, 1), s: 4, v: 1.3, col: '#7c3aed' },
      { type: 'bus', path: laneY(15, -1), s: 8, v: 0.9, col: '#dc2626' }, { type: 'bike', path: laneY(9, 1), s: 12, v: 0.85, col: '#2563eb' }
    ];
    C.boats = []; C.nWalkers = 20;
    C.spots = [
      { x: 7.5, y: 10.4, z: 2.2, icon: '🎡', title: 'Tout en haut', desc: 'La Grande Roue fait un tour en 90 secondes : quatre tours, cela fait six minutes.' },
      { x: 10.4, y: 13.3, z: 0.3, icon: '🎠', title: 'Chevaux de bois', desc: 'Six chevaux sur le plateau : un tous les 60 degrés.' },
      { x: 4.3, y: 13.5, z: 0.2, icon: '🤹', title: 'Répétition', desc: 'Le jongleur lance trois balles : il en a toujours deux en l\'air.' }
    ];
    return C;
  },
  quest: {
    title: 'Panique à la Fête foraine', piece: 'le ressort',
    intro: "La Fête foraine bat son plein… et le Chat Sigma en profite pour filer avec le ressort du Compas d'Or ! Ici, chaque indice est un calcul de tous les jours : des prix, des durées, des pourcentages. Le résultat te donne chaque fois les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'La billettiste', at: [12, 3], who: { id: 'billettiste', name: 'La billettiste', look: 'billettiste', off: [-0.63, -0.63] },
        clue: "Commence par la Billetterie : la billettiste t'attend au carrefour (12 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat masqué ? Oui ! Il a pris 3 tickets à 2 € et 1 ticket à 6 €. Il est parti vers l'attraction dont l'abscisse est le prix total, en euros, et dont l'ordonnée est 9. »" },
      { lvl: '6e', title: 'Le prix des tickets', at: [12, 9],
        clue: "Le voleur a acheté 3 tickets à 2 € et 1 ticket à 6 €. Le prix total, en euros, est l'abscisse du lieu où il est allé ; l'ordonnée est 9.",
        hint: '3 tickets à 2 € : 3 × 2. Ajoute ensuite le ticket à 6 €.',
        found: 'Un ticket déchiré au pied du Kiosque à Musique ! 3 × 2 + 6 = 12 : il était bien en (12 ; 9).',
        quiz: { q: 'Dans le calcul 6 + 3 × 2, quelle opération fait-on en premier ?', opts: ['6 + 3', '3 × 2', "Celle qu'on veut", 'La première écrite'], ok: 1, why: 'La multiplication est prioritaire sur l\'addition : 6 + 3 × 2 = 6 + 6 = 12 (et non 9 × 2 = 18).' },
        proof: [['pt', [12, 9], '3 × 2 + 6 = 12']] },
      { lvl: '5e', title: 'Quatre tours de roue', at: [6, 9], who: { id: 'forain', name: 'Le forain de la Grande Roue', look: 'forain', off: [0.63, -0.63] },
        clue: "Un musicien du Kiosque : « Il est monté sur une attraction qui fait un tour en 90 secondes, et il a fait 4 tours. La durée de son voyage, en minutes, est l'abscisse de cette attraction. L'ordonnée est toujours 9. »",
        hint: '4 tours de 90 secondes : 4 × 90 secondes. Puis convertis : 60 secondes font une minute.',
        found: "« Quatre tours, oui ! » 4 × 90 = 360 secondes, et 360 ÷ 60 = 6 minutes : la Grande Roue est en (6 ; 9). « En descendant, il a demandé où trouver de la barbe à papa. »",
        proof: [['seg', [12, 9], [6, 9]], ['pt', [6, 9], '360 s = 6 min']] },
      { lvl: '5e', title: 'Un quart, un dixième', at: [15, 6], who: { id: 'confiseuse', name: 'La marchande de barbe à papa', look: 'confiseuse', off: [-0.63, 0.63] },
        clue: "Le forain : « Le stand de barbe à papa ? Son abscisse est 25 % de 60, et son ordonnée est le dixième de 60. »",
        hint: '25 %, c\'est un quart : 60 ÷ 4. Le dixième de 60 : 60 ÷ 10.',
        found: "« Il m'a pris la plus grosse ! » 25 % de 60 = 15 et 60 ÷ 10 = 6 : le stand est en (15 ; 6). « Il voulait ensuite essayer les autos tamponneuses. »",
        quiz: { q: 'Prendre 25 % d\'un nombre, c\'est le diviser par…', opts: ['2', '4', '25', '100'], ok: 1, why: '25 % = 25/100 = 1/4 : on prend le quart, donc on divise par 4.' },
        proof: [['pt', [15, 6], '(15 ; 6)']] },
      { lvl: '5e', title: 'La piste des autos', at: [3, 6], who: { id: 'clown', name: 'Le clown', look: 'clown', off: [0.63, 0.63] },
        clue: "La marchande : « La piste des autos tamponneuses est un rectangle de 6 m de large et de 180 m² d'aire. Sa longueur, en dizaines de mètres, est l'abscisse de l'Arène ; sa largeur, en mètres, est son ordonnée. »",
        hint: "Aire d'un rectangle = longueur × largeur. Ici : longueur × 6 = 180.",
        found: "« Hou hou ! Il vient de sortir de la piste ! » 180 ÷ 6 = 30 m, soit 3 dizaines de mètres : l'Arène est en (3 ; 6). « Il court au spectacle du Grand Chapiteau… Mais attends : la gaufrière a besoin de toi ! »",
        proof: [['pt', [3, 6], '180 ÷ 6 = 30 m']] },
      { lvl: '6e', title: 'Le chien de la gaufrière', at: [9, 6], who: { id: 'gaufriere', name: "La gaufrière", look: 'grandmere', off: [0.63, -0.63] },
        deliver: { item: { name: "le chien de la gaufrière", kind: 'dog', col: '#f8fafc', col2: '#e5e7eb' }, spots: [[6, 12], [12, 6], [6, 6]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. »` },
        clue: "Avant de courir au Chapiteau, aide la gaufrière : son chien blanc s'est sauvé dans la foule. Trois chiens blancs traînent dans la fête ; le sien est au carrefour dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. Va le chercher (Espace) et ramène-le devant le Gaufrier, en (9 ; 6).",
        hint: "La moitié de 12 : 12 ÷ 2. Le double de 6 : 2 × 6. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Mon Caramel ! Merci, détective ! » La moitié de 12 est 6, le double de 6 est 12 : il était en (6 ; 12). « File vite au spectacle, il a déjà commencé ! »",
        proof: [['pt', [6, 12], '(6 ; 12)']] },
      { lvl: '6e', title: 'La fin du spectacle', at: [3, 12], who: { id: 'chatsigma', ...THIEF('Le Chat Sigma', '#78350f', '#fde68a'), off: [0.63, 0.63] },
        clue: "Le clown : « Le spectacle a commencé à 10 h 45 et il dure 1 h 18. À l'heure où il finit, le nombre d'heures est l'ordonnée du Chapiteau et le nombre de minutes est son abscisse. »",
        hint: '10 h 45 + 1 h = 11 h 45. Ajoute encore 18 minutes : 45 + 18 dépasse 60, cela fait une heure de plus.',
        found: "Le Chat Sigma, coincé à la sortie ! 10 h 45 + 1 h 18 = 12 h 03 : (3 ; 12). « Miaou… tenez, votre ressort. Mais le reste du compas est déjà loin ! »",
        proof: [['pt', [3, 12], '12 h 03']] }
    ]
  }
};
