/* Le château des glaces — un monde de conte sur la banquise, sous l'aurore boréale : le château de glace, les igloos, la patinoire, les sapins enneigés,
   les manchots, les stalagmites, les flocons qui tombent.
   Le château se dresse sur une terrasse de glace (L.relief) : on y monte par deux escaliers.
   Repère : origine dans le coin de la banquise, 1 carreau = 2 m, coordonnées de 0 à 14 (6e : nombres décimaux, durées, symétrie, lecture d'un graphique).
   Manipulations : la machine à flocons (prend la moitié, puis ajoute 1,5), le graphique des températures (une ligne brisée), l'ardoise des tarifs (proportionnalité avec des décimaux),
   le sablier de glace (durées), le miroir de glace (symétrie), les seaux d'eau glacée (à transvaser), les blocs de l'igloo (tours de Hanoï) ; et les flocons de cristal à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32 } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeConePart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { machineANombres, nbFr, panneauGraphique } from '../world/conte.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const NEIGE = '#eef5fa', NEIGE2 = '#dbe8f2', GLACE = '#bfe6fb', GLACE2 = '#93cff2', NUIT = '#16213f', BOIS = '#8a6a4a', BOIS2 = '#6b4f35', SAPIN = '#2f7d5b';
const TEMP = [2, 3, 5, 6, 8, 9, 9, 8, 6, 5, 3, 2, 1];   /* la température (en degrés) heure par heure, de 0 h à 12 h */
const F = x => 0.5 * x + 1.5, G = x => { const k = Math.min(11, Math.floor(x)); return TEMP[k] + (TEMP[k + 1] - TEMP[k]) * (x - k); };

export default {
  id: 'glaces',
  label: 'Le château des glaces', icon: '❄️', meta: '1 carreau = 2 m • origine dans le coin de la banquise', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('glaces', { half: 7, origin: 'coin', ground: NEIGE, bg: NUIT, seed: 907, walkers: 6, crowd: ['skieuse', 'kid', 'guide', 'skieuse', 'kid', 'exploratrice'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(907), P = (...parts) => C.parts.push(...parts);
    /* ---------- les sentiers damés, la patinoire ---------- */
    L.path([[7, 0.4], [7, 4.4], [9, 6.4], [9, 7.0]], 0.6, NEIGE2); L.path([[9, 8.3], [9.8, 9.4], [10.2, 10.2]], 0.6, NEIGE2); L.path([[7, 4.4], [4.4, 4.0], [3.0, 3.4]], 0.5, NEIGE2); L.path([[9, 6.4], [11.6, 5.8]], 0.5, NEIGE2); L.path([[7, 4.4], [5.4, 8.6], [4.6, 10.4]], 0.45, NEIGE2); L.path([[5.4, 8.6], [6.4, 10.5], [7.0, 10.5]], 0.45, NEIGE2);
    L.pond(3.0, 11.3, 1.5, 1.1, '#c9ecff', { fige: true }); L.disc(2.6, 11.0, 0.45, '#def4ff'); L.disc(3.6, 11.7, 0.3, '#def4ff');
    for (const [x, y] of [[1.4, 10.6], [4.6, 11.9], [1.9, 12.4], [4.2, 10.4]]) { L.cyl(x, y, 0.03, 0.3, BOIS2, { n: 6 }); P(makeBallPart(X(x), Y(y), 0.34, 0.05, 6, 4, '#facc15')); }   /* les lanternes de la patinoire */
    L.poi('La patinoire', 3.0, 11.3, 0.6, 'La patinoire : 6 m de long, 4,40 m de large. La glace y fait 12,5 cm d\'épaisseur.');
    /* ---------- le château de glace : un donjon rond, quatre tourelles, des toits pointus ---------- */
    const [kx, ky] = [11.3, 11.7];
    P(makeCylPart(X(kx), Y(ky), 0, 0.9, 1.5, 16, GLACE, GLACE2, { smooth: true }), makeCylPart(X(kx), Y(ky), 1.48, 0.98, 0.08, 16, '#ffffff', '#ffffff', { smooth: true, closeBottom: true }), makeConePart(X(kx), Y(ky), 1.56, 0.92, 1.2, 16, GLACE2, { closeBottom: true, smooth: true }), makeBallPart(X(kx), Y(ky), 2.82, 0.08, 7, 4, '#ffffff'),
      makeBlobPart(X(kx - 0.6), Y(ky - 0.6), 0.36, 0.2, 0.2, 0.36, 9, 4, '#3b82f6'), ...[-0.95, 0.95].map(da => makeBlobPart(X(kx + Math.cos(Math.PI * 1.25 + da) * 0.86), Y(ky + Math.sin(Math.PI * 1.25 + da) * 0.86), 0.8, 0.11, 0.11, 0.16, 8, 4, '#fde68a')));
    for (const [dx, dy, h] of [[1.1, -0.5, 1.9], [-0.5, 1.1, 1.9], [-1.05, -0.35, 1.3], [-0.35, -1.05, 1.3]]) { P(makeCylPart(X(kx + dx), Y(ky + dy), 0, 0.27, h, 10, GLACE, GLACE2, { smooth: true }), makeCylPart(X(kx + dx), Y(ky + dy), h - 0.02, 0.31, 0.06, 10, '#ffffff', '#ffffff', { smooth: true, closeBottom: true }), makeConePart(X(kx + dx), Y(ky + dy), h + 0.04, 0.3, 0.6, 10, '#7dd3fc', { closeBottom: true, smooth: true })); L.solidCirc(kx + dx, ky + dy, 0.29); }
    L.solidCirc(kx, ky, 0.94); L.poi('Le château de glace', kx, ky, 2.9, 'Le château de la reine des neiges : chaque hiver, on le rebâtit avec 2 500 blocs de glace.');
    /* ---------- les igloos : une coupole de neige, un tunnel d'entrée tourné vers la caméra ---------- */
    const igloo = (x, y, name) => {
      const q = Math.SQRT1_2;
      P(makeDomePart(X(x), Y(y), 0, 0.62, 0.62, 0.52, 14, 5, '#ffffff', { closeBottom: true }), makeBlobPart(X(x - 0.5 * q), Y(y - 0.5 * q), 0.16, 0.26, 0.26, 0.22, 9, 4, NEIGE2), makeBlobPart(X(x - 0.68 * q), Y(y - 0.68 * q), 0.15, 0.14, 0.14, 0.16, 8, 4, '#1e293b'),
        ...[0.3, 1.5, 2.8, 4.2].map(a => makeBlobPart(X(x + Math.cos(a) * 0.45), Y(y + Math.sin(a) * 0.45), 0.3, 0.09, 0.09, 0.02, 5, 2, GLACE)));
      L.solidCirc(x, y, 0.64); L.poi(name, x, y, 1.0, `${name} : dehors il fait −20 °C, dedans il fait 0 °C. On y dort très bien.`);
    };
    igloo(2.4, 2.4, "L'igloo du pêcheur"); igloo(1.6, 4.9, "L'igloo de la patineuse"); igloo(4.7, 2.0, "L'igloo du conteur");
    /* ---------- les sapins enneigés, les stalagmites ---------- */
    for (const [x, y, s] of [[5.6, 0.8, 1], [8.4, 0.8, 0.9], [0.7, 0.8, 0.8], [13.3, 0.8, 1.1], [13.3, 13.3, 0.9], [0.8, 13.2, 1.1], [13.2, 3.6, 0.8], [0.8, 8.9, 0.9], [6.2, 13.4, 1]]) {
      P(makeCylPart(X(x), Y(y), 0, 0.07 * s, 0.3 * s, 6, BOIS, BOIS2), ...[0, 1, 2].flatMap(k => [makeConePart(X(x), Y(y), (0.25 + k * 0.34) * s, (0.5 - k * 0.12) * s, 0.55 * s, 9, SAPIN, { closeBottom: true }), makeConePart(X(x), Y(y), (0.52 + k * 0.34) * s, (0.26 - k * 0.06) * s, 0.29 * s, 9, '#ffffff', { closeBottom: true })]));
      L.solidCirc(x, y, 0.2 * s); }
    [[0.9, 6.8], [13.2, 8.4], [9.0, 13.3], [13.3, 6.8], [6.2, 6.0], [10.6, 2.0], [12.2, 1.6], [3.6, 7.6]].forEach(([x, y], i) => {
      for (let k = 0; k < 3; k++) P(makeConePart(X(x + Math.cos(k * 2.1 + i) * 0.13 * k), Y(y + Math.sin(k * 2.1 + i) * 0.13 * k), 0, 0.11 - k * 0.025, 0.6 - k * 0.17 + rnd() * 0.1, 5, k ? GLACE2 : GLACE));
      L.solidCirc(x, y, 0.2);
    });
    /* ---------- les manchots, l'aurore boréale, la neige qui tombe ---------- */
    L.animals('manchot', 5.9, 12.7, 3, { r: 0.45, speed: 0.22 });
    [['#34d399', 3.6, 0], ['#a78bfa', 4.0, 1.3], ['#22d3ee', 3.3, 2.6]].forEach(([col, z, ph], j) => L.anim(Array.from({ length: 12 }, (_, k) => makeBlobPart(k * 0.9, Math.sin(k * 0.8 + ph) * 0.5, Math.cos(k * 0.6 + ph) * 0.12, 0.5, 0.07, 0.22, 6, 3, col, { alpha: 0.55 })), t => M4.T(X(2.4 + j * 0.6) + Math.sin(t * 0.2 + ph) * 0.5, Y(10 + j * 1.5) + Math.cos(t * 0.15 + ph) * 0.4, z + Math.sin(t * 0.4 + ph) * 0.15)));
    for (let j = 0; j < 4; j++) L.anim(Array.from({ length: 8 }, (_, k) => makeBallPart(X(1 + ((k * 5.3 + j * 3.1) % 12)), Y(1 + ((k * 3.7 + j * 4.3) % 12)), 0, 0.025, 5, 3, '#ffffff')), t => M4.T(Math.sin(t * 0.7 + j) * 0.2, 0, 3 - ((t * 0.3 + j * 0.8) % 3)));
    /* ---------- la machine à flocons : la moitié, puis 1,5 de plus ; le graphique des températures ---------- */
    machineANombres(C, L, { x: 9.6, y: 3.4, name: 'La machine à flocons', icon: '❄️', who: 'Le pêcheur', f: F, calc: x => `${nbFr(x)} ÷ 2 + 1,5`, undo: 'enlève 1,5, puis multiplie par 2',
      intro: "La machine à flocons suit un programme de calcul : elle prend la moitié du nombre, puis ajoute 1,5. Le pêcheur te lance un défi : faire sortir le nombre de flocons qu'il demande.",
      poi: 'La machine à flocons : « prends la moitié, puis ajoute 1,5 ». Elle fabrique la neige de toute la banquise.',
      voeux: [[3, [3, 6, 1.5, 4]], [5, [8, 5, 2.5, 4]], [9, [9, 6, 12, 4.5]], [1, [1, 2, 0.5, 4]], [4, [7, 3.5, 4, 2]], [17, [10, 17, 20, 8.5]]],
      cols: { corps: '#7dd3fc', corps2: '#38bdf8', cercle: '#ffffff', bec: '#e0f2fe', bec2: '#bae6fd', tuyau: '#94a3b8', roue1: '#ffffff', roue2: '#a78bfa', bille: '#ffffff', lampe: '#34d399' } });
    panneauGraphique(C, L, { x: 6.9, y: 7.6, name: 'Le graphique des températures', f: G, fname: 'T', cols: { bois: BOIS, bois2: BOIS2, planche: '#f8fafc', trait: '#2563eb' },
      intro: "Le gardien a relevé la température dans l'igloo, heure par heure, de minuit à midi. Sur l'axe horizontal, les heures ; sur l'axe vertical, les degrés. Pour lire la température à une heure donnée, on part de l'heure, on monte jusqu'à la ligne, on lit la hauteur.",
      ask: [{ q: 'Sur le graphique, quelle température fait-il à 4 h (en degrés) ?', answer: G(4), hint: 'Pars de 4 sur l\'axe horizontal, monte jusqu\'à la ligne bleue, et lis la hauteur sur l\'axe vertical.' },
        { q: 'Quelle est la température la plus haute de la matinée ?', answer: 9, hint: 'Cherche le point le plus haut de la ligne, puis lis sa hauteur.' },
        { q: 'À quelle heure la température atteint-elle 9 degrés pour la première fois ?', answer: 5, hint: 'Pars de 9 sur l\'axe vertical, va jusqu\'à la ligne, et descends lire l\'heure.' }],
      again: 'Il fait de plus en plus chaud jusqu\'à 5 h et 6 h, puis la température redescend.' });
    /* ---------- l'ardoise des tarifs : proportionnalité avec des décimaux ---------- */
    const [sx, sy] = [4.6, 6.6];
    for (const d of [-0.3, 0.3]) L.rod([sx + d, sy + 0.12, 0], [sx + d * 0.8, sy, 0.86], 0.025, BOIS2);
    L.box(sx, sy, 0.66, 0.05, 0.5, '#1f2937', { z: 0.36, top: BOIS, ghost: true }); L.box(sx, sy - 0.03, 0.5, 0.006, 0.012, '#f8fafc', { z: 0.6, ghost: true }); L.solidRect(sx, sy + 0.05, 0.7, 0.3);
    L.gadget({ id: 'tarifs', x: sx, y: sy - 0.9, at: [sx, sy, 1.0], r: 0.5, name: 'Les tarifs de la patinoire', verb: 'Lire', icon: '⛸️', dur: 1.2,
      text: "Sur l'ardoise, les tarifs de la patinoire : le prix (en écus) est proportionnel au nombre de tours de piste. Le givre a effacé une case.",
      ask: { q: 'Combien coûtent 10 tours de piste (en écus) ?', answer: 25, hint: 'Un tour coûte 2,5 écus. Pour 10 tours : 2,5 × 10, la virgule se décale d\'un rang.',
        html: '<table class="dlg-table"><tr><th>tours</th><td>1</td><td>2</td><td>3</td><td>10</td></tr><tr><th>prix (écus)</th><td>2,5</td><td>5</td><td>7,5</td><td>?</td></tr></table>' },
      again: 'Multiplier par 10 : chaque chiffre gagne un rang. 2,5 × 10 = 25.' });
    /* ---------- le sablier de glace (durées), le miroir de glace (symétrie) ---------- */
    const [dx0, dy0] = [12.4, 5.4];
    L.cyl(dx0, dy0, 0.2, 0.06, BOIS2, { n: 10 }); P(makeConePart(X(dx0), Y(dy0), 0.06, 0.17, 0.36, 9, GLACE, { closeBottom: true }), makeCylPart(X(dx0), Y(dy0), 0.4, 0.035, 0.06, 6, GLACE2, GLACE2), makeDomePart(X(dx0), Y(dy0), 0.56, 0.17, 0.17, 0.2, 9, 3, GLACE, { closeBottom: true }), makeCylPart(X(dx0), Y(dy0), 0.44, 0.17, 0.13, 9, GLACE, GLACE, { smooth: true }), makeCylPart(X(dx0), Y(dy0), 0.76, 0.2, 0.05, 10, BOIS2, BOIS, { smooth: true, closeBottom: true }));
    L.gadget({ id: 'sablier', x: dx0, y: dy0 - 0.9, at: [dx0, dy0, 1.1], r: 0.5, name: 'Le sablier de glace', verb: 'Retourner', icon: '⏳', dur: 1.5,
      text: "Le sablier de glace mesure le temps des veillées. Une heure, c'est 60 minutes.",
      ask: [{ q: 'La veillée dure 1 h 45 min. Combien de minutes cela fait-il ?', answer: 105, hint: '60 + 45.' }, { q: 'Le conte dure 150 minutes : c\'est 2 heures et combien de minutes ?', answer: 30, hint: '2 heures, c\'est 120 minutes. Il reste 150 − 120.' },
        { q: 'La pêche commence à 8 h 50 et finit à 9 h 20. Combien de minutes dure-t-elle ?', answer: 30, hint: 'De 8 h 50 à 9 h : 10 minutes. Puis encore 20 minutes.' }], again: 'Pour les durées, on passe par l\'heure ronde.' });
    const [ox, oy] = [12.6, 8.9];
    P(makeCylPart(X(ox), Y(oy), 0, 0.26, 0.08, 10, NEIGE2, '#ffffff', { smooth: true }), makeBlobPart(X(ox), Y(oy), 0.68, 0.07, 0.36, 0.6, 12, 6, GLACE2), makeBlobPart(X(ox - 0.05), Y(oy), 0.68, 0.03, 0.3, 0.52, 12, 6, '#e0f7ff')); L.solidRect(ox, oy, 0.2, 0.74);
    L.gadget({ id: 'miroir', x: ox - 0.9, y: oy, at: [ox, oy, 1.4], r: 0.5, name: 'Le miroir de glace', verb: 'Se regarder dans', icon: '👀', dur: 1.5,
      text: "Le miroir de glace renvoie de chaque point son symétrique : aussi loin du miroir, mais de l'autre côté. Le miroir est dressé sur la droite d'abscisse 5.",
      ask: [{ q: 'Un flocon est au point d\'abscisse 3. Quelle est l\'abscisse de son reflet ?', answer: 7, hint: 'Le flocon est à 2 carreaux du miroir. Son reflet aussi, de l\'autre côté : 5 + 2.' }, { q: 'Un manchot voit son reflet au point d\'abscisse 9. Quelle est son abscisse à lui ?', answer: 1, hint: 'Le reflet est à 4 carreaux du miroir : le manchot aussi, de l\'autre côté. 5 − 4.' }], again: 'Symétrie : même distance au miroir, de l\'autre côté.' });
    /* ---------- deux casse-tête : les seaux d'eau glacée, les blocs de l'igloo ---------- */
    L.gadget({ id: 'seauxglace', x: 7.4, y: 11.5, at: [7.4, 12.4, 0.8], r: 0.5, name: "Les seaux d'eau glacée", verb: 'Transvaser', icon: '💧', dur: 2,
      text: "Pour souder deux blocs de glace, il faut exactement 1 litre d'eau. Le bâtisseur n'a que deux seaux sans graduation : un de 5 litres et un de 3 litres.",
      prop() { for (const [d, h] of [[-0.17, 0.34], [0.17, 0.24]]) { L.cyl(7.4 + d, 12.4, 0.12, h, '#94a3b8', { n: 10, top: '#7dd3fc' }); L.rod([7.4 + d - 0.12, 12.4, h], [7.4 + d + 0.12, 12.4, h + 0.1], 0.008, '#475569'); } },
      game: { kind: 'jugs', a: 5, b: 3, goal: 1, names: ['le seau de 5 L', 'le seau de 3 L'] }, done: 'Un litre tout rond : 3 + 3 − 5 = 1.' });
    L.solidCirc(1.4, 8.0, 0.3);
    L.gadget({ id: 'blocs', x: 2.3, y: 8.0, at: [1.4, 8.0, 0.8], r: 0.5, name: "Les blocs de l'igloo", verb: 'Empiler', icon: '❄️', dur: 2,
      text: "Trois blocs de glace, du plus grand au plus petit, à porter sur la tour de droite. Un seul à la fois, et jamais un grand sur un petit : il le fendrait !",
      prop() { for (let k = 0; k < 3; k++) P(makeCylPart(X(1.4), Y(8.0), k * 0.1, 0.3 - k * 0.07, 0.1, 6, k % 2 ? GLACE2 : GLACE, '#ffffff', { closeBottom: k > 0 })); },
      game: { kind: 'hanoi', n: 3, skin: { nom: ['bloc', 'blocs'], forme: 'glace', cols: ['#e0f2fe', GLACE, GLACE2] } }, done: 'Sept voyages, pas un de plus : l\'igloo peut être fini avant la nuit.' });
    /* ---------- cinq flocons de cristal à ramasser ---------- */
    [[1.0, 2.0], [6.0, 3.2], [11.0, 4.4], [7.3, 13.2], [4.6, 13.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'flocon' + i, group: 'flocons', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les flocons de cristal' : 'Un flocon de cristal', verb: 'Ramasser', icon: '❄️',
        done: 'Cinq flocons de cristal de 0,4 g chacun : 5 × 0,4 = 2 g tout juste.' });
      fxItem(L, q, [makeBlobPart(0, 0, 0.12, 0.09, 0.012, 0.09, 6, 3, '#e0f7ff'), makeBallPart(0, 0, 0.12, 0.03, 5, 3, '#ffffff')]);
    });
    /* ---------- les gens de la banquise ---------- */
    L.cast(6.0, 5.2, 'Une patineuse', 'skieuse', "« Un tour de piste coûte 2,5 écus. Pour dix tours, je décale la virgule : 25 écus. »");
    L.cast(10.4, 4.2, 'Un vieux guide', 'guide', "« Une heure et demie, c'est 90 minutes. Un quart d'heure, 15 minutes. Avec ça, on ne rate jamais la veillée. »");
    L.cast(3.8, 5.4, 'Une exploratrice', 'exploratrice', "« Sur un graphique, je cherche d'abord ce que dit chaque axe : ici les heures en bas, les degrés à gauche. »");
    L.spot(7, 2.2, 0.9, '❄️', 'Le château des glaces', 'La banquise fait 28 m de côté. Le château est bâti sur une terrasse de glace, 1 m plus haut : deux escaliers y montent.');
    L.course(8.4, 1.8, 'La petite patineuse', 'skieuse');
    L.chase(1.2, 9.8, 'Glaçon le renard blanc', { col: '#f8fafc', col2: '#93c5fd', boast: 'Je cours un tour de banquise en 1 min 30 : ça fait 90 secondes !' });
    L.spawn(7, 1.0);
    /* la terrasse du château : un étage de glace dans le coin du fond, deux escaliers */
    const poser = L.relief({ H: 0.5, col: NEIGE, wall: GLACE2, terrasses: [[8, 8, 14, 14, 1]], stairs: [{ x: 9, y: 7.5, L: 0, up: [0, 1], name: 'Escalier du château' }, { x: 7.5, y: 10.5, L: 0, up: [1, 0], name: 'Escalier de la patinoire' }] });
    L.dress({ mix: [['bonhomme', 3], ['rocher', 3, '#dbe8f2', '#bcd3e4'], ['rocher', 2, GLACE, GLACE2], ['souche', 1]], n: 9 });
    L.details({ step: 0.6, mix: [['caillou', 3, [GLACE, '#ffffff', GLACE2]], ['touffe', 1, ['#cfe3d4']], ['brindille', 1, [BOIS]], [null, 5, ['']]] });
    poser();
    return C;
  },
  quest: {
    title: 'Le sceptre de la reine des neiges', piece: 'le sceptre',
    intro: "Bienvenue au château des glaces, sous l'aurore boréale ! Igloos, patinoire, manchots… Le château se dresse sur une terrasse de glace : on y monte par les escaliers. L'origine du repère est dans le coin de la banquise, et 1 carreau = 2 m. La machine à flocons suit un programme de calcul : « prends la moitié, puis ajoute 1,5 ». Essaie-la !",
    steps: [
      { lvl: '6e', title: 'La reine des neiges', at: [7, 3], who: { id: 'reineneiges', name: 'La reine des neiges', look: 'fee', off: [-0.45, 0.2] },
        clue: "La reine des neiges t'attend sur le sentier damé, au point (7 ; 3).",
        hint: "Abscisse 7, ordonnée 3 : sur le sentier qui monte tout droit depuis l'entrée.",
        found: "« Mon sceptre a disparu pendant la veillée ! Va voir le pêcheur. La machine à flocons prend la moitié, puis ajoute 1,5 : mets-y 7 pour trouver son abscisse, mets-y 5 pour son ordonnée. »" },
      { lvl: '6e', title: 'Le pêcheur', at: [5, 4], who: { id: 'pecheurglace', name: 'Le pêcheur', look: 'pecheur', off: [-0.2, 0.5] },
        clue: "Le pêcheur. La machine à flocons prend la moitié, puis ajoute 1,5. Son abscisse : ce qui sort quand on met 7. Son ordonnée : ce qui sort quand on met 5.",
        hint: "Avec 7 : la moitié est 3,5, et 3,5 + 1,5 = 5. Avec 5 : la moitié est 2,5, et 2,5 + 1,5 = 4.",
        found: "« Quelqu'un s'est servi de ma machine : il en est sorti 2,5. Le nombre qu'il y avait mis est l'abscisse de sa trace. Son ordonnée : 0,1 × 100. »",
        quiz: { q: 'La machine prend la moitié, puis ajoute 1,5. Il sort 2,5. Quel nombre avait-on mis ?', opts: ['2', '1,25', '8', '0,5'], ok: 0, why: 'On remonte le programme : 2,5 − 1,5 = 1, puis le double de 1 est 2. Vérification : 2 ÷ 2 + 1,5 = 2,5.' } },
      { lvl: '6e', title: 'Des traces dans la neige', at: [2, 10],
        clue: "Une trace à inspecter. Son abscisse : le nombre à mettre dans la machine (la moitié, puis ajoute 1,5) pour qu'il sorte 2,5. Son ordonnée : 0,1 × 100.",
        hint: "On remonte la machine : 2,5 − 1,5 = 1, et le double de 1 est 2. Puis 0,1 × 100 = 10 : la virgule se décale de deux rangs.",
        trace: 'pattes:#64748b+glacon', found: "Des traces de pattes, et un glaçon gravé : « Lis le graphique des températures : la température à 5 h est mon abscisse, celle à 6 h est mon ordonnée. Je suis là-haut, sur la terrasse. — Le gardien »",
        proof: [['pt', [2, 10], '(2 ; 10)']] },
      { lvl: '6e', title: 'Le gardien du château', at: [9, 9], who: { id: 'gardienglace', name: 'Le gardien du château', look: 'guide', off: [0.45, -0.2] },
        clue: "Le gardien du château, sur la terrasse. Sur le graphique des températures : la température à 5 h est son abscisse, la température à 6 h est son ordonnée.",
        hint: "Va lire le graphique. À 5 h : on part de 5 en bas, on monte jusqu'à la ligne, on lit 9. À 6 h, la ligne est restée à la même hauteur : 9 aussi. Puis monte par un escalier.",
        found: "« Du haut de ma terrasse, j'ai vu filer une ombre blanche. La patineuse l'a croisée, en bas. Son abscisse : 4,5 + 6,5. Son ordonnée : l'abscisse du reflet du point d'abscisse 4 dans un miroir dressé sur la droite d'abscisse 5. »",
        quiz: { q: 'Un point d\'abscisse 4 se reflète dans un miroir dressé sur la droite d\'abscisse 5. Quelle est l\'abscisse du reflet ?', opts: ['6', '9', '1', '5'], ok: 0, why: 'Le point est à 1 carreau du miroir (5 − 4). Son reflet est à 1 carreau de l\'autre côté : 5 + 1 = 6.' } },
      { lvl: '6e', title: 'Le chien de traîneau', at: [11, 6], who: { id: 'livr', name: 'La patineuse', look: 'skieuse', off: [0.2, 0.5] },
        deliver: { item: { name: 'le chien de traîneau', kind: 'dog', col: '#e2e8f0', col2: '#64748b' }, spots: [[4, 7], [2, 7], [4, 9]],
          wrong: p => `« Ce n'est pas Flocon ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est le nombre d'heures dans 240 minutes, son ordonnée vaut 0,7 × 10. »` },
        clue: "La patineuse : abscisse, 4,5 + 6,5 ; ordonnée, l'abscisse du reflet du point d'abscisse 4 dans un miroir dressé sur la droite d'abscisse 5. Son chien : abscisse, le nombre d'heures dans 240 minutes ; ordonnée, 0,7 × 10. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "La patineuse : 4,5 + 6,5 = 11 ; le reflet est en 5 + 1 = 6. Elle est en (11 ; 6). Son chien : 240 minutes, c'est 4 fois 60 minutes, donc 4 heures ; 0,7 × 10 = 7. Il est en (4 ; 7).",
        found: "« Flocon ! » Il était en (4 ; 7). « L'ombre blanche se cache derrière le château, sur la terrasse. Son abscisse : 6,4 + 6,6. Son ordonnée : le nombre de minutes entre 8 h 55 et 9 h 05. »",
        proof: [['pt', [11, 6], ''], ['pt', [4, 7], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [13, 10], who: { id: 'yeti', ...THIEF('Le Yéti Frileux', '#e2e8f0', '#60a5fa'), off: [0.35, 0.35] },
        clue: "Le voleur, sur la terrasse du château. Son abscisse : 6,4 + 6,6. Son ordonnée : le nombre de minutes entre 8 h 55 et 9 h 05.",
        hint: "6,4 + 6,6 = 13 : 4 dixièmes et 6 dixièmes font une unité, et 6 + 6 + 1 = 13. De 8 h 55 à 9 h, 5 minutes ; de 9 h à 9 h 05, encore 5 : 10 minutes.",
        found: "Le Yéti Frileux, le sceptre serré contre lui ! « Je croyais qu'il réchauffait… Il fait encore plus froid quand on le tient ! Reprends-le, et dis à la reine que je voulais juste une écharpe. »",
        proof: [['pt', [13, 10], '(13 ; 10)']] }
    ]
  }
};
