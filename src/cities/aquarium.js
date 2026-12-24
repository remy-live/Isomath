/* L'aquarium — un vrai intérieur, vu sans plafond : le bassin rond des requins, le grand bassin que l'on traverse par un tunnel de verre, la banquise
   des manchots, les colonnes à méduses, le bassin tactile. Repère : l'origine O est au milieu du hall ; 1 carreau = 3 m ; coordonnées de −7 à 7
   (3e : équations du premier degré, agrandissement et réduction — aires et volumes —, pourcentages, probabilités, vitesses, puissances de 10).
   Huit manipulations : le scaphandre (on nage dans le grand bassin), le toboggan de glace (deux où l'on est emmené), le repas des requins, le bassin tactile,
   les méduses, la maquette de la baleine, la pompe de filtration, la borne des abysses ; et les coquillages à ramasser.
   Et aussi : la poursuite de Bigorneau le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart } from '../geom/primitives.js';
import { fxItem, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#dbeafe', top: '#60a5fa' }, VITRE = { h: 0.5, t: 0.08, col: '#bae6fd', top: '#e0f2fe' }, SOL = '#1e3a5f', EAU = '#2a9fd6', GLACE = '#e8f4fb';
const REQ = [0, -0.5], RR = 2.0, G = [-5, 3.8, 5, 6.6], TY = 5.2;   /* le bassin rond des requins ; le grand bassin ; l'ordonnée du tunnel */
const poisson = (col, s = 1) => [makeBoxPart(-0.12 * s, -0.025 * s, 0, 0.2 * s, 0.05 * s, 0.1 * s, col, col, { includeBottom: true }), makeBoxPart(-0.2 * s, -0.015 * s, 0.01 * s, 0.09 * s, 0.03 * s, 0.08 * s, col, col, { includeBottom: true })];

export default {
  id: 'aquarium',
  label: "L'aquarium", icon: '🐠', meta: '1 carreau = 3 m • origine au milieu du hall', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('aquarium', { half: 7, salle: true, bg: '#0b2545', seed: 647, walkers: 7, crowd: ['kid', 'tourist', 'soigneur', 'kid', 'elder', 'tourist', 'plain'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sol, les murs ---------- */
    L.rect(-7, -7, 7, 7, SOL); L.rect(-0.9, -7, 0.9, -3.0, '#27496d');
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7]]) L.wall(x0, y0, x1, y1, MUR);
    /* ---------- le bassin rond des requins ---------- */
    L.pond(REQ[0], REQ[1], RR, RR, EAU); L.arcWall(REQ[0], REQ[1], RR + 0.04, 0, TAU, VITRE);
    L.poi('Le bassin des requins', REQ[0], REQ[1], 0.9, 'Le bassin des requins : un cylindre de verre de 12 m de diamètre, et trois requins qui tournent sans fin.');
    for (let i = 0; i < 3; i++) L.anim([makeBoxPart(-0.3, -0.07, 0, 0.5, 0.14, 0.16, '#64748b', '#94a3b8', { includeBottom: true }), makeBoxPart(-0.46, -0.03, 0.02, 0.18, 0.06, 0.2, '#64748b', '#94a3b8', { includeBottom: true }), makeConePart(-0.02, 0, 0.16, 0.07, 0.14, 4, '#475569', { closeBottom: true })],
      t => { const a = t * 0.5 + i * TAU / 3, r = (1.25 + 0.3 * Math.sin(i * 2)) * (1 - 0.65 * Math.sin(Math.min(1, gadgetU(repas)) * Math.PI));   /* au repas, ils foncent vers le milieu */ return M4.mul(M4.T(X(REQ[0]) + Math.cos(a) * r, Y(REQ[1]) + Math.sin(a) * r, 0.05 + 0.1 * i), M4.RZ(a + Math.PI / 2)); });
    const repas = L.gadget({ id: 'requins', x: 0, y: -3.1, at: [REQ[0], REQ[1], 1.1], r: 0.6, name: 'Le repas des requins', verb: 'Donner', icon: '🦈', dur: 4,
      text: "L'heure du repas ! Un requin mange chaque jour l'équivalent de 2 % de sa masse. Le plus gros des trois pèse 150 kg.",
      ask: { q: 'Combien de kilogrammes de poisson lui faut-il aujourd\'hui ?', answer: 3, hint: '1 % de 150 kg, c\'est 1,5 kg. 2 %, c\'est le double.' }, again: 'Les trois requins foncent vers le milieu du bassin : trois kilos de maquereau pour le gros, un peu moins pour les autres.' });
    fxSpray(L, repas, REQ[0], REQ[1], 0.4, 8, ['#cbd5e1', '#94a3b8'], 0.9, 0.5, { rate: 1.0, size: 0.05 });
    /* ---------- le grand bassin et son tunnel de verre ---------- */
    L.pool(G[0], G[1], G[2], G[3], EAU); L.deck(0, TY, G[2] - G[0], 0.9, 0); L.box(0, TY, G[2] - G[0], 0.9, 0.03, '#3b6a94', { top: '#4f7fa8', ghost: true });
    L.wall(G[0], G[1], G[2], G[1], VITRE); L.wall(G[0], G[3], G[2], G[3], VITRE); for (const x of [G[0], G[2]]) { L.wall(x, G[1], x, TY - 0.5, VITRE); L.wall(x, TY + 0.5, x, G[3], VITRE); }
    for (let x = G[0] + 0.5; x < G[2]; x += 1) { L.rod([x, TY - 0.45, 0], [x, TY - 0.3, 0.7], 0.012, '#e0f2fe'); L.rod([x, TY - 0.3, 0.7], [x, TY + 0.3, 0.7], 0.012, '#e0f2fe'); L.rod([x, TY + 0.3, 0.7], [x, TY + 0.45, 0], 0.012, '#e0f2fe'); }
    L.poi('Le tunnel de verre', 0, TY, 1.0, 'Le tunnel de verre : on traverse le grand bassin à pied sec, les raies au-dessus de la tête.'); L.poi('Le grand bassin', 3.2, 4.4, 0.4, 'Le grand bassin : 30 m de long, 8,40 m de large, 2 m de profondeur.');
    [['#f59e0b', 4.2, 0.5, 0.3], ['#f472b6', 6.3, 0.38, 0.1], ['#facc15', 4.3, 0.44, 0.6], ['#fb923c', 5.9, 0.3, 0.8], ['#a3e635', 4.5, 0.55, 0.45], ['#e2e8f0', 4.0, 0.25, 0.2]].forEach(([col, y, v, ph], i) =>
      L.anim(poisson(col, 1 + (i % 3) * 0.3), t => { const k = (t * v * 0.12 + ph) % 1, d = i % 2 ? -1 : 1; return M4.mul(M4.T(X(d * (-4.6 + 9.2 * k)), Y(y + 0.15 * Math.sin(t + i)), 0.03 + 0.05 * (i % 3)), M4.RZ(d > 0 ? 0 : Math.PI)); }));
    /* ---------- le scaphandre : on nage le long du tunnel ---------- */
    const nage = () => (GAD.ride === scaphandre ? Math.sin(Math.min(1, Math.max(0, (scaphandre.t / scaphandre.ride.dur - 0.1) / 0.8)) * Math.PI) : 0);
    const scaphandre = L.gadget({ id: 'scaphandre', x: -5.9, y: 6.1, at: [-5.0, 6.1, 0.9], r: 0.55, name: 'Le scaphandre', verb: 'Plonger avec', icon: '🏊', dur: 12,
      text: "Le scaphandre des soigneurs, pour nettoyer les vitres de l'intérieur. La bouteille contient 2 400 litres d'air, et un plongeur en respire 20 litres par minute.",
      ask: { q: 'Combien d\'heures peut-il rester sous l\'eau ?', answer: 2, hint: '2 400 ÷ 20 = 120 minutes.' },
      ride: { dur: 12, ease: false, pose: 'fly', at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(-5.9 + 1.3 * on + 9.0 * nage()), Y(6.1), -0.2 * on, u < 0.5 ? 0 : Math.PI]; } },
      sfx: [[200, 0.5, 'sine', 0.04, 1.2], [200, 0.5, 'sine', 0.04, 4], [200, 0.5, 'sine', 0.04, 7], [200, 0.5, 'sine', 0.04, 10]], landed: 'Un aller et un retour le long du tunnel : les visiteurs t\'ont pris en photo.' });
    fxRise(L, scaphandre, 0, 6.1, 0, 8, ['#e0f2fe', '#f8fafc'], 0.5, { size: 0.04, spread: 4.5, rate: 0.9 });
    /* ---------- la banquise des manchots et son toboggan de glace ---------- */
    L.rect(-6.8, -3.6, -3.4, -0.4, GLACE); L.pond(-4.3, -2.9, 0.6, 0.5, '#7dd3fc'); L.box(-6.2, -1.0, 0.9, 0.7, 0.5, GLACE, { top: '#f8fafc' }); L.box(-5.5, -1.5, 0.7, 0.5, 0.26, GLACE, { top: '#f8fafc', ghost: true });
    L.fence([[-6.8, -3.6], [-3.4, -3.6], [-3.4, -0.4], [-6.8, -0.4]], { h: 0.22, col: '#93c5fd' }); L.animals('manchot', -5.3, -2.5, 4, { r: 0.7, speed: 0.25 });
    L.poi('La banquise des manchots', -5.2, -2.0, 0.8, 'La banquise des manchots : de la vraie glace, un toboggan, un bain à 4 °C.');
    L.gadget({ id: 'toboggan', x: -2.9, y: -2.0, at: [-5.4, -1.6, 0.9], r: 0.6, name: 'Le toboggan de glace', verb: 'Glisser sur', icon: '🐧', dur: 7,
      text: "Le toboggan de glace des manchots : ils s'y jettent sur le ventre. Sous l'eau, un manchot file à 36 km/h.",
      ask: { q: 'Quelle est cette vitesse, en mètres par seconde ?', answer: 10, hint: '36 km en 1 h, c\'est 36 000 m en 3 600 s.' },
      ride: { dur: 7, ease: false, pose: 'fly', walk: u => (u < 0.4 ? 0.5 : 0), at: u => { if (u < 0.4) { const k = u / 0.4; return [X(-2.9 - 3.1 * k), Y(-2.0 + 0.9 * k), 0.55 * Math.max(0, (k - 0.6) / 0.4), Math.PI]; } if (u < 0.7) { const k = (u - 0.4) / 0.3; return [X(-6.0 + 1.7 * k), Y(-1.1 - 1.8 * k), 0.55 * (1 - k) * (1 - k), -0.8]; } const k = (u - 0.7) / 0.3; return [X(-4.3 + 1.4 * k), Y(-2.9 + 0.9 * k), 0, 0.6]; } },
      sfx: [[600, 0.5, 'sine', 0.04, 2.8], [180, 0.3, 'sawtooth', 0.05, 4.8]], landed: 'Sur le ventre, comme un manchot : la glace, ça glisse… et ça mouille.' });
    /* ---------- les colonnes à méduses ---------- */
    const meduses = L.gadget({ id: 'meduses', x: 4.6, y: 1.6, at: [5.8, 1.6, 1.2], r: 0.6, name: 'Les méduses', verb: 'Éclairer', icon: '🐙', toggle: true, dur: 1,
      text: "Trois colonnes de verre où dansent des méduses. Une méduse est faite d'eau à 95 %. Celle-ci pèse 2 kg.",
      ask: { q: 'Combien de grammes de matière autre que l\'eau contient-elle ?', answer: 100, hint: 'Il reste 5 % : 5 % de 2 000 g.' }, again: 'Les colonnes s\'illuminent ou s\'éteignent : rose, violet, bleu.' });
    [[5.6, 0.8, '244,114,182'], [6.3, 1.7, '167,139,250'], [5.5, 2.5, '96,165,250']].forEach(([x, y, col], i) => {
      L.cyl(x, y, 0.32, 1.3, '#93c5fd', { top: '#bfdbfe', n: 12 }); L.glow(x, y, 0.8, 0.9, col, () => 0.25 + 0.75 * gadgetU(meduses));
      for (let j = 0; j < 2; j++) L.anim([makeBallPart(0, 0, 0, 0.09, 8, 5, '#fdf2f8')], t => M4.T(X(x) + 0.42 * Math.cos(t * 0.4 + j * 3 + i), Y(y) + 0.42 * Math.sin(t * 0.4 + j * 3 + i), 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.7 + j * 2 + i))));
    });
    L.poi('Les méduses', 5.8, 1.6, 1.5, 'Les colonnes à méduses : pas de cerveau, pas de cœur, et 95 % d\'eau.');
    /* ---------- le bassin tactile ---------- */
    L.pond(-2.6, -5.2, 0.7, 0.7, '#5eead4'); L.ring(-2.6, -5.2, 0.7, 0.86, '#fde68a'); for (const [dx, dy, col] of [[0.2, 0.1, '#f97316'], [-0.25, -0.2, '#ef4444'], [0.0, -0.35, '#7c3aed']]) L.box(-2.6 + dx, -5.2 + dy, 0.12, 0.12, 0.03, col, { ghost: true });
    L.gadget({ id: 'tactile', x: -1.6, y: -4.6, at: [-2.6, -5.2, 0.6], r: 0.55, name: 'Le bassin tactile', verb: 'Plonger la main dans', icon: '⭐', dur: 2,
      text: "Le bassin tactile : on a le droit de toucher, doucement. Il contient 12 étoiles de mer et 8 oursins. Tu plonges la main les yeux fermés.",
      ask: { q: 'Quelle est la probabilité de toucher une étoile de mer, en pourcentage ?', answer: 60, hint: '12 chances sur 20 : 12/20 = 6/10 = 60/100.' }, again: 'Une étoile de mer : c\'est rugueux, et ça chatouille.' });
    /* ---------- la maquette de la baleine ---------- */
    L.box(3.8, -5.4, 1.8, 0.5, 0.3, '#1e3a8a', { top: '#3b82f6' }); L.put([makeBoxPart(-0.7, -0.14, 0.4, 1.2, 0.28, 0.26, '#475569', '#64748b', { includeBottom: true }), makeBoxPart(0.5, -0.1, 0.44, 0.3, 0.2, 0.16, '#475569', '#64748b', { includeBottom: true }), makeBoxPart(-0.9, -0.2, 0.52, 0.2, 0.4, 0.04, '#475569', '#64748b', { includeBottom: true })], 3.8, -5.4);
    L.gadget({ id: 'baleine', x: 3.8, y: -4.6, at: [3.8, -5.4, 1.1], r: 0.55, name: 'La maquette de la baleine', verb: 'Examiner', icon: '🐋', dur: 1.5,
      text: "Une maquette de baleine bleue à l'échelle 1/10 : toutes les longueurs de la vraie baleine sont 10 fois plus grandes que celles de la maquette.",
      ask: [{ q: 'Par combien faut-il multiplier l\'aire de la peau de la maquette pour obtenir celle de la vraie baleine ?', answer: 100, hint: 'Quand les longueurs sont multipliées par k, les aires le sont par k² : 10².' }, { q: 'Et par combien faut-il multiplier le volume de la maquette ?', answer: 1000, hint: 'Les volumes sont multipliés par k³ : 10³.' }],
      again: 'Longueurs × 10, aires × 100, volumes × 1 000 : faite de la même matière, la vraie baleine pèserait mille fois plus que la maquette.' });
    /* ---------- la pompe de filtration ---------- */
    L.box(6.3, -5.7, 0.8, 0.8, 0.7, '#475569', { top: '#64748b' }); L.cyl(6.3, -5.7, 0.2, 0.3, '#0ea5e9', { z: 0.7, ghost: true, n: 10 });
    const pompe = L.gadget({ id: 'pompe', x: 5.4, y: -5.7, at: [6.3, -5.7, 1.2], r: 0.5, name: 'La pompe de filtration', verb: 'Lancer', icon: '💦', toggle: true, dur: 1,
      text: "La pompe qui filtre l'eau du grand bassin : un pavé droit de 30 m de long, 8,40 m de large et 2 m de profondeur. Elle filtre 126 m³ d'eau par heure.",
      ask: [{ q: 'Quel est le volume du grand bassin, en mètres cubes ?', answer: 504, hint: '30 × 8,4 = 252, et 252 × 2 = 504.' }, { q: 'En combien d\'heures toute l\'eau est-elle filtrée une fois ?', answer: 4, hint: '504 ÷ 126 : 126 × 4 = 504.' }], again: 'La pompe ronronne ou se tait.' });
    fxRise(L, pompe, 6.3, -5.7, 1.0, 5, ['#e0f2fe', '#f8fafc'], 0.6, { size: 0.05, rate: 0.9 });
    /* ---------- la borne des abysses ---------- */
    L.cyl(2.7, -2.7, 0.03, 0.9, '#94a3b8'); L.box(2.7, -2.7, 0.5, 0.05, 0.36, '#0f172a', { z: 0.56, ghost: true });
    L.gadget({ id: 'abysses', x: 2.7, y: -3.4, at: [2.7, -2.7, 1.2], r: 0.5, name: 'La borne des abysses', verb: 'Lire', icon: '🌊', dur: 1.5,
      text: "« La fosse des Mariannes, l'endroit le plus profond des océans, descend à environ 1,1 × 10⁴ m. »",
      ask: [{ q: 'Combien de kilomètres cela fait-il ?', answer: 11, hint: '1,1 × 10⁴ = 11 000 m, et 1 km = 1 000 m.' }, { q: 'La lumière du soleil ne descend pas plus bas que 10³ m. Combien de kilomètres de nuit complète reste-t-il jusqu\'au fond ?', answer: 10, hint: '10³ m = 1 km. Et 11 − 1 = 10.' }], again: 'Onze kilomètres de fond, dont dix dans le noir complet.' });
    /* ---------- bancs, plantes ---------- */
    L.prop('bench', 1.9, 2.6, 0); L.prop('bench', -2.2, 2.6, 0); L.prop('bench', 6.4, -2.9, 1.57);
    /* ---------- cinq coquillages ---------- */
    [[6.4, -0.6], [-6.4, 0.6], [1.9, -6.3], [6.3, 3.2], [-3.2, 3.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'coquillage' + i, group: 'coquillages', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les coquillages' : 'Un coquillage', verb: 'Ramasser', icon: '🐚',
        done: 'Cinq coquillages pour le bassin tactile : avec eux, 25 choses à toucher, et la probabilité de tomber sur une étoile passe à 12 sur 25, soit 48 %.' });
      fxItem(L, q, [makeConePart(0, 0, 0.02, 0.06, 0.1, 7, ['#fde68a', '#fbcfe8', '#fed7aa', '#e9d5ff', '#fef3c7'][i], { closeBottom: true })]);
    });
    /* ---------- les gens de l'aquarium ---------- */
    L.cast(-2.4, -1.9, 'Un enfant émerveillé', 'vacancier', "« Le gros requin fait le tour du bassin en 40 secondes : ça fait 90 tours à l'heure ! »");
    L.cast(2.6, 1.2, 'Un photographe', 'vacancier', "« Mon aquarium, à la maison : 80 cm sur 35 cm sur 40 cm. Cela fait 112 000 cm³, donc 112 litres. »");
    L.cast(-5.9, 2.4, 'Une grand-mère', 'grandmere', "« Une tortue de mer peut vivre 80 ans. Celle du grand bassin en a 20 : un quart de sa vie, à peine. »");
    L.chase(2, -5, 'Bigorneau le chapardeur', { col: '#0ea5e9', col2: '#fde68a', boast: 'J\'ai fait la grimace à un requin. Il n\'a pas ri.' });
    L.spawn(0, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['plante', 3], ['ficus', 2], ['fauteuil', 2, '#0ea5e9'], ['poubelle', 1, '#0e7490'], ['bouee', 1], ['lampadaire', 1, '#a5f3fc']], n: 12 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'La sonde des profondeurs', piece: 'le fil de sonde',
    intro: "Bienvenue à l'aquarium ! Des requins dans un cylindre de verre, un tunnel sous le grand bassin, une banquise à manchots. L'origine du repère est au milieu du hall, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le fil de sonde du Compas d'Or, qui servait à mesurer la profondeur des bassins, a disparu. Interroge les soigneurs, et essaie tout : le scaphandre, le toboggan de glace, le repas des requins !",
    steps: [
      { lvl: '3e', title: 'La soigneuse', at: [0, -5], who: { id: 'soigneuseaq', name: 'La soigneuse', look: 'soigneur', off: [0.6, 0.3] },
        clue: "La soigneuse t'attend dans le hall, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : tout droit en entrant.",
        found: "« Le fil de sonde a disparu ! Le plongeur a vu quelque chose derrière la vitre. Son abscisse est la solution de l'équation 2x + 10 = 0 ; son ordonnée, celle de 3x − 6 = 0. »" },
      { lvl: '3e', title: 'Le plongeur', at: [-5, 2], who: { id: 'plongeuraq', name: 'Le plongeur', look: 'nageur', off: [0.5, -0.3] },
        clue: "Le plongeur. Son abscisse : la solution de l'équation 2x + 10 = 0. Son ordonnée : la solution de 3x − 6 = 0.",
        hint: "2x + 10 = 0 donne 2x = −10, donc x = −5. 3x − 6 = 0 donne 3x = 6, donc x = 2. Le point (−5 ; 2).",
        found: "« Une bête ronde, toute gonflée, pleine de piquants ! Elle a filé vers les méduses. La biologiste : son abscisse est la solution de 4x − 3 = 2x + 9 ; son ordonnée, celle de x ÷ 2 = −1. »",
        proof: [['pt', [-5, 2], '(−5 ; 2)']] },
      { lvl: '3e', title: 'La biologiste', at: [6, -2], who: { id: 'biologisteaq', name: 'La biologiste', look: 'botaniste', off: [-0.5, -0.3] },
        clue: "La biologiste. Son abscisse : la solution de l'équation 4x − 3 = 2x + 9. Son ordonnée : la solution de x ÷ 2 = −1.",
        hint: "4x − 3 = 2x + 9 : on retire 2x de chaque côté, 2x − 3 = 9, puis 2x = 12, x = 6. Et x ÷ 2 = −1 donne x = −2. Le point (6 ; −2).",
        found: "« Il s'est dégonflé d'un coup en me voyant ! Le chien du gardien a aboyé. Le gardien est au point (−6 ; −5). »",
        quiz: { q: 'Quelle est la solution de l\'équation 5x + 2 = 3x − 8 ?', opts: ['x = −5', 'x = 5', 'x = −3', 'x = −1,25'], ok: 0, why: 'On retire 3x de chaque côté : 2x + 2 = −8. On retire 2 : 2x = −10. Donc x = −5.' },
        proof: [['pt', [6, -2], '(6 ; −2)']] },
      { lvl: '3e', title: 'Le chien du gardien', at: [-6, -5], who: { id: 'livr', name: 'Le gardien', look: 'gardien', off: [0.5, 0.4] },
        deliver: { item: { name: 'le chien du gardien', kind: 'dog', col: '#0ea5e9', col2: '#f8fafc' }, spots: [[6, 4], [-6, 4], [6, -4]],
          wrong: p => `« Ce n'est pas Mérou ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est la solution de 2x − 7 = 5, et son ordonnée celle de 2(x − 1) = 6. »` },
        clue: "Le gardien est au point (−6 ; −5). L'abscisse de son chien est la solution de l'équation 2x − 7 = 5. Son ordonnée est la solution de 2(x − 1) = 6. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "2x − 7 = 5 donne 2x = 12, x = 6. Et 2(x − 1) = 6 donne x − 1 = 3, x = 4. Le point (6 ; 4), au bout du tunnel.",
        found: "« Mérou ! » Il était en (6 ; 4). « Il regarde dans le tunnel… Le voleur : abscisse, la solution de 7x = 0 ; ordonnée, la solution de 3x − 15 = 0. »",
        proof: [['pt', [-6, -5], ''], ['pt', [6, 4], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [0, 5], who: { id: 'poissonglobe', ...THIEF('Le Poisson-Globe Inconnu', '#facc15', '#fef9c3'), off: [0.6, 0.2] },
        clue: "Le voleur. Son abscisse : la solution de l'équation 7x = 0. Son ordonnée : la solution de 3x − 15 = 0.",
        hint: "7x = 0 n'a qu'une solution : x = 0. Et 3x − 15 = 0 donne 3x = 15, x = 5. Le point (0 ; 5), au milieu du tunnel de verre.",
        found: "Le Poisson-Globe Inconnu, coincé dans le tunnel ! « Pfff… Je cherchais x. On me demande toujours de le trouver, alors je l'ai cherché partout, jusqu'au fond du bassin. Tiens, ton fil. »",
        proof: [['pt', [0, 5], '(0 ; 5)']] }
    ]
  }
};
