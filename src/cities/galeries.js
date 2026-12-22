/* Les Galeries Fibonacci — un centre commercial à ciel ouvert : la Grande Galerie sous sa verrière et douze magasins où l'on entre.
   Thèmes : fractions d'une somme, prix et monnaie, soldes en pourcentages, lots « 3 pour 2 », multiplications. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'galeries',
  label: 'Les Galeries Fibonacci', icon: '🛍️', meta: '1 carreau = 100 m • Allées : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'galeries', seed: 233, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#ece7f3', lot: '#e6e0ee', pave: '#f1edf6' },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['shop icecream S flat | Glacier @3,15', 'parking', 'shop cafe S mansard | Salon de Thé @9,15', 'shop pharmacy S flat | Pharmacie @12,15', 'parking', 'shop florist S gable | Fleuriste @15,15'],
        ['parking', 'house 1 S', 'park fountain', 'shop bookshop S mansard | Librairie @12,12', 'house 3 S', 'parking'],
        ['house 0 S', 'shop boutique S flat | Magasin de Jouets @6,9', 'lm galerie S | Grande Galerie @9,9', 'lm galerie S', 'park statue', 'shop boutique S flat | Magasin de Sport @15,9'],
        ['parking', 'shop boutique N mansard | Prêt-à-Porter @6,6', 'park fountain', 'lm galerie N', 'house 2 N', 'parking'],
        ['house 4 N', 'park kiosk', 'shop bakery N gable | Boulangerie @9,6', 'parking', 'shop grocery N flat | Supermarché @12,3', 'house 5 N'],
        ['shop bookshop N flat | Banque @3,3', 'parking', 'shop cafe N flat | La Poste @9,3', 'house 1 N', 'parking', 'house 0 N']
      ]
    });
    C.traffic = [
      { type: 'bus', path: laneX(6, 1), s: 3, v: 0.85, col: '#7c3aed' }, { type: 'truck', path: laneX(12, -1), s: 8, v: 0.85, col: '#f97316' }, { type: 'taxi', path: laneX(15, 1), s: 4, v: 0.95, col: '#facc15' },
      { type: 'bike', path: laneY(9, 1), s: 5, v: 0.85, col: '#ec4899' }, { type: 'trottinette', path: laneY(15, -1), s: 11, v: 1.0, col: '#06b6d4' }, { type: 'trottinette', path: laneY(3, 1), s: 5, v: 0.95, col: '#f97316' }
    ];
    C.boats = []; C.nWalkers = 26;
    C.spots = [
      { x: 7.5, y: 10.5, z: 1.2, icon: '🛍️', title: 'Sous la verrière', desc: 'Soldes : −50 %, puis encore −50 % sur le nouveau prix. Il reste un quart du prix de départ, pas zéro !' },
      { x: 10.5, y: 13.5, z: 0.4, icon: '⛲', title: 'La fontaine aux pièces', desc: 'Vingt pièces de 5 centimes au fond de l\'eau : cela fait 1 euro.' }
    ];
    return C;
  },
  quest: {
    title: 'Soldes mouvementés aux Galeries', piece: 'le crayon',
    intro: "Premier jour des soldes aux Galeries Fibonacci : dans la cohue, le Chat Étiquette a volé le crayon du Compas d'Or ! Il fait ses courses en fuyant. Prix, monnaie, réductions : chaque calcul te donne les coordonnées du magasin suivant. Et tu peux entrer dans tous les magasins !",
    steps: [
      { lvl: '6e', title: 'Le banquier', at: [3, 3], who: { id: 'banquiergal', name: 'Le banquier', look: 'banquier', off: [0.63, 0.63] },
        clue: "Commence par la Banque : le banquier t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat a retiré 60 € au distributeur ! Il a dit qu'il en dépenserait un cinquième pour manger. Cette somme, en euros, est l'abscisse du magasin où il est allé ; le quart de cette somme est son ordonnée. »" },
      { lvl: '6e', title: 'Un cinquième de 60 €', at: [12, 3], who: { id: 'caissiere', name: 'La caissière du Supermarché', look: 'caissiere', off: [-0.63, 0.63] },
        clue: "Le voleur a retiré 60 € et en dépense un cinquième. Cette somme, en euros, est l'abscisse du magasin ; le quart de cette somme est son ordonnée.",
        hint: 'Un cinquième de 60 : 60 ÷ 5. Puis le quart du résultat.',
        found: "« Il vient de passer à ma caisse ! » 60 ÷ 5 = 12 € et 12 ÷ 4 = 3 : le Supermarché est en (12 ; 3). « Il a pris 4 paquets de biscuits à 1,50 € et m'a donné 15 €. Le prix des biscuits est l'abscisse du magasin où il allait ; la monnaie que je lui ai rendue est son ordonnée. »",
        proof: [['pt', [12, 3], '60 ÷ 5 = 12']] },
      { lvl: '6e', title: 'Quatre paquets de biscuits', at: [6, 9],
        clue: "Le voleur a pris 4 paquets à 1,50 € et a payé avec 15 €. Le prix total, en euros, est l'abscisse du magasin suivant ; la monnaie rendue est son ordonnée.",
        hint: '4 × 1,50 € : quatre fois 1 €, et quatre fois 50 centimes. Puis 15 moins ce prix.',
        found: "Des miettes de biscuit devant le Magasin de Jouets ! 4 × 1,50 = 6 € et 15 − 6 = 9 € : (6 ; 9). En vitrine, une étiquette arrachée : « Jeu de société : 20 €, soldé à −25 %. » Au dos : « Le nouveau prix est mon abscisse. Mon ordonnée ne change pas. »",
        proof: [['pt', [6, 9], '15 − 6 = 9']] },
      { lvl: '5e', title: 'Soldé à −25 %', at: [15, 9], who: { id: 'vendeursport', name: 'Le vendeur de sport', look: 'sportif', off: [-0.63, -0.63] },
        clue: "Un jeu à 20 € est soldé à −25 %. Son nouveau prix, en euros, est l'abscisse du magasin suivant ; son ordonnée ne change pas.",
        hint: '25 % de 20 €, c\'est le quart : 5 €. On les enlève du prix.',
        found: "« Il a essayé toutes les baskets ! » 20 − 5 = 15 € : le Magasin de Sport est en (15 ; 9). « Puis il a profité de mon offre : 3 ballons pour le prix de 2. Un ballon coûte 6 €. Ce qu'il a payé pour 3 ballons est l'abscisse du magasin où il est reparti, et aussi son ordonnée. »",
        quiz: { q: 'Quel calcul donne directement le prix soldé à −25 % ?', opts: ['20 × 0,75', '20 × 0,25', '20 − 25', '20 ÷ 25'], ok: 0, why: 'Enlever 25 %, c\'est garder 75 % du prix : 20 × 0,75 = 15 €. 20 × 0,25 = 5 € donne seulement la réduction.' },
        proof: [['seg', [6, 9], [15, 9]], ['pt', [15, 9], '20 − 5 = 15']] },
      { lvl: '6e', title: 'Trois pour le prix de deux', at: [12, 12], who: { id: 'libraire', name: 'La libraire', look: 'biblio', off: [0.63, -0.63] },
        clue: "Offre du Magasin de Sport : 3 ballons pour le prix de 2. Un ballon coûte 6 €. Le prix payé pour 3 ballons, en euros, est l'abscisse du magasin suivant, et aussi son ordonnée.",
        hint: 'On ne paie que 2 ballons : 2 × 6.',
        found: "« Chut… il lisait une bande dessinée sans la payer ! » 2 × 6 = 12 € : la Librairie est en (12 ; 12). « Il a quand même acheté 5 cahiers à 3 €. Ce prix, en euros, est l'ordonnée de sa cachette ; son abscisse en est le cinquième. » Mais la fleuriste te fait de grands signes : elle a besoin de toi !",
        proof: [['pt', [12, 12], '2 × 6 = 12']] },
      { lvl: '5e', title: 'Le chat de la fleuriste', at: [15, 15], who: { id: 'fleuristegal', name: 'La fleuriste', look: 'fleuriste', off: [-0.63, -0.63] },
        deliver: { item: { name: 'le chat de la fleuriste', kind: 'cat', col: '#a8a29e', col2: '#f8fafc' }, spots: [[9, 6], [6, 6], [9, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est 10 % de 90 et l'ordonnée 50 % de 12. »` },
        clue: "Avant de compter les cahiers, aide la fleuriste : son chat gris s'est perdu dans les allées. Trois chats gris s'y promènent ; le sien est au carrefour dont l'abscisse est 10 % de 90 et l'ordonnée 50 % de 12. Va le chercher (Espace) et ramène-le devant le Fleuriste, en (15 ; 15).",
        hint: '10 % d\'un nombre, c\'est son dixième. 50 %, c\'est sa moitié.',
        found: "« Pétunia ! Ma jolie ! » 10 % de 90 = 9 et 50 % de 12 = 6 : elle était en (9 ; 6). « Merci, détective ! Et votre voleur ? Pensez aux cahiers de la libraire. »",
        proof: [['pt', [9, 6], '(9 ; 6)']] },
      { lvl: '6e', title: 'Cinq cahiers', at: [3, 15], who: { id: 'chatetiquette', ...THIEF('Le Chat Étiquette', '#be185d', '#fbcfe8'), off: [0.63, -0.63] },
        clue: "Le voleur a acheté 5 cahiers à 3 €. Le prix total, en euros, est l'ordonnée de sa cachette ; son abscisse en est le cinquième.",
        hint: '5 × 3 pour l\'ordonnée. Le cinquième : on divise par 5.',
        found: "Le Chat Étiquette, une glace à la patte, devant le Glacier ! 5 × 3 = 15 € et 15 ÷ 5 = 3 : (3 ; 15). « Miaou… j'ai tout payé, sauf le crayon. Le voilà ! »",
        proof: [['pt', [3, 15], '5 × 3 = 15']] }
    ]
  }
};
