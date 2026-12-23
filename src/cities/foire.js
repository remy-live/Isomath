/* La Fête foraine — un champ de foire sans rues ni voitures : la Grande Roue, le manège, le Grand Chapiteau, les autos tamponneuses, la tour de chute,
   les stands et leurs guirlandes. Repère : origine dans le coin du champ de foire, 1 carreau = 10 m, coordonnées de 0 à 18 (les mêmes que du temps où
   c'était une ville : l'enquête et les chapitres d'aventure n'ont pas changé d'adresse).
   Thèmes : des calculs en situation (prix, durées, pourcentages, aire, heures), dont le résultat donne chaque fois les coordonnées du lieu suivant.
   Huit manipulations : la Grande Roue, le manège, les autos tamponneuses, la tour de chute (quatre où l'on est emmené), la barbe à papa, la pêche aux canards,
   le chamboule-tout, l'orgue du kiosque ; et les ballons à rattraper. Et aussi : la course d'orientation, la poursuite de Praline la chapardeuse. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';
import { animCarousel, animWheel } from '../world/rides.js';

const HERBE = '#cfe3b4', ALLEE = '#ead9b5', FANIONS = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6'];
const ROUE = [6.0, 10.6], MANEGE = [9.0, 13.2], ARENE = [0.5, 4.5, 2.5, 7.5], CHUTE = [15.6, 14.9];
const monte = u => (u < 0.6 ? Math.max(0, (u - 0.08) / 0.52) : u < 0.68 ? 1 : Math.max(0, 1 - ((u - 0.68) / 0.12) ** 2));   /* la nacelle de la tour : lente montée, pause, chute */
const tampon = (t, i) => [ARENE[0] + 0.35 + (ARENE[2] - ARENE[0] - 0.7) * (0.5 + 0.5 * Math.sin(t * (0.9 + i * 0.23) + i * 2.1)), ARENE[1] + 0.35 + (ARENE[3] - ARENE[1] - 0.7) * (0.5 + 0.5 * Math.sin(t * (0.7 + i * 0.31) + i * 1.3))];

export default {
  id: 'foire',
  label: 'La Fête foraine', icon: '🎡', meta: '1 carreau = 10 m • origine dans le coin du champ de foire', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('foire', { half: 9, origin: 'coin', ground: HERBE, seed: 83, dust: true, walkers: 14, crowd: ['kid', 'forain', 'kid', 'elder', 'clown', 'tourist', 'kid', 'confiseuse', 'plain', 'kid', 'musicien', 'tourist', 'kid', 'plain'] });
    const X = L.X, Y = L.Y;
    const stand = (x, y, ang, col, goods) => L.prop('stall', x, y, ang, col, '#fefce8', goods);
    const guirlande = (a, b) => { for (const p of [a, b]) L.cyl(p[0], p[1], 0.035, 1.3, '#78350f'); L.rod([a[0], a[1], 1.3], [b[0], b[1], 1.3], 0.008, '#44403c'); for (let k = 1; k < 8; k++) L.box(a[0] + (b[0] - a[0]) * k / 8, a[1] + (b[1] - a[1]) * k / 8, 0.1, 0.1, 0.1, FANIONS[k % 5], { z: 1.17, ghost: true }); };
    /* ---------- les allées de sciure, l'entrée ---------- */
    for (const v of [3, 9, 15]) { L.path([[v, 0.5], [v, 17.5]], 0.7, ALLEE); L.path([[0.5, v], [17.5, v]], 0.7, ALLEE); }
    L.path([[0.5, 6], [17.5, 6]], 0.7, ALLEE); L.path([[0.5, 12], [17.5, 12]], 0.7, ALLEE); L.path([[6, 0.5], [6, 17.5]], 0.7, ALLEE); L.path([[12, 0.5], [12, 17.5]], 0.7, ALLEE);
    for (const d of [-0.9, 0.9]) L.cyl(9 + d, 0.6, 0.07, 1.6, '#b91c1c'); L.box(9, 0.6, 2.2, 0.14, 0.34, '#facc15', { z: 1.6, top: '#b91c1c', ghost: true });
    L.poi("L'entrée de la Foire", 9, 0.6, 2.1, "L'entrée de la Foire : un portique jaune et rouge, et de la musique partout.");
    /* ---------- la Billetterie, le Kiosque, le Gaufrier, la Crêperie, la barbe à papa ---------- */
    L.box(13.0, 3.7, 0.9, 0.7, 0.7, '#fde68a', { top: '#7c3aed' }); L.box(13.0, 3.34, 0.5, 0.012, 0.26, '#1f2937', { z: 0.3, ghost: true }); L.poi('La Billetterie', 13.0, 3.7, 1.0, 'La Billetterie : ici, tout se paie en tickets.', [12, 3]);
    L.lm('kiosque', 12.0, 10.3, 0, 'Le Kiosque à Musique', { at: [12, 9], text: 'Le Kiosque à Musique : un orgue de Barbarie y joue du matin au soir.' });
    stand(8.2, 6.7, 0, '#f59e0b', 'cheese'); L.poi('Le Gaufrier', 8.2, 6.7, 0.9, 'Le Gaufrier : des gaufres au sucre, toutes chaudes.', [9, 6]);
    stand(13.0, 12.7, 0, '#d13448', 'cheese'); L.poi('La Crêperie', 13.0, 12.7, 0.9, 'La Crêperie : la recette est prévue pour 12 crêpes.', [12, 12]);
    stand(16.0, 6.7, 0, '#f472b6', 'flowers'); L.poi('La Barbe à Papa', 16.0, 6.7, 0.9, 'Le stand de barbe à papa : un nuage de sucre rose.', [15, 6]);
    const barbe = L.gadget({ id: 'barbe', x: 16.0, y: 5.9, at: [16.0, 6.7, 1.1], r: 0.55, name: 'La barbe à papa', verb: 'Faire tourner', icon: '🍭', toggle: true, dur: 1,
      text: "La machine à barbe à papa. Il faut 30 g de sucre pour une barbe à papa, et la marchande a ouvert ce matin un sac de 1,5 kg.",
      ask: { q: 'Combien de barbes à papa peut-elle faire avec ce sac ?', answer: 50, hint: '1,5 kg = 1 500 g, et 1 500 ÷ 30 = 50.' }, again: 'Le sucre file ou s\'arrête : un nuage rose au bout d\'un bâton.' });
    fxRise(L, barbe, 16.0, 6.7, 0.6, 6, ['#fbcfe8', '#f9a8d4'], 0.7, { size: 0.08, rate: 0.6, spread: 0.3 });
    /* ---------- la Grande Roue ---------- */
    L.lm('granderoue', ROUE[0], ROUE[1], 0, 'La Grande Roue', { at: [6, 9], text: 'La Grande Roue : douze nacelles, un tour en 90 secondes.' }); animWheel(C, { x: X(ROUE[0]), y: Y(ROUE[1]) });
    const tourne = () => (GAD.ride === roue ? Math.min(1, Math.max(0, (roue.t / roue.ride.dur - 0.12) / 0.76)) : 0);
    const roue = L.gadget({ id: 'roue', x: 5.0, y: 9.7, at: [ROUE[0], ROUE[1], 2.3], r: 0.6, name: 'La Grande Roue', verb: 'Monter dans', icon: '🎡', dur: 12,
      text: "La Grande Roue fait un tour complet en 90 secondes, sans jamais s'arrêter.",
      ask: { q: 'Combien de tours fait-elle en un quart d\'heure ?', answer: 10, hint: 'Un quart d\'heure, c\'est 15 minutes, soit 900 secondes. 900 ÷ 90.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), a = -Math.PI / 2 - tourne() * TAU; return [X(5.0 + (ROUE[0] - 5.0) * on + 0.98 * Math.cos(a) * on), Y(9.7 + (ROUE[1] - 0.3 - 9.7) * on), (1.15 + 0.98 * Math.sin(a) - 0.12) * on, 1.57]; } },
      landed: 'Un tour de Grande Roue : de là-haut, on voit le Chapiteau, le manège et toute la foule.' });
    L.anim([makeBoxPart(-0.12, -0.1, -0.16, 0.24, 0.2, 0.16, '#facc15', '#fef08a', { includeBottom: true })], () => { const a = -Math.PI / 2 - tourne() * TAU; return M4.T(X(ROUE[0] + 0.98 * Math.cos(a)), Y(ROUE[1] - 0.3), 1.15 + 0.98 * Math.sin(a)); });
    /* ---------- le manège ---------- */
    animCarousel(C, { x: X(MANEGE[0]), y: Y(MANEGE[1]) }); L.lm('manege', MANEGE[0], MANEGE[1], 0, 'Le Manège', { at: [9, 12], text: 'Le Manège : douze chevaux de bois, trois minutes le tour.' });
    L.gadget({ id: 'manege', x: MANEGE[0], y: MANEGE[1] - 1.15, at: [MANEGE[0], MANEGE[1], 1.5], r: 0.55, name: 'Le Manège', verb: 'Monter sur', icon: '🎠', dur: 9,
      text: "Le Manège a 12 chevaux de bois. Un tour dure 3 minutes, descente et montée comprises.",
      ask: { q: 'Combien d\'enfants peut-il faire tourner, au plus, en une heure ?', answer: 240, hint: 'En une heure : 60 ÷ 3 = 20 tours de 12 enfants.' },
      ride: { dur: 9, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), a = -Math.PI / 2 + Math.min(1, Math.max(0, (u - 0.12) / 0.76)) * TAU * 2; return [X(MANEGE[0] + Math.cos(a) * 0.5 * on), Y(MANEGE[1] + Math.sin(a) * 0.5 * on - 1.15 * (1 - on)), (0.3 + 0.06 * Math.sin(u * 40)) * on, a + 1.57]; } },
      sfx: [[523, 0.3, 'triangle', 0.04, 1], [659, 0.3, 'triangle', 0.04, 1.5], [784, 0.3, 'triangle', 0.04, 2], [659, 0.3, 'triangle', 0.04, 2.5]], landed: 'Deux tours de manège sur un cheval blanc. Hue !' });
    /* ---------- les autos tamponneuses ---------- */
    L.rect(ARENE[0], ARENE[1], ARENE[2], ARENE[3], '#64748b'); L.fence([[ARENE[2], ARENE[1] + 1.0], [ARENE[2], ARENE[3]], [ARENE[0], ARENE[3]], [ARENE[0], ARENE[1]], [ARENE[2], ARENE[1]], [ARENE[2], ARENE[1] + 0.4]], { h: 0.2, col: '#facc15' });
    L.poi("L'Arène des Autos", 1.55, 6.0, 0.7, "L'Arène des Autos : une piste de 30 m sur 20 m, et des pare-chocs partout.", [3, 6]);
    for (let i = 1; i < 4; i++) L.anim([makeBoxPart(-0.16, -0.12, 0.02, 0.32, 0.24, 0.12, ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b'][i], '#f8fafc', { includeBottom: true }), makeRodPart([-0.1, 0, 0.14], [-0.1, 0, 0.5], 0.008, '#1f2937')], t => { const p = tampon(t, i); return M4.T(X(p[0]), Y(p[1]), 0); });
    let t0 = 0;
    const autos = L.gadget({ id: 'autos', x: 3.0, y: 5.2, at: [1.55, 6.0, 0.9], r: 0.6, name: 'Les autos tamponneuses', verb: 'Conduire', icon: '🚗', dur: 9,
      text: "La piste des autos tamponneuses est un rectangle de 30 m de long sur 20 m de large. Quatre autos y roulent en même temps.",
      ask: { q: 'Si elles se partagent la piste, combien de mètres carrés cela fait-il pour chacune ?', answer: 150, hint: 'L\'aire de la piste : 30 × 20 = 600 m². Partage-la en 4.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), p = tampon(t0 + u * 9, 0); return [X(3.0 + (p[0] - 3.0) * on), Y(5.2 + (p[1] - 5.2) * on), 0.1 * on, u * 9]; } },
      sfx: [[150, 0.1, 'square', 0.05, 2], [150, 0.1, 'square', 0.05, 4.4], [150, 0.1, 'square', 0.05, 6.5]], landed: 'Bing, bang, boum ! Trois chocs et un tête-à-queue.' });
    L.anim([makeBoxPart(-0.16, -0.12, 0.02, 0.32, 0.24, 0.12, '#f59e0b', '#f8fafc', { includeBottom: true }), makeRodPart([-0.1, 0, 0.14], [-0.1, 0, 0.5], 0.008, '#1f2937')], t => { if (GAD.ride !== autos) t0 = t; const p = tampon(GAD.ride === autos ? t0 + autos.t : t, 0); return M4.T(X(p[0]), Y(p[1]), 0); });
    /* ---------- le Grand Chapiteau ---------- */
    L.lm('chapiteau', 2.0, 14.0, 0, 'Le Grand Chapiteau', { s: 1.3, at: [3, 12], text: 'Le Grand Chapiteau : le spectacle commence à 10 h 45.' });
    /* ---------- la tour de chute ---------- */
    L.lm('tourchute', CHUTE[0], CHUTE[1], 0, 'La Tour de Chute', { at: [16, 15], text: 'La Tour de Chute : 45 m de haut, et l\'estomac dans les talons.' });
    L.gadget({ id: 'chute', x: CHUTE[0], y: CHUTE[1] - 0.95, at: [CHUTE[0], CHUTE[1], 2.6], r: 0.55, name: 'La Tour de Chute', verb: "S'attacher à", icon: '🎢', dur: 9,
      text: "La Tour de Chute : la nacelle grimpe lentement à 45 m, puis elle est lâchée d'un coup. La chute dure 3 secondes.",
      ask: { q: 'Quelle est la vitesse moyenne de la nacelle pendant la chute, en mètres par seconde ?', answer: 15, hint: '45 m en 3 s : 45 ÷ 3.' },
      ride: { dur: 9, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08); return [X(CHUTE[0]), Y(CHUTE[1] - 0.95 + 0.45 * on), 2.0 * monte(u), 1.57]; } },
      sfx: [[300, 4, 'sine', 0.03, 0.8], [700, 0.5, 'sawtooth', 0.06, 5.9]], landed: 'Quarante-cinq mètres en trois secondes : aaaaah !' });
    /* ---------- la pêche aux canards, le chamboule-tout, l'orgue du kiosque ---------- */
    L.cyl(15.6, 10.3, 0.6, 0.3, '#3b82f6', { top: '#7dd3fc', n: 14 }); for (let i = 0; i < 5; i++) L.anim([makeBoxPart(-0.05, -0.035, 0, 0.1, 0.07, 0.07, '#facc15', '#fde047', { includeBottom: true })], t => M4.T(X(15.6) + Math.cos(t * 0.6 + i * 1.26) * 0.38, Y(10.3) + Math.sin(t * 0.6 + i * 1.26) * 0.38, 0.3));
    L.gadget({ id: 'canards', x: 15.6, y: 9.4, at: [15.6, 10.3, 0.9], r: 0.55, name: 'La pêche aux canards', verb: 'Pêcher à', icon: '🦆', dur: 2,
      text: "La pêche aux canards : 20 canards jaunes tournent dans le bassin. Cinq d'entre eux ont un point rouge sous le ventre : ceux-là font gagner le gros lot.",
      ask: { q: 'Quel pourcentage des canards fait gagner le gros lot ?', answer: 25, hint: '5 sur 20, c\'est 1 sur 4 : un quart.' }, again: 'Un canard… sans point rouge. Trois chances sur quatre, c\'était prévisible.' });
    L.box(9.9, 15.6, 1.2, 0.4, 0.5, '#b91c1c', { top: '#fef3c7' });
    const chamboule = L.gadget({ id: 'chamboule', x: 9.9, y: 14.8, at: [9.9, 15.6, 1.2], r: 0.55, name: 'Le chamboule-tout', verb: 'Lancer la balle au', icon: '🥫', dur: 2.4,
      text: "Le chamboule-tout : 10 boîtes de conserve empilées en pyramide, 4 en bas, puis 3, puis 2, puis 1. Ta balle en renverse 70 %.",
      ask: { q: 'Combien de boîtes sont tombées ?', answer: 7, hint: '10 % de 10 boîtes, c\'est 1 boîte. 70 %, c\'est 7 boîtes.' }, sfx: [[200, 0.1, 'square', 0.06, 0.5], [140, 0.2, 'square', 0.06, 0.7]], again: 'Patatras ! Sept boîtes par terre, trois encore debout.' });
    for (let e = 0; e < 4; e++) for (let i = 0; i < 4 - e; i++) fxMove(L, chamboule, [makeCylPart(0, 0, 0, 0.07, 0.14, 8, (i + e) % 2 ? '#94a3b8' : '#e5e7eb', '#cbd5e1', { closeBottom: true })], 9.9 + (i - (3 - e) / 2) * 0.16, 15.6, 0.5 + e * 0.14,
      u => { const k = Math.min(1, Math.max(0, (u - 0.25) / 0.5)); return u < 1 && (e > 0 || i === 3) ? M4.T((i - 1.5) * 0.2 * k, 0.55 * k, -(0.5 + e * 0.14) * k) : M4.I(); });   /* les sept boîtes renversées tombent derrière le stand */
    fxShow(L, chamboule, [makeBallPart(0, 0, 0, 0.06, 6, 4, '#dc2626')], 9.9, 14.8, 0.7, u => M4.T(0, 0.8 * Math.min(1, u * 5), 0.1 * Math.sin(Math.min(1, u * 5) * Math.PI)));
    const orgue = L.gadget({ id: 'orgue', x: 11.0, y: 9.5, at: [12.0, 10.3, 1.7], r: 0.6, name: "L'orgue de Barbarie", verb: 'Tourner la manivelle de', icon: '🎶', dur: 3,
      text: "L'orgue de Barbarie du Kiosque à Musique joue toujours le même air, qui dure 2 minutes 30. Ce matin, il l'a déjà joué 6 fois.",
      ask: { q: 'Pendant combien de minutes a-t-il joué ?', answer: 15, hint: '2 fois 2 min 30, c\'est 5 minutes. Et 6 fois, c\'est 3 fois plus.' }, sfx: [[392, 0.25, 'square', 0.04, 0], [494, 0.25, 'square', 0.04, 0.3], [587, 0.25, 'square', 0.04, 0.6], [784, 0.5, 'square', 0.04, 0.9]], again: 'Tut-tut-tulutu : et de sept !' });
    fxRise(L, orgue, 12.0, 10.3, 1.2, 4, ['#1f2937', '#7c3aed'], 0.9, { size: 0.05 });
    /* ---------- les autres stands, les guirlandes, les lampions ---------- */
    stand(4.2, 3.7, 0, '#16a34a', 'fruits'); stand(7.0, 15.7, 3.14, '#2563eb', 'fruits'); stand(16.6, 3.8, 0, '#7c3aed', 'flowers'); stand(4.4, 16.4, 3.14, '#f59e0b', 'cheese'); stand(0.9, 9.9, 1.57, '#d13448', 'fruits');
    guirlande([7.4, 1.6], [10.6, 1.6]); guirlande([4.0, 7.6], [8.0, 7.6]); guirlande([10.4, 13.9], [14.2, 13.9]); guirlande([13.6, 7.9], [17.2, 7.9]); guirlande([1.0, 10.9], [4.6, 10.9]);
    for (const [x, y] of [[0.7, 0.7], [17.3, 0.7], [0.7, 17.3], [17.3, 17.3], [7.4, 4.4], [10.6, 17.2], [17.2, 12.9], [4.6, 13.4]]) L.prop('tree', x, y, 'round');
    for (const [x, y] of [[9.9, 4.2], [13.8, 9.9], [7.6, 10.4], [4.4, 5.0], [11.0, 16.6]]) L.prop('lamp', x, y);
    L.prop('bench', 10.3, 7.4, 0); L.prop('bench', 7.6, 13.5, 0); L.prop('bench', 13.6, 4.9, 0);
    /* ---------- cinq ballons envolés ---------- */
    [[1.2, 1.4], [16.8, 1.6], [16.6, 16.6], [7.4, 8.0], [1.2, 16.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'ballon' + i, group: 'ballons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les ballons envolés' : 'Un ballon envolé', verb: 'Rattraper', icon: '🎈',
        done: 'Cinq ballons à 1,50 € rendus au marchand : 7,50 € de sauvés.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.5, 0.12, 8, 6, FANIONS[i]), makeRodPart([0, 0, 0.05], [0, 0, 0.4], 0.004, '#f8fafc')]);
    });
    /* ---------- les gens de la fête ---------- */
    L.cast(10.2, 2.4, 'Un marchand de ballons', 'forain', "« Un ballon : 1,50 €. Les quatre : 5 €. Par quatre, tu gagnes 1 € ! »");
    L.cast(7.9, 9.3, 'Une maman', 'grandmere', "« Trois tours de manège à 2 € et une gaufre à 3,50 € : 9,50 € pour l'après-midi. »");
    L.cast(14.0, 15.2, 'Un grand frère', 'vacancier', "« La tour de chute : 45 m. Mon immeuble : 15 m. Elle est trois fois plus haute ! »");
    L.spot(9, 9, 0.9, '🎪', 'Le cœur de la Foire', 'Le champ de foire est un carré de 180 m de côté : plus de 3 hectares de fête.');
    L.course(7.0, 2.6, 'Le garde champêtre', 'gardien');
    L.chase(9, 4, 'Praline la chapardeuse', { col: '#f472b6', col2: '#fef3c7', boast: 'J\'ai gagné un poisson rouge. Je l\'ai appelé Requin.' });
    L.spawn(9, 1.3);
    L.dress({ mix: [['ballot', 2], ['buisson', 2, '#4f9a4a', '#facc15'], ['futs', 1, '#dc2626', '#facc15'], ['massif', 1]], n: 8 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 2, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Panique à la Fête foraine', piece: 'le ressort',
    intro: "La Fête foraine bat son plein… et le Chat Sigma en profite pour filer avec le ressort du Compas d'Or ! Ici, chaque indice est un calcul de tous les jours : des prix, des durées, des pourcentages. Le résultat te donne chaque fois les coordonnées du lieu suivant.",
    steps: [
      { lvl: '6e', title: 'La billettiste', at: [12, 3], who: { id: 'billettiste', name: 'La billettiste', look: 'billettiste', off: [-0.63, -0.63] },
        clue: "Commence par la Billetterie : la billettiste t'attend au point (12 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat masqué ? Oui ! Il a pris 3 tickets à 2 € et 1 ticket à 6 €. Il est parti vers l'attraction dont l'abscisse est le prix total, en euros, et dont l'ordonnée est 9. »" },
      { lvl: '6e', title: 'Le prix des tickets', at: [12, 9],
        clue: "Le voleur a acheté 3 tickets à 2 € et 1 ticket à 6 €. Le prix total, en euros, est l'abscisse du lieu où il est allé ; l'ordonnée est 9.",
        hint: '3 tickets à 2 € : 3 × 2. Ajoute ensuite le ticket à 6 €.',
        trace: 'ticket:#fb7185', found: 'Un ticket déchiré au pied du Kiosque à Musique ! 3 × 2 + 6 = 12 : il était bien en (12 ; 9).',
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
        clue: "La marchande : « La piste des autos tamponneuses est un rectangle de 20 m de large, et sa bordure mesure 100 m de tour. Sa longueur, en dizaines de mètres, est l'abscisse de l'Arène ; son aire, en centaines de m², est son ordonnée. »",
        hint: "Le tour, c'est deux longueurs et deux largeurs. Enlève les deux largeurs de 100 m, puis partage en deux. Ensuite, aire = longueur × largeur.",
        found: "« Hou hou ! Il vient de sortir de la piste ! » (100 − 40) ÷ 2 = 30 m de long, et 30 × 20 = 600 m² : l'Arène est en (3 ; 6). « Il court au spectacle du Grand Chapiteau… Mais attends : la gaufrière a besoin de toi ! »",
        proof: [['pt', [3, 6], '30 m × 20 m']] },
      { lvl: '6e', title: 'Le chien de la gaufrière', at: [9, 6], who: { id: 'gaufriere', name: "La gaufrière", look: 'grandmere', off: [0.63, -0.63] },
        deliver: { item: { name: "le chien de la gaufrière", kind: 'dog', col: '#f8fafc', col2: '#e5e7eb' }, spots: [[6, 12], [12, 6], [6, 6]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au point dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. »` },
        clue: "Aide la gaufrière : son chien blanc s'est sauvé dans la foule. Il est au point dont l'abscisse est la moitié de 12 et l'ordonnée le double de 6. Trois chiens blancs se ressemblent : prends le bon (Espace) et ramène-le au Gaufrier, en (9 ; 6).",
        hint: "La moitié de 12 : 12 ÷ 2. Le double de 6 : 2 × 6. Attention à l'ordre : l'abscisse d'abord.",
        found: "« Mon Caramel ! Merci, détective ! » La moitié de 12 est 6, le double de 6 est 12 : il était en (6 ; 12). « Regarde la guirlande du bal, au point (10 ; 10) : quelqu'un a changé les lampions de place ! »",
        proof: [['pt', [6, 12], '(6 ; 12)']] },
      { lvl: '6e', title: 'La guirlande du bal', at: [14, 12],
        code: { kind: 'lampions', msg: [['Abscisse : ', 14], ['Ordonnée : ', 12]], sign: { at: [10, 10], name: 'la guirlande du bal' }, paper: { at: [13, 2] } },
        clue: "Sur la guirlande du bal, au point (10 ; 10), les lampions ont été changés de place : leurs couleurs forment un code. Le programme de la fête donne le chiffre de chaque couleur : il traîne au point (13 ; 2). Ramasse-le, observe la guirlande, puis va au point que donnent les couleurs.",
        hint: "Ouvre ta sacoche : chaque couleur vaut un chiffre. Les deux premiers lampions forment l'abscisse, les deux suivants l'ordonnée : deux nombres à deux chiffres.",
        trace: 'ruban', found: "Rouge puis vert : 1 et 4, le nombre 14. Rouge puis orange : 1 et 2, le nombre 12. Le point (14 ; 12) ! Un ruban du chapiteau traîne là. Le clown te rattrape : « File vite au spectacle, il a déjà commencé ! »",
        quiz: { q: 'Avec ce code, quel nombre forment un lampion orange puis un lampion blanc ?', opts: ['20', '2', '22', '10'], ok: 0, why: 'Orange vaut 2 et blanc vaut 0 : les deux chiffres forment 20.' },
        proof: [['pt', [14, 12], '(14 ; 12)']] },
      { lvl: '6e', title: 'La fin du spectacle', at: [3, 12], who: { id: 'chatsigma', ...THIEF('Le Chat Sigma', '#78350f', '#fde68a'), off: [0.63, 0.63] },
        clue: "Le clown : « Le spectacle a commencé à 10 h 45 et il dure 1 h 18. À l'heure où il finit, le nombre d'heures est l'ordonnée du Chapiteau et le nombre de minutes est son abscisse. »",
        hint: '10 h 45 + 1 h = 11 h 45. Ajoute encore 18 minutes : 45 + 18 dépasse 60, cela fait une heure de plus.',
        found: "Le Chat Sigma, coincé à la sortie ! 10 h 45 + 1 h 18 = 12 h 03 : (3 ; 12). « Miaou… tenez, votre ressort. Mais le reste du compas est déjà loin ! »",
        proof: [['pt', [3, 12], '12 h 03']] }
    ]
  }
};
