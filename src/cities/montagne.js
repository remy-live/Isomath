/* Col-des-Cimes — un village de montagne sous la neige : chalets, sapins, pics, patinoire et un téléphérique dont la cabine monte et descend.
   Thèmes : vitesse de la cabine, températures négatives (nombres relatifs), durées, fractions, périmètre. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBoxPart, makeRodPart } from '../geom/primitives.js';
import { gridCity, laneX, laneY } from '../world/grid-city.js';

export default {
  id: 'montagne',
  label: 'Col-des-Cimes', icon: '🏔️', meta: '1 carreau = 100 m • Rues : 3, 6, 9, 12, 15', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const C = gridCity({
      id: 'montagne', seed: 173, rx: [3, 6, 9, 12, 15], ry: [3, 6, 9, 12, 15],
      pal: { base: '#eef3f8', lot: '#e9eff5', grass: '#f4f8fb', pave: '#e7ecf1', hill: '#8a817c' },
      spawn: { x: 3.63, y: 2.37, yaw: 1.2 },
      lots: [
        ['lm telepherique S | Station d\'Altitude @3,15', 'lm sommet S', 'trees', 'lm chalet S | Refuge @12,15', 'hill V', 'lm sommet S | Pic du Compas @15,15'],
        ['trees', 'shop grocery S gable | Fromagerie @6,12', 'lm patinoire S | Patinoire @9,12', 'lm chalet S', 'hill V', 'trees'],
        ['trees', 'lm chalet S', 'park statue', 'shop tavern S gable | Auberge @12,9', 'lm chalet S', 'lm sommet S'],
        ['hill H', 'hill H', 'lm chalet N', 'park fountain', 'house 2 N', 'trees'],   /* deux crêtes voisines : la rue d'abscisse 3 passe dessous, en tunnel */
        ['trees', 'house 4 N', 'shop boutique N gable | École de Ski @9,6', 'lm chalet N', 'parking | Parking des Skieurs @12,6', 'lm chapelle N | Chapelle @15,6'],
        ['lm telepherique N | Gare du Téléphérique @3,3', 'lm chalet N', 'trees', 'house 0 N', 'lm chalet N', 'trees']
      ]
    });
    /* le téléphérique : un câble tendu de la gare à la station d'altitude, au-dessus des sapins, et une cabine qui fait l'aller-retour */
    const a = C.pois.find(p => p.name === 'Gare du Téléphérique'), b = C.pois.find(p => p.name === "Station d'Altitude"), zc = 1.9;
    C.parts.push(makeRodPart([a.x, a.y, zc], [b.x, b.y, zc], 0.012, '#1f2937'));
    C.anim.push({ parts: [makeRodPart([0, 0, 0], [0, 0, -0.14], 0.012, '#1f2937'), makeBoxPart(-0.11, -0.15, -0.4, 0.22, 0.3, 0.26, '#dc2626', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.115, -0.1, -0.28, 0.23, 0.2, 0.09, '#bae6fd', '#bae6fd')],
      fn: t => { const u = 0.5 - 0.5 * Math.cos(t * 0.25); return M4.T(a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, zc); } });
    C.traffic = [
      { type: 'bus', path: laneX(6, 1), s: 3, v: 0.8, col: '#dc2626' }, { type: 'van', path: laneX(12, -1), s: 8, v: 0.85, col: '#f8fafc' },
      { type: 'bike', path: laneY(9, 1), s: 5, v: 0.8, col: '#2563eb' }, { type: 'van', path: laneY(15, -1), s: 11, v: 0.85, col: '#facc15' }
    ];
    C.boats = []; C.nWalkers = 18;
    C.spots = [
      { x: 1.5, y: 9, z: 2.0, icon: '🚡', title: 'Dans la cabine', desc: 'La cabine monte de 5 mètres chaque seconde : en une minute, elle gagne 300 mètres.' },
      { x: 16.5, y: 16.5, z: 2.3, icon: '🏔️', title: 'Le Pic du Compas', desc: "Au sommet il fait −9 °C, au village 6 °C : l'écart est de 15 degrés." }
    ];
    return C;
  },
  quest: {
    title: 'Avalanche de calculs au Col-des-Cimes', piece: 'la molette',
    intro: "Au Col-des-Cimes, la neige crisse sous les pas… et le Bouquetin Oméga grimpe avec la molette du Compas d'Or ! Vitesse de la cabine, températures sous zéro, fractions : chaque calcul te donne les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'Le guide', at: [3, 3], who: { id: 'guide', name: 'Le guide de montagne', look: 'guide', off: [0.63, 0.63] },
        clue: "Commence par la Gare du Téléphérique : le guide t'attend au carrefour (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un bouquetin dans la cabine ? Je l'ai vu ! La cabine monte de 5 m chaque seconde, et il a sauté quand elle avait monté de 45 m. Le nombre de secondes qu'il a passées dedans est l'abscisse du lieu où il est allé ; son ordonnée est 6. »" },
      { lvl: '6e', title: 'La cabine monte', at: [9, 6], who: { id: 'skieuse', name: 'La monitrice de ski', look: 'skieuse', off: [-0.63, 0.63] },
        clue: "La cabine monte de 5 m chaque seconde. Le voleur a sauté quand elle avait monté de 45 m : le nombre de secondes est l'abscisse du lieu ; son ordonnée est 6.",
        hint: 'Combien de fois 5 m dans 45 m ?',
        found: "« Il a pris une paire de skis sans payer ! » 45 ÷ 5 = 9 secondes : l'École de Ski est en (9 ; 6). « Il grelottait : ce matin, il faisait −9 °C ici. À midi, il fera 6 °C. »",
        proof: [['pt', [9, 6], '45 ÷ 5 = 9 s']] },
      { lvl: '5e', title: 'Sous zéro', at: [15, 6],
        clue: "La monitrice : « Ce matin, il faisait −9 °C ; à midi, il fera 6 °C. De combien de degrés la température aura-t-elle monté ? Ce nombre est l'abscisse du lieu où il s'est réchauffé. Son ordonnée ne change pas. »",
        hint: 'De −9 à 0, on monte de 9 degrés. De 0 à 6, on monte encore de 6 degrés.',
        found: "Des traces de sabots devant la Chapelle ! De −9 °C à 6 °C, la température monte de 9 + 6 = 15 degrés : (15 ; 6). Sur la porte : « La cloche sonne un coup toutes les 20 minutes. » Elle vient justement de sonner. Gravé dessous : « Nombre de coups dans les 2 heures qui viennent = mon abscisse ; le double = mon ordonnée. »",
        quiz: { q: 'Quel calcul donne l\'écart entre −9 et 6 ?', opts: ['6 − (−9)', '6 − 9', '−9 − 6', '9 − 6'], ok: 0, why: 'L\'écart, c\'est le plus grand moins le plus petit : 6 − (−9) = 6 + 9 = 15. Soustraire un nombre négatif revient à ajouter son opposé.' },
        proof: [['seg', [9, 6], [15, 6]], ['pt', [15, 6], '6 − (−9) = 15']] },
      { lvl: '6e', title: 'La cloche', at: [6, 12], who: { id: 'berger', name: 'Le berger fromager', look: 'berger', off: [0.63, -0.63] },
        clue: "La cloche sonne un coup toutes les 20 minutes, et elle vient de sonner. Le nombre de coups qu'elle sonnera dans les 2 heures qui viennent est l'abscisse de la cachette suivante ; le double est son ordonnée.",
        hint: '2 heures = 120 minutes. Combien de fois 20 minutes dans 120 minutes ?',
        found: "« Il m'a pris du fromage ! » 120 ÷ 20 = 6 coups, et 2 × 6 = 12 : la Fromagerie est en (6 ; 12). « J'avais coupé une tomme en 12 parts égales : il en a emporté les trois quarts ! »",
        proof: [['pt', [6, 12], '120 ÷ 20 = 6']] },
      { lvl: '6e', title: 'Les trois quarts de la tomme', at: [9, 12],
        clue: "Le berger : « J'avais coupé une tomme en 12 parts égales et il en a emporté les trois quarts. Le nombre de parts emportées est l'abscisse du lieu où il les a mangées ; le nombre total de parts est son ordonnée. »",
        hint: 'Un quart de 12, c\'est 12 ÷ 4 = 3. Trois quarts, c\'est 3 fois plus.',
        found: "Des miettes de fromage au bord de la Patinoire ! Les trois quarts de 12 : 3 × 3 = 9 parts, donc (9 ; 12). Un panneau : « Patinoire : 40 m de long, 20 m de large. » Et un mot : « Son périmètre, en dizaines de mètres, est mon abscisse. Mon ordonnée vaut 3 de plus. » Mais l'aubergiste te fait de grands signes : elle a besoin de toi !",
        quiz: { q: 'Combien de parts de tomme reste-t-il au berger ?', opts: ['3', '9', '4', '1'], ok: 0, why: 'Il y avait 12 parts et le voleur en a pris 9 : il en reste 12 − 9 = 3, c\'est-à-dire un quart de la tomme.' },
        proof: [['pt', [9, 12], '3/4 de 12 = 9']] },
      { lvl: '5e', title: 'Le chien de l\'aubergiste', at: [12, 9], who: { id: 'aubergiste', name: "L'aubergiste", look: 'grandmere', off: [0.63, -0.63] },
        deliver: { item: { name: "le chien de l'aubergiste", kind: 'dog', col: '#f8fafc', col2: '#92400e' }, spots: [[3, 9], [9, 3], [3, 6]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au carrefour dont l'abscisse est l'opposé de −3 et l'ordonnée 3 − (−6). »` },
        clue: "Avant de faire le tour de la patinoire, passe à l'Auberge : le gros chien de l'aubergiste est parti dans la neige. Trois chiens se ressemblent dans le village ; le sien est au carrefour dont l'abscisse est l'opposé de −3 et l'ordonnée 3 − (−6). Va le chercher (Espace) et ramène-le devant l'Auberge, en (12 ; 9).",
        hint: "L'opposé de −3 est 3. Soustraire −6, c'est ajouter 6 : 3 − (−6) = 3 + 6.",
        found: "« Flocon ! Au chaud, vite ! » L'opposé de −3 est 3, et 3 − (−6) = 9 : il était en (3 ; 9). « Merci ! Ton bouquetin ? Relis le panneau de la patinoire. »",
        proof: [['pt', [3, 9], '(3 ; 9)']] },
      { lvl: '6e', title: 'Le tour de la patinoire', at: [12, 15], who: { id: 'bouquetinomega', ...THIEF('Le Bouquetin Oméga', '#78716c', '#e7e5e4'), off: [-0.63, -0.63] },
        clue: "La patinoire est un rectangle de 40 m de long et 20 m de large. Son périmètre, en dizaines de mètres, est l'abscisse de la cachette ; son ordonnée vaut 3 de plus.",
        hint: 'Périmètre du rectangle : 2 × (longueur + largeur). Puis 1 dizaine de mètres = 10 m.',
        found: "Le Bouquetin Oméga, au chaud dans le Refuge ! 2 × (40 + 20) = 120 m, soit 12 dizaines de mètres, et 12 + 3 = 15 : (12 ; 15). « Bêêê… tenez, votre molette. Là-haut, de toute façon, elle gelait. »",
        proof: [['pt', [12, 15], '2 × (40 + 20) = 120 m']] }
    ]
  }
};
