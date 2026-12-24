/* Le chantier — un terrain en travaux, sans rues : l'immeuble en construction et son échafaudage, la grue à tour, la pelleteuse et sa fouille,
   le camion toupie, le bureau de chantier. Repère : origine dans le coin du terrain, 1 carreau = 5 m, coordonnées de 0 à 14
   (5e : aires, volumes du pavé droit, conversions, échelles d'un plan).
   Huit manipulations : la nacelle de la grue (un tour dans les airs), l'échafaudage (deux où l'on est emmené), la pelleteuse, le camion toupie,
   le plan de l'architecte, le mur de briques, le camion-benne, les dalles à déplacer (des tours de Hanoï à 4 étages) ; et les casques à ramasser.
   Et aussi : la course d'orientation, la poursuite de Boulon le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart, makeVaultPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const TERRE = '#dccba6', BETON = '#cbd5e1', BETON2 = '#e2e8f0', JAUNE = '#facc15', ORANGE = '#f97316';
const GRUE = [12.6, 12.4], RAYON = 1.3, IMM = [7.5, 8.0, 11.5, 11.0];

export default {
  id: 'chantier',
  label: 'Le chantier', icon: '🏗️', meta: '1 carreau = 5 m • origine dans le coin du terrain', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('chantier', { half: 7, origin: 'coin', ground: TERRE, seed: 587, dust: true, walkers: 7, crowd: ['ouvrier', 'ouvrier', 'ingenieure', 'ouvrier', 'mecano', 'ouvrier', 'ingenieure'] });
    const X = L.X, Y = L.Y;
    const plot = (x, y) => { L.cone(x, y, 0.07, 0.22, ORANGE, { n: 8, ghost: true }); L.box(x, y, 0.16, 0.16, 0.02, ORANGE, { ghost: true }); };
    /* ---------- l'entrée, les plots, le bureau de chantier ---------- */
    L.path([[7, 0.3], [7, 3.2]], 0.9, '#c9b88f'); for (const y of [0.8, 1.6, 2.4]) { plot(6.3, y); plot(7.7, y); }
    L.box(2.2, 2.4, 1.7, 0.9, 0.8, '#f8fafc', { top: BETON }); L.box(2.2, 1.94, 1.7, 0.02, 0.14, '#2563eb', { z: 0.5, ghost: true }); L.box(1.8, 1.94, 0.26, 0.02, 0.5, '#1e3a8a', { ghost: true });
    L.poi('Le bureau de chantier', 2.2, 2.4, 1.1, 'Le bureau de chantier : un bungalow où l\'on range les plans et les casques.');
    /* ---------- le plan de l'architecte ---------- */
    L.box(2.2, 3.6, 0.6, 0.4, 0.4, '#a16207', { top: '#dbeafe' });
    L.gadget({ id: 'plan', x: 2.2, y: 4.3, at: [2.2, 3.6, 0.9], r: 0.5, name: "Le plan de l'architecte", verb: 'Lire', icon: '📐', dur: 1.5,
      text: "Le plan de l'immeuble, déroulé sur une table. Il est à l'échelle 1/100 : 1 cm sur le plan représente 100 cm, donc 1 m, en vrai.",
      ask: [{ q: 'Sur le plan, la façade mesure 20 cm. Combien mesure-t-elle en vrai, en mètres ?', answer: 20, hint: '20 cm × 100 = 2 000 cm.' }, { q: 'Une pièce mesure 4 m de long en vrai. Combien mesure-t-elle sur le plan, en centimètres ?', answer: 4, hint: '4 m = 400 cm, et 400 ÷ 100 = 4.' }],
      again: 'Échelle 1/100 : les centimètres du plan sont les mètres du chantier.' });
    /* ---------- l'immeuble en construction ---------- */
    const [ix0, iy0, ix1, iy1] = IMM, icx = (ix0 + ix1) / 2, icy = (iy0 + iy1) / 2;
    L.box(icx, icy, ix1 - ix0, iy1 - iy0, 0.12, BETON, { top: BETON2 });
    for (const x of [ix0 + 0.15, icx, ix1 - 0.15]) for (const y of [iy0 + 0.15, iy1 - 0.15]) { L.box(x, y, 0.2, 0.2, 1.0, BETON, { z: 0.12, top: BETON2, ghost: true }); if (x < icx + 0.1) L.box(x, y, 0.18, 0.18, 0.9, BETON, { z: 1.24, top: '#94a3b8', ghost: true }); }
    L.box(icx, icy, ix1 - ix0, iy1 - iy0, 0.12, BETON, { z: 1.12, top: BETON2, ghost: true }); L.box((ix0 + icx) / 2 + 0.05, icy, icx - ix0 + 0.1, iy1 - iy0, 0.1, BETON, { z: 2.14, top: BETON2, ghost: true });
    for (const x of [icx + 0.6, icx + 1.2, ix1 - 0.3]) L.cyl(x, icy + 0.4, 0.015, 0.5, '#b45309', { z: 1.24, ghost: true });   /* les fers en attente */
    L.poi("L'immeuble", icx, icy, 2.6, "L'immeuble en construction : deux étages coulés, le troisième est en route.");
    /* ---------- l'échafaudage, contre la façade ---------- */
    const EX = 8.6, EY = iy0 - 0.3;
    for (const x of [EX - 0.7, EX, EX + 0.7]) for (const y of [EY - 0.2, EY + 0.2]) L.rod([x, y, 0], [x, y, 2.3], 0.018, '#64748b');
    for (const z of [0.75, 1.5, 2.25]) L.box(EX, EY, 1.5, 0.44, 0.03, '#b45309', { z, ghost: true });
    L.solidRect(EX, EY, 1.5, 0.5);
    L.gadget({ id: 'echafaudage', x: EX - 1.15, y: EY - 0.5, at: [EX, EY, 1.6], r: 0.55, name: "L'échafaudage", verb: 'Grimper sur', icon: '🧗', dur: 8,
      text: "L'échafaudage de la façade : des planchers tous les 2,50 m. Pour poser les fenêtres du dernier étage, il faudra 4 planchers.",
      ask: { q: 'À quelle hauteur sera le quatrième plancher, en mètres ?', answer: 10, hint: '4 × 2,5.' },
      ride: { dur: 8, pose: 'hang', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), k = Math.sin(Math.min(1, Math.max(0, (u - 0.12) / 0.76)) * Math.PI); return [X(EX - 0.82 - 0.33 * (1 - on)), Y(EY - 0.5 * (1 - on)), 2.1 * k, 0]; } }, landed: 'Trois planchers grimpés, trois planchers redescendus : attention au vertige.' });
    /* ---------- la grue à tour et sa nacelle ---------- */
    const [gx, gy] = GRUE, A0 = -Math.PI / 2;
    L.lm('grue', gx, gy, 0, 'La grue', { s: 1.6, at: [13, 12], text: 'La grue à tour : sa flèche tourne tout en haut et soulève jusqu\'à 2,5 tonnes.' });
    const vol = () => (GAD.ride === nacelle ? Math.min(1, Math.max(0, (nacelle.t / nacelle.ride.dur - 0.15) / 0.7)) : 0), haut = () => (GAD.ride === nacelle ? Math.min(1, nacelle.t / nacelle.ride.dur / 0.15, (1 - nacelle.t / nacelle.ride.dur) / 0.15) : 0);
    const cap = () => A0 + vol() * TAU;
    const nacelle = L.gadget({ id: 'nacelle', x: gx, y: gy - RAYON - 0.6, at: [gx, gy - RAYON, 0.9], r: 0.55, name: 'La nacelle de la grue', verb: 'Monter dans', icon: '🏗️', dur: 13,
      text: "La nacelle accrochée au câble de la grue. La grue peut soulever 2,5 tonnes ; un parpaing pèse 20 kg.",
      ask: { q: 'Combien de parpaings peut-elle soulever d\'un coup, au maximum ?', answer: 125, hint: '2,5 t = 2 500 kg, et 2 500 ÷ 20 = 125.' },
      ride: { dur: 13, ease: false, at: () => [X(gx + Math.cos(cap()) * RAYON), Y(gy + Math.sin(cap()) * RAYON - 0.5 * (1 - Math.min(1, haut() * 4))), 0.06 + 1.7 * haut(), 1.57], pose: 'cheer' },
      sfx: [[130, 11, 'sine', 0.03, 1]], landed: 'Un tour complet au bout de la flèche : tout le chantier vu d\'en haut !' });
    L.anim([makeRodPart([-0.7, 0, 0], [1.75, 0, 0], 0.035, JAUNE), makeRodPart([-0.7, 0, 0], [0, 0, 0.3], 0.018, '#1f2937'), makeRodPart([0, 0, 0.3], [1.75, 0, 0], 0.012, '#1f2937'), makeBoxPart(-0.8, -0.1, -0.14, 0.24, 0.2, 0.14, '#475569', '#64748b', { includeBottom: true }), makeBoxPart(-0.1, -0.1, 0, 0.2, 0.2, 0.2, JAUNE, '#eab308', { includeBottom: true })],
      () => M4.mul(M4.T(X(gx), Y(gy), 2.58), M4.RZ(cap())));
    L.anim([makeBoxPart(-0.2, -0.16, 0, 0.4, 0.32, 0.04, '#b91c1c', '#ef4444', { includeBottom: true }), ...[-0.19, 0.19].flatMap(x => [-0.15, 0.15].map(y => makeRodPart([x, y, 0.04], [x, y, 0.3], 0.012, '#b91c1c'))), makeRodPart([-0.19, -0.15, 0.3], [0.19, -0.15, 0.3], 0.012, '#b91c1c'), makeRodPart([-0.19, 0.15, 0.3], [0.19, 0.15, 0.3], 0.012, '#b91c1c')],
      () => M4.T(X(gx + Math.cos(cap()) * RAYON), Y(gy + Math.sin(cap()) * RAYON), 0.02 + 1.7 * haut()));
    L.anim([makeRodPart([0, 0, 0], [0, 0, 1], 0.006, '#1f2937')], () => { const z = 0.32 + 1.7 * haut(); return M4.mul(M4.T(X(gx + Math.cos(cap()) * RAYON), Y(gy + Math.sin(cap()) * RAYON), z), M4.S(1, 1, 2.58 - z)); });
    L.solidCirc(gx, gy - RAYON, 0.26);
    /* ---------- la pelleteuse et sa fouille ---------- */
    L.rect(1.4, 10.9, 5.0, 13.3, '#c4ad80'); L.rect(1.8, 11.3, 4.6, 12.9, '#b19868'); L.poi('La fouille', 3.2, 12.1, 0.3, 'La fouille : le grand trou des fondations, 14 m de long, 8 m de large, 1,50 m de profondeur.');
    const PX = 3.2, PY = 10.2;
    L.box(PX, PY, 0.7, 0.5, 0.14, '#1f2937', { top: '#374151' });
    /* la pelleteuse : deux chenilles aux bouts ronds et leurs galets, le contrepoids arrondi, le pot d'échappement, le gyrophare */
    for (const sy of [-0.21, 0.21]) { for (const ex of [-0.35, 0.35]) C.parts.push(makeCylHorizY(X(PX + ex), Y(PY + sy), 0.07, 0.07, 0.11, 10, '#111827', '#374151', { smooth: true })); for (const ex of [-0.2, 0, 0.2]) C.parts.push(makeCylHorizY(X(PX + ex), Y(PY + sy + (sy > 0 ? 0.05 : -0.05)), 0.06, 0.035, 0.02, 8, '#6b7280', '#9ca3af', { smooth: true })); }
    C.parts.push(makeBlobPart(X(PX - 0.3), Y(PY), 0.31, 0.1, 0.2, 0.15, 8, 4, '#ca8a04'), makeCylPart(X(PX - 0.22), Y(PY + 0.14), 0.48, 0.02, 0.14, 6, '#44403c', '#44403c', { smooth: true }), makeBallPart(X(PX + 0.08), Y(PY - 0.08), 0.73, 0.03, 6, 4, '#f97316')); L.box(PX - 0.05, PY, 0.5, 0.42, 0.34, JAUNE, { z: 0.14, top: '#eab308', ghost: true }); L.box(PX + 0.08, PY - 0.08, 0.22, 0.22, 0.22, '#bae6fd', { z: 0.48, top: JAUNE, ghost: true });
    const pelle = L.gadget({ id: 'pelleteuse', x: PX, y: PY - 0.85, at: [PX, PY, 1.1], r: 0.55, name: 'La pelleteuse', verb: 'Manœuvrer', icon: '🚜', dur: 5,
      text: "La pelleteuse creuse la fouille des fondations : un pavé droit de 14 m de long, 8 m de large et 1,50 m de profondeur. Son godet enlève 0,5 m³ de terre à chaque coup.",
      ask: [{ q: 'Quel est le volume de la fouille, en mètres cubes ?', answer: 168, hint: '14 × 8 = 112, et 112 × 1,5 = 168.' }, { q: 'Combien de coups de godet faut-il pour la creuser ?', answer: 336, hint: 'Deux coups de godet enlèvent 1 m³ : 168 × 2.' }],
      sfx: [[85, 4, 'sawtooth', 0.04, 0.3]], again: 'Un coup de godet : un demi-mètre cube de terre en moins.' });
    const creuse = u => (u > 0 && u < 1 ? Math.sin(u * Math.PI * 3) : 0);
    fxMove(L, pelle, [makeRodPart([0, 0, 0], [0, 0.55, 0.5], 0.035, JAUNE)], PX, PY + 0.2, 0.4, u => M4.RX(-0.25 * creuse(u)));
    fxMove(L, pelle, [makeRodPart([0, 0, 0], [0, 0.4, -0.5], 0.03, JAUNE), makeBoxPart(-0.1, 0.34, -0.62, 0.2, 0.16, 0.14, '#1f2937', '#374151', { includeBottom: true })], PX, PY + 0.75, 0.9, u => M4.mul(M4.T(0, -0.14 * creuse(u), -0.12 * creuse(u)), M4.RX(0.5 * creuse(u))));
    fxSpray(L, pelle, PX, PY + 1.2, 0.05, 7, ['#b19868', '#8d7748'], 0.4, 0.3, { rate: 1.4 });
    /* ---------- le camion toupie ---------- */
    const TX = 4.6, TY = 5.8;
    L.box(TX, TY, 1.3, 0.44, 0.16, '#1f2937', { top: '#374151' });
    /* le camion toupie : six roues debout, phares, pare-chocs, le toit de la cabine arrondi */
    for (const wx of [-0.46, -0.24, 0.44]) for (const sy of [-0.2, 0.2]) C.parts.push(makeCylHorizY(X(TX + wx), Y(TY + sy), 0.1, 0.1, 0.07, 10, '#111827', '#9ca3af', { smooth: true }));
    C.parts.push(...[-0.14, 0.14].map(y => makeBallPart(X(TX + 0.655), Y(TY + y), 0.26, 0.028, 6, 4, '#fde047')), makeVaultPart(X(TX + 0.48), Y(TY), 0.56, 0.34, 0.21, 0.05, 5, '#1d4ed8', { endCol: '#1d4ed8', endAlpha: 1 }), makeCylPart(X(TX + 0.3), Y(TY + 0.17), 0.56, 0.016, 0.16, 6, '#44403c', '#44403c', { smooth: true })); L.box(TX + 0.48, TY, 0.34, 0.42, 0.4, '#2563eb', { z: 0.16, top: '#bfdbfe', ghost: true });
    const toupie = L.gadget({ id: 'toupie', x: TX, y: TY - 0.85, at: [TX, TY, 1.2], r: 0.55, name: 'Le camion toupie', verb: 'Faire tourner', icon: '🚛', toggle: true, dur: 1,
      text: "Le camion toupie apporte le béton. Il faut couler la dalle du rez-de-chaussée : un pavé droit de 20 m de long, 15 m de large et 0,20 m d'épaisseur.",
      ask: { q: 'Quel volume de béton faut-il, en mètres cubes ?', answer: 60, hint: '20 × 15 = 300 m², et 300 × 0,2 = 60.' }, again: 'La toupie tourne ou s\'arrête : le béton ne doit pas prendre dans le camion !' });
    L.anim([makeCylPart(0, 0, -0.36, 0.24, 0.72, 12, '#f8fafc', '#e2e8f0', { closeBottom: true }), makeBoxPart(-0.25, -0.03, -0.3, 0.5, 0.06, 0.16, ORANGE, ORANGE, { includeBottom: true }), makeBoxPart(-0.03, -0.25, 0.1, 0.06, 0.5, 0.16, ORANGE, ORANGE, { includeBottom: true })],
      t => M4.mul(M4.T(X(TX - 0.2), Y(TY), 0.46), M4.mul(M4.RY(Math.PI / 2 - 0.2), M4.RZ(gadgetU(toupie) > 0 ? t * 2 : 0.4))));
    /* ---------- le mur de briques ---------- */
    L.box(11.6, 5.7, 1.0, 0.22, 0.7, '#b45309', { top: '#c2410c' }); for (const z of [0.175, 0.35, 0.525]) L.box(11.6, 5.585, 1.0, 0.012, 0.014, '#fed7aa', { z, ghost: true });
    L.gadget({ id: 'mur', x: 11.6, y: 4.95, at: [11.6, 5.7, 1.1], r: 0.55, name: 'Le mur de briques', verb: 'Mesurer', icon: '🏗️', dur: 1.5,
      text: "Le maçon monte un mur de 5 m de long sur 2 m de haut. Il lui faut 50 briques par mètre carré.",
      ask: [{ q: 'Quelle est l\'aire du mur, en mètres carrés ?', answer: 10, hint: '5 × 2.' }, { q: 'Combien de briques lui faut-il ?', answer: 500, hint: '10 × 50.' }], again: 'Cinq cents briques, posées une à une : un mur bien d\'aplomb.' });
    /* ---------- le camion-benne et son tas de gravier ---------- */
    const BX = 6.2, BY = 12.7;
    L.box(BX, BY, 0.44, 1.2, 0.16, '#1f2937', { top: '#374151' });
    /* le camion-benne : six roues debout, phares, gyrophare */
    for (const wy of [-0.44, 0.22, 0.44]) for (const sx of [-0.2, 0.2]) C.parts.push(makeCylHorizX(X(BX + sx), Y(BY + wy), 0.1, 0.1, 0.07, 10, '#111827', '#9ca3af', { smooth: true }));
    C.parts.push(...[-0.14, 0.14].map(x => makeBallPart(X(BX + x), Y(BY - 0.605), 0.26, 0.028, 6, 4, '#fde047')), makeBallPart(X(BX), Y(BY - 0.45), 0.54, 0.03, 6, 4, '#f97316')); L.box(BX, BY - 0.45, 0.42, 0.3, 0.36, ORANGE, { z: 0.16, top: '#fdba74', ghost: true }); L.cone(BX, BY + 1.0, 0.3, 0.3, '#a8a29e', { n: 10 });
    const benne = L.gadget({ id: 'benne', x: BX, y: BY - 1.15, at: [BX, BY, 1.1], r: 0.55, name: 'Le camion-benne', verb: 'Lever la benne du', icon: '🚚', dur: 3.5,
      text: "Le camion-benne livre le gravier : 3,5 tonnes à chaque voyage.",
      ask: { q: 'Combien de kilogrammes cela fait-il ?', answer: 3500, hint: '1 tonne, c\'est 1 000 kg.' }, sfx: [[60, 2.5, 'sawtooth', 0.04, 0.2]], again: 'La benne se lève, le gravier glisse : trois tonnes et demie d\'un coup.' });
    fxMove(L, benne, [makeBoxPart(-0.21, 0, 0, 0.42, 0.8, 0.26, '#64748b', '#a8a29e', { includeBottom: true })], BX, BY - 0.25, 0.18, u => M4.RX(-0.7 * Math.sin(Math.min(1, u) * Math.PI)));
    fxSpray(L, benne, BX, BY + 0.7, 0.3, 8, ['#a8a29e', '#78716c'], 0.3, 0.1, { dir: 1.57, fan: 0.6, rate: 1.6 });
    /* ---------- les dalles à déplacer : des tours de Hanoï à quatre étages ---------- */
    L.box(10.6, 3.0, 1.9, 0.6, 0.05, '#a16207', { top: '#ca8a04' }); const pile = { fait: false };
    const jeuDalles = L.gadget({ id: 'dalles', x: 10.6, y: 2.2, at: [10.6, 3.0, 0.9], r: 0.55, name: 'Les dalles de béton', verb: 'Déplacer', icon: '🎲', dur: 1.5, bonus: 3,
      text: "Quatre dalles de béton empilées, de la plus grande à la plus petite. Il faut déplacer la pile sur l'emplacement de droite, une dalle à la fois, sans jamais poser une grande sur une petite : elle la briserait.",
      game: { kind: 'hanoi', n: 4, skin: { nom: ['dalle', 'dalles'], fem: true, cols: ['#cbd5e1', '#94a3b8', '#cbd5e1', '#94a3b8'] }, rule: 'Amène les quatre dalles sur l\'emplacement de droite. Touche un emplacement pour prendre la dalle du dessus, puis un autre pour la poser. Jamais une grande sur une petite.' },
      fire: () => { pile.fait = true; }, again: 'Quinze coups au minimum : 2 × 2 × 2 × 2 − 1.' });
    [0.5, 0.42, 0.34, 0.26].forEach((w, k) => L.anim([makeBoxPart(-w / 2, -0.24, 0, w, 0.48, 0.08, k % 2 ? BETON : '#94a3b8', BETON2)], () => (L.atTable(jeuDalles) ? M4.T(0, 0, -50) : M4.T(X(10.6 + (pile.fait ? 0.62 : -0.62)), Y(3.0), 0.055 + k * 0.085))));
    /* ---------- le tas de sable, les palettes, les bidons ---------- */
    L.cone(12.7, 2.4, 0.6, 0.5, '#e7c98a', { n: 14 }); L.prop('barrels', 0.9, 5.6); L.prop('barrels', 13.2, 9.4, 1.57);
    for (const [x, y] of [[5.6, 8.6], [12.9, 7.0], [0.9, 8.4]]) { L.box(x, y, 0.5, 0.4, 0.06, '#a16207', { top: '#ca8a04' }); L.box(x, y, 0.44, 0.34, 0.22, '#b45309', { z: 0.06, top: '#c2410c', ghost: true }); }
    for (const [x, y] of [[0.5, 0.5], [13.5, 0.5], [0.5, 13.5], [13.5, 13.5], [4.4, 0.5], [9.6, 0.5]]) plot(x, y);
    L.fence([[6.2, 0.3], [0.3, 0.3], [0.3, 13.7], [13.7, 13.7], [13.7, 0.3], [7.8, 0.3]], { h: 0.34, col: '#f59e0b', step: 0.67 });   /* la palissade du chantier */
    for (const [x, y, a2] of [[9.0, 5.0, 0.3], [1.2, 9.6, 1.2], [10.4, 12.6, 0]]) for (let k = 0; k < 4; k++) L.put([makeRodPart([-0.5, 0, 0.02], [0.5, 0, 0.02], 0.014, '#b45309')], x + k * 0.05 * Math.sin(a2), y + k * 0.05 * Math.cos(a2), a2);   /* des fers à béton */
    /* ---------- cinq casques oubliés ---------- */
    [[0.7, 6.8], [13.3, 7.9], [6.5, 9.4], [5.6, 13.5], [13.2, 0.9]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'casque' + i, group: 'casques', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les casques oubliés' : 'Un casque oublié', verb: 'Ramasser', icon: '⛑️',
        done: 'Cinq casques de 350 g rapportés au bureau : 1,75 kg de sécurité.' });
      fxItem(L, q, [makeDomePart(0, 0, 0.02, 0.09, 0.09, 0.09, 8, 4, [JAUNE, '#f8fafc', ORANGE, JAUNE, '#60a5fa'][i], { closeBottom: true })]);
    });
    /* ---------- les gens du chantier ---------- */
    L.cast(6.2, 6.6, 'Un coffreur', 'ouvrier', "« Un cube de béton d'un mètre d'arête pèse 2,4 tonnes. Deux cubes : 4,8 tonnes. La grue n'en lève qu'un à la fois ! »");
    L.cast(3.6, 2.2, 'Une architecte', 'ingenieure', "« Mon autre plan est à l'échelle 1/50 : 2 cm sur le papier, c'est 1 m en vrai. »");
    L.cast(12.6, 4.2, 'Un carreleur', 'ouvrier', "« Une pièce de 4 m sur 3 m : 12 m². Avec des carreaux de 0,25 m², il m'en faut 48. »");
    L.spot(7, 3.2, 0.9, '🏗️', "L'entrée du chantier", 'Casque obligatoire ! Le terrain est un carré de 70 m de côté : 4 900 m².');
    L.course(9.4, 0.9, 'Le conducteur de travaux', 'ingenieure');
    L.chase(1, 8, 'Boulon le chapardeur', { col: ORANGE, col2: '#1f2937', boast: 'J\'ai serré un écrou à la main. Il s\'est desserré.' });
    L.spawn(7, 0.8);
    L.dress({ mix: [['tas', 3, '#d6c7a1'], ['tas', 2, '#9ca3af'], ['tubes', 2, '#94a3b8'], ['tubes', 1, '#b45309'], ['touret', 2], ['futs', 1, '#f59e0b', '#2563eb'], ['pneus', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['gravats', 3, ['#a8a29e', '#d6d3d1', '#b45309']], ['caillou', 3, ['#a8a29e', '#8d877c']], ['brindille', 1, ['#92400e']], ['touffe', 1, ['#a3b86c']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "L'équerre du chantier", piece: "l'équerre de maçon",
    intro: "Bienvenue sur le chantier ! Pas de rues : de la terre, des engins, un immeuble qui pousse. L'origine du repère est dans le coin du terrain, et 1 carreau = 5 m. L'équerre de maçon du Compas d'Or, qui servait à tracer les angles de l'immeuble, a disparu du bureau de chantier. Interroge les ouvriers, et essaie tout : la nacelle de la grue, la pelleteuse, les dalles !",
    steps: [
      { lvl: '5e', title: 'La cheffe de chantier', at: [7, 2], who: { id: 'cheffechantier', name: 'La cheffe de chantier', look: 'ingenieure', off: [-0.6, 0.3] },
        clue: "La cheffe de chantier t'attend à l'entrée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : entre les plots orange.",
        found: "« L'équerre de maçon a disparu ! Le grutier voit tout de là-haut. Son abscisse est le périmètre d'un carré de 3 m de côté ; son ordonnée, l'aire de ce même carré. »" },
      { lvl: '5e', title: 'Le grutier', at: [12, 9], who: { id: 'grutier', name: 'Le grutier', look: 'ouvrier', off: [0.5, -0.3] },
        clue: "Le grutier. Son abscisse : le périmètre, en mètres, d'un carré de 3 m de côté. Son ordonnée : l'aire, en mètres carrés, de ce même carré.",
        hint: "Périmètre : 4 × 3 = 12 m. Aire : 3 × 3 = 9 m². Le point (12 ; 9).",
        found: "« Une petite bête masquée, qui a filé derrière l'immeuble ! Le maçon y travaille. Son abscisse est le volume, en mètres cubes, d'un cube de 2 m d'arête ; son ordonnée, l'aire d'un triangle de base 6 m et de hauteur 4 m. »",
        proof: [['pt', [12, 9], '(12 ; 9)']] },
      { lvl: '5e', title: 'Le maçon', at: [8, 12], who: { id: 'macon', name: 'Le maçon', look: 'ouvrier', off: [0.5, 0.3] },
        clue: "Le maçon. Son abscisse : le volume, en mètres cubes, d'un cube de 2 m d'arête. Son ordonnée : l'aire, en mètres carrés, d'un triangle de base 6 m et de hauteur 4 m.",
        hint: "Volume du cube : 2 × 2 × 2 = 8 m³. Aire du triangle : 6 × 4 ÷ 2 = 12 m². Le point (8 ; 12).",
        found: "« Elle a renversé mon seau de mortier ! Et le chien de l'électricien a pris peur. L'électricien est au point (4 ; 3). »",
        quiz: { q: 'Quel est le volume d\'un pavé droit de 5 m de long, 2 m de large et 3 m de haut ?', opts: ['30 m³', '10 m³', '31 m³', '62 m³'], ok: 0, why: 'Volume = longueur × largeur × hauteur = 5 × 2 × 3 = 30 m³.' },
        proof: [['pt', [8, 12], '(8 ; 12)']] },
      { lvl: '5e', title: "Le chien de l'électricien", at: [4, 3], who: { id: 'livr', name: "L'électricien", look: 'mecano', off: [0.5, 0.3] },
        deliver: { item: { name: "le chien de l'électricien", kind: 'dog', col: '#facc15', col2: '#1f2937' }, spots: [[8, 6], [6, 5], [8, 3]],
          wrong: p => `« Ce n'est pas Fusible ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse et son ordonnée sont le double des miennes, 4 et 3. »` },
        clue: "L'électricien est au point (4 ; 3). Il te montre son plan : « Tout y est deux fois plus petit qu'en vrai. L'abscisse et l'ordonnée de mon chien sont le double des miennes. » Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le double de 4 est 8, le double de 3 est 6. Le point (8 ; 6).",
        found: "« Fusible ! » Il était en (8 ; 6), devant l'échafaudage. « Il regarde vers la fouille… Le voleur : abscisse, le volume en mètres cubes d'un pavé de 1 m sur 1 m sur 2 m ; ordonnée, l'aire d'un rectangle de 8 m sur 1,5 m. »",
        proof: [['seg', [0, 0], [8, 6], 1], ['pt', [4, 3], ''], ['pt', [8, 6], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [2, 12], who: { id: 'ratonpave', ...THIEF('Le Raton Pavé', '#6b7280', '#f8fafc'), off: [0.5, -0.3] },
        clue: "Le voleur. Son abscisse : le volume, en mètres cubes, d'un pavé droit de 1 m sur 1 m sur 2 m. Son ordonnée : l'aire, en mètres carrés, d'un rectangle de 8 m sur 1,5 m.",
        hint: "1 × 1 × 2 = 2 m³. Et 8 × 1,5 = 12 m². Le point (2 ; 12), au fond de la fouille.",
        found: "Le Raton Pavé, au fond de la fouille ! « Je voulais vérifier que mon terrier avait des coins bien droits. Il est rond. Tiens, ton équerre. »",
        proof: [['pt', [2, 12], '(2 ; 12)']] }
    ]
  }
};
