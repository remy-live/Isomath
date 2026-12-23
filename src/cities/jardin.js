/* Le jardin à la française — sans rues : des allées de gravier, un bassin rond et son jet d'eau, un grand canal, des parterres, un labyrinthe de buis,
   l'orangerie, le kiosque. Tout y est symétrique par rapport à la grande allée. Repère : l'origine O est le centre du bassin ; 1 carreau = 10 m ;
   coordonnées de −8 à 8 (5e : symétrie axiale et centrale, nombres relatifs, angles, aires et périmètres).
   Huit manipulations : la barque du grand canal, la tondeuse (deux où l'on est emmené), le jet d'eau, l'arrosage, l'horloge florale, la statue et son double,
   le kiosque à musique, les roses à ramasser (dans le labyrinthe). Et aussi : la course d'orientation, la poursuite de Buis le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeConePart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const GAZON = '#a8d58a', GRAVIER = '#ece3cc', BUIS = { h: 0.34, t: 0.16, col: '#2f6b2f', top: '#3f8a3f' };
const CANAL = [[0, 3.0], [0, 7.2]], TONTE = [[3.0, -5.6], [6.4, -5.6], [6.4, -5.0], [3.0, -5.0], [3.0, -4.4], [6.4, -4.4], [6.4, -3.8], [3.0, -3.8], [3.0, -5.6]];   /* les allers et retours de la tondeuse */
/* le labyrinthe de buis : des haies [x0, y0, x1, y1], dans le carré de −7 à −3 (abscisses) et de 2,6 à 6,6 (ordonnées) ; entrée en bas */
const LABY = [[-7, 2.6, -5.4, 2.6], [-4.6, 2.6, -3, 2.6], [-7, 6.6, -3, 6.6], [-7, 2.6, -7, 6.6], [-3, 2.6, -3, 6.6], [-6.2, 3.4, -3.8, 3.4], [-6.2, 3.4, -6.2, 5.8], [-6.2, 5.8, -4.6, 5.8], [-3.8, 3.4, -3.8, 5.0], [-5.4, 4.2, -5.4, 5.0], [-5.4, 5.0, -3.8, 5.0]];

export default {
  id: 'jardin',
  label: 'Le jardin à la française', icon: '🌷', meta: '1 carreau = 10 m • origine au centre du bassin', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('jardin', { half: 8, ground: GAZON, seed: 547, walkers: 8, crowd: ['jardiniere', 'elder', 'tourist', 'kid', 'peintre', 'plain', 'jardiniere', 'tourist'] });
    const X = L.X, Y = L.Y;
    /* ---------- les allées, le bassin, le grand canal ---------- */
    L.rect(-0.8, -8, 0.8, 2.6, GRAVIER); L.rect(-7.4, -0.7, 7.4, 0.7, GRAVIER); L.disc(0, 0, 2.1, GRAVIER); L.rect(-7.4, -7.2, 7.4, -6.2, GRAVIER); L.rect(-1.6, 2.0, 1.6, 2.7, GRAVIER);
    for (const s of [-1, 1]) L.rect(s * 1.2, 2.6, s * 1.9, 7.4, GRAVIER);
    L.pond(0, 0, 1.25, 1.25, '#6ec1ea'); L.ring(0, 0, 1.25, 1.42, '#d6d3d1'); L.poi('Le bassin', 0, 0, 0.5, "Le grand bassin rond : son centre est l'origine du repère.");
    L.river(CANAL, 1.5, '#6ec1ea'); L.poi('Le grand canal', 0, 5.2, 0.4, 'Le grand canal : 42 m de long, 15 m de large, dans l\'axe du jardin.');
    /* ---------- les parterres de fleurs, symétriques par rapport à la grande allée ---------- */
    for (const s of [-1, 1]) { L.rect(s * 2.4, -5.8, s * 7.0, -1.4, '#8cc671'); for (let k = 0; k < 4; k++) L.rect(s * (2.7 + k * 1.05), -3.2, s * (3.4 + k * 1.05), -1.7, ['#f472b6', '#facc15', '#a78bfa', '#fb7185'][k]); }
    for (const s of [-1, 1]) {   /* une bordure de buis taillé, en haut et sur le côté extérieur de chaque parterre, et une boule de buis à chaque coin */
      L.box(s * 4.7, -1.4, 4.6, 0.14, 0.16, BUIS.col, { top: BUIS.top }); L.box(s * 7.0, -3.6, 0.14, 4.4, 0.16, BUIS.col, { top: BUIS.top });
      for (const [x, y] of [[2.4, -1.4], [7.0, -1.4], [7.0, -5.8]]) L.dome(s * x, y, 0.18, 0.3, BUIS.top);
      for (const y of [-2.6, -4.4, -6.0]) { L.cyl(s * 1.05, y, 0.1, 0.18, '#d6d3d1', { top: '#e7e5e4' }); L.dome(s * 1.05, y, 0.11, 0.16, '#f472b6', { z: 0.18, ghost: true }); }   /* les vases de la grande allée */
      for (const y of [3.2, 4.5, 7.1]) L.prop('tree', s * 2.4, y, 'round');
    }
    L.prop('bench', -5.4, 0.95, 0); L.prop('bench', 5.6, -0.95, 3.14); L.prop('lamp', -6.6, 0.9); L.prop('lamp', 6.6, -0.9); L.prop('lamp', -0.95, -7.5); L.prop('lamp', 0.95, -7.5);
    L.lm('serres', 6.8, 2.0, 0, "L'orangerie", { at: [7, 2], text: "L'orangerie : l'hiver, on y rentre les orangers en caisse, à l'abri du gel." });
    L.poi('Les parterres', -4.6, -2.4, 0.4, 'Les parterres : quatre massifs de chaque côté, symétriques par rapport à la grande allée.');
    for (const s of [-1, 1]) for (const y of [-1.6, 1.6]) L.cone(s * 1.6, y, 0.3, 0.7, '#2f6b2f', { n: 8 });
    /* ---------- le jet d'eau, l'arrosage des parterres ---------- */
    const jet = L.gadget({ id: 'jet', x: 0, y: -1.8, at: [0, 0, 1.4], r: 0.5, name: "Le jet d'eau", verb: 'Ouvrir la vanne de', icon: '⛲', toggle: true, dur: 1,
      text: "La vanne du grand jet d'eau. Il monte à 12 m ; les quatre petits jets qui l'entourent montent chacun au tiers de cette hauteur.",
      ask: { q: 'À quelle hauteur montent les petits jets, en mètres ?', answer: 4, hint: 'Le tiers de 12 m : 12 ÷ 3.' }, again: 'Le jet d\'eau jaillit ou retombe.' });
    fxRise(L, jet, 0, 0, 0.1, 10, ['#e0f2fe', '#bae6fd', '#7dd3fc'], 1.6, { size: 0.07, spread: 0.2, rate: 0.9 });
    for (const [dx, dy] of [[0.7, 0], [-0.7, 0], [0, 0.7], [0, -0.7]]) fxRise(L, jet, dx, dy, 0.1, 4, ['#e0f2fe', '#bae6fd'], 0.55, { size: 0.05, spread: 0.1, rate: 0.9 });
    const arrosage = L.gadget({ id: 'arrosage', x: 1.6, y: -3.6, at: [2.4, -3.6, 0.8], r: 0.5, name: "L'arrosage des parterres", verb: 'Mettre en route', icon: '💦', toggle: true, dur: 1,
      text: "Le robinet de l'arrosage. Chaque parterre est un rectangle de 46 m sur 44 m, et l'arrosage verse 5 litres d'eau par mètre carré.",
      ask: { q: 'Quelle est l\'aire d\'un parterre, en mètres carrés ?', answer: 2024, hint: '46 × 44 : calcule 46 × 40 = 1 840, puis 46 × 4 = 184.' }, again: 'Les arroseurs tournent, des deux côtés à la fois : symétrie oblige.' });
    for (const s of [-1, 1]) for (const [x, y] of [[3.6, -4.6], [5.9, -4.6]]) fxSpray(L, arrosage, s * x, y, 0.1, 8, ['#bae6fd', '#e0f2fe'], 0.9, 0.5, { rate: 1.2, size: 0.04 });
    /* ---------- la tondeuse : quatre allers et retours sur la pelouse ---------- */
    const tond = () => (GAD.ride === tondeuse ? Math.min(1, Math.max(0, (tondeuse.t / tondeuse.ride.dur - 0.08) / 0.84)) : 0);
    const tondeuse = L.gadget({ id: 'tondeuse', x: TONTE[0][0] - 0.6, y: TONTE[0][1] + 0.3, at: [TONTE[0][0], TONTE[0][1], 0.8], r: 0.5, name: 'La tondeuse', verb: 'Conduire', icon: '🚜', dur: 12,
      text: "La tondeuse autoportée du jardinier. La pelouse à tondre est un rectangle de 34 m sur 18 m.",
      ask: { q: 'Quel est le périmètre de cette pelouse, en mètres ?', answer: 104, hint: '2 × (34 + 18).' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TONTE, tond()); return [X(q[0] - 0.6 * (1 - on)), Y(q[1] + 0.3 * (1 - on)), 0.16 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } },
      sfx: [[90, 9, 'sawtooth', 0.04, 1]], landed: 'Quatre bandes bien droites : la pelouse est rayée comme un terrain de sport.' });
    L.anim([makeBoxPart(-0.28, -0.2, 0.06, 0.56, 0.4, 0.14, '#dc2626', '#f87171', { includeBottom: true }), makeBoxPart(-0.2, -0.12, 0.2, 0.16, 0.24, 0.16, '#1f2937', '#374151'), ...[-0.2, 0.2].flatMap(x => [-0.2, 0.2].map(y => makeCylPart(x, y, 0.01, 0.08, 0.05, 8, '#1f2937', '#1f2937')))],
      () => { const q = polyAt(TONTE, tond()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(TONTE[0][0], TONTE[0][1], 0.3);
    /* ---------- la barque du grand canal ---------- */
    const rame = () => (GAD.ride === barque ? Math.sin(Math.min(1, Math.max(0, (barque.t / barque.ride.dur - 0.1) / 0.8)) * Math.PI) : 0);   /* aller, puis retour */
    const barque = L.gadget({ id: 'barque', x: 1.5, y: 3.3, at: [0, 3.5, 0.7], r: 0.5, name: 'La barque du grand canal', verb: 'Embarquer dans', icon: '🚣', dur: 12,
      text: "Une barque blanche amarrée au bord du grand canal. Le canal mesure 42 m de long ; à la rame, on avance de 0,7 mètre par seconde.",
      ask: { q: 'Combien de secondes faut-il pour le parcourir d\'un bout à l\'autre ?', answer: 60, hint: '42 ÷ 0,7 : c\'est 420 ÷ 7.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(1.5 * (1 - on)), Y(3.5 + 3.2 * rame()), 0.06 * on, 1.57]; } }, landed: 'Un aller et un retour : deux minutes de rame sur le grand canal.' });
    [0, 1].forEach(i => L.anim([makeBoxPart(-0.07, -0.1, 0, 0.14, 0.2, 0.08, '#f8fafc', '#ffffff', { includeBottom: true }), makeRodPart([0, 0.08, 0.06], [0, 0.12, 0.2], 0.018, '#f8fafc'), makeBoxPart(-0.02, 0.1, 0.19, 0.04, 0.08, 0.03, '#f97316', '#f97316', { includeBottom: true })],
      t => { const k = Math.sin(t * 0.12 + i * 2.4); return M4.mul(M4.T(X(i ? 0.45 : -0.45), Y(5.3 + 1.6 * k), 0.012), M4.RZ(Math.cos(t * 0.12 + i * 2.4) > 0 ? 0 : Math.PI)); }));   /* deux cygnes sur le grand canal */
    L.anim([makeBoxPart(-0.2, -0.45, 0, 0.4, 0.9, 0.1, '#f8fafc', '#e2e8f0', { includeBottom: true }), makeRodPart([-0.45, 0, 0.1], [0.45, 0, 0.1], 0.012, '#78350f')], t => M4.T(X(0), Y(3.5 + 3.2 * rame()), 0.012 + 0.006 * Math.sin(t * 2)));
    /* ---------- l'horloge florale ---------- */
    const HX = 4.6, HY = 3.2;
    L.disc(HX, HY, 0.95, '#84cc16', 28); L.ring(HX, HY, 0.8, 0.93, '#f472b6', 28); for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; L.line(HX + Math.cos(a) * 0.62, HY + Math.sin(a) * 0.62, HX + Math.cos(a) * 0.78, HY + Math.sin(a) * 0.78, '#fef3c7', 0.05); }
    const horloge = L.gadget({ id: 'horloge', x: HX, y: HY - 1.25, at: [HX, HY, 0.8], r: 0.5, name: "L'horloge florale", verb: 'Remonter', icon: '🕰️', dur: 4,
      text: "Une horloge de fleurs, avec de vraies aiguilles. La grande aiguille fait un tour complet (360°) en 60 minutes.",
      ask: [{ q: 'De combien de degrés la grande aiguille tourne-t-elle en 1 minute ?', answer: 6, hint: '360° à partager en 60 minutes.' }, { q: 'Et en 25 minutes ?', answer: 150, hint: '25 × 6°.' }], again: 'Tic, tac : 6° par minute, sans jamais s\'arrêter.' });
    L.anim([makeRodPart([0, 0, 0.05], [0, 0.7, 0.05], 0.022, '#1f2937')], t => M4.mul(M4.T(X(HX), Y(HY), 0), M4.RZ(-gadgetU(horloge) * 150 * TAU / 360 - t * TAU / 3600)));
    L.rod([HX, HY, 0.07], [HX + 0.42, HY, 0.07], 0.03, '#1f2937');
    /* ---------- les deux statues, le kiosque, l'orangerie ---------- */
    for (const s of [-1, 1]) { L.box(s * 3.4, 1.6, 0.5, 0.5, 0.4, '#d6d3d1', { top: '#e7e5e4' }); L.cyl(s * 3.4, 1.6, 0.12, 0.5, '#f5f5f4', { z: 0.4, ghost: true }); L.dome(s * 3.4, 1.6, 0.11, 0.14, '#f5f5f4', { z: 0.9, ghost: true }); L.rod([s * 3.4, 1.6, 0.75], [s * 3.4 - s * 0.26, 1.6, 0.95], 0.03, '#f5f5f4'); }
    L.gadget({ id: 'statue', x: 4.1, y: 1.6, at: [3.4, 1.6, 1.4], r: 0.45, name: 'La statue et son double', verb: 'Comparer', icon: '🗿', dur: 1.5,
      text: "Deux statues se font face de part et d'autre de la grande allée : l'une est le symétrique de l'autre par rapport à l'axe du jardin. Celle-ci lève le bras gauche, à 34 m de l'axe.",
      ask: { q: 'À combien de mètres l\'une de l\'autre les deux statues se trouvent-elles ?', answer: 68, hint: 'Chacune est à 34 m de l\'axe, de part et d\'autre : 34 + 34.' }, again: 'L\'autre statue lève le bras droit : la symétrie échange la gauche et la droite.' });
    L.lm('kiosque', 5.2, 5.6, 0, 'Le kiosque à musique', { s: 1.1, at: [5, 6], text: 'Le kiosque à musique : huit côtés égaux, un toit pointu.' });
    const kiosque = L.gadget({ id: 'kiosque', x: 4.0, y: 5.6, at: [5.2, 5.6, 1.7], r: 0.5, name: 'Le kiosque à musique', verb: 'Jouer au', icon: '🎺', dur: 3,
      text: "Le kiosque est un octogone régulier : huit côtés égaux de 2,5 m. Les musiciens y jouent une marche à 120 pas par minute.",
      ask: { q: 'Quel est le périmètre du kiosque, en mètres ?', answer: 20, hint: '8 côtés de 2,5 m : 8 × 2,5.' }, sfx: [[523, 0.25, 'square', 0.05, 0], [659, 0.25, 'square', 0.05, 0.5], [784, 0.25, 'square', 0.05, 1.0], [1047, 0.6, 'square', 0.05, 1.5]], again: 'Tara-ta-ta ! Cent vingt pas par minute.' });
    fxRise(L, kiosque, 5.2, 5.6, 1.2, 4, ['#1f2937', '#7c3aed'], 0.9, { size: 0.05 });
    /* ---------- le labyrinthe de buis, et cinq roses à y cueillir ---------- */
    for (const [x0, y0, x1, y1] of LABY) L.wall(x0, y0, x1, y1, BUIS);
    L.poi('Le labyrinthe', -5, 2.2, 0.6, 'Le labyrinthe de buis : un carré de 40 m de côté. L\'entrée est en bas.');
    [[-6.6, 6.2], [-3.4, 6.2], [-5.8, 4.6], [-4.6, 4.5], [-3.4, 3.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'rose' + i, group: 'roses', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les roses du labyrinthe' : 'Une rose du labyrinthe', verb: 'Cueillir', icon: '🌹',
        done: 'Cinq roses cueillies dans le labyrinthe : un carré de 40 m de côté, 1 600 m² de buis taillé.' });
      fxItem(L, q, [makeRodPart([0, 0, 0], [0, 0, 0.14], 0.008, '#15803d'), makeConePart(0, 0, 0.14, 0.05, -0.001, 6, '#e11d48'), makeBoxPart(-0.04, -0.04, 0.12, 0.08, 0.08, 0.07, '#e11d48', '#fb7185', { includeBottom: true })]);
    });
    /* ---------- les arbres taillés du pourtour, les gens du jardin ---------- */
    for (const s of [-1, 1]) for (const y of [-7.5, -4, 0, 4, 7.4]) L.prop('tree', s * 7.6, y, 'round');
    L.cast(-1.6, -4.4, 'Un jardinier', 'jardiniere', "« Regarde les parterres et les statues : à chacun, à gauche de la grande allée, répond son double à droite, à la même distance. C'est ça, un jardin à la française ! »");
    L.cast(2.4, 3.6, 'Une peintre', 'peintre', "« Je peins le bassin : un disque de 12,5 m de rayon. Son diamètre ? Le double : 25 m. »");
    L.cast(-4.2, 1.6, 'Un promeneur', 'grandpere', "« Le labyrinthe ? Garde la main sur la haie de droite : tu en feras le tour et tu retrouveras la sortie. Mais pour cueillir les roses du centre, il faudra la lâcher ! »");
    L.spot(0, 0, 0.7, '⛲', 'Le centre du jardin', "Le centre du bassin est l'origine du repère. La grande allée est sur l'axe des ordonnées : l'axe de symétrie du jardin.");
    L.course(-1.6, -6.7, 'Le chef jardinier', 'jardiniere');
    L.chase(-5, -7, 'Buis le chapardeur', { col: '#16a34a', col2: '#052e16', boast: 'J\'ai taillé une haie en forme de chat. En forme de moi.' });
    L.spawn(0, -7.4);
    L.dress({ mix: [['massif', 4], ['massif', 2, '#a78bfa', '#f8fafc'], ['buisson', 2, '#3f8a45', '#f472b6']], n: 8 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['fleur', 2, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['touffe', 1, ['#7fb069']], [null, 6, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Symétrie au jardin', piece: 'le té de traçage',
    intro: "Bienvenue dans le jardin à la française ! Pas de rues : des allées de gravier, un bassin, un grand canal. Les parterres, les statues et les arbres sont symétriques par rapport à la grande allée. L'origine du repère est le centre du bassin, 1 carreau = 10 m, et les coordonnées vont de −8 à 8. Le té de traçage du Compas d'Or, qui a servi à dessiner le jardin, a disparu. Interroge les jardiniers, et essaie tout !",
    steps: [
      { lvl: '5e', title: 'Le jardinier en chef', at: [0, -5], who: { id: 'jardinierchef', name: 'Le jardinier en chef', look: 'jardiniere', off: [0.55, 0.3] },
        clue: "Le jardinier en chef t'attend dans la grande allée, au point (0 ; −5).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées, celui de la grande allée. Arrête-toi à la graduation −5.",
        found: "« Sans le té de traçage, impossible de replanter droit ! La fontainière a vu quelqu'un près du bassin. Son abscisse est l'opposé de 3, son ordonnée vaut −1 + 2. »" },
      { lvl: '5e', title: 'La fontainière', at: [-3, 1], who: { id: 'fontainiere', name: 'La fontainière', look: 'ouvrier', off: [-0.5, -0.4] },
        clue: "La fontainière. Son abscisse : l'opposé de 3. Son ordonnée : −1 + 2.",
        hint: "L'opposé de 3 est −3. Et −1 + 2 = 1 : le point (−3 ; 1).",
        found: "« Un oiseau énorme, qui faisait la roue ! Il est passé de l'autre côté de l'allée. Le sculpteur y travaille : il est au symétrique de ma place, (−3 ; 1), par rapport à l'axe des ordonnées. »",
        proof: [['pt', [-3, 1], '(−3 ; 1)']] },
      { lvl: '5e', title: 'Le sculpteur', at: [3, 1], who: { id: 'sculpteur', name: 'Le sculpteur', look: 'peintre', off: [0.5, -0.4] },
        clue: "Le sculpteur est au symétrique du point (−3 ; 1) par rapport à l'axe des ordonnées (la grande allée).",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Il a failli renverser ma statue ! La bouquetière a perdu son chien dans la bousculade : elle est au point (−2 ; −6). »",
        quiz: { q: 'Quel est le symétrique du point (−2 ; −6) par rapport à l\'axe des abscisses ?', opts: ['(−2 ; 6)', '(2 ; −6)', '(2 ; 6)', '(−6 ; −2)'], ok: 0, why: 'Par rapport à l\'axe des abscisses, l\'abscisse ne change pas et l\'ordonnée devient son opposé.' },
        proof: [['axis', [0, -8], [0, 8]], ['seg', [-3, 1], [3, 1], 1], ['pt', [-3, 1], ''], ['pt', [3, 1], 'symétrique']] },
      { lvl: '5e', title: 'Le chien de la bouquetière', at: [-2, -6], who: { id: 'livr', name: 'La bouquetière', look: 'fleuriste', off: [-0.5, 0.4] },
        deliver: { item: { name: 'le chien de la bouquetière', kind: 'dog', col: '#f5f5f4', col2: '#be185d' }, spots: [[2, 6], [2, -6], [-2, 6]],
          wrong: p => `« Ce n'est pas Pétale ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−2 ; −6), par rapport à l'origine : le centre du bassin. »` },
        clue: "La bouquetière est au point (−2 ; −6). Son chien est au symétrique du point (−2 ; −6) par rapport à l'origine O, le centre du bassin. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée. Le point (2 ; 6).",
        found: "« Pétale ! » Il était en (2 ; 6), au bord du grand canal. « Il regarde de l'autre côté de la grande allée… Le voleur : abscisse, −1 + 5 ; ordonnée, −2 − 4. »",
        proof: [['seg', [-2, -6], [2, 6], 1], ['pt', [0, 0], 'O'], ['pt', [-2, -6], ''], ['pt', [2, 6], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [4, -6], who: { id: 'paonsymetrie', ...THIEF('Le Paon Symétrie', '#0e7490', '#22c55e'), off: [0.5, -0.3] },
        clue: "Le voleur. Son abscisse : −1 + 5. Son ordonnée : −2 − 4.",
        hint: "−1 + 5 = 4 et −2 − 4 = −6 : le point (4 ; −6).",
        found: "Le Paon Symétrie, la queue en éventail ! « Léon… 4 et −6. Je voulais vérifier que mes plumes sont bien symétriques. Elles le sont. Tiens, ton té. »",
        proof: [['pt', [4, -6], '(4 ; −6)']] }
    ]
  }
};
