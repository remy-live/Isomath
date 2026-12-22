/* Le vignoble — un domaine sans rues, au temps des vendanges : deux parcelles de vigne en rangs, le mas, le chai et ses cuves, le pressoir, le pigeonnier.
   Repère : origine dans le coin du domaine, 1 carreau = 10 m, coordonnées de 0 à 14 (6e : fractions d'une quantité, contenances, proportionnalité simple).
   Huit manipulations : le tracteur (le tour de la parcelle), le fouloir, l'échelle du pigeonnier (trois où l'on est emmené), le pressoir, le robinet de la cuve,
   la mise en bouteilles, l'épouvantail, les bonbonnes à transvaser ; et les grappes à cueillir. Et aussi : la course d'orientation, la poursuite de Pépin le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const HERBE = '#b9d48a', TERRE = '#c9ab7c', CHEMIN = '#e0cfa6', VIGNE = '#3f8a3f', VIGNE2 = '#56a34f', RAISIN = '#6d28d9', BOIS = '#92400e';
const RANGS = [8.5, 9.5, 10.5, 11.5, 12.5];
const TOUR = [[7.4, 7.5], [13.6, 7.5], [13.6, 13.5], [7.4, 13.5], [7.4, 7.5]];   /* le tour de la parcelle de droite, en tracteur */
const PRESSOIR = [6.6, 4.4], FOULOIR = [8.6, 2.3], PIGEONNIER = [1.6, 2.2];

export default {
  id: 'vignoble',
  label: 'Le vignoble', icon: '🍇', meta: '1 carreau = 10 m • origine dans le coin du domaine', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('vignoble', { half: 7, origin: 'coin', ground: HERBE, seed: 571, leaves: true, walkers: 8, crowd: ['jardiniere', 'fermiere', 'kid', 'jardiniere', 'elder', 'tourist', 'fermiere', 'plain'] });
    const X = L.X, Y = L.Y;
    /* ---------- les deux parcelles : cinq rangs chacune, coupés au milieu par un passage ---------- */
    L.rect(1.0, 8.1, 6.4, 12.9, TERRE); L.rect(8.1, 8.1, 13.1, 12.9, TERRE);
    const rang = (x0, x1, y, k) => { L.box((x0 + x1) / 2, y, x1 - x0, 0.2, 0.3, k % 2 ? VIGNE : VIGNE2, { top: k % 2 ? VIGNE2 : VIGNE }); for (let x = x0 + 0.25; x < x1; x += 0.5) L.box(x, y - 0.11, 0.09, 0.03, 0.09, RAISIN, { z: 0.1, ghost: true }); for (const x of [x0, x1]) L.cyl(x, y, 0.03, 0.42, BOIS, { ghost: true }); };
    RANGS.forEach((y, k) => { rang(1.3, 3.5, y, k); rang(3.9, 6.1, y, k + 1); rang(8.4, 10.4, y, k + 1); rang(10.8, 12.8, y, k); });
    L.poi('La parcelle des Coteaux', 3.7, 10.5, 0.7, 'La parcelle des Coteaux : cinq rangs de vigne de 44 m, un passage au milieu.');
    L.poi('La parcelle du Clos', 10.6, 10.5, 0.7, 'La parcelle du Clos : cinq rangs de vigne de 40 m.');
    L.path([[0.6, 7.2], [13.4, 7.2]], 0.7, CHEMIN); L.path([[7.2, 0.4], [7.2, 13.6]], 0.7, CHEMIN);
    /* ---------- le mas, le chai et ses cuves ---------- */
    L.lm('chaumiere', 3.0, 4.6, 0, 'Le mas', { s: 1.3, at: [3, 5], text: 'Le mas : la maison du domaine, où l\'on déjeune tous ensemble pendant les vendanges.' });
    L.lm('ecurie', 10.2, 4.6, 0, 'Le chai', { s: 1.4, at: [10, 5], text: 'Le chai : au frais, le jus de raisin repose dans les tonneaux.' });
    L.lm('cuve', 12.6, 5.4, 0, 'Les cuves', { at: [13, 5], text: 'Les cuves : 12 hectolitres chacune.' }); L.lm('cuve', 12.6, 4.0, 0);
    const robinet = L.gadget({ id: 'cuve', x: 11.92, y: 4.7, at: [12.6, 5.4, 1.5], r: 0.5, name: 'Le robinet de la cuve', verb: 'Ouvrir', icon: '🚰', toggle: true, dur: 1,
      text: "Le robinet de la grande cuve. Elle contient 12 hectolitres de jus de raisin. Un hectolitre, c'est 100 litres.",
      ask: { q: 'Combien de litres la cuve contient-elle ?', answer: 1200, hint: '12 × 100.' }, again: 'Le jus coule ou s\'arrête : pas une goutte perdue.' });
    fxSpray(L, robinet, 12.26, 5.2, 0.3, 5, ['#7c3aed', '#a78bfa'], 0.22, 0.05, { dir: Math.PI, fan: 0.3, rate: 1.8 });
    L.prop('barrels', 9.0, 3.6); L.prop('barrels', 11.7, 3.4, 1.57); L.prop('well', 5.0, 2.4);
    /* ---------- le pressoir ---------- */
    const [px, py] = PRESSOIR;
    L.cyl(px, py, 0.5, 0.12, '#78350f', { top: BOIS, n: 16 }); L.cyl(px, py, 0.42, 0.5, '#b45309', { z: 0.12, top: RAISIN, n: 14, ghost: true }); L.cyl(px, py, 0.035, 1.3, '#44403c', { z: 0.12, ghost: true });
    const pressoir = L.gadget({ id: 'pressoir', x: px, y: py - 0.95, at: [px, py, 1.5], r: 0.5, name: 'Le pressoir', verb: 'Tourner la vis du', icon: '🍇', dur: 4,
      text: "Le vieux pressoir à vis : on tourne la barre, le plateau descend et le jus coule. Avec 100 kg de raisin, on obtient 70 litres de jus.",
      ask: { q: 'Combien de litres de jus obtient-on avec 250 kg de raisin ?', answer: 175, hint: '200 kg donnent 140 L, et 50 kg donnent 35 L.' }, sfx: [[90, 0.3, 'sawtooth', 0.04, 0.4], [90, 0.3, 'sawtooth', 0.04, 1.4], [90, 0.3, 'sawtooth', 0.04, 2.4]], again: 'Crac, crac… Le jus coule dans le baquet.' });
    fxMove(L, pressoir, [makeCylPart(0, 0, 0, 0.4, 0.06, 14, '#92400e', '#b45309', { closeBottom: true })], px, py, 0, u => M4.T(0, 0, 0.95 - 0.34 * Math.sin(Math.min(1, u) * Math.PI)));
    fxMove(L, pressoir, [makeRodPart([-0.6, 0, 0], [0.6, 0, 0], 0.025, '#78350f')], px, py, 1.3, u => M4.RZ(u * TAU * 2));
    fxSpray(L, pressoir, px + 0.5, py, 0.14, 5, ['#7c3aed', '#a78bfa'], 0.2, 0.05, { dir: 0, fan: 0.3, rate: 1.8 });
    /* ---------- le fouloir : on y saute à pieds joints ---------- */
    const [fx, fy] = FOULOIR;
    L.cyl(fx, fy, 0.6, 0.3, '#b45309', { top: RAISIN, n: 18 }); L.poi('Le fouloir', fx, fy, 0.7, 'Le fouloir : autrefois, on écrasait le raisin en dansant dessus.');
    const fouloir = L.gadget({ id: 'fouloir', x: fx, y: fy - 1.0, at: [fx, fy, 0.9], r: 0.5, name: 'Le fouloir', verb: 'Sauter dans', icon: '🦶', dur: 6,
      text: "Le grand baquet où l'on foule le raisin aux pieds. Plein, il contient 200 kg de raisin. Aujourd'hui, il est rempli aux trois quarts.",
      ask: { q: 'Combien de kilogrammes de raisin contient-il ?', answer: 150, hint: 'Un quart de 200 kg, c\'est 50 kg. Trois quarts : 3 × 50.' },
      ride: { dur: 6, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12); return [X(fx), Y(fy - 1.0 * (1 - on)), 0.26 * on + 0.16 * Math.abs(Math.sin(u * 26)) * on, u * TAU * 2]; } }, landed: 'Splitch, splatch ! Tes chaussures sont violettes pour un mois.' });
    fxSpray(L, fouloir, fx, fy, 0.3, 12, ['#7c3aed', '#a78bfa', '#5b21b6'], 0.6, 0.4, { rate: 1.6 });
    /* ---------- la mise en bouteilles ---------- */
    L.box(10.6, 2.6, 1.5, 0.34, 0.4, '#94a3b8', { top: '#cbd5e1' }); L.box(10.6, 2.6, 0.3, 0.3, 0.5, '#475569', { z: 0.6, ghost: true }); for (const d of [-0.13, 0.13]) L.cyl(10.6 + d, 2.6, 0.02, 0.2, '#475569', { z: 0.4, ghost: true });
    const bouteilles = L.gadget({ id: 'bouteilles', x: 10.6, y: 1.85, at: [10.6, 2.6, 1.3], r: 0.5, name: 'La mise en bouteilles', verb: 'Lancer', icon: '🍾', dur: 4,
      text: "La machine qui remplit les bouteilles de jus de raisin. Un tonneau contient 225 litres ; chaque bouteille, 75 centilitres, soit les trois quarts d'un litre.",
      ask: { q: 'Combien de bouteilles remplit-on avec un tonneau ?', answer: 300, hint: 'Avec 3 litres, on remplit 4 bouteilles. Et 225 litres, c\'est 75 fois 3 litres.' }, sfx: [[1200, 0.05, 'sine', 0.05, 0.5], [1200, 0.05, 'sine', 0.05, 1.5], [1200, 0.05, 'sine', 0.05, 2.5]], again: 'Cling, cling : trois cents bouteilles par tonneau.' });
    for (let i = 0; i < 5; i++) L.anim([makeCylPart(0, 0, 0, 0.045, 0.14, 8, '#166534', '#166534'), makeCylPart(0, 0, 0.14, 0.02, 0.08, 6, '#166534', '#fde68a')], () => M4.T(X(9.95 + ((i / 5 + gadgetU(bouteilles) * 1.2) % 1) * 1.3), Y(2.6), 0.4));
    /* ---------- l'épouvantail ---------- */
    L.cyl(6.7, 10.5, 0.03, 0.95, BOIS);
    const epouvantail = L.gadget({ id: 'epouvantail', x: 7.3, y: 10.5, at: [6.7, 10.5, 1.3], r: 0.5, name: "L'épouvantail", verb: 'Agiter', icon: '🎃', dur: 3,
      text: "L'épouvantail du domaine : il protège le raisin des étourneaux. Soixante étourneaux picorent dans les rangs. Tu l'agites : les deux tiers s'envolent.",
      ask: { q: 'Combien d\'étourneaux restent dans la vigne ?', answer: 20, hint: 'Un tiers de 60, c\'est 20. Deux tiers s\'envolent : il reste un tiers.' }, again: 'Frrrt ! Quarante étourneaux s\'envolent d\'un coup.' });
    fxMove(L, epouvantail, [makeRodPart([-0.34, 0, 0.7], [0.34, 0, 0.7], 0.03, '#b45309'), makeBoxPart(-0.14, -0.06, 0.42, 0.28, 0.12, 0.36, '#dc2626', '#b91c1c', { includeBottom: true }), makeBallPart(0, 0, 0.95, 0.11, 8, 5, '#fde68a'), makeCylPart(0, 0, 1.03, 0.15, 0.03, 10, '#a16207', '#ca8a04'), makeCylPart(0, 0, 1.05, 0.08, 0.1, 8, '#a16207', '#ca8a04')],
      6.7, 10.5, 0, u => M4.RZ(u > 0 && u < 1 ? Math.sin(u * 40) * 0.5 : 0));
    fxSpray(L, epouvantail, 5.0, 10.5, 0.4, 10, ['#1f2937', '#374151'], 1.6, 1.6, { rate: 0.5, size: 0.05 });
    /* ---------- le pigeonnier et son échelle ---------- */
    const [gx, gy] = PIGEONNIER;
    L.lm('tourronde', gx, gy, 0, 'Le pigeonnier', { at: [2, 2], text: 'Le pigeonnier : une tour ronde, et une échelle pour monter voir tout le domaine.' });
    for (const d of [-0.1, 0.1]) L.rod([gx + 0.5, gy + d, 0], [gx + 0.46, gy + d, 1.6], 0.014, BOIS); for (let k = 1; k < 8; k++) L.rod([gx + 0.5, gy - 0.1, k * 0.2], [gx + 0.5, gy + 0.1, k * 0.2], 0.01, BOIS);
    L.gadget({ id: 'echelle', x: gx + 0.95, y: gy, at: [gx + 0.5, gy, 1.2], r: 0.5, name: "L'échelle du pigeonnier", verb: 'Grimper à', icon: '🪜', dur: 7,
      text: "L'échelle du pigeonnier a 24 barreaux, espacés de 25 cm.",
      ask: { q: 'À quelle hauteur est le dernier barreau, en mètres ? (Le premier est à 25 cm du sol.)', answer: 6, hint: '24 × 25 cm = 600 cm.' },
      ride: { dur: 7, pose: 'hang', at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), k = Math.sin(Math.min(1, Math.max(0, (u - 0.1) / 0.8)) * Math.PI); return [X(gx + 0.62 + 0.33 * (1 - on)), Y(gy), 1.35 * k, Math.PI]; } }, landed: 'De là-haut, on voit les dix rangs de vigne, bien parallèles.' });
    /* ---------- les bonbonnes à transvaser ---------- */
    L.cyl(5.75, 2.2, 0.13, 0.26, '#86efac', { top: '#4ade80' }); L.cyl(5.95, 2.55, 0.1, 0.2, '#93c5fd', { top: '#60a5fa' });
    L.gadget({ id: 'bonbonnes', x: 5.8, y: 1.5, at: [5.85, 2.35, 0.8], r: 0.45, name: 'Les bonbonnes', verb: 'Transvaser', icon: '🫙', dur: 2,
      text: "La cuisinière du mas a besoin d'exactement 6 litres de jus de raisin pour sa gelée. Près du puits, deux récipients sans graduation : une bonbonne de 8 litres et un broc de 5 litres.",
      game: { kind: 'jugs', a: 8, b: 5, goal: 6, names: ['la bonbonne de 8 L', 'le broc de 5 L'], rule: 'Obtiens exactement 6 litres dans la bonbonne. Tu peux remplir un récipient, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Six litres : 8 − 5 = 3, puis 3 + 8 − 5 = 6.' });
    /* ---------- le tracteur : le tour de la parcelle du Clos ---------- */
    const roule = () => (GAD.ride === tracteur ? Math.min(1, Math.max(0, (tracteur.t / tracteur.ride.dur - 0.08) / 0.84)) : 0);
    const tracteur = L.gadget({ id: 'tracteur', x: 6.6, y: 6.6, at: [TOUR[0][0], TOUR[0][1], 1.0], r: 0.55, name: 'Le tracteur', verb: 'Conduire', icon: '🚜', dur: 13,
      text: "Le tracteur des vendanges et sa remorque. Elle porte 12 caisses de 15 kg de raisin.",
      ask: { q: 'Quelle masse de raisin transporte-t-elle, en kilogrammes ?', answer: 180, hint: '12 × 15 : 10 caisses pèsent 150 kg, 2 caisses 30 kg.' },
      ride: { dur: 13, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOUR, roule()); return [X(q[0] - 0.8 * (1 - on)), Y(q[1] - 0.9 * (1 - on)), 0.3 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[75, 11, 'sawtooth', 0.04, 1]], landed: 'Le tour de la parcelle : 244 m, sans écraser un seul pied de vigne.' });
    L.anim([makeBoxPart(-0.1, -0.16, 0.14, 0.44, 0.32, 0.2, '#16a34a', '#22c55e', { includeBottom: true }), makeBoxPart(-0.12, -0.14, 0.34, 0.2, 0.28, 0.22, '#1f2937', '#fde68a', { includeBottom: true }),
      ...[-0.2, 0.2].flatMap(y => [makeCylPart(-0.04, y, 0.0, 0.14, 0.04, 10, '#1f2937', '#facc15'), makeCylPart(0.28, y, 0.0, 0.09, 0.04, 8, '#1f2937', '#facc15')]),
      makeBoxPart(-0.72, -0.18, 0.12, 0.5, 0.36, 0.14, BOIS, RAISIN, { includeBottom: true }), makeRodPart([-0.22, 0, 0.16], [-0.1, 0, 0.16], 0.014, '#1f2937'), ...[-0.2, 0.2].map(y => makeCylPart(-0.5, y, 0.0, 0.08, 0.04, 8, '#1f2937', '#1f2937'))],
      () => { const q = polyAt(TOUR, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(TOUR[0][0], TOUR[0][1], 0.3); L.solidCirc(TOUR[0][0] - 0.5, TOUR[0][1], 0.24);
    /* ---------- cinq grappes à cueillir dans les rangs ---------- */
    [[2.2, 9.0], [5.2, 11.0], [9.4, 12.0], [12.2, 10.0], [3.7, 12.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'grappe' + i, group: 'grappes', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les grappes oubliées' : 'Une grappe oubliée', verb: 'Cueillir', icon: '🍇',
        done: 'Cinq grappes de 300 g : un kilo et demi de raisin. De quoi faire un litre de jus, à peu près.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.1, 0.045, 6, 4, RAISIN), makeBallPart(0.04, 0, 0.06, 0.04, 6, 4, '#7c3aed'), makeBallPart(-0.03, 0.02, 0.05, 0.04, 6, 4, RAISIN)]);
    });
    /* ---------- les arbres, les gens du domaine ---------- */
    for (const [x, y] of [[0.6, 0.7], [13.4, 0.7], [0.6, 6.2], [13.5, 6.5], [0.5, 13.5], [4.6, 0.7], [11.6, 0.6]]) L.prop('tree', x, y, 'round');
    L.cast(5.0, 9.0, 'Une vendangeuse', 'fermiere', "« J'ai rempli trois seaux et demi de 10 litres : cela fait 35 litres de raisin. »");
    L.cast(9.2, 5.9, 'Le maître de chai', 'cuisinier', "« Un tonneau de 225 litres rempli aux deux tiers contient 150 litres. »");
    L.cast(2.2, 6.4, 'Un petit gourmand', 'vacancier', "« La moitié d'un quart, c'est un huitième : j'ai mangé un huitième de la tarte aux raisins ! »");
    L.spot(7.2, 7.2, 0.9, '🍇', 'Le domaine', 'La parcelle des Coteaux : 5 rangs de 44 m, soit 220 m de vigne. La parcelle du Clos : 5 rangs de 40 m, soit 200 m.');
    L.course(9.4, 0.9, 'Le chef de culture', 'jardiniere');
    L.chase(1, 6, 'Pépin le chapardeur', { col: '#7c3aed', col2: '#bbf7d0', boast: 'J\'ai compté les grains d\'une grappe. Deux fois. Pas le même résultat.' });
    L.spawn(7.2, 0.8);
    return C;
  },
  quest: {
    title: 'Le mètre du vigneron', piece: 'le mètre pliant',
    intro: "Bienvenue au vignoble, en pleines vendanges ! Pas de rues : deux chemins de terre, des rangs de vigne, un mas, un chai. L'origine du repère est dans le coin du domaine, et 1 carreau = 10 m. Le mètre pliant du Compas d'Or, qui servait à espacer les pieds de vigne, a disparu. Interroge les vendangeurs, et essaie tout : tracteur, pressoir, fouloir !",
    steps: [
      { lvl: '6e', title: 'La vigneronne', at: [7, 2], who: { id: 'vigneronne', name: 'La vigneronne', look: 'fermiere', off: [-0.5, 0.3] },
        clue: "La vigneronne t'attend sur le chemin, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : sur le chemin qui monte vers les vignes.",
        found: "« Mon mètre pliant a disparu de l'atelier ! Le tractoriste a vu passer quelqu'un. Son abscisse est le quart de 16, son ordonnée est le tiers de 21. »" },
      { lvl: '6e', title: 'Le tractoriste', at: [4, 7], who: { id: 'tractoriste', name: 'Le tractoriste', look: 'mecano', off: [-0.3, -0.5] },
        clue: "Le tractoriste. Son abscisse : le quart de 16. Son ordonnée : le tiers de 21.",
        hint: "16 ÷ 4 = 4 et 21 ÷ 3 = 7. Le point (4 ; 7).",
        found: "« Une bête rousse, qui lorgnait les grappes trop hautes pour elle ! Elle est partie vers le chai. La caviste : son abscisse vaut les trois quarts de 16, son ordonnée les deux tiers de 9. »",
        proof: [['pt', [4, 7], '(4 ; 7)']] },
      { lvl: '6e', title: 'La caviste', at: [12, 6], who: { id: 'caviste', name: 'La caviste', look: 'taverniere', off: [0.5, 0.3] },
        clue: "La caviste. Son abscisse : les trois quarts de 16. Son ordonnée : les deux tiers de 9.",
        hint: "Un quart de 16, c'est 4 ; trois quarts : 12. Un tiers de 9, c'est 3 ; deux tiers : 6. Le point (12 ; 6).",
        found: "« Elle a renversé un seau, et le chien du vendangeur lui a couru après ! Le vendangeur est dans les Coteaux, au point (2 ; 10). »",
        quiz: { q: 'Un seau de 20 litres est rempli aux trois quarts. Combien de litres contient-il ?', opts: ['15 litres', '5 litres', '17 litres', '12 litres'], ok: 0, why: 'Un quart de 20 litres, c\'est 5 litres. Trois quarts : 3 × 5 = 15 litres.' },
        proof: [['pt', [12, 6], '(12 ; 6)']] },
      { lvl: '6e', title: 'Le chien du vendangeur', at: [2, 10], who: { id: 'livr', name: 'Le vendangeur', look: 'jardiniere', off: [-0.5, 0] },
        deliver: { item: { name: 'le chien du vendangeur', kind: 'dog', col: '#78350f', col2: '#fde68a' }, spots: [[10, 12], [10, 8], [5, 12]],
          wrong: p => `« Ce n'est pas Chasselas ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 5 fois la mienne, 2, et son ordonnée les six cinquièmes de la mienne, 10. »` },
        clue: "Le vendangeur est au point (2 ; 10). L'abscisse de son chien vaut 5 fois celle du vendangeur ; l'ordonnée de son chien vaut les six cinquièmes de celle du vendangeur. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "5 × 2 = 10. Un cinquième de 10, c'est 2 ; six cinquièmes : 12. Le point (10 ; 12), dans la parcelle du Clos.",
        found: "« Chasselas ! » Il était en (10 ; 12). « Il renifle vers la mise en bouteilles… Le voleur : abscisse, 26 demis ; ordonnée, 10 cinquièmes. »",
        proof: [['pt', [2, 10], ''], ['pt', [10, 12], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [13, 2], who: { id: 'renardgrappillon', ...THIEF('Le Renard Grappillon', '#ea580c', '#f8fafc'), off: [0.4, 0.4] },
        clue: "Le voleur. Son abscisse : 26 demis. Son ordonnée : 10 cinquièmes.",
        hint: "26 demis : 26 ÷ 2 = 13. 10 cinquièmes : 10 ÷ 5 = 2. Le point (13 ; 2).",
        found: "Le Renard Grappillon, le museau violet ! « Ces raisins étaient trop verts, de toute façon… Je voulais mesurer la hauteur des grappes. Trop hautes d'un demi-mètre. Tiens, ton mètre. »",
        proof: [['pt', [13, 2], '(13 ; 2)']] }
    ]
  }
};
