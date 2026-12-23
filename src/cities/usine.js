/* L'Usine à Maths — la grande cour d'une usine, sans rues ni camions qui roulent : la Salle des Machines et ses cheminées, le long tapis roulant,
   l'Entrepôt, le Laboratoire, les Cuves, les silos, les grues qui tournent, le bras du robot. Repère : origine dans le coin de la cour, 1 carreau = 10 m,
   coordonnées de 0 à 18 (les mêmes que du temps où c'était une ville : l'enquête et le chapitre chronométré n'ont pas changé d'adresse).
   Thèmes : cadence, conditionnement par lots, pourcentage de défauts, engrenages (rapport de dents), amplitude horaire.
   Huit manipulations : le tapis roulant, le chariot élévateur, l'échelle du silo (trois où l'on est emmené), les engrenages, le robot soudeur, la presse,
   la vanne des cuves, la pointeuse ; et les boulons à ramasser. Et aussi : la course d'orientation, la poursuite de Rivet le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxSpray, gearParts } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';
import { animConveyor, animCrane, animRobot } from '../world/rides.js';

const BETON = '#d6dadf', VOIE = '#c5cad1', JAUNE = '#facc15', ACIER = '#64748b', ACIER2 = '#94a3b8';
const TAPIS = [8.2, 14.0, 1.5];   /* le grand tapis roulant : de l'abscisse 8,2 à l'abscisse 14, à l'ordonnée 1,5 */
const RONDE = [[7.4, 8.4], [10.7, 8.4], [10.7, 11.7], [7.4, 11.7], [7.4, 8.4]];   /* la tournée du chariot élévateur, autour de l'Entrepôt */

export default {
  id: 'usine',
  label: "L'Usine à Maths", icon: '🏭', meta: '1 carreau = 10 m • origine dans le coin de la cour', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('usine', { half: 9, origin: 'coin', ground: BETON, seed: 353, dust: true, walkers: 10, crowd: ['ouvrier', 'ingenieure', 'ouvrier', 'mecano', 'ouvrier', 'ingenieure', 'ouvrier', 'mecano', 'plain', 'ouvrier'] });
    const X = L.X, Y = L.Y;
    const palette = (x, y, col = '#b45309') => {   /* une palette de bois à claire-voie, et sa charge : quatre fûts cerclés sous un film */
      L.box(x, y, 0.5, 0.4, 0.02, '#ca8a04', { z: 0.04, top: '#eab308', ghost: true }); for (const d of [-0.2, 0, 0.2]) L.box(x + d, y, 0.06, 0.4, 0.04, '#a16207', { ghost: true }); L.solidRect(x, y, 0.5, 0.4);
      for (const [dx, dy] of [[-0.12, -0.09], [0.12, -0.09], [-0.12, 0.09], [0.12, 0.09]]) { L.cyl(x + dx, y + dy, 0.085, 0.24, col, { z: 0.06, top: '#e7d2ad', n: 9, ghost: true }); L.cyl(x + dx, y + dy, 0.09, 0.02, '#44403c', { z: 0.14, n: 9, ghost: true }); L.cyl(x + dx, y + dy, 0.09, 0.02, '#44403c', { z: 0.24, n: 9, ghost: true }); }
    };
    /* ---------- les voies peintes de la cour, le portail ---------- */
    for (const v of [3, 9, 15]) { L.path([[v, 0.5], [v, 17.5]], 0.8, VOIE); L.path([[0.5, v], [17.5, v]], 0.8, VOIE); }
    L.path([[0.5, 6], [17.5, 6]], 0.8, VOIE); L.path([[0.5, 12], [17.5, 12]], 0.8, VOIE); L.path([[6, 0.5], [6, 17.5]], 0.8, VOIE); L.path([[12, 0.5], [12, 17.5]], 0.8, VOIE);
    for (const d of [-0.9, 0.9]) L.box(3 + d, 1.9, 0.3, 0.3, 1.3, '#b91c1c', { top: '#7f1d1d' }); L.box(3, 1.9, 2.1, 0.2, 0.3, ACIER, { z: 1.3, top: ACIER2, ghost: true });
    L.poi("Le Portail de l'Usine", 3, 1.9, 1.8, "Le Portail de l'Usine : on y pointe en arrivant, à 6 h, et en repartant.", [3, 3]);
    /* ---------- la pointeuse ---------- */
    L.box(1.5, 3.4, 0.4, 0.3, 0.9, '#1f2937', { top: '#374151' }); L.box(1.5, 3.24, 0.24, 0.012, 0.2, '#22d3ee', { z: 0.55, ghost: true });
    L.gadget({ id: 'pointeuse', x: 1.5, y: 4.25, at: [1.5, 3.4, 1.3], r: 0.5, name: 'La pointeuse', verb: 'Pointer à', icon: '🕕', dur: 1.5,
      text: "La pointeuse. Une ouvrière y glisse sa carte à 6 h 45 en arrivant, et à 14 h 15 en repartant. Sa pause déjeuner, non payée, dure 30 minutes.",
      ask: { q: 'Combien d\'heures de travail lui sont comptées ?', answer: 7, hint: 'De 6 h 45 à 14 h 15 : 7 h 30. On retire la demi-heure de pause.' }, sfx: [[900, 0.08, 'square', 0.05, 0.3]], again: 'Clac ! Sept heures tout rond.' });
    /* ---------- le grand tapis roulant : on monte dessus ---------- */
    L.box((TAPIS[0] + TAPIS[1]) / 2, TAPIS[2], TAPIS[1] - TAPIS[0], 0.56, 0.3, ACIER, { top: '#1f2937' }); for (let x = TAPIS[0] + 0.4; x < TAPIS[1]; x += 0.8) L.cyl(x, TAPIS[2] - 0.34, 0.04, 0.3, JAUNE, { ghost: true });
    for (let i = 0; i < 6; i++) L.anim([makeBoxPart(-0.13, -0.13, 0, 0.26, 0.26, 0.2, i % 2 ? '#b98a57' : '#d6b98c', '#e7d2ad', { includeBottom: true })], t => M4.T(X(TAPIS[0] + 0.2 + ((t * 0.08 + i / 6) % 1) * (TAPIS[1] - TAPIS[0] - 0.4)), Y(TAPIS[2]), 0.3));
    L.poi('Le grand tapis', 11.1, TAPIS[2], 0.8, 'Le grand tapis roulant : 58 m de long, il ne s\'arrête jamais.');
    L.gadget({ id: 'tapis', x: 7.5, y: TAPIS[2], at: [TAPIS[0] + 0.4, TAPIS[2], 0.9], r: 0.55, name: 'Le grand tapis roulant', verb: 'Monter sur', icon: '📦', dur: 9,
      text: "Le grand tapis roulant emporte les caisses vers l'expédition. Il mesure 58 m et avance d'un demi-mètre par seconde ; tu le suis d'un bout à l'autre.",
      ask: { q: 'Combien de secondes dure le voyage ?', answer: 116, hint: '58 ÷ 0,5 : il faut 2 secondes par mètre.' },
      ride: { dur: 9, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.1), off = Math.min(1, (1 - u) / 0.1), k = Math.min(1, Math.max(0, (u - 0.1) / 0.8)); return [X(7.5 + 0.9 * on + (TAPIS[1] - TAPIS[0] - 0.4) * k + 0.9 * (1 - off)), Y(TAPIS[2]), 0.32 * Math.min(on, off), 0]; } },
      landed: 'D\'un bout à l\'autre du tapis, debout entre deux caisses. Interdit… mais rigolo.' });
    /* ---------- le Convoyeur, l'Atelier des Robots ---------- */
    L.lm('convoyeur', 15.7, 4.5, 0, 'Le Convoyeur', { at: [15, 3], text: 'Le Convoyeur : les caisses y défilent, par boîtes de 12 pièces.' }); animConveyor(C, { x: X(15.7), y: Y(4.5) });
    L.lm('robot', 9.0, 7.1, 0, "L'Atelier des Robots", { at: [9, 6], text: "L'Atelier des Robots : un bras orange qui ne se trompe jamais." }); animRobot(C, { x: X(9.0), y: Y(7.1) });
    const robot = L.gadget({ id: 'robot', x: 8.0, y: 6.3, at: [9.0, 7.1, 1.2], r: 0.6, name: 'Le robot soudeur', verb: 'Lancer', icon: '🤖', toggle: true, dur: 1,
      text: "Le robot soudeur : il soude une pièce toutes les 12 secondes, sans jamais s'arrêter.",
      ask: { q: 'Combien de pièces soude-t-il en une heure ?', answer: 300, hint: '5 pièces par minute (60 ÷ 12), pendant 60 minutes.' }, again: 'Le robot crépite ou se met en pause.' });
    fxSpray(L, robot, 9.5, 7.1, 0.5, 8, ['#fef08a', '#fb923c', '#f8fafc'], 0.4, 0.25, { rate: 2.2, size: 0.03 });
    L.glow(9.5, 7.1, 0.5, 0.7, '251,191,36', () => gadgetU(robot));
    /* ---------- les engrenages ---------- */
    const GX = 6.6, GY = 4.2;
    L.box(GX - 0.3, GY, 1.7, 0.9, 0.1, ACIER, { top: ACIER2 });
    const rouages = L.gadget({ id: 'engrenages', x: GX - 0.3, y: GY - 0.95, at: [GX - 0.3, GY, 0.9], r: 0.55, name: 'Les engrenages', verb: 'Tourner la manivelle de', icon: '⚙️', dur: 5,
      text: "Deux roues dentées qui s'engrènent, posées sur un établi : la grande a 45 dents, la petite 15. Une manivelle fait tourner la grande.",
      ask: [{ q: 'Quand la grande roue fait 1 tour, combien de tours fait la petite ?', answer: 3, hint: 'Un tour de la grande fait défiler 45 dents : 45 ÷ 15.' }, { q: 'Et quand la grande fait 4 tours ?', answer: 12, hint: '4 tours de la grande : 4 × 3.' }], again: 'Clic, clic, clic : la petite roue tourne trois fois plus vite, et dans l\'autre sens.' });
    fxMove(L, rouages, gearParts(0.54, 45, '#a8a29e', '#d6d3d1'), GX, GY, 0.1, u => M4.RZ(-u * TAU + TAU / 90));
    fxMove(L, rouages, gearParts(0.18, 15, '#b45309', '#f59e0b'), GX - 0.74, GY, 0.1, u => M4.RZ(u * 3 * TAU));
    /* ---------- la presse ---------- */
    for (const d of [-0.4, 0.4]) L.box(3.4 + d, 9.6, 0.16, 0.5, 1.3, ACIER, { top: ACIER2 }); L.box(3.4, 9.6, 0.96, 0.5, 0.2, ACIER, { z: 1.3, top: ACIER2, ghost: true }); L.box(3.4, 9.6, 0.6, 0.44, 0.3, '#334155', { top: '#1f2937' });
    const presse = L.gadget({ id: 'presse', x: 4.4, y: 9.6, at: [3.4, 9.6, 1.0], r: 0.55, name: 'La presse', verb: 'Faire frapper', icon: '🔨', dur: 3,
      text: "La presse emboutit 40 pièces par minute. Au contrôle, 2 % des pièces sont à refaire.",
      ask: [{ q: 'Combien de pièces emboutit-elle en une heure ?', answer: 2400, hint: '40 × 60.' }, { q: 'Combien de ces pièces seront à refaire ?', answer: 48, hint: '1 % de 2 400, c\'est 24. 2 %, c\'est le double.' }], sfx: [0.3, 1.0, 1.7, 2.4].map(t => [90, 0.12, 'square', 0.08, t]), again: 'Boum ! Boum ! Boum ! Quarante coups par minute.' });
    fxMove(L, presse, [makeBoxPart(-0.26, -0.2, 0, 0.52, 0.4, 0.4, '#475569', JAUNE, { includeBottom: true })], 3.4, 9.6, 0.86, u => M4.T(0, 0, u > 0 && u < 1 ? -0.52 * Math.abs(Math.sin(u * Math.PI * 4)) : 0));
    /* ---------- l'Entrepôt et le chariot élévateur ---------- */
    L.lm('entrepot', 9.0, 10.3, 0, "L'Entrepôt", { at: [9, 9], text: "L'Entrepôt : les boîtes de 12 y attendent les camions." });
    const roule = () => (GAD.ride === chariot ? Math.min(1, Math.max(0, (chariot.t / chariot.ride.dur - 0.08) / 0.84)) : 0);
    const chariot = L.gadget({ id: 'chariot', x: 6.7, y: 8.0, at: [RONDE[0][0], RONDE[0][1], 1.0], r: 0.55, name: 'Le chariot élévateur', verb: 'Conduire', icon: '🚜', dur: 11,
      text: "Le chariot élévateur de l'Entrepôt peut porter 2 tonnes. Une palette de pièces pèse 800 kg.",
      ask: { q: 'Combien de palettes entières peut-il porter d\'un coup ?', answer: 2, hint: '2 t = 2 000 kg. Deux palettes : 1 600 kg. Trois palettes : 2 400 kg, c\'est trop.' },
      ride: { dur: 11, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(RONDE, roule()); return [X(q[0] - 0.7 * (1 - on)), Y(q[1] - 0.4 * (1 - on)), 0.26 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[660, 0.15, 'square', 0.03, 1], [660, 0.15, 'square', 0.03, 1.4], [85, 8, 'sawtooth', 0.03, 1.6]], landed: 'Le tour de l\'Entrepôt, fourches levées : bip, bip, bip !' });
    L.anim([makeBoxPart(-0.24, -0.17, 0.08, 0.44, 0.34, 0.2, JAUNE, '#eab308', { includeBottom: true }), makeBoxPart(-0.2, -0.15, 0.28, 0.24, 0.3, 0.26, '#1f2937', JAUNE, { includeBottom: true }), makeRodPart([0.22, -0.1, 0.04], [0.22, -0.1, 0.7], 0.014, '#1f2937'), makeRodPart([0.22, 0.1, 0.04], [0.22, 0.1, 0.7], 0.014, '#1f2937'),
      makeBoxPart(0.22, -0.13, 0.1, 0.28, 0.05, 0.02, ACIER, ACIER, { includeBottom: true }), makeBoxPart(0.22, 0.08, 0.1, 0.28, 0.05, 0.02, ACIER, ACIER, { includeBottom: true }), makeBoxPart(0.26, -0.15, 0.12, 0.26, 0.3, 0.2, '#b98a57', '#e7d2ad', { includeBottom: true }),
      ...[-0.16, 0.14].flatMap(x => [-0.17, 0.17].map(y => makeCylPart(x, y, 0, 0.07, 0.04, 8, '#1f2937', '#1f2937')))], () => { const q = polyAt(RONDE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(RONDE[0][0], RONDE[0][1], 0.3);
    /* ---------- le Laboratoire, la Salle des Machines et ses cheminées, la Cantine ---------- */
    L.lm('observatoire', 6.0, 13.5, 0, 'Le Laboratoire', { at: [6, 12], text: 'Le Laboratoire : on y contrôle les pièces, une sur cent.' });
    L.lm('usinebat', 3.0, 16.3, 0, 'La Salle des Machines', { s: 1.3, at: [3, 15], text: 'La Salle des Machines : le cœur de l\'usine, et son grand engrenage.' });
    for (const [x, y] of [[1.2, 16.6], [4.8, 16.6]]) { L.cyl(x, y, 0.2, 2.4, '#b45309', { top: '#44403c', n: 10 }); for (let i = 0; i < 4; i++) L.anim([makeBoxPart(-0.1, -0.1, 0, 0.2, 0.2, 0.2, i % 2 ? '#e5e7eb' : '#cbd5e1', '#f8fafc', { includeBottom: true })], t => { const k = (t * 0.15 + i / 4 + x) % 1; return M4.mul(M4.T(X(x) + 0.5 * k, Y(y) + 0.1 * Math.sin(t + i), 2.4 + 1.6 * k), M4.S(0.6 + 1.4 * k)); }); }
    L.box(13.2, 6.9, 1.4, 1.0, 0.9, '#fde68a', { top: '#b45309' }); L.box(13.2, 6.39, 0.5, 0.012, 0.6, '#7c2d12', { ghost: true }); L.box(13.2, 6.39, 1.4, 0.012, 0.16, '#dc2626', { z: 0.7, ghost: true });
    L.poi('La Cantine', 13.2, 6.9, 1.2, 'La Cantine : plat du jour à midi pile.', [12, 6]);
    /* ---------- les Cuves et leur vanne ---------- */
    L.lm('cuve', 13.2, 16.0, 0, 'Les Cuves', { at: [12, 15], text: 'Les Cuves : 1 200 litres chacune.' }); L.lm('cuve', 10.8, 16.2, 0);
    const vanne = L.gadget({ id: 'vanne', x: 13.6, y: 15.0, at: [13.2, 16.0, 1.4], r: 0.55, name: 'La vanne des Cuves', verb: 'Ouvrir', icon: '🚰', toggle: true, dur: 1,
      text: "La vanne de la grande cuve. Elle contient 1 200 litres, et la vanne en laisse couler 80 par minute.",
      ask: { q: 'En combien de minutes la cuve est-elle vide ?', answer: 15, hint: '1 200 ÷ 80 : c\'est 120 ÷ 8.' }, again: 'Le liquide coule ou s\'arrête dans le caniveau.' });
    fxSpray(L, vanne, 13.5, 15.45, 0.3, 6, ['#7dd3fc', '#bae6fd'], 0.25, 0.05, { dir: -1.57, fan: 0.3, rate: 1.8 });
    /* ---------- les grues, les silos et leur échelle ---------- */
    L.lm('grue', 16.4, 10.0, 0, 'La Grue', { at: [15, 9] }); animCrane(C, { x: X(16.4), y: Y(10.0) }); L.lm('grue', 16.2, 16.4, 0); animCrane(C, { x: X(16.2), y: Y(16.4) });
    L.lm('silo', 16.6, 13.7, 0, 'Les Silos', { at: [15, 12], text: 'Les Silos : 45 tonnes de granulés, de quoi tenir 18 jours.' });
    for (const d of [-0.1, 0.1]) L.rod([16.6 + d, 13.4, 0], [16.6 + d, 13.42, 1.2], 0.014, ACIER2); for (let k = 1; k < 6; k++) L.rod([16.5, 13.41, k * 0.2], [16.7, 13.41, k * 0.2], 0.01, ACIER2);
    L.gadget({ id: 'silo', x: 16.6, y: 12.7, at: [16.6, 13.7, 1.5], r: 0.55, name: "L'échelle du silo", verb: 'Grimper à', icon: '🪜', dur: 7,
      text: "L'échelle du grand silo. Il contient 45 tonnes de granulés de plastique, et l'usine en consomme 2,5 tonnes par jour.",
      ask: { q: 'Pendant combien de jours le silo suffit-il ?', answer: 18, hint: '45 ÷ 2,5 : c\'est 450 ÷ 25.' },
      ride: { dur: 7, pose: 'hang', at: u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return [X(16.6), Y(12.7 + 0.55 * Math.min(1, k * 4)), 1.0 * k, 1.57]; } }, landed: 'Tout en haut du silo : on voit les deux grues tourner, et les cheminées fumer.' });
    /* ---------- palettes, fûts, réverbères ---------- */
    palette(11.4, 8.9); palette(11.5, 9.6, '#0ea5e9'); palette(6.6, 10.6); palette(1.2, 7.4, '#16a34a'); palette(16.8, 7.2); palette(4.6, 13.0, '#0ea5e9');
    L.prop('barrels', 1.1, 12.9); L.prop('barrels', 14.6, 16.9, 1.57); L.prop('barrels', 7.3, 16.9);
    for (const [x, y] of [[4.4, 4.4], [10.6, 4.5], [13.6, 10.6], [7.6, 13.6], [1.0, 10.6], [16.9, 1.0]]) L.prop('lamp', x, y);
    L.box(16.6, 2.2, 0.5, 1.6, 0.5, '#f8fafc', { top: '#cbd5e1' }); L.box(16.6, 1.2, 0.46, 0.4, 0.44, '#2563eb', { top: '#bfdbfe' });   /* un camion à quai */
    /* ---------- cinq boulons ---------- */
    [[0.9, 0.9], [17.2, 5.0], [0.9, 14.2], [10.4, 13.6], [7.2, 2.8]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'boulon' + i, group: 'boulons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les boulons perdus' : 'Un boulon perdu', verb: 'Ramasser', icon: '🔩',
        done: 'Cinq boulons de 40 g : 200 g d\'acier rendus à l\'atelier.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.05, 0.03, 6, ACIER2, '#e5e7eb', { closeBottom: true }), makeCylPart(0, 0, 0.06, 0.025, 0.07, 6, ACIER2, '#e5e7eb', { closeBottom: true })]);
    });
    /* ---------- les gens de l'usine ---------- */
    L.cast(5.2, 7.6, 'Une contrôleuse', 'ingenieure', "« Sur 500 pièces contrôlées ce matin, 15 avaient un défaut : cela fait 3 %. »");
    L.cast(11.2, 3.6, 'Un cariste', 'ouvrier', "« Une boîte : 12 pièces. Un carton : 10 boîtes. Une palette : 20 cartons. Cela fait 2 400 pièces par palette. »");
    L.cast(13.6, 13.2, 'Une apprentie', 'mecano', "« L'usine tourne de 6 h à 21 h : 15 heures, soit trois équipes de 5 heures. »");
    L.spot(9, 3, 0.9, '🏭', "La cour de l'usine", "La cour est un carré de 180 m de côté. Les voies peintes se croisent aux abscisses et aux ordonnées 3, 6, 9, 12 et 15.");
    L.course(5.4, 1.6, 'Le chef de la sécurité', 'gardien');
    L.chase(9, 4, 'Rivet le chapardeur', { col: '#f97316', col2: '#1f2937', boast: 'J\'ai appuyé sur le gros bouton rouge. Il ne fallait pas.' });
    L.spawn(3, 1.0);
    L.dress({ mix: [['futs', 3, '#2563eb', '#f59e0b'], ['futs', 1, '#16a34a', '#dc2626'], ['tubes', 2], ['touret', 2], ['pneus', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['gravats', 1, ['#9ca3af', '#6b7280']], ['touffe', 1, ['#8fae6b']], [null, 7, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "Sabotage à l'Usine à Maths", piece: 'le boulon',
    intro: "À l'Usine à Maths, une machine vient de s'arrêter : le Chat Rouage a dévissé le boulon du Compas d'Or, qui tenait tout l'engrenage ! Cadences, boîtes, engrenages : chaque calcul te donne les coordonnées de l'atelier suivant.",
    steps: [
      { lvl: '6e', title: "La cheffe d'atelier", at: [3, 3], who: { id: 'cheffeatelier', name: "La cheffe d'atelier", look: 'ingenieure', off: [0.63, 0.63] },
        clue: "Commence par le Portail de l'Usine : la cheffe d'atelier t'attend au point (3 ; 3).",
        hint: "L'abscisse (1er nombre) se lit sur l'axe rouge, l'ordonnée (2e nombre) sur l'axe bleu.",
        found: "« Un chat sur ma chaîne ! Elle produit 3 pièces par minute, et il est resté dessus 5 minutes. Le nombre de pièces fabriquées pendant ce temps est l'abscisse du tapis où il est descendu ; son ordonnée est 3. »" },
      { lvl: '6e', title: 'Trois pièces par minute', at: [15, 3], who: { id: 'ouvrier', name: "L'ouvrier du convoyeur", look: 'ouvrier', off: [-0.63, 0.63] },
        clue: "La chaîne produit 3 pièces par minute. Le nombre de pièces fabriquées en 5 minutes est l'abscisse du lieu ; son ordonnée est 3.",
        hint: '3 pièces chaque minute, pendant 5 minutes.',
        found: "« Il a sauté dans une caisse ! » 3 × 5 = 15 pièces : le Convoyeur est en (15 ; 3). « Ici, on range les pièces par boîtes de 12. Avec 108 pièces, le nombre de boîtes pleines est l'abscisse de l'endroit où la caisse est partie, et aussi son ordonnée. »",
        proof: [['pt', [15, 3], '3 × 5 = 15']] },
      { lvl: '6e', title: 'Par boîtes de 12', at: [9, 9],
        clue: "On range 108 pièces par boîtes de 12. Le nombre de boîtes pleines est l'abscisse du lieu suivant, et aussi son ordonnée.",
        hint: '12 × 10 = 120, c\'est trop. Essaie 12 × 9.',
        trace: 'poils:#f5f5f4+etiquette', found: "Une caisse ouverte dans l'Entrepôt, pleine de poils ! 108 ÷ 12 = 9 boîtes : (9 ; 9). Un bon de contrôle traîne : « Sur 200 pièces, 3 % ont un défaut. » Au dos : « Le nombre de pièces à défaut est mon abscisse. Le double est mon ordonnée. »",
        proof: [['pt', [9, 9], '108 ÷ 12 = 9']] },
      { lvl: '5e', title: 'Trois pour cent', at: [6, 12], who: { id: 'ingenieure', name: "L'ingénieure du laboratoire", look: 'veterinaire', off: [0.63, -0.63] },
        clue: "Sur 200 pièces, 3 % ont un défaut. Le nombre de pièces à défaut est l'abscisse du lieu suivant ; le double est son ordonnée.",
        hint: '3 % de 100, c\'est 3. 200, c\'est deux fois 100.',
        found: "« Il a renversé mes éprouvettes ! » 3 % de 200 = 6 pièces, et 2 × 6 = 12 : le Laboratoire est en (6 ; 12). « Regardez cet engrenage : la grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse de la salle où il est allé. Quand la grande en fait 5, c'est son ordonnée. »",
        quiz: { q: 'Sur 200 pièces, combien n\'ont aucun défaut ?', opts: ['194', '197', '170', '203'], ok: 0, why: '6 pièces ont un défaut : 200 − 6 = 194. Cela fait 97 % des pièces.' },
        proof: [['pt', [6, 12], '3 % de 200 = 6']] },
      { lvl: '5e', title: "L'engrenage", at: [3, 15], who: { id: 'mecanicienusine', name: 'Le mécanicien', look: 'mecano', off: [0.63, -0.63] },
        clue: "La grande roue a 60 dents, la petite 20. Quand la grande fait 1 tour, le nombre de tours de la petite est l'abscisse du lieu ; quand la grande fait 5 tours, le nombre de tours de la petite est son ordonnée.",
        hint: 'À chaque tour, la grande roue fait défiler 60 dents : combien de fois les 20 dents de la petite ?',
        found: "« Il a dévissé le boulon de cette machine ! » 60 ÷ 20 = 3 tours, et 5 × 3 = 15 : la Salle des Machines est en (3 ; 15). « Une cuve de 1 200 litres se vide dans des bidons de 100 litres ; l'usine tourne de 6 h à 21 h. » Mais le cuisinier de la Cantine t'appelle : il a besoin de toi !",
        proof: [['pt', [3, 15], '60 ÷ 20 = 3']] },
      { lvl: '6e', title: 'Le chien de la cantine', at: [12, 6], who: { id: 'cuisinierusine', name: 'Le cuisinier de la Cantine', look: 'cuisinier', off: [-0.63, 0.63] },
        deliver: { item: { name: 'le chien du cuisinier', kind: 'dog', col: '#92400e', col2: '#f8fafc' }, spots: [[15, 9], [9, 15], [15, 12]],
          wrong: p => `« Ce n'est pas le mien ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au point dont l'abscisse est 150 ÷ 10 et dont l'ordonnée est la moitié de 18. »` },
        clue: "Avant de vider cette cuve, aide le cuisinier : son chien a suivi un camion. Trois chiens bruns traînent dans l'usine ; le sien est au point dont l'abscisse est 150 ÷ 10 et dont l'ordonnée est la moitié de 18. Va le chercher (Espace) et ramène-le devant la Cantine, en (12 ; 6).",
        hint: "150 ÷ 10 pour l'abscisse, 18 ÷ 2 pour l'ordonnée.",
        found: "« Écrou ! À la niche ! » 150 ÷ 10 = 15 et 18 ÷ 2 = 9 : il était en (15 ; 9). « Merci ! Et ton saboteur ? Il a touché au pupitre de réglage : la fonction f(x) = 3x − 4 y est affichée. L'image de 4 est l'abscisse de sa prochaine trace ; l'antécédent de 32 est son ordonnée. »",
        proof: [['pt', [15, 9], '(15 ; 9)']] },
      { lvl: '3e', title: 'Le pupitre de réglage', at: [8, 12],
        clue: "Le pupitre de réglage affiche la fonction f(x) = 3x − 4. L'image de 4 par f est l'abscisse du point à inspecter ; l'antécédent de 32 par f est son ordonnée.",
        hint: "L'image de 4 : remplace x par 4. L'antécédent de 32 : cherche x tel que 3x − 4 = 32.",
        trace: 'etiquette+huile', found: "f(4) = 3 × 4 − 4 = 8. Et 3x − 4 = 32 donne 3x = 36, donc x = 12 : le point (8 ; 12). Une étiquette tachée d'huile : « Pense à la cuve et aux horaires de l'usine. »",
        quiz: { q: 'Pour f(x) = 2x + 5, quel est l\'antécédent de 17 ?', opts: ['6', '39', '11', '8,5'], ok: 0, why: '2x + 5 = 17 donne 2x = 12, donc x = 6. (39, c\'est l\'image de 17.)' },
        proof: [['pt', [8, 12], '(8 ; 12)']] },
      { lvl: '6e', title: 'La cuve et les horaires', at: [12, 15], who: { id: 'chatrouage', ...THIEF('Le Chat Rouage', '#475569', '#f97316'), off: [-0.63, -0.63] },
        clue: "Une cuve de 1 200 litres remplit des bidons de 100 litres : le nombre de bidons est l'abscisse de la cachette. L'usine tourne de 6 h à 21 h : le nombre d'heures de marche est son ordonnée.",
        hint: 'Combien de fois 100 dans 1 200 ? Puis 21 − 6.',
        found: "Le Chat Rouage, coincé entre deux Cuves ! 1 200 ÷ 100 = 12 bidons et 21 − 6 = 15 heures : (12 ; 15). « Miaou… quelle mécanique ! Tenez, votre boulon. Resserrez-le bien. »",
        proof: [['pt', [12, 15], '12 bidons ; 15 h']] }
    ]
  }
};
