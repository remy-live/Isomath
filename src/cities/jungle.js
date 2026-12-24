/* La jungle — une vraie forêt, sans rues : une rivière qui serpente, un pont de lianes et un gué, des sentiers de terre entre des arbres serrés,
   le campement des explorateurs, la cabane dans l'arbre, la clairière des singes, et au fond le temple perdu (on y entre).
   Repère : l'origine O est au cœur de la forêt ; 1 carreau = 50 m ; coordonnées de −8 à 8 (nombres relatifs).
   Dix manipulations : pirogue, tyrolienne, liane au-dessus des crocodiles, tam-tam, feu de camp, coffre, crocodile, arc-en-ciel de la cascade,
   dalle gravée (ouvre le caveau), régimes de bananes à ramasser. Thèmes (5e) : relatifs, déplacement, échelle, symétrie centrale, milieu, opposé. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const TERRE = '#b99a6b', FORET = '#86b56a';
const RIVIERE = [[-8, 2.5], [-4.5, 1], [-1.5, 2.6], [2, 0.2], [5, 1.6], [8, -0.6]];
const SENTIERS = [
  [[-6, -8], [-5.5, -5], [-3.6, -2.2], [-2.46, 0.78]], [[-3.54, 2.82], [-3.2, 4.3], [-0.5, 4.9], [3, 4.2]],
  [[-3.6, -2.2], [0.4, -2.6], [3.99, -0.14]], [[3.01, 1.94], [3, 4.2]], [[0.4, -2.6], [2.4, -3.2], [3.2, -4.6], [5.4, -4.4]], [[3, 4.2], [5.6, 2.6]]
];
/* là où aucun arbre ne pousse : [x, y, rayon] — les lieux, les points de l'enquête, les manipulations */
const CLAIR = [[3, 6, 2.3], [0.8, -4.3, 1.5], [5.6, -5.2, 1.3], [-5.6, -2.6, 1.0], [2.6, -6.2, 1.7], [-6.3, 6.6, 1.7], [-2.2, 6.4, 1.1], [-0.7, 6.9, 1.6], [6.5, -1.4, 1.3], [5.6, 2.8, 1.1],
  [-5, -4, 0.9], [0, -3, 0.9], [3, -1, 0.9], [-3, 4, 0.9], [3, -4, 0.9], [-3, -4, 0.9], [4, -3, 0.9], [3, 3, 0.9], [-5, 4, 0.9], [-2, 0, 0.9], [-6, -7.4, 1.0],
  [-5.9, -3.6, 0.8], [2.0, -4.0, 0.8], [-0.5, -4.3, 0.8], [-0.2, 0.2, 0.9], [-5.6, 3.0, 0.9], [5.9, -0.75, 0.8], [7.1, 1.35, 0.8], [-5.2, 5.0, 0.9], [-0.7, 5.75, 0.8], [5.5, -2.0, 0.8],
  [-7.0, -6.0, 0.6], [-1.3, -5.7, 0.6], [6.9, 5.6, 0.6], [-6.4, 0.3, 0.6]];

export default {
  id: 'jungle',
  label: 'La jungle', icon: '🌴', meta: '1 carreau = 50 m • origine au cœur de la forêt', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('jungle', { leaves: 14, crowd: ['exploratrice', 'guide', 'tourist', 'botaniste', 'archeologue', 'pecheur', 'tourist'], half: 8, ground: FORET, seed: 283, walkers: 7 });
    const X = L.X, Y = L.Y;
    /* ---------- la rivière, le ruisseau de la cascade, les sentiers ---------- */
    for (const s of SENTIERS) L.path(s, 0.6, TERRE);
    L.river(RIVIERE, 1.5); L.river([[-6.3, 5.9], [-6.6, 3.9], [-7.1, 2.3]], 0.55);
    L.bridge(-3, 1.8, 2.36, 0.62, 2.0607, '#a3b18a');   /* le pont de lianes */
    L.ford(3.5, 0.9, 2.4, 0.74, 2.007);   /* le gué : cinq pierres plates */
    for (let k = -2; k <= 2; k++) C.parts.push(makeCylPart(X(3.5 + Math.cos(2.007) * k * 0.46), Y(0.9 + Math.sin(2.007) * k * 0.46), 0.004, 0.2, 0.035, 9, '#a8a29e', '#d6d3d1'));
    L.poi('Le pont de lianes', -3, 1.8, 0.6, 'Le pont de lianes : des planches nouées par des lianes, au-dessus de la rivière.');
    L.poi('Le gué', 3.5, 0.9, 0.4, 'Le gué : cinq pierres plates pour traverser la rivière à pied sec.');
    L.look(3.9, -0.5, 0.5, 'Le gué', 'Le gué : cinq pierres plates, posées à intervalles réguliers. La rivière fait 75 m de large à cet endroit.');
    /* ---------- le temple perdu (on y entre), le caveau fermé par une dalle gravée ---------- */
    L.lm('temple', 3, 6, Math.PI, 'Le temple perdu', { s: 1.7, at: [3, 4], text: "Le temple perdu : une pyramide de cinq degrés, un escalier sur la façade, un sanctuaire au sommet. La porte est au pied de l'escalier." });
    L.passage(3, 4.25, 'Le temple perdu', 'temple', "La porte du temple est bloquée par des racines. L'exploratrice saura l'ouvrir quand tu auras retrouvé le miroir de visée.");
    for (const [x0, y0, x1, y1] of [[-1.6, 6.2, -1.1, 6.2], [-0.3, 6.2, 0.2, 6.2], [-1.6, 6.2, -1.6, 7.6], [0.2, 6.2, 0.2, 7.6], [-1.6, 7.6, 0.2, 7.6]]) L.wall(x0, y0, x1, y1, { h: 0.55, t: 0.18, col: '#a8a29e', top: '#78716c' });
    const dalleGate = L.gate(-0.7, 6.2, 0.8, 0.3);
    const dalle = L.gadget({ id: 'dalle', x: -0.7, y: 5.7, at: [-0.7, 6.2, 0.95], r: 0.5, name: 'La dalle gravée', verb: 'Déchiffrer', icon: '🗿', dur: 2.4, gate: dalleGate,
      text: "Une dalle de pierre ferme un petit caveau. Cinq cases y sont gravées : 2, 4, 8, 16, et la dernière est effacée. Chaque nombre est le double du précédent.",
      ask: { q: 'Quel nombre faut-il graver dans la dernière case ?', answer: 32, hint: 'Double le dernier nombre connu : 16 × 2.' }, again: 'La dalle est descendue dans le sol : le caveau est ouvert.' });
    fxMove(L, dalle, [makeBoxPart(-0.3, -0.07, 0, 0.6, 0.14, 0.5, '#78716c', '#57534e'), ...[0, 1, 2, 3, 4].map(k => makeBoxPart(-0.255 + k * 0.11, -0.085, 0.28, 0.07, 0.02, 0.08, '#facc15', '#facc15'))], -0.7, 6.2, 0, u => M4.T(0, 0, dalleGate.open ? -0.49 * (dalle.t < 0 ? 1 : u) : 0));   /* plus étroite et plus basse que le mur du caveau : aucune face en commun */
    L.cyl(-0.7, 7.0, 0.16, 0.2, '#78716c', { top: '#a8a29e' }); L.dome(-0.7, 7.0, 0.11, 0.2, '#facc15', { z: 0.2, ghost: true });
    L.look(-0.7, 6.6, 0.45, "L'idole d'or", "Dans le caveau, une idole d'or sur son socle. Elle pèse 4 kg, et l'or vaut cher : c'est un trésor.",
      { q: 'Combien de grammes pèse l\'idole ?', answer: 4000, hint: '1 kg = 1 000 g.' });
    /* ---------- le campement, le feu, le coffre ---------- */
    L.lm('campement', 0.8, -4.3, 0, 'Le campement', { s: 1.3, at: [0, -3], text: 'Le campement des explorateurs : une grande tente, des caisses de matériel.' });
    L.cyl(2.0, -4.0, 0.2, 0.05, '#78716c', { top: '#44403c' });
    const feu = L.gadget({ id: 'feu', x: 2.0, y: -3.4, at: [2.0, -4.0, 0.7], r: 0.5, name: 'Le feu de camp', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: 'Le foyer du campement, entouré de pierres. Pour tenir toute la nuit, il faut ajouter 3 bûches par heure. La nuit dure 8 heures.',
      ask: { q: 'Combien de bûches faut-il pour toute la nuit ?', answer: 24, hint: '3 bûches chaque heure, pendant 8 heures.' }, again: 'Le feu s\'allume ou s\'éteint.' });
    fxFlames(L, feu, 2.0, -4.0, 0.05, 4, 0.06, 0.3);
    L.box(-0.5, -4.3, 0.44, 0.3, 0.22, '#92400e', { top: '#b45309' });
    const coffre = L.gadget({ id: 'coffre', x: -0.5, y: -3.7, at: [-0.5, -4.3, 0.75], r: 0.5, name: "Le coffre de l'exploratrice", verb: 'Ouvrir', icon: '🔧', dur: 3,
      text: "Le coffre de l'exploratrice, fermé par un cadenas à code. Sur l'étiquette : « Mon code est le plus grand multiple de 7 qui reste plus petit que 50. »",
      ask: { q: 'Quel est le code du cadenas ?', answer: 49, hint: 'Récite la table de 7 : 35, 42, … et arrête-toi avant 50.' }, again: 'Dans le coffre : une boussole, une carte et une longue-vue.' });
    fxMove(L, coffre, [makeBoxPart(-0.22, -0.15, 0, 0.44, 0.3, 0.05, '#78350f', '#b45309', { includeBottom: true })], -0.5, -4.45, 0.22, u => M4.RX(-Math.sin(u * Math.PI) * 1.2));
    fxShow(L, coffre, [makeCylPart(0, 0, 0, 0.07, 0.02, 10, '#facc15', '#fef3c7', { closeBottom: true })], -0.5, -4.3, 0.24, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.25));
    /* ---------- le totem et le tam-tam ---------- */
    L.lm('totem', -5.6, -2.6, 0, 'Le totem', { at: [-6, -3], text: 'Un totem : quatre visages peints empilés, rouge, jaune, vert et bleu.' });
    const tam = L.gadget({ id: 'tamtam', x: -5.3, y: -3.6, at: [-5.9, -3.6, 0.7], r: 0.5, name: 'Le tam-tam', verb: 'Frapper', icon: '🥁', dur: 1.8,
      text: 'Un tam-tam au pied du totem. Pour appeler le village, on frappe 5 séries de 3 coups.',
      ask: { q: 'Combien de coups frappe-t-on en tout ?', answer: 15, hint: '5 séries de 3 coups.' }, again: 'Boum-boum-boum… L\'écho répond dans la forêt.',
      sfx: [[110, 0.2, 'sine', 0.11, 0], [110, 0.2, 'sine', 0.11, 0.22], [147, 0.3, 'sine', 0.11, 0.44]] });
    L.solidCirc(-5.9, -3.6, 0.2);
    fxMove(L, tam, [makeCylPart(0, 0, 0, 0.19, 0.26, 12, '#92400e', '#fde68a'), makeCylPart(0, 0, 0.1, 0.2, 0.04, 12, '#dc2626', '#dc2626')], -5.9, -3.6, 0, u => M4.S(1, 1, 1 + (u > 0 ? 0.14 * Math.abs(Math.sin(u * 3 * Math.PI)) : 0)));
    /* ---------- la cabane dans l'arbre et la tyrolienne, qui passe au-dessus de la rivière ---------- */
    L.lm('cabanearbre', 5.6, -5.2, 0, "La cabane dans l'arbre", { s: 1.4, at: [6, -5], text: "La cabane dans l'arbre : une plate-forme, une petite cabane, une échelle. Un câble en part : la tyrolienne." });
    const CA = [5.6, -5.0, 1.55], CB = [5.6, 3.0, 0.75];   /* 8 carreaux de câble : 400 m */
    L.rod(CA, CB, 0.008, '#334155'); L.cyl(5.6, 3.0, 0.05, 0.8, '#78350f');
    const tyroAt = u => {   /* on grimpe à l'échelle, on glisse le long du câble, on se laisse tomber à l'arrivée */
      if (u < 0.2) { const k = u / 0.2; return [5.6 + 0.5 * (1 - k), -4.3 + (-5.0 + 4.3) * k, k * (CA[2] - 0.44), -1.57]; }
      if (u < 0.9) { const k = (u - 0.2) / 0.7, e = k * k * (3 - 2 * k); return [5.6, CA[1] + (CB[1] - 0.35 - CA[1]) * e, CA[2] + (CB[2] - CA[2]) * e - 0.44, 1.57]; }
      const k = (u - 0.9) / 0.1; return [5.6, CB[1] - 0.35, (CB[2] - 0.44) * (1 - k), 1.57];
    };
    const tyro = L.gadget({ id: 'tyrolienne', x: 6.1, y: -4.3, at: [5.6, -5.2, 2.4], name: 'La tyrolienne', verb: "S'élancer", icon: '🧗', dur: 8,
      text: "La tyrolienne part de la cabane et file au-dessus de la rivière jusqu'à l'autre rive. Le câble mesure 400 m ; on y glisse à 8 mètres par seconde.",
      ask: { q: 'Combien de secondes dure la descente ?', answer: 50, hint: 'Chaque seconde, on avance de 8 m. Combien de fois 8 m dans 400 m ?' },
      ride: { dur: 8, pose: 'hang', at: u => { const q = tyroAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Te voilà sur l\'autre rive : 400 m de câble, et la rivière est derrière toi.' });
    L.anim([makeBoxPart(-0.04, -0.05, -0.02, 0.08, 0.1, 0.06, '#475569', '#94a3b8', { includeBottom: true }), makeRodPart([0, 0, -0.02], [0, 0, -0.1], 0.006, '#1f2937')], () => {
      const q = GAD.ride === tyro ? tyroAt(Math.min(0.9, Math.max(0.2, tyro.t / 8))) : tyroAt(0.2); return M4.T(X(5.6), Y(q[1]), q[2] + 0.44);
    });
    /* ---------- la liane, au-dessus du banc de sable des crocodiles ---------- */
    L.disc(6.5, -1.4, 0.95, '#e7d7a8'); L.animals('crocodile', 6.5, -1.4, 2, { r: 0.45, speed: 0.12 });
    const croco = L.gadget({ id: 'crocodile', x: 5.5, y: -2.0, at: [6.5, -1.4, 0.6], r: 0.55, name: 'Les crocodiles', verb: 'Lancer un poisson', icon: '🐊', dur: 2.2,
      text: 'Deux crocodiles se chauffent sur le banc de sable. Un crocodile a 66 dents : 34 en haut, les autres en bas.',
      ask: { q: 'Combien de dents a-t-il en bas ?', answer: 32, hint: 'Enlève les 34 dents du haut des 66 dents.' }, again: 'Clac ! Le poisson a disparu en une bouchée.' });
    fxShow(L, croco, [makeBoxPart(-0.06, -0.025, 0, 0.12, 0.05, 0.03, '#94a3b8', '#e2e8f0', { includeBottom: true })], 5.5, -2.0, 0.3, u => M4.mul(M4.T(u * 1.0, u * 0.6, Math.sin(u * Math.PI) * 0.7), M4.RZ(u * 9)));
    fxSpray(L, croco, 6.5, -1.4, 0.05, 8, ['#e7d7a8', '#d6c48f'], 0.5, 0.25, { rate: 1.5 });
    const PIV = [6.5, 0.3, 2.3], LR = 1.6, DIR = [0.496, 0.868], TH = 0.86;
    L.cyl(6.9, -0.05, 0.1, 2.3, '#6b4a34', { n: 8 }); L.rod([6.9, -0.05, 2.25], [PIV[0], PIV[1], PIV[2]], 0.04, '#6b4a34'); L.dome(6.9, -0.05, 0.55, 0.5, '#3f9142', { z: 2.2, ghost: true });
    const hang = th => [PIV[0] + DIR[0] * LR * Math.sin(th), PIV[1] + DIR[1] * LR * Math.sin(th), PIV[2] - LR * Math.cos(th)];
    const lianeAt = u => {
      const yaw = Math.atan2(DIR[1], DIR[0]), a = hang(-TH), b = hang(TH);
      if (u < 0.15) { const k = u / 0.15; return [a[0], a[1], (a[2] - 0.44) * k + 0.2 * Math.sin(k * Math.PI), yaw]; }
      if (u < 0.85) { const p = hang(-TH * Math.cos((u - 0.15) / 0.7 * Math.PI)); return [p[0], p[1], p[2] - 0.44, yaw]; }
      const k = (u - 0.85) / 0.15; return [b[0], b[1], (b[2] - 0.44) * (1 - k), yaw];
    };
    const liane = L.gadget({ id: 'liane', x: 5.9, y: -0.75, at: [6.5, 0.3, 1.5], r: 0.55, name: 'La liane', verb: 'Se balancer', icon: '🌿', dur: 4.5,
      text: "Une longue liane pend d'une grosse branche, juste au-dessus de la rivière et des crocodiles. D'un élan, on passe d'une rive à l'autre : 120 m en 6 secondes.",
      ask: { q: 'Quelle distance parcourt-on en 1 seconde, en mètres ?', answer: 20, hint: 'Partage 120 m en 6 parts égales.' },
      ride: { dur: 4.5, pose: 'hang', at: u => { const q = lianeAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Les crocodiles n\'ont eu que le vent de ton passage. Pour revenir : le gué ou le pont de lianes.' });
    L.anim([makeRodPart([0, 0, 0], [0, 0, -LR], 0.014, '#4d7c0f')], t => {
      const u = GAD.ride === liane ? liane.t / 4.5 : -1, th = u >= 0.15 && u < 0.85 ? -TH * Math.cos((u - 0.15) / 0.7 * Math.PI) : u >= 0.85 ? TH * (1 - (u - 0.85) / 0.15) : -TH + 0.06 * Math.sin(t * 1.3);
      return M4.mul(M4.T(X(PIV[0]), Y(PIV[1]), PIV[2]), M4.RZ(Math.atan2(DIR[1], DIR[0])), M4.RY(-th));
    });
    /* ---------- la pirogue : elle remonte la rivière, passe sous le pont de lianes, accoste plus haut ---------- */
    const EAU = [[0.5, 1.23], [-1.5, 2.6], [-4.5, 1], [-6.0, 1.65]], QUAI = [-0.2, 0.2], RIVE = [-5.6, 3.0];
    L.box(0.1, 0.55, 0.5, 0.3, 0.04, '#b08968', { ang: 0.97, ghost: true }); L.box(-5.75, 2.5, 0.5, 0.3, 0.04, '#b08968', { ang: 1.2, ghost: true });
    const pirogueAt = u => {
      if (u < 0.1) { const k = u / 0.1; return [QUAI[0] + (EAU[0][0] - QUAI[0]) * k, QUAI[1] + (EAU[0][1] - QUAI[1]) * k, 0.06 * k + 0.3 * Math.sin(k * Math.PI), 1]; }
      if (u < 0.9) { const q = polyAt(EAU, (u - 0.1) / 0.8); return [q[0], q[1], 0.06, q[2]]; }
      const k = (u - 0.9) / 0.1, e = EAU[EAU.length - 1]; return [e[0] + (RIVE[0] - e[0]) * k, e[1] + (RIVE[1] - e[1]) * k, 0.06 * (1 - k) + 0.3 * Math.sin(k * Math.PI), 1.2];
    };
    const pirogue = L.gadget({ id: 'pirogue', x: QUAI[0], y: QUAI[1], at: [0.5, 1.23, 0.7], r: 0.6, name: 'La pirogue', verb: 'Embarquer', icon: '🛶', dur: 11,
      text: "Une pirogue creusée dans un tronc est amarrée au petit ponton. À la pagaie, on remonte la rivière de 300 m en 5 minutes.",
      ask: { q: 'À cette allure, quelle distance remonte-t-on en 1 heure, en mètres ?', answer: 3600, hint: 'Une heure, c\'est 12 fois 5 minutes : 12 fois 300 m.' },
      ride: { dur: 11, at: u => { const q = pirogueAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Tu as remonté la rivière et accosté sur l\'autre rive, près de la cascade.' });
    L.anim([makeBoxPart(-0.42, -0.11, 0, 0.84, 0.22, 0.07, '#7c4a21', '#a16207', { includeBottom: true }), makeBoxPart(-0.5, -0.07, 0.02, 0.1, 0.14, 0.07, '#7c4a21', '#7c4a21', { includeBottom: true }), makeBoxPart(0.4, -0.07, 0.02, 0.1, 0.14, 0.07, '#7c4a21', '#7c4a21', { includeBottom: true })], t => {
      const q = polyAt(EAU, GAD.ride === pirogue ? (pirogue.t / 11 - 0.1) / 0.8 : 0); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0.012 + 0.008 * Math.sin(t * 2)), M4.RZ(q[2]));
    });
    /* ---------- la cascade et son arc-en-ciel ---------- */
    L.lm('cascade', -6.3, 6.6, Math.PI, 'La cascade', { s: 1.5, at: [-6, 6], text: "La cascade : l'eau tombe d'une falaise dans un bassin, puis file en ruisseau vers la rivière." });
    const arc = L.gadget({ id: 'arcenciel', x: -5.2, y: 5.0, at: [-6.3, 6.0, 1.6], r: 0.6, name: 'La cascade', verb: 'Regarder à travers les gouttes', icon: '🌈', toggle: true, dur: 1,
      text: "La cascade tombe de 24 m, en 3 paliers de même hauteur. Quand on se place au bon endroit, le soleil dessine un arc-en-ciel dans les gouttes.",
      ask: { q: 'Quelle est la hauteur d\'un palier, en mètres ?', answer: 8, hint: 'Partage 24 m en 3 parts égales.' }, again: 'L\'arc-en-ciel apparaît ou s\'efface : un demi-cercle de couleurs.' });
    ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'].forEach((col, i) => {
      const r = 1.5 - i * 0.07, parts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI, b = (k + 1) / 14 * Math.PI; parts.push(makeRodPart([Math.cos(a) * r, 0, Math.sin(a) * r], [Math.cos(b) * r, 0, Math.sin(b) * r], 0.03, col)); }
      L.anim(parts, () => { const u = gadgetU(arc); return u > 0 ? M4.mul(M4.T(X(-5.6), Y(5.7), 0), M4.RZ(-0.6), M4.S(u, 1, u)) : M4.S(0); });
    });
    /* ---------- la hutte, la clairière des singes, les régimes de bananes ---------- */
    L.lm('hutte', -2.2, 6.4, Math.PI, 'La hutte du chaman', { s: 1.3, at: [-2, 6], text: 'La hutte du chaman : des murs de terre, un grand toit de palmes.' });
    L.lm('clairiere', 2.6, -6.2, 0, 'La clairière des singes', { s: 1.5, at: [3, -6], text: 'La clairière des singes : de l\'herbe rase, deux rochers, une souche.' }); L.animals('singe', 2.6, -6.2, 3, { r: 0.55, speed: 0.4 });
    [[-7.0, -6.0], [-1.3, -5.7], [6.9, 5.6], [-6.4, 0.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'banane' + i, group: 'bananes', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les régimes de bananes' : 'Un régime de bananes', verb: 'Cueillir', icon: '🍌',
        done: 'Quatre régimes de 12 bananes : 48 bananes pour les 3 singes de la clairière. Cela fait 16 bananes chacun, sans dispute !' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.03, 0.05, 0.12, 0.06, 0.05, '#facc15', '#fde047', { includeBottom: true }), makeBoxPart(-0.05, -0.02, 0.0, 0.1, 0.04, 0.05, '#eab308', '#facc15', { includeBottom: true }), makeBoxPart(-0.01, -0.01, 0.1, 0.02, 0.02, 0.05, '#4d7c0f', '#4d7c0f')]);
    });
    /* ---------- la forêt : des arbres serrés partout, sauf sur les sentiers, au bord de l'eau et autour des lieux ---------- */
    L.scatter(0.7, (x, y) => SENTIERS.every(s => L.far(s, x, y) > 0.62) && L.far(RIVIERE, x, y) > 1.15 && L.far([[-6.3, 5.9], [-6.6, 3.9], [-7.1, 2.3]], x, y) > 0.7 && L.far([CA, CB], x, y) > 0.5 && CLAIR.every(c => Math.hypot(c[0] - x, c[1] - y) > c[2]),
      (x, y, i) => (i % 4 === 1 ? L.prop('palm', x, y) : L.prop('tree', x, y, i % 5 === 3 ? 'pine' : 'round', ['#3f9142', '#2f7d3a', '#58a84f', '#4c9a48'][i % 4])));
    L.animals('perroquet', -1, -1, 2, { r: 2.4, speed: 0.9, z: 1.9 }); L.animals('perroquet', 0, 3.6, 1, { r: 1.3, speed: 0.8, z: 1.9 });   /* au-dessus des arbres, à l'écart du temple et de la cabane */
    /* ---------- les gens de la forêt ---------- */
    L.cast(1.9, -2.3, 'Un porteur', 'ouvrier', "« Nous sommes 6 porteurs et chacun porte 15 kg : 90 kg de matériel pour le campement. »");
    L.cast(-1.5, -0.7, 'Le garde de la réserve', 'guide', "« Le pont de lianes fait 120 m de long. Pas plus de 2 personnes à la fois, s'il te plaît ! »");
    L.cast(4.6, -4.0, 'La botaniste', 'botaniste', "« Un bambou pousse de 4 cm par jour. En une semaine, il a grandi de 28 cm ! »");
    L.cast(4.2, 3.8, "L'archéologue", 'archeologue', "« Le temple a cinq degrés de 3 marches chacun : 15 marches à gravir jusqu'au sanctuaire. »");
    L.cast(-4.2, 5.7, 'Le pêcheur de la cascade', 'pecheur', "« La cascade débite 3 litres par seconde. En une minute, cela fait 180 litres ! »");
    L.spot(3, 6, 2.5, '🏛️', 'Au sommet du temple', 'Cinq degrés de 3 marches chacun : 15 marches à gravir.');
    L.spot(-3, 1.8, 0.7, '🌿', 'Le pont de lianes', 'Sur la carte, le pont mesure un peu plus de 2 carreaux : environ 120 m, puisque 1 carreau = 50 m.');
    /* ---------- la course d'orientation de la jungle, et Ouistiti, le chat chapardeur du campement ---------- */
    L.course(-6, -5, 'La monitrice d\'orientation', 'exploratrice');
    L.chase(0, 4, 'Ouistiti le chapardeur', { col: '#a16207', col2: '#422006', count: 4, boast: 'J\'ai piqué la boussole de l\'expédition.' });
    L.spawn(-6, -7.3);
    L.dress({ mix: [['fougere', 4], ['buisson', 2, '#2f7d3a', '#f43f5e'], ['rocher', 2, '#8a9a8a', '#6f7f6f'], ['tronc', 1], ['termitiere', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['herbier', 3, ['#4f8f4a', '#3f7d3f']], ['fleur', 2, ['#f43f5e', '#f59e0b', '#e879f9']], ['champignon', 1, ['#dc2626', '#f59e0b']], ['touffe', 3, ['#5f9f52', '#4f8f4a']], [null, 2, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le trésor de la jungle', piece: 'le miroir de visée',
    intro: "Bienvenue dans la jungle ! Pas de rues ici : une rivière, des sentiers de terre, un pont de lianes. L'origine du repère est au cœur de la forêt et 1 carreau = 50 m : les coordonnées vont de −8 à 8. Le Chat Liane a volé le miroir de visée du Compas d'Or… Suis les sentiers, et essaie tout ce qui porte une pastille orange : pirogue, tyrolienne, liane !",
    steps: [
      { lvl: '5e', title: "L'exploratrice", at: [-5, -4], who: { id: 'exploratrice', name: "L'exploratrice", look: 'exploratrice', off: [-0.6, 0.25] },
        clue: "Suis le sentier depuis l'entrée de la forêt. L'exploratrice t'attend au point (−5 ; −4).",
        hint: "Abscisse −5, ordonnée −4 : les deux nombres sont négatifs.",
        found: "« Te voilà ! Le Chat Liane a volé le miroir de visée. Rejoins le campement : son abscisse vaut 0, et son ordonnée est la mienne augmentée de 1. »" },
      { lvl: '5e', title: 'Le campement', at: [0, -3], who: { id: 'chefcamp', name: "Le chef d'expédition", look: 'capitaine', off: [-0.55, 0.45] },
        clue: "Le campement est au point d'abscisse 0. Son ordonnée : celle de l'exploratrice, −4, augmentée de 1.",
        hint: "−4 + 1 = −3. L'abscisse 0 : c'est un point de l'axe des ordonnées.",
        found: "« −4 + 1 = −3 : tu es en (0 ; −3). Le voleur a traversé la rivière au gué. Depuis ici, fais ce déplacement : abscisse +3, ordonnée +2. »",
        quiz: { q: 'Sur notre carte, 1 carreau représente 50 m. Quelle distance représentent 6 carreaux ?', opts: ['300 m', '56 m', '600 m', '120 m'], ok: 0, why: '6 × 50 m = 300 m.' },
        proof: [['pt', [-5, -4], ''], ['pt', [0, -3], '(0 ; −3)']] },
      { lvl: '5e', title: 'Le gué', at: [3, -1],
        clue: "Depuis le campement (0 ; −3), fais ce déplacement : abscisse +3, ordonnée +2.",
        hint: "Abscisse : 0 + 3. Ordonnée : −3 + 2.",
        trace: 'pattes', found: "0 + 3 = 3 et −3 + 2 = −1 : te voilà au point (3 ; −1), devant le gué. Des empreintes de pattes sur les pierres… Sur l'autre rive, le chaman agite les bras.",
        proof: [['vec', [0, -3], [3, -3]], ['vec', [3, -3], [3, -1]], ['pt', [0, -3], 'départ'], ['pt', [3, -1], 'arrivée']] },
      { lvl: '5e', title: 'Le chat du chaman', at: [-3, 4], who: { id: 'livr', name: 'Le chaman', look: 'chaman', off: [-0.55, 0.1] },
        deliver: { item: { name: 'le chat du chaman', kind: 'cat', col: '#f59e0b', col2: '#fef3c7' }, spots: [[3, -4], [-3, -4], [4, -3]],
          wrong: p => `« Ce n'est pas Jaguar ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−3 ; 4), par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. »` },
        clue: "Le chaman est sur l'autre rive, au point (−3 ; 4). Son chat Jaguar a eu peur du voleur : il s'est réfugié au symétrique du point (−3 ; 4) par rapport à l'origine O. Trois chats roux se ressemblent : prends le bon (Espace) et ramène-le au chaman, par le gué ou le pont.",
        hint: "Symétrie par rapport à l'origine : l'abscisse −3 devient 3, l'ordonnée 4 devient −4.",
        found: "« Jaguar ! » Il était bien en (3 ; −4), de l'autre côté de la rivière. « Le voleur est passé devant le temple. Cherche au milieu… »",
        proof: [['seg', [-3, 4], [3, -4], 1], ['pt', [0, 0], 'O'], ['pt', [-3, 4], ''], ['pt', [3, -4], 'le bon']] },
      { lvl: '5e', title: 'Devant le temple', at: [3, 3],
        clue: "Le chaman a vu le voleur s'arrêter au milieu du segment qui joint les points (−1 ; 5) et (7 ; 1).",
        hint: "Milieu : (−1 + 7) ÷ 2 pour l'abscisse, (5 + 1) ÷ 2 pour l'ordonnée.",
        trace: 'feuille', found: "((−1 + 7) ÷ 2 ; (5 + 1) ÷ 2) = (3 ; 3). Sur le sentier du temple, une feuille de bananier couverte de griffures : un message !",
        quiz: { q: 'Combien vaut −1 + 7 ?', opts: ['6', '−8', '8', '−6'], ok: 0, why: 'De −1, on avance de 7 : on passe par 0 et on arrive à 6. Puis 6 ÷ 2 = 3, l\'abscisse du milieu.' },
        proof: [['seg', [-1, 5], [7, 1]], ['pt', [-1, 5], ''], ['pt', [7, 1], ''], ['pt', [3, 3], 'milieu']] },
      { lvl: '5e', title: 'Le voleur', at: [-5, 4], who: { id: 'chatliane', ...THIEF('Le Chat Liane', '#4d7c0f', '#fde047'), off: [-0.4, 0.45] },
        clue: "Le message dit : « Mon abscisse est le résultat de −2 − 3. Mon ordonnée est l'opposé de −4. » Trouve la cachette.",
        hint: "−2 − 3 = −5. L'opposé de −4 est 4.",
        found: "Le Chat Liane, perché sur une racine près de la cascade ! « Miaou… −2 − 3 = −5, et l'opposé de −4, c'est 4. Voilà le miroir de visée. » L'exploratrice dégage les racines : la porte du temple perdu est ouverte !",
        proof: [['pt', [-5, 4], '(−5 ; 4)']] }
    ]
  }
};
