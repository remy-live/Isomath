/* Le royaume des bonbons — un monde de conte tout en sucre : le château en pain d'épices, le lac de chocolat et sa fontaine, les sucettes géantes,
   les cannes à sucre, les cupcakes géants, les maisons-gâteaux, les macarons où l'on s'assoit, la barbe à papa qui passe dans le ciel.
   Repère : origine dans le coin du royaume, 1 carreau = 2 m, coordonnées de 0 à 14 (5e : programmes de calcul, proportionnalité, fractions et pourcentages).
   Manipulations : la machine à bonbons (ajoute 3, puis multiplie par 2), le graphique des prix (proportionnalité : 1,5 écu la sucette), le livre de recettes
   (tableau de proportionnalité), le pèse-bonbons (fractions, pourcentages), la fontaine de limonade, les pots de sirop (à transvaser), le gâteau à étages (tours de Hanoï) ;
   et les dragées dorées à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeConePart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique, porteEtFenetres } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const SUCRE = '#fbd3e3', CREME = '#fff7ed', CHOCO = '#7b4a2b', CHOCO2 = '#5c3317', EPICES = '#c07a3e', EPICES2 = '#a5642c', ROSE = '#f472b6', MENTHE = '#6ee7b7', CITRON = '#fde047', FRAISE = '#ef4444', GLACE = '#ffffff';
const BONBONS = [FRAISE, '#f97316', CITRON, '#22c55e', '#38bdf8', '#a855f7', ROSE];
const PROG = x => (x + 3) * 2, PRIX = x => 1.5 * x;   /* la machine à bonbons, le graphique des prix */

export default {
  id: 'bonbons',
  label: 'Le royaume des bonbons', icon: '🍭', meta: '1 carreau = 2 m • origine dans le coin du royaume', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('bonbons', { half: 7, origin: 'coin', ground: SUCRE, bg: '#ffe9f3', seed: 853, walkers: 7, crowd: ['confiseuse', 'cuisinier', 'kid', 'glacier', 'boulangere', 'kid', 'chef'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(853), P = (...parts) => C.parts.push(...parts);
    /* ---------- les allées de biscuit, le lac de chocolat et sa fontaine ---------- */
    L.path([[7, 0.4], [7, 3.6], [8.6, 6.4], [9.8, 9.2], [10.4, 10.4]], 0.6, CREME); L.path([[7, 3.6], [4.6, 4.6], [3.2, 6.8]], 0.5, CREME); L.path([[8.6, 6.4], [11.2, 4.6], [11.6, 3.0]], 0.5, CREME); L.path([[8.6, 6.4], [6.4, 9.6], [5.4, 10.6]], 0.45, CREME);
    L.pond(3.2, 10.8, 1.8, 1.25, CHOCO, { fige: true }); L.disc(2.6, 10.5, 0.5, '#8d5a38'); L.disc(3.9, 11.2, 0.36, '#8d5a38');   /* deux reflets plus clairs */
    P(makeCylPart(X(3.2), Y(10.8), 0, 0.42, 0.14, 12, CHOCO2, CHOCO, { smooth: true }), makeCylPart(X(3.2), Y(10.8), 0.14, 0.08, 0.3, 7, CHOCO2, CHOCO2, { smooth: true }), makeCylPart(X(3.2), Y(10.8), 0.44, 0.28, 0.08, 10, CHOCO2, CHOCO, { smooth: true, closeBottom: true }), makeCylPart(X(3.2), Y(10.8), 0.52, 0.06, 0.22, 7, CHOCO2, CHOCO2, { smooth: true }), makeCylPart(X(3.2), Y(10.8), 0.74, 0.16, 0.06, 9, CHOCO2, CHOCO, { smooth: true, closeBottom: true }), makeBallPart(X(3.2), Y(10.8), 0.86, 0.07, 6, 4, FRAISE));
    for (const [x, y, c] of [[2.3, 10.4, GLACE], [4.1, 11.2, '#fbcfe8'], [3.6, 10.0, GLACE], [2.6, 11.5, '#fbcfe8'], [4.3, 10.3, GLACE]]) P(makeCylPart(X(x), Y(y), 0.01, 0.1, 0.1, 9, c, c, { smooth: true }));   /* les guimauves qui flottent */
    L.poi('Le lac de chocolat', 3.2, 10.8, 1.0, 'Le lac de chocolat : 7 m de large, et une fontaine à trois étages au milieu. Les guimauves y flottent.');
    /* ---------- une sucette géante, une canne à sucre, un cupcake géant, un macaron, une boule de gomme ---------- */
    const sucette = (x, y, h, r, c1, c2) => { P(makeCylPart(X(x), Y(y), 0, 0.035, h, 6, GLACE, GLACE, { smooth: true }), makeBallPart(X(x), Y(y), h + r * 0.8, r, 12, 8, c1, { band: c2 }), makeBallPart(X(x), Y(y), h + r * 1.62, r * 0.3, 7, 4, c2)); L.solidCirc(x, y, 0.08); };
    const canne = (x, y, h) => { for (let k = 0; k < 7; k++) L.rod([x, y, k * h / 7], [x, y, (k + 1) * h / 7 + 0.004], 0.055, k % 2 ? GLACE : FRAISE); for (let k = 0; k < 5; k++) { const a0 = k / 5 * Math.PI, a1 = (k + 1) / 5 * Math.PI; L.rod([x + 0.2 - Math.cos(a0) * 0.2, y, h + Math.sin(a0) * 0.2], [x + 0.2 - Math.cos(a1) * 0.2, y, h + Math.sin(a1) * 0.2], 0.055, k % 2 ? FRAISE : GLACE); } L.solidCirc(x, y, 0.08); };
    const cupcake = (x, y, s, papier, creme) => { P(makeCylPart(X(x), Y(y), 0, 0.42 * s, 0.42 * s, 14, papier, papier, { smooth: true }), ...Array.from({ length: 7 }, (_, k) => makeCylPart(X(x + Math.cos(k * TAU / 7) * 0.4 * s), Y(y + Math.sin(k * TAU / 7) * 0.4 * s), 0, 0.05 * s, 0.405 * s, 5, GLACE, GLACE)),
      makeBlobPart(X(x), Y(y), 0.52 * s, 0.52 * s, 0.52 * s, 0.2 * s, 12, 4, creme), makeBlobPart(X(x), Y(y), 0.76 * s, 0.38 * s, 0.38 * s, 0.17 * s, 10, 4, creme), makeBlobPart(X(x), Y(y), 0.96 * s, 0.24 * s, 0.24 * s, 0.14 * s, 9, 4, creme), makeBallPart(X(x), Y(y), 1.14 * s, 0.1 * s, 7, 4, FRAISE)); L.solidCirc(x, y, 0.46 * s); };
    const macaron = (x, y, c) => { P(makeBlobPart(X(x), Y(y), 0.07, 0.26, 0.26, 0.07, 10, 3, c), makeCylPart(X(x), Y(y), 0.1, 0.22, 0.06, 10, CREME, CREME, { smooth: true }), makeBlobPart(X(x), Y(y), 0.2, 0.26, 0.26, 0.08, 10, 3, c)); L.solidCirc(x, y, 0.27); };
    sucette(5.8, 0.9, 1.3, 0.36, FRAISE, GLACE); sucette(9.2, 0.8, 1.0, 0.3, '#38bdf8', GLACE); sucette(13.3, 6.4, 1.5, 0.38, '#a855f7', CITRON); sucette(0.7, 8.9, 1.2, 0.34, '#22c55e', GLACE); sucette(8.9, 13.3, 1.4, 0.36, '#f97316', CITRON); sucette(13.3, 13.2, 1.1, 0.32, ROSE, GLACE); sucette(6.4, 5.6, 0.9, 0.3, CITRON, FRAISE);
    canne(0.6, 0.7, 1.1); canne(13.2, 0.7, 1.3); canne(0.6, 4.4, 0.9); canne(5.2, 6.8, 0.8); canne(11.6, 7.0, 1.0);
    cupcake(13.0, 9.4, 1, '#93c5fd', ROSE); cupcake(0.9, 13.0, 1.15, '#fca5a5', GLACE); cupcake(6.0, 13.3, 0.85, '#c4b5fd', MENTHE);
    L.poi('Le cupcake géant', 0.9, 13.0, 1.6, 'Le plus gros cupcake du royaume : 2,60 m de haut, cerise comprise.');
    macaron(8.0, 8.6, ROSE); macaron(4.2, 8.0, MENTHE); macaron(10.4, 3.6, '#c4b5fd');
    for (let k = 0; k < 9; k++) { const x = [1.6, 3.0, 5.0, 9.6, 12.4, 13.4, 1.0, 7.8, 11.2][k], y = [2.6, 0.8, 12.9, 12.0, 12.6, 3.6, 6.6, 1.2, 0.9][k], r = 0.14 + rnd() * 0.07; P(makeDomePart(X(x), Y(y), 0, r, r, r * 1.2, 9, 4, BONBONS[k % 7], { closeBottom: true })); L.solidCirc(x, y, r); }
    /* ---------- le château en pain d'épices : glaçage au bord du toit, deux tourelles, des boules de gomme ---------- */
    const [kx, ky] = [11.3, 11.7];
    P(makeCylPart(X(kx), Y(ky), 0, 0.95, 1.25, 16, EPICES, EPICES2, { smooth: true }), makeCylPart(X(kx), Y(ky), 1.22, 1.0, 0.07, 16, GLACE, GLACE, { smooth: true, closeBottom: true }), makeConePart(X(kx), Y(ky), 1.29, 0.98, 1.0, 16, ROSE, { closeBottom: true, smooth: true }), makeBallPart(X(kx), Y(ky), 2.34, 0.1, 7, 4, FRAISE),
      ...Array.from({ length: 10 }, (_, k) => makeBlobPart(X(kx + Math.cos(k * TAU / 10) * 0.98), Y(ky + Math.sin(k * TAU / 10) * 0.98), 1.16, 0.09, 0.09, 0.13, 6, 3, GLACE)),   /* le glaçage qui coule */
      ...Array.from({ length: 8 }, (_, k) => makeBallPart(X(kx + Math.cos(k * TAU / 8 + 0.3) * 0.6), Y(ky + Math.sin(k * TAU / 8 + 0.3) * 0.6), 1.72, 0.075, 6, 4, BONBONS[k % 7])),
      makeBlobPart(X(kx - 0.62), Y(ky - 0.62), 0.36, 0.2, 0.2, 0.36, 9, 4, CHOCO2), makeBallPart(X(kx - 0.7), Y(ky - 0.78), 0.38, 0.028, 5, 3, CITRON), makeBlobPart(X(kx + 0.64), Y(ky - 0.64), 0.7, 0.12, 0.12, 0.14, 8, 4, '#fde68a'), makeBlobPart(X(kx - 0.64), Y(ky + 0.64), 0.7, 0.12, 0.12, 0.14, 8, 4, '#fde68a'));
    for (const [dx, dy] of [[1.15, -0.55], [-0.55, 1.15]]) { P(makeCylPart(X(kx + dx), Y(ky + dy), 0, 0.3, 1.6, 10, EPICES, EPICES2, { smooth: true }), makeCylPart(X(kx + dx), Y(ky + dy), 1.57, 0.34, 0.06, 10, GLACE, GLACE, { smooth: true, closeBottom: true }), makeConePart(X(kx + dx), Y(ky + dy), 1.63, 0.34, 0.6, 10, '#a855f7', { closeBottom: true, smooth: true }), makeBallPart(X(kx + dx), Y(ky + dy), 2.26, 0.06, 6, 4, CITRON)); L.solidCirc(kx + dx, ky + dy, 0.32); }
    L.solidCirc(kx, ky, 1.0); L.poi("Le château en pain d'épices", kx, ky, 2.5, "Le château de la reine Praline : des murs en pain d'épices, un toit en sucre rose, et du glaçage qui coule tout autour.");
    /* ---------- les maisons-gâteaux : un biscuit rond, un dôme de crème, une cerise ---------- */
    const maison = (x, y, creme, name) => {
      const r = 0.5;
      P(makeCylPart(X(x), Y(y), 0, r, 0.8, 12, '#f6d7a8', '#f6d7a8', { smooth: true }), makeCylPart(X(x), Y(y), 0.78, 0.62, 0.06, 12, GLACE, GLACE, { smooth: true, closeBottom: true }), makeDomePart(X(x), Y(y), 0.84, 0.6, 0.6, 0.5, 12, 4, creme, { closeBottom: true }), makeBlobPart(X(x), Y(y), 1.36, 0.3, 0.3, 0.14, 9, 3, creme), makeBallPart(X(x), Y(y), 1.56, 0.09, 7, 4, FRAISE),
        ...porteEtFenetres(X(x), Y(y), r, CHOCO, '#fde68a'));
      L.solidCirc(x, y, r + 0.04); L.poi(name, x, y, 1.7, `${name} : un biscuit rond coiffé de crème. On ne mange pas les murs !`);
    };
    maison(12.4, 2.4, ROSE, 'La maison du confiseur'); maison(10.6, 1.6, MENTHE, 'La maison de la marchande'); maison(12.6, 4.8, '#c4b5fd', 'La maison du pâtissier');
    /* ---------- la barbe à papa qui passe dans le ciel ---------- */
    for (const [x, y, z, v, c] of [[5, 5, 3.8, 0.1, '#fbcfe8'], [0.8, 10, 4.0, -0.07, '#bfdbfe']]) L.anim([[0, 0, 0, 0.5], [0.4, 0.1, -0.05, 0.36], [-0.4, -0.05, -0.05, 0.34], [0.05, 0.3, -0.06, 0.3]].map(([dx, dy, dz, r]) => makeBlobPart(dx * 0.7, dy * 0.7, dz * 0.7, r * 0.7, r * 0.7, r * 0.5, 8, 4, c)), t => M4.T(X(x) + Math.sin(t * v) * 1.2, Y(y) + Math.cos(t * v * 0.7) * 0.8, z));
    /* ---------- la machine à bonbons : ajoute 3, puis multiplie par 2 ; le graphique des prix : 1,5 écu la sucette ---------- */
    machineANombres(C, L, { x: 4.0, y: 3.4, name: 'La machine à bonbons', icon: '🍬', verb: 'Mettre un nombre dans', who: 'Le confiseur', f: PROG, calc: x => `(${nbFr(x)} + 3) × 2`, undo: 'divise par 2, puis enlève 3',
      intro: "La machine à bonbons suit un programme de calcul : elle prend un nombre, lui ajoute 3, puis multiplie le résultat par 2. Le confiseur te lance un défi : faire sortir le nombre de bonbons qu'il demande.",
      poi: 'La machine à bonbons : « ajoute 3, puis multiplie par 2 ». Un programme de calcul qui fabrique des bonbons.',
      voeux: [[2, [2, 7, 4, 5]], [0, [3, 0, 6, 1]], [5, [5, 8, 13, 2]], [7, [10, 17, 7, 4]], [10, [26, 13, 10, 23]], [1.5, [4.5, 1.5, 6, 3]]],
      cols: { corps: ROSE, corps2: '#db2777', cercle: GLACE, bec: CITRON, bec2: '#eab308', tuyau: MENTHE, roue1: '#38bdf8', roue2: '#a855f7', bille: FRAISE, lampe: MENTHE } });
    panneauGraphique(C, L, { x: 6.8, y: 8.6, name: 'Le graphique des prix', f: PRIX, fname: 'p', cols: { bois: EPICES, bois2: EPICES2, planche: CREME, trait: '#db2777' },
      intro: "La marchande a tracé le prix à payer (en écus) selon le nombre de sucettes. Les points sont alignés avec l'origine : le prix est proportionnel au nombre de sucettes.",
      ask: [{ q: 'Sur le graphique, combien coûtent 4 sucettes (en écus) ?', answer: PRIX(4), hint: 'Pars de 4 sur l\'axe horizontal, monte jusqu\'à la droite rose, et lis le prix sur l\'axe vertical.' },
        { q: 'Combien de sucettes a-t-on pour 9 écus ?', answer: 6, hint: 'Pars de 9 sur l\'axe vertical, va jusqu\'à la droite rose, et descends lire le nombre de sucettes.' },
        { q: 'Quel est le prix d\'une seule sucette, en écus ? (Sers-toi du prix de 2 sucettes.)', answer: 1.5, hint: '2 sucettes coûtent 3 écus : une seule coûte la moitié.' }],
      again: 'Une droite qui passe par l\'origine : c\'est une situation de proportionnalité. Ici, 1,5 écu par sucette.' });
    /* ---------- le livre de recettes sur son lutrin : un tableau de proportionnalité ---------- */
    const [bx, by] = [9.6, 7.8];
    L.cyl(bx, by, 0.05, 0.5, EPICES2, { n: 7 }); L.cyl(bx, by, 0.16, 0.03, EPICES2, { n: 9, ghost: true }); L.box(bx, by, 0.4, 0.3, 0.04, ROSE, { z: 0.5, top: CREME, ghost: true }); L.box(bx, by, 0.01, 0.3, 0.012, '#db2777', { z: 0.54, ghost: true });
    L.gadget({ id: 'recettes', x: bx + 0.9, y: by, at: [bx, by, 0.9], r: 0.5, name: 'Le livre de recettes', verb: 'Lire', icon: '📖', dur: 1.2,
      text: "Le livre de recettes est ouvert à la page des meringues : le nombre d'œufs est proportionnel au nombre de meringues. Une tache de chocolat cache une case.",
      ask: { q: 'Combien d\'œufs faut-il pour 40 meringues ?', answer: 10, hint: 'Pour 8 meringues il faut 2 œufs : on divise par 4. Ou bien : 40 meringues, c\'est 16 + 24.',
        html: '<table class="dlg-table"><tr><th>meringues</th><td>8</td><td>16</td><td>24</td><td>40</td></tr><tr><th>œufs</th><td>2</td><td>4</td><td>6</td><td>?</td></tr></table>' },
      again: 'Un œuf pour 4 meringues : le coefficient de proportionnalité est 4 (ou un quart, dans l\'autre sens).' });
    /* ---------- le pèse-bonbons (une balance à deux plateaux), la fontaine de limonade ---------- */
    const [px, py] = [9.4, 4.4];
    L.cyl(px, py, 0.2, 0.06, '#eab308', { n: 10 }); L.cyl(px, py, 0.035, 0.7, '#eab308', { n: 7, ghost: true }); L.rod([px - 0.42, py, 0.68], [px + 0.42, py, 0.68], 0.022, '#eab308');
    for (const d of [-0.42, 0.42]) { L.rod([px + d, py, 0.68], [px + d, py, 0.4], 0.008, '#a16207'); P(makeCylPart(X(px + d), Y(py), 0.36, 0.17, 0.03, 9, '#fde047', '#fde047', { smooth: true, closeBottom: true }), ...[0, 1, 2].map(k => makeBallPart(X(px + d + (k - 1) * 0.08), Y(py + (k % 2) * 0.06 - 0.03), 0.43, 0.045, 5, 3, BONBONS[(k * 2 + (d > 0 ? 1 : 0)) % 7]))); }
    L.gadget({ id: 'balance', x: px, y: py - 0.9, at: [px, py, 1.0], r: 0.5, name: 'Le pèse-bonbons', verb: 'Peser sur', icon: '⚖️', dur: 1.4,
      text: "Sur le pèse-bonbons, un bocal de 60 bonbons. La reine veut savoir combien il y en a de chaque parfum.",
      ask: [{ q: 'Un quart des 60 bonbons sont à la fraise. Combien cela fait-il ?', answer: 15, hint: 'Un quart : on divise par 4.' }, { q: '20 % des 60 bonbons sont au citron. Combien cela fait-il ?', answer: 12, hint: '10 % de 60, c\'est 6. 20 %, c\'est le double.' },
        { q: 'Les deux tiers des 60 bonbons sont enrobés de sucre. Combien cela fait-il ?', answer: 40, hint: 'Un tiers de 60, c\'est 20. Deux tiers : 2 × 20.' }], again: 'Prendre une fraction d\'un nombre : on divise par le dénominateur, puis on multiplie par le numérateur.' });
    const [lx, ly] = [2.0, 7.2];
    P(makeCylPart(X(lx), Y(ly), 0, 0.46, 0.22, 12, '#fef9c3', '#fde047', { smooth: true }), makeCylPart(X(lx), Y(ly), 0.22, 0.08, 0.5, 7, GLACE, GLACE, { smooth: true }), makeBlobPart(X(lx), Y(ly), 0.82, 0.2, 0.2, 0.16, 9, 4, CITRON), makeBlobPart(X(lx), Y(ly), 0.95, 0.05, 0.05, 0.05, 5, 3, '#22c55e'));
    L.anim(Array.from({ length: 5 }, (_, k) => makeBallPart(Math.cos(k * TAU / 5) * 0.3, Math.sin(k * TAU / 5) * 0.3, 0, 0.035, 5, 3, '#fef9c3')), t => M4.mul(M4.T(X(lx), Y(ly), 0.3 + 0.25 * Math.abs(Math.sin(t * 2.4))), M4.RZ(t)));
    L.solidCirc(lx, ly, 0.48); L.poi('La fontaine de limonade', lx, ly, 1.2, 'La fontaine de limonade : elle pétille jour et nuit. Chacun y remplit son verre.');
    L.gadget({ id: 'limonade', x: lx + 1.0, y: ly, at: [lx, ly, 1.0], r: 0.5, name: 'La fontaine de limonade', verb: 'Remplir un verre à', icon: '🍋', dur: 1.5,
      text: "La fontaine de limonade remplit tous les verres pareil : avec 3 verres, on a servi 45 centilitres.",
      ask: [{ q: 'Combien de centilitres dans un seul verre ?', answer: 15, hint: '45 ÷ 3.' }, { q: 'Combien de centilitres pour 7 verres ?', answer: 105, hint: '7 × 15.' }], again: 'On passe par l\'unité : un verre, puis autant de verres qu\'on veut.' });
    /* ---------- deux casse-tête : les pots de sirop, le gâteau à étages ---------- */
    L.gadget({ id: 'sirops', x: 7.4, y: 11.35, at: [7.4, 12.2, 0.8], r: 0.5, name: 'Les pots de sirop', verb: 'Transvaser', icon: '🍯', dur: 2,
      text: "La recette demande exactement 2 litres de sirop de fraise. On n'a que deux pots sans graduation : un de 8 litres et un de 5 litres.",
      prop() { for (const [dx, h, col] of [[-0.16, 0.36, FRAISE], [0.16, 0.26, '#f97316']]) { L.cyl(7.4 + dx, 12.2, 0.12, h, col, { n: 10, top: '#fecaca' }); L.cyl(7.4 + dx, 12.2, 0.13, 0.04, GLACE, { z: h, n: 10, ghost: true }); } },
      game: { kind: 'jugs', a: 8, b: 5, goal: 2, names: ['le pot de 8 L', 'le pot de 5 L'] }, done: 'Deux litres tout rond : 5 + 5 − 8 = 2.' });
    L.gadget({ id: 'gateau', x: 2.5, y: 1.6, at: [1.6, 1.6, 0.8], r: 0.5, name: 'Le gâteau à étages', verb: 'Déplacer', icon: '🎂', dur: 2,
      text: "Un gâteau à trois étages, à porter jusqu'au plat de droite. Un seul étage à la fois, et jamais un grand étage sur un petit : il s'écraserait !",
      prop() { for (let k = 0; k < 3; k++) P(makeCylPart(X(1.6), Y(1.6), k * 0.15, 0.32 - k * 0.08, 0.13, 12, ['#f6d7a8', ROSE, CREME][k], GLACE, { smooth: true, closeBottom: k > 0 })); P(makeBallPart(X(1.6), Y(1.6), 0.5, 0.06, 6, 4, FRAISE)); L.solidCirc(1.6, 1.6, 0.33); },
      game: { kind: 'hanoi', n: 3, skin: { nom: ['étage', 'étages'], forme: 'glace', cols: [CREME, ROSE, '#f6d7a8'] } }, done: 'Sept voyages, pas un de plus : le gâteau est intact.' });
    /* ---------- cinq dragées dorées à ramasser ---------- */
    [[1.2, 3.6], [5.6, 4.6], [10.8, 6.0], [9.6, 12.8], [5.2, 12.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'dragee' + i, group: 'dragees', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les dragées dorées' : 'Une dragée dorée', verb: 'Ramasser', icon: '✨',
        done: 'Cinq dragées dorées. À 3 écus les 2 dragées, les cinq valent 7,5 écus : c\'est encore de la proportionnalité.' });
      fxItem(L, q, [makeBlobPart(0, 0, 0.1, 0.07, 0.05, 0.05, 7, 4, '#facc15'), makeBallPart(0.02, 0, 0.13, 0.018, 5, 3, '#ffffff')]);
    });
    /* ---------- les gens du royaume ---------- */
    L.cast(6.0, 2.4, 'Une confiseuse', 'confiseuse', "« Un programme de calcul, c'est une recette : on fait les étapes dans l'ordre. Pour revenir au nombre de départ, on les défait dans l'ordre inverse. »");
    L.cast(8.4, 10.6, 'Un glacier', 'glacier', "« Deux boules, 3 écus ; quatre boules, 6 écus. Quand tout double en même temps, c'est proportionnel. »");
    L.cast(11.0, 8.6, 'Un marmiton', 'cuisinier', "« 25 %, c'est un quart. 50 %, c'est la moitié. 10 %, on divise par 10. Avec ça, on calcule presque tout. »");
    L.spot(7, 3.4, 0.9, '🍭', 'Le royaume des bonbons', 'Le royaume fait 28 m de côté. Tout s\'y mange, sauf les habitants… et les murs des maisons, par politesse.');
    L.course(8.4, 2.0, 'Le petit mitron', 'cuisinier');
    L.chase(1.2, 9.6, 'Croque-Noisette', { col: '#92400e', col2: '#fde047', boast: 'J\'ai mangé un quart du gâteau, puis la moitié du reste. Il en reste… euh…' });
    L.spawn(7, 1.0);
    L.dress({ mix: [['buisson', 3, MENTHE, ROSE], ['massif', 2, ROSE, CITRON], ['rocher', 2, GLACE, '#fbcfe8'], ['buisson', 2, '#fbcfe8', FRAISE]], n: 10 });
    L.details({ step: 0.6, mix: [['caillou', 3, [FRAISE, CITRON, MENTHE, '#38bdf8', '#a855f7']], ['fleur', 2, [ROSE, GLACE, CITRON]], ['touffe', 2, [MENTHE, '#a7f3d0']], [null, 4, ['']]] });
    return C;
  },
  quest: {
    title: 'La recette secrète de la reine Praline', piece: 'la recette',
    intro: "Bienvenue au royaume des bonbons ! Sucettes géantes, lac de chocolat, château en pain d'épices… L'origine du repère est dans le coin du royaume, et 1 carreau = 2 m. La machine à bonbons suit un programme de calcul : « ajoute 3, puis multiplie par 2 ». Essaie-la !",
    steps: [
      { lvl: '5e', title: 'La reine Praline', at: [7, 3], who: { id: 'praline', name: 'La reine Praline', look: 'confiseuse', off: [-0.45, 0.2] },
        clue: "La reine Praline t'attend sur l'allée de biscuit, au point (7 ; 3).",
        hint: "Abscisse 7, ordonnée 3 : sur l'allée claire, là où elle se sépare.",
        found: "« On a volé la recette de mes pralines ! Va voir le confiseur. La machine à bonbons ajoute 3, puis multiplie par 2 : mets-y 2 pour trouver son abscisse, mets-y 0 pour son ordonnée. »" },
      { lvl: '5e', title: 'Le confiseur', at: [10, 6], who: { id: 'confiseur', name: 'Le confiseur', look: 'chef', off: [0.45, 0.2] },
        clue: "Le confiseur. La machine à bonbons ajoute 3, puis multiplie par 2. Son abscisse : ce qui sort quand on met 2. Son ordonnée : ce qui sort quand on met 0.",
        hint: "Avec 2 : (2 + 3) × 2 = 5 × 2 = 10. Avec 0 : (0 + 3) × 2 = 6. Attention : on ajoute d'abord, on multiplie ensuite.",
        found: "« Le voleur a utilisé ma machine : il en est sorti 16. Le nombre qu'il y avait mis est l'abscisse de sa trace. Son ordonnée : les trois quarts de 16. »",
        quiz: { q: 'La machine ajoute 3, puis multiplie par 2. Il sort 16. Quel nombre avait-on mis ?', opts: ['5', '38', '11', '6,5'], ok: 0, why: 'On remonte le programme : 16 ÷ 2 = 8, puis 8 − 3 = 5. Vérification : (5 + 3) × 2 = 16.' } },
      { lvl: '5e', title: 'Des miettes de praline', at: [5, 12],
        clue: "Une trace à inspecter. Son abscisse : le nombre à mettre dans la machine (ajoute 3, puis multiplie par 2) pour qu'il sorte 16. Son ordonnée : les trois quarts de 16.",
        hint: "On remonte la machine : 16 ÷ 2 = 8, puis 8 − 3 = 5. Un quart de 16, c'est 4 ; trois quarts : 12.",
        trace: 'miettes:#92400e+mot:#fbcfe8', found: "Des miettes de praline, et un papier collant : « Lis le graphique des prix : le prix de 6 sucettes est mon abscisse ; le nombre de sucettes qu'on a pour 3 écus est mon ordonnée. — La marchande »",
        proof: [['pt', [5, 12], '(5 ; 12)']] },
      { lvl: '5e', title: 'La marchande de sucettes', at: [9, 2], who: { id: 'marchande', name: 'La marchande de sucettes', look: 'confiseuse', off: [-0.45, 0.2] },
        clue: "La marchande de sucettes. Sur le graphique des prix : le prix de 6 sucettes est son abscisse ; le nombre de sucettes pour 3 écus est son ordonnée.",
        hint: "Va lire le graphique des prix. Pour 6 sucettes : on part de 6 en bas, on monte jusqu'à la droite, on lit 9. Pour 3 écus : on part de la hauteur 3, on rejoint la droite, on descend lire 2.",
        found: "« J'ai vu passer un gourmand masqué, les poches pleines de papiers. Le pâtissier l'a suivi des yeux. Son abscisse : 25 % de 48. Son ordonnée : les deux tiers de 12. »",
        quiz: { q: 'Pourquoi peut-on dire que le prix est proportionnel au nombre de sucettes ?', opts: ['Les points sont alignés avec l\'origine du repère', 'La droite monte', 'Les prix sont des nombres entiers', 'La droite est rose'], ok: 0, why: 'Une situation de proportionnalité se reconnaît à des points alignés avec l\'origine. Une droite qui monte sans passer par l\'origine ne suffit pas.' } },
      { lvl: '5e', title: 'Le chat du pâtissier', at: [12, 8], who: { id: 'livr', name: 'Le pâtissier', look: 'cuisinier', off: [0.45, -0.2] },
        deliver: { item: { name: 'le chat du pâtissier', kind: 'cat', col: '#d97706', col2: '#fff7ed' }, spots: [[2, 9], [5, 9], [2, 5]],
          wrong: p => `« Ce n'est pas Caramel ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 10 % de 20, son ordonnée vaut 4,5 × 2. »` },
        clue: "Le pâtissier : son abscisse vaut 25 % de 48, son ordonnée les deux tiers de 12. Il a perdu son chat : son abscisse vaut 10 % de 20, son ordonnée vaut 4,5 × 2. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le pâtissier : 25 %, c'est un quart, 48 ÷ 4 = 12 ; un tiers de 12, c'est 4, deux tiers : 8. Il est en (12 ; 8). Son chat : 10 % de 20, c'est 20 ÷ 10 = 2 ; 4,5 × 2 = 9. Il est en (2 ; 9).",
        found: "« Caramel ! » Il était en (2 ; 9). « Le gourmand masqué se cache près du lac de chocolat. Son abscisse : 7 × 8 − 50. Son ordonnée : le nombre à mettre dans la machine pour qu'il sorte 26. »",
        proof: [['pt', [12, 8], ''], ['pt', [2, 9], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [6, 10], who: { id: 'gourmand', ...THIEF('Le Gourmand Masqué', '#7c2d12', '#f472b6'), off: [0.4, 0.4] },
        clue: "Le voleur. Son abscisse : 7 × 8 − 50. Son ordonnée : le nombre à mettre dans la machine (ajoute 3, puis multiplie par 2) pour qu'il sorte 26.",
        hint: "7 × 8 − 50 = 56 − 50 = 6. On remonte la machine : 26 ÷ 2 = 13, puis 13 − 3 = 10.",
        found: "Le Gourmand Masqué, du chocolat jusqu'aux oreilles ! « Je voulais doubler la recette pour en avoir deux fois plus… mais j'ai doublé seulement le sucre. C'était immangeable. Tiens, reprends-la. »",
        proof: [['pt', [6, 10], '(6 ; 10)']] }
    ]
  }
};
