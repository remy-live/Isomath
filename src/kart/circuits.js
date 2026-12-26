/* Les cinq circuits du Grand Prix. points : le tracé [x, y, z] dans un monde de 64 carreaux de côté (kart/piste.js en fait une boucle lisse ; la ligne de départ est au premier point) ; w : la demi-largeur de la chaussée.
   portes, turbos [où, file], sauts et pieces [où, file, combien] : « où » est une fraction du tour. ciel : l'ambiance du circuit (les mêmes champs que game/themes.js), brume : ce qu'on ne voit plus au loin.
   Le terrain et le décor : kart/decors.js. */
import { rgbf } from '../game/themes.js';

const JOUR = { mode: 0, light: [0.46, 0.46, 0.72], tint: [1, 1, 1], sun: [0.62, -0.44], shadow: 0.225, shadowCol: [0.08, 0.1, 0.2], glint: 1, glintCol: [1, 1, 1], lineCol: [0.06, 0.09, 0.16, 0.2] };
const ciel = (haut, horizon, o) => ({ ...JOUR, bg: rgbf(horizon), sky: [rgbf(haut), rgbf(horizon)], ...o, waterA: rgbf(o.waterA || '#2f7fd0'), waterB: rgbf(o.waterB || '#62b4ef') });
const haut = (pts, k) => pts.map(p => [p[0], p[1], p[2] * k]);

export const CIRCUITS = [
  { id: 'plage', nom: 'Sable-d\'Or', mot: 'Palmiers, ponton et bord de mer', w: 1.5, noie: -0.75, musique: [57, 'soleil'],
    points: [[31, 9, 0.5], [45, 10, 0.5], [54, 17, 0.5], [54, 27, 0.6], [46, 31, 0.8], [40, 36, 0.9], [44, 45, 0.7], [40, 54, 0.6], [28, 55, 0.55], [19, 48, 0.55], [21, 38, 0.9], [24, 30, 1.3], [17, 25, 0.8], [10, 19, 0.5], [16, 10, 0.5]],
    portes: [0.13, 0.38, 0.6, 0.86], turbos: [[0.05, 1], [0.28, 0], [0.5, 2], [0.72, 1], [0.94, 0]], sauts: [0.47], pieces: [[0.07, 0, 4], [0.21, 2, 4], [0.33, 1, 5], [0.55, 0, 4], [0.68, 2, 4], [0.79, 1, 5], [0.96, 2, 4]],
    ciel: ciel('#2f8fe6', '#d8f1ff', { waterA: '#1789c9', waterB: '#53cfe6', glint: 1.3 }), brume: 0.02, porte: '#0ea5e9',
    piste: { sol: '#8b8f98', sol2: '#868a93', trait: '#ffffff', milieu: true, bord: '#e7d3a1', vib: ['#ef4444', '#ffffff'], cote: '#f3dfae', talus: '#efd59b', pont: '#b98149' }, barriere: { h: 0.2, cols: ['#ffffff', '#38bdf8'], haut: '#f8fafc' }, dessous: '#8a5a2f' },
  { id: 'montagne', nom: 'Col-des-Cimes', mot: 'Neige, tunnel et grand saut', w: 1.5, noie: -9, musique: [52, 'cimes'],
    points: haut([[32, 8, 0.4], [46, 9, 0.6], [55, 16, 1.4], [54, 27, 2.6], [44, 29, 3.4], [37, 24, 3.9], [28, 27, 4.4], [30, 37, 4.6], [42, 40, 4.2], [50, 47, 3.4], [44, 56, 2.4], [30, 55, 1.8], [17, 52, 1.6], [11, 42, 1.4], [16, 32, 1.0], [11, 22, 0.6], [18, 11, 0.4]], 1.45),
    portes: [0.1, 0.3, 0.51, 0.72, 0.9], turbos: [[0.04, 1], [0.2, 0], [0.42, 2], [0.62, 0], [0.8, 1]], sauts: [0.555], pieces: [[0.06, 2, 4], [0.16, 0, 5], [0.35, 1, 4], [0.46, 0, 4], [0.6, 2, 4], [0.76, 1, 5], [0.95, 0, 4]],
    ciel: ciel('#4f8fdc', '#e6f1fb', { tint: [0.98, 1, 1.05], shadowCol: [0.14, 0.24, 0.5], shadow: 0.2 }), brume: 0.022, porte: '#dc2626',
    piste: { sol: '#7d8796', sol2: '#78818f', trait: '#ffffff', milieu: true, bord: '#dfe9f3', vib: ['#dc2626', '#ffffff'], cote: '#f1f6fc', talus: '#e3edf7', pont: '#8d6b4a' }, barriere: { h: 0.22, cols: ['#dc2626', '#ffffff'], haut: '#f8fafc' }, dessous: '#5f4630' },
  { id: 'ville', nom: 'Géomé-Ville, la nuit', mot: 'Néons, gratte-ciel et pont tournant', w: 1.5, noie: -9, musique: [50, 'nuit'],
    points: [[30, 10, 0.2], [44, 9, 0.2], [54, 14, 0.2], [54, 26, 0.3], [46, 32, 0.9], [34, 33, 2.75], [22, 34, 2.7], [11, 38, 1.1], [10, 50, 0.3], [20, 55, 0.2], [30, 50, 0.2], [32, 40, 0.2], [32, 26, 0.2], [24, 20, 0.2], [12, 22, 0.2], [9, 14, 0.2], [17, 9, 0.2]],
    portes: [0.09, 0.27, 0.45, 0.66, 0.87], turbos: [[0.04, 1], [0.18, 2], [0.37, 0], [0.56, 1], [0.76, 2]], sauts: [0.72], pieces: [[0.14, 1, 4], [0.23, 0, 4], [0.33, 2, 5], [0.5, 0, 4], [0.6, 1, 4], [0.8, 0, 4], [0.94, 2, 5]],
    ciel: ciel('#070b1f', '#3b2a63', { tint: [0.86, 0.9, 1.2], night: 1, sun: [-0.42, -0.5], shadow: 0.19, shadowCol: [0.02, 0.02, 0.09], light: [0.3, 0.5, 0.8], lineCol: [0, 0, 0, 0.3], waterA: '#0a1733', waterB: '#1b3463' }), brume: 0.017, porte: '#ec4899',
    piste: { sol: '#4b5468', sol2: '#475064', trait: '#dbeafe', milieu: true, bord: '#22d3ee', vib: ['#ec4899', '#22d3ee'], cote: '#5b647a', talus: '#465067', pont: '#64748b', neon: true }, barriere: { h: 0.2, cols: ['#ec4899', '#8b5cf6', '#22d3ee', '#8b5cf6'], neon: true }, dessous: '#334155' },
  { id: 'volcan', nom: 'Le Volcan', mot: 'Coulées de lave et ponts de pierre', w: 1.5, noie: -0.4, musique: [45, 'lave'],
    points: haut([[31, 8, 0.7], [44, 10, 0.9], [53, 18, 1.6], [51, 29, 2.4], [55, 40, 2.0], [48, 51, 1.4], [36, 55, 1.8], [26, 50, 2.6], [15, 53, 2.0], [9, 43, 1.2], [15, 34, 1.2], [10, 24, 1.6], [17, 16, 1.0], [21, 9, 0.7]], 1.35),
    portes: [0.12, 0.36, 0.62, 0.86], turbos: [[0.05, 1], [0.26, 2], [0.48, 0], [0.74, 1], [0.95, 2]], sauts: [0.3, 0.68], pieces: [[0.07, 2, 4], [0.18, 0, 5], [0.41, 1, 4], [0.54, 2, 5], [0.7, 0, 4], [0.8, 2, 4], [0.92, 0, 4]],
    ciel: ciel('#3a1030', '#f0743e', { tint: [1.04, 0.86, 0.82], glow: 0.92, light: [-0.5, 0.35, 0.6], sun: [0.7, -0.45], shadow: 0.23, shadowCol: [0.14, 0.03, 0.09], glint: 1.4, glintCol: [1, 0.9, 0.4], waterA: '#d9340b', waterB: '#ffa11f', lineCol: [0.1, 0.02, 0.02, 0.3] }), brume: 0.02, porte: '#f97316',
    piste: { sol: '#5f565c', sol2: '#5a5157', trait: '#ffd9a0', milieu: true, bord: '#7a6a66', vib: ['#facc15', '#1f1720'], cote: '#4a3f45', talus: '#3b3137', pont: '#6b5a55' }, barriere: { h: 0.22, cols: ['#facc15', '#292026'], haut: '#3b3036' }, dessous: '#4a3b38' },
  { id: 'neopolis', nom: 'L\'Anneau de Néopolis', mot: 'Une piste arc-en-ciel au-dessus des nuages', w: 1.6, noie: -9, sansPile: true, musique: [55, 'etoiles'],
    points: haut([[32, 8, 1], [47, 9, 1.4], [56, 19, 2.6], [49, 29, 4.2], [37, 25, 5.2], [26, 30, 5.0], [33, 40, 3.6], [47, 42, 2.4], [52, 52, 2.6], [40, 57, 3.4], [24, 55, 3.0], [12, 48, 2.2], [15, 36, 3.4], [9, 25, 3.0], [14, 13, 1.6]], 1.5),
    portes: [0.09, 0.28, 0.48, 0.68, 0.88], turbos: [[0.04, 1], [0.18, 0], [0.38, 2], [0.58, 1], [0.78, 0], [0.95, 2]], sauts: [0.33, 0.73], pieces: [[0.12, 2, 5], [0.23, 1, 5], [0.42, 0, 4], [0.53, 2, 5], [0.63, 0, 4], [0.82, 1, 5], [0.92, 0, 4]],
    ciel: ciel('#120a3a', '#c06bd6', { tint: [0.86, 0.84, 1.06], night: 1, sun: [-0.42, -0.5], shadow: 0.17, shadowCol: [0.12, 0.05, 0.3], light: [0.3, 0.5, 0.8], lineCol: [0.05, 0, 0.15, 0.28] }), brume: 0.012, porte: '#22d3ee',
    piste: { sol: '#ffffff', sol2: '#ffffff', arc: ['#f0568a', '#f2784b', '#f0a93a', '#c9c43c', '#5fbf6a', '#35b3b0', '#4a93e6', '#7a78e8', '#b566dd'], trait: '#ffffff', bord: '#e0f2fe', vib: ['#ffffff', '#67e8f9'], cote: '#4c3f8f', pont: '#4c3f8f', neon: true }, barriere: { h: 0.24, cols: ['#a5f3fc'], neon: true, alpha: 0.55 }, dessous: '#3b2f7a' }
];
export const circuitDe = id => CIRCUITS.find(c => c.id === id) || CIRCUITS[0];
