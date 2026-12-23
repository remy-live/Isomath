/* Le pays des dinosaures — un monde de conte d'avant les hommes : le volcan qui fume, le grand diplodocus, le stégosaure, les nids et leurs œufs géants,
   les huttes des explorateurs, les fougères, le squelette fossile, le ptérodactyle qui plane.
   Repère : origine dans le coin de la vallée, 1 carreau = 2 m, coordonnées de 0 à 14 (6e-5e : grands nombres, numération, échelles, proportionnalité).
   Manipulations : la machine à compter les siècles (× 1 000), le graphique de croissance (proportionnalité : 2 dm par mois), le carnet des nids (tableau de proportionnalité),
   la frise du temps (millions d'années), le squelette à l'échelle, les calebasses (à transvaser), les vertèbres (tours de Hanoï) ; et les dents de dinosaure à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique, porteEtFenetres } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const HERBE = '#b9d79a', TERRE = '#d9c08a', ROCHE = '#7c6f64', ROCHE2 = '#5f544b', LAVE = '#f97316', OS = '#f3ead2', OS2 = '#d9cfb3', PAILLE = '#d6a64f', BOIS = '#8a5a34', BOIS2 = '#6f4526', DINO = '#5a9e6f', DINO2 = '#3f7d55', OEUF = '#fdf6e3';
const F = x => 1000 * x, G = x => 2 * x;   /* la machine à compter les siècles ; la croissance d'un bébé dinosaure (dm par mois) */

export default {
  id: 'dinos',
  label: 'Le pays des dinosaures', icon: '🦕', meta: '1 carreau = 2 m • origine dans le coin de la vallée', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('dinos', { half: 7, origin: 'coin', ground: HERBE, seed: 967, leaves: true, walkers: 6, crowd: ['exploratrice', 'archeologue', 'guide', 'botaniste', 'chaman', 'kid'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(967), P = (...parts) => C.parts.push(...parts), rod = (a, b, r, col) => makeRodPart([X(a[0]), Y(a[1]), a[2]], [X(b[0]), Y(b[1]), b[2]], r, col, { sides: 8, smooth: true });
    /* ---------- les pistes de terre, la mare ---------- */
    L.path([[7, 0.4], [7, 4.4], [8.6, 7.0], [9.8, 9.4], [10.0, 10.0]], 0.6, TERRE); L.path([[7, 4.4], [4.4, 4.0], [3.0, 3.4]], 0.5, TERRE); L.path([[8.6, 7.0], [11.4, 6.4]], 0.5, TERRE); L.path([[8.6, 7.0], [5.6, 9.8], [4.6, 10.2]], 0.45, TERRE);
    L.pond(3.0, 11.4, 1.4, 1.0);
    /* ---------- le volcan : un cône de roche, un cratère de lave, de la fumée ---------- */
    const [kx, ky] = [11.4, 11.8];
    P(makeConePart(X(kx), Y(ky), 0, 1.5, 2.2, 14, ROCHE, { closeBottom: true }), makeConePart(X(kx + 0.5), Y(ky - 0.6), 0, 0.8, 1.0, 9, ROCHE2, { closeBottom: true }), makeCylPart(X(kx), Y(ky), 1.62, 0.42, 0.1, 10, ROCHE2, LAVE, { smooth: true, closeBottom: true }),
      rod([kx - 0.2, ky - 0.25, 1.66], [kx - 0.55, ky - 0.75, 0.9], 0.07, LAVE), rod([kx - 0.55, ky - 0.75, 0.9], [kx - 0.75, ky - 1.05, 0.35], 0.06, '#fb923c'));
    L.anim([makeBallPart(0, 0, 0, 0.26, 7, 4, '#9ca3af'), makeBallPart(0.2, 0.08, 0.34, 0.2, 7, 4, '#d1d5db'), makeBallPart(-0.06, 0, 0.66, 0.14, 6, 4, '#9ca3af')], t => M4.mul(M4.T(X(kx), Y(ky), 1.95 + 0.1 * Math.sin(t * 1.1)), M4.RZ(t * 0.4)));
    L.solidCirc(kx, ky, 1.5); L.solidCirc(kx + 0.5, ky - 0.6, 0.8); L.poi('Le volcan', kx, ky, 2.6, 'Le volcan : 4,40 m de haut ici, mais sur la maquette du musée, à l\'échelle 1/100, il mesure 4,4 cm.');
    /* ---------- les huttes des explorateurs : un mur rond en bois, un toit de paille ---------- */
    const hutte = (x, y, name) => {
      const r = 0.5;
      P(makeCylPart(X(x), Y(y), 0, r, 0.6, 12, BOIS, BOIS, { smooth: true }), makeConePart(X(x), Y(y), 0.56, 0.72, 0.75, 12, PAILLE, { closeBottom: true, smooth: true }), makeConePart(X(x), Y(y), 1.1, 0.3, 0.4, 9, '#c2903a', { closeBottom: true }), ...porteEtFenetres(X(x), Y(y), r, BOIS2, '#fde68a'));
      L.solidCirc(x, y, r + 0.04); L.poi(name, x, y, 1.5, `${name} : des murs en rondins, un toit de paille. On y range les fossiles de la journée.`);
    };
    hutte(2.4, 2.4, "La hutte de l'archéologue"); hutte(1.6, 4.9, 'La hutte de la botaniste'); hutte(4.7, 2.0, 'La hutte du guide');
    /* ---------- le grand diplodocus (immobile : il broute), le stégosaure ---------- */
    const [dx, dy] = [10.4, 2.2];
    P(makeBlobPart(X(dx), Y(dy), 0.75, 0.75, 0.36, 0.36, 12, 6, DINO), ...[[-0.4, -0.2], [-0.4, 0.2], [0.4, -0.2], [0.4, 0.2]].map(([u, v]) => makeCylPart(X(dx + u), Y(dy + v), 0, 0.1, 0.62, 8, DINO2, DINO2, { smooth: true })),
      rod([dx + 0.6, dy, 0.9], [dx + 1.15, dy, 1.6], 0.13, DINO), rod([dx + 1.15, dy, 1.6], [dx + 1.5, dy, 2.2], 0.1, DINO), makeBlobPart(X(dx + 1.62), Y(dy), 2.26, 0.2, 0.1, 0.1, 8, 4, DINO), makeBallPart(X(dx + 1.68), Y(dy - 0.09), 2.3, 0.025, 5, 3, '#0f172a'),
      rod([dx - 0.6, dy, 0.8], [dx - 1.3, dy, 0.5], 0.12, DINO), rod([dx - 1.3, dy, 0.5], [dx - 1.9, dy + 0.1, 0.2], 0.07, DINO2));
    L.solidRect(dx, dy, 1.6, 0.74); L.poi('Le diplodocus', dx, dy, 2.5, 'Le diplodocus : 26 m du museau au bout de la queue, 12 000 kg. Il ne mange que des feuilles.');
    const [gx, gy] = [5.9, 12.9];
    P(makeBlobPart(X(gx), Y(gy), 0.4, 0.5, 0.24, 0.26, 10, 5, '#c2793a'), ...[[-0.26, -0.13], [-0.26, 0.13], [0.26, -0.13], [0.26, 0.13]].map(([u, v]) => makeCylPart(X(gx + u), Y(gy + v), 0, 0.06, 0.3, 7, '#9a5a24', '#9a5a24', { smooth: true })), makeBlobPart(X(gx + 0.56), Y(gy), 0.3, 0.16, 0.09, 0.09, 8, 4, '#c2793a'), rod([gx - 0.45, gy, 0.4], [gx - 0.9, gy, 0.22], 0.06, '#c2793a'),
      ...[-0.3, -0.1, 0.1, 0.3].map((u, k) => makeConePart(X(gx + u), Y(gy), 0.6 - Math.abs(u) * 0.2, 0.09, 0.22 - Math.abs(u) * 0.2, 4, k % 2 ? '#f59e0b' : '#fbbf24', { closeBottom: true })));
    L.solidRect(gx, gy, 1.1, 0.5); L.poi('Le stégosaure', gx, gy, 1.2, 'Le stégosaure : 9 m de long, 17 plaques sur le dos, et une cervelle de 80 g.');
    /* ---------- les nids et leurs œufs géants, le squelette fossile, les palmiers ---------- */
    for (const [x, y] of [[13.2, 8.4], [0.9, 6.8], [12.2, 1.0], [9.0, 13.3]]) { P(makeCylPart(X(x), Y(y), 0, 0.34, 0.1, 10, PAILLE, '#b98a3c', { smooth: true }), ...[0, 1, 2].map(k => makeBlobPart(X(x + Math.cos(k * 2.1) * 0.13), Y(y + Math.sin(k * 2.1) * 0.13), 0.24, 0.1, 0.1, 0.15, 8, 5, OEUF))); L.solidCirc(x, y, 0.36); }
    L.poi('Un nid', 13.2, 8.4, 0.8, 'Un nid de maiasaura : 12 œufs par couvée, gros comme des ballons.');
    for (let k = 0; k < 6; k++) { const a = -0.7 + k * 0.28, x = 6.2 + (k - 2.5) * 0.14; P(rod([x, 5.75, 0.02], [x, 6.0, 0.36 - Math.abs(a) * 0.2], 0.022, OS), rod([x, 6.0, 0.36 - Math.abs(a) * 0.2], [x, 6.25, 0.02], 0.022, OS)); }
    P(rod([5.7, 6.0, 0.3], [6.75, 6.0, 0.3], 0.03, OS2), makeBlobPart(X(6.95), Y(6.0), 0.3, 0.16, 0.1, 0.1, 8, 4, OS)); L.solidRect(6.3, 6.0, 1.3, 0.56);
    L.poi('Le squelette fossile', 6.3, 6.0, 0.8, 'Un squelette de vélociraptor, vieux de 75 000 000 d\'années. Il lui manque trois côtes.');
    for (const [x, y, s] of [[5.6, 0.8, 1], [8.4, 0.8, 0.9], [0.7, 0.8, 1.1], [13.3, 13.3, 1], [0.8, 13.2, 1.1], [13.2, 3.6, 0.9], [0.8, 8.9, 1], [13.3, 6.4, 0.9], [3.6, 7.6, 0.8]]) {
      P(rod([x, y, 0], [x + 0.08 * s, y, 0.7 * s], 0.06 * s, BOIS), rod([x + 0.08 * s, y, 0.7 * s], [x + 0.2 * s, y, 1.3 * s], 0.05 * s, BOIS2), ...Array.from({ length: 6 }, (_, k) => { const a = k * TAU / 6 + x; return rod([x + 0.2 * s, y, 1.3 * s], [x + 0.2 * s + Math.cos(a) * 0.5 * s, y + Math.sin(a) * 0.5 * s, 1.12 * s], 0.035 * s, k % 2 ? '#3f9a52' : '#57b168'); }), makeBallPart(X(x + 0.2 * s), Y(y), 1.3 * s, 0.07 * s, 6, 4, '#3f9a52'));
      L.solidCirc(x, y, 0.1 * s); }
    /* ---------- le ptérodactyle qui plane au-dessus de la vallée ---------- */
    L.anim([makeBlobPart(0, 0, 0, 0.09, 0.2, 0.06, 7, 4, '#a16207'), makeConePart(0, 0.3, -0.03, 0.04, 0.16, 4, '#ca8a04', { closeBottom: true }), ...[-1, 1].map(s => makeBoxPart(s > 0 ? 0.06 : -0.56, -0.1, 0, 0.5, 0.22, 0.015, '#ca8a04', '#eab308', { includeBottom: true }))], t => M4.mul(M4.T(X(7) + Math.cos(t * 0.3) * 4.4, Y(7) + Math.sin(t * 0.3) * 4.0, 3.2 + Math.sin(t * 0.7) * 0.2), M4.mul(M4.RZ(t * 0.3), M4.RY(Math.sin(t * 2.4) * 0.12))));
    /* ---------- la machine à compter les siècles : × 1 000 ; le graphique de croissance : 2 dm par mois ---------- */
    machineANombres(C, L, { x: 9.6, y: 4.0, name: 'La machine à compter les siècles', icon: '🦴', who: "L'archéologue", f: F, calc: x => `${nbFr(x)} × 1 000`, undo: 'divise par 1 000 (la virgule recule de trois rangs)',
      intro: "La machine à compter les siècles multiplie par 1 000 tout nombre qu'on y verse : chaque chiffre gagne trois rangs. L'archéologue te lance un défi : faire sortir le nombre d'années qu'il demande.",
      poi: 'La machine à compter les siècles : elle multiplie par 1 000. Avec elle, 66 devient 66 000.',
      voeux: [[4, [4, 40, 400, 0.4]], [12, [1.2, 120, 12, 1200]], [4.5, [45, 4.5, 450, 0.45]], [0.3, [3, 30, 0.3, 0.03]], [66, [6.6, 660, 66, 6600]], [2.05, [205, 20.5, 2.05, 2.5]]],
      cols: { corps: '#a8763e', corps2: '#8a5a34', cercle: ROCHE2, bec: OS, bec2: OS2, tuyau: ROCHE, roue1: OS, roue2: LAVE, bille: OEUF, lampe: LAVE } });
    panneauGraphique(C, L, { x: 6.6, y: 8.4, name: 'Le graphique de croissance', f: G, fname: 't', cols: { bois: BOIS, bois2: BOIS2, planche: OS, trait: '#16a34a' },
      intro: "La botaniste a mesuré un bébé diplodocus chaque mois : sa taille (en décimètres) selon son âge (en mois). Les points sont alignés avec l'origine : la taille est proportionnelle à l'âge.",
      ask: [{ q: 'Sur le graphique, quelle est la taille du bébé à 4 mois (en dm) ?', answer: G(4), hint: 'Pars de 4 sur l\'axe horizontal, monte jusqu\'à la droite verte, et lis la taille sur l\'axe vertical.' },
        { q: 'À quel âge (en mois) mesure-t-il 4 dm ?', answer: 2, hint: 'Pars de 4 sur l\'axe vertical, va jusqu\'à la droite verte, et descends lire l\'âge.' },
        { q: 'De combien de décimètres grandit-il chaque mois ?', answer: 2, hint: 'À 1 mois il mesure 2 dm, à 2 mois 4 dm, à 3 mois 6 dm…' }],
      again: 'Une droite qui passe par l\'origine : la taille est proportionnelle à l\'âge. Ici, 2 dm par mois.' });
    /* ---------- le carnet des nids : un tableau de proportionnalité ---------- */
    const [sx, sy] = [4.6, 6.6];
    L.cyl(sx, sy, 0.05, 0.5, BOIS2, { n: 7 }); L.cyl(sx, sy, 0.16, 0.03, BOIS2, { n: 9, ghost: true }); L.box(sx, sy, 0.4, 0.3, 0.04, '#7c2d12', { z: 0.5, top: OS, ghost: true }); L.box(sx, sy, 0.01, 0.3, 0.012, '#92400e', { z: 0.54, ghost: true });
    L.gadget({ id: 'carnet', x: sx, y: sy - 0.85, at: [sx, sy, 0.9], r: 0.5, name: 'Le carnet des nids', verb: 'Lire', icon: '📒', dur: 1.2,
      text: "Dans son carnet, la botaniste compte les œufs : chaque nid de maiasaura en contient autant. Une tache de boue cache une case.",
      ask: { q: 'Combien d\'œufs dans 5 nids ?', answer: 60, hint: 'Un nid contient 12 œufs. Cinq nids : 5 × 12, ou bien les œufs de 2 nids plus ceux de 3 nids.',
        html: '<table class="dlg-table"><tr><th>nids</th><td>1</td><td>2</td><td>3</td><td>5</td></tr><tr><th>œufs</th><td>12</td><td>24</td><td>36</td><td>?</td></tr></table>' },
      again: 'Douze œufs par nid : on multiplie le nombre de nids par 12.' });
    /* ---------- la frise du temps (une longue planche graduée), le squelette à l'échelle ---------- */
    const [tx, ty] = [12.4, 5.2];
    for (const d of [-0.5, 0.5]) L.cyl(tx + d, ty, 0.035, 0.6, BOIS2, { n: 6 });
    L.box(tx, ty, 1.2, 0.05, 0.26, OS, { z: 0.5, top: BOIS, ghost: true }); for (let k = 0; k < 5; k++) L.box(tx - 0.48 + k * 0.24, ty - 0.03, 0.02, 0.006, 0.14, [DINO2, LAVE, '#2563eb', '#7c3aed', ROCHE2][k], { z: 0.56, ghost: true }); L.solidRect(tx, ty, 1.2, 0.12);
    L.gadget({ id: 'frise', x: tx, y: ty - 0.9, at: [tx, ty, 1.0], r: 0.55, name: 'La frise du temps', verb: 'Lire', icon: '📏', dur: 1.2,
      text: "Sur la frise du temps : les premiers dinosaures apparaissent il y a 230 000 000 d'années, et ils disparaissent il y a 66 000 000 d'années.",
      ask: [{ q: 'Dans 66 000 000, combien y a-t-il de millions ?', answer: 66, hint: 'Un million s\'écrit 1 000 000 : on enlève les six derniers zéros.' }, { q: 'Pendant combien de millions d\'années les dinosaures ont-ils vécu ?', answer: 164, hint: '230 millions − 66 millions.' },
        { q: 'Dans le nombre 230 000 000, quel est le chiffre des dizaines de millions ?', answer: 3, hint: 'Les classes : 230 millions, 000 mille, 000 unités. Dans 230, le chiffre des dizaines est 3.' }], again: 'On lit un grand nombre par classes de trois chiffres : millions, mille, unités.' });
    const [ox, oy] = [12.6, 9.6];
    P(makeCylPart(X(ox), Y(oy), 0, 0.3, 0.08, 10, ROCHE, ROCHE2, { smooth: true }), rod([ox, oy - 0.2, 0.08], [ox, oy - 0.2, 0.5], 0.03, OS), rod([ox, oy + 0.2, 0.08], [ox, oy + 0.2, 0.5], 0.03, OS), rod([ox, oy - 0.3, 0.52], [ox, oy + 0.3, 0.52], 0.04, OS), rod([ox, oy + 0.3, 0.52], [ox, oy + 0.45, 0.85], 0.03, OS), makeBlobPart(X(ox), Y(oy + 0.5), 0.9, 0.07, 0.11, 0.07, 7, 4, OS), rod([ox, oy - 0.3, 0.52], [ox, oy - 0.6, 0.3], 0.02, OS2));
    L.solidCirc(ox, oy, 0.32);
    L.gadget({ id: 'maquette', x: ox - 0.95, y: oy, at: [ox, oy, 1.2], r: 0.5, name: 'Le squelette à l\'échelle', verb: 'Mesurer', icon: '🦖', dur: 1.5,
      text: "Une maquette de tyrannosaure à l'échelle : 1 cm sur la maquette représente 4 m en vrai. Les longueurs de la maquette sont proportionnelles aux vraies.",
      ask: [{ q: 'La maquette mesure 3 cm de long. Quelle est la vraie longueur du tyrannosaure, en mètres ?', answer: 12, hint: '1 cm pour 4 m : 3 cm, c\'est 3 × 4.' }, { q: 'Un diplodocus de 28 m : combien de centimètres sur une maquette à la même échelle ?', answer: 7, hint: '28 ÷ 4.' }],
      again: 'Une échelle, c\'est de la proportionnalité : on multiplie ou on divise toujours par le même nombre.' });
    /* ---------- deux casse-tête : les calebasses, les vertèbres ---------- */
    L.gadget({ id: 'calebasses', x: 7.4, y: 11.5, at: [7.4, 12.4, 0.8], r: 0.5, name: 'Les calebasses', verb: 'Transvaser', icon: '🥥', dur: 2,
      text: "Pour nettoyer un fossile, il faut exactement 2 litres d'eau. L'archéologue n'a que deux calebasses sans graduation : une de 4 litres et une de 3 litres.",
      prop() { for (const [d, r] of [[-0.18, 0.17], [0.17, 0.14]]) { L.solidCirc(7.4 + d, 12.4, r * 0.8); P(makeBlobPart(X(7.4 + d), Y(12.4), r * 0.9, r, r, r * 0.9, 9, 5, '#b45309'), makeCylPart(X(7.4 + d), Y(12.4), r * 1.7, r * 0.3, 0.06, 6, '#92400e', '#78350f')); } },
      game: { kind: 'jugs', a: 4, b: 3, goal: 2, names: ['la calebasse de 4 L', 'la calebasse de 3 L'] }, done: 'Deux litres tout rond : 3 + 3 − 4 = 2.' });
    L.solidCirc(1.4, 8.0, 0.3);
    L.gadget({ id: 'vertebres', x: 2.3, y: 8.0, at: [1.4, 8.0, 0.8], r: 0.5, name: 'Les vertèbres', verb: 'Empiler', icon: '🦴', dur: 2,
      text: "Trois vertèbres de diplodocus, de la plus grande à la plus petite, à porter sur la tour de droite. Une seule à la fois, et jamais une grande sur une petite : elle la casserait !",
      prop() { for (let k = 0; k < 3; k++) P(makeCylPart(X(1.4), Y(8.0), k * 0.1, 0.3 - k * 0.07, 0.1, 9, k % 2 ? OS2 : OS, OS, { smooth: true, closeBottom: k > 0 })); },
      game: { kind: 'hanoi', n: 3, skin: { nom: ['vertèbre', 'vertèbres'], fem: true, cols: [OS, OS2, '#c4b894'] } }, done: 'Sept voyages, pas un de plus : le squelette est bientôt remonté.' });
    /* ---------- cinq dents de dinosaure à ramasser ---------- */
    [[1.0, 2.0], [6.0, 3.2], [11.2, 5.4], [9.2, 12.2], [4.6, 13.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'dent' + i, group: 'dents', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les dents de dinosaure' : 'Une dent de dinosaure', verb: 'Ramasser', icon: '🦷',
        done: 'Cinq dents de tyrannosaure de 15 cm chacune : 75 cm en tout, soit 7,5 dm.' });
      fxItem(L, q, [makeConePart(0, 0, 0.02, 0.045, 0.16, 6, '#fdf6e3', { closeBottom: true })]);
    });
    /* ---------- les gens de la vallée ---------- */
    L.cast(6.0, 4.8, 'Une exploratrice', 'exploratrice', "« 66 000 000 : je lis par tranches de trois chiffres. Soixante-six millions, zéro mille, zéro. »");
    L.cast(10.6, 8.6, 'Un vieux guide', 'guide', "« Sur ma carte, 1 cm représente 4 m. Deux centimètres, 8 m. C'est de la proportionnalité, rien de plus. »");
    L.cast(3.8, 5.4, 'Un chaman', 'chaman', "« Multiplier par 1 000, c'est décaler chaque chiffre de trois rangs vers la gauche : 4,5 devient 4 500. »");
    L.spot(7, 3.2, 0.9, '🦕', 'Le pays des dinosaures', 'La vallée fait 28 m de côté. On y compte en millions d\'années, et l\'on mesure tout à l\'échelle.');
    L.course(8.4, 1.8, 'La jeune paléontologue', 'exploratrice');
    L.chase(1.2, 10.0, 'Compso le petit dinosaure', { col: '#65a30d', col2: '#fde047', boast: 'Je cours à 60 km par heure : un kilomètre par minute !' });
    L.spawn(7, 1.0);
    L.dress({ mix: [['fougere', 5], ['rocher', 3, ROCHE, ROCHE2], ['souche', 1], ['tronc', 1], ['buisson', 2, '#3f9a52', '#f97316']], n: 11 });
    L.details({ step: 0.55, mix: [['touffe', 4, ['#8fc27a', '#7fb56a']], ['caillou', 2, [ROCHE, '#a8a29e']], ['herbier', 2, ['#4d9a4f']], ['champignon', 1, ['#b45309']], [null, 3, ['']]] });
    return C;
  },
  quest: {
    title: "L'œuf doré du maiasaura", piece: "l'œuf doré",
    intro: "Bienvenue au pays des dinosaures ! Un volcan qui fume, un diplodocus qui broute, des nids pleins d'œufs… L'origine du repère est dans le coin de la vallée, et 1 carreau = 2 m. Ici, on compte en milliers et en millions : essaie la machine à compter les siècles !",
    steps: [
      { lvl: '6e', title: "L'archéologue", at: [7, 4], who: { id: 'archeo', name: "L'archéologue", look: 'archeologue', off: [-0.45, 0.2] },
        clue: "L'archéologue t'attend sur la piste de terre, au point (7 ; 4).",
        hint: "Abscisse 7, ordonnée 4 : là où la piste se sépare.",
        found: "« L'œuf doré a disparu du nid ! Va voir la botaniste. Son abscisse : le nombre de milliers dans 10 400. Son ordonnée : le chiffre des centaines de 23 648. »" },
      { lvl: '6e', title: 'La botaniste', at: [10, 6], who: { id: 'botaniste', name: 'La botaniste', look: 'botaniste', off: [0.45, 0.2] },
        clue: "La botaniste. Son abscisse : le nombre de milliers dans 10 400. Son ordonnée : le chiffre des centaines de 23 648.",
        hint: "10 400, c'est 10 milliers et 400 unités : 10. Dans 23 648, le chiffre des centaines est 6 (celui des milliers est 3).",
        found: "« Le voleur a laissé une empreinte. Sur ma carte, 1 cm représente 3 m : son abscisse est la longueur, en centimètres, d'un dinosaure de 12 m. Son ordonnée : 12 000 ÷ 1 000. »",
        quiz: { q: 'Dans 10 400, quel est le nombre de milliers ?', opts: ['10', '0', '104', '1'], ok: 0, why: '10 400 = 10 milliers + 400. Le chiffre des milliers est 0, mais le nombre de milliers est 10.' } },
      { lvl: '6e', title: 'Une empreinte à trois doigts', at: [4, 12],
        clue: "Une trace à inspecter. À l'échelle « 1 cm pour 3 m », son abscisse est la longueur, en centimètres, d'un dinosaure de 12 m. Son ordonnée : 12 000 ÷ 1 000.",
        hint: "12 m, c'est 4 fois 3 m : 4 cm sur la carte. Et 12 000 ÷ 1 000 = 12 : on enlève trois zéros.",
        trace: 'dino+ecorce', found: "Une empreinte à trois doigts, et un bout d'écorce gravé : « Lis le graphique de croissance : la taille à 4 mois est mon abscisse ; l'âge où le bébé mesure 4 dm est mon ordonnée. — Le guide »",
        proof: [['pt', [4, 12], '(4 ; 12)']] },
      { lvl: '5e', title: 'Le guide', at: [8, 2], who: { id: 'guidedino', name: 'Le guide', look: 'guide', off: [-0.45, 0.25] },
        clue: "Le guide. Sur le graphique de croissance : la taille du bébé à 4 mois est son abscisse ; l'âge où il mesure 4 dm est son ordonnée.",
        hint: "Va lire le graphique. À 4 mois : on part de 4 en bas, on monte jusqu'à la droite, on lit 8. Pour 4 dm : on part de la hauteur 4, on rejoint la droite, on descend lire 2.",
        found: "« J'ai vu une ombre filer vers le volcan, un œuf sous le bras. La chamane l'a aperçue. Son abscisse : 1 200 ÷ 100. Son ordonnée : le chiffre des dizaines de mille de 371 205. »",
        quiz: { q: 'Dans 371 205, quel est le chiffre des dizaines de mille ?', opts: ['7', '3', '1', '2'], ok: 0, why: '371 205 : 3 centaines de mille, 7 dizaines de mille, 1 unité de mille, puis 2 centaines, 0 dizaine, 5 unités.' } },
      { lvl: '6e', title: 'Le bébé tricératops', at: [12, 7], who: { id: 'livr', name: 'La chamane', look: 'chaman', off: [-0.45, 0.2] },
        deliver: { item: { name: 'le bébé tricératops', kind: 'dog', col: '#84cc16', col2: '#fde047' }, spots: [[3, 9], [3, 7], [5, 9]],
          wrong: p => `« Ce n'est pas Tricot ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est le nombre de millions dans 3 000 000, son ordonnée le nombre de centaines dans 90 dizaines. »` },
        clue: "La chamane : abscisse, 1 200 ÷ 100 ; ordonnée, le chiffre des dizaines de mille de 371 205. Son bébé tricératops : abscisse, le nombre de millions dans 3 000 000 ; ordonnée, le nombre de centaines dans 90 dizaines. Trois se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "La chamane : 1 200 ÷ 100 = 12 ; dans 371 205, le 7 est le chiffre des dizaines de mille. Elle est en (12 ; 7). Son tricératops : 3 000 000, c'est 3 millions ; 90 dizaines font 900, soit 9 centaines. Il est en (3 ; 9).",
        found: "« Tricot ! » Il était en (3 ; 9). « L'ombre se cache derrière le graphique. À l'échelle « 2 cm pour 5 m », son abscisse est la longueur, en centimètres, d'un tyrannosaure de 15 m. Son ordonnée : le nombre de dizaines dans une centaine. »",
        proof: [['pt', [12, 7], ''], ['pt', [3, 9], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [6, 10], who: { id: 'oviraptor', ...THIEF("L'Oviraptor Masqué", '#4d7c0f', '#f97316'), off: [0.4, 0.4] },
        clue: "Le voleur. À l'échelle « 2 cm pour 5 m », son abscisse est la longueur, en centimètres, d'un tyrannosaure de 15 m. Son ordonnée : le nombre de dizaines dans une centaine.",
        hint: "15 m, c'est 3 fois 5 m : 3 fois 2 cm, soit 6 cm. Une centaine, c'est 10 dizaines.",
        found: "L'Oviraptor Masqué, l'œuf doré dans les bras ! « Mon nom veut dire voleur d'œufs, alors j'ai cru que c'était mon métier… Mais celui-ci est en or : impossible de le couver. Reprends-le. »",
        proof: [['pt', [6, 10], '(6 ; 10)']] }
    ]
  }
};
