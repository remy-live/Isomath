/* La cité sous les mers — un monde de conte au fond de l'océan : le palais du roi Triton, les maisons-bulles, les colonnes englouties, le coquillage géant et sa perle,
   les coraux, les algues qui ondulent, les bancs de poissons, les méduses, les bulles qui montent.
   Repère : origine dans le coin de la cité, 1 carreau = 2 m, coordonnées de 0 à 14 (4e : nombres relatifs, fonctions — image, antécédent, lecture graphique, équations).
   Un intérieur fermé (pas de pluie ni de pigeons sous l'eau), sans murs : le sable s'arrête au bord du grand bleu.
   Manipulations : la machine à bulles (f(x) = −2x + 8), le graphique des plongeurs (g(x) = 10 − 0,5x), la stèle gravée (tableau de valeurs), le profondimètre (relatifs),
   l'orgue de coquillages (2n − 7), les bonbonnes d'air (à transvaser), les anneaux de corail (tours de Hanoï) ; et les perles à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeConePart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique, porteEtFenetres } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const SABLE = '#e6dcae', SABLE2 = '#d8cc98', BLEU = '#0b4a6e', PIERRE = '#b8c4c2', PIERRE2 = '#98a8a6', VERRE = '#a5f3fc', NACRE = '#fbcfe8', OR = '#facc15', ALGUE = '#2f9e6a', ALGUE2 = '#3fbf7f';
const CORAUX = ['#fb7185', '#f97316', '#e879f9', '#f43f5e', '#fb923c'];
const F = x => -2 * x + 8, G = x => 10 - 0.5 * x;   /* la machine à bulles, le graphique des plongeurs */

export default {
  id: 'abysses',
  label: 'La cité sous les mers', icon: '🐚', meta: '1 carreau = 2 m • origine dans le coin de la cité', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('abysses', { half: 7, origin: 'coin', salle: true, bg: BLEU, seed: 877, walkers: 6, crowd: ['nageur', 'surfeuse', 'cosmonaute', 'marin', 'nageur', 'capitaine'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(877), P = (...parts) => C.parts.push(...parts);
    /* ---------- le sable, les allées de coquillages pilés ---------- */
    L.rect(0, 0, 14, 14, SABLE);
    L.path([[7, 0.4], [7, 4.4], [8.6, 7.0], [9.8, 9.4], [10.2, 10.2]], 0.6, '#f5efd6'); L.path([[7, 4.4], [4.4, 4.0], [3.0, 3.4]], 0.5, '#f5efd6'); L.path([[8.6, 7.0], [11.4, 6.4]], 0.5, '#f5efd6'); L.path([[8.6, 7.0], [5.6, 9.8], [4.0, 10.6]], 0.45, '#f5efd6');
    for (let k = 0; k < 9; k++) L.disc(1 + rnd() * 12, 1 + rnd() * 12, 0.5 + rnd() * 0.5, SABLE2);   /* des rides plus sombres dans le sable */
    /* ---------- le palais du roi Triton : une coupole turquoise, six colonnes, une flèche d'or ---------- */
    const [kx, ky] = [11.3, 11.7];
    P(makeCylPart(X(kx), Y(ky), 0, 1.25, 0.14, 18, PIERRE, PIERRE2, { smooth: true }), makeCylPart(X(kx), Y(ky), 0.14, 0.85, 0.95, 16, '#d9f2ee', '#d9f2ee', { smooth: true }), makeCylPart(X(kx), Y(ky), 1.09, 1.12, 0.09, 18, PIERRE, PIERRE, { smooth: true, closeBottom: true }),
      makeDomePart(X(kx), Y(ky), 1.18, 0.98, 0.98, 0.8, 16, 5, '#2dd4bf', { closeBottom: true }), makeCylPart(X(kx), Y(ky), 1.96, 0.035, 0.5, 6, OR, OR), makeBallPart(X(kx), Y(ky), 2.5, 0.08, 7, 4, OR),
      ...Array.from({ length: 6 }, (_, k) => { const a = k * TAU / 6 + 0.26; return makeCylPart(X(kx + Math.cos(a) * 1.05), Y(ky + Math.sin(a) * 1.05), 0.14, 0.08, 0.95, 8, PIERRE, PIERRE, { smooth: true }); }),
      makeBlobPart(X(kx - 0.56), Y(ky - 0.56), 0.5, 0.2, 0.2, 0.36, 9, 4, '#0f766e'), makeBlobPart(X(kx + 0.58), Y(ky - 0.58), 0.72, 0.11, 0.11, 0.14, 8, 4, VERRE), makeBlobPart(X(kx - 0.58), Y(ky + 0.58), 0.72, 0.11, 0.11, 0.14, 8, 4, VERRE));
    L.solidCirc(kx, ky, 1.27); L.poi('Le palais du roi Triton', kx, ky, 2.5, 'Le palais du roi Triton : une coupole turquoise portée par six colonnes, à 40 m sous la surface.');
    /* ---------- les maisons-bulles : un socle de pierre, une bulle de verre, une lanterne ---------- */
    const maison = (x, y, col, name) => {
      const r = 0.5;
      P(makeCylPart(X(x), Y(y), 0, r + 0.08, 0.16, 12, PIERRE, PIERRE2, { smooth: true }), makeCylPart(X(x), Y(y), 0.16, r, 0.5, 12, col, col, { smooth: true }), makeDomePart(X(x), Y(y), 0.66, r + 0.04, r + 0.04, 0.56, 12, 5, VERRE, { closeBottom: true }), makeCylPart(X(x), Y(y), 1.2, 0.02, 0.2, 5, PIERRE2, PIERRE2), makeBallPart(X(x), Y(y), 1.44, 0.055, 6, 4, OR),
        ...porteEtFenetres(X(x), Y(y), r, '#0f766e', '#fef08a'));
      L.solidCirc(x, y, r + 0.1); L.poi(name, x, y, 1.6, `${name} : sous sa bulle de verre, on respire comme à la surface.`);
    };
    maison(2.4, 2.4, '#fda4af', 'La maison de la gardienne'); maison(1.6, 4.9, '#93c5fd', 'La maison du scaphandrier'); maison(4.7, 2.0, '#fcd34d', 'La maison de la dresseuse');
    /* ---------- les colonnes englouties (certaines sont cassées) ---------- */
    for (const [x, y, h] of [[5.6, 0.8, 1.3], [8.4, 0.8, 1.3], [0.7, 0.8, 0.6], [13.3, 0.8, 1.1], [13.3, 13.3, 0.5], [0.8, 13.2, 1.2], [13.2, 3.6, 0.8]]) {
      P(makeCylPart(X(x), Y(y), 0, 0.22, 0.1, 9, PIERRE2, PIERRE, { smooth: true }), makeCylPart(X(x), Y(y), 0.1, 0.15, h, 9, PIERRE, PIERRE, { smooth: true }), ...(h > 1 ? [makeCylPart(X(x), Y(y), h + 0.1, 0.22, 0.09, 9, PIERRE2, PIERRE, { smooth: true, closeBottom: true })] : [makeBlobPart(X(x + 0.34), Y(y + 0.1), 0.09, 0.2, 0.13, 0.09, 7, 3, PIERRE2)]));
      L.solidCirc(x, y, 0.23); }
    /* ---------- le coquillage géant et sa perle ---------- */
    const [qx, qy] = [3.0, 11.3];
    P(makeBlobPart(X(qx), Y(qy), 0.12, 0.62, 0.52, 0.14, 12, 4, NACRE), makeDomePart(X(qx + 0.12), Y(qy + 0.2), 0.14, 0.6, 0.42, 0.72, 12, 5, '#f9a8d4'), makeBallPart(X(qx - 0.06), Y(qy - 0.08), 0.36, 0.15, 9, 6, '#ffffff'),
      ...Array.from({ length: 7 }, (_, k) => makeBlobPart(X(qx + Math.cos(k * 0.5 - 0.3) * 0.6), Y(qy + Math.sin(k * 0.5 - 0.3) * 0.5), 0.14, 0.07, 0.07, 0.05, 5, 3, '#fdf2f8')));
    L.solidCirc(qx, qy, 0.62); L.poi('Le coquillage géant', qx, qy, 1.0, 'Le coquillage géant : il met cent ans à fabriquer une perle grosse comme un melon.');
    /* ---------- les coraux : des branches qui montent, une boule au bout ---------- */
    [[0.9, 6.8], [13.2, 8.4], [5.6, 13.2], [9.0, 13.3], [13.3, 6.8], [0.8, 10.0], [6.2, 6.0], [10.6, 2.0], [12.2, 1.6], [3.6, 7.6]].forEach(([x, y], i) => {
      const col = CORAUX[i % 5], n = 4 + (i % 3);
      P(makeBlobPart(X(x), Y(y), 0.06, 0.2, 0.2, 0.08, 8, 3, PIERRE2));
      for (let k = 0; k < n; k++) { const a = k * TAU / n + i, r = 0.1 + rnd() * 0.16, h = 0.4 + rnd() * 0.5, tip = [x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, h]; L.rod([x + Math.cos(a) * 0.05, y + Math.sin(a) * 0.05, 0.04], [x + Math.cos(a) * r, y + Math.sin(a) * r, h * 0.55], 0.045, col); L.rod([x + Math.cos(a) * r, y + Math.sin(a) * r, h * 0.55], tip, 0.035, col); P(makeBallPart(X(tip[0]), Y(tip[1]), tip[2], 0.06, 6, 4, col)); }
      L.solidCirc(x, y, 0.22);
    });
    /* ---------- les algues qui ondulent ---------- */
    [[1.2, 8.6], [4.0, 13.2], [12.4, 4.6], [7.6, 5.6], [10.4, 8.0], [2.0, 0.9], [9.8, 0.7], [5.0, 8.4], [13.3, 10.6], [0.7, 12.0], [6.4, 11.2], [11.6, 9.4]].forEach(([x, y], i) =>
      L.anim([[-0.07, 0, 0.6], [0.06, 0.05, 0.85], [0.02, -0.07, 0.5]].map(([dx, dy, h], k) => makeBlobPart(dx, dy, h / 2, 0.035, 0.035, h / 2, 6, 5, k % 2 ? ALGUE2 : ALGUE)), t => M4.mul(M4.T(X(x), Y(y), 0), M4.mul(M4.RX(Math.sin(t * 1.1 + i) * 0.16), M4.RY(Math.cos(t * 0.9 + i * 2) * 0.12)))));
    /* ---------- la vie du grand bleu : bancs de poissons, méduses, bulles, une tortue ---------- */
    const poisson = (dx, dy, dz, c1, c2) => [makeBlobPart(dx, dy, dz, 0.07, 0.14, 0.06, 7, 4, c1), makeConePart(dx, dy - 0.2, dz - 0.05, 0.06, 0.1, 4, c2, { closeBottom: true })];
    [[4.4, 6.0, 1.3, 1.3, 0.5, '#f97316', '#ffffff'], [12.4, 1.6, 0.9, 1.9, -0.4, '#38bdf8', '#fde047'], [6.6, 11.8, 1.2, 2.4, 0.33, '#fde047', '#0ea5e9']].forEach(([x, y, r, z, v, c1, c2]) =>
      L.anim(Array.from({ length: 6 }, (_, k) => { const a = k * 0.42; return poisson(Math.cos(a) * r * (1 - (k % 2) * 0.14), Math.sin(a) * r * (1 - (k % 2) * 0.14), (k % 3) * 0.12, c1, c2).map(p => p); }).flat(), t => M4.mul(M4.T(X(x), Y(y), z), M4.RZ(t * v))));
    [[2.8, 8.8, '#f0abfc'], [8.8, 11.4, '#a5b4fc'], [11.8, 3.0, '#fda4af']].forEach(([x, y, col], i) =>
      L.anim([makeDomePart(0, 0, 0, 0.2, 0.2, 0.16, 9, 4, col, { closeBottom: true }), ...[0, 1, 2, 3, 4].map(k => makeCylPart(Math.cos(k * TAU / 5) * 0.11, Math.sin(k * TAU / 5) * 0.11, -0.34, 0.014, 0.34, 4, col, col))], t => M4.T(X(x) + Math.sin(t * 0.3 + i) * 0.5, Y(y) + Math.cos(t * 0.25 + i) * 0.5, 1.7 + i * 0.3 + Math.sin(t * 1.2 + i) * 0.22)));
    for (let j = 0; j < 4; j++) L.anim(Array.from({ length: 7 }, (_, k) => makeBallPart(X(1 + ((k * 5.3 + j * 3.1) % 12)), Y(1 + ((k * 3.7 + j * 4.3) % 12)), 0, 0.03 + (k % 3) * 0.012, 5, 3, '#e0f7ff')), t => M4.T(Math.sin(t + j) * 0.06, 0, ((t * 0.35 + j * 0.8) % 3.2)));
    L.anim([makeBlobPart(0, 0, 0, 0.2, 0.26, 0.09, 9, 4, '#4d7c0f'), makeBallPart(0, 0.3, 0, 0.07, 6, 4, '#84cc16'), ...[[0.2, 0.14], [-0.2, 0.14], [0.17, -0.16], [-0.17, -0.16]].map(([dx, dy]) => makeBlobPart(dx, dy, -0.02, 0.09, 0.06, 0.02, 5, 3, '#84cc16'))], t => M4.mul(M4.T(X(7) + Math.cos(t * 0.16) * 4.6, Y(7.4) + Math.sin(t * 0.16) * 4.2, 2.5 + Math.sin(t * 0.5) * 0.2), M4.RZ(t * 0.16)));
    /* ---------- la machine à bulles : f(x) = −2x + 8 ; le graphique des plongeurs : g(x) = 10 − 0,5x ---------- */
    machineANombres(C, L, { x: 9.6, y: 3.4, name: 'La machine à bulles', icon: '💦', who: 'La gardienne des bulles', f: F, calc: x => `f(${nbFr(x)}) = −2 × ${x < 0 ? `(${nbFr(x)})` : nbFr(x)} + 8`, undo: 'enlève 8, puis divise par −2',
      intro: "La machine à bulles. On y verse un nombre : elle le multiplie par −2, puis ajoute 8. C'est la fonction f(x) = −2x + 8. La gardienne te lance un défi : faire sortir le nombre de bulles qu'elle demande. Attention aux signes !",
      poi: 'La machine à bulles : f(x) = −2x + 8. Plus le nombre versé est grand, plus le résultat est petit.',
      voeux: [[1, [1, 3, -4, 7]], [-1, [5, -1, 1, -12]], [4, [0, 8, 4, -4]], [5, [-2, 5, 3, 9]], [-2, [2, -2, 12, 6]], [2.5, [3, 5.5, 2.5, 1.5]]],
      cols: { corps: '#0e7490', corps2: '#155e75', cercle: OR, bec: '#fb7185', bec2: '#e11d48', tuyau: PIERRE, roue1: OR, roue2: '#fb7185', bille: '#e0f7ff', lampe: '#a3e635' } });
    panneauGraphique(C, L, { x: 6.6, y: 8.2, name: 'Le graphique des plongeurs', f: G, fname: 'g', cols: { bois: PIERRE, bois2: PIERRE2, planche: '#f0fdfa', trait: '#0d9488' },
      intro: "Les plongeurs ont gravé la fonction g : l'air qu'il reste dans la bonbonne (en litres) selon le temps passé sous l'eau (en minutes). Pour lire une image, on part de l'axe horizontal, on rejoint la droite, on lit la hauteur.",
      ask: [{ q: 'Sur le graphique, quelle est l\'image de 4 par g ?', answer: G(4), hint: 'Pars de 4 sur l\'axe horizontal, monte jusqu\'à la droite verte, et lis la hauteur sur l\'axe vertical.' },
        { q: 'Quel est l\'antécédent de 6 par g ?', answer: 8, hint: 'Pars de 6 sur l\'axe vertical, va jusqu\'à la droite verte, et descends lire le nombre sur l\'axe horizontal.' },
        { q: 'Quand x augmente de 2, de combien g(x) diminue-t-il ?', answer: 1, hint: 'Compare g(0) = 10 et g(2) = 9.' }],
      again: 'g(x) = 10 − 0,5x : la droite part de la hauteur 10 et descend de 1 tous les 2 carreaux.' });
    /* ---------- la stèle gravée : un tableau de valeurs avec des nombres négatifs ---------- */
    const [sx, sy] = [4.6, 6.6];
    P(makeCylPart(X(sx), Y(sy), 0, 0.3, 0.1, 10, PIERRE2, PIERRE, { smooth: true }), makeBlobPart(X(sx), Y(sy), 0.6, 0.26, 0.09, 0.56, 10, 5, PIERRE), ...[0.42, 0.6, 0.78].map(z => makeBlobPart(X(sx), Y(sy - 0.085), z, 0.15, 0.012, 0.02, 5, 3, '#0f766e')));
    L.solidCirc(sx, sy, 0.3);
    L.gadget({ id: 'stele', x: sx, y: sy - 0.9, at: [sx, sy, 1.2], r: 0.5, name: 'La stèle gravée', verb: 'Déchiffrer', icon: '🗿', dur: 1.2,
      text: "Sur la vieille stèle, les Atlantes ont gravé un tableau de valeurs. Le sable a effacé une case.",
      ask: { q: 'Quel nombre manque dans le tableau ?', answer: -9, signed: true, hint: 'Chaque nombre de la seconde ligne est celui du dessus multiplié par −3 : h(x) = −3x.',
        html: '<table class="dlg-table"><tr><th>x</th><td>−2</td><td>0</td><td>1</td><td>3</td></tr><tr><th>h(x)</th><td>6</td><td>0</td><td>−3</td><td>?</td></tr></table>' },
      again: 'h(x) = −3x : un positif fois un négatif donne un négatif ; deux négatifs, un positif.' });
    /* ---------- le profondimètre (un cadran sur pied), l'orgue de coquillages ---------- */
    const [dx0, dy0] = [12.4, 5.4];
    L.cyl(dx0, dy0, 0.18, 0.08, PIERRE2, { n: 9 }); L.cyl(dx0, dy0, 0.04, 0.8, '#b45309', { n: 7, ghost: true });
    P(makeBlobPart(X(dx0), Y(dy0), 0.98, 0.24, 0.07, 0.24, 12, 6, '#b45309'), makeBlobPart(X(dx0), Y(dy0 - 0.05), 0.98, 0.19, 0.03, 0.19, 12, 6, '#f0fdfa')); L.rod([dx0, dy0 - 0.085, 0.98], [dx0 + 0.1, dy0 - 0.085, 0.86], 0.012, '#dc2626');
    L.gadget({ id: 'profondeur', x: dx0, y: dy0 - 0.9, at: [dx0, dy0, 1.2], r: 0.5, name: 'Le profondimètre', verb: 'Lire', icon: '🗺️', dur: 1.2,
      text: "Le profondimètre indique l'altitude : la surface est à 0 m, la cité à −40 m. Chaque montée s'ajoute, chaque descente se retranche.",
      ask: [{ q: 'Un plongeur part de la cité (−40 m) et monte de 15 m. À quelle altitude est-il ?', answer: -25, signed: true, hint: '−40 + 15 : on se rapproche de 0.' }, { q: 'De −25 m, il redescend de 30 m. Quelle est son altitude ?', answer: -55, signed: true, hint: '−25 − 30 : on s\'éloigne encore de 0.' },
        { q: 'La fosse est à −120 m. Combien de mètres sous la cité (−40 m) se trouve-t-elle ?', answer: 80, hint: 'L\'écart entre −40 et −120 : −40 − (−120).' }], again: 'Sur l\'axe des altitudes, monter c\'est ajouter, descendre c\'est soustraire.' });
    const [ox, oy] = [12.6, 8.9];
    for (let k = 0; k < 6; k++) { const h = 0.5 + k * 0.16; P(makeCylPart(X(ox), Y(oy - 0.4 + k * 0.16), 0, 0.07, h, 7, k % 2 ? NACRE : '#f9a8d4', '#fdf2f8', { smooth: true }), makeBlobPart(X(ox), Y(oy - 0.4 + k * 0.16), h, 0.085, 0.085, 0.04, 7, 3, '#fdf2f8')); }
    L.solidRect(ox, oy, 0.2, 1.0);
    L.gadget({ id: 'orgue', x: ox - 0.9, y: oy, at: [ox, oy, 1.4], r: 0.5, name: "L'orgue de coquillages", verb: 'Jouer de', icon: '🎶', dur: 2,
      text: "L'orgue de coquillages : le tuyau numéro n joue la note 2n − 7. Les premiers tuyaux jouent donc des notes négatives, très graves.",
      ask: [{ q: 'Quelle note joue le tuyau numéro 3 ?', answer: -1, signed: true, hint: '2 × 3 − 7 = 6 − 7.' }, { q: 'Quel tuyau joue la note 9 ?', answer: 8, hint: '2n − 7 = 9 : il faut que 2n = 16.' }], again: 'Du grave à l\'aigu : −5, −3, −1, 1, 3, 5… on ajoute 2 à chaque tuyau.',
      sfx: [[196, 0.25, 'sine', 0.06, 0], [262, 0.25, 'sine', 0.06, 0.3], [330, 0.25, 'sine', 0.06, 0.6], [392, 0.5, 'sine', 0.06, 0.9]] });
    /* ---------- deux casse-tête : les bonbonnes d'air, les anneaux de corail ---------- */
    L.gadget({ id: 'bonbonnes', x: 7.4, y: 11.5, at: [7.4, 12.4, 0.8], r: 0.5, name: "Les bonbonnes d'air", verb: 'Transvaser', icon: '🏊', dur: 2,
      text: "Pour remonter à la surface, le scaphandrier a besoin d'exactement 4 litres d'air. Il n'a que deux bonbonnes sans cadran : une de 7 litres et une de 5 litres.",
      prop() { for (const [d, h] of [[-0.17, 0.4], [0.17, 0.3]]) { L.cyl(7.4 + d, 12.4, 0.12, h, '#facc15', { n: 10, top: '#eab308' }); P(makeBlobPart(X(7.4 + d), Y(12.4), h, 0.12, 0.12, 0.08, 9, 3, '#facc15'), makeCylPart(X(7.4 + d), Y(12.4), h + 0.06, 0.03, 0.07, 6, PIERRE2, PIERRE2)); } },
      game: { kind: 'jugs', a: 7, b: 5, goal: 4, names: ['la bonbonne de 7 L', 'la bonbonne de 5 L'] }, done: 'Quatre litres tout rond : 7 + 7 − 5 − 5 = 4.' });
    L.gadget({ id: 'anneauxcorail', x: 2.3, y: 8.0, at: [1.4, 8.0, 0.8], r: 0.5, name: 'Les anneaux de corail', verb: 'Empiler', icon: '🐚', dur: 2,
      text: "Quatre anneaux de corail, du plus grand au plus petit, à porter sur le piquet de droite. Un seul à la fois, et jamais un grand sur un petit !",
      prop() { for (let k = 0; k < 4; k++) P(makeCylPart(X(1.4), Y(8.0), k * 0.07, 0.3 - k * 0.055, 0.07, 12, CORAUX[k], CORAUX[k], { smooth: true, closeBottom: k > 0 })); L.solidCirc(1.4, 8.0, 0.3); },
      game: { kind: 'hanoi', n: 4, skin: { nom: ['anneau', 'anneaux'], cols: CORAUX.slice(0, 4).reverse() } }, done: 'Quinze coups, le minimum : 2 × 2 × 2 × 2 − 1.' });
    /* ---------- cinq perles à ramasser ---------- */
    [[1.0, 2.0], [6.0, 3.2], [11.0, 4.6], [9.2, 12.6], [4.6, 12.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'perle' + i, group: 'perles', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les perles' : 'Une perle', verb: 'Ramasser', icon: '⚪',
        done: 'Cinq perles. La première vaut −2 (elle est fêlée), puis chacune vaut 3 de plus : −2, 1, 4, 7, 10… 20 écus en tout.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.1, 0.07, 8, 5, '#f8fafc'), makeBallPart(0.025, -0.02, 0.13, 0.02, 5, 3, '#ffffff')]);
    });
    /* ---------- les gens de la cité ---------- */
    L.cast(6.0, 5.2, 'Une nageuse', 'surfeuse', "« Multiplier par un nombre négatif, ça retourne tout : les grands deviennent petits. −2 × 5 = −10, mais −2 × (−5) = 10. »");
    L.cast(10.6, 8.8, 'Un vieux marin', 'marin', "« L'antécédent de 0 par f, c'est le nombre qui donne zéro bulle : −2x + 8 = 0, donc x = 4. »");
    L.cast(3.8, 5.4, 'Un jeune plongeur', 'nageur', "« Quand une droite descend, c'est que le nombre devant x est négatif. Regarde le graphique des plongeurs ! »");
    L.spot(7, 3.2, 0.9, '🐚', 'La cité sous les mers', 'La cité est posée à 40 m sous la surface. Ses habitants comptent les profondeurs avec des nombres négatifs.');
    L.course(8.4, 1.8, 'La petite messagère', 'surfeuse');
    L.chase(1.2, 10.8, 'Bernard le crabe pressé', { col: '#dc2626', col2: '#fde047', boast: 'Je marche de travers, mais je calcule droit : −3 × (−3) = 9 !' });
    L.spawn(7, 1.0);
    L.dress({ on: 'tout', mix: [['rocher', 4, PIERRE, PIERRE2], ['jarre', 2], ['rocher', 2, '#a3b8b4', '#8aa09c'], ['bouee', 1]], n: 9 });
    L.details({ on: 'tout', step: 0.6, mix: [['coquillage', 4, ['#fdf2f8', NACRE, '#fde68a']], ['caillou', 3, [PIERRE, PIERRE2]], ['herbier', 2, [ALGUE, ALGUE2]], [null, 4, ['']]] });
    return C;
  },
  quest: {
    title: 'Le trident du roi Triton', piece: 'le trident',
    intro: "Bienvenue dans la cité sous les mers, à 40 m sous la surface ! Maisons-bulles, coraux, colonnes englouties… L'origine du repère est dans le coin de la cité, et 1 carreau = 2 m. Ici, on compte avec des nombres négatifs : essaie la machine à bulles !",
    steps: [
      { lvl: '4e', title: 'Le roi Triton', at: [7, 4], who: { id: 'triton', name: 'Le roi Triton', look: 'capitaine', off: [-0.45, 0.2] },
        clue: "Le roi Triton t'attend sur l'allée de coquillages, au point (7 ; 4).",
        hint: "Abscisse 7, ordonnée 4 : là où l'allée se sépare.",
        found: "« Mon trident a disparu ! Va voir la gardienne des bulles. Sa machine applique f(x) = −2x + 8 : son abscisse est f(−1), son ordonnée est f(1). »" },
      { lvl: '4e', title: 'La gardienne des bulles', at: [10, 6], who: { id: 'gardienne', name: 'La gardienne des bulles', look: 'surfeuse', off: [0.45, 0.2] },
        clue: "La gardienne des bulles. Sa machine applique f(x) = −2x + 8 : son abscisse est f(−1), son ordonnée est f(1).",
        hint: "f(−1) = −2 × (−1) + 8 = 2 + 8 = 10. f(1) = −2 × 1 + 8 = −2 + 8 = 6. Attention au produit de deux négatifs !",
        found: "« Quelqu'un a fait tourner ma machine cette nuit : il n'en est sorti aucune bulle, zéro ! Le nombre qu'il a versé est l'abscisse de sa trace. Son ordonnée est l'image de −2. »",
        quiz: { q: 'Par f(x) = −2x + 8, quel nombre a pour image 0 ?', opts: ['4', '8', '−4', '0'], ok: 0, why: '−2x + 8 = 0 donne −2x = −8, donc x = 4. (8, c\'est l\'image de 0.)' } },
      { lvl: '4e', title: 'Des écailles dans le sable', at: [4, 12],
        clue: "Une trace à inspecter. Son abscisse : le nombre dont l'image par f(x) = −2x + 8 est 0. Son ordonnée : l'image de −2 par f.",
        hint: "−2x + 8 = 0 : il faut que 2x = 8, donc x = 4. Et f(−2) = −2 × (−2) + 8 = 4 + 8 = 12.",
        trace: 'ecailles+galet', found: "Des écailles brillantes, et un galet gravé : « Lis le graphique des plongeurs : l'image de 4 par g est mon abscisse, l'antécédent de 9 est mon ordonnée. — Le scaphandrier »",
        proof: [['pt', [4, 12], '(4 ; 12)']] },
      { lvl: '4e', title: 'Le scaphandrier', at: [8, 2], who: { id: 'scaphandrier', name: 'Le scaphandrier', look: 'cosmonaute', off: [-0.45, 0.25] },
        clue: "Le scaphandrier. Sur le graphique des plongeurs : l'image de 4 par g est son abscisse, l'antécédent de 9 par g est son ordonnée.",
        hint: "Va lire le graphique. Image de 4 : on part de 4 en bas, on monte jusqu'à la droite, on lit 8. Antécédent de 9 : on part de la hauteur 9, on rejoint la droite, on descend lire 2.",
        found: "« Par mon hublot, j'ai vu une ombre filer entre les coraux. La dresseuse l'a vue aussi. Son abscisse : −5 + 17. Son ordonnée : −3 × (−3) − 2. »",
        quiz: { q: 'Combien vaut −3 × (−3) − 2 ?', opts: ['7', '−11', '−7', '11'], ok: 0, why: 'Le produit de deux négatifs est positif : −3 × (−3) = 9. Puis 9 − 2 = 7.' } },
      { lvl: '4e', title: 'Le poisson-chat de la dresseuse', at: [12, 7], who: { id: 'livr', name: 'La dresseuse', look: 'nageur', off: [-0.45, 0.2] },
        deliver: { item: { name: 'le poisson-chat de la dresseuse', kind: 'cat', col: '#64748b', col2: '#e2e8f0' }, spots: [[3, 9], [3, 7], [5, 9]],
          wrong: p => `« Ce n'est pas Moustache ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est la solution de 3x + 2 = 11, son ordonnée est l'image de −0,5 par f(x) = −2x + 8. »` },
        clue: "La dresseuse : abscisse, −5 + 17 ; ordonnée, −3 × (−3) − 2. Son poisson-chat s'est sauvé : abscisse, la solution de 3x + 2 = 11 ; ordonnée, l'image de −0,5 par f(x) = −2x + 8. Trois se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "La dresseuse : −5 + 17 = 12 ; −3 × (−3) − 2 = 9 − 2 = 7. Elle est en (12 ; 7). Son poisson-chat : 3x = 9, x = 3 ; f(−0,5) = −2 × (−0,5) + 8 = 1 + 8 = 9. Il est en (3 ; 9).",
        found: "« Moustache ! » Il était en (3 ; 9). « L'ombre se cache derrière le graphique. Son abscisse : l'image de 3 par k(x) = x² − 3. Son ordonnée : la solution de 2x − 9 = x + 1. »",
        proof: [['pt', [12, 7], ''], ['pt', [3, 9], 'le bon']] },
      { lvl: '4e', title: 'Le voleur', at: [6, 10], who: { id: 'murene', ...THIEF('La Murène Masquée', '#365314', '#a3e635'), off: [0.4, 0.4] },
        clue: "Le voleur. Son abscisse : l'image de 3 par k(x) = x² − 3. Son ordonnée : la solution de 2x − 9 = x + 1.",
        hint: "k(3) = 3² − 3 = 9 − 3 = 6. Pour l'équation : on enlève x des deux côtés, x − 9 = 1, donc x = 10.",
        found: "La Murène Masquée, le trident entre les dents ! « Ve voulais vuste me curer les dents avec… » Elle le lâche. « Pardon. Il est trop lourd, de toute façon : il me faisait couler. »",
        proof: [['pt', [6, 10], '(6 ; 10)']] }
    ]
  }
};
