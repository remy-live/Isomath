/* Le dépôt de bus — une grande cour bitumée, sans rues ni circulation : les bus rangés en épi, l'atelier et son pont élévateur, le portique de lavage,
   la pompe, le poste de commande. Repère : origine dans le coin de la cour, 1 carreau = 5 m, coordonnées de 0 à 14 (6e : durées et horaires, multiples et diviseurs).
   Neuf manipulations : le bus n° 12 (un tour de cour), le portique de lavage, le pont élévateur (trois où l'on est emmené), le tableau des horaires,
   la girouette, la pompe, les pneus à empiler (des tours de Hanoï), les bidons d'huile (un transvasement) ; et les tickets à ramasser.
   Et aussi : la course d'orientation, la poursuite de Klaxon le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylHorizY, makeCylPart, makeRodPart, makeVaultPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const BITUME = '#cdd2d6', BLANC = '#f8fafc', TOLE = '#94a3b8', TOLE2 = '#64748b';
const TOUR = [[8.0, 3.6], [13.6, 3.6], [13.6, 8.0], [8.0, 8.0], [8.0, 3.6]];   /* le tour du parc de droite : 20 carreaux, soit 100 m */
const PONT = [6.2, 11.6], LAVAGE = [10.6, 11.4];
/* un bus, l'avant vers les abscisses croissantes : caisse, bandeau de vitres, pare-brise, roues */
const busParts = (col, n) => [
  makeBoxPart(-1.0, -0.3, 0.12, 2.0, 0.6, 0.27, col, col, { includeBottom: true }), makeBoxPart(-0.98, -0.29, 0.39, 1.96, 0.58, 0.2, '#bae6fd', '#bae6fd'), makeBoxPart(-1.0, -0.3, 0.59, 2.0, 0.6, 0.05, BLANC, BLANC),
  makeVaultPart(0, 0, 0.64, 2.0, 0.3, 0.07, 6, BLANC, { endCol: BLANC, endAlpha: 1 }), makeBoxPart(-0.55, -0.14, 0.7, 0.5, 0.28, 0.035, '#cbd5e1', '#e2e8f0'),   /* le toit bombé et sa trappe */
  ...[-0.7, -0.35, 0, 0.35, 0.68].flatMap(x => [-0.3, 0.292].map(y => makeBoxPart(x - 0.015, y, 0.39, 0.03, 0.008, 0.2, col, col, { includeBottom: true }))),   /* les montants des vitres */
  ...[0.47, -0.2].map(x => makeBoxPart(x, -0.308, 0.14, 0.2, 0.008, 0.44, '#1e293b', '#1e293b', { includeBottom: true })),   /* les deux portes, côté trottoir */
  makeBoxPart(1.0, -0.26, 0.34, 0.008, 0.52, 0.25, '#e0f2fe', '#e0f2fe', { includeBottom: true }), makeBoxPart(1.0, -0.2, 0.6, 0.012, 0.4, 0.07, '#111827', n ? '#f59e0b' : '#111827', { includeBottom: true }),   /* le pare-brise, la girouette */
  ...[-0.22, 0.22].map(y => makeBallPart(1.0, y, 0.2, 0.03, 6, 4, '#fde047')), ...[-0.22, 0.22].map(y => makeBallPart(-1.0, y, 0.2, 0.026, 6, 4, '#ef4444')), makeBoxPart(1.0, -0.28, 0.12, 0.02, 0.56, 0.05, '#1f2937', '#1f2937', { includeBottom: true }),
  ...[-0.33, 0.33].map(y => makeRodPart([0.95, y * 0.9, 0.5], [1.04, y * 1.06, 0.48], 0.012, '#1f2937')),   /* les rétroviseurs */
  ...[-0.62, 0.6].flatMap(x => [-0.27, 0.27].map(y => makeCylHorizY(x, y, 0.11, 0.11, 0.08, 12, '#111827', '#9ca3af', { smooth: true })))];

export default {
  id: 'depot',
  label: 'Le dépôt de bus', icon: '🚌', meta: '1 carreau = 5 m • origine dans le coin de la cour', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('depot', { half: 7, origin: 'coin', ground: BITUME, seed: 593, walkers: 7, crowd: ['conductrice', 'mecano', 'controleur', 'conductrice', 'mecano', 'plain', 'controleur'] });
    const X = L.X, Y = L.Y;
    const bus = (x, y, col) => { L.put(busParts(col), x, y, 1.57); L.solidRect(x, y, 0.64, 2.04); };
    /* ---------- l'entrée, la barrière, le poste de commande ---------- */
    L.path([[7, 0.3], [7, 3.0]], 1.0, '#bfc5ca'); L.cyl(6.3, 1.4, 0.05, 0.5, '#dc2626'); L.rod([6.3, 1.4, 0.48], [6.9, 1.4, 1.1], 0.025, BLANC);
    L.box(1.6, 1.8, 1.2, 1.0, 1.5, '#e2e8f0', { top: TOLE }); L.box(1.6, 1.29, 1.0, 0.02, 0.4, '#38bdf8', { z: 0.9, ghost: true }); L.cyl(1.6, 1.8, 0.015, 0.8, '#475569', { z: 1.5, ghost: true });
    L.poi('Le poste de commande', 1.6, 1.8, 1.8, 'Le poste de commande : on y suit chaque bus du réseau, minute par minute.');
    /* ---------- les deux parcs : des places en épi, des bus rangés ---------- */
    for (const x0 of [0.6, 8.6]) for (let k = 0; k <= 4; k++) L.line(x0 + k * 1.2, 4.3, x0 + k * 1.2, 6.9, BLANC, 0.05);
    bus(1.2, 5.6, '#16a34a'); bus(2.4, 5.6, '#2563eb'); bus(4.8, 5.6, '#16a34a'); bus(10.4, 5.6, '#dc2626'); bus(12.8, 5.6, '#2563eb');
    L.poi('Le parc des bus', 3.0, 5.6, 1.0, 'Le parc : vingt bus dorment ici chaque nuit. Ce matin, la plupart sont déjà en ligne.');
    /* ---------- le bus n° 12 : un tour de cour ---------- */
    L.path(TOUR, 0.08, '#fde047');
    const roule = () => (GAD.ride === bus12 ? Math.min(1, Math.max(0, (bus12.t / bus12.ride.dur - 0.08) / 0.84)) : 0);
    const bus12 = L.gadget({ id: 'bus12', x: 7.2, y: 3.6, at: [8.0, 3.6, 1.1], r: 0.55, name: 'Le bus n° 12', verb: 'Monter dans', icon: '🚌', dur: 13,
      text: "Le bus n° 12, prêt à partir. Aujourd'hui, il fera 8 allers et retours sur sa ligne. Un aller mesure 12,5 km.",
      ask: { q: 'Combien de kilomètres parcourra-t-il sur sa ligne aujourd\'hui ?', answer: 200, hint: 'Un aller et retour : 25 km. Et 8 × 25 = 200.' },
      ride: { dur: 13, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOUR, roule()); return [X(q[0] - 0.8 * (1 - on)), Y(q[1]), 0.42 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[95, 11, 'sawtooth', 0.035, 1], [660, 0.2, 'sine', 0.05, 0.4], [520, 0.3, 'sine', 0.05, 0.6]], landed: 'Un tour de cour de 100 m pour chauffer le moteur. Terminus, tout le monde descend !' });
    L.anim(busParts('#f59e0b', 12), () => { const q = polyAt(TOUR, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidRect(8.0 + 0.3, 3.6, 2.04, 0.64);
    /* ---------- la girouette d'un bus rangé ---------- */
    L.gadget({ id: 'girouette', x: 2.4, y: 4.05, at: [2.4, 4.7, 1.1], r: 0.5, name: 'La girouette du bus bleu', verb: 'Lire', icon: '🔢', dur: 1.5,
      text: "La girouette, c'est le bandeau lumineux à l'avant du bus. Celle-ci affiche : « Ligne 7 — départ 7 h 48 — terminus 8 h 23 ».",
      ask: { q: 'Combien de minutes dure le trajet ?', answer: 35, hint: 'De 7 h 48 à 8 h : 12 minutes. Puis 23 minutes de plus.' }, again: 'Trente-cinq minutes de trajet, si la circulation le veut bien.' });
    /* ---------- le tableau des horaires ---------- */
    for (const d of [-0.34, 0.34]) L.cyl(5.9 + d, 3.2, 0.03, 1.1, TOLE2); L.box(5.9, 3.2, 0.8, 0.05, 0.56, '#1e3a8a', { z: 0.46, ghost: true });
    L.gadget({ id: 'horaires', x: 5.9, y: 2.5, at: [5.9, 3.2, 1.3], r: 0.5, name: 'Le tableau des horaires', verb: 'Consulter', icon: '🕗', dur: 1.5,
      text: "Le tableau des départs. La ligne A part toutes les 12 minutes, la ligne B toutes les 18 minutes. À 8 h, un bus de chaque ligne quitte le dépôt en même temps.",
      ask: [{ q: 'Dans combien de minutes les deux lignes partiront-elles de nouveau ensemble ?', answer: 36, hint: 'Cherche le premier nombre qui est à la fois dans la table de 12 et dans celle de 18 : 12, 24, 36… et 18, 36…' },
        { q: 'Combien de bus de la ligne A partent de 8 h à 9 h, ces deux départs compris ?', answer: 6, hint: '8 h, 8 h 12, 8 h 24, 8 h 36, 8 h 48 et 9 h.' }], again: 'Ensemble à 8 h, puis à 8 h 36 : 36 est un multiple de 12 et de 18.' });
    /* ---------- l'atelier et son pont élévateur ---------- */
    L.box(3.0, 12.3, 3.4, 1.8, 1.3, TOLE, { top: TOLE2 }); L.box(3.0, 11.39, 1.4, 0.03, 0.95, '#1f2937', { ghost: true }); L.box(3.0, 11.39, 3.4, 0.03, 0.16, '#f59e0b', { z: 1.05, ghost: true });
    L.poi("L'atelier", 3.0, 12.3, 1.7, "L'atelier : vidanges, freins, pneus. Chaque bus y passe tous les 15 000 km.");
    const [px, py] = PONT;
    for (const dx of [-0.5, 0.5]) for (const dy of [-0.7, 0.7]) L.cyl(px + dx, py + dy, 0.04, 1.3, '#f59e0b');
    L.solidRect(px, py, 1.1, 1.6);
    const pont = L.gadget({ id: 'pont', x: px, y: py - 1.15, at: [px, py, 0.9], r: 0.55, name: 'Le pont élévateur', verb: 'Monter sur', icon: '🔧', dur: 7,
      text: "Le pont élévateur de l'atelier : il soulève un bus entier pour qu'on travaille dessous. Une vidange dure 40 minutes, et il y a 6 bus à vidanger aujourd'hui.",
      ask: { q: 'Combien d\'heures faudra-t-il en tout ?', answer: 4, hint: '6 × 40 = 240 minutes, et 240 ÷ 60 = 4.' },
      ride: { dur: 7, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), k = Math.sin(Math.min(1, Math.max(0, (u - 0.12) / 0.76)) * Math.PI); return [X(px), Y(py - 1.15 * (1 - on)), 0.1 * on + 1.0 * k, 1.57]; } },
      sfx: [[150, 5, 'sine', 0.03, 0.8]], landed: 'Un mètre de haut, puis retour au sol : le pont monte droit comme un I.' });
    L.anim([makeBoxPart(-0.44, -0.75, 0, 0.88, 1.5, 0.08, '#475569', '#64748b', { includeBottom: true })], () => M4.T(X(px), Y(py), 0.02 + (GAD.ride === pont ? Math.sin(Math.min(1, Math.max(0, (pont.t / pont.ride.dur - 0.12) / 0.76)) * Math.PI) : 0)));
    /* ---------- le portique de lavage ---------- */
    const [lx, ly] = LAVAGE;
    for (const d of [-0.75, 0.75]) L.box(lx + d, ly, 0.16, 0.5, 1.5, '#0ea5e9', { top: '#38bdf8' }); L.box(lx, ly, 1.66, 0.5, 0.14, '#0ea5e9', { z: 1.5, top: '#38bdf8', ghost: true });
    L.rect(lx - 0.6, ly - 1.4, lx + 0.6, ly + 1.4, '#b7c4cc'); L.poi('Le portique de lavage', lx, ly, 1.9, 'Le portique de lavage : deux gros rouleaux, de la mousse, et un bus tout propre en 4 minutes 30.');
    const lave = L.gadget({ id: 'lavage', x: lx, y: ly - 1.5, at: [lx, ly, 1.0], r: 0.55, name: 'Le portique de lavage', verb: 'Passer sous', icon: '🧽', dur: 7,
      text: "Le portique de lavage. Laver un bus prend 4 minutes 30 secondes. Ce soir, il y aura 20 bus à laver, l'un après l'autre.",
      ask: { q: 'Combien de minutes faudra-t-il en tout ?', answer: 90, hint: 'Deux bus : 9 minutes. Vingt bus : dix fois plus.' },
      ride: { dur: 7, ease: false, pose: 'cheer', at: u => [X(lx), Y(ly - 1.5 + 2.9 * Math.sin(Math.min(1, Math.max(0, u)) * Math.PI)), 0, u < 0.5 ? 1.57 : -1.57] }, landed: 'Savonné, brossé, rincé… et trempé jusqu\'aux chaussettes !' });
    for (const d of [-0.42, 0.42]) fxMove(L, lave, [makeCylPart(0, 0, 0, 0.2, 1.2, 10, '#f472b6', '#f9a8d4', { closeBottom: true }), makeBoxPart(-0.22, -0.03, 0.1, 0.44, 0.06, 1.0, '#fdf2f8', '#fdf2f8', { includeBottom: true }), makeBoxPart(-0.03, -0.22, 0.1, 0.06, 0.44, 1.0, '#fdf2f8', '#fdf2f8', { includeBottom: true })], lx + d, ly, 0.1, (u, t) => M4.RZ(u > 0 && u < 1 ? t * 9 * Math.sign(d) : 0.3));
    fxSpray(L, lave, lx, ly, 1.4, 14, ['#e0f2fe', '#bae6fd', '#f8fafc'], 0.7, 0.1, { rate: 1.5 });
    /* ---------- la pompe ---------- */
    L.box(13.0, 10.4, 0.5, 1.2, 0.1, '#e5e7eb'); L.box(13.0, 10.4, 0.3, 0.4, 0.7, '#dc2626', { z: 0.1, top: '#fca5a5', ghost: true }); L.rod([12.86, 10.4, 0.6], [12.6, 10.4, 0.3], 0.015, '#1f2937');
    const pompe = L.gadget({ id: 'pompe', x: 12.2, y: 10.4, at: [13.0, 10.4, 1.1], r: 0.5, name: 'La pompe', verb: 'Faire le plein à', icon: '⛽', dur: 3,
      text: "La pompe du dépôt débite 40 litres par minute. Le réservoir d'un bus contient 240 litres.",
      ask: { q: 'Combien de minutes faut-il pour remplir un réservoir vide ?', answer: 6, hint: '240 ÷ 40.' }, sfx: [[300, 2.4, 'sine', 0.02, 0.2]], again: 'Glouglou : six minutes pour 240 litres.' });
    fxSpray(L, pompe, 12.6, 10.4, 0.3, 4, ['#fde047', '#facc15'], 0.15, 0.04, { rate: 1.8 });
    /* ---------- les pneus à empiler : des tours de Hanoï ---------- */
    L.box(5.6, 9.0, 1.7, 0.6, 0.05, TOLE2, { top: TOLE }); const pile = { fait: false };
    const jeuPneus = L.gadget({ id: 'pneus', x: 5.6, y: 8.2, at: [5.6, 9.0, 0.9], r: 0.55, name: 'Les pneus', verb: 'Empiler', icon: '🛞', dur: 1.5,
      text: "Trois pneus empilés, du plus gros (un pneu de bus) au plus petit (un pneu de trottinette). Il faut déplacer la pile sur l'emplacement de droite, un pneu à la fois, sans jamais poser un gros sur un petit.",
      game: { kind: 'hanoi', n: 3, skin: { nom: ['pneu', 'pneus'], cols: ['#4b5563', '#374151', '#1f2937'] }, rule: 'Amène les trois pneus sur l\'emplacement de droite. Touche un emplacement pour prendre le pneu du dessus, puis un autre pour le poser. Jamais un gros sur un petit.' },
      fire: () => { pile.fait = true; }, again: 'Sept coups, pas un de moins : 2 × 2 × 2 − 1.' });
    [0.24, 0.19, 0.14].forEach((r, k) => L.anim([makeCylPart(0, 0, 0, r, 0.12, 14, '#1f2937', '#374151'), makeCylPart(0, 0, 0.1, r * 0.5, 0.025, 10, '#9ca3af', '#d1d5db')], () => (L.atTable(jeuPneus) ? M4.T(0, 0, -50) : M4.T(X(5.6 + (pile.fait ? 0.56 : -0.56)), Y(9.0), 0.055 + k * 0.125))));
    /* ---------- les bidons d'huile : un transvasement ---------- */
    L.box(8.4, 13.0, 0.9, 0.4, 0.4, TOLE2, { top: TOLE });
    L.gadget({ id: 'bidons', x: 8.4, y: 12.3, at: [8.4, 13.0, 1.0], r: 0.5, name: "Les bidons d'huile", verb: 'Transvaser', icon: '🛢️', dur: 2,
      text: "Pour la vidange, il faut exactement 6 litres d'huile. Sur l'établi, deux bidons sans graduation : un de 9 litres et un de 4 litres, et un grand fût pour les remplir.",
      prop() { L.cyl(8.2, 13.0, 0.13, 0.26, '#f59e0b', { z: 0.4, top: '#fbbf24', ghost: true }); L.cyl(8.6, 13.0, 0.09, 0.18, '#3b82f6', { z: 0.4, top: '#60a5fa', ghost: true }); },
      game: { kind: 'jugs', a: 9, b: 4, goal: 6, names: ['le bidon de 9 L', 'le bidon de 4 L'], rule: 'Obtiens exactement 6 litres dans le grand bidon. Tu peux remplir un bidon au fût, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Six litres : 9 − 4 − 4 = 1, puis 1 + 9 − 4 = 6.' });
    /* ---------- cinq tickets perdus ---------- */
    [[0.7, 0.8], [13.3, 1.2], [0.7, 8.8], [6.9, 13.4], [9.0, 9.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'ticket' + i, group: 'tickets', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les tickets perdus' : 'Un ticket perdu', verb: 'Ramasser', icon: '🎫',
        done: 'Cinq tickets à 1,60 € : 8 € de trajets retrouvés.' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.035, 0.03, 0.12, 0.07, 0.008, '#fef3c7', '#fde68a', { includeBottom: true })]);
    });
    /* ---------- réverbères, flèches peintes, gens du dépôt ---------- */
    for (const [x, y] of [[0.6, 3.4], [7.0, 9.6], [13.4, 9.0], [0.6, 10.2], [13.4, 13.4], [5.4, 7.4]]) L.prop('lamp', x, y);
    for (const [x, y] of [[7, 3.2], [7, 7.0]]) { L.line(x, y - 0.3, x, y + 0.3, BLANC, 0.06); L.line(x - 0.18, y + 0.1, x, y + 0.32, BLANC, 0.05); L.line(x + 0.18, y + 0.1, x, y + 0.32, BLANC, 0.05); }
    L.prop('barrels', 0.9, 12.0); L.prop('trash', 4.2, 2.0, 0); L.prop('bench', 3.4, 1.4, 0);
    L.cast(6.4, 5.4, 'Un conducteur', 'conductrice', "« Ma journée : 2 h 40 de conduite le matin, 3 h 35 l'après-midi. En tout : 6 h 15. »");
    L.cast(9.4, 12.2, 'Une laveuse', 'mecano', "« Vingt bus, six roues chacun… cent vingt roues à brosser ! »");
    L.cast(4.6, 10.2, 'Un apprenti', 'mecano', "« Un bus toutes les 15 minutes, cela fait 4 bus par heure : 64 départs en 16 heures. »");
    L.spot(7, 3.0, 0.9, '🚌', 'La cour du dépôt', 'La cour est un carré de 70 m de côté. Le premier bus sort à 5 h 30, le dernier rentre à 0 h 45.');
    L.course(9.6, 0.9, 'La régulatrice', 'controleur');
    L.chase(5, 2, 'Klaxon le chapardeur', { col: '#f59e0b', col2: '#1e3a8a', boast: 'J\'ai validé mon ticket douze fois. On ne sait jamais.' });
    L.spawn(7, 0.8);
    L.dress({ mix: [['pneus', 3], ['futs', 3, '#2563eb', '#f59e0b'], ['tubes', 1], ['touret', 1]], n: 9 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['gravats', 1, ['#6b7280', '#9ca3af']], ['touffe', 0.7, ['#8fae6b']], [null, 8, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "L'horloge du dépôt", piece: "l'aiguille des minutes",
    intro: "Bienvenue au dépôt de bus ! Pas de rues ici : une grande cour, des bus rangés, un atelier. L'origine du repère est dans le coin de la cour, et 1 carreau = 5 m. L'aiguille des minutes du Compas d'Or, qui donnait l'heure exacte à tout le réseau, a disparu du poste de commande. Interroge l'équipe, et essaie tout : le bus n° 12, le portique de lavage, le pont élévateur !",
    steps: [
      { lvl: '6e', title: 'Le chef de dépôt', at: [7, 2], who: { id: 'chefdepot', name: 'Le chef de dépôt', look: 'controleur', off: [0.6, 0.3] },
        clue: "Le chef de dépôt t'attend à l'entrée de la cour, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : juste après la barrière.",
        found: "« Sans l'aiguille des minutes, tous les bus sont en retard ! La conductrice a vu quelqu'un. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre d'heures de 9 h à 17 h. »" },
      { lvl: '6e', title: 'La conductrice', at: [3, 8], who: { id: 'conductricedepot', name: 'La conductrice', look: 'conductrice', off: [-0.5, 0.3] },
        clue: "La conductrice. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre d'heures de 9 h à 17 h.",
        hint: "Un quart d'heure, c'est 15 minutes : 45 ÷ 15 = 3. De 9 h à 17 h : 17 − 9 = 8 heures. Le point (3 ; 8).",
        found: "« Un oiseau qui criait coucou, coucou, sans arrêt ! Il a volé vers l'atelier. La mécanicienne : son abscisse, c'est 480 minutes converties en heures ; son ordonnée, 600 secondes converties en minutes. »",
        proof: [['pt', [3, 8], '(3 ; 8)']] },
      { lvl: '6e', title: 'La mécanicienne', at: [8, 10], who: { id: 'mecanicienne', name: 'La mécanicienne', look: 'mecano', off: [0.5, 0.3] },
        clue: "La mécanicienne. Son abscisse : 480 minutes, converties en heures. Son ordonnée : 600 secondes, converties en minutes.",
        hint: "480 ÷ 60 = 8 heures. 600 ÷ 60 = 10 minutes. Le point (8 ; 10).",
        found: "« Il s'est posé sur mon pont élévateur, puis il a filé. Le chien du contrôleur lui a aboyé dessus ! Le contrôleur est au point (6 ; 6). »",
        quiz: { q: 'Un bus part à 14 h 50 et roule 25 minutes. À quelle heure arrive-t-il ?', opts: ['15 h 15', '14 h 75', '15 h 05', '15 h 25'], ok: 0, why: 'De 14 h 50 à 15 h, il y a 10 minutes. Il reste 15 minutes : 15 h 15. (Une heure ne compte que 60 minutes !)' },
        proof: [['pt', [8, 10], '(8 ; 10)']] },
      { lvl: '6e', title: 'Le chien du contrôleur', at: [6, 6], who: { id: 'livr', name: 'Le contrôleur', look: 'controleur', off: [0.5, -0.3] },
        deliver: { item: { name: 'le chien du contrôleur', kind: 'dog', col: '#1e3a8a', col2: '#fde047' }, spots: [[12, 9], [2, 9], [12, 3]],
          wrong: p => `« Ce n'est pas Terminus ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est le plus petit nombre, autre que 0, qui soit à la fois multiple de 4 et de 6 ; son ordonnée, le plus grand nombre qui divise à la fois 18 et 27. »` },
        clue: "Le contrôleur est au point (6 ; 6). L'abscisse de son chien est le plus petit nombre, autre que 0, qui soit à la fois multiple de 4 et multiple de 6. Son ordonnée est le plus grand nombre qui divise à la fois 18 et 27. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Multiples de 4 : 4, 8, 12… Multiples de 6 : 6, 12… Le premier en commun est 12. Diviseurs de 18 : 1, 2, 3, 6, 9, 18 ; de 27 : 1, 3, 9, 27. Le plus grand en commun est 9. Le point (12 ; 9).",
        found: "« Terminus ! » Il était en (12 ; 9). « Il regarde derrière le portique de lavage… Le voleur : abscisse, le nombre de minutes de 7 h 52 à 8 h 05 ; ordonnée, 720 secondes converties en minutes. »",
        proof: [['pt', [6, 6], ''], ['pt', [12, 9], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [13, 12], who: { id: 'coucouretard', ...THIEF('Le Coucou Retard', '#a16207', '#fef3c7'), off: [-0.2, 0.6] },
        clue: "Le voleur. Son abscisse : le nombre de minutes de 7 h 52 à 8 h 05. Son ordonnée : 720 secondes, converties en minutes.",
        hint: "De 7 h 52 à 8 h : 8 minutes ; puis 5 minutes : 13 en tout. Et 720 ÷ 60 = 12. Le point (13 ; 12).",
        found: "Le Coucou Retard, l'aiguille dans le bec ! « Coucou… Je sonne toujours en retard, alors j'ai voulu emprunter une aiguille plus rapide. Elle va à la même vitesse. Tiens. »",
        proof: [['pt', [13, 12], '(13 ; 12)']] }
    ]
  }
};
