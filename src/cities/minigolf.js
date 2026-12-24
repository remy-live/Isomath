/* Le minigolf — un parcours sans rues : six trous de feutre vert, un moulin, une mare à nénuphars, une voiturette, la cabane des clubs.
   Repère : origine dans le coin du parcours, 1 carreau = 2 m, coordonnées de 0 à 14 (6e : angles, tour complet, distances, calculs avec des décimaux).
   Neuf manipulations : le trou n° 1 (on choisit la force du coup), le trou n° 2 (la bande), le moulin, le trou n° 4 (un viseur à cadran d'angles),
   les nénuphars (on traverse la mare en sautant), la voiturette (un tour de parcours), le tableau des scores, la caisse ; et les balles perdues à ramasser.
   Et aussi : la course d'orientation, la poursuite de Birdie le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxItem, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const GAZON = '#bfe3a2', FEUTRE = '#34c26b', BORD = '#f8fafc', ALLEE = '#e9dfc6';
const TOUR = [[1.0, 4.6], [13.0, 4.6], [13.0, 7.6], [1.0, 7.6], [1.0, 4.6]];   /* le tour de la voiturette : 30 carreaux, soit 60 m */
const BANDE = [[9.0, 5.6], [10.4, 7.0], [11.8, 5.6]];   /* trou n° 2 : le départ, le rebond sur la bande, le trou */
const fmt = v => String(v).replace('.', ',');

export default {
  id: 'minigolf',
  label: 'Le minigolf', icon: '⛳', meta: '1 carreau = 2 m • origine dans le coin du parcours', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('minigolf', { half: 7, origin: 'coin', ground: GAZON, seed: 577, leaves: true, walkers: 8, crowd: ['kid', 'sportif', 'kid', 'elder', 'vacancier', 'kid', 'tourist', 'plain'] });
    const X = L.X, Y = L.Y;
    const drapeau = (x, y, n) => { L.disc(x, y, 0.09, '#14532d', 10); L.cyl(x, y, 0.012, 0.6, '#e5e7eb', { ghost: true }); L.box(x + 0.1, y, 0.2, 0.012, 0.13, '#ef4444', { z: 0.46, ghost: true }); C.floorText = C.floorText || []; C.floorText.push({ x: X(x), y: Y(y - 0.3), txt: String(n), col: '#14532d' }); };
    const bordure = pts => pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; L.rod([p[0], p[1], 0.04], [q[0], q[1], 0.04], 0.035, BORD); });
    const tapis = (x0, y0, x1, y1) => { L.rect(x0, y0, x1, y1, FEUTRE); bordure([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]); };
    /* ---------- l'allée de la voiturette ---------- */
    L.path(TOUR, 0.5, ALLEE); L.path([[7, 0.4], [7, 4.6]], 0.6, ALLEE);
    /* ---------- trou n° 1 : le coup droit, on choisit la force ---------- */
    tapis(1.4, 5.5, 5.6, 6.5); drapeau(2, 6, 1); L.disc(5, 6, 0.07, '#f8fafc', 8);
    const CIBLE = 6, coup = { k: -1, par: 1.5, crans: 4 }, FORCES = [[1.5, [3, 4, 5]], [2, [2, 3, 4]], [1.2, [4, 5, 6]], [0.75, [6, 8, 9]]];
    const trou1 = L.gadget({ id: 'trou1', x: 5.0, y: 5.1, at: [5, 6, 0.7], r: 0.55, name: 'Le trou n° 1', verb: 'Jouer', icon: '⛳', dur: 3,
      text: "Le trou n° 1 : une ligne droite de 6 m entre la balle et le trou. Ton club est gradué : plus tu choisis de crans, plus la balle roule loin.",
      choose: {
        setup() { coup.k = (coup.k + 1) % FORCES.length; coup.par = FORCES[coup.k][0]; },
        text: () => `Aujourd'hui, chaque cran de force fait rouler la balle de ${fmt(coup.par)} m. Le trou est à ${CIBLE} m. Combien de crans choisir ?`,
        opts: () => FORCES[coup.k][1].map(n => ({ label: `${n} crans`, value: n, good: Math.abs(n * coup.par - CIBLE) < 1e-9 })),
        pick(n) { coup.crans = n; }
      },
      fire() { const d = Math.round(coup.crans * coup.par * 100) / 100; toast(d === CIBLE ? `⛳ Dans le trou : ${coup.crans} × ${fmt(coup.par)} = ${CIBLE} m !` : `⛳ ${coup.crans} × ${fmt(coup.par)} = ${fmt(d)} m : ${d < CIBLE ? 'trop court' : 'trop long'} de ${fmt(Math.round(Math.abs(CIBLE - d) * 100) / 100)} m.`, d === CIBLE ? 'ok' : 'warn'); },
      sfx: [[900, 0.05, 'triangle', 0.07, 0]] });
    fxShow(L, trou1, [makeBallPart(0, 0, 0.045, 0.045, 8, 5, '#f8fafc')], 5, 6, 0, u => { const k = Math.min(1, u * 1.5), d = coup.crans * coup.par / 2; return M4.mul(M4.T(-d * k * (2 - k), 0, 0), M4.S(k >= 1 && Math.abs(d - CIBLE / 2) < 1e-9 ? 0 : 1)); });
    /* ---------- trou n° 2 : la bande ---------- */
    tapis(8.4, 5.2, 12.4, 7.0); drapeau(BANDE[2][0], BANDE[2][1], 2); L.disc(BANDE[0][0], BANDE[0][1], 0.07, '#f8fafc', 8); L.box(10.4, 5.9, 0.9, 0.9, 0.2, '#a16207', { top: '#ca8a04', ghost: true });
    L.line(BANDE[0][0], BANDE[0][1], BANDE[1][0], BANDE[1][1], '#bbf7d0', 0.025); L.line(BANDE[1][0], BANDE[1][1], BANDE[2][0], BANDE[2][1], '#bbf7d0', 0.025);
    const trou2 = L.gadget({ id: 'trou2', x: 9.0, y: 4.9, at: [9.0, 5.6, 0.7], r: 0.55, name: 'Le trou n° 2', verb: 'Jouer par la bande', icon: '📐', dur: 3.5,
      text: "Le trou n° 2 : un gros bloc barre le chemin. Il faut jouer par la bande ! La balle rebondit comme la lumière sur un miroir : elle repart en faisant avec la bande le même angle qu'à l'arrivée.",
      ask: [{ q: 'La balle arrive en faisant un angle de 45° avec la bande, et repart avec le même angle. Quel angle forment le trajet d\'arrivée et le trajet de départ ?', answer: 90, hint: 'Les trois angles autour du point de rebond font un angle plat : 180 − 45 − 45.' },
        { q: 'Et si elle arrivait en faisant un angle de 35° avec la bande ?', answer: 110, hint: '180 − 35 − 35.' }],
      sfx: [[900, 0.05, 'triangle', 0.07, 0], [600, 0.05, 'triangle', 0.06, 1.1]], again: 'Toc, la bande, et plouf dans le trou : 45° à l\'aller, 45° au retour.' });
    fxShow(L, trou2, [makeBallPart(0, 0, 0.045, 0.045, 8, 5, '#f8fafc')], 0, 0, 0, u => { const q = polyAt(BANDE, Math.min(1, u * 1.3)); return M4.T(q[0], q[1], 0); });
    /* ---------- trou n° 3 : le moulin ---------- */
    tapis(1.6, 10.0, 5.6, 11.2); drapeau(2.2, 10.6, 3); L.disc(5.1, 10.6, 0.07, '#f8fafc', 8);
    L.box(3.6, 10.6, 0.6, 0.6, 1.0, '#fef3c7', { top: '#fde68a' }); L.cone(3.6, 10.6, 0.48, 0.5, '#b91c1c', { z: 1.0, n: 4, ghost: true }); L.box(3.6, 10.29, 0.22, 0.03, 0.24, '#14532d', { ghost: true });
    L.anim([...[0, 1, 2, 3].map(k => makeRodPart([0, 0, 0], [Math.cos(k * TAU / 4) * 0.62, 0, Math.sin(k * TAU / 4) * 0.62], 0.022, '#78350f')), ...[0, 1, 2, 3].map(k => makeBoxPart(Math.cos(k * TAU / 4) * 0.42 - 0.09, -0.01, Math.sin(k * TAU / 4) * 0.42 - 0.09, 0.18, 0.02, 0.18, '#f8fafc', '#f8fafc', { includeBottom: true }))],
      t => M4.mul(M4.T(X(3.6), Y(10.24), 0.85), M4.RY(t * TAU / 8)));
    L.poi('Le moulin', 3.6, 10.6, 1.7, 'Le moulin du trou n° 3 : quatre ailes, un tour en 8 secondes.'); L.poi('Le trou n° 1', 3.5, 6, 0.4, 'Le trou n° 1 : 6 m en ligne droite.'); L.poi('Le trou n° 2', 10.4, 6.1, 0.5, 'Le trou n° 2 : il se joue par la bande.');
    L.gadget({ id: 'moulin', x: 2.8, y: 9.45, at: [3.6, 10.6, 1.7], r: 0.6, name: 'Le moulin du trou n° 3', verb: 'Observer', icon: '🌀', dur: 2,
      text: "Le moulin du trou n° 3 : la balle doit passer sous la tour, entre deux passages d'ailes. Il a 4 ailes régulièrement espacées.",
      ask: [{ q: 'Quel angle forment deux ailes voisines, en degrés ?', answer: 90, hint: 'Un tour complet, 360°, partagé en 4 angles égaux.' }, { q: 'Le moulin fait un tour complet en 8 secondes. De combien de degrés tourne-t-il chaque seconde ?', answer: 45, hint: '360 ÷ 8.' }],
      again: 'Quarante-cinq degrés par seconde : il faut viser juste après le passage d\'une aile.' });
    /* ---------- trou n° 4 : le viseur à cadran ---------- */
    const VX = 11.0, VY = 11.4, VISEES = [60, -15, 90], FIN = 135, HOLE = [VX + Math.cos(FIN * TAU / 360) * 1.4, VY + Math.sin(FIN * TAU / 360) * 1.4];
    L.ring(VX, VY, 0.7, 0.8, '#7c3aed', 30); for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r0 = k % 2 ? 0.62 : 0.52; L.line(VX + Math.cos(a) * r0, VY + Math.sin(a) * r0, VX + Math.cos(a) * 0.69, VY + Math.sin(a) * 0.69, '#1e293b', k % 2 ? 0.02 : 0.04); }
    for (const deg of [0, 90, 180, 270]) C.floorText.push({ x: X(VX + Math.cos(deg * TAU / 360) * 1.02), y: Y(VY + Math.sin(deg * TAU / 360) * 1.02), txt: String(deg), col: '#4c1d95' });
    drapeau(HOLE[0], HOLE[1], 4);
    const viseur = L.gadget({ id: 'viseur', x: VX, y: VY - 1.15, at: [VX, VY, 0.8], r: 0.55, name: 'Le viseur du trou n° 4', verb: 'Régler', icon: '🗺️', dur: 7,
      text: "Le trou n° 4 se joue à l'aveugle : un viseur gradué en degrés, une flèche posée sur 0. Le règlement précise : « Le sens direct est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles. »",
      ask: [{ q: 'Tourne la flèche de 60° dans le sens direct, puis de 15° dans le sens indirect. Sur quelle graduation est-elle ?', answer: 45, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 60 − 15.' },
        { q: 'Puis encore un angle droit dans le sens direct : sur quelle graduation s\'arrête-t-elle ?', answer: FIN, hint: 'Un angle droit mesure 90°. 45 + 90.' }],
      fire: () => { viseur.ok = true; }, again: 'La flèche est sur 135 : pile vers le drapeau n° 4. Et la balle suit !' });
    const visee = () => { if (viseur.t < 0) return viseur.ok ? FIN : 0; let a = 0, u = Math.min(1, viseur.t / 5) * VISEES.length; for (const d of VISEES) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeRodPart([-0.1, 0, 0.05], [0.5, 0, 0.05], 0.025, '#92400e'), makeRodPart([0.44, 0, 0.05], [0.6, 0, 0.05], 0.05, '#f59e0b')], () => M4.mul(M4.T(X(VX), Y(VY), 0), M4.RZ(visee() * TAU / 360)));
    fxShow(L, viseur, [makeBallPart(0, 0, 0.045, 0.045, 8, 5, '#f8fafc')], VX, VY, 0, u => { const k = Math.min(1, Math.max(0, (u - 0.74) / 0.22)); return M4.mul(M4.T((HOLE[0] - VX) * k, (HOLE[1] - VY) * k, 0), M4.S(u > 0.72 && k < 1 ? 1 : 0)); });
    /* ---------- la mare aux nénuphars : on traverse en cinq sauts ---------- */
    L.pond(7, 12.2, 1.0, 1.0, '#6ec1ea'); L.ring(7, 12.2, 1.0, 1.12, '#d6d3d1'); for (const x of [6.4, 6.8, 7.2, 7.6]) L.cyl(x, 12.2, 0.15, 0.02, '#16a34a', { top: '#22c55e', ghost: true, n: 10 });
    L.poi('La mare', 7, 12.6, 0.4, 'La mare aux nénuphars : 4 m de large, et quatre nénuphars pour la traverser.');
    L.gadget({ id: 'nenuphars', x: 5.75, y: 12.2, at: [6.4, 12.2, 0.6], r: 0.5, name: 'Les nénuphars', verb: 'Traverser sur', icon: '🐸', dur: 5,
      text: "Quatre nénuphars bien alignés traversent la mare. D'une rive au premier, d'un nénuphar au suivant, puis du dernier à l'autre rive : cinq sauts, tous de 80 cm.",
      ask: { q: 'Quelle est la largeur de la mare, en mètres ?', answer: 4, hint: '5 × 80 cm = 400 cm.' },
      ride: { dur: 5, ease: false, pose: 'cheer', at: u => [X(5.75 + 2.5 * u), Y(12.2), 0.24 * Math.abs(Math.sin(u * 5 * Math.PI)), 0] }, landed: 'Cinq sauts de 80 cm, et les pieds au sec : 4 m de mare traversés.' });
    /* ---------- la voiturette ---------- */
    const roule = () => (GAD.ride === voiturette ? Math.min(1, Math.max(0, (voiturette.t / voiturette.ride.dur - 0.08) / 0.84)) : 0);
    const voiturette = L.gadget({ id: 'voiturette', x: 0.5, y: 4.0, at: [TOUR[0][0], TOUR[0][1], 0.9], r: 0.55, name: 'La voiturette', verb: 'Conduire', icon: '🚙', dur: 12,
      text: "La voiturette du gardien. L'allée qui fait le tour des deux premiers trous mesure 60 m, et la voiturette roule à 2 mètres par seconde.",
      ask: { q: 'Combien de secondes dure un tour ?', answer: 30, hint: '60 ÷ 2.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOUR, roule()); return [X(q[0] - 0.5 * (1 - on)), Y(q[1] - 0.6 * (1 - on)), 0.2 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[220, 10, 'sine', 0.02, 1]], landed: 'Un tour de 60 m en 30 secondes : pas de quoi décoiffer le gardien.' });
    L.anim([makeBoxPart(-0.26, -0.17, 0.08, 0.52, 0.34, 0.12, '#f8fafc', '#e2e8f0', { includeBottom: true }), makeBoxPart(-0.24, -0.15, 0.2, 0.2, 0.3, 0.14, '#16a34a', '#22c55e', { includeBottom: true }), ...[-0.24, 0.24].flatMap(x => [-0.15, 0.15].map(y => makeRodPart([x, y, 0.2], [x, y, 0.56], 0.012, '#94a3b8'))),
      makeBoxPart(-0.28, -0.19, 0.56, 0.56, 0.38, 0.03, '#16a34a', '#22c55e', { includeBottom: true }), ...[-0.17, 0.17].flatMap(x => [-0.17, 0.17].map(y => makeCylPart(x, y, 0.0, 0.07, 0.04, 8, '#1f2937', '#1f2937')))],
      () => { const q = polyAt(TOUR, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(TOUR[0][0], TOUR[0][1], 0.3);
    /* ---------- le tableau des scores, la cabane des clubs ---------- */
    for (const d of [-0.3, 0.3]) L.cyl(7.9 + d, 3.6, 0.03, 1.0, '#78350f'); L.box(7.9, 3.6, 0.7, 0.05, 0.5, '#1f2937', { z: 0.44, ghost: true });
    L.gadget({ id: 'scores', x: 7.9, y: 2.9, at: [7.9, 3.6, 1.2], r: 0.5, name: 'Le tableau des scores', verb: 'Lire', icon: '📋', dur: 1.5,
      text: "Le tableau des scores. Le « par », c'est le nombre de coups prévu : 3 coups par trou, donc 18 pour les six trous. Zoé a joué 2, 4, 3, 5, 3 et 2 coups.",
      ask: [{ q: 'Combien de coups Zoé a-t-elle joués en tout ?', answer: 19, hint: '2 + 4 + 3 + 5 + 3 + 2.' }, { q: 'Combien de coups au-dessus du par cela fait-il ?', answer: 1, hint: '19 − 18.' }], again: 'Zoé : 19 coups, un seul au-dessus du par. Belle partie !' });
    L.lm('kiosque', 3.0, 2.2, 0, 'La cabane des clubs', { at: [3, 2], text: 'La cabane des clubs : on y loue un club et une balle de couleur.' });
    L.gadget({ id: 'caisse', x: 4.15, y: 2.2, at: [3.0, 2.2, 1.6], r: 0.55, name: 'La caisse du minigolf', verb: 'Payer à', icon: '🎟️', dur: 1.5,
      text: "La caisse : une partie coûte 4,50 € par joueur. Une famille de quatre se présente.",
      ask: { q: 'Combien paie-t-elle, en euros ?', answer: 18, hint: '4 × 4 € = 16 €, et 4 × 0,50 € = 2 €.' }, again: 'Dix-huit euros, quatre clubs, quatre balles : bonne partie !' });
    /* ---------- deux trous de décor : le triangle et la cuvette ---------- */
    { const T5 = [[10.2, 1.2], [13.2, 1.2], [13.2, 3.4]]; L.poly(T5, FEUTRE); bordure(T5); drapeau(12.7, 1.7, 5); L.box(11.9, 1.55, 0.3, 0.3, 0.14, '#f59e0b', { ghost: true }); }
    L.disc(1.9, 12.9, 0.85, FEUTRE, 24); bordure(Array.from({ length: 16 }, (_, i) => [1.9 + Math.cos(i / 16 * TAU) * 0.85, 12.9 + Math.sin(i / 16 * TAU) * 0.85])); drapeau(1.9, 12.9, 6);
    /* ---------- cinq balles perdues ---------- */
    [[0.7, 0.8], [13.3, 0.6], [0.6, 9.0], [12.9, 9.0], [5.2, 13.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'balle' + i, group: 'balles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les balles perdues' : 'Une balle perdue', verb: 'Ramasser', icon: '⚪',
        done: 'Cinq balles de 46 g rendues à la cabane : 230 g de golf dans les poches.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.05, 0.05, 8, 5, ['#f8fafc', '#f472b6', '#facc15', '#60a5fa', '#fb923c'][i])]);
    });
    /* ---------- arbres, bancs, gens du parcours ---------- */
    for (const [x, y] of [[0.6, 2.6], [13.4, 4.0], [0.5, 13.6], [9.0, 13.5], [13.5, 10.2], [5.4, 0.6], [8.9, 9.0], [6.3, 3.4]]) L.prop('tree', x, y, 'round');
    L.prop('bench', 6.1, 8.3, 0); L.prop('bench', 12.6, 8.2, 0); L.prop('lamp', 7.7, 0.7); L.prop('lamp', 0.6, 8.2); L.prop('lamp', 13.4, 8.3);
    L.cast(6.6, 9.4, 'Une golfeuse', 'sportif', "« Sur mes 20 coups d'aujourd'hui, 5 étaient parfaits : cela fait un quart. »");
    L.cast(10.0, 8.6, 'Un grand-père', 'grandpere', "« Un tour complet, c'est 360°. Mon petit-fils a tourné sur lui-même deux fois et demie : 900° ! »");
    L.cast(2.6, 3.8, 'Un jeune joueur', 'vacancier', "« Un angle aigu mesure moins de 90° ; un angle obtus, entre 90° et 180°. Mon club fait un angle de 100° avec le sol : obtus ! »");
    L.spot(7, 4.6, 0.8, '⛳', 'Le parcours', 'Six trous, un par de 3 coups chacun : 18 coups pour un parcours parfait.');
    L.course(9.6, 0.9, 'Le starter', 'sportif');
    L.chase(4, 13, 'Birdie le chapardeur', { col: '#16a34a', col2: '#f8fafc', boast: 'J\'ai fait un trou en un. Dans la mare.' });
    L.spawn(7, 0.8);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#f8fafc'], ['massif', 3], ['rocher', 1]], n: 9 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 3, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le rapporteur du parcours', piece: 'le rapporteur de bronze',
    intro: "Bienvenue au minigolf ! Pas de rues : des tapis de feutre vert, un moulin, une mare. L'origine du repère est dans le coin du parcours, et 1 carreau = 2 m. Le rapporteur de bronze du Compas d'Or, qui servait à régler le viseur du trou n° 4, a disparu. Interroge les joueurs, et essaie tout : les trous, la voiturette, les nénuphars !",
    steps: [
      { lvl: '6e', title: 'La monitrice', at: [7, 2], who: { id: 'monitricegolf', name: 'La monitrice', look: 'sportif', off: [-0.55, 0.3] },
        clue: "La monitrice t'attend à l'entrée du parcours, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : sur l'allée de l'entrée.",
        found: "« Le rapporteur de bronze a disparu ! Le jardinier a vu quelqu'un. Son abscisse : la mesure d'un angle droit, divisée par 10. Son ordonnée : la mesure d'un angle plat, divisée par 60. »" },
      { lvl: '6e', title: 'Le jardinier', at: [9, 3], who: { id: 'jardiniergolf', name: 'Le jardinier', look: 'jardiniere', off: [0.5, -0.3] },
        clue: "Le jardinier. Son abscisse : la mesure d'un angle droit, en degrés, divisée par 10. Son ordonnée : la mesure d'un angle plat, divisée par 60.",
        hint: "Un angle droit mesure 90° : 90 ÷ 10 = 9. Un angle plat mesure 180° : 180 ÷ 60 = 3. Le point (9 ; 3).",
        found: "« Un oiseau rose, perché sur une patte ! Il est parti vers le moulin. La meunière : son abscisse est le nombre d'angles droits dans un tour complet ; son ordonnée, le double de 45, divisé par 10. »",
        proof: [['pt', [9, 3], '(9 ; 3)']] },
      { lvl: '6e', title: 'La meunière', at: [4, 9], who: { id: 'meunieregolf', name: 'La meunière', look: 'meunier', off: [0.5, -0.3] },
        clue: "La meunière. Son abscisse : le nombre d'angles droits dans un tour complet. Son ordonnée : le double de 45, divisé par 10.",
        hint: "Un tour complet, 360°, contient 4 angles droits. Le double de 45 est 90, et 90 ÷ 10 = 9. Le point (4 ; 9).",
        found: "« Il a failli se prendre une aile du moulin ! Et le chien du joueur s'est sauvé. Le joueur est au point (12 ; 10). »",
        quiz: { q: 'Un angle mesure 124°. Comment s\'appelle-t-il ?', opts: ['Un angle obtus', 'Un angle aigu', 'Un angle droit', 'Un angle plat'], ok: 0, why: 'Un angle obtus mesure entre 90° et 180° : c\'est le cas de 124°.' },
        proof: [['pt', [4, 9], '(4 ; 9)']] },
      { lvl: '6e', title: 'Le chien du joueur', at: [12, 10], who: { id: 'livr', name: 'Le joueur', look: 'vacancier', off: [0.5, -0.3] },
        deliver: { item: { name: 'le chien du joueur', kind: 'dog', col: '#f8fafc', col2: '#16a34a' }, spots: [[7, 8], [10, 4], [5, 3]],
          wrong: p => `« Ce n'est pas Putter ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au milieu du segment qui va de ma place, (12 ; 10), au drapeau du trou n° 1, en (2 ; 6). »` },
        clue: "Le joueur est au point (12 ; 10). Son chien est exactement au milieu du segment qui va de (12 ; 10) au drapeau du trou n° 1, en (2 ; 6). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Entre les abscisses 2 et 12, le milieu est 7. Entre les ordonnées 6 et 10, le milieu est 8. Le point (7 ; 8).",
        found: "« Putter ! » Il était en (7 ; 8), à mi-chemin du trou n° 1. « Il regarde vers le coin du parcours… Le voleur : abscisse, ce qu'il manque à 167° pour faire un angle plat ; ordonnée, ce qu'il manque à 77° pour faire un angle droit. »",
        proof: [['seg', [12, 10], [2, 6], 1], ['pt', [12, 10], ''], ['pt', [2, 6], 'trou n° 1'], ['pt', [7, 8], 'le milieu']] },
      { lvl: '6e', title: 'Le voleur', at: [13, 13], who: { id: 'flamantangle', ...THIEF('Le Flamant Angle', '#f472b6', '#fdf2f8'), off: [-0.4, -0.4] },
        clue: "Le voleur. Son abscisse : ce qu'il manque à 167° pour faire un angle plat. Son ordonnée : ce qu'il manque à 77° pour faire un angle droit.",
        hint: "180 − 167 = 13 et 90 − 77 = 13. Le point (13 ; 13).",
        found: "Le Flamant Angle, sur une seule patte ! « Je voulais mesurer l'angle de mon genou. Il plie à l'envers, figure-toi. Tiens, ton rapporteur. »",
        proof: [['pt', [13, 13], '(13 ; 13)']] }
    ]
  }
};
