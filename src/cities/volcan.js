/* Le volcan — un site sans rues : le cône et son cratère, la coulée de lave et son pont de basalte, le geyser, les sources chaudes, la station sismique, le refuge.
   Repère : l'origine O est au pied du cône ; 1 carreau = 100 m ; coordonnées de −7 à 7 (4e : nombres relatifs, puissances de 10, vitesses, conversions).
   Huit manipulations : le funiculaire du cratère, la luge de cendres (deux où l'on est emmené), le geyser, les sources chaudes, le sismographe, la sonde thermique,
   le panneau de la coulée, la sirène d'alerte ; et les bombes volcaniques à ramasser. Et aussi : la course d'orientation, la poursuite de Scorie le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const CENDRE = '#9c9488', ROCHE = '#5f554c', LAVE = '#f97316', VX = 0, VY = 2.6, HAUT = 2.55;
const ETAGES = [[3.0, 0.5, '#6b5b4e', '#75645a'], [2.4, 1.0, '#705f52', '#7b695c'], [1.8, 1.5, '#756356', '#806e60'], [1.2, 2.0, '#7a685a', '#867364'], [0.8, 2.4, '#4a3c33', LAVE]];
const COULEE = [[2.9, 2.0], [4.6, 0.6], [5.0, -2.2], [6.6, -4.4], [7.3, -6.2]];

export default {
  id: 'volcan',
  label: 'Le volcan', icon: '🌋', meta: '1 carreau = 100 m • origine au pied du cône', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('volcan', { half: 7, ground: CENDRE, seed: 569, dust: true, walkers: 6, crowd: ['guide', 'tourist', 'exploratrice', 'tourist', 'jogger', 'archeologue'] });
    const X = L.X, Y = L.Y;
    /* ---------- le cône, en gradins, et son cratère ---------- */
    ETAGES.forEach(([r, hgt, col, top], i) => L.cyl(VX, VY, r, hgt, col, { top, n: 28, ghost: i > 0 }));
    ETAGES.slice(0, 4).forEach(([r, hgt], i) => L.box(VX + (r - 0.3) * 0.94, VY - (r - 0.3) * 0.34, 0.5, 0.36, 0.02, i % 2 ? '#fb923c' : LAVE, { z: hgt, ang: -0.35, ghost: true }));   /* la lave déborde sur le flanc, vers la coulée */
    for (const [x, y, r] of [[-5.6, 0.9, 0.5], [3.2, -3.0, 0.6], [5.9, 5.6, 0.5], [-2.6, 5.9, 0.6], [-0.6, -3.6, 0.5], [-5.9, -5.6, 0.45]]) L.disc(x, y, r, '#a59c7a', 14);   /* plaques de soufre et de mousse */
    L.glow(VX, VY, 2.5, 1.3, '249,115,22', () => 1); L.poi('Le cratère', VX, VY, 2.9, 'Le cratère : un lac de lave à 1 100 °C. On ne s\'en approche qu\'en funiculaire.');
    for (let i = 0; i < 6; i++) L.anim([makeBoxPart(-0.09, -0.09, 0, 0.18, 0.18, 0.18, i % 2 ? '#d6d3d1' : '#a8a29e', '#e7e5e4', { includeBottom: true })],
      t => { const k = (t * 0.12 + i / 6) % 1; return M4.mul(M4.T(X(VX) + Math.sin(t * 0.7 + i) * 0.3 * k + 0.6 * k, Y(VY) + Math.cos(t * 0.5 + i * 2) * 0.2 * k, 2.4 + 2.2 * k), M4.S(0.6 + 1.6 * k)); });
    for (let i = 0; i < 5; i++) L.anim([makeBoxPart(-0.04, -0.04, 0, 0.08, 0.08, 0.08, i % 2 ? '#fde047' : '#fb923c', '#fef08a', { includeBottom: true })],
      t => { const k = (t * 0.5 + i / 5) % 1, a = i * 2.4; return M4.T(X(VX) + Math.cos(a) * 0.45, Y(VY) + Math.sin(a) * 0.45, 2.4 + 0.5 * Math.sin(k * Math.PI)); });
    /* ---------- la coulée de lave et le pont de basalte ---------- */
    L.lava(COULEE, 0.7, LAVE); L.bridge(4.8, -0.8, 1.5, 0.6, 0, '#57534e');
    L.poi('La coulée de lave', 5.0, -2.2, 0.4, 'La coulée de lave : elle descend du flanc du volcan. On la traverse sur le pont de basalte.');
    for (const [x, y] of [[4.6, 0.6], [5.0, -2.2], [6.6, -4.4]]) L.glow(x, y, 0.3, 0.9, '249,115,22', () => 0.7);
    /* ---------- le funiculaire du cratère ---------- */
    for (const d of [-0.13, 0.13]) L.rod([-3.6, VY + d, 0.02], [-0.9, VY + d, HAUT], 0.02, '#44403c');
    for (let k = 0; k <= 6; k++) L.rod([-3.6 + 2.7 * k / 6, VY - 0.18, HAUT * k / 6 - 0.01], [-3.6 + 2.7 * k / 6, VY + 0.18, HAUT * k / 6 - 0.01], 0.018, '#78350f');
    const monte = () => (GAD.ride === funi ? Math.sin(Math.min(1, Math.max(0, (funi.t / funi.ride.dur - 0.08) / 0.84)) * Math.PI) : 0);
    const funi = L.gadget({ id: 'funiculaire', x: -4.3, y: VY, at: [-3.6, VY, 0.9], r: 0.5, name: 'Le funiculaire du cratère', verb: 'Monter dans', icon: '🚠', dur: 13,
      text: "Le funiculaire qui grimpe jusqu'au bord du cratère. Il s'élève de 300 m en 12 minutes, à vitesse constante.",
      ask: { q: 'De combien de mètres s\'élève-t-il chaque minute ?', answer: 25, hint: '300 ÷ 12.' },
      ride: { dur: 13, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), k = monte(); return [X(-3.6 + 2.7 * k - 0.7 * (1 - on)), Y(VY), 0.14 * on + HAUT * k, 0]; } },
      sfx: [[80, 11, 'sawtooth', 0.03, 1]], landed: 'Jusqu\'au bord du cratère, et retour : la lave bouillonne juste en dessous !' });
    L.anim([makeBoxPart(-0.26, -0.2, 0.04, 0.52, 0.4, 0.1, '#b91c1c', '#fca5a5', { includeBottom: true }), ...[-0.24, 0.24].flatMap(x => [-0.18, 0.18].map(y => makeRodPart([x, y, 0.14], [x, y, 0.56], 0.014, '#b91c1c'))), makeBoxPart(-0.28, -0.22, 0.56, 0.56, 0.44, 0.04, '#fef3c7', '#fde68a', { includeBottom: true })],
      () => M4.T(X(-3.6 + 2.7 * monte()), Y(VY), HAUT * monte()));
    L.solidCirc(-3.6, VY, 0.3);
    /* ---------- la luge de cendres, sur la pente ---------- */
    const pente = u => (u < 0.55 ? u / 0.55 : 1 - ((u - 0.55) / 0.45) ** 2);   /* on monte à pied, on redescend en luge */
    const glisse = () => (GAD.ride === luge ? pente(Math.min(1, Math.max(0, (luge.t / luge.ride.dur - 0.06) / 0.88))) : 0);
    L.path([[0, -1.0], [0, -0.3]], 0.5, '#6f675d');
    const luge = L.gadget({ id: 'luge', x: 0.7, y: -1.3, at: [0, -1.0, 0.8], r: 0.5, name: 'La luge de cendres', verb: 'Dévaler la pente sur', icon: '🛷', dur: 10,
      text: "Une luge de bois pour dévaler la pente de cendres. La descente mesure 450 m, et les meilleurs la font en 30 secondes.",
      ask: { q: 'Quelle est alors leur vitesse moyenne, en kilomètres par heure ?', answer: 54, hint: '450 m en 30 s : 15 m par seconde. Multiplie par 3,6.' },
      ride: { dur: 10, ease: false, walk: u => (u < 0.55 ? 0.6 : 0), at: u => { const on = Math.min(1, u / 0.06, (1 - u) / 0.06), k = glisse(); return [X(0.7 * (1 - on)), Y(-1.0 + 2.7 * k - 0.3 * (1 - on)), 0.08 * on + HAUT * k, u < 0.55 ? 1.57 : -1.57]; } },
      landed: 'Quinze mètres par seconde dans un nuage de cendres : 54 km/h !' });
    L.anim([makeBoxPart(-0.2, -0.13, 0.02, 0.4, 0.26, 0.05, '#92400e', '#b45309', { includeBottom: true }), makeRodPart([0.2, -0.1, 0.04], [0.28, -0.1, 0.14], 0.014, '#92400e'), makeRodPart([0.2, 0.1, 0.04], [0.28, 0.1, 0.14], 0.014, '#92400e')],
      () => M4.mul(M4.T(X(0), Y(-1.0 + 2.7 * glisse()), HAUT * glisse()), M4.RZ(-1.57)));
    fxSpray(L, luge, 0, -0.8, 0.05, 8, ['#a8a29e', '#78716c'], 0.6, 0.3, { rate: 1.4 });
    /* ---------- le geyser et les sources chaudes, de l'autre côté de la coulée ---------- */
    L.ring(4.6, 5.2, 0.22, 0.42, '#d6d3d1', 20); L.disc(4.6, 5.2, 0.22, '#7dd3fc', 14);
    const geyser = L.gadget({ id: 'geyser', x: 4.6, y: 4.3, at: [4.6, 5.2, 1.0], r: 0.5, name: 'Le geyser', verb: 'Attendre le jet du', icon: '⛲', dur: 5,
      text: "Le geyser du Vieux Ponctuel : il jaillit toutes les 40 minutes, sans jamais manquer un rendez-vous. Il vient tout juste de jaillir.",
      ask: { q: 'Combien de fois jaillira-t-il dans les 6 heures qui viennent ?', answer: 9, hint: '6 heures, c\'est 360 minutes. 360 ÷ 40.' }, sfx: [[200, 3, 'sawtooth', 0.03, 0.4]], again: 'Pschhhh ! Trente mètres d\'eau bouillante. Prochain jet dans 40 minutes.' });
    fxSpray(L, geyser, 4.6, 5.2, 0.05, 16, ['#e0f2fe', '#bae6fd', '#f8fafc'], 0.7, 2.2, { rate: 1.3, size: 0.06 });
    L.pond(5.7, 1.5, 0.75, 0.6, '#5eead4'); L.ring(5.7, 1.5, 0.75, 0.9, '#d6d3d1');
    const sources = L.gadget({ id: 'sources', x: 5.7, y: 2.6, at: [5.7, 1.5, 0.6], r: 0.5, name: 'Les sources chaudes', verb: 'Tremper la main dans', icon: '♨️', dur: 2.5,
      text: "Un bassin d'eau turquoise à 38 °C, chauffée par le volcan. Il contient 2,5 m³ d'eau.",
      ask: { q: 'Combien de litres cela fait-il ?', answer: 2500, hint: '1 m³, c\'est 1 000 litres.' }, again: 'Trente-huit degrés : un bain chaud au pied d\'un volcan.' });
    fxRise(L, sources, 5.7, 1.5, 0.05, 5, ['#f8fafc', '#e0f2fe'], 0.9, { size: 0.06, rate: 0.5 });
    /* ---------- la station sismique ---------- */
    L.lm('coupole', -5.4, -2.4, 0, 'La station sismique', { at: [-5, -2], text: 'La station sismique : elle surveille le volcan jour et nuit.' });
    L.box(-4.3, -2.0, 0.44, 0.3, 0.45, '#e2e8f0', { top: '#cbd5e1' });
    const sismo = L.gadget({ id: 'sismographe', x: -4.3, y: -1.3, at: [-4.3, -2.0, 1.0], r: 0.5, name: 'Le sismographe', verb: 'Lire', icon: '📈', dur: 3,
      text: "Le sismographe trace les secousses sur un rouleau de papier. Sur l'échelle des séismes, chaque degré de magnitude en plus correspond à des secousses 10 fois plus amples.",
      ask: { q: 'Un séisme de magnitude 5 a des secousses combien de fois plus amples qu\'un séisme de magnitude 3 ?', answer: 100, hint: 'Deux degrés de plus : 10 × 10 = 10².' }, again: 'L\'aiguille tremble : magnitude 1, à peine un frisson.' });
    fxMove(L, sismo, [makeCylPart(0, 0, 0, 0.07, 0.3, 10, '#f8fafc', '#94a3b8', { closeBottom: true })], -4.3, -2.0, 0.52, (u, t) => M4.mul(M4.T(-0.15, 0, 0), M4.mul(M4.RY(Math.PI / 2), M4.RZ(t * 0.6))));
    fxMove(L, sismo, [makeRodPart([0, 0.16, 0.6], [0, 0, 0.6], 0.008, '#dc2626')], -4.3, -2.0, 0, u => M4.T(0.1 * Math.sin(u * 50) * (u > 0 && u < 1 ? 1 : 0.15), 0, 0));
    /* ---------- la sonde thermique, le panneau de la coulée, la sirène ---------- */
    L.cyl(4.2, -1.5, 0.03, 0.9, '#e5e7eb'); L.rod([4.2, -1.5, 0.85], [4.62, -1.5, 0.12], 0.012, '#1f2937'); L.box(4.2, -1.5, 0.16, 0.06, 0.2, '#111827', { z: 0.55, ghost: true });
    L.gadget({ id: 'sonde', x: 3.6, y: -1.5, at: [4.2, -1.5, 1.2], r: 0.5, name: 'La sonde thermique', verb: 'Relever', icon: '🌡️', dur: 2,
      text: "La sonde plongée dans la coulée affiche 1 100 °C. Le thermomètre de la station, lui, indiquait ce matin −5 °C dans l'air.",
      ask: { q: 'Quel est l\'écart entre ces deux températures, en degrés ?', answer: 1105, hint: '1 100 − (−5) : soustraire −5, c\'est ajouter 5.' }, again: 'Mille cent degrés : la roche coule comme du miel.' });
    for (const d of [-0.26, 0.26]) L.cyl(2.2 + d, -2.0, 0.03, 0.9, '#78350f'); L.box(2.2, -2.0, 0.6, 0.05, 0.4, '#fef3c7', { z: 0.4, ghost: true });
    L.gadget({ id: 'panneau', x: 2.2, y: -2.7, at: [2.2, -2.0, 1.1], r: 0.5, name: 'Le panneau de la coulée', verb: 'Lire', icon: '📋', dur: 1.5,
      text: "« Depuis le début de l'éruption, le volcan a émis 3 × 10⁶ m³ de lave. » Un camion-benne transporte 10 m³.",
      ask: { q: 'Combien de camions faudrait-il pour emporter toute cette lave ? (Écris le nombre en entier.)', answer: 300000, hint: '3 × 10⁶ ÷ 10 = 3 × 10⁵.' }, again: 'Trois cent mille camions : 3 × 10⁵.' });
    L.cyl(-2.4, -4.2, 0.04, 1.4, '#64748b'); L.box(-2.4, -4.2, 0.26, 0.2, 0.16, '#dc2626', { z: 1.4, ghost: true });
    const sirene = L.gadget({ id: 'sirene', x: -2.4, y: -4.9, at: [-2.4, -4.2, 1.6], r: 0.5, name: "La sirène d'alerte", verb: 'Tester', icon: '🚨', dur: 2.5,
      text: "La sirène d'alerte de la vallée. Dans l'air, le son parcourt 340 mètres chaque seconde. Au village, on entend la sirène 5 secondes après son déclenchement.",
      ask: { q: 'À quelle distance d\'ici se trouve le village, en mètres ?', answer: 1700, hint: '340 × 5.' }, sfx: [[440, 0.6, 'sawtooth', 0.05, 0], [660, 0.6, 'sawtooth', 0.05, 0.6], [440, 0.6, 'sawtooth', 0.05, 1.2]], again: 'Ouiiin ! Essai réussi : 1,7 km en 5 secondes.' });
    L.glow(-2.4, -4.2, 1.5, 0.8, '220,38,38', () => (gadgetU(sirene) > 0 && gadgetU(sirene) < 1 ? 1 : 0));
    /* ---------- cinq bombes volcaniques ---------- */
    [[-6.4, 6.4], [6.4, 6.2], [1.6, -4.4], [-6.6, -6.2], [3.4, 5.8]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'bombe' + i, group: 'bombes', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les bombes volcaniques' : 'Une bombe volcanique', verb: 'Ramasser', icon: '🗿',
        done: 'Cinq bombes volcaniques de 2,4 kg chacune : 12 kg de roche pour le laboratoire.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.07, 0.07, 6, 4, '#44403c'), makeBallPart(0.03, 0.02, 0.1, 0.03, 5, 3, '#f97316')]);
    });
    /* ---------- le refuge, les rochers, les derniers pins, les gens du volcan ---------- */
    L.lm('chalet', -5.2, 5.4, 0, 'Le refuge', { at: [-5, 5], text: 'Le refuge des volcanologues : douze couchettes et une vue imprenable.' });
    [[-6.5, 0.4, 0.3], [-1.6, -2.6, 0.24], [4.0, -5.6, 0.3], [6.3, -1.2, 0.28], [-3.6, 6.3, 0.3], [1.4, 6.6, 0.22], [6.6, 4.4, 0.26], [-6.6, -3.0, 0.2], [0.9, -5.6, 0.2], [-4.9, -5.0, 0.26]].forEach(([x, y, r]) => L.dome(x, y, r, r * 0.9, ROCHE));
    for (const [x, y] of [[-6.6, 3.6], [-6.2, 6.6], [-3.9, 5.1], [-6.7, -0.9], [6.5, 6.7]]) L.prop('tree', x, y, 'pine');
    L.cast(-3.2, -0.4, 'Un géochimiste', 'ingenieure', "« La lave coule à 2 mètres par seconde. En kilomètres par heure ? On multiplie par 3,6 : 7,2 km/h. »");
    L.cast(-4.2, 4.2, 'Une randonneuse', 'exploratrice', "« Le sommet est à 1 250 m d'altitude et le refuge à 800 m : 450 m de dénivelé à grimper. »");
    L.cast(2.6, -3.6, 'Un photographe', 'vacancier', "« Ce volcan a 600 000 ans. En notation scientifique : 6 × 10⁵ ans. »");
    L.spot(0, 0, 0.8, '🌋', "Le pied du volcan", "L'origine du repère est au pied du cône. Il a un rayon de 300 m à sa base.");
    L.course(-4.6, -6.2, 'La cheffe de station', 'ingenieure');
    L.chase(-6, -1, 'Scorie le chapardeur', { col: '#44403c', col2: '#f97316', boast: 'J\'ai fait cuire un œuf sur un caillou. Trop cuit.' });
    L.spawn(0, -6.5);
    L.dress({ mix: [['rocher', 5, '#57534e', '#44403c'], ['rocher', 2, '#78716c', '#57534e'], ['souche', 0.5]], n: 14 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['caillou', 5, ['#57534e', '#44403c', '#78716c']], ['gravats', 1, ['#292524']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le niveau à bulle', piece: 'le niveau à bulle',
    intro: "Bienvenue au pied du volcan ! Pas de rues : de la cendre, un cône fumant, une coulée de lave que l'on traverse sur un pont de basalte. L'origine du repère est au pied du cône, 1 carreau = 100 m, et les coordonnées vont de −7 à 7. Le niveau à bulle du Compas d'Or, que les volcanologues utilisaient pour surveiller les pentes, a disparu. Interroge l'équipe, et essaie tout : funiculaire, luge de cendres, geyser !",
    steps: [
      { lvl: '4e', title: 'La volcanologue', at: [-2, -6], who: { id: 'volcanologue', name: 'La volcanologue', look: 'ingenieure', off: [-0.5, 0.3] },
        clue: "La volcanologue t'attend à l'entrée du site, au point (−2 ; −6).",
        hint: "Abscisse −2, ordonnée −6 : tout près de l'entrée, du côté des abscisses négatives.",
        found: "« Le niveau à bulle a disparu de la station ! Le guide a croisé quelqu'un près du funiculaire. Son abscisse : (−2) × 3. Son ordonnée : (−8) ÷ (−4). »" },
      { lvl: '4e', title: 'Le guide', at: [-6, 2], who: { id: 'guidevolcan', name: 'Le guide', look: 'guide', off: [-0.4, -0.4] },
        clue: "Le guide. Son abscisse : (−2) × 3. Son ordonnée : (−8) ÷ (−4).",
        hint: "Un négatif fois un positif : négatif, −6. Un négatif divisé par un négatif : positif, 2. Le point (−6 ; 2).",
        found: "« Une bestiole rouge et jaune, qui n'avait pas peur de la chaleur ! Elle est partie vers la coulée. La sismologue : son abscisse vaut 10² ÷ 20, son ordonnée vaut (−2)³ ÷ 2. »",
        proof: [['pt', [-6, 2], '(−6 ; 2)']] },
      { lvl: '4e', title: 'La sismologue', at: [5, -4], who: { id: 'sismologue', name: 'La sismologue', look: 'astronome', off: [-0.5, -0.3] },
        clue: "La sismologue. Son abscisse : 10² ÷ 20. Son ordonnée : (−2)³ ÷ 2.",
        hint: "10² = 100, et 100 ÷ 20 = 5. (−2)³ = −8, et −8 ÷ 2 = −4. Le point (5 ; −4).",
        found: "« Elle a traversé la lave à la nage ! Et le chien du géologue s'est sauvé. Le géologue est au point (−4 ; −4). »",
        quiz: { q: 'Quelle est l\'écriture scientifique de 45 000 ?', opts: ['4,5 × 10⁴', '45 × 10³', '4,5 × 10³', '0,45 × 10⁵'], ok: 0, why: 'En écriture scientifique, le premier facteur est compris entre 1 et 10 (10 exclu) : 45 000 = 4,5 × 10 000 = 4,5 × 10⁴.' },
        proof: [['pt', [5, -4], '(5 ; −4)']] },
      { lvl: '4e', title: 'Le chien du géologue', at: [-4, -4], who: { id: 'livr', name: 'Le géologue', look: 'archeologue', off: [-0.5, 0.3] },
        deliver: { item: { name: 'le chien du géologue', kind: 'dog', col: '#57534e', col2: '#f5f5f4' }, spots: [[6, 4], [-6, 4], [-6, -4]],
          wrong: p => `« Ce n'est pas Basalte ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est le produit de la mienne, −4, par −1,5 ; son ordonnée, le produit de la mienne, −4, par −1. »` },
        clue: "Le géologue est au point (−4 ; −4). L'abscisse de son chien est le produit de −4 par −1,5 ; son ordonnée, le produit de −4 par −1. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le produit de deux nombres négatifs est positif : (−4) × (−1,5) = 6 et (−4) × (−1) = 4. Le point (6 ; 4), de l'autre côté de la coulée.",
        found: "« Basalte ! » Il était en (6 ; 4), près des sources chaudes. « Il regarde vers le bas de la pente… Le voleur : abscisse, 10⁻¹ × 30 ; ordonnée, (−3)² − 15. »",
        proof: [['pt', [-4, -4], ''], ['pt', [6, 4], 'le bon']] },
      { lvl: '4e', title: 'Le voleur', at: [3, -6], who: { id: 'salamandremagma', ...THIEF('La Salamandre Magma', '#dc2626', '#facc15'), off: [0.5, 0.3] },
        clue: "Le voleur. Son abscisse : 10⁻¹ × 30. Son ordonnée : (−3)² − 15.",
        hint: "10⁻¹ = 0,1 et 0,1 × 30 = 3. (−3)² = 9 et 9 − 15 = −6. Le point (3 ; −6).",
        found: "La Salamandre Magma, lovée sur une pierre tiède ! « Sss… Je voulais savoir si mon lit de lave était bien horizontal. Il penche. Tiens, ton niveau. »",
        proof: [['pt', [3, -6], '(3 ; −6)']] }
    ]
  }
};
