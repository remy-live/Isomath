/* La planète des robots — un monde de conte dans l'espace : la grande usine à coupole, la fusée, les capsules d'habitation, les antennes, les robots géants,
   les engrenages qui tournent, les satellites, une planète et ses deux lunes dans le ciel.
   Repère : origine dans le coin de la base, 1 carreau = 2 m, coordonnées de 0 à 14 (4e-3e : puissances, calcul littéral, fonctions, équations).
   Manipulations : la machine à boulons (f(x) = 3(x + 2)), le graphique du saut des robots (p(x) = 0,5x², une courbe), l'écran des puissances de 2 (tableau),
   le compteur d'énergie (puissances de 10), le robot calculateur (expressions littérales), les bidons d'huile (à transvaser), les engrenages (tours de Hanoï) ; et les boulons d'or à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizY, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique, porteEtFenetres } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const SOL = '#cdd5df', SOL2 = '#b9c3cf', ESPACE = '#0b1026', ACIER = '#94a3b8', ACIER2 = '#64748b', CUIVRE = '#d97706', NEON = '#22d3ee', ROUGE = '#ef4444', JAUNE = '#facc15', VERRE = '#a5f3fc';
const F = x => 3 * (x + 2), G = x => 0.5 * x * x;   /* la machine à boulons ; le saut des robots */

export default {
  id: 'robots',
  label: 'La planète des robots', icon: '🤖', meta: '1 carreau = 2 m • origine dans le coin de la base', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('robots', { half: 7, origin: 'coin', salle: true, bg: ESPACE, seed: 941, walkers: 6, crowd: ['cosmonaute', 'ingenieure', 'operateur', 'mecano', 'commandante', 'cosmonaute'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(941), P = (...parts) => C.parts.push(...parts);
    /* ---------- la dalle de la base, les pistes lumineuses, les cratères ---------- */
    L.rect(0, 0, 14, 14, SOL);
    L.path([[7, 0.4], [7, 9.9]], 0.6, '#e2e8f0'); L.path([[2.2, 5], [11.3, 5]], 0.5, '#e2e8f0'); L.path([[7, 8], [3.4, 9.6]], 0.45, '#e2e8f0'); L.path([[7, 8], [10.6, 9.6]], 0.45, '#e2e8f0');   /* une croix de pistes, et deux bretelles vers la fusée et le calculateur */
    for (let k = 0; k < 8; k++) { const x = 1 + rnd() * 12, y = 1 + rnd() * 12, r = 0.35 + rnd() * 0.4; L.disc(x, y, r, SOL2); L.ring(x, y, r, r + 0.05, '#aab5c2'); }
    /* ---------- la grande usine : une cuve ronde sous coupole, deux cheminées, un engrenage géant ---------- */
    const [kx, ky] = [7, 11.6];
    P(makeCylPart(X(kx), Y(ky), 0, 1.15, 1.0, 18, ACIER, ACIER2, { smooth: true }), ...[0.25, 0.6].map(z => makeCylPart(X(kx), Y(ky), z, 1.17, 0.05, 18, CUIVRE, CUIVRE, { smooth: true })), makeCylPart(X(kx), Y(ky), 1.0, 1.2, 0.08, 18, ACIER2, ACIER2, { smooth: true, closeBottom: true }), makeDomePart(X(kx), Y(ky), 1.08, 1.05, 1.05, 0.7, 16, 5, VERRE, { closeBottom: true }),
      makeBlobPart(X(kx - 0.78), Y(ky - 0.78), 0.34, 0.2, 0.2, 0.34, 9, 4, '#1e293b'), ...[-0.8, 0.8].map(da => makeBallPart(X(kx + Math.cos(Math.PI * 1.25 + da) * 1.15), Y(ky + Math.sin(Math.PI * 1.25 + da) * 1.15), 0.8, 0.07, 6, 4, NEON)));
    for (const [dx, dy, h] of [[1.0, 0.9, 2.3], [0.3, 1.25, 1.9]]) { P(makeCylPart(X(kx + dx), Y(ky + dy), 0, 0.16, h, 9, ACIER2, '#1e293b', { smooth: true }), makeCylPart(X(kx + dx), Y(ky + dy), h - 0.2, 0.175, 0.06, 9, ROUGE, ROUGE, { smooth: true })); L.solidCirc(kx + dx, ky + dy, 0.17);
      L.anim([makeBallPart(0, 0, 0, 0.12, 6, 4, '#e2e8f0'), makeBallPart(0.08, 0.04, 0.2, 0.09, 6, 4, '#f1f5f9'), makeBallPart(-0.04, 0, 0.38, 0.06, 6, 4, '#e2e8f0')], t => M4.mul(M4.T(X(kx + dx), Y(ky + dy), h + 0.18 + 0.08 * Math.sin(t * 1.4 + dx)), M4.RZ(t * 0.6))); }
    L.anim([makeCylHorizY(0, 0, 0, 0.42, 0.07, 12, CUIVRE, '#fbbf24'), ...Array.from({ length: 10 }, (_, k) => makeBoxPart(Math.cos(k * TAU / 10) * 0.42 - 0.05, -0.035, Math.sin(k * TAU / 10) * 0.42 - 0.05, 0.1, 0.07, 0.1, CUIVRE, CUIVRE, { includeBottom: true }))], t => M4.mul(M4.T(X(kx + 0.55), Y(ky - 1.2), 0.55), M4.RY(t * 0.6)));
    L.solidCirc(kx, ky, 1.2); L.poi("L'usine à robots", kx, ky, 2.4, "L'usine à robots : elle fabrique 2 robots le premier jour, 4 le deuxième, 8 le troisième… le double chaque jour.");
    /* ---------- les capsules d'habitation : un anneau de métal, une bulle de verre, une antenne ---------- */
    const capsule = (x, y, col, name) => {
      const r = 0.5;
      P(makeCylPart(X(x), Y(y), 0, r, 0.62, 12, '#e2e8f0', '#e2e8f0', { smooth: true }), makeCylPart(X(x), Y(y), 0.3, r + 0.02, 0.08, 12, col, col, { smooth: true }), makeDomePart(X(x), Y(y), 0.62, r, r, 0.42, 12, 4, VERRE, { closeBottom: true }), makeCylPart(X(x + 0.2), Y(y + 0.2), 0.95, 0.012, 0.42, 4, ACIER2, ACIER2), makeBallPart(X(x + 0.2), Y(y + 0.2), 1.4, 0.04, 6, 4, ROUGE),
        ...porteEtFenetres(X(x), Y(y), r, '#1e293b', NEON));
      L.solidCirc(x, y, r + 0.04); L.poi(name, x, y, 1.5, `${name} : une capsule étanche, 4 m de diamètre, de l'air pour 10³ heures.`);
    };
    capsule(12.2, 5.0, ROUGE, "La capsule de l'ingénieure"); capsule(12.4, 2.4, JAUNE, 'La capsule du mécano'); capsule(10.6, 2.2, NEON, "La capsule de l'opérateur");
    /* ---------- la fusée, les antennes, les robots géants ---------- */
    const [fx, fy] = [2.6, 9.9];
    P(makeCylPart(X(fx), Y(fy), 0.35, 0.34, 1.5, 12, '#f8fafc', '#f8fafc', { smooth: true }), makeConePart(X(fx), Y(fy), 1.85, 0.34, 0.7, 12, ROUGE, { closeBottom: true, smooth: true }), makeCylPart(X(fx), Y(fy), 1.1, 0.35, 0.1, 12, ROUGE, ROUGE, { smooth: true }), makeConePart(X(fx), Y(fy), 0.05, 0.24, 0.32, 9, ACIER2, { closeBottom: true }),
      makeBlobPart(X(fx - 0.22), Y(fy - 0.22), 1.45, 0.1, 0.1, 0.1, 8, 4, NEON), ...[0, 1, 2].map(k => { const a = k * TAU / 3 + 0.5; return makeBoxPart(X(fx + Math.cos(a) * 0.42) - 0.05, Y(fy + Math.sin(a) * 0.42) - 0.05, 0, 0.1, 0.1, 0.62, ROUGE, '#b91c1c'); }));
    L.solidCirc(fx, fy, 0.5); L.poi('La fusée', fx, fy, 2.6, 'La fusée de la base : 5 m de haut. Elle atteint 10⁴ mètres en une minute.');
    for (const [x, y] of [[5.6, 0.8], [13.3, 0.8], [0.8, 13.2], [13.2, 3.6], [0.8, 8.9]]) { P(makeCylPart(X(x), Y(y), 0, 0.16, 0.08, 8, ACIER2, ACIER, { smooth: true }), makeCylPart(X(x), Y(y), 0.08, 0.035, 0.9, 6, ACIER, ACIER), makeDomePart(X(x), Y(y), 0.98, 0.34, 0.34, 0.12, 10, 3, '#f1f5f9', { closeBottom: true }), makeBallPart(X(x), Y(y), 1.2, 0.05, 6, 4, NEON)); L.solidCirc(x, y, 0.17); }
    const robot = (x, y, s, col) => {   /* un robot géant, tout en boîtes : c'est un robot ! */
      P(makeBoxPart(X(x) - 0.2 * s, Y(y) - 0.14 * s, 0.34 * s, 0.4 * s, 0.28 * s, 0.5 * s, col, ACIER), makeBoxPart(X(x) - 0.14 * s, Y(y) - 0.12 * s, 0.9 * s, 0.28 * s, 0.24 * s, 0.24 * s, '#e2e8f0', '#f8fafc'), ...[-0.13, 0.07].map(d => makeBoxPart(X(x) + d * s, Y(y) - 0.07 * s, 0, 0.08 * s, 0.14 * s, 0.34 * s, ACIER2, ACIER2)),
        ...[-0.29, 0.21].map(d => makeBoxPart(X(x) + d * s, Y(y) - 0.05 * s, 0.4 * s, 0.08 * s, 0.1 * s, 0.4 * s, ACIER2, ACIER2)), ...[-0.07, 0.07].map(d => makeBallPart(X(x + d * s - 0.085 * s), Y(y + d * s * -1 - 0.085 * s), 1.03 * s, 0.035 * s, 6, 4, NEON)), makeCylPart(X(x), Y(y), 1.14 * s, 0.012, 0.16 * s, 4, ACIER2, ACIER2), makeBallPart(X(x), Y(y), 1.33 * s, 0.035 * s, 6, 4, ROUGE));
      L.solidCirc(x, y, 0.28 * s);
    };
    robot(8.4, 0.9, 1.3, JAUNE); robot(13.3, 13.3, 1.5, ROUGE); robot(6.2, 13.3, 1.1, NEON); robot(0.8, 0.8, 1, CUIVRE);
    L.poi('Le robot gardien', 13.3, 13.3, 2.2, 'Le robot gardien : 4 m de haut, 2⁴ = 16 moteurs, et pas un grincement.');
    for (const [x, y] of [[0.9, 6.8], [13.2, 8.4], [5.0, 13.2], [13.3, 6.8], [8.6, 3.2], [10.4, 0.9], [13.3, 10.6], [3.6, 7.6]]) { P(makeCylPart(X(x), Y(y), 0, 0.13, 0.3, 8, ACIER2, ACIER, { smooth: true }), makeDomePart(X(x), Y(y), 0.3, 0.13, 0.13, 0.1, 8, 3, [NEON, JAUNE, ROUGE][Math.floor(rnd() * 3)], { closeBottom: true })); L.solidCirc(x, y, 0.15); }   /* les bornes lumineuses */
    /* ---------- le ciel : la planète et ses lunes, les satellites ---------- */
    L.anim([makeBallPart(0, 0, 0, 0.7, 12, 8, '#f59e0b', { band: '#fcd34d' }), makeBallPart(1.15, 0, 0.1, 0.14, 8, 5, '#e2e8f0'), makeBallPart(-0.6, 0.85, -0.1, 0.09, 7, 4, '#a5f3fc')], t => M4.mul(M4.T(X(1.5), Y(12.5), 4.2), M4.mul(M4.RX(0.35), M4.RZ(t * 0.25))));
    [[7, 7, 5.2, 3.2, 0.25], [7, 7, 4.2, 3.9, -0.18]].forEach(([x, y, r, z, v], i) => L.anim([makeBoxPart(-0.07, -0.07, -0.07, 0.14, 0.14, 0.14, '#e2e8f0', '#f8fafc', { includeBottom: true }), ...[-1, 1].map(s => makeBoxPart(s > 0 ? 0.09 : -0.37, -0.06, -0.01, 0.28, 0.12, 0.02, '#1d4ed8', '#3b82f6', { includeBottom: true }))], t => M4.mul(M4.T(X(x) + Math.cos(t * v + i * 2) * r, Y(y) + Math.sin(t * v + i * 2) * r, z), M4.RZ(t * v + i * 2 + 1.57))));
    /* ---------- la machine à boulons : f(x) = 3(x + 2) ; le graphique du saut des robots : p(x) = 0,5x² ---------- */
    machineANombres(C, L, { x: 3.6, y: 3.0, name: 'La machine à boulons', icon: '🔩', who: "L'ingénieure", f: F, calc: x => `f(${nbFr(x)}) = 3 × (${nbFr(x)} + 2)`, undo: 'divise par 3, puis enlève 2',
      intro: "La machine à boulons. On y verse un nombre : elle lui ajoute 2, puis multiplie le résultat par 3. C'est la fonction f(x) = 3(x + 2), que l'on peut aussi écrire 3x + 6. L'ingénieure te lance un défi : faire sortir le nombre de boulons qu'elle demande.",
      poi: 'La machine à boulons : f(x) = 3(x + 2) = 3x + 6. Développer ne change pas le résultat.',
      voeux: [[2, [2, 4, 10, 6]], [0, [2, 0, -2, 6]], [5, [7, 19, 5, 3]], [-2, [0, -6, 2, -2]], [8, [28, 8, 10, 12]], [-1, [1, -3, -1, 3]]],
      cols: { corps: ACIER, corps2: ACIER2, cercle: CUIVRE, bec: JAUNE, bec2: '#ca8a04', tuyau: '#475569', roue1: CUIVRE, roue2: NEON, bille: JAUNE, lampe: ROUGE } });
    panneauGraphique(C, L, { x: 9.6, y: 7.4, name: 'Le graphique du saut', f: G, fname: 'p', cols: { bois: ACIER, bois2: ACIER2, planche: '#0f172a', trait: NEON },
      intro: "Sur l'écran, la fonction p : la hauteur (en mètres) qu'atteint un robot sauteur selon la puissance x de ses ressorts. Ce n'est pas une droite : la hauteur grandit de plus en plus vite. Pour lire une image, on part de l'axe horizontal, on rejoint la courbe, on lit la hauteur.",
      ask: [{ q: 'Sur le graphique, quelle est l\'image de 4 par p ?', answer: G(4), hint: 'Pars de 4 sur l\'axe horizontal, monte jusqu\'à la courbe, et lis la hauteur sur l\'axe vertical.' },
        { q: 'Quel nombre positif a pour image 2 ?', answer: 2, hint: 'Pars de 2 sur l\'axe vertical, va jusqu\'à la courbe, et descends lire le nombre sur l\'axe horizontal.' },
        { q: 'p(x) = 0,5x². Calcule p(6), qui sort du graphique.', answer: 18, hint: '6² = 36, et la moitié de 36 est 18.' }],
      again: 'p(x) = 0,5x² : quand x double, la hauteur est multipliée par 4.' });
    /* ---------- l'écran des puissances de 2 : un tableau de valeurs ---------- */
    const [sx, sy] = [4.4, 12.2];
    L.cyl(sx, sy, 0.05, 0.5, ACIER2, { n: 7 }); L.cyl(sx, sy, 0.18, 0.04, ACIER2, { n: 9, ghost: true }); L.box(sx, sy, 0.6, 0.06, 0.4, '#0f172a', { z: 0.5, top: ACIER2, ghost: true }); L.box(sx, sy - 0.035, 0.5, 0.006, 0.3, '#164e63', { z: 0.55, ghost: true }); L.solidRect(sx, sy, 0.6, 0.14);
    L.gadget({ id: 'ecran', x: sx, y: sy - 0.9, at: [sx, sy, 1.1], r: 0.5, name: "L'écran de l'usine", verb: 'Lire', icon: '🖥️', dur: 1.2,
      text: "L'écran de l'usine compte les robots fabriqués : chaque jour, deux fois plus que la veille. C'est la fonction r(x) = 2ˣ. Une case clignote.",
      ask: [{ q: 'Combien de robots le jour 5 ?', answer: 32, hint: 'On double à chaque jour : 16 × 2. C\'est 2⁵ = 2 × 2 × 2 × 2 × 2.',
        html: '<table class="dlg-table"><tr><th>jour x</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr><tr><th>robots 2ˣ</th><td>2</td><td>4</td><td>8</td><td>16</td><td>?</td></tr></table>' },
        { q: 'Quel jour l\'usine fabrique-t-elle 128 robots ?', answer: 7, hint: '32, puis 64, puis 128 : compte les jours.' }],
      again: '2ˣ : on multiplie x fois par 2. Attention, 2⁵ ne vaut pas 2 × 5.' });
    /* ---------- le compteur d'énergie (puissances de 10), le robot calculateur (calcul littéral) ---------- */
    const [dx0, dy0] = [1.6, 3.2];
    L.cyl(dx0, dy0, 0.18, 0.08, ACIER2, { n: 9 }); L.cyl(dx0, dy0, 0.04, 0.8, ACIER, { n: 7, ghost: true });
    P(makeBlobPart(X(dx0), Y(dy0), 0.98, 0.24, 0.07, 0.24, 12, 6, ACIER2), makeBlobPart(X(dx0), Y(dy0 - 0.05), 0.98, 0.19, 0.03, 0.19, 12, 6, '#fef9c3')); L.rod([dx0, dy0 - 0.085, 0.98], [dx0 + 0.12, dy0 - 0.085, 1.08], 0.012, ROUGE);
    L.gadget({ id: 'compteur', x: dx0, y: dy0 - 0.9, at: [dx0, dy0, 1.2], r: 0.5, name: "Le compteur d'énergie", verb: 'Relever', icon: '⚡', dur: 1.2,
      text: "Le compteur d'énergie de la base compte en puissances de 10 : 10² = 100, 10³ = 1 000… L'exposant dit combien de fois on multiplie par 10.",
      ask: [{ q: 'La fusée consomme 10⁴ unités. Écris ce nombre.', answer: 10000, hint: '10 × 10 × 10 × 10 : un 1 suivi de quatre zéros.' }, { q: 'L\'usine consomme 5 × 10² unités. Combien cela fait-il ?', answer: 500, hint: '10² = 100, et 5 × 100.' },
        { q: 'Combien vaut 10⁵ ÷ 10³ ?', answer: 100, hint: '100 000 ÷ 1 000. On peut aussi soustraire les exposants : 5 − 3 = 2, donc 10².' }], again: '10ⁿ : un 1 suivi de n zéros.' });
    robot(12.4, 11.8, 0.8, '#a78bfa');
    L.gadget({ id: 'calculateur', x: 11.5, y: 11.8, at: [12.4, 11.8, 1.3], r: 0.5, name: 'Le robot calculateur', verb: 'Interroger', icon: '🤖', dur: 1.5,
      text: "Le robot calculateur ne parle qu'avec des lettres. « Donne-moi x, et je te dirai ce que vaut mon expression. »",
      ask: [{ q: 'Pour x = 4, combien vaut 2(x + 5) ?', answer: 18, hint: 'D\'abord la parenthèse : 4 + 5 = 9. Puis 2 × 9.' }, { q: 'Pour x = 2, combien vaut 3x + 4x ?', answer: 14, hint: '3x + 4x = 7x. Pour x = 2 : 7 × 2.' },
        { q: 'Pour x = 3, combien vaut x² − 2x ?', answer: 3, hint: '3² = 9 et 2 × 3 = 6. Puis 9 − 6.' }], again: 'Bip ! Réduire d\'abord, calculer ensuite : 3x + 4x = 7x.' });
    /* ---------- deux casse-tête : les bidons d'huile, les engrenages ---------- */
    L.gadget({ id: 'huile', x: 10.9, y: 12.4, at: [10.9, 13.3, 0.8], r: 0.5, name: "Les bidons d'huile", verb: 'Transvaser', icon: '🛢️', dur: 2,
      text: "Pour graisser le grand engrenage, il faut exactement 4 litres d'huile. Le mécano n'a que deux bidons sans graduation : un de 6 litres et un de 5 litres.",
      prop() { for (const [d, h, c] of [[-0.17, 0.36, JAUNE], [0.17, 0.3, CUIVRE]]) { L.cyl(10.9 + d, 13.3, 0.12, h, c, { n: 10, top: '#1e293b' }); L.cyl(10.9 + d, 13.3, 0.04, 0.06, ACIER2, { z: h, n: 6, ghost: true }); } },
      game: { kind: 'jugs', a: 6, b: 5, goal: 4, names: ['le bidon de 6 L', 'le bidon de 5 L'] }, done: 'Quatre litres tout rond : 5 + 5 − 6 = 4.' });
    L.solidCirc(1.4, 11.6, 0.3);
    L.gadget({ id: 'engrenages', x: 2.3, y: 11.6, at: [1.4, 11.6, 0.8], r: 0.5, name: 'Les engrenages', verb: 'Empiler', icon: '⚙️', dur: 2,
      text: "Quatre engrenages, du plus grand au plus petit, à monter sur l'axe de droite. Un seul à la fois, et jamais un grand sur un petit : il le tordrait !",
      prop() { for (let k = 0; k < 4; k++) P(makeCylPart(X(1.4), Y(11.6), k * 0.07, 0.3 - k * 0.055, 0.07, 10, [ACIER2, CUIVRE, ACIER, JAUNE][k], [ACIER, '#fbbf24', '#cbd5e1', '#fde047'][k], { smooth: true, closeBottom: k > 0 })); },
      game: { kind: 'hanoi', n: 4, skin: { nom: ['engrenage', 'engrenages'], cols: [JAUNE, ACIER, CUIVRE, ACIER2] } }, done: 'Quinze coups : 2⁴ − 1. Avec n engrenages, il en faut 2ⁿ − 1.' });
    /* ---------- cinq boulons d'or à ramasser ---------- */
    [[0.9, 5.6], [6.0, 3.2], [9.2, 4.2], [9.4, 11.0], [5.6, 10.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'boulon' + i, group: 'boulons', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? "Les boulons d'or" : "Un boulon d'or", verb: 'Ramasser', icon: '🔩',
        done: "Cinq boulons d'or. Le premier vaut 3 écus, et chacun vaut 3 fois le précédent : 3, 9, 27, 81, 243. Le dernier vaut 3⁵ écus." });
      fxItem(L, q, [makeCylPart(0, 0, 0.06, 0.06, 0.04, 6, '#facc15', '#fde047'), makeCylPart(0, 0, 0.1, 0.03, 0.07, 6, '#eab308', '#facc15')]);
    });
    /* ---------- les gens de la base ---------- */
    L.cast(6.0, 6.4, 'Une ingénieure', 'ingenieure', "« 3(x + 2), c'est 3 fois x et 3 fois 2 : 3x + 6. Développer, c'est distribuer. »");
    L.cast(11.6, 7.6, 'Un vieux mécano', 'mecano', "« 2⁵, ce n'est pas 2 × 5 ! C'est 2 × 2 × 2 × 2 × 2 = 32. L'exposant compte les facteurs. »");
    L.cast(4.4, 6.2, 'Un opérateur', 'operateur', "« Une courbe qui n'est pas une droite : la fonction n'est pas affine. Ici, c'est un carré qui se cache. »");
    L.spot(7, 2.4, 0.9, '🤖', 'La planète des robots', 'La base fait 28 m de côté. Les robots y comptent en puissances et parlent avec des lettres.');
    L.course(8.4, 1.8, 'Le robot coursier', 'cosmonaute');
    L.chase(1.0, 8.4, 'Bip-Bip le robot farceur', { col: '#22d3ee', col2: '#facc15', boast: 'J\'avance de 2ⁿ mètres au n-ième pas. Au dixième, je suis déjà loin !' });
    L.spawn(7, 1.0);
    L.dress({ on: 'tout', mix: [['futs', 3], ['touret', 2], ['pneus', 1], ['tubes', 2], ['rocher', 2, ACIER, ACIER2]], n: 9 });
    L.details({ on: 'tout', step: 0.6, mix: [['caillou', 3, [ACIER, ACIER2, '#e2e8f0']], ['cratere', 1, [SOL2]], ['gravats', 1, [ACIER2]], [null, 5, ['']]] });
    return C;
  },
  quest: {
    title: 'La puce du robot-chef', piece: 'la puce',
    intro: "Bienvenue sur la planète des robots ! Usine à coupole, fusée, capsules, deux pistes qui se croisent… L'origine du repère est dans le coin de la base, et 1 carreau = 2 m. Ici, on compte en puissances et l'on parle avec des lettres : essaie la machine à boulons, f(x) = 3(x + 2) !",
    steps: [
      { lvl: '4e', title: 'Le robot-chef', at: [7, 5], who: { id: 'robotchef', name: 'Le robot-chef', look: 'cosmonaute', off: [-0.45, 0.4] },
        clue: "Le robot-chef t'attend au croisement des deux pistes claires, au point (7 ; 5).",
        hint: "Abscisse 7, ordonnée 5 : là où les pistes se croisent.",
        found: "« Bip… Ma puce mémoire a disparu. Je ne sais plus compter ! Va voir l'ingénieure. Son abscisse : 10⁴ ÷ 10³. Son ordonnée : le nombre x pour lequel f(x) = 21, avec f(x) = 3(x + 2). »" },
      { lvl: '4e', title: "L'ingénieure", at: [10, 5], who: { id: 'ingenieure', name: "L'ingénieure", look: 'ingenieure', off: [0.2, 0.5] },
        clue: "L'ingénieure. Son abscisse : 10⁴ ÷ 10³. Son ordonnée : le nombre x pour lequel f(x) = 21, avec la machine à boulons f(x) = 3(x + 2).",
        hint: "10⁴ ÷ 10³ = 10 000 ÷ 1 000 = 10. Pour f(x) = 21, on remonte la machine : 21 ÷ 3 = 7, puis 7 − 2 = 5.",
        found: "« Le voleur a laissé une trace d'huile. Son abscisse : f(−1). Son ordonnée : f(2), avec f(x) = 3(x + 2). »",
        quiz: { q: 'Quelle expression est égale à 3(x + 2) pour tous les nombres x ?', opts: ['3x + 6', '3x + 2', 'x + 6', '5x'], ok: 0, why: 'On distribue : 3 × x + 3 × 2 = 3x + 6. Oublier de multiplier le 2 par 3 donne 3x + 2, qui est faux.' } },
      { lvl: '4e', title: "Une flaque d'huile", at: [3, 12],
        clue: "Une trace à inspecter. Son abscisse : f(−1). Son ordonnée : f(2), avec f(x) = 3(x + 2).",
        hint: "f(−1) = 3 × (−1 + 2) = 3 × 1 = 3. Et f(2) = 3 × (2 + 2) = 3 × 4 = 12.",
        trace: 'huile+boulon', found: "Une flaque d'huile, et un boulon gravé : « Lis le graphique du saut : l'image de 2 par p est mon abscisse ; l'image de 4 par p est mon ordonnée. — Le mécano »",
        proof: [['pt', [3, 12], '(3 ; 12)']] },
      { lvl: '3e', title: 'Le mécano', at: [2, 8], who: { id: 'mecano', name: 'Le mécano', look: 'mecano', off: [0.45, -0.2] },
        clue: "Le mécano. Sur le graphique du saut : l'image de 2 par p est son abscisse ; l'image de 4 par p est son ordonnée.",
        hint: "Va lire le graphique. Image de 2 : on part de 2 en bas, on monte jusqu'à la courbe, on lit 2. Image de 4 : on part de 4, on monte, on lit 8.",
        found: "« J'ai vu un petit robot filer avec la puce. L'opératrice l'a suivi sur ses écrans. Son abscisse : la valeur de 5x − 4 pour x = 3. Son ordonnée : 2³ + 2. »",
        quiz: { q: 'Combien vaut 2³ ?', opts: ['8', '6', '9', '5'], ok: 0, why: '2³ = 2 × 2 × 2 = 8. (6, c\'est 2 × 3 : l\'exposant ne se multiplie pas.)' } },
      { lvl: '4e', title: "Le robot-chien de l'opératrice", at: [11, 10], who: { id: 'livr', name: "L'opératrice", look: 'operateur', off: [0.45, 0.2] },
        deliver: { item: { name: "le robot-chien de l'opératrice", kind: 'dog', col: '#94a3b8', col2: '#22d3ee' }, spots: [[5, 3], [3, 5], [5, 7]],
          wrong: p => `« Ce n'est pas Octet ! Ce robot-chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est la solution de 4x − 5 = 15, son ordonnée vaut 2² − 1. »` },
        clue: "L'opératrice : abscisse, la valeur de 5x − 4 pour x = 3 ; ordonnée, 2³ + 2. Son robot-chien : abscisse, la solution de 4x − 5 = 15 ; ordonnée, 2² − 1. Trois se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "L'opératrice : 5 × 3 − 4 = 11 ; 2³ + 2 = 8 + 2 = 10. Elle est en (11 ; 10). Son robot-chien : 4x = 20, donc x = 5 ; 2² − 1 = 4 − 1 = 3. Il est en (5 ; 3).",
        found: "« Octet ! » Il était en (5 ; 3). « Le voleur se cache derrière l'usine. Son abscisse : la valeur de x² − 3x − 1 pour x = 5. Son ordonnée : 2⁴ − 3. »",
        proof: [['pt', [11, 10], ''], ['pt', [5, 3], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [9, 13], who: { id: 'courtcircuit', ...THIEF('Court-Circuit', '#475569', '#facc15'), off: [0.3, 0.35] },
        clue: "Le voleur. Son abscisse : la valeur de x² − 3x − 1 pour x = 5. Son ordonnée : 2⁴ − 3.",
        hint: "5² − 3 × 5 − 1 = 25 − 15 − 1 = 9. Et 2⁴ − 3 = 16 − 3 = 13.",
        found: "Court-Circuit, la puce collée sur le front ! « Je voulais devenir aussi malin que le chef… Mais avec sa puce, je sais seulement compter jusqu'à 2¹⁰, et ça ne sert à rien pour danser. Reprends-la. »",
        proof: [['pt', [9, 13], '(9 ; 13)']] }
    ]
  }
};
