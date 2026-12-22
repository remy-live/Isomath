/* Château-Fort — un bourg médiéval dans ses remparts : donjon, tours rondes, pont-levis, écuries, forge, lice du tournoi, vieilles ruelles.
   Thèmes : fractions d'un troupeau, conversions de masses, côté d'un carré, durées, multiplications. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'chateau',
  label: 'Château-Fort', icon: '🏰', meta: '1 carreau = 100 m • Rues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'chateau', seed: 191, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#e3dccb', lot: '#ddd5c2', pave: '#e9e2d2', road: '#cdc5b4' },
      spawn: { x: 9.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm lice S | Lice du Tournoi @3,15', 'vieux', 'lm rempart S', 'vieux', 'trees', 'lm tourronde S | Tour du Guet @15,15'],
        ['lm tourronde S', 'shop tavern S gable | Taverne @6,12', 'vieux', 'lm chapelle S | Chapelle @12,12', 'lm chaumiere S', 'trees'],
        ['trees', 'lm chaumiere S', 'lm donjon S | Donjon @9,9', 'park fountain', 'vieux', 'lm rempart S'],
        ['lm ecurie N | Écuries @3,6', 'vieux', 'park statue', 'lm marche N', 'lm chaumiere N', 'lm forge N | Forge @15,6'],
        ['trees', 'lm chaumiere N', 'vieux', 'shop bakery N gable | Fournil @12,6', 'vieux', 'lm tourronde N'],
        ['lm tourronde N', 'lm rempart N', 'lm rempart N | Pont-Levis @9,3', 'lm rempart N', 'lm rempart N', 'lm tourronde N']
      ]
    });
    C.traffic = [
      { type: 'bike', path: laneX(6, 1), s: 3, v: 0.7, col: '#92400e' }, { type: 'van', path: laneX(12, -1), s: 8, v: 0.7, col: '#a16207' },
      { type: 'bike', path: laneY(9, 1), s: 5, v: 0.7, col: '#57534e' }
    ];
    C.boats = []; C.nWalkers = 20;
    C.spots = [
      { x: 7.5, y: 10.5, z: 2.0, icon: '🏰', title: 'En haut du donjon', desc: 'Un escalier de 144 marches : à 12 marches par minute, il faut 12 minutes pour arriver en haut.' },
      { x: 1.5, y: 16.5, z: 0.6, icon: '🐎', title: 'Le tournoi', desc: 'La lice mesure 160 m de long : deux cavaliers partis des deux bouts se croisent au milieu, à 80 m.' }
    ];
    return C;
  },
  quest: {
    title: 'Le voleur du Château-Fort', piece: 'la charnière',
    intro: "Oyez ! La charnière du Compas d'Or a été cachée dans le trésor du Château-Fort… et le Chat Blason vient de s'en emparer. Chevaux, fers, salle du trône : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'Le garde', at: [9, 3], who: { id: 'garde', name: 'Le garde du Pont-Levis', look: 'garde', off: [0.63, 0.63] },
        clue: "Commence par le Pont-Levis : le garde t'attend au carrefour (9 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Halte ! Ah, c'est vous, détective. Un chat a filé vers les chevaux. Nous en avons 18 : un sixième est sorti ce matin, un tiers est resté au pré. Le nombre de chevaux sortis est l'abscisse du lieu ; le nombre de chevaux au pré est son ordonnée. »" },
      { lvl: '6e', title: 'Les chevaux du château', at: [3, 6], who: { id: 'palefrenier', name: 'Le palefrenier', look: 'palefrenier', off: [0.63, -0.63] },
        clue: "Le château a 18 chevaux. Un sixième est sorti, un tiers est au pré. Le nombre de chevaux sortis est l'abscisse du lieu ; le nombre de chevaux au pré est son ordonnée.",
        hint: 'Un sixième de 18 : 18 ÷ 6. Un tiers de 18 : 18 ÷ 3.',
        found: "« Il a effrayé mes bêtes ! » 18 ÷ 6 = 3 et 18 ÷ 3 = 6 : les Écuries sont en (3 ; 6). « Il voulait des fers. Un fer pèse 250 g, il en faut 4 par cheval, et le forgeron en prépare pour 15 chevaux. »",
        quiz: { q: 'Combien de chevaux sont encore dans les écuries ?', opts: ['9', '3', '6', '12'], ok: 0, why: '3 sont sortis et 6 sont au pré : 18 − 3 − 6 = 9. C\'est la moitié des 18 chevaux, car 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.' },
        proof: [['pt', [3, 6], '18 ÷ 6 ; 18 ÷ 3']] },
      { lvl: '5e', title: 'Le poids des fers', at: [15, 6], who: { id: 'forgeron', name: 'Le forgeron', look: 'forgeron', off: [-0.63, 0.63] },
        clue: "Le palefrenier : « Un fer pèse 250 g et il en faut 4 par cheval. La masse des fers de 15 chevaux, en kilogrammes, est l'abscisse du lieu où on les fabrique. Son ordonnée ne change pas. »",
        hint: '4 fers de 250 g, cela fait 1 000 g, donc 1 kg par cheval.',
        found: "« Il a failli se brûler les moustaches ! » 4 × 250 g = 1 kg par cheval, soit 15 kg pour 15 chevaux : la Forge est en (15 ; 6). « Il parlait de la salle du trône : un carré de 81 m². »",
        proof: [['seg', [3, 6], [15, 6]], ['pt', [15, 6], '15 kg']] },
      { lvl: '5e', title: 'La salle du trône', at: [9, 9],
        clue: "Le forgeron : « La salle du trône est un carré de 81 m² d'aire. La longueur de son côté, en mètres, est l'abscisse du bâtiment où elle se trouve, et aussi son ordonnée. »",
        hint: "L'aire d'un carré, c'est côté × côté. Quel nombre, multiplié par lui-même, donne 81 ?",
        found: "Des poils de chat sur le trône ! 9 × 9 = 81 : le côté mesure 9 m et le Donjon est en (9 ; 9). Dans l'escalier, un mot : « 144 marches, 12 marches par minute. Le temps de la montée, en minutes, est mon ordonnée. Mon abscisse en est la moitié. »",
        quiz: { q: 'Quel est le périmètre de la salle du trône ?', opts: ['36 m', '81 m', '18 m', '324 m'], ok: 0, why: 'Un carré a quatre côtés égaux : 4 × 9 = 36 m. Ne confonds pas avec l\'aire, 9 × 9 = 81 m².' },
        proof: [['pt', [9, 9], '9 × 9 = 81']] },
      { lvl: '6e', title: "L'escalier du donjon", at: [6, 12], who: { id: 'taverniere', name: 'La tavernière', look: 'taverniere', off: [-0.63, -0.63] },
        clue: "L'escalier du donjon a 144 marches, et le voleur en monte 12 par minute. La durée de la montée, en minutes, est l'ordonnée du lieu suivant ; son abscisse en est la moitié.",
        hint: 'Combien de fois 12 dans 144 ? Puis prends la moitié.',
        found: "« Il a vidé trois gobelets ! » 144 ÷ 12 = 12 minutes, et 12 ÷ 2 = 6 : la Taverne est en (6 ; 12). « Trois gobelets à 5 sous : le prix, en sous, est l'abscisse de sa cachette, et aussi son ordonnée. » Mais le moine de la Chapelle te fait signe : il a besoin de toi !",
        proof: [['pt', [6, 12], '144 ÷ 12 = 12']] },
      { lvl: '6e', title: 'Le chat du moine', at: [12, 12], who: { id: 'moine', name: 'Le moine', look: 'moine', off: [0.63, -0.63] },
        deliver: { item: { name: 'le chat du moine', kind: 'cat', col: '#f8fafc', col2: '#d6d3d1' }, spots: [[15, 9], [9, 15], [15, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour d'abscisse 45 ÷ 3 et d'ordonnée 3 × 3. »` },
        clue: "Avant de compter les sous, aide le moine : son chat blanc s'est faufilé hors de la Chapelle. Trois chats blancs rôdent dans le bourg ; le sien est au carrefour d'abscisse 45 ÷ 3 et d'ordonnée 3 × 3. Va le chercher (Espace) et ramène-le devant la Chapelle, en (12 ; 12).",
        hint: "45 ÷ 3 pour l'abscisse, 3 × 3 pour l'ordonnée. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Abaque ! Mon fidèle compagnon ! » 45 ÷ 3 = 15 et 3 × 3 = 9 : il était en (15 ; 9). « Soyez béni, détective. Et maintenant, comptez les sous de la tavernière. »",
        proof: [['pt', [15, 9], '(15 ; 9)']] },
      { lvl: '6e', title: 'Trois gobelets', at: [15, 15], who: { id: 'chatblason', ...THIEF('Le Chat Blason', '#1e3a8a', '#fde047'), off: [-0.63, -0.63] },
        clue: "Le voleur a bu trois gobelets à 5 sous. Le prix total, en sous, est l'abscisse de sa cachette, et aussi son ordonnée.",
        hint: '3 gobelets à 5 sous : 3 × 5.',
        found: "Le Chat Blason, perché au pied de la Tour du Guet ! 3 × 5 = 15 sous : (15 ; 15). « Miaou, messire… je rends la charnière. Mais avouez que j'ai bien compté ! »",
        proof: [['pt', [15, 15], '3 × 5 = 15']] }
    ]
  }
};
