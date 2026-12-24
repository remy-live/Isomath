/* L'aéroport de Géomé — un vrai aéroport, sans rues : l'aérogare, la tour de contrôle, l'aire de stationnement, l'héliport, et la grande piste au fond.
   Repère : origine dans le coin de l'aéroport, 1 carreau = 50 m, coordonnées de 0 à 16 (5e : vitesses, durées, pourcentages, nombres relatifs).
   Huit manipulations : l'avion (on décolle, on fait un tour, on atterrit), l'hélicoptère, l'ascenseur de la tour (trois où l'on est emmené), le tapis à bagages,
   la manche à air, le camion-citerne, le panneau des départs, les valises à ramasser. Et aussi : la course d'orientation, la poursuite de Kérosène. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxItem, fxShow } from '../world/lieu-fx.js';
import { makeLieu, trajetAt } from '../world/lieu.js';

const HERBE = '#bcdc9f', BITUME = '#6b7280', DALLE = '#d6d3d1';
const PY = 13.2;   /* l'axe de la piste */
/* le tour de piste de l'avion : il roule, décolle, vire au-dessus de l'aéroport, revient se poser [x, y, altitude] */
const VOL = [[4, PY, 0], [10.5, PY, 0], [13.6, 13, 0.9], [15, 11.2, 1.8], [14.2, 8.8, 2.4], [8, 7.6, 2.6], [2.4, 8.6, 2.2], [0.9, 10.8, 1.4], [1.3, 12.8, 0.5], [2.8, PY, 0], [4, PY, 0]];
const HELI = [2.6, 9.6], TOUR = [3.2, 4.6], TAPIS = [13.2, 4.4];
/* un avion vu de dessus : fuselage, ailes, dérive (longueur s) */
const avion = (s, col = '#f8fafc', bande = '#2563eb') => {
  const z = 0.2 * s, R = 0.13 * s, aile = side => [makeRotZBox(-0.02 * s, side * 0.52 * s, z - 0.05 * s, 0.34 * s, 0.9 * s, 0.035 * s, side * 0.22, col, col, { includeBottom: true }), makeRotZBox(-0.125 * s, side * 0.99 * s, z - 0.05 * s, 0.34 * s, 0.07 * s, 0.035 * s, side * 0.22, bande, bande, { includeBottom: true }),
    makeCylHorizX(0.08 * s, side * 0.42 * s, z - 0.1 * s, 0.055 * s, 0.26 * s, 8, '#94a3b8', '#334155', { smooth: true })];   /* l'aile en flèche, son saumon de couleur, le réacteur dessous */
  return [makeCylHorizX(0, 0, z, R, 1.4 * s, 10, col, col, { smooth: true }), makeDomePart(0.7 * s, 0, z, 0.24 * s, R, R, 8, 3, col), makeDomePart(0.7 * s, 0, z, 0.24 * s, R, -R, 8, 3, col),   /* le fuselage rond et son nez */
    makeRodPart([-0.7 * s, 0, z], [-1.02 * s, 0, z + 0.05 * s], R * 0.82, col), ...aile(-1), ...aile(1),
    makeBoxPart(-1.04 * s, -0.34 * s, z + 0.05 * s, 0.2 * s, 0.68 * s, 0.03 * s, col, col, { includeBottom: true }), makeBoxPart(-1.06 * s, -0.018 * s, z + 0.08 * s, 0.28 * s, 0.036 * s, 0.32 * s, bande, bande, { includeBottom: true }),   /* l'empennage et la dérive */
    ...[-1, 1].map(side => makeBoxPart(-0.55 * s, side > 0 ? R * 0.985 : -R * 0.985 - 0.006 * s, z + 0.01 * s, 1.1 * s, 0.006 * s, 0.045 * s, bande, bande, { includeBottom: true })),   /* la rangée de hublots */
    makeDomePart(0.66 * s, 0, z + R * 0.45, 0.13 * s, R * 0.8, R * 0.62, 7, 3, '#1e3a5f'),   /* la verrière */
    ...[[0.55, 0], [-0.1, -0.16], [-0.1, 0.16]].flatMap(([x, y]) => [makeRodPart([x * s, y * s, z - R * 0.6], [x * s, y * s, 0.05 * s], 0.012 * s, '#475569'), makeCylHorizY(x * s, y * s, 0.045 * s, 0.045 * s, 0.03 * s, 8, '#111827', '#111827', { smooth: true })])];
};

export default {
  id: 'aeroport',
  label: "L'aéroport de Géomé", icon: '✈️', meta: '1 carreau = 50 m • origine dans le coin de l\'aéroport', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('aeroport', { half: 8, origin: 'coin', ground: HERBE, seed: 499, walkers: 9, crowd: ['tourist', 'phone', 'kid', 'commandante', 'shopper', 'elder', 'tourist', 'mecano', 'kid'] });
    const X = L.X, Y = L.Y;
    /* ---------- la piste, la voie de circulation, l'aire de stationnement, le parvis ---------- */
    L.rect(0.4, PY - 1, 15.6, PY + 1, BITUME); for (let x = 1; x < 15.4; x += 1.2) L.rect(x, PY - 0.05, x + 0.6, PY + 0.05, '#f8fafc');
    for (const x of [0.7, 15.0]) for (let k = 0; k < 4; k++) L.rect(x, PY - 0.75 + k * 0.42, x + 0.5, PY - 0.55 + k * 0.42, '#f8fafc');
    L.rect(7.4, 9.9, 8.6, PY - 1, BITUME); L.rect(4.6, 6.4, 14.6, 9.9, '#9ca3af'); L.rect(4.4, 0, 11.6, 6.4, DALLE); L.rect(1.6, 3.6, 4.4, 5.6, DALLE); L.rect(11.6, 3.4, 14.8, 5.4, DALLE);
    L.poi('La piste', 8, PY, 0.4, 'La piste : 750 m de long, 100 m de large.'); L.poi("L'aire de stationnement", 9.6, 8.2, 0.6, "L'aire de stationnement : les avions y attendent leurs passagers.");
    /* ---------- l'aérogare et son panneau des départs ---------- */
    L.box(8, 3.2, 6.0, 1.7, 0.9, '#e0f2fe', { top: '#0369a1' }); L.box(8, 2.3, 1.2, 0.14, 0.7, '#0c4a6e', { ghost: true }); L.poi("L'aérogare", 8, 3.2, 1.2, "L'aérogare : enregistrement, contrôle, embarquement.");
    L.box(5.6, 1.6, 1.3, 0.14, 0.8, '#111827', { z: 0.4, top: '#f59e0b', ghost: true }); for (const d of [-0.5, 0.5]) L.cyl(5.6 + d, 1.6, 0.04, 0.4, '#475569');
    L.gadget({ id: 'departs', x: 5.6, y: 0.95, at: [5.6, 1.6, 1.5], r: 0.5, name: 'Le panneau des départs', verb: 'Lire', icon: '🛫', dur: 1.5,
      text: "Le panneau des départs. Le vol pour Lisbonne décolle à 14 h 35 et dure 2 h 40. À Lisbonne, les horloges ont une heure de retard sur celles d'ici.",
      ask: [{ q: 'À l\'heure d\'ici, l\'avion se pose à 17 h combien ? (donne les minutes)', answer: 15, hint: '14 h 35 + 2 h = 16 h 35, puis 40 minutes : 25 minutes pour arriver à 17 h, et il en reste 15.' },
        { q: 'Et à l\'heure de Lisbonne, il se pose à quelle heure ? (donne l\'heure, sans les minutes)', answer: 16, hint: 'Une heure de moins qu\'ici : 17 h 15 devient 16 h 15.' }], again: 'Lisbonne : arrivée 16 h 15, heure locale.' });
    /* ---------- la tour de contrôle et son ascenseur ---------- */
    const HT = 2.5;
    L.cyl(TOUR[0], TOUR[1], 0.36, HT, '#e5e7eb', { top: '#94a3b8', n: 10 }); L.cyl(TOUR[0], TOUR[1], 0.62, 0.4, '#0ea5e9', { z: HT, top: '#f8fafc', ghost: true, n: 10 }); L.rod([TOUR[0], TOUR[1], HT + 0.4], [TOUR[0], TOUR[1], HT + 0.9], 0.02, '#dc2626');
    L.poi('La tour de contrôle', TOUR[0], TOUR[1], 3.3, 'La tour de contrôle : la vigie, tout en haut, est à 40 m du sol.');
    L.gadget({ id: 'tour', x: TOUR[0], y: TOUR[1] - 0.95, at: [TOUR[0], TOUR[1], 3.5], r: 0.5, name: "L'ascenseur de la tour", verb: 'Prendre', icon: '🗼', dur: 8,
      text: "L'ascenseur de la tour de contrôle monte de 2,5 mètres par seconde. La vigie est à 40 m du sol.",
      ask: { q: 'Combien de secondes dure la montée ?', answer: 16, hint: '40 ÷ 2,5 : en 2 secondes on monte de 5 m, donc 40 m en 16 secondes.' },
      ride: { dur: 8, ease: false, at: u => { const k = Math.min(1, u / 0.35, (1 - u) / 0.35); return [X(TOUR[0]), Y(TOUR[1] - 0.95 + 0.55 * Math.min(1, k * 4)), (HT + 0.42) * k * k * (3 - 2 * k), 1.57 + (u > 0.35 && u < 0.65 ? (u - 0.35) / 0.3 * TAU : 0)]; } },
      landed: 'De la vigie, on voit toute la piste, l\'héliport, et les avions gros comme des jouets.' });
    /* ---------- l'avion : un tour de piste ---------- */
    const enVol = () => (GAD.ride === zinc ? Math.min(1, Math.max(0, (zinc.t / zinc.ride.dur - 0.08) / 0.84)) : 0);
    const zinc = L.gadget({ id: 'avion', x: 4, y: PY - 1.45, at: [4, PY, 1.0], r: 0.55, name: "L'avion-école", verb: 'Embarquer dans', icon: '🛩️', dur: 18,
      text: "L'avion-école attend en bout de piste. Pour décoller, il doit atteindre 180 km/h. La piste mesure 750 m, et il lui en faut les deux tiers.",
      ask: { q: 'Combien de mètres de piste lui faut-il pour décoller ?', answer: 500, hint: 'Un tiers de 750 m, c\'est 250 m. Deux tiers, le double.' },
      ride: { dur: 18, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = trajetAt(VOL, enVol()); return [X(q[0]), Y(q[1] - 1.45 * (1 - on)), (q[2] + 0.2) * on, u < 0.08 ? 1.57 : u > 0.92 ? -1.57 : q[3]]; } },
      sfx: [[120, 3, 'sawtooth', 0.05, 1.4], [160, 6, 'sawtooth', 0.04, 4.4], [110, 3, 'sawtooth', 0.04, 12]], landed: 'Un tour de piste parfait : décollage, virage au-dessus de l\'aérogare, atterrissage en douceur.' });
    L.anim(avion(0.8), () => { const k = enVol(), q = trajetAt(VOL, k), r = trajetAt(VOL, Math.min(1, k + 0.01)); return M4.mul(M4.T(X(q[0]), Y(q[1]), q[2]), M4.RZ(q[3]), M4.RY(-Math.atan2(r[2] - q[2], Math.hypot(r[0] - q[0], r[1] - q[1]) || 1))); });
    L.anim([makeBoxPart(-0.012, -0.34, -0.03, 0.024, 0.68, 0.06, '#1f2937', '#1f2937', { includeBottom: true })], t => { const q = trajetAt(VOL, enVol()); return M4.mul(M4.T(X(q[0]), Y(q[1]), q[2] + 0.13), M4.RZ(q[3]), M4.T(0.74, 0, 0), M4.RX(t * 30)); });
    L.put(avion(1.15, '#f8fafc', '#dc2626'), 11.6, 8.2, 2.6); L.solidRect(11.6, 8.2, 2.1, 2.3, 2.6);
    /* ---------- l'héliport ---------- */
    L.disc(HELI[0], HELI[1], 1.0, '#9ca3af'); L.ring(HELI[0], HELI[1], 0.82, 0.9, '#fde047'); for (const [a, b, c, d] of [[-0.3, -0.4, -0.3, 0.4], [0.3, -0.4, 0.3, 0.4], [-0.3, 0, 0.3, 0]]) L.line(HELI[0] + a, HELI[1] + b, HELI[0] + c, HELI[1] + d, '#f8fafc', 0.1);
    const heliZ = u => 2.2 * Math.min(1, Math.max(0, (u - 0.1) / 0.3), Math.max(0, (0.9 - u) / 0.3));
    const heli = L.gadget({ id: 'helico', x: HELI[0], y: HELI[1] - 1.25, at: [HELI[0], HELI[1], 1.2], r: 0.5, name: "L'hélicoptère", verb: 'Monter dans', icon: '🚁', dur: 10,
      text: "L'hélicoptère du secours en montagne. Son rotor fait 6 tours par seconde, et il monte tout droit de 4 mètres par seconde.",
      ask: { q: 'Combien de tours fait le rotor pendant qu\'il monte de 100 m ?', answer: 150, hint: '100 m à 4 m par seconde : 25 secondes. Et 25 × 6 tours.' },
      ride: { dur: 10, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(HELI[0]), Y(HELI[1] - 1.25 * (1 - on)), on * (0.12 + heliZ(u)), 1.57 + Math.max(0, Math.min(1, (u - 0.4) / 0.2)) * TAU]; } },
      sfx: [[70, 8, 'sawtooth', 0.05, 0.8]], landed: 'Posé pile sur le H. Vingt-cinq secondes pour monter de 100 m.' });
    const heliU = () => (GAD.ride === heli ? heli.t / heli.ride.dur : 0);
    L.anim([makeRodPart([-0.3, 0, 0.2], [0.3, 0, 0.2], 0.16, '#dc2626'), makeRodPart([-0.3, 0, 0.22], [-0.85, 0, 0.3], 0.04, '#dc2626'), makeBoxPart(0.14, -0.14, 0.14, 0.2, 0.28, 0.14, '#bae6fd', '#bae6fd', { includeBottom: true }),
      makeRodPart([-0.25, -0.2, 0.02], [0.3, -0.2, 0.02], 0.015, '#1f2937'), makeRodPart([-0.25, 0.2, 0.02], [0.3, 0.2, 0.02], 0.015, '#1f2937')], () => M4.mul(M4.T(X(HELI[0]), Y(HELI[1]), heliZ(heliU())), M4.RZ(1.57 + Math.max(0, Math.min(1, (heliU() - 0.4) / 0.2)) * TAU)));
    L.anim([makeBoxPart(-0.8, -0.03, 0, 1.6, 0.06, 0.015, '#1f2937', '#374151', { includeBottom: true }), makeBoxPart(-0.03, -0.8, 0, 0.06, 1.6, 0.015, '#1f2937', '#374151', { includeBottom: true })], t => M4.mul(M4.T(X(HELI[0]), Y(HELI[1]), 0.4 + heliZ(heliU())), M4.RZ(t * (GAD.ride === heli ? 30 : 0.4))));
    /* ---------- le tapis à bagages ---------- */
    L.ring(TAPIS[0], TAPIS[1], 0.5, 0.86, '#374151'); L.cyl(TAPIS[0], TAPIS[1], 0.5, 0.3, '#94a3b8', { top: '#cbd5e1', n: 14 });
    const tapis = L.gadget({ id: 'tapis', x: TAPIS[0], y: TAPIS[1] - 1.2, at: [TAPIS[0], TAPIS[1], 1.0], r: 0.5, name: 'Le tapis à bagages', verb: 'Mettre en route', icon: '💼', toggle: true, dur: 0.8,
      text: "Le tapis à bagages fait un tour en 40 secondes. Sur le vol de Lisbonne, 120 valises ; 5 % sont rouges.",
      ask: { q: 'Combien de valises rouges y a-t-il ?', answer: 6, hint: '10 % de 120, c\'est 12. Et 5 %, c\'est la moitié.' }, again: 'Le tapis tourne ou s\'arrête.' });
    let tapA = 0, tapT = 0;
    ['#dc2626', '#1d4ed8', '#16a34a', '#1f2937', '#f59e0b'].forEach((col, i) => L.anim([makeBoxPart(-0.13, -0.09, 0, 0.26, 0.18, 0.12, col, col, { includeBottom: true })], t => {
      if (i === 0) { tapA += (t - tapT) * gadgetU(tapis) * TAU / 10; tapT = t; } const a = tapA + i * TAU / 5; return M4.mul(M4.T(X(TAPIS[0]) + Math.cos(a) * 0.68, Y(TAPIS[1]) + Math.sin(a) * 0.68, 0.02), M4.RZ(a));
    }));
    /* ---------- la manche à air, le camion-citerne ---------- */
    L.cyl(15.2, 11.4, 0.03, 1.0, '#f8fafc', { ghost: true });
    L.anim([makeConePart(0, 0, 0, 0.12, 0.6, 8, '#f97316', { closeBottom: false })], t => M4.mul(M4.T(X(15.2), Y(11.4), 1.0), M4.RZ(0.5 + 0.25 * Math.sin(t * 0.7)), M4.RY(Math.PI / 2 - 0.5 + 0.12 * Math.sin(t * 2.3))));
    L.gadget({ id: 'manche', x: 15.2, y: 10.7, at: [15.2, 11.4, 1.5], r: 0.5, name: 'La manche à air', verb: 'Observer', icon: '🎏', dur: 1.5,
      text: "La manche à air indique le vent. Chacune de ses 5 bandes qui se gonfle signifie 5 nœuds de vent de plus. Aujourd'hui, 3 bandes sont gonflées, et un nœud vaut à peu près 2 km/h.",
      ask: { q: 'Quelle est la vitesse du vent, en km/h environ ?', answer: 30, hint: '3 bandes × 5 nœuds = 15 nœuds, et chaque nœud vaut 2 km/h.' }, again: 'Quinze nœuds : un bon vent de travers.' });
    /* le camion-citerne : châssis, citerne ronde cerclée, cabine vitrée, six roues debout, le tuyau enroulé à l'arrière */
    L.box(6.38, 8.6, 1.5, 0.4, 0.05, '#1f2937', { z: 0.12, ghost: true }); L.solidRect(6.38, 8.6, 1.55, 0.5);
    C.parts.push(makeCylHorizX(X(6.14), Y(8.6), 0.36, 0.2, 0.96, 12, '#f59e0b', '#fbbf24', { smooth: true }), ...[5.8, 6.14, 6.48].map(x => makeCylHorizX(X(x), Y(8.6), 0.36, 0.206, 0.03, 12, '#b45309', '#b45309', { smooth: true })),
      makeCylPart(X(6.14), Y(8.6), 0.54, 0.06, 0.04, 8, '#78350f', '#78350f', { smooth: true }), makeBoxPart(X(6.72), Y(8.38), 0.17, 0.36, 0.44, 0.2, '#f8fafc', '#f8fafc'), makeBoxPart(X(6.74), Y(8.39), 0.37, 0.3, 0.42, 0.15, '#bae6fd', '#e2e8f0'), makeBoxPart(X(6.72), Y(8.38), 0.52, 0.34, 0.44, 0.02, '#f8fafc', '#f8fafc'),
      ...[5.82, 6.08, 6.86].flatMap(x => [8.4, 8.8].map(y => makeCylHorizY(X(x), Y(y), 0.09, 0.09, 0.07, 10, '#111827', '#9ca3af', { smooth: true }))), ...[8.46, 8.74].map(y => makeBallPart(X(7.08), Y(y), 0.24, 0.026, 6, 4, '#fde047')),
      makeCylHorizY(X(5.6), Y(8.6), 0.3, 0.1, 0.1, 10, '#1f2937', '#475569', { smooth: true }));
    const citerne = L.gadget({ id: 'citerne', x: 6.2, y: 7.85, at: [6.2, 8.6, 1.0], r: 0.5, name: 'Le camion-citerne', verb: 'Brancher le tuyau du', icon: '⛽', dur: 3,
      text: "Le camion-citerne fait le plein de l'avion-école : 240 litres, à raison de 80 litres par minute.",
      ask: { q: 'Combien de minutes dure le plein ?', answer: 3, hint: 'Combien de fois 80 litres dans 240 litres ?' }, again: 'Glou, glou, glou : trois minutes de plein.' });
    fxShow(L, citerne, [makeRodPart([0, 0, 0.2], [0.2, -0.9, 0.05], 0.025, '#1f2937')], 6.2, 8.6, 0, () => M4.T(0, 0, 0));
    /* ---------- cinq valises égarées ---------- */
    [[9.4, 1.2], [1.2, 6.6], [14.2, 6.9], [10.2, 10.9], [5.2, 11.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'valise' + i, group: 'valises', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les valises égarées' : 'Une valise égarée', verb: 'Ramasser', icon: '💼',
        done: 'Cinq valises de 18 kg chacune : 90 kg de bagages rendus à leurs propriétaires !' });
      fxItem(L, q, [makeBoxPart(-0.09, -0.05, 0, 0.18, 0.1, 0.13, ['#dc2626', '#1d4ed8', '#16a34a', '#f59e0b', '#7c3aed'][i], '#f8fafc', { includeBottom: true }), makeRodPart([-0.04, 0, 0.13], [0.04, 0, 0.13], 0.01, '#1f2937')]);
    });
    /* ---------- arbres en bordure, gens de l'aéroport ---------- */
    L.scatter(1.5, (x, y) => y < 11.6 && (x < 1.2 || (y < 3 && (x < 3.8 || x > 12.2))) && Math.hypot(x - HELI[0], y - HELI[1]) > 1.6, (x, y) => L.prop('tree', x, y, 'round'));
    L.cast(10.6, 1.9, 'Une hôtesse de l\'air', 'commandante', "« En croisière, nous volons à 840 km/h : 14 km chaque minute. Lisbonne est à 2 240 km : 160 minutes de vol. »");
    L.cast(5.4, 5.2, 'Un contrôleur aérien', 'controleur', "« Un avion décolle toutes les 4 minutes : 15 par heure. Entre 6 h et 22 h, cela fait 240 décollages. »");
    L.cast(8.0, 7.0, 'Une mécanicienne', 'mecano', "« L'avion-école brûle 30 litres à l'heure. Avec ses 240 litres, il peut voler 8 heures. »");
    L.cast(12.2, 5.0, 'Un voyageur', 'vacancier', "« Ma valise pèse 23,5 kg. La limite est à 20 kg : 3,5 kg de trop. Adieu, mes livres… »");
    L.spot(8, PY, 0.5, '🛬', 'Le seuil de piste', 'La piste mesure 15 carreaux de long : 15 × 50 m = 750 m.');
    L.course(7.0, 5.4, 'Le chef d\'escale', 'controleur');
    L.chase(3, 7, 'Kérosène le chapardeur', { col: '#0ea5e9', col2: '#0c4a6e', boast: 'J\'ai voyagé en soute, gratuitement.' });
    L.spawn(8, 0.8);
    L.dress({ mix: [['buisson', 3, '#4f9a4a'], ['futs', 1, '#dc2626', '#f59e0b'], ['rocher', 1]], n: 7 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 3, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 1, ['#f8fafc', '#facc15']], [null, 5, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Embarquement immédiat', piece: 'la branche brisée',
    intro: "Bienvenue à l'aéroport de Géomé ! Pas de rues : une aérogare, une tour de contrôle, un héliport, et la grande piste. L'origine du repère est dans le coin de l'aéroport, et 1 carreau = 50 m. Un morceau du Compas d'Or voyageait en soute… et il a disparu à l'arrivée. Interroge le personnel, et essaie tout : l'avion décolle vraiment !",
    steps: [
      { lvl: '5e', title: "L'agent d'escale", at: [8, 1], who: { id: 'agentescale', name: "L'agent d'escale", look: 'controleur', off: [0.6, 0.3] },
        clue: "L'agent d'escale t'attend sur le parvis de l'aérogare, au point (8 ; 1).",
        hint: "Abscisse 8, ordonnée 1 : à deux pas de l'entrée.",
        found: "« Une valise a été ouverte en soute : il y manque une branche de compas en or ! Le contrôleur de la tour a tout vu. Son abscisse : 10 % de 20. Son ordonnée : le quart de 20. »" },
      { lvl: '5e', title: 'Le contrôleur de la tour', at: [2, 5], who: { id: 'controleurtour', name: 'Le contrôleur de la tour', look: 'operateur', off: [-0.5, 0.35] },
        clue: "Le contrôleur, au pied de sa tour. Son abscisse : 10 % de 20. Son ordonnée : le quart de 20.",
        hint: "10 % de 20 : un dixième, soit 2. Le quart de 20 est 5. Le point (2 ; 5).",
        found: "« De là-haut, j'ai vu une ombre courir vers l'aire de stationnement. La mécanicienne y travaille. Son abscisse : la vitesse, en mètres par seconde, d'un chariot qui fait 90 m en 10 s. Son ordonnée : 2,25 × 4. »",
        quiz: { q: 'Combien valent 15 % de 60 ?', opts: ['9', '15', '4', '90'], ok: 0, why: '10 % de 60, c\'est 6 ; 5 %, c\'est 3 ; en tout 9.' },
        proof: [['pt', [2, 5], '(2 ; 5)']] },
      { lvl: '5e', title: 'La mécanicienne', at: [9, 9], who: { id: 'mecanicienne', name: 'La mécanicienne', look: 'mecano', off: [-0.55, -0.3] },
        clue: "La mécanicienne. Son abscisse : la vitesse, en mètres par seconde, d'un chariot qui parcourt 90 m en 10 s. Son ordonnée : 2,25 × 4.",
        hint: "90 ÷ 10 = 9 m/s. Et 2,25 × 4 = 9. Le point (9 ; 9), sur l'aire de stationnement.",
        found: "« Neuf et neuf ! Le fuyard a traversé le tarmac, et le chien du douanier lui a couru après. Le douanier est au point (13 ; 6). »",
        proof: [['pt', [9, 9], '(9 ; 9)']] },
      { lvl: '5e', title: 'Le chien du douanier', at: [13, 6], who: { id: 'livr', name: 'Le douanier', look: 'gardien', off: [0.5, 0.35] },
        deliver: { item: { name: 'le chien du douanier', kind: 'dog', col: '#1f2937', col2: '#b45309' }, spots: [[5, 10], [10, 5], [5, 6]],
          wrong: p => `« Ce n'est pas Radar ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : abscisse 13 − 8, ordonnée 6 − (−4). »` },
        clue: "Le douanier est au point (13 ; 6). Son chien a poursuivi le voleur : son abscisse vaut 13 − 8, son ordonnée 6 − (−4). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "13 − 8 = 5. Soustraire −4, c'est ajouter 4 : 6 + 4 = 10. Le point (5 ; 10).",
        found: "« Radar ! » Il était en (5 ; 10), tout près de la piste. « Il aboie vers la manche à air… Le voleur : abscisse, 70 % de 20 ; ordonnée, la température, en degrés, s'il fait −3 °C et qu'elle monte de 14 degrés. »",
        proof: [['pt', [13, 6], ''], ['pt', [5, 10], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [14, 11], who: { id: 'pielongcourrier', ...THIEF('La Pie Long-Courrier', '#111827', '#f8fafc'), off: [-0.55, -0.35] },
        clue: "Le voleur. Son abscisse : 70 % de 20. Son ordonnée : la température, en degrés, s'il fait −3 °C et qu'elle monte de 14 degrés.",
        hint: "10 % de 20, c'est 2 : 70 % font 14. Et −3 + 14 = 11. Le point (14 ; 11), au pied de la manche à air.",
        found: "La Pie Long-Courrier, perchée sous la manche à air ! « Crôa… 14 et 11. Tout ce qui brille finit dans mon nid. Tiens, ta branche. »",
        proof: [['pt', [14, 11], '(14 ; 11)']] }
    ]
  }
};
