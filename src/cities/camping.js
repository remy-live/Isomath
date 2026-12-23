/* Le camping des Trois-Sapins — un vrai camping, sans rues : des tentes, deux caravanes, un lac et ses canoës, le parcours dans les arbres, le feu de camp.
   Repère : origine dans le coin du camping, 1 carreau = 10 m, coordonnées de 0 à 14 (6e : fractions d'une quantité, durées, proportionnalité).
   Neuf manipulations : canoë, parcours dans les arbres, hamac (trois où l'on est emmené), feu de camp, tente à monter, guitare, bidons d'eau (un casse-tête
   de transvasement), barbecue, sardines à ramasser. Et aussi : la course d'orientation, la poursuite de Chamallow le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBoxPart, makeConePart, makeRodPart } from '../geom/primitives.js';
import { fxFlames, fxItem, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const HERBE = '#bfe0a6', TERRE = '#e5d8b6';
const LAC = { x: 10.4, y: 10.4, rx: 2.6, ry: 2.0 };
const TOUR_LAC = Array.from({ length: 17 }, (_, k) => { const a = -2.4 + k / 16 * 6.283; return [LAC.x + Math.cos(a) * 1.5, LAC.y + Math.sin(a) * 1.05]; });   /* la boucle du canoë */
const ARBRES = [[1.6, 6.4], [4.6, 7.6]], PERCHE = 1.3;   /* les deux grands arbres du parcours, la hauteur de leurs plates-formes */

export default {
  id: 'camping',
  label: 'Le camping des Trois-Sapins', icon: '⛺', meta: '1 carreau = 10 m • origine dans le coin du camping', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('camping', { half: 7, origin: 'coin', ground: HERBE, seed: 461, walkers: 9, leaves: 6, crowd: ['vacancier', 'kid', 'tourist', 'kid', 'pecheur', 'elder', 'vacancier', 'kid', 'sportif'] });
    const X = L.X, Y = L.Y;
    /* ---------- les allées de terre, le lac ---------- */
    L.path([[7, 0], [7, 5.2], [3.4, 5.4], [3, 8.4]], 1.0, TERRE); L.path([[7, 5.2], [8.6, 7.6], [7.6, 9.4]], 0.9, TERRE); L.path([[7, 3.4], [12.4, 3.6]], 0.9, TERRE); L.disc(6.6, 6.4, 1.2, TERRE);
    L.pond(LAC.x, LAC.y, LAC.rx, LAC.ry); L.poi('Le lac', LAC.x, LAC.y, 0.5, 'Le lac du camping : 52 m de long, 40 m de large, et quelques truites.');
    /* ---------- l'accueil, les caravanes, les tentes ---------- */
    L.box(5.4, 0.9, 1.2, 0.8, 0.65, '#fef3c7', { top: '#15803d' }); L.poi("L'accueil", 5.4, 0.9, 0.9, "L'accueil du camping : emplacements à la nuit ou à la semaine.");
    L.lm('roulotte', 2.2, 2.1, 0.1, 'Les caravanes', { s: 1.3, at: [2, 2], text: 'Deux caravanes : une verte et une crème, auvents déployés.' }); L.lm('roulotte', 4.0, 2.6, -0.2, '', { s: 1.2 });
    const tente = (x, y, col, s = 1) => { L.cone(x, y, 0.55 * s, 0.6 * s, col, { n: 4 }); L.box(x, y - 0.42 * s, 0.2 * s, 0.05, 0.3 * s, '#1f2937', { ghost: true }); };
    [[1.4, 10.2, '#f97316'], [3.2, 9.8, '#22c55e'], [5.0, 10.6, '#3b82f6'], [6.3, 12.4, '#eab308'], [1.8, 12.4, '#ec4899']].forEach(([x, y, col]) => tente(x, y, col));
    L.poi('Les tentes', 3.2, 10.6, 0.9, 'Le pré des tentes : cinq petites tentes de toutes les couleurs.');
    /* ---------- une tente à monter ---------- */
    const montage = L.gadget({ id: 'tente', x: 3.6, y: 11.7, at: [3.6, 12.5, 1.0], r: 0.5, name: 'La tente à monter', verb: 'Monter ou démonter', icon: '⛺', toggle: true, dur: 2.5,
      text: "Une tente encore dans son sac. Elle a 4 arceaux de 6 brins chacun, et se fixe au sol avec 12 sardines.",
      ask: { q: 'Combien de pièces faut-il assembler en tout (brins et sardines) ?', answer: 36, hint: '4 × 6 brins = 24, plus les 12 sardines.' }, again: 'La tente se dresse ou retourne dans son sac.' });
    fxShow(L, montage, [makeConePart(0, 0, 0, 0.55, 0.6, 4, '#a855f7', { closeBottom: true })], 3.6, 12.5, 0, u => M4.S(1, 1, Math.max(0.02, u)));
    /* ---------- le feu de camp et la guitare ---------- */
    for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; L.cyl(6.6 + Math.cos(a) * 0.22, 6.4 + Math.sin(a) * 0.22, 0.07, 0.06, '#78716c', { ghost: true }); }
    for (const [x, y, a] of [[5.7, 6.4, Math.PI / 2], [7.5, 6.4, Math.PI / 2]]) L.box(x, y, 0.2, 0.8, 0.14, '#92400e', { top: '#b45309', ang: a - Math.PI / 2 });
    const feu = L.gadget({ id: 'feu', x: 6.6, y: 5.6, at: [6.6, 6.4, 0.8], r: 0.5, name: 'Le feu de camp', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: "Le feu de camp, entouré de pierres. Ce soir, la veillée dure de 20 h 45 à 22 h 15.",
      ask: { q: 'Combien de minutes dure la veillée ?', answer: 90, hint: 'De 20 h 45 à 21 h : 15 minutes. De 21 h à 22 h 15 : 75 minutes.' }, again: 'Le feu crépite ou s\'éteint.' });
    fxFlames(L, feu, 6.6, 6.4, 0.04, 5, 0.09, 0.4);
    L.rod([7.45, 6.9, 0.14], [7.75, 7.15, 0.5], 0.03, '#b45309');
    const guitare = L.gadget({ id: 'guitare', x: 8.1, y: 6.6, at: [7.6, 7.0, 0.9], r: 0.45, name: 'La guitare', verb: 'Jouer de', icon: '🎸', dur: 3,
      text: "Une guitare posée contre le banc. La chanson de la veillée a 4 couplets de 8 mesures et un refrain de 4 mesures, chanté après chaque couplet.",
      ask: { q: 'Combien de mesures compte la chanson ?', answer: 48, hint: 'Un couplet et son refrain : 8 + 4 = 12 mesures. Quatre fois de suite.' },
      sfx: [[196, 0.4, 'triangle', 0.06, 0], [247, 0.4, 'triangle', 0.06, 0.4], [294, 0.4, 'triangle', 0.06, 0.8], [392, 0.8, 'triangle', 0.06, 1.2]], again: 'Trois accords, et tout le camping chante.' });
    fxRise(L, guitare, 7.6, 7.0, 0.6, 4, ['#1f2937', '#7c3aed'], 0.8, { size: 0.05 });
    /* ---------- le canoë : un tour du lac ---------- */
    const QUAI = TOUR_LAC[0], vogue = () => (GAD.ride === canoe ? Math.min(1, Math.max(0, (canoe.t / canoe.ride.dur - 0.1) / 0.8)) : 0);
    L.box(QUAI[0] - 0.75, QUAI[1] - 0.55, 0.9, 0.5, 0.05, '#b08968', { top: '#9c7653', ang: 0.6, ghost: true });
    const canoe = L.gadget({ id: 'canoe', x: QUAI[0] - 1.25, y: QUAI[1] - 0.95, at: [QUAI[0], QUAI[1], 0.7], r: 0.55, name: 'Le canoë', verb: 'Embarquer dans', icon: '🛶', dur: 12,
      text: "Un canoë rouge amarré au petit ponton. Le tour du lac en canoë fait 150 m, et l'on pagaie à 50 mètres par minute.",
      ask: { q: 'Combien de minutes dure le tour du lac ?', answer: 3, hint: 'Combien de fois 50 m dans 150 m ?' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), q = polyAt(TOUR_LAC, vogue()); return [X(q[0] - 1.25 * (1 - on)), Y(q[1] - 0.95 * (1 - on)), 0.05 * on, u < 0.1 ? 0.65 : u > 0.9 ? -2.5 : q[2]]; } },
      landed: 'Un tour de lac : 150 m en 3 minutes. Les truites n\'ont même pas eu peur.' });
    L.anim([makeBoxPart(-0.4, -0.12, 0, 0.8, 0.24, 0.08, '#dc2626', '#f87171', { includeBottom: true }), makeBoxPart(-0.48, -0.07, 0.02, 0.1, 0.14, 0.07, '#dc2626', '#dc2626', { includeBottom: true }), makeBoxPart(0.38, -0.07, 0.02, 0.1, 0.14, 0.07, '#dc2626', '#dc2626', { includeBottom: true })],
      t => { const q = polyAt(TOUR_LAC, vogue()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0.012 + 0.008 * Math.sin(t * 2)), M4.RZ(q[2])); });
    /* ---------- le parcours dans les arbres : on grimpe, on traverse le pont de singe, on redescend en tyrolienne ---------- */
    for (const [x, y] of ARBRES) { L.cyl(x, y, 0.16, 2.2, '#78350f'); L.cone(x, y, 0.8, 1.3, '#15803d', { z: 1.7, ghost: true }); L.box(x, y, 0.7, 0.7, 0.06, '#b08968', { z: PERCHE - 0.06, top: '#9c7653', ghost: true }); }
    for (const d of [-0.1, 0.1]) L.rod([ARBRES[0][0], ARBRES[0][1] + d, PERCHE], [ARBRES[1][0], ARBRES[1][1] + d, PERCHE], 0.012, '#a16207');
    const FIN = [6.0, 8.6]; L.rod([ARBRES[1][0], ARBRES[1][1], PERCHE + 0.55], [FIN[0], FIN[1], 0.5], 0.01, '#1f2937'); L.cyl(FIN[0], FIN[1], 0.035, 0.5, '#475569', { ghost: true });
    const parcoursAt = u => {
      const [a, b] = ARBRES;
      if (u < 0.2) return [a[0] + 0.3, a[1] - 0.45, PERCHE * u / 0.2, 1.57];
      if (u < 0.65) { const k = (u - 0.2) / 0.45; return [a[0] + 0.3 + (b[0] - 0.3 - a[0] - 0.3) * k, a[1] - 0.45 + (b[1] - a[1] + 0.45) * k, PERCHE - 0.06 * Math.sin(k * Math.PI), 0.38]; }
      const k = (u - 0.65) / 0.35; return [b[0] - 0.3 + (FIN[0] - b[0]) * k, b[1] + (FIN[1] - 0.3 - b[1]) * k, PERCHE * (1 - k) ** 1.3, 0.6];
    };
    L.gadget({ id: 'arbres', x: ARBRES[0][0] + 0.3, y: ARBRES[0][1] - 0.75, at: [ARBRES[0][0], ARBRES[0][1], 2.2], r: 0.5, name: 'Le parcours dans les arbres', verb: 'Grimper au', icon: '🌲', dur: 9,
      text: "Le parcours dans les arbres : une échelle, un pont de singe de 32 m entre deux plates-formes, puis une tyrolienne. Sur le pont, on avance de 40 cm à chaque pas.",
      ask: { q: 'Combien de pas faut-il pour traverser le pont de singe ?', answer: 80, hint: '32 m = 3 200 cm. Combien de fois 40 cm ?' },
      ride: { dur: 9, ease: false, at: u => { const q = parcoursAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u > 0.2 && u < 0.65 ? 0.5 : 0) }, landed: 'Quatre-vingts petits pas sur le pont de singe, et une tyrolienne pour finir !' });
    /* ---------- le hamac ---------- */
    for (const x of [10.6, 12.6]) { L.cyl(x, 6.2, 0.1, 1.4, '#78350f'); L.cone(x, 6.2, 0.6, 1.0, '#16a34a', { z: 1.1, ghost: true }); }
    const hamac = L.gadget({ id: 'hamac', x: 11.6, y: 5.5, at: [11.6, 6.2, 1.0], r: 0.5, name: 'Le hamac', verb: 'S\'allonger dans', icon: '😴', dur: 6,
      text: "Un hamac tendu entre deux arbres. Il se balance : un aller-retour toutes les 3 secondes.",
      ask: { q: 'Combien d\'allers-retours fait-il en une minute ?', answer: 20, hint: 'Une minute, c\'est 60 secondes : combien de fois 3 secondes ?' },
      ride: { dur: 6, ease: false, at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12); return [X(11.6), Y(5.5 + 0.7 * on + 0.16 * Math.sin(u * 12.566) * on), 0.3 * on, 0]; } }, landed: 'Deux petites minutes de sieste… Bon, au travail !' });
    L.anim([makeBoxPart(-0.9, -0.2, 0, 1.8, 0.4, 0.03, '#f59e0b', '#fde68a', { includeBottom: true }), makeRodPart([-1.0, 0, 0.3], [-0.9, 0, 0.02], 0.008, '#78350f'), makeRodPart([1.0, 0, 0.3], [0.9, 0, 0.02], 0.008, '#78350f')],
      () => M4.T(X(11.6), Y(6.2 + (GAD.ride === hamac ? 0.16 * Math.sin(hamac.t / 6 * 12.566) : 0)), 0.34));
    /* ---------- le point d'eau (transvasement), le barbecue ---------- */
    L.cyl(12.4, 2.4, 0.04, 0.6, '#475569', { ghost: true });
    L.gadget({ id: 'bidons', x: 12.4, y: 3.15, at: [12.4, 2.4, 1.0], r: 0.5, name: 'Les bidons du point d\'eau', verb: 'Remplir', icon: '🚰', dur: 2,
      text: "Pour la soupe de ce soir, il faut exactement 6 litres d'eau. Au point d'eau, il n'y a que deux bidons sans graduation : un de 9 litres et un de 4 litres.",
      prop() { L.cyl(12.0, 2.5, 0.14, 0.26, '#2563eb', { top: '#1d4ed8' }); L.cyl(12.75, 2.55, 0.1, 0.18, '#16a34a', { top: '#15803d' }); },
      game: { kind: 'jugs', a: 9, b: 4, goal: 6, names: ['le bidon de 9 L', 'le bidon de 4 L'], rule: 'Obtiens exactement 6 litres dans un des deux bidons. Tu peux remplir un bidon au robinet, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Six litres pour la soupe : par exemple, deux bidons de 9 L moins trois bidons de 4 L.' });
    L.box(9.6, 4.6, 0.6, 0.4, 0.4, '#44403c', { top: '#1c1917' });
    const barbecue = L.gadget({ id: 'barbecue', x: 9.6, y: 5.25, at: [9.6, 4.6, 0.9], r: 0.5, name: 'Le barbecue', verb: 'Retourner les brochettes sur', icon: '🍢', dur: 2.2,
      text: "Le barbecue commun. Pour 4 personnes, il faut 600 g de viande. Ce soir, vous êtes 10 autour du feu.",
      ask: { q: 'Combien de grammes de viande faut-il pour 10 personnes ?', answer: 1500, hint: '600 g pour 4 personnes : 150 g par personne. Multiplie par 10.' }, again: 'Ça grésille : encore deux minutes de chaque côté.' });
    fxRise(L, barbecue, 9.6, 4.6, 0.45, 5, ['#d6d3d1', '#a8a29e'], 0.7, { size: 0.06 });
    /* ---------- cinq sardines de tente égarées ---------- */
    [[2.4, 8.6], [6.0, 10.0], [12.6, 13.2], [13.2, 8.2], [10.6, 1.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'sardine' + i, group: 'sardines', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les sardines égarées' : 'Une sardine égarée', verb: 'Ramasser', icon: '📍',
        done: 'Cinq sardines ! Il en fallait douze pour la tente : il en manquait donc bien cinq douzièmes.' });
      fxItem(L, q, [makeRodPart([0, 0, 0], [0, 0, 0.16], 0.012, '#94a3b8'), makeRodPart([0, 0, 0.16], [0.05, 0, 0.14], 0.012, '#94a3b8')]);
    });
    /* ---------- les arbres, les gens du camping ---------- */
    L.scatter(1.35, (x, y) => (x < 0.9 || x > 13.1 || y > 13.1 || (y < 1.2 && Math.abs(x - 7) > 3)) && Math.hypot((x - LAC.x) / (LAC.rx + 0.5), (y - LAC.y) / (LAC.ry + 0.5)) > 1, (x, y, i) => L.prop('tree', x, y, i % 3 ? 'pine' : 'round'));
    L.cast(4.3, 0.9, 'La gérante', 'guichetiere', "« Un emplacement coûte 15 € la nuit. La semaine de 7 nuits est à 90 € : 15 € de moins que 7 × 15 €. »");
    L.cast(8.8, 8.0, 'Un pagayeur', 'sportif', "« À 50 mètres par minute, je fais le tour du lac en 3 minutes. Dix tours avant le petit-déjeuner : une demi-heure ! »");
    L.cast(5.6, 7.2, 'Une campeuse', 'vacancier', "« La veillée commence à 20 h 45 et finit à 22 h 15 : une heure et demie de chansons. Tu viens ? »");
    L.cast(2.6, 5.9, 'Un moniteur', 'guide', "« Le pont de singe mesure 32 m. Les trois quarts sont déjà derrière toi quand tu passes au-dessus du gros rocher : 24 m ! »");
    L.spot(LAC.x - 2.2, LAC.y - 2.0, 0.6, '🌅', 'Le bord du lac', 'Le lac est presque une ellipse : 52 m dans sa longueur, 40 m dans sa largeur.');
    L.course(8.4, 1.6, 'L\'animateur du camping', 'sportif');
    L.chase(9, 3, 'Chamallow le chapardeur', { col: '#fbcfe8', col2: '#9d174d', boast: 'J\'ai mangé tous les chamallows de la veillée.' });
    L.spawn(7, 0.9);
    L.dress({ mix: [['buisson', 2, '#4f9a4a'], ['souche', 2], ['tronc', 2], ['rocher', 2], ['fougere', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 2, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['champignon', 1, ['#dc2626', '#b45309']], ['brindille', 1, ['#7c5a3a']], ['caillou', 1, ['#a8a29e']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Nuit agitée au camping', piece: 'la bague de serrage',
    intro: "Bienvenue au camping des Trois-Sapins ! Pas de rues : des allées de terre, des tentes, un lac, un parcours dans les arbres. L'origine du repère est dans le coin du camping, et 1 carreau = 10 m. Cette nuit, quelqu'un a fouillé les tentes… et la bague de serrage du Compas d'Or a disparu. Interroge les campeurs, et essaie tout : canoë, hamac, feu de camp !",
    steps: [
      { lvl: '6e', title: 'Le gérant', at: [7, 2], who: { id: 'gerant', name: 'Le gérant du camping', look: 'gardien', off: [0.55, 0.25] },
        clue: "Le gérant du camping t'attend dans l'allée d'entrée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.",
        found: "« Cette nuit, on a ouvert toutes les glacières ! Et la bague dorée du compas de l'accueil a disparu. La monitrice du parcours dans les arbres a vu une ombre. Son abscisse : le quart de 12. Son ordonnée : la moitié de 14. »" },
      { lvl: '6e', title: 'La monitrice des arbres', at: [3, 7], who: { id: 'monitricearbres', name: 'La monitrice du parcours', look: 'exploratrice', off: [0.3, -0.55] },
        clue: "La monitrice du parcours dans les arbres. Son abscisse : le quart de 12. Son ordonnée : la moitié de 14.",
        hint: "Le quart de 12 : 12 ÷ 4 = 3. La moitié de 14 : 7. Le point (3 ; 7), entre les deux grands arbres.",
        found: "« Du haut de ma plate-forme, j'ai vu quelqu'un filer vers le lac avec un sac de chamallows. Le pêcheur y était. Son abscisse : les deux tiers de 12. Son ordonnée : les trois quarts de 12. »",
        quiz: { q: 'Combien valent les trois cinquièmes de 20 ?', opts: ['12', '15', '4', '60'], ok: 0, why: 'Un cinquième de 20, c\'est 4. Trois cinquièmes : 3 × 4 = 12.' },
        proof: [['pt', [3, 7], '(3 ; 7)']] },
      { lvl: '6e', title: 'Le pêcheur du lac', at: [8, 9], who: { id: 'pecheurlac', name: 'Le pêcheur', look: 'pecheur', off: [-0.5, 0.35] },
        clue: "Le pêcheur du lac. Son abscisse : les deux tiers de 12. Son ordonnée : les trois quarts de 12.",
        hint: "Un tiers de 12, c'est 4 : deux tiers font 8. Un quart de 12, c'est 3 : trois quarts font 9.",
        found: "« Deux tiers de 12, trois quarts de 12 : (8 ; 9). Bien vu ! Il a fait peur à mes truites, puis il a traversé le pré. Une campeuse cherche son chien depuis : elle est au point (11 ; 4). »",
        proof: [['pt', [8, 9], '(8 ; 9)']] },
      { lvl: '6e', title: 'Le chien de la campeuse', at: [11, 4], who: { id: 'livr', name: 'La campeuse', look: 'vacancier', off: [0.5, 0.4] },
        deliver: { item: { name: 'le chien de la campeuse', kind: 'dog', col: '#d6a77a', col2: '#8b5e34' }, spots: [[5, 4], [3, 4], [4, 5]],
          wrong: p => `« Ce n'est pas Guimauve ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 4, et son abscisse est le tiers de 15. »` },
        clue: "La campeuse est au point (11 ; 4). Son chien a la même ordonnée qu'elle, et son abscisse est le tiers de 15. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le tiers de 15 : 15 ÷ 3 = 5. Même ordonnée : 4. Le point (5 ; 4).",
        found: "« Guimauve ! » Il était en (5 ; 4). « Il a du sucre plein les moustaches… Le voleur est passé par ici ! Son abscisse : le nombre de minutes dans un cinquième d'heure. Son ordonnée : le nombre d'heures entre 21 h et 10 h le lendemain matin. »",
        proof: [['seg', [11, 4], [5, 4], 1], ['pt', [11, 4], ''], ['pt', [5, 4], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [12, 13], who: { id: 'ratonpi', ...THIEF('Le Raton Pi', '#6b7280', '#1f2937'), off: [0.45, 0.3] },
        clue: "Le voleur. Son abscisse : le nombre de minutes dans un cinquième d'heure. Son ordonnée : le nombre d'heures entre 21 h et 10 h le lendemain matin.",
        hint: "Une heure, c'est 60 minutes : un cinquième fait 12 minutes. De 21 h à minuit : 3 heures, puis 10 heures jusqu'à 10 h : 13 heures.",
        found: "Le Raton Pi, caché derrière le lac, la tête dans un sac de chamallows ! « Mmmf… 12 et 13, tu m'as eu. Tiens, ta bague : elle ne se mange même pas. »",
        proof: [['pt', [12, 13], '(12 ; 13)']] }
    ]
  }
};
