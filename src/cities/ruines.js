/* Les ruines romaines — un site de fouilles, sans rues : la voie pavée, l'arc, le forum et ses colonnades, le temple, l'aqueduc, le petit amphithéâtre,
   la piste des chars. Repère : origine dans le coin du site, 1 carreau = 4 m, coordonnées de 0 à 14 (4e : théorème de Pythagore, carrés et racines
   carrées, puissances, chiffres romains).
   Neuf manipulations : le char (un tour de piste), la grue à roue, la vanne de l'aqueduc, la borne milliaire, le cadran solaire, la mosaïque,
   la corde à treize nœuds, l'arène, les tessons d'amphore à ramasser. Et aussi : la course d'orientation, la poursuite de Tesson le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const HERBE = '#cdc592', DALLE = '#e6dcc4', PIERRE = '#d9cfba', PIERRE2 = '#efe7d6', SABLE = '#e3c98f';
const PISTE = [[1.9, 1.8], [4.9, 1.8], [5.5, 2.6], [4.9, 3.4], [1.9, 3.4], [1.3, 2.6], [1.9, 1.8]];   /* le tour de piste des chars : 10 carreaux, soit 40 m */
const ARENE = [11.2, 2.7], GRUE = [12.4, 12.1], CADRAN = [5.4, 6.4], AQ = 1.2;

export default {
  id: 'ruines',
  label: 'Les ruines romaines', icon: '🏛️', meta: '1 carreau = 4 m • origine dans le coin du site', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('ruines', { half: 7, origin: 'coin', ground: HERBE, seed: 557, dust: true, walkers: 7, crowd: ['tourist', 'archeologue', 'tourist', 'kid', 'exploratrice', 'elder', 'guide'] });
    const X = L.X, Y = L.Y;
    const colonne = (x, y, hgt) => { L.cyl(x, y, 0.15, 0.08, PIERRE); L.cyl(x, y, 0.12, hgt, PIERRE2, { z: 0.08, ghost: true, top: PIERRE }); if (hgt > 1.2) L.box(x, y, 0.32, 0.32, 0.08, PIERRE, { z: 0.08 + hgt, ghost: true }); };
    /* ---------- la voie pavée, l'arc, le forum et ses deux colonnades ---------- */
    L.path([[7, 0.3], [7, 4.7]], 0.9, PIERRE); L.rect(4, 5, 10, 9.4, DALLE);
    for (const x of [6.2, 7.8]) L.box(x, 4.5, 0.44, 0.44, 1.5, PIERRE2, { top: PIERRE });
    L.box(7, 4.5, 2.1, 0.46, 0.34, PIERRE, { z: 1.5, top: PIERRE2 }); L.box(7, 4.5, 1.5, 0.36, 0.2, PIERRE2, { z: 1.84, top: PIERRE });
    L.poi("L'arc", 7, 4.5, 2.2, "L'arc de l'entrée du forum : la voie pavée passe dessous.");
    [1.3, 1.3, 0.5, 1.3, 0.8, 1.3].forEach((hgt, k) => colonne(3.6, 5.2 + k * 0.8, hgt)); [0.4, 1.3, 1.3, 0.6, 1.3, 0.3].forEach((hgt, k) => colonne(10.4, 5.2 + k * 0.8, hgt));
    L.box(3.6, 5.6, 0.3, 1.1, 0.16, PIERRE, { z: 1.46, top: PIERRE2 }); L.box(10.4, 6.4, 0.3, 1.1, 0.16, PIERRE, { z: 1.46, top: PIERRE2 });
    L.poi('Le forum', 7, 8.6, 0.3, 'Le forum : la grande place dallée, bordée de deux colonnades. Une colonne tous les 3,20 m.');
    for (const [x, y] of [[4.7, 9.0], [9.5, 5.5], [2.5, 5.2]]) L.cyl(x, y, 0.16, 0.18, PIERRE2, { top: PIERRE });
    /* ---------- le temple, sur son podium ---------- */
    L.box(7, 11.6, 3.4, 2.2, 0.3, PIERRE, { top: DALLE }); L.box(7, 10.36, 1.6, 0.28, 0.15, PIERRE, { top: DALLE });
    L.box(7, 11.9, 2.2, 1.2, 1.0, '#e9dfcb', { z: 0.3, top: PIERRE });
    for (const x of [5.6, 6.3, 7.0, 7.7, 8.4]) L.cyl(x, 10.8, 0.11, x > 8 ? 0.6 : 1.3, PIERRE2, { z: 0.3, top: PIERRE, ghost: true });
    L.box(6.65, 10.8, 2.5, 0.3, 0.18, PIERRE, { z: 1.6, top: PIERRE2 }); L.box(6.3, 10.8, 1.5, 0.24, 0.26, PIERRE2, { z: 1.78, top: PIERRE });
    L.poi('Le temple', 7, 11.6, 2.2, 'Le temple : il reste le podium, quatre colonnes debout et un morceau du fronton.');
    /* ---------- l'aqueduc et sa vanne ---------- */
    for (const y of [13.4, 12.5, 11.6, 10.7, 9.8]) L.box(AQ, y, 0.34, 0.34, 1.3, PIERRE2, { top: PIERRE });
    L.box(AQ, 11.6, 0.4, 4.0, 0.16, PIERRE, { z: 1.3, top: '#9bd3ee' }); L.pond(AQ, 8.9, 0.45, 0.45, '#6ec1ea'); L.ring(AQ, 8.9, 0.45, 0.58, PIERRE);
    L.poi("L'aqueduc", AQ, 11.6, 1.7, "L'aqueduc : il amenait l'eau des collines jusqu'à la ville, en pente très douce.");
    const vanne = L.gadget({ id: 'vanne', x: 2.1, y: 9.7, at: [AQ, 9.7, 1.6], r: 0.5, name: "La vanne de l'aqueduc", verb: 'Ouvrir', icon: '💧', toggle: true, dur: 1,
      text: "La vanne de l'aqueduc. Pour que l'eau coule sans déborder, il descend de 25 cm seulement à chaque kilomètre. Il est long de 48 km.",
      ask: { q: 'De combien de mètres descend-il en tout ?', answer: 12, hint: '48 × 25 cm = 1 200 cm. Convertis en mètres.' }, again: "L'eau coule ou s'arrête dans le bassin." });
    for (let i = 0; i < 7; i++) L.anim([makeBoxPart(-0.03, -0.03, 0, 0.06, 0.06, 0.06, i % 2 ? '#bae6fd' : '#7dd3fc', '#e0f2fe', { includeBottom: true })],
      t => { const k = (t * 1.3 + i / 7) % 1; return gadgetU(vanne) > 0 ? M4.T(X(AQ), Y(9.55 - 0.5 * k), 1.3 * (1 - k * k)) : M4.S(0); });
    /* ---------- la piste des chars ---------- */
    L.path(PISTE, 0.5, SABLE); L.box(3.4, 2.6, 2.2, 0.22, 0.28, PIERRE2, { top: PIERRE }); for (const x of [2.1, 4.7]) L.cone(x, 2.6, 0.12, 0.6, '#b45309', { n: 8 });
    L.poi('La piste des chars', 3.4, 2.6, 0.7, 'Une petite piste de chars : on tourne autour du mur central. Un tour mesure 40 m.');
    const galop = () => (GAD.ride === char ? Math.min(1, Math.max(0, (char.t / char.ride.dur - 0.08) / 0.84)) : 0);
    const char = L.gadget({ id: 'char', x: PISTE[0][0] - 0.2, y: PISTE[0][1] - 0.7, at: [PISTE[0][0], PISTE[0][1], 0.9], r: 0.5, name: 'Le char', verb: 'Monter sur', icon: '🐎', dur: 10,
      text: "Un char de course reconstitué. Une course romaine, c'était sept tours de piste. Ici, un tour mesure 40 m.",
      ask: { q: 'Quelle distance parcourt-on en sept tours, en mètres ?', answer: 280, hint: '7 × 40.' },
      ride: { dur: 10, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(PISTE, galop()); return [X(q[0] - 0.2 * (1 - on)), Y(q[1] - 0.7 * (1 - on)), 0.16 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[140, 0.08, 'triangle', 0.06, 0.8], [140, 0.08, 'triangle', 0.06, 1.0], [140, 0.08, 'triangle', 0.06, 1.2]], landed: 'Un tour de piste au galop ! Plus que six.' });
    L.anim([makeBoxPart(-0.2, -0.16, 0.08, 0.3, 0.32, 0.22, '#b91c1c', '#facc15', { includeBottom: true }), makeCylPart(-0.05, -0.2, 0.0, 0.1, 0.03, 10, '#78350f', '#78350f'), makeCylPart(-0.05, 0.2, 0.0, 0.1, 0.03, 10, '#78350f', '#78350f'),
      makeRodPart([0.1, 0, 0.14], [0.5, 0, 0.2], 0.014, '#78350f'), makeBoxPart(0.42, -0.07, 0.12, 0.3, 0.14, 0.16, '#a16207', '#ca8a04', { includeBottom: true }), makeBoxPart(0.68, -0.05, 0.22, 0.12, 0.1, 0.12, '#a16207', '#ca8a04', { includeBottom: true })],
      () => { const q = polyAt(PISTE, galop()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(PISTE[0][0] + 0.2, PISTE[0][1], 0.3);
    /* ---------- le petit amphithéâtre ---------- */
    L.disc(ARENE[0], ARENE[1], 1.12, SABLE);
    [[1.1, 1.45, 0.22], [1.45, 1.8, 0.44], [1.8, 2.15, 0.66]].forEach(([r0, r1, hgt]) => L.arcBlock(ARENE[0], ARENE[1], r0, r1, Math.PI + 0.5, 3 * Math.PI - 0.5, 16, hgt, PIERRE2, { top: PIERRE, wall: true }));
    L.poi("L'amphithéâtre", ARENE[0], ARENE[1] + 1.6, 1.0, "Le petit amphithéâtre : trois rangs de gradins autour d'une arène de sable.");
    L.gadget({ id: 'arene', x: ARENE[0], y: ARENE[1], at: [ARENE[0], ARENE[1], 1.2], r: 0.6, name: "L'arène", verb: 'Saluer le public de', icon: '🏟️', dur: 2.4, ride: { dur: 2.4, pose: 'cheer', at: u => [X(ARENE[0]), Y(ARENE[1]), 0, u * TAU] },
      text: "Au centre de l'arène, on entend l'écho des gradins. Il y a trois rangs : le premier a 48 places, et chaque rang en a 12 de plus que le précédent.",
      ask: { q: 'Combien de spectateurs peuvent s\'asseoir en tout ?', answer: 180, hint: '48, puis 60, puis 72 places.' }, sfx: [[392, 0.2, 'square', 0.04, 0], [523, 0.2, 'square', 0.04, 0.25], [659, 0.5, 'square', 0.04, 0.5]], again: 'Ave ! Cent quatre-vingts spectateurs imaginaires t\'acclament.' });
    /* ---------- la borne milliaire, le cadran solaire, la mosaïque ---------- */
    L.cyl(8.0, 2.6, 0.14, 0.55, PIERRE2, { top: PIERRE });
    L.gadget({ id: 'borne', x: 8.0, y: 1.9, at: [8.0, 2.6, 1.0], r: 0.45, name: 'La borne milliaire', verb: 'Déchiffrer', icon: '🗿', dur: 1.5,
      text: "Une borne au bord de la voie : elle indique la distance jusqu'à Rome, en milles, gravée en chiffres romains. I = 1, V = 5, X = 10, L = 50, C = 100. Un petit chiffre placé avant un plus grand se soustrait.",
      ask: [{ q: 'La borne indique « XLII ». Écris ce nombre en chiffres.', answer: 42, hint: 'XL, c\'est 50 − 10 = 40. Puis II : 2.' }, { q: 'Sur la borne suivante : « CXLIV ».', answer: 144, hint: 'C = 100, XL = 40, IV = 5 − 1 = 4.' }], again: 'XLII milles jusqu\'à Rome : 42. Et 144, c\'est 12².' });
    L.ring(CADRAN[0], CADRAN[1], 0.5, 0.6, '#a8a29e', 28); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI; L.line(CADRAN[0] + Math.cos(a) * 0.34, CADRAN[1] + Math.sin(a) * 0.34, CADRAN[0] + Math.cos(a) * 0.5, CADRAN[1] + Math.sin(a) * 0.5, '#78716c', 0.03); }
    L.cone(CADRAN[0], CADRAN[1], 0.07, 0.4, '#a16207', { n: 6 });
    const cadran = L.gadget({ id: 'cadran', x: CADRAN[0], y: CADRAN[1] - 0.85, at: [CADRAN[0], CADRAN[1], 0.8], r: 0.5, name: 'Le cadran solaire', verb: 'Lire', icon: '☀️', dur: 4,
      text: "Un cadran solaire : l'ombre de la tige indique l'heure. Dans le ciel, le Soleil semble faire un tour complet (360°) en 24 heures.",
      ask: [{ q: 'De combien de degrés le Soleil semble-t-il avancer en une heure ?', answer: 15, hint: '360° à partager en 24 heures.' }, { q: 'Et en 4 heures ?', answer: 60, hint: '4 × 15°.' }], again: 'L\'ombre tourne : 15° par heure pour le Soleil.' });
    fxMove(L, cadran, [makeRodPart([0, 0, 0.012], [0.46, 0, 0.012], 0.016, '#44403c')], CADRAN[0], CADRAN[1], 0, u => M4.RZ(2.6 - u * 1.05));
    L.rect(8.0, 7.0, 9.2, 8.2, '#f8fafc'); for (const [dx, dy, col] of [[0.1, 0.1, '#b91c1c'], [0.75, 0.1, '#1d4ed8'], [0.1, 0.75, '#1d4ed8'], [0.75, 0.75, '#b91c1c']]) L.rect(8.0 + dx, 7.0 + dy, 8.0 + dx + 0.35, 7.0 + dy + 0.35, col);
    L.disc(8.6, 7.6, 0.13, '#ca8a04', 12);
    L.gadget({ id: 'mosaique', x: 8.6, y: 6.5, at: [8.6, 7.6, 0.5], r: 0.5, name: 'La mosaïque', verb: 'Compter les tesselles de', icon: '🔶', dur: 2,
      text: "Une mosaïque retrouvée intacte sous le sable. Elle est faite de petits cubes de pierre, les tesselles : 36 rangées de 48 tesselles.",
      ask: { q: 'Combien de tesselles y a-t-il en tout ?', answer: 1728, hint: '36 × 50 = 1 800 ; retire 36 × 2 = 72.' }, again: '1 728 tesselles : c\'est aussi 12 × 12 × 12, le cube de 12.' });
    /* ---------- la corde à treize nœuds ---------- */
    const TRI = [[11.6, 8.3], [13.2, 8.3], [11.6, 9.5]];
    TRI.forEach((p, i) => { const q = TRI[(i + 1) % 3]; L.line(p[0], p[1], q[0], q[1], '#92400e', 0.04); L.cyl(p[0], p[1], 0.03, 0.16, '#78350f', { ghost: true }); });
    L.line(11.6, 8.5, 11.8, 8.5, '#dc2626', 0.025); L.line(11.8, 8.3, 11.8, 8.5, '#dc2626', 0.025);
    L.gadget({ id: 'corde', x: 12.4, y: 7.7, at: [12.2, 8.7, 0.6], r: 0.5, name: 'La corde à treize nœuds', verb: 'Tendre', icon: '📐', dur: 2,
      text: "L'outil des bâtisseurs pour tracer un angle droit : une corde à 13 nœuds, donc 12 intervalles égaux. On la tend en triangle de côtés 3, 4 et 5 intervalles (3 + 4 + 5 = 12).",
      ask: [{ q: 'Vérifie avec Pythagore : combien vaut 3² + 4² ?', answer: 25, hint: '9 + 16. Et 5² = 25 : le triangle est bien rectangle.' }, { q: 'Avec une grande corde, les côtés de l\'angle droit mesurent 9 m et 12 m. Combien mesure le troisième côté, en mètres ?', answer: 15, hint: '9² + 12² = 81 + 144 = 225, et 225 = 15².' }],
      again: '3, 4, 5 : comme 3² + 4² = 5², l\'angle est droit. Pythagore !' });
    /* ---------- la grue à roue ---------- */
    const [gx, gy] = GRUE;
    L.rod([gx - 0.4, gy + 0.3, 0], [gx, gy - 0.5, 1.9], 0.035, '#78350f'); L.rod([gx + 0.4, gy + 0.3, 0], [gx, gy - 0.5, 1.9], 0.035, '#78350f'); L.rod([gx, gy + 0.7, 0.5], [gx, gy - 0.5, 1.9], 0.012, '#d6d3d1');
    L.solidRect(gx, gy, 1.1, 1.5);
    const grue = L.gadget({ id: 'grue', x: gx, y: gy - 1.3, at: [gx, gy - 0.5, 1.5], r: 0.5, name: 'La grue à roue', verb: 'Faire tourner', icon: '🏗️', dur: 4.5,
      text: "La grue des bâtisseurs romains : on marche dans la grande roue pour enrouler la corde. Avec son palan à 5 poulies, la force à fournir est divisée par 5.",
      ask: { q: 'Le bloc de pierre pèse 600 kg. C\'est comme si on en soulevait combien, en kilogrammes ?', answer: 120, hint: '600 ÷ 5.' }, sfx: [[110, 0.2, 'sawtooth', 0.04, 0.3], [110, 0.2, 'sawtooth', 0.04, 1.3], [110, 0.2, 'sawtooth', 0.04, 2.3]], again: 'Le bloc monte, tout doucement : cinq fois moins lourd, mais cinq fois plus de corde à tirer.' });
    const leve = u => Math.sin(Math.min(1, u) * Math.PI);
    fxMove(L, grue, [makeBoxPart(-0.2, -0.2, 0, 0.4, 0.4, 0.3, PIERRE2, PIERRE, { includeBottom: true }), makeRodPart([0, 0, 0.3], [0, 0, 0.5], 0.01, '#d6d3d1')], gx, gy - 0.5, 0, u => M4.T(0, 0, 1.1 * leve(u)));
    L.anim([makeRodPart([0, 0, 0], [0, 0, 0.5], 0.01, '#d6d3d1')], () => M4.mul(M4.T(X(gx), Y(gy - 0.5), 0.5 + 1.1 * leve(gadgetU(grue))), M4.S(1, 1, (1.4 - 1.1 * leve(gadgetU(grue))) / 0.5)));
    fxMove(L, grue, [makeCylPart(0, 0, -0.07, 0.42, 0.14, 14, '#92400e', '#b45309', { closeBottom: true }), makeCylPart(0, 0, -0.09, 0.08, 0.18, 8, '#44403c', '#44403c', { closeBottom: true })], gx, gy + 0.7, 0.5, u => M4.mul(M4.RY(Math.PI / 2), M4.RZ(u * TAU * 1.5)));
    /* ---------- le carré de fouilles, quadrillé à la ficelle ---------- */
    L.rect(11.3, 5.8, 12.7, 6.8, '#b59a6a'); for (let k = 0; k <= 3; k++) { L.line(11.3 + k * 1.4 / 3, 5.8, 11.3 + k * 1.4 / 3, 6.8, '#f8fafc', 0.02); L.line(11.3, 5.8 + k / 3, 12.7, 5.8 + k / 3, '#f8fafc', 0.02); }
    for (const [x, y] of [[11.3, 5.8], [12.7, 5.8], [12.7, 6.8], [11.3, 6.8]]) L.cyl(x, y, 0.025, 0.14, '#dc2626', { ghost: true });
    L.box(11.76, 6.3, 0.2, 0.14, 0.05, '#c2410c', { ghost: true }); L.poi('Le carré de fouilles', 12, 6.3, 0.4, 'Le carré de fouilles : quadrillé à la ficelle, pour noter la place exacte de chaque trouvaille. Un repère, déjà !');
    /* ---------- cinq tessons d'amphore ---------- */
    [[0.8, 5.0], [12.6, 13.4], [4.4, 13.2], [5.9, 9.9], [13.4, 0.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'tesson' + i, group: 'tessons', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? "Les tessons d'amphore" : "Un tesson d'amphore", verb: 'Ramasser', icon: '🏺',
        done: 'Cinq tessons : recollés, ils forment une amphore de 26 litres, soit 26 000 cm³.' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.04, 0.02, 0.12, 0.08, 0.03, '#c2410c', '#ea580c', { includeBottom: true })]);
    });
    /* ---------- les cyprès, les gens du site ---------- */
    for (const [x, y] of [[0.6, 4.6], [0.6, 7.2], [2.6, 10.8], [2.9, 13.2], [4.5, 11.6], [13.5, 13.6], [13.5, 6.2], [9.0, 0.7], [0.7, 0.7]]) { L.cyl(x, y, 0.05, 0.2, '#78350f'); L.cone(x, y, 0.2, 1.2, '#2f5d3a', { z: 0.2, n: 8, ghost: true }); L.solidCirc(x, y, 0.16); }
    L.cast(6.0, 8.9, 'Une archéologue', 'archeologue', "« Le forum mesure 24 m de large. Six colonnes par côté, donc cinq intervalles de 3,20 m : une colonnade de 16 m. »");
    L.cast(9.4, 6.3, 'Un étudiant en fouilles', 'exploratrice', "« En chiffres romains, 2026 s'écrit MMXXVI : deux mille, deux dizaines, un cinq et un un. »");
    L.cast(5.6, 3.9, 'Un visiteur', 'vacancier', "« Un mille romain, c'est mille doubles pas : environ 1 480 m. Rome est à 42 milles d'ici : plus de 62 km ! »");
    L.spot(7, 8.6, 0.8, '🏛️', 'Le forum', 'Le forum mesure 24 m sur 17,60 m. Son aire : 422,4 m².');
    L.course(5.6, 0.9, 'Le chef de fouilles', 'archeologue');
    L.chase(2, 6, 'Tesson le chapardeur', { col: '#c2410c', col2: '#fed7aa', boast: 'J\'ai dormi dans une amphore. Très confortable.' });
    L.spawn(7, 0.8);
    L.dress({ mix: [['rocher', 4, '#d6cfb8', '#bdb59a'], ['buisson', 2, '#7a9a4e'], ['buisson', 1, '#7a9a4e', '#ef4444'], ['souche', 0.5]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#9aa65a', '#8a9a4e']], ['fleur', 1.5, ['#ef4444', '#f8fafc']], ['caillou', 3, ['#d6cfb8', '#bdb59a']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le fil à plomb des bâtisseurs', piece: 'le fil à plomb',
    intro: "Bienvenue sur le site des ruines romaines ! Pas de rues : une voie pavée, un arc, un forum, un temple. L'origine du repère est dans le coin du site, et 1 carreau = 4 m. Le fil à plomb du Compas d'Or, exposé près de l'arc, a disparu pendant la nuit. Interroge les fouilleurs, et essaie tout : le char, la grue, la corde à treize nœuds !",
    steps: [
      { lvl: '4e', title: "L'archéologue", at: [7, 2], who: { id: 'archeo', name: "L'archéologue", look: 'archeologue', off: [-0.55, 0.3] },
        clue: "L'archéologue t'attend sur la voie pavée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : sur la voie, avant l'arc.",
        found: "« Le fil à plomb a disparu de sa vitrine ! La guide a vu passer quelqu'un sur le forum. Son abscisse est la racine carrée de 16, son ordonnée est 2 au cube. »" },
      { lvl: '4e', title: 'La guide', at: [4, 8], who: { id: 'guideruines', name: 'La guide', look: 'guide', off: [0.5, 0.3] },
        clue: "La guide. Son abscisse : la racine carrée de 16. Son ordonnée : 2³.",
        hint: "4 × 4 = 16, donc √16 = 4. Et 2³ = 2 × 2 × 2 = 8. Le point (4 ; 8).",
        found: "« Un oiseau bleu, très fier, qui marchait comme un empereur ! Il est parti du côté de l'amphithéâtre. Le tailleur de pierre l'a vu : son abscisse est la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 5 et 12 ; son ordonnée vaut 3² − 2². »",
        proof: [['pt', [4, 8], '(4 ; 8)']] },
      { lvl: '4e', title: 'Le tailleur de pierre', at: [13, 5], who: { id: 'tailleur', name: 'Le tailleur de pierre', look: 'ouvrier', off: [0.3, 0.5] },
        clue: "Le tailleur de pierre. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 5 et 12. Son ordonnée : 3² − 2².",
        hint: "5² + 12² = 25 + 144 = 169 = 13² : l'hypoténuse mesure 13. Et 9 − 4 = 5. Le point (13 ; 5).",
        found: "« Il a picoré dans ma boîte à outils, puis il a filé vers le temple. Et le chat de la mosaïste a détalé ! Elle est au point (10 ; 11). »",
        quiz: { q: 'Un triangle a des côtés de 6 cm, 8 cm et 10 cm. Est-il rectangle ?', opts: ['Oui, car 6² + 8² = 10²', 'Oui, car 6 + 8 > 10', 'Non, car 6 + 8 ≠ 10', 'Non, car 6² + 8² ≠ 10²'], ok: 0, why: '36 + 64 = 100, et 10² = 100 : d\'après la réciproque du théorème de Pythagore, le triangle est rectangle.' },
        proof: [['pt', [13, 5], '(13 ; 5)']] },
      { lvl: '4e', title: 'Le chat de la mosaïste', at: [10, 11], who: { id: 'livr', name: 'La mosaïste', look: 'peintre', off: [0.5, 0.3] },
        deliver: { item: { name: 'le chat de la mosaïste', kind: 'cat', col: '#a8a29e', col2: '#f5f5f4' }, spots: [[7, 7], [6, 8], [13, 7]],
          wrong: p => `« Ce n'est pas Tesselle ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est parti de ma place, (10 ; 11) : 3 de moins en abscisse, 4 de moins en ordonnée. »`},
        clue: "La mosaïste est au point (10 ; 11). Son chat s'est sauvé en ligne droite : son abscisse a diminué de 3, son ordonnée de 4. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "10 − 3 = 7 et 11 − 4 = 7 : le point (7 ; 7), au milieu du forum.",
        found: "« Tesselle ! » Il était en (7 ; 7), à 5 carreaux d'ici en ligne droite : 3² + 4² = 25 = 5². « Il regarde vers le temple… Quelqu'un a gravé quelque chose sur la stèle, au point (11 ; 12) ! »",
        proof: [['seg', [10, 11], [7, 11], 0], ['seg', [7, 11], [7, 7], 0], ['seg', [10, 11], [7, 7], 1], ['pt', [10, 11], ''], ['pt', [7, 7], 'le bon']] },
      { lvl: '4e', title: 'La stèle du temple', at: [9, 9],
        code: { kind: 'romains', msg: [['Abscisse : ', 27, ' ÷ ', 3], ['Ordonnée : ', 14, ' − ', 5]], sign: { at: [11, 12], name: 'la stèle du temple' }, paper: { at: [4, 11] } },
        clue: "Le voleur a gravé un message sur la stèle du temple, au point (11 ; 12) : deux calculs en chiffres romains. Une tablette de cire d'écolier donne la valeur de ces chiffres : elle traîne au point (4 ; 11). Ramasse-la, lis la stèle, puis va au point que donnent les calculs.",
        hint: "Ouvre ta sacoche : la tablette dit que I vaut 1, V vaut 5 et X vaut 10. Un petit signe placé avant un plus grand se retranche : XIV, c'est 10 + (5 − 1). Traduis chaque nombre, puis calcule.",
        trace: 'plume:#1d4ed8', found: "XXVII ÷ III, c'est 27 ÷ 3 = 9. XIV − V, c'est 14 − 5 = 9. Le point (9 ; 9) ! Une plume bleue est restée là, avec quelques mots tracés dans la poussière : « Mon abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8. Mon ordonnée : le nombre XIII. »",
        quiz: { q: 'Comment écrit-on 19 en chiffres romains ?', opts: ['XIX', 'IXX', 'XVIV', 'XXI'], ok: 0, why: '19 = 10 + 9, et 9 s\'écrit IX (10 − 1) : XIX.' },
        proof: [['pt', [9, 9], '(9 ; 9)']] },
      { lvl: '4e', title: 'Le voleur', at: [10, 13], who: { id: 'geaicesar', ...THIEF('Le Geai César', '#2563eb', '#f8fafc'), off: [0.5, -0.3] },
        clue: "Le voleur. Son abscisse : la longueur de l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit mesurent 6 et 8. Son ordonnée : le nombre XIII.",
        hint: "6² + 8² = 36 + 64 = 100 = 10² : l'hypoténuse mesure 10. Et XIII, c'est 10 + 3 = 13. Le point (10 ; 13).",
        found: "Le Geai César, drapé dans un bout de toge ! « Veni, vidi… et je me suis fait prendre. Je voulais vérifier que mes colonnes étaient bien droites. Tiens, ton fil à plomb. »",
        proof: [['pt', [10, 13], '(10 ; 13)']] }
    ]
  }
};
