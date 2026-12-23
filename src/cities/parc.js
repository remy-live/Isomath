/* Géoland — un vrai parc d'attractions, sans rues : des allées, une place et sa fontaine, la grande roue, le grand huit, la tour de chute, le carrousel, les tasses.
   Repère : l'origine O est la fontaine de la place ; 1 carreau = 20 m ; coordonnées de −8 à 8 (5e : nombres relatifs, symétries, milieux, vitesses).
   Neuf manipulations, dont quatre attractions où l'on monte : grande roue, grand huit, tour de chute, carrousel ; et les tasses, la barbe à papa,
   la pêche aux canards, la billetterie, les tickets à ramasser. Et aussi : la course d'orientation, la poursuite de Guimauve la chapardeuse. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const ALLEE = '#eadfc8', PELOUSE = '#bfe0a6';
const ROUE = { x: -5, y: 4.6, r: 1.25, z: 1.75 };   /* la grande roue : son axe, son rayon, la hauteur de l'axe */
const HUIT = { x: 4.5, y: 4.5, rx: 1.9, ry: 1.25, n: 28 };   /* le grand huit : une boucle ovale de rails qui montent et descendent */
const huitAt = a => [HUIT.x + Math.cos(a) * HUIT.rx, HUIT.y + Math.sin(a) * HUIT.ry, 0.32 + 0.62 * (0.5 + 0.5 * Math.cos(2 * a)) ** 2];   /* deux bosses, deux creux */
const CARROUSEL = { x: -4.5, y: -2.5 }, TOUR = { x: 5.5, y: -3 }, TASSES = { x: 0, y: 5.3 };

export default {
  id: 'parc',
  label: 'Géoland', icon: '🎢', meta: '1 carreau = 20 m • origine à la fontaine de la place', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('parc', { half: 8, ground: PELOUSE, seed: 443, walkers: 11, crowd: ['kid', 'tourist', 'kid', 'forain', 'shopper', 'kid', 'elder', 'mascotte', 'plain', 'kid', 'operateur'] });
    const X = L.X, Y = L.Y;
    /* ---------- les allées : la grande allée depuis l'entrée, la place, les allées vers chaque attraction ---------- */
    L.rect(-0.9, -8, 0.9, 6.6, ALLEE); L.rect(-7, -0.8, 7, 0.8, ALLEE); L.disc(0, 0, 1.7, '#e0d3b6'); L.rect(-6.4, 0.8, -3.6, 3.4, ALLEE); L.rect(2.4, 0.8, 6.6, 2.9, ALLEE);
    L.rect(-6, -4.6, -3, -0.8, ALLEE); L.rect(1.4, -4.6, 6.6, -0.8, ALLEE); L.rect(-7, -7.4, 7, -5.8, ALLEE);
    L.prop('fountain', 0, 0, 0.6);
    for (const s of [-1, 1]) L.box(s * 1.4, -7.6, 0.3, 0.3, 1.2, '#7c3aed', { top: '#a78bfa' });
    L.box(0, -7.6, 3.1, 0.16, 0.3, '#f59e0b', { z: 1.2, top: '#fde047', ghost: true });
    /* ---------- la billetterie ---------- */
    L.box(-2.0, -6.5, 0.9, 0.7, 0.6, '#fde68a', { top: '#7c3aed' }); L.poi('La billetterie', -2.0, -6.5, 0.9, 'La billetterie de Géoland : à l\'unité ou en carnet.');
    const billet = L.gadget({ id: 'billet', x: -1.1, y: -6.5, at: [-2.0, -6.5, 1.0], r: 0.5, name: 'La billetterie', verb: 'Acheter des tickets à', icon: '🎟️', dur: 1.8,
      text: "La billetterie. Un ticket d'attraction coûte 2,50 €. Le carnet de 10 tickets coûte 20 €.",
      ask: { q: 'Combien d\'euros économise-t-on en prenant un carnet plutôt que 10 tickets à l\'unité ?', answer: 5, hint: '10 tickets à l\'unité : 10 × 2,50 € = 25 €. Compare avec les 20 € du carnet.' }, again: 'Un carnet de plus : dix tours de manège !' });
    fxShow(L, billet, [makeBoxPart(-0.06, -0.004, 0, 0.12, 0.008, 0.07, '#a78bfa', '#ddd6fe', { includeBottom: true })], -1.5, -6.5, 0.62, u => M4.T(u * 0.2, 0, Math.sin(u * Math.PI) * 0.25));
    /* ---------- la grande roue : on monte dans une nacelle, on fait un tour ---------- */
    for (const d of [-0.45, 0.45]) { L.rod([ROUE.x + d, ROUE.y - 0.25, 0], [ROUE.x, ROUE.y - 0.25, ROUE.z], 0.035, '#64748b'); L.rod([ROUE.x + d, ROUE.y + 0.25, 0], [ROUE.x, ROUE.y + 0.25, ROUE.z], 0.035, '#64748b'); }
    L.solidRect(ROUE.x, ROUE.y, 2.7, 0.7); L.poi('La grande roue', ROUE.x, ROUE.y, 3.2, 'La grande roue : 8 nacelles, 50 m de haut, un tour en 4 minutes.');
    const roueA = () => (GAD.ride === roue ? Math.min(1, Math.max(0, (roue.t / roue.ride.dur - 0.1) / 0.8)) : 0) * TAU;   /* de combien la roue a tourné */
    const roue = L.gadget({ id: 'roue', x: ROUE.x, y: ROUE.y - 1.0, at: [ROUE.x, ROUE.y, 3.5], r: 0.55, name: 'La grande roue', verb: 'Monter dans', icon: '🎡', dur: 12,
      text: "La grande roue de Géoland : 8 nacelles régulièrement espacées. Elle fait un tour complet en 4 minutes.",
      ask: { q: 'Quel angle, en degrés, sépare deux nacelles voisines ?', answer: 45, hint: 'Un tour complet fait 360°, partagé en 8 parts égales.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), a = roueA(); return [X(ROUE.x + Math.sin(a) * ROUE.r * on), Y(ROUE.y - 1.0 * (1 - on)), on * (ROUE.z - Math.cos(a) * ROUE.r - 0.2), 1.57]; } },
      landed: 'Un tour de grande roue : de là-haut, on voyait tout le parc, de la tour de chute au grand huit.' });
    L.anim([...Array.from({ length: 8 }, (_, k) => { const a = k / 8 * TAU, b = (k + 1) / 8 * TAU; return [makeRodPart([0, 0, 0], [Math.sin(a) * ROUE.r, 0, -Math.cos(a) * ROUE.r], 0.015, '#94a3b8'), makeRodPart([Math.sin(a) * ROUE.r, 0, -Math.cos(a) * ROUE.r], [Math.sin(b) * ROUE.r, 0, -Math.cos(b) * ROUE.r], 0.02, '#e11d48')]; }).flat()],
      () => M4.mul(M4.T(X(ROUE.x), Y(ROUE.y), ROUE.z), M4.RY(-roueA())));
    for (let k = 0; k < 8; k++) L.anim([makeBoxPart(-0.14, -0.12, -0.3, 0.28, 0.24, 0.2, ['#f59e0b', '#22c55e', '#3b82f6', '#ec4899'][k % 4], '#f8fafc', { includeBottom: true }), makeRodPart([0, 0, -0.1], [0, 0, 0], 0.01, '#475569')],
      () => { const a = k / 8 * TAU + roueA(); return M4.T(X(ROUE.x + Math.sin(a) * ROUE.r), Y(ROUE.y), ROUE.z - Math.cos(a) * ROUE.r); });
    /* ---------- le grand huit : une boucle de rails sur pilotis, un wagonnet ---------- */
    for (let k = 0; k < HUIT.n; k++) { const p = huitAt(k / HUIT.n * TAU), q = huitAt((k + 1) / HUIT.n * TAU); L.rod(p, q, 0.028, '#dc2626'); if (k % 2 === 0) L.rod([p[0], p[1], 0], p, 0.02, '#94a3b8'); }
    L.solidCirc(HUIT.x, HUIT.y, 0.9); L.box(HUIT.x, HUIT.y, 1.0, 0.7, 0.5, '#1e3a8a', { top: '#facc15', ghost: true }); L.poi('Le grand huit', HUIT.x, HUIT.y, 1.4, 'Le grand huit : 240 m de rails, deux bosses, deux creux.');
    const huitU = () => (GAD.ride === huit ? Math.min(1, Math.max(0, (huit.t / huit.ride.dur - 0.08) / 0.84)) : 0), DEPART = -Math.PI / 2;   /* on embarque au point le plus proche de l'allée */
    const huit = L.gadget({ id: 'huit', x: HUIT.x, y: HUIT.y - HUIT.ry - 0.7, at: [HUIT.x, HUIT.y, 1.6], r: 0.55, name: 'Le grand huit', verb: 'Monter dans', icon: '🎢', dur: 11,
      text: "Le wagonnet du grand huit attend au quai. Le circuit mesure 240 m, et le wagonnet le parcourt deux fois en 60 secondes.",
      ask: { q: 'Quelle est sa vitesse moyenne, en mètres par seconde ?', answer: 8, hint: 'Deux tours : 2 × 240 m = 480 m, en 60 secondes. Divise la distance par la durée.' },
      ride: { dur: 11, ease: false, pose: 'cheer', over: true, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), k = huitU(), a = DEPART + (k * k * (3 - 2 * k)) * 2 * TAU, p = huitAt(a); return [X(p[0]), Y(p[1] - 0.7 * (1 - on)), (p[2] + 0.08) * on, a + Math.PI / 2]; } },
      sfx: [[180, 0.6, 'sawtooth', 0.05, 0.6], [320, 0.5, 'sawtooth', 0.05, 3], [180, 0.6, 'sawtooth', 0.05, 5.5]], landed: 'Deux tours de grand huit : 480 m en une minute, 8 mètres par seconde de moyenne.' });
    L.anim([makeBoxPart(-0.2, -0.13, 0, 0.4, 0.26, 0.12, '#facc15', '#fde047', { includeBottom: true }), makeBoxPart(0.12, -0.13, 0.12, 0.08, 0.26, 0.08, '#dc2626', '#dc2626', { includeBottom: true })], () => {
      const k = huitU(), a = DEPART + (k * k * (3 - 2 * k)) * 2 * TAU, p = huitAt(a); return M4.mul(M4.T(X(p[0]), Y(p[1]), p[2] + 0.02), M4.RZ(a + Math.PI / 2));
    });
    /* ---------- la tour de chute : on monte lentement, on redescend d'un coup ---------- */
    L.lm('tourchute', TOUR.x, TOUR.y, 0, 'La tour de chute', { s: 1.3, at: [5, -3], text: 'La tour de chute : 60 m de haut. La montée dure 15 secondes, la chute 3 secondes.' });
    const chuteZ = u => (u < 0.1 ? 0 : u < 0.6 ? 2.6 * ((u - 0.1) / 0.5) : u < 0.72 ? 2.6 : u < 0.8 ? 2.6 - 2.4 * ((u - 0.72) / 0.08) ** 2 : u < 0.9 ? 0.2 * (1 - (u - 0.8) / 0.1) : 0);
    const chute = L.gadget({ id: 'tour', x: TOUR.x, y: TOUR.y - 1.15, at: [TOUR.x, TOUR.y, 3.4], r: 0.5, name: 'La tour de chute', verb: 'S\'attacher dans', icon: '🗼', dur: 9,
      text: "La nacelle de la tour de chute monte à 60 m en 15 secondes, puis redescend en 3 secondes seulement.",
      ask: { q: 'Combien de fois la descente est-elle plus rapide que la montée ?', answer: 5, hint: 'Même distance, mais 15 secondes pour monter et 3 secondes pour descendre : 15 ÷ 3.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(TOUR.x), Y(TOUR.y - 1.15 + 0.5 * on), chuteZ(u), 1.57]; } },
      sfx: [[200, 0.3, 'sine', 0.05, 0.9], [900, 0.7, 'sawtooth', 0.05, 6.5]], landed: 'Montée : 4 mètres par seconde. Chute : 20 mètres par seconde. Cinq fois plus vite !' });
    L.anim([makeBoxPart(-0.3, -0.12, 0, 0.6, 0.24, 0.07, '#7c3aed', '#a78bfa', { includeBottom: true })], () => M4.T(X(TOUR.x), Y(TOUR.y - 0.65), 0.02 + chuteZ(GAD.ride === chute ? chute.t / chute.ride.dur : 0)));
    /* ---------- le carrousel : trois tours sur un cheval de bois ---------- */
    L.lm('manege', CARROUSEL.x, CARROUSEL.y, 0, 'Le carrousel', { s: 1.3, at: [-4, -2], text: 'Le carrousel : 12 chevaux de bois, un tour en 20 secondes.' });
    L.gadget({ id: 'carrousel', x: CARROUSEL.x + 1.25, y: CARROUSEL.y, at: [CARROUSEL.x, CARROUSEL.y, 1.9], r: 0.5, name: 'Le carrousel', verb: 'Monter sur', icon: '🎠', dur: 9,
      text: "Le carrousel fait un tour en 20 secondes. Un ticket donne droit à 3 minutes de manège.",
      ask: { q: 'Combien de tours fait-on avec un ticket ?', answer: 9, hint: '3 minutes = 180 secondes. Combien de fois 20 secondes ?' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), a = Math.min(1, Math.max(0, (u - 0.1) / 0.8)) * 3 * TAU, r = 1.25 - 0.5 * on; return [X(CARROUSEL.x + Math.cos(a) * r), Y(CARROUSEL.y + Math.sin(a) * r), on * (0.3 + 0.08 * Math.sin(a * 3)), a + Math.PI / 2]; } },
      sfx: [[523, 0.2, 'triangle', 0.05, 0], [659, 0.2, 'triangle', 0.05, 0.25], [784, 0.3, 'triangle', 0.05, 0.5]], landed: 'Trois tours pour essayer. Avec un vrai ticket, tu en aurais fait neuf.' });
    /* ---------- les tasses : un plateau qui tourne, trois tasses qui tournent dessus ---------- */
    L.cyl(TASSES.x, TASSES.y, 1.0, 0.1, '#0e7490', { top: '#67e8f9', n: 24 });
    const tasses = L.gadget({ id: 'tasses', x: TASSES.x, y: TASSES.y - 1.5, at: [TASSES.x, TASSES.y, 0.9], r: 0.55, name: 'Les tasses', verb: 'Lancer', icon: '☕', toggle: true, dur: 0.8,
      text: "Le manège des tasses. Le plateau fait 6 tours par minute, et chaque tasse fait elle-même 3 tours pendant un tour de plateau.",
      ask: { q: 'Combien de tours une tasse fait-elle sur elle-même en une minute ?', answer: 18, hint: '6 tours de plateau par minute, et 3 tours de tasse à chaque fois.' }, again: 'Les tasses démarrent ou s\'arrêtent. Attention au tournis !' });
    let tasseA = 0, tasseT = 0;
    ['#f472b6', '#facc15', '#a3e635'].forEach((col, i) => L.anim([makeCylPart(0, 0, 0, 0.26, 0.2, 12, col, '#f8fafc'), makeBoxPart(0.24, -0.03, 0.06, 0.1, 0.06, 0.1, col, col, { includeBottom: true })], t => {
      if (i === 0) { tasseA += (t - tasseT) * gadgetU(tasses) * TAU / 10; tasseT = t; }
      const a = tasseA + i * TAU / 3; return M4.mul(M4.T(X(TASSES.x) + Math.cos(a) * 0.58, Y(TASSES.y) + Math.sin(a) * 0.58, 0.1), M4.RZ(-a * 3));
    }));
    /* ---------- la barbe à papa, la pêche aux canards ---------- */
    L.box(2.8, -3.3, 0.8, 0.5, 0.45, '#f9a8d4', { top: '#f8fafc' }); L.cyl(2.8, -3.3, 0.16, 0.12, '#e5e7eb', { z: 0.45, ghost: true });
    const barbe = L.gadget({ id: 'barbe', x: 2.8, y: -2.6, at: [2.8, -3.3, 1.1], r: 0.5, name: 'La barbe à papa', verb: 'Faire tourner', icon: '🍭', dur: 3,
      text: "La machine à barbe à papa. Avec 1 kg de sucre, on fait 40 barbes à papa.",
      ask: { q: 'Combien de grammes de sucre y a-t-il dans une barbe à papa ?', answer: 25, hint: '1 kg = 1 000 g, à partager en 40 parts égales.' }, again: 'Un nuage rose s\'enroule autour du bâton.' });
    fxRise(L, barbe, 2.8, -3.3, 0.6, 6, ['#f9a8d4', '#fbcfe8', '#fdf2f8'], 0.7, { size: 0.07, spread: 0.25 });
    L.cyl(-1.6, 2.7, 0.62, 0.16, '#1d4ed8', { top: '#60a5fa', n: 16 });
    ['#facc15', '#fde047', '#f59e0b', '#facc15'].forEach((col, i) => L.anim([makeDomePart(0, 0, 0, 0.07, 0.05, 0.06, 6, 3, col, { closeBottom: true }), makeBoxPart(0.05, -0.02, 0.03, 0.05, 0.04, 0.03, '#f97316', '#f97316', { includeBottom: true })], t => { const a = t * 0.5 + i * TAU / 4; return M4.mul(M4.T(X(-1.6) + Math.cos(a) * 0.38, Y(2.7) + Math.sin(a) * 0.38, 0.165), M4.RZ(a + Math.PI / 2)); }));
    const canards = L.gadget({ id: 'canards', x: -1.6, y: 1.75, at: [-1.6, 2.7, 0.8], r: 0.5, name: 'La pêche aux canards', verb: 'Pêcher', icon: '🦆', dur: 2.4,
      text: "La pêche aux canards. Dans le bassin flottent 20 canards : 5 portent une étoile gagnante sous le ventre.",
      ask: { q: 'Quel pourcentage des canards est gagnant ?', answer: 25, hint: '5 sur 20, c\'est un quart. Un quart, c\'est combien pour cent ?' }, again: 'Encore un ! Pas d\'étoile, cette fois.' });
    fxShow(L, canards, [makeRodPart([0, 0, 0], [0, 0.7, 0.5], 0.008, '#78350f'), makeDomePart(0, 0.7, 0.42, 0.07, 0.05, 0.06, 6, 3, '#facc15', { closeBottom: true })], -1.6, 1.9, 0.45, u => M4.RX(-0.5 * Math.sin(u * Math.PI)));
    fxSpray(L, canards, -1.6, 2.7, 0.2, 6, ['#bfdbfe', '#e0f2fe'], 0.3, 0.3, { rate: 1.4 });
    /* ---------- cinq tickets envolés ---------- */
    [[-6.5, 0.5], [6.4, -0.5], [-2.5, 6.2], [2.2, 2.2], [0.5, -4.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'ticket' + i, group: 'tickets', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les tickets envolés' : 'Un ticket envolé', verb: 'Ramasser', icon: '🎫',
        done: 'Cinq tickets retrouvés : à 2,50 € pièce, cela fait 12,50 € de tours de manège !' });
      fxItem(L, q, [makeBoxPart(-0.07, -0.005, 0, 0.14, 0.01, 0.08, '#f59e0b', '#fde68a', { includeBottom: true })]);
    });
    /* ---------- arbres, bancs, gens du parc ---------- */
    for (const [x, y, a] of [[-1.4, 1.2, 0.8], [1.4, 1.2, -0.8]]) L.prop('bench', x, y, a);
    L.scatter(1.5, (x, y) => (Math.abs(x) > 7 || Math.abs(y) > 6.9 || (Math.abs(x) > 1.2 && Math.abs(x) < 2.3 && y > 3.6)) && y > -5.6, (x, y, i) => L.prop('tree', x, y, i % 2 ? 'round' : 'pine'));
    L.cast(-3.6, 2.6, 'Un grand-père', 'grandpere', "« De là-haut, à 50 m, on voit jusqu'à la mer. Un tour en 4 minutes : la roue tourne de 90° chaque minute. »");
    L.cast(3.0, 2.2, 'Une habituée du grand huit', 'sportif', "« 480 m en 60 secondes : 8 mètres par seconde de moyenne. Mais dans la descente, on dépasse les 20 ! »");
    L.cast(-3.2, -4.3, 'Une maman', 'vacancier', "« Trois enfants, neuf tours chacun : vingt-sept tours de carrousel. Je commence à connaître la musique. »");
    L.cast(4.3, -4.4, 'Un courageux', 'vacancier', "« Soixante mètres en trois secondes… J'y retourne dès que mes jambes ne tremblent plus. »");
    L.spot(0, 0, 1.0, '⛲', 'La place de Géoland', "La fontaine est l'origine du repère : le point (0 ; 0). Toutes les allées partent d'ici.");
    L.course(1.6, -6.6, 'L\'animateur de Géoland', 'mascotte');
    L.chase(-6, -6, 'Guimauve la chapardeuse', { col: '#f9a8d4', col2: '#be185d', boast: 'J\'ai léché toutes les barbes à papa.' });
    L.spawn(0, -7.2);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#f472b6'], ['massif', 3], ['rocher', 1]], n: 10 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 3, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 3, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Panne générale à Géoland', piece: 'le curseur',
    intro: "Bienvenue à Géoland ! Pas de rues ici : des allées, une place, et des attractions où l'on monte vraiment. L'origine du repère est la fontaine de la place, 1 carreau = 20 m, et les coordonnées vont de −8 à 8. Ce matin, panne générale : quelqu'un a volé le curseur du Compas d'Or, qui réglait toutes les machines. Interroge les forains… et essaie tout !",
    steps: [
      { lvl: '5e', title: 'Le technicien', at: [0, -5], who: { id: 'technicien', name: 'Le technicien', look: 'operateur', off: [0.55, 0.3] },
        clue: "Le technicien du parc t'attend dans la grande allée, au point (0 ; −5).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées, celui qui passe par la fontaine. Arrête-toi à la graduation −5.",
        found: "« Tout est tombé en panne d'un coup ! Le curseur de réglage a disparu. L'opératrice de la grande roue a vu quelqu'un grimper. Son abscisse vaut −2 − 3, son ordonnée −4 + 6. »" },
      { lvl: '5e', title: "L'opératrice de la grande roue", at: [-5, 2], who: { id: 'operatrice', name: "L'opératrice de la grande roue", look: 'conductrice', off: [0.55, -0.3] },
        clue: "L'opératrice de la grande roue : son abscisse vaut −2 − 3, son ordonnée vaut −4 + 6.",
        hint: "−2 − 3 = −5 (on recule encore de 3) et −4 + 6 = 2 : le point (−5 ; 2).",
        found: "« Une silhouette a sauté de nacelle en nacelle, puis a couru vers le carrousel. Le forain est au symétrique du point (2 ; −4) par rapport à l'axe des ordonnées. »",
        proof: [['pt', [-5, 2], '(−5 ; 2)']] },
      { lvl: '5e', title: 'Le forain du carrousel', at: [-2, -4], who: { id: 'forainparc', name: 'Le forain du carrousel', look: 'forain', off: [0.5, 0.4] },
        clue: "Le forain du carrousel est au symétrique du point (2 ; −4) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Il a tourné trois fois sur mon plus beau cheval, sans ticket ! Puis il a filé. La mascotte du parc a perdu son chien dans la bousculade : elle est au point (3 ; 1). »",
        quiz: { q: 'Le carrousel fait un tour en 20 secondes. De quel angle tourne-t-il en 5 secondes ?', opts: ['90°', '45°', '180°', '72°'], ok: 0, why: '5 secondes, c\'est le quart de 20 secondes : un quart de tour, soit 360° ÷ 4 = 90°.' },
        proof: [['axis', [0, -8], [0, 8]], ['seg', [2, -4], [-2, -4], 1], ['pt', [2, -4], ''], ['pt', [-2, -4], 'symétrique']] },
      { lvl: '5e', title: 'Le chien de la mascotte', at: [3, 1], who: { id: 'livr', name: 'La mascotte de Géoland', look: 'mascotte', off: [0.5, 0.4] },
        deliver: { item: { name: 'le chien de la mascotte', kind: 'dog', col: '#fde68a', col2: '#b45309' }, spots: [[-3, -1], [3, -1], [-3, 1]],
          wrong: p => `« Ce n'est pas Nougat ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (3 ; 1), par rapport à l'origine : les deux coordonnées changent de signe. »` },
        clue: "La mascotte est au point (3 ; 1). Son chien a suivi le voleur : il est au symétrique du point (3 ; 1) par rapport à l'origine O, la fontaine. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.",
        found: "« Nougat ! » Il était en (−3 ; −1), de l'autre côté de la fontaine. « Il renifle vers la barbe à papa. La vendeuse est au milieu du segment qui joint (−2 ; −6) et (6 ; 2). »",
        proof: [['seg', [3, 1], [-3, -1], 1], ['pt', [0, 0], 'O'], ['pt', [3, 1], ''], ['pt', [-3, -1], 'le bon']] },
      { lvl: '5e', title: 'La vendeuse de barbe à papa', at: [2, -2], who: { id: 'vendeusebarbe', name: 'La vendeuse de barbe à papa', look: 'confiseuse', off: [-0.55, 0.3] },
        clue: "La vendeuse de barbe à papa est au milieu du segment qui joint les points (−2 ; −6) et (6 ; 2).",
        hint: "Le milieu : à mi-chemin entre −2 et 6 pour l'abscisse (c'est 2), à mi-chemin entre −6 et 2 pour l'ordonnée (c'est −2).",
        found: "« Entre −2 et 6, le milieu est 2 ; entre −6 et 2, c'est −2 : bien joué. Un chat tout collant de sucre vient de passer ! Son abscisse : la distance entre −2 et 4 sur un axe. Son ordonnée : −3 + 4. »",
        quiz: { q: 'Quel est le milieu du segment qui joint (−4 ; 1) et (2 ; 5) ?', opts: ['(−1 ; 3)', '(−2 ; 6)', '(3 ; 2)', '(−1 ; 2)'], ok: 0, why: 'Abscisse : (−4 + 2) ÷ 2 = −1. Ordonnée : (1 + 5) ÷ 2 = 3.' },
        proof: [['seg', [-2, -6], [6, 2], 1], ['pt', [-2, -6], ''], ['pt', [6, 2], ''], ['pt', [2, -2], 'milieu']] },
      { lvl: '5e', title: 'Le voleur', at: [6, 1], who: { id: 'chatlooping', ...THIEF('Le Chat Looping', '#dc2626', '#fde047'), off: [0.3, 0.55] },
        clue: "Le voleur. Son abscisse : la distance entre les nombres −2 et 4 sur un axe gradué. Son ordonnée : −3 + 4.",
        hint: "De −2 à 4, on compte 6 graduations. Et −3 + 4 = 1 : le point (6 ; 1).",
        found: "Le Chat Looping, caché au pied du grand huit ! « Miaou… 6 et 1, c'est ça. Je voulais faire tourner le grand huit à l'envers. Tiens, ton curseur. »",
        proof: [['pt', [6, 1], '(6 ; 1)']] }
    ]
  }
};
