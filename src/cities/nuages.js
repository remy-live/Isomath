/* L'île aux nuages — un monde de conte posé dans le ciel : le moulin à vent, la tour des vents et sa girouette, l'arc-en-ciel, les maisons-nuages,
   la fontaine du milieu, les moutons de brume, les ballons captifs, les cerfs-volants.
   Repère : origine dans le coin de l'île, 1 carreau = 2 m, coordonnées de 0 à 14 (3e : fonctions linéaires et affines — image, antécédent, lecture graphique, équations).
   Manipulations : la machine à vent (f(x) = 3x − 2), le graphique du météorologue (g(x) = 0,5x + 2), l'ardoise (tableau de proportionnalité), le moulin (m(x) = 1,5x),
   la tour des vents (t(x) = 20 − 2x), les arrosoirs de pluie (à transvaser), les anneaux d'arc-en-ciel (tours de Hanoï) ; et les plumes d'or à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique, porteEtFenetres } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const PRE = '#bfe6b4', ALLEE = '#f8fafc', BLANC = '#ffffff', BRUME = '#eef6ff', CIEL = '#a9d8ff', BOIS = '#9a6b3f', BOIS2 = '#7a4f2a';
const ARC = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6'];
const F = x => 3 * x - 2, G = x => 0.5 * x + 2, MOUD = x => 1.5 * x;   /* la machine à vent, le graphique, le moulin */

export default {
  id: 'nuages',
  label: "L'île aux nuages", icon: '☁️', meta: "1 carreau = 2 m • origine dans le coin de l'île", yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('nuages', { half: 7, origin: 'coin', ground: PRE, bg: CIEL, seed: 811, walkers: 7, crowd: ['fee', 'astronome', 'meunier', 'kid', 'magicien', 'berger', 'exploratrice'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(811), P = (...parts) => C.parts.push(...parts);
    /* un nuage : quelques boules blanches serrées */
    const nuage = (x, y, z, s, col = BLANC) => [[0, 0, 0, 0.5], [0.42, 0.08, -0.04, 0.36], [-0.4, -0.05, -0.05, 0.34], [0.1, 0.3, -0.06, 0.3], [0.05, -0.28, -0.06, 0.3]].map(([dx, dy, dz, r]) => makeBlobPart(x + dx * s, y + dy * s, z + dz * s, r * s, r * s, r * s * 0.7, 8, 4, col));
    /* ---------- les allées, la place de la fontaine ---------- */
    L.path([[7, 0.4], [7, 5.6]], 0.6, ALLEE); L.path([[7, 8.4], [7.2, 11.2]], 0.5, ALLEE); L.path([[5.6, 7], [3.4, 9.6], [3.0, 10.4]], 0.5, ALLEE); L.path([[8.4, 7], [11.0, 5.0], [11.6, 3.4]], 0.5, ALLEE); L.path([[5.9, 6.2], [4.0, 4.4]], 0.45, ALLEE);
    L.disc(7, 7, 1.45, ALLEE);
    P(makeCylPart(X(7), Y(7), 0, 0.62, 0.2, 14, '#e2e8f0', '#7dd3fc', { smooth: true }), makeCylPart(X(7), Y(7), 0.2, 0.1, 0.5, 8, '#e2e8f0', '#e2e8f0', { smooth: true }), makeCylPart(X(7), Y(7), 0.7, 0.3, 0.06, 10, '#e2e8f0', '#7dd3fc', { smooth: true, closeBottom: true }), makeBallPart(X(7), Y(7), 0.86, 0.1, 7, 4, '#bae6fd'));
    L.anim(Array.from({ length: 6 }, (_, k) => makeBallPart(Math.cos(k * TAU / 6) * 0.22, Math.sin(k * TAU / 6) * 0.22, 0, 0.04, 5, 3, '#e0f2fe')), t => M4.mul(M4.T(X(7), Y(7), 0.86 + 0.12 * Math.abs(Math.sin(t * 2.2))), M4.RZ(t * 0.9)));
    L.solidCirc(7, 7, 0.64); L.poi('La fontaine des averses', 7, 7, 1.2, "La fontaine des averses : c'est d'ici que part la pluie qui tombe sur la terre, tout en bas.");
    /* ---------- les nuages au bord de l'île, et ceux qui passent au-dessus ---------- */
    for (let k = 0; k < 11; k++) { const u = k * 1.38 + 0.2, s = 0.75 + rnd() * 0.3; P(...nuage(X(14.15), Y(u), 0.1, s, BRUME), ...nuage(X(14 - u), Y(14.15), 0.1, s, BRUME)); }   /* sur les deux bords du fond : devant, les graduations des axes restent lisibles */
    for (const [x, y, z, s, v] of [[2.5, 12.5, 3.9, 0.8, 0.11], [11.5, 12, 4.2, 0.9, -0.08]]) L.anim(nuage(0, 0, 0, s), t => M4.T(X(x) + Math.sin(t * v) * 2.4, Y(y) + Math.cos(t * v * 0.7) * 1.2, z));
    /* ---------- le moulin à vent : tour blanche, toit bleu, quatre ailes qui tournent ---------- */
    const [wx, wy] = [3.0, 11.4];
    P(makeCylPart(X(wx), Y(wy), 0, 0.68, 1.7, 14, '#f8fafc', '#f8fafc', { smooth: true }), makeBlobPart(X(wx), Y(wy), 0.1, 0.78, 0.78, 0.16, 12, 3, '#e2e8f0'), makeConePart(X(wx), Y(wy), 1.68, 0.8, 0.75, 14, '#3b82f6', { closeBottom: true, smooth: true }), makeBallPart(X(wx), Y(wy), 2.46, 0.06, 6, 4, '#facc15'),
      ...porteEtFenetres(X(wx), Y(wy), 0.68, '#7a4f2a', '#bae6fd'), makeBlobPart(X(wx + 0.47), Y(wy - 0.47), 1.15, 0.1, 0.1, 0.12, 8, 4, '#bae6fd'));
    L.anim([makeCylPart(0, -0.06, -0.07, 0.07, 0.14, 7, BOIS2, BOIS2), ...[0, 1, 2, 3].flatMap(k => { const a = k * TAU / 4, c = Math.cos(a), s = Math.sin(a); return k % 2 ? [makeBoxPart(-0.13, -0.02, s > 0 ? 0.1 : -1.15, 0.26, 0.03, 1.05, '#fef3c7', '#fde68a', { includeBottom: true })] : [makeBoxPart(c > 0 ? 0.1 : -1.15, -0.02, -0.13, 1.05, 0.03, 0.26, '#fef3c7', '#fde68a', { includeBottom: true })]; })],
      t => M4.mul(M4.T(X(wx - 0.56), Y(wy - 0.56), 1.45), M4.mul(M4.RZ(-TAU / 8), M4.RY(t * 1.1))));
    L.solidCirc(wx, wy, 0.74); L.poi('Le moulin à vent', wx, wy, 2.2, "Le moulin à vent : ici, on moud les grêlons pour en faire de la neige. Ses ailes font 4 m de long.");
    L.gadget({ id: 'moulin', x: wx + 1.0, y: wy - 1.0, at: [wx, wy, 1.8], r: 0.55, name: 'Le moulin à vent', verb: 'Faire tourner', icon: '🌬️', dur: 1.6,
      text: "Le moulin moud les grêlons : en x heures, il donne m(x) = 1,5x sacs de neige. C'est une fonction linéaire : la neige est proportionnelle au temps.",
      ask: [{ q: 'Combien de sacs en 6 heures ?', answer: MOUD(6), hint: '1,5 × 6.' }, { q: 'Combien d\'heures faut-il pour 12 sacs ?', answer: 8, hint: '1,5 × x = 12 : on divise 12 par 1,5.' }], again: 'm(x) = 1,5x : on multiplie par 1,5 ; pour revenir en arrière, on divise par 1,5.' });
    /* ---------- la tour des vents : anneaux de couleur, coupole dorée, girouette qui tourne ---------- */
    const [tx, ty] = [7.2, 12.2];
    P(makeCylPart(X(tx), Y(ty), 0, 0.38, 2.4, 12, '#f1f5f9', '#f1f5f9', { smooth: true }), makeBlobPart(X(tx), Y(ty), 0.08, 0.5, 0.5, 0.14, 10, 3, '#cbd5e1'), ...ARC.map((c, k) => makeCylPart(X(tx), Y(ty), 0.45 + k * 0.32, 0.395, 0.07, 12, c, c, { smooth: true })),
      makeCylPart(X(tx), Y(ty), 2.4, 0.5, 0.06, 12, '#e2e8f0', '#e2e8f0', { smooth: true, closeBottom: true }), makeDomePart(X(tx), Y(ty), 2.46, 0.4, 0.4, 0.34, 12, 4, '#facc15', { closeBottom: true }), makeCylPart(X(tx), Y(ty), 2.78, 0.02, 0.4, 5, '#475569', '#475569'),
      ...porteEtFenetres(X(tx), Y(ty), 0.38, '#7a4f2a', '#bae6fd'));
    L.anim([makeBoxPart(-0.34, -0.015, 0, 0.68, 0.03, 0.04, '#dc2626', '#dc2626', { includeBottom: true }), makeConePart(0.42, 0, -0.05, 0.07, 0.14, 4, '#dc2626', { closeBottom: true }), makeBoxPart(-0.42, -0.012, -0.06, 0.16, 0.024, 0.16, '#dc2626', '#dc2626', { includeBottom: true })], t => M4.mul(M4.T(X(tx), Y(ty), 3.12), M4.RZ(Math.sin(t * 0.5) * 1.4 + t * 0.15)));
    L.solidCirc(tx, ty, 0.5); L.poi('La tour des vents', tx, ty, 2.9, 'La tour des vents : dix étages, et tout en haut la girouette qui dit d\'où vient le vent.');
    L.gadget({ id: 'tour', x: tx - 1.0, y: ty - 1.0, at: [tx, ty, 2.6], r: 0.55, name: 'La tour des vents', verb: 'Consulter', icon: '🌡️', dur: 1.5,
      text: "Plus on monte dans la tour, plus il fait froid. À l'étage x, le thermomètre indique t(x) = 20 − 2x degrés.",
      ask: [{ q: 'Quelle température fait-il à l\'étage 7 ?', answer: 6, hint: '20 − 2 × 7 = 20 − 14.' }, { q: 'À quel étage fait-il 0 degré ?', answer: 10, hint: '20 − 2x = 0 : il faut que 2x = 20.' }], again: 't(x) = 20 − 2x : deux degrés de moins à chaque étage.' });
    /* ---------- l'arc-en-ciel : six rubans en arc, les pieds dans deux nuages (on passe dessous) ---------- */
    { const A = [9.4, 13.0], B = [13.2, 9.6], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, R = Math.hypot(B[0] - A[0], B[1] - A[1]) / 2, ux = (B[0] - A[0]) / (2 * R), uy = (B[1] - A[1]) / (2 * R);
      ARC.forEach((col, i) => { const r = R - i * 0.085; for (let k = 0; k < 16; k++) { const a0 = k / 16 * Math.PI, a1 = (k + 1) / 16 * Math.PI; L.rod([mx - Math.cos(a0) * r * ux, my - Math.cos(a0) * r * uy, Math.sin(a0) * r], [mx - Math.cos(a1) * r * ux, my - Math.cos(a1) * r * uy, Math.sin(a1) * r], 0.046, col); } });
      P(...nuage(X(A[0] + 0.15), Y(A[1] - 0.12), 0.16, 0.8), ...nuage(X(B[0] - 0.12), Y(B[1] + 0.15), 0.16, 0.8)); L.solidCirc(A[0] + 0.15, A[1] - 0.12, 0.34); L.solidCirc(B[0] - 0.12, B[1] + 0.15, 0.34);
      L.poi("L'arc-en-ciel", mx, my, R + 0.2, "L'arc-en-ciel : six couleurs, 10 m d'un pied à l'autre. On passe dessous sans se mouiller."); }
    /* ---------- les maisons-nuages : un corps blanc tout rond, un toit pointu, de la brume au pied ---------- */
    const maison = (x, y, toit, name) => {
      const r = 0.5;
      P(makeCylPart(X(x), Y(y), 0, r, 0.78, 12, BLANC, BLANC, { smooth: true }), makeConePart(X(x), Y(y), 0.76, 0.66, 0.72, 12, toit, { closeBottom: true, smooth: true }), makeBallPart(X(x), Y(y), 1.5, 0.06, 6, 4, '#facc15'),
        ...[[0.5, 0.25], [-0.2, 0.52], [0.46, -0.3], [-0.5, 0.1]].map(([dx, dy], k) => makeBlobPart(X(x + dx), Y(y + dy), 0.1, 0.2 + (k % 2) * 0.05, 0.2 + (k % 2) * 0.05, 0.14, 7, 3, BRUME)), ...porteEtFenetres(X(x), Y(y), r, '#60a5fa', '#fde68a'));
      L.solidCirc(x, y, r + 0.04); L.poi(name, x, y, 1.6, `${name} : ses murs sont en nuage tassé, doux comme un oreiller.`);
    };
    maison(10.8, 2.0, '#f472b6', 'La maison du météorologue'); maison(12.8, 2.8, '#60a5fa', 'La maison de la bergère'); maison(12.0, 4.7, '#fbbf24', "La maison de l'allumeur d'étoiles");
    /* ---------- les moutons de brume, les ballons captifs, les cerfs-volants ---------- */
    for (const [x, y, a] of [[1.2, 5.0, 0.4], [3.4, 7.4, 2.2], [0.9, 7.2, 4.0], [3.6, 5.2, 5.3]]) { const c = Math.cos(a), s = Math.sin(a);
      P(makeBlobPart(X(x), Y(y), 0.22, 0.2, 0.2, 0.15, 8, 4, BLANC), makeBallPart(X(x - c * 0.14), Y(y - s * 0.14), 0.26, 0.11, 7, 4, BLANC), makeBallPart(X(x + c * 0.2), Y(y + s * 0.2), 0.27, 0.075, 7, 4, '#334155'), ...[[0.1, 0.07], [0.1, -0.07], [-0.1, 0.07], [-0.1, -0.07]].map(([u, v]) => makeCylPart(X(x + c * u - s * v), Y(y + s * u + c * v), 0, 0.022, 0.12, 5, '#334155', '#334155')));
      L.solidCirc(x, y, 0.22); }
    L.poi('Les moutons de brume', 2.3, 6.2, 0.6, 'Les moutons de brume : leur laine est un petit nuage. Quand ils éternuent, il bruine.');
    [[0.8, 2.6, '#ef4444'], [5.4, 0.8, '#facc15'], [13.3, 7.4, '#22c55e'], [0.8, 12.9, '#8b5cf6'], [10.6, 13.3, '#f97316']].forEach(([x, y, col], k) => {
      P(makeCylPart(X(x), Y(y), 0, 0.07, 0.08, 6, BOIS, BOIS2)); L.solidCirc(x, y, 0.09);
      L.anim([makeBlobPart(0, 0, 1.5, 0.24, 0.24, 0.3, 9, 5, col), makeConePart(0, 0, 1.24, 0.05, -0.08, 5, col), makeCylPart(0, 0, 0.08, 0.006, 1.12, 4, '#64748b', '#64748b')], t => M4.mul(M4.T(X(x), Y(y), 0), M4.RX(Math.sin(t * 0.9 + k) * 0.07)));
    });
    [[4.5, 9.2, 3.4, '#ef4444'], [9.5, 3.6, 3.0, '#22c55e']].forEach(([x, y, z, col], k) => L.anim([makeBoxPart(-0.16, -0.01, -0.16, 0.32, 0.02, 0.32, col, '#fde047', { includeBottom: true }), ...[1, 2, 3].map(i => makeBallPart(0, 0, -0.16 - i * 0.13, 0.03, 5, 3, '#fde047'))],
      t => M4.mul(M4.T(X(x) + Math.sin(t * 0.5 + k * 2) * 0.9, Y(y) + Math.cos(t * 0.4 + k) * 0.6, z + Math.sin(t * 0.8) * 0.2), M4.mul(M4.RZ(0.8), M4.RY(0.785)))));
    /* ---------- la machine à vent : f(x) = 3x − 2 ; le graphique du météorologue : g(x) = 0,5x + 2 ---------- */
    machineANombres(C, L, { x: 3.6, y: 3.4, name: 'La machine à vent', icon: '🌀', who: "L'allumeur d'étoiles", f: F, calc: x => `f(${nbFr(x)}) = 3 × ${x < 0 ? `(${nbFr(x)})` : nbFr(x)} − 2`, undo: 'ajoute 2, puis divise par 3',
      intro: "La machine à vent. On y verse un nombre : elle le multiplie par 3, puis enlève 2. C'est la fonction affine f(x) = 3x − 2. L'allumeur d'étoiles te lance un défi : faire sortir le nombre qu'il demande.",
      poi: 'La machine à vent : f(x) = 3x − 2. Elle souffle un nombre pour chaque nombre versé.',
      voeux: [[2, [2, 4, 10, 1]], [5, [13, 3, 5, 37]], [4, [10, 4, 28, 2]], [0, [0, 2, -2, 1]], [1.5, [2.5, 0.5, 1.5, 4.5]], [-1, [-5, 1, -1, -3]]],
      cols: { corps: '#e2e8f0', corps2: '#cbd5e1', cercle: '#60a5fa', bec: '#f472b6', bec2: '#db2777', tuyau: '#94a3b8', roue1: '#facc15', roue2: '#60a5fa', bille: '#f472b6', lampe: '#22c55e' } });
    panneauGraphique(C, L, { x: 9.4, y: 9.6, name: 'Le graphique du météorologue', f: G, fname: 'g', cols: { bois: BOIS, bois2: BOIS2, planche: '#f8fafc', trait: '#2563eb' },
      intro: "Le météorologue a tracé la fonction g : la hauteur des nuages, heure après heure. Pour lire l'image d'un nombre, on part de ce nombre sur l'axe horizontal, on monte jusqu'à la droite, puis on lit la hauteur.",
      ask: [{ q: 'Sur le graphique, quelle est l\'image de 8 par g ?', answer: G(8), hint: 'Pars de 8 sur l\'axe horizontal, monte jusqu\'à la droite bleue, et lis la hauteur sur l\'axe vertical.' },
        { q: 'Quel est l\'antécédent de 7 par g ?', answer: 10, hint: 'Pars de 7 sur l\'axe vertical, va jusqu\'à la droite bleue, et descends lire le nombre sur l\'axe horizontal.' },
        { q: 'La droite coupe l\'axe vertical à quelle hauteur ? (C\'est g(0).)', answer: G(0), hint: 'Regarde le point de la droite qui est sur l\'axe vertical.' }],
      again: 'g(x) = 0,5x + 2 : la droite part de la hauteur 2 et monte de 1 tous les 2 carreaux.' });
    /* ---------- l'ardoise du météorologue : un tableau de proportionnalité ---------- */
    const [ax, ay] = [12.6, 6.0];
    for (const d of [-0.3, 0.3]) L.rod([ax + d, ay + 0.12, 0], [ax + d * 0.8, ay, 0.86], 0.025, BOIS2);
    L.box(ax, ay, 0.66, 0.05, 0.5, '#1f2937', { z: 0.36, top: BOIS, ghost: true }); L.box(ax, ay - 0.03, 0.5, 0.006, 0.012, '#f8fafc', { z: 0.6, ghost: true }); L.box(ax, ay - 0.03, 0.012, 0.006, 0.3, '#f8fafc', { z: 0.46, ghost: true }); L.solidRect(ax, ay + 0.05, 0.7, 0.3);
    L.gadget({ id: 'ardoise', x: ax, y: ay - 0.9, at: [ax, ay, 1.0], r: 0.5, name: "L'ardoise du météorologue", verb: 'Lire', icon: '🔢', dur: 1.2,
      text: "Sur l'ardoise, un tableau : la pluie tombée (en millimètres) selon la durée de l'averse (en heures). C'est un tableau de proportionnalité, mais une case est effacée.",
      ask: { q: 'Quel nombre manque dans le tableau ?', answer: 20, hint: 'On passe de la première ligne à la seconde en multipliant par 2,5 : p(x) = 2,5x.',
        html: '<table class="dlg-table"><tr><th>x (heures)</th><td>2</td><td>4</td><td>6</td><td>8</td></tr><tr><th>p(x) (mm)</th><td>5</td><td>10</td><td>15</td><td>?</td></tr></table>' },
      again: 'p(x) = 2,5x : une fonction linéaire, c\'est une situation de proportionnalité.' });
    /* ---------- deux casse-tête : les arrosoirs de pluie, les anneaux d'arc-en-ciel ---------- */
    L.gadget({ id: 'arrosoirs', x: 5.4, y: 11.75, at: [5.4, 12.6, 0.8], r: 0.5, name: 'Les arrosoirs de pluie', verb: 'Transvaser', icon: '🚿', dur: 2,
      text: "Pour arroser l'arc-en-ciel, il faut exactement 5 litres de pluie. On n'a que deux arrosoirs sans graduation : un de 7 litres et un de 4 litres.",
      prop() { for (const [dx, h, col] of [[-0.16, 0.34, '#60a5fa'], [0.16, 0.24, '#93c5fd']]) { L.cyl(5.4 + dx, 12.6, 0.11, h, col, { n: 9, top: '#e0f2fe' }); L.rod([5.4 + dx + 0.1, 12.6, h * 0.5], [5.4 + dx + 0.24, 12.6, h + 0.04], 0.02, col); } },
      game: { kind: 'jugs', a: 7, b: 4, goal: 5, names: ["l'arrosoir de 7 L", "l'arrosoir de 4 L"] }, done: 'Cinq litres tout rond : l\'arc-en-ciel retrouve ses couleurs.' });
    L.gadget({ id: 'anneaux', x: 11.7, y: 7.5, at: [12.6, 7.5, 0.8], r: 0.5, name: "Les anneaux d'arc-en-ciel", verb: 'Empiler', icon: '🌈', dur: 2,
      text: "Quatre anneaux d'arc-en-ciel, du plus grand au plus petit, à porter sur le piquet de droite. Un seul à la fois, et jamais un grand sur un petit !",
      prop() { for (let k = 0; k < 4; k++) P(makeCylPart(X(12.6), Y(7.5), k * 0.07, 0.3 - k * 0.055, 0.07, 12, ARC[k + 1], ARC[k + 1], { smooth: true, closeBottom: k > 0 })); L.solidCirc(12.6, 7.5, 0.3); },
      game: { kind: 'hanoi', n: 4, skin: { nom: ['anneau', 'anneaux'], cols: ARC.slice(1, 5).reverse() } }, done: 'Quinze coups : 2 × 2 × 2 × 2 − 1. Avec un anneau de plus, il en faudrait 31.' });
    /* ---------- cinq plumes d'or à ramasser ---------- */
    [[1.4, 1.4], [6.2, 4.8], [9.2, 11.4], [13.0, 12.4], [1.4, 9.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'plume' + i, group: 'plumes', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? "Les plumes d'or" : "Une plume d'or", verb: 'Ramasser', icon: '🕊️',
        done: "Cinq plumes d'or. L'oiseau-tonnerre en perd 3 par jour : en x jours, 3x plumes. Une fonction linéaire de plus !" });
      fxItem(L, q, [makeBlobPart(0, 0, 0.14, 0.035, 0.012, 0.12, 6, 4, '#facc15'), makeCylPart(0, 0, 0, 0.008, 0.06, 4, '#fef9c3', '#fef9c3')]);
    });
    /* ---------- les gens de l'île ---------- */
    L.cast(6.0, 8.8, 'Une fée des vents', 'fee', "« Une fonction linéaire, c'est x ↦ ax : son graphique est une droite qui passe par l'origine. »");
    L.cast(8.6, 5.4, 'Un vieil astronome', 'astronome', "« Une fonction affine, c'est x ↦ ax + b. Le nombre b, on le lit là où la droite coupe l'axe vertical. »");
    L.cast(5.4, 2.2, 'Un meunier', 'meunier', "« Pour trouver un antécédent, je résous une équation : 3x − 2 = 13, donc 3x = 15, donc x = 5. »");
    L.spot(7, 3.2, 0.9, '☁️', "L'île aux nuages", "L'île fait 28 m de côté et flotte à 3 000 m d'altitude. On y fabrique le vent, la pluie et les arcs-en-ciel.");
    L.course(5.2, 1.4, 'La fée messagère', 'fee');
    L.chase(11.2, 11.6, 'Zéphyr le courant d\'air', { col: '#38bdf8', col2: '#f8fafc', boast: 'Je file comme le vent : en x secondes, je fais 3x mètres !' });
    L.spawn(7, 1.0);
    L.dress({ mix: [['buisson', 3, '#86c98a', '#f9a8d4'], ['massif', 2, '#f472b6', '#fde047'], ['rocher', 1, '#e2e8f0', '#cbd5e1'], ['buisson', 2, '#9bd6a0', '#ffffff']], n: 10 });
    L.details({ step: 0.6, mix: [['fleur', 4, ['#f472b6', '#facc15', '#60a5fa', '#ffffff']], ['touffe', 4, ['#9bd6a0', '#86c98a']], ['caillou', 1, ['#e2e8f0']], [null, 3, ['']]] });
    return C;
  },
  quest: {
    title: 'La couronne du roi des vents', piece: 'la couronne',
    intro: "Bienvenue sur l'île aux nuages, à 3 000 m d'altitude ! On y fabrique le vent, la pluie et les arcs-en-ciel. L'origine du repère est dans le coin de l'île, et 1 carreau = 2 m. Ici, tout marche avec des fonctions linéaires et affines : essaie la machine à vent !",
    steps: [
      { lvl: '3e', title: 'Le roi des vents', at: [7, 4], who: { id: 'roivents', name: 'Le roi des vents', look: 'magicien', off: [-0.45, 0.2] },
        clue: "Le roi des vents t'attend sur la grande allée, au point (7 ; 4).",
        hint: "Abscisse 7, ordonnée 4 : sur l'allée blanche qui monte vers la fontaine.",
        found: "« Une bourrasque a emporté ma couronne ! Va voir la meunière. La machine à vent applique f(x) = 3x − 2 : son abscisse est f(2), son ordonnée est f(4). »" },
      { lvl: '3e', title: 'La meunière', at: [4, 10], who: { id: 'meuniere', name: 'La meunière', look: 'meunier', off: [0.45, -0.2] },
        clue: "La meunière. La machine à vent applique f(x) = 3x − 2 : son abscisse est f(2), son ordonnée est f(4).",
        hint: "f(2) = 3 × 2 − 2 = 4 et f(4) = 3 × 4 − 2 = 10. Les défis de la machine à vent t'entraînent à ce calcul.",
        found: "« J'ai vu une plume tomber ! Son abscisse est l'antécédent de 13 par f. Son ordonnée est l'image de 6 par la fonction du moulin, m(x) = 1,5x. »",
        quiz: { q: 'Par f(x) = 3x − 2, quel est l\'antécédent de 13 ?', opts: ['5', '37', '11', '3,67'], ok: 0, why: '3x − 2 = 13 donne 3x = 15, donc x = 5. (37, c\'est l\'image de 13.)' } },
      { lvl: '3e', title: 'Une plume sur le pré', at: [5, 9],
        clue: "Une trace à inspecter. Son abscisse : l'antécédent de 13 par f(x) = 3x − 2. Son ordonnée : l'image de 6 par m(x) = 1,5x.",
        hint: "3x − 2 = 13 donne 3x = 15, x = 5. Et m(6) = 1,5 × 6 = 9.",
        trace: 'plume:#eab308+mot', found: "Une plume de la couronne, et un mot : « Lis le graphique du météorologue : l'image de 12 par g est mon abscisse, l'antécédent de 3 est mon ordonnée. — L'astronome »",
        proof: [['pt', [5, 9], '(5 ; 9)']] },
      { lvl: '3e', title: "L'astronome", at: [8, 2], who: { id: 'astronome', name: "L'astronome", look: 'astronome', off: [0.45, 0.2] },
        clue: "L'astronome. Sur le graphique du météorologue : l'image de 12 par g est son abscisse, l'antécédent de 3 par g est son ordonnée.",
        hint: "Va lire le graphique. Image de 12 : on part de 12 en bas, on monte jusqu'à la droite, on lit 8. Antécédent de 3 : on part de la hauteur 3, on rejoint la droite, on descend lire 2.",
        found: "« Dans ma lunette, j'ai vu un voleur courir sous l'arc-en-ciel. Le berger l'a croisé. Son abscisse à lui : la solution de 5x − 7 = 3x + 17. Son ordonnée : l'image de 4 par f(x) = 3x − 2. »",
        quiz: { q: 'g(x) = 0,5x + 2. Que vaut g(0) ?', opts: ['2', '0,5', '0', '2,5'], ok: 0, why: 'g(0) = 0,5 × 0 + 2 = 2 : c\'est la hauteur où la droite coupe l\'axe vertical.' } },
      { lvl: '3e', title: 'Le chien du berger', at: [12, 10], who: { id: 'livr', name: 'Le berger des nuages', look: 'berger', off: [-0.45, -0.2] },
        deliver: { item: { name: 'le chien du berger', kind: 'dog', col: '#f8fafc', col2: '#94a3b8' }, spots: [[2, 6], [2, 8], [3, 6]],
          wrong: p => `« Ce n'est pas Cumulus ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est l'antécédent de 4 par f(x) = 3x − 2, son ordonnée est l'image de 4 par m(x) = 1,5x. »` },
        clue: "Le berger des nuages : abscisse, la solution de 5x − 7 = 3x + 17 ; ordonnée, f(4) avec f(x) = 3x − 2. Son chien : abscisse, l'antécédent de 4 par f ; ordonnée, m(4) avec m(x) = 1,5x. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le berger : 5x − 3x = 17 + 7, donc 2x = 24, x = 12 ; f(4) = 10. Il est en (12 ; 10). Son chien : 3x − 2 = 4 donne 3x = 6, x = 2 ; m(4) = 1,5 × 4 = 6. Il est en (2 ; 6).",
        found: "« Cumulus ! » Il était en (2 ; 6). « Le voleur s'est caché près de la fontaine. Son abscisse : la solution de 2(x − 3) = x + 4. Son ordonnée : l'image de −1 par k(x) = x² + 6. »",
        proof: [['pt', [12, 10], ''], ['pt', [2, 6], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [10, 7], who: { id: 'bourrasque', ...THIEF('Bourrasque le Filou', '#0ea5e9', '#f8fafc'), off: [0.4, 0.4] },
        clue: "Le voleur. Son abscisse : la solution de 2(x − 3) = x + 4. Son ordonnée : l'image de −1 par k(x) = x² + 6.",
        hint: "2(x − 3) = 2x − 6. Donc 2x − 6 = x + 4 : on enlève x des deux côtés, x − 6 = 4, x = 10. Et k(−1) = (−1)² + 6 = 1 + 6 = 7.",
        found: "Bourrasque le Filou, la couronne sur la tête ! « Je voulais juste savoir ce que ça fait, d'être roi des vents… Elle est trop grande pour moi : elle me tombe sur le nez. Tiens, la voilà. »",
        proof: [['pt', [10, 7], '(10 ; 7)']] }
    ]
  }
};
