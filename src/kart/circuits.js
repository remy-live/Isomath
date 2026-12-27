/* Les dix circuits du Grand Prix, en deux coupes. points : le tracé [x, y, z] dans un monde de 64 carreaux de côté (kart/piste.js en fait une boucle lisse ; la ligne de départ est au premier point) ; w : la demi-largeur de la chaussée.
   turbos [où, côté], sauts et pieces [où, côté, combien] : « où » est une fraction du tour ; côté : 0 à gauche, 1 au milieu, 2 à droite. Les portes se placent toutes seules (kart/portes.js), et ce qui gênerait une réponse s'écarte. ciel : l'ambiance du circuit (les mêmes champs que game/themes.js), brume : ce qu'on ne voit plus au loin.
   Le terrain et le décor : kart/decors.js, kart/decors-legendes.js. */
import { rgbf } from '../game/themes.js';

const JOUR = { mode: 0, light: [0.46, 0.46, 0.72], tint: [1, 1, 1], sun: [0.62, -0.44], shadow: 0.225, shadowCol: [0.08, 0.1, 0.2], glint: 1, glintCol: [1, 1, 1], lineCol: [0.06, 0.09, 0.16, 0.2] };
const ciel = (haut, horizon, o) => ({ ...JOUR, bg: rgbf(horizon), sky: [rgbf(haut), rgbf(horizon)], ...o, waterA: rgbf(o.waterA || '#2f7fd0'), waterB: rgbf(o.waterB || '#62b4ef') });
const haut = (pts, k) => pts.map(p => [p[0], p[1], p[2] * k]);

export const CIRCUITS = [
  { id: 'plage', nom: 'Sable-d\'Or', mot: 'Palmiers, ponton et bord de mer', w: 2, noie: -0.75, musique: [57, 'soleil'],
    points: [[31, 9, 0.5], [45, 10, 0.5], [54, 17, 0.5], [54, 27, 0.6], [46, 31.5, 0.8], [40.5, 37, 0.9], [44, 45, 0.7], [40, 54, 0.6], [28, 55, 0.55], [19, 48.5, 0.55], [20, 39, 0.9], [24, 31.5, 1.3], [18.5, 25, 0.8], [10, 19, 0.5], [16, 10, 0.5]],
    turbos: [[0.05, 1], [0.28, 0], [0.5, 2], [0.72, 1], [0.94, 0]], sauts: [0.47], pieces: [[0.07, 0, 4], [0.21, 2, 4], [0.33, 1, 5], [0.55, 0, 4], [0.68, 2, 4], [0.79, 1, 5], [0.96, 2, 4]],
    ciel: ciel('#2f8fe6', '#d8f1ff', { waterA: '#1789c9', waterB: '#53cfe6', glint: 1.3 }), brume: 0.02, porte: '#0ea5e9',
    piste: { sol: '#8b8f98', sol2: '#868a93', trait: '#ffffff', milieu: true, bord: '#e7d3a1', vib: ['#ef4444', '#ffffff'], cote: '#f3dfae', talus: '#efd59b', pont: '#b98149' }, barriere: { h: 0.2, cols: ['#ffffff', '#38bdf8'], haut: '#f8fafc' }, dessous: '#8a5a2f' },
  { id: 'montagne', nom: 'Col-des-Cimes', mot: 'Neige, tunnel et grand saut', w: 2, noie: -9, musique: [52, 'cimes'],
    points: haut([[32, 8, 0.4], [46, 9, 0.6], [55, 16, 1.4], [54, 27, 2.6], [44, 29, 3.4], [37, 24, 3.9], [28, 27, 4.4], [30, 37, 4.6], [42, 40, 4.2], [50, 47, 3.4], [44, 56, 2.4], [30, 55, 1.8], [17, 52, 1.6], [11, 42, 1.4], [16, 32, 1.0], [11, 22, 0.6], [18, 11, 0.4]], 1.45),
    turbos: [[0.04, 1], [0.2, 0], [0.42, 2], [0.62, 0], [0.8, 1]], sauts: [0.597], pieces: [[0.06, 2, 4], [0.16, 0, 5], [0.35, 1, 4], [0.46, 0, 4], [0.6, 2, 4], [0.76, 1, 5], [0.95, 0, 4]],
    ciel: ciel('#4f8fdc', '#e6f1fb', { tint: [0.98, 1, 1.05], shadowCol: [0.14, 0.24, 0.5], shadow: 0.2 }), brume: 0.022, porte: '#dc2626',
    piste: { sol: '#7d8796', sol2: '#78818f', trait: '#ffffff', milieu: true, bord: '#dfe9f3', vib: ['#dc2626', '#ffffff'], cote: '#f1f6fc', talus: '#e3edf7', pont: '#8d6b4a' }, barriere: { h: 0.22, cols: ['#dc2626', '#ffffff'], haut: '#f8fafc' }, dessous: '#5f4630' },
  { id: 'ville', nom: 'Géomé-Ville, la nuit', mot: 'Néons, gratte-ciel et pont tournant', w: 2, noie: -9, musique: [50, 'nuit'],
    points: [[30, 10, 0.2], [44, 9, 0.2], [54, 14, 0.2], [54, 26, 0.3], [46, 32, 0.9], [34, 33, 2.9], [22, 34, 2.8], [11, 38, 1.1], [10, 49, 0.3], [20, 55, 0.2], [30, 50, 0.2], [32.5, 40, 0.2], [32, 27, 0.2], [24, 20.5, 0.2], [14, 21.5, 0.2], [9, 15, 0.2], [17, 9, 0.2]],
    turbos: [[0.04, 1], [0.18, 2], [0.37, 0], [0.56, 1], [0.76, 2]], sauts: [0.352], pieces: [[0.14, 1, 4], [0.23, 0, 4], [0.33, 2, 5], [0.5, 0, 4], [0.6, 1, 4], [0.8, 0, 4], [0.94, 2, 5]],
    ciel: ciel('#070b1f', '#3b2a63', { tint: [0.86, 0.9, 1.2], night: 1, sun: [-0.42, -0.5], shadow: 0.19, shadowCol: [0.02, 0.02, 0.09], light: [0.3, 0.5, 0.8], lineCol: [0, 0, 0, 0.3], waterA: '#0a1733', waterB: '#1b3463' }), brume: 0.017, porte: '#ec4899',
    piste: { sol: '#4b5468', sol2: '#475064', trait: '#dbeafe', milieu: true, bord: '#22d3ee', vib: ['#ec4899', '#22d3ee'], cote: '#5b647a', talus: '#465067', pont: '#64748b', neon: true }, barriere: { h: 0.2, cols: ['#ec4899', '#8b5cf6', '#22d3ee', '#8b5cf6'], neon: true }, dessous: '#334155' },
  { id: 'volcan', nom: 'Le Volcan', mot: 'Coulées de lave et ponts de pierre', w: 2, noie: -0.4, musique: [45, 'lave'],
    points: haut([[31, 8, 0.7], [44, 10, 0.9], [53, 18, 1.6], [51, 29, 2.4], [55, 40, 2.0], [48, 51, 1.4], [36, 55, 1.8], [26, 50.5, 2.6], [15, 53, 2.0], [9, 43.5, 1.2], [14, 34, 1.2], [10.5, 24.5, 1.6], [16, 16, 1.0], [21, 9, 0.7]], 1.35),
    turbos: [[0.05, 1], [0.26, 2], [0.48, 0], [0.74, 1], [0.95, 2]], sauts: [0.332, 0.852], pieces: [[0.07, 2, 4], [0.18, 0, 5], [0.41, 1, 4], [0.54, 2, 5], [0.7, 0, 4], [0.8, 2, 4], [0.92, 0, 4]],
    ciel: ciel('#3a1030', '#f0743e', { tint: [1.04, 0.86, 0.82], glow: 0.92, light: [-0.5, 0.35, 0.6], sun: [0.7, -0.45], shadow: 0.23, shadowCol: [0.14, 0.03, 0.09], glint: 1.4, glintCol: [1, 0.9, 0.4], waterA: '#d9340b', waterB: '#ffa11f', lineCol: [0.1, 0.02, 0.02, 0.3] }), brume: 0.02, porte: '#f97316',
    piste: { sol: '#5f565c', sol2: '#5a5157', trait: '#ffd9a0', milieu: true, bord: '#7a6a66', vib: ['#facc15', '#1f1720'], cote: '#4a3f45', talus: '#3b3137', pont: '#6b5a55' }, barriere: { h: 0.22, cols: ['#facc15', '#292026'], haut: '#3b3036' }, dessous: '#4a3b38' },
  { id: 'neopolis', nom: 'L\'Anneau de Néopolis', mot: 'Une piste arc-en-ciel au-dessus des nuages', w: 2, noie: -9, sansPile: true, musique: [55, 'etoiles'],
    points: haut([[32, 8, 1], [47, 9, 1.4], [56, 19, 2.6], [50, 29, 4.2], [38, 26.5, 5.2], [27.5, 31, 5.0], [33, 40.5, 3.6], [46, 42, 2.4], [52.5, 50, 2.6], [41, 57, 3.4], [24, 55, 3.0], [12, 48, 2.2], [15, 36, 3.4], [9, 25, 3.0], [14, 13, 1.6]], 1.5),
    turbos: [[0.04, 1], [0.18, 0], [0.38, 2], [0.58, 1], [0.78, 0], [0.95, 2]], sauts: [0.39, 0.613], pieces: [[0.12, 2, 5], [0.23, 1, 5], [0.42, 0, 4], [0.53, 2, 5], [0.63, 0, 4], [0.82, 1, 5], [0.92, 0, 4]],
    ciel: ciel('#120a3a', '#c06bd6', { tint: [0.86, 0.84, 1.06], night: 1, sun: [-0.42, -0.5], shadow: 0.17, shadowCol: [0.12, 0.05, 0.3], light: [0.3, 0.5, 0.8], lineCol: [0.05, 0, 0.15, 0.28] }), brume: 0.012, porte: '#22d3ee',
    piste: { sol: '#ffffff', sol2: '#ffffff', arc: ['#f0568a', '#f2784b', '#f0a93a', '#c9c43c', '#5fbf6a', '#35b3b0', '#4a93e6', '#7a78e8', '#b566dd'], trait: '#ffffff', bord: '#e0f2fe', vib: ['#ffffff', '#67e8f9'], cote: '#4c3f8f', pont: '#4c3f8f', neon: true }, barriere: { h: 0.24, cols: ['#a5f3fc'], neon: true, alpha: 0.55 }, dessous: '#3b2f7a' },
  { id: 'jungle', nom: 'La Jungle perdue', mot: 'Un temple, une cascade et des lianes', w: 2, noie: -0.9, musique: [50, 'tamtam'],
    points: [[30, 8, 0.6], [43, 8.5, 0.7], [54, 14, 1.1], [54.5, 26, 1.9], [45, 32, 2.9], [34, 30, 3.5], [26, 36, 3.3], [30, 45, 2.6], [42, 44.5, 1.9], [53, 47, 1.4], [49, 56, 1.0], [35, 56, 0.8], [20, 56, 0.8], [10, 49, 1.0], [11, 37, 1.6], [16.5, 27, 2.0], [10.5, 17, 1.2], [18, 8.5, 0.7]],
    turbos: [[0.05, 1], [0.21, 0], [0.4, 2], [0.62, 1], [0.86, 0]], sauts: [0.41, 0.605], pieces: [[0.08, 0, 5], [0.19, 2, 4], [0.36, 1, 5], [0.48, 0, 4], [0.6, 2, 5], [0.72, 1, 4], [0.84, 2, 4], [0.95, 0, 4]],
    ciel: ciel('#3aa0c9', '#d7f2c9', { tint: [0.99, 1.03, 0.94], shadowCol: [0.05, 0.16, 0.1], waterA: '#1f8f7a', waterB: '#63cfae', glint: 1.2 }), brume: 0.024, porte: '#15803d',
    piste: { sol: '#a5835c', sol2: '#9d7b55', trait: '#fef3c7', milieu: true, bord: '#c9b07a', vib: ['#16a34a', '#fef3c7'], cote: '#6fae5a', talus: '#4f9a4f', pont: '#8a6242' }, barriere: { h: 0.22, cols: ['#8a5a2f', '#a06a38'], haut: '#c08a4e' }, dessous: '#5c3f28' },
  { id: 'pyramides', nom: 'La Vallée des Pyramides', mot: 'La route traverse une pyramide !', w: 2, noie: -9, musique: [52, 'desert'],
    points: [[34, 8, 0.6], [48, 9, 0.8], [56, 18, 1.5], [52, 29, 2.3], [42, 33, 2.6], [40, 43, 2.1], [49, 50.5, 1.5], [42, 57.5, 1.2], [28, 57, 1.1], [14, 56.5, 1.0], [8, 46, 0.8], [15, 37, 1.3], [26, 33, 1.8], [27, 23, 1.5], [17, 21, 1.0], [9.5, 15, 0.7], [19, 8, 0.6]],
    turbos: [[0.05, 1], [0.17, 2], [0.32, 0], [0.55, 1], [0.8, 2]], sauts: [0.145, 0.66], pieces: [[0.08, 2, 5], [0.15, 0, 4], [0.29, 1, 4], [0.38, 2, 4], [0.47, 1, 5], [0.6, 0, 4], [0.76, 1, 5], [0.93, 2, 4]],
    ciel: ciel('#3f9fe0', '#ffe3b0', { tint: [1.04, 0.99, 0.9], sun: [0.8, -0.5], shadowCol: [0.24, 0.13, 0.12], shadow: 0.21 }), brume: 0.019, porte: '#0e7490',
    piste: { sol: '#c2a06a', sol2: '#ba9863', trait: '#fff7e0', milieu: true, bord: '#e9cd92', vib: ['#0e7490', '#fef3c7'], cote: '#efd196', talus: '#e6c380', pont: '#b98f55' }, barriere: { h: 0.24, cols: ['#d9b271', '#cfa765', '#0e7490', '#cfa765'], haut: '#f0d59b' }, dessous: '#a67c45' },
  { id: 'bonbons', nom: 'Le Royaume des bonbons', mot: 'Un cœur en sucre autour du gâteau', w: 2, noie: -9, musique: [60, 'sucre'],
    points: [[42, 17, 0.8], [51, 26, 1.0], [57, 38, 1.4], [54, 50, 2.0], [44, 54, 2.5], [35.5, 48, 2.2], [32, 43, 1.8], [28.5, 48, 2.2], [20, 54, 2.6], [10, 50, 2.0], [7, 38, 1.4], [13, 26, 1.0], [22, 17, 0.8], [27, 9, 0.7], [36, 9, 0.7]],
    turbos: [[0.06, 1], [0.2, 2], [0.45, 0], [0.62, 1], [0.8, 2]], sauts: [0.335, 0.685], pieces: [[0.1, 0, 5], [0.18, 1, 4], [0.33, 2, 5], [0.42, 1, 4], [0.52, 0, 5], [0.76, 1, 5], [0.88, 2, 4]],
    ciel: ciel('#8fc9ff', '#ffe4f1', { tint: [1.03, 1, 1.02], shadowCol: [0.32, 0.12, 0.3], shadow: 0.2 }), brume: 0.018, porte: '#db2777',
    piste: { sol: '#8a5a44', sol2: '#83543f', trait: '#fff7ed', milieu: true, bord: '#ffd9ea', vib: ['#ec4899', '#ffffff'], cote: '#ffe1ef', talus: '#ffc4dd', pont: '#d9985a' }, barriere: { h: 0.24, cols: ['#ffffff', '#f472b6'], haut: '#fff7ed' }, dessous: '#b9723a' },
  { id: 'ocean', nom: 'La Cité sous la mer', mot: 'Un tunnel de verre au milieu des poissons', w: 2, noie: -9, musique: [48, 'abysses'],
    points: [[31, 8, 0.6], [45, 8, 0.7], [55, 16, 1.0], [56, 29, 1.5], [54, 42, 2.3], [45, 51, 3.3], [32, 50, 3.9], [23, 41, 3.9], [27, 30, 3.6], [39, 28, 2.6], [43, 37, 1.7], [36, 42.5, 1.0], [22, 45, 0.7], [17, 54, 0.6], [9, 47, 0.6], [11, 34, 0.8], [15, 23, 1.2], [9, 14, 0.8], [18, 8, 0.6]],
    turbos: [[0.05, 1], [0.16, 0], [0.33, 2], [0.5, 1], [0.6, 0], [0.82, 1]], sauts: [0.163, 0.765], pieces: [[0.09, 2, 5], [0.15, 1, 4], [0.29, 0, 5], [0.38, 2, 5], [0.47, 1, 4], [0.57, 0, 4], [0.66, 1, 4], [0.86, 2, 4], [0.95, 1, 4]],
    ciel: ciel('#0a5f9e', '#3fb3cf', { tint: [0.93, 1.02, 1.12], shadowCol: [0.03, 0.14, 0.3], shadow: 0.19, light: [0.25, 0.35, 0.9], sun: [0.45, -0.35] }), brume: 0.034, porte: '#0891b2',
    piste: { sol: '#8fa9ad', sol2: '#88a2a6', trait: '#ffffff', milieu: true, bord: '#e6e2c4', vib: ['#fb7185', '#ffffff'], cote: '#dbe0c0', talus: '#c9d1ae', pont: '#6f9aa8' }, barriere: { h: 0.24, cols: ['#22d3ee', '#ffffff', '#ff8fa3', '#ffffff'], haut: '#ecfeff', neon: true }, dessous: '#4a7f94' },
  { id: 'manoir', nom: 'Le Manoir hanté', mot: 'Citrouilles, fantômes et pleine lune', w: 2, noie: -9, musique: [45, 'fantomes'],
    points: [[29, 9, 0.6], [43, 8, 0.6], [54, 14, 0.8], [55, 26, 1.0], [45, 32, 0.9], [32, 32, 0.7], [18, 32, 0.8], [8.5, 38, 1.1], [9.5, 50, 1.8], [20, 56, 2.6], [31, 52, 3.3], [32, 42, 3.8], [32, 31, 3.8], [31, 21, 3.0], [21, 19, 1.8], [11, 22, 1.1], [8.5, 13, 0.7], [17, 8.5, 0.6]],
    turbos: [[0.05, 1], [0.2, 2], [0.37, 0], [0.55, 1], [0.76, 2]], sauts: [0.205, 0.655], pieces: [[0.09, 0, 5], [0.17, 1, 4], [0.29, 2, 5], [0.43, 1, 4], [0.52, 0, 4], [0.64, 1, 5], [0.72, 0, 4], [0.83, 2, 4]],
    ciel: ciel('#0c0820', '#5a3572', { tint: [0.92, 0.88, 1.12], night: 1, sun: [-0.5, 0.42], shadow: 0.2, shadowCol: [0.03, 0.01, 0.08], light: [-0.35, 0.45, 0.8], lineCol: [0, 0, 0, 0.32] }), brume: 0.021, porte: '#ea580c',
    piste: { sol: '#5a5470', sol2: '#545069', trait: '#ffd9a0', milieu: true, bord: '#6f6690', vib: ['#f97316', '#2a2240'], cote: '#4d5a55', talus: '#42564b', pont: '#5b5277', neon: true }, barriere: { h: 0.22, cols: ['#f97316', '#7c3aed', '#a3e635', '#7c3aed'], neon: true }, dessous: '#3a2f55' }
];
/* deux coupes : dans chacune, les circuits s'ouvrent l'un après l'autre */
export const COUPES = [
  { nom: 'Coupe du Détective', circuits: ['plage', 'montagne', 'ville', 'volcan', 'neopolis'] },
  { nom: 'Coupe des Légendes', circuits: ['jungle', 'pyramides', 'bonbons', 'ocean', 'manoir'] }
];
export const circuitDe = id => CIRCUITS.find(c => c.id === id) || CIRCUITS[0];
