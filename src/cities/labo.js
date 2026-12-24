/* Le laboratoire — un vrai intérieur, vu sans plafond : les paillasses, la soufflerie, la salle blanche et son robot, le banc laser, la machine à éclairs.
   Repère : l'origine O est au milieu du laboratoire ; 1 carreau = 2 m ; coordonnées de −7 à 7
   (4e : puissances de 10, écriture scientifique, conversions de vitesses, proportionnalité, nombres relatifs).
   Huit manipulations : la soufflerie (on s'envole), la machine à éclairs (deux où l'on est emmené), le microscope, la centrifugeuse, le congélateur,
   le banc laser, l'ordinateur, les éprouvettes (un transvasement) ; et les lunettes de protection à ramasser.
   Et aussi : la poursuite de Pipette le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f1f5f9', top: '#94a3b8' }, SOL = '#e5eaef', PAILLASSE = '#f8fafc', PIED = '#64748b', VERRE = '#bae6fd';
const VENT = [-4.6, 5.2], ECLAIR = [-4.6, -5.4];

export default {
  id: 'labo',
  label: 'Le laboratoire', icon: '🔬', meta: '1 carreau = 2 m • origine au milieu du laboratoire', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('labo', { half: 7, salle: true, bg: '#111827', seed: 653, walkers: 5, crowd: ['ingenieure', 'botaniste', 'astronome', 'ingenieure', 'profmaths'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sol, les murs, la salle blanche ---------- */
    L.rect(-7, -7, 7, 7, SOL); L.rect(2, 3, 7, 7, '#fefce8'); L.rect(-7, 3, -2, 7, '#dbeafe');
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7], [2, 3, 4, 3], [5, 3, 7, 3], [2, 3, 2, 7]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('La salle blanche', 4.5, 6.3, 0.8, 'La salle blanche : pas une poussière. On y assemble les instruments les plus fragiles.'); L.poi('La soufflerie', VENT[0], VENT[1], 0.6, 'La soufflerie : un ventilateur géant sous une grille. Tiens ton chapeau !');
    /* ---------- les deux paillasses ---------- */
    for (const y of [-1.2, 1.0]) { L.box(0, y, 5.0, 0.7, 0.45, PIED, { top: PAILLASSE }); for (let k = 0; k < 6; k++) L.cyl(-2.1 + k * 0.84, y + (k % 2 ? 0.14 : -0.12), 0.05 + (k % 3) * 0.015, 0.14 + (k % 2) * 0.06, ['#f472b6', '#60a5fa', '#4ade80', '#facc15', '#c084fc', '#fb923c'][k], { z: 0.45, ghost: true, n: 8 }); }
    L.poi('Les paillasses', 0, -0.1, 0.8, 'Les paillasses : béchers, éprouvettes, et une règle d\'or — on ne goûte rien.');
    /* ---------- le microscope ---------- */
    L.box(-1.7, -1.2, 0.2, 0.2, 0.06, '#1f2937', { z: 0.45, ghost: true }); L.rod([-1.7, -1.1, 0.5], [-1.7, -1.24, 0.82], 0.035, '#1f2937');
    L.gadget({ id: 'microscope', x: -1.7, y: -2.0, at: [-1.7, -1.2, 1.1], r: 0.5, name: 'Le microscope', verb: 'Regarder dans', icon: '🔬', dur: 2,
      text: "Le microscope est réglé sur le grossissement × 400. Sur la lame, une cellule de peau d'oignon : en vrai, elle mesure 0,02 mm de long.",
      ask: { q: 'Quelle longueur semble-t-elle avoir dans l\'oculaire, en millimètres ?', answer: 8, hint: '0,02 × 400 : c\'est 2 × 4.' }, again: 'Des cellules bien rangées, comme les pavés d\'une rue.' });
    /* ---------- les éprouvettes : un transvasement ---------- */
    L.gadget({ id: 'eprouvettes', x: 1.6, y: -2.0, at: [1.6, -1.2, 1.0], r: 0.5, name: 'Les éprouvettes', verb: 'Doser avec', icon: '⚗️', dur: 2,
      text: "L'expérience demande exactement 3 mL de réactif bleu. Sur la paillasse, deux éprouvettes sans graduation : une de 5 mL et une de 4 mL, et un flacon pour les remplir.",
      game: { kind: 'jugs', a: 5, b: 4, goal: 3, unit: ['millilitres', 'mL'], names: ["l'éprouvette de 5 mL", "l'éprouvette de 4 mL"], rule: 'Obtiens exactement 3 mL dans une des deux éprouvettes. Tu peux en remplir une au flacon, la vider, ou la verser dans l\'autre (jusqu\'à ce que l\'une soit vide ou l\'autre pleine).' },
      again: 'Trois millilitres : 4 + 4 − 5 = 3.' });
    /* ---------- la centrifugeuse ---------- */
    L.cyl(1.6, 1.0, 0.28, 0.16, '#334155', { z: 0.45, ghost: true, n: 14 });
    const centri = L.gadget({ id: 'centrifugeuse', x: 1.6, y: 1.8, at: [1.6, 1.0, 1.0], r: 0.5, name: 'La centrifugeuse', verb: 'Lancer', icon: '🌀', toggle: true, dur: 1,
      text: "La centrifugeuse fait tourner les tubes à toute vitesse pour séparer les mélanges : 6 000 tours par minute.",
      ask: { q: 'Combien de tours fait-elle chaque seconde ?', answer: 100, hint: '6 000 ÷ 60.' }, sfx: [[400, 1.2, 'sawtooth', 0.02, 0]], again: 'Elle siffle ou ralentit : cent tours à la seconde.' });
    L.anim([0, 1, 2, 3].map(k => makeBoxPart(Math.cos(k * TAU / 4) * 0.16 - 0.03, Math.sin(k * TAU / 4) * 0.16 - 0.03, 0, 0.06, 0.06, 0.08, ['#f87171', '#60a5fa', '#4ade80', '#facc15'][k], '#f8fafc', { includeBottom: true })), t => M4.mul(M4.T(X(1.6), Y(1.0), 0.62), M4.RZ(gadgetU(centri) > 0 ? t * 14 : 0.3)));
    /* ---------- le congélateur ---------- */
    L.box(-6.5, -0.6, 0.7, 1.2, 1.0, '#e2e8f0', { top: '#cbd5e1' }); L.box(-6.14, -0.6, 0.012, 0.3, 0.14, '#0ea5e9', { z: 0.7, ghost: true });
    const congel = L.gadget({ id: 'congelateur', x: -5.6, y: -0.6, at: [-6.5, -0.6, 1.3], r: 0.5, name: 'Le congélateur à échantillons', verb: 'Ouvrir', icon: '❄️', dur: 2.5,
      text: "Le congélateur des échantillons les plus précieux. On y range un tube qui sort de la pièce, à 20 °C ; il descend jusqu'à −80 °C.",
      ask: { q: 'De combien de degrés sa température baisse-t-elle ?', answer: 100, hint: '20 − (−80) = 20 + 80.' }, again: 'Un nuage de givre s\'échappe : moins quatre-vingts degrés !' });
    fxRise(L, congel, -6.0, -0.6, 0.3, 6, ['#f8fafc', '#e0f2fe'], 0.7, { size: 0.07, rate: 0.6, spread: 0.3 });
    /* ---------- l'ordinateur ---------- */
    L.box(6.4, 0.6, 0.6, 1.2, 0.42, PIED, { top: PAILLASSE }); L.box(6.5, 0.6, 0.06, 0.6, 0.4, '#0f172a', { z: 0.5, ghost: true }); L.box(6.464, 0.6, 0.012, 0.5, 0.3, '#22d3ee', { z: 0.55, ghost: true });
    L.gadget({ id: 'ordinateur', x: 5.6, y: 0.6, at: [6.4, 0.6, 1.2], r: 0.5, name: "L'ordinateur", verb: 'Lire', icon: '💻', dur: 1.5,
      text: "L'écran du compteur de bactéries : « Culture n° 7 : 3,2 × 10⁵ bactéries. Elles doublent toutes les 20 minutes. »",
      ask: [{ q: 'Combien de bactéries y aura-t-il dans 20 minutes ? (Écris le nombre en entier.)', answer: 640000, hint: '3,2 × 10⁵ = 320 000, et le double de 320 000…' }, { q: 'En écriture scientifique, ce nombre s\'écrit 6,4 × 10ⁿ. Combien vaut n ?', answer: 5, hint: '640 000 = 6,4 × 100 000.' }], again: 'Dans 40 minutes : 1,28 × 10⁶. Dans une heure : 2,56 × 10⁶. Ça va vite !' });
    /* ---------- le banc laser ---------- */
    L.box(4.6, -5.3, 2.4, 0.6, 0.42, PIED, { top: '#1f2937' }); L.box(3.7, -5.3, 0.36, 0.12, 0.1, '#dc2626', { z: 0.42, ghost: true }); L.box(5.5, -5.1, 0.04, 0.4, 0.14, VERRE, { z: 0.42, ghost: true });
    const laser = L.gadget({ id: 'laser', x: 4.6, y: -4.5, at: [4.6, -5.3, 1.0], r: 0.5, name: 'Le banc laser', verb: 'Allumer', icon: '🔴', toggle: true, dur: 0.8,
      text: "Un laser rouge et un petit miroir. Le rayon arrive sur le miroir en faisant un angle de 30° avec la perpendiculaire au miroir ; il repart de l'autre côté de cette perpendiculaire, avec le même angle.",
      ask: [{ q: 'Quel angle forment le rayon qui arrive et le rayon qui repart ?', answer: 60, hint: '30° d\'un côté de la perpendiculaire, 30° de l\'autre.' }, { q: 'Et quel angle le rayon qui arrive fait-il avec le miroir lui-même ?', answer: 60, hint: 'La perpendiculaire fait 90° avec le miroir : 90 − 30.' }], again: 'Le rayon rouge s\'allume ou s\'éteint : 30° à l\'aller, 30° au retour.' });
    fxShow(L, laser, [makeRodPart([3.88, -5.3, 0.5], [5.48, -5.12, 0.5], 0.01, '#ef4444'), makeRodPart([5.48, -5.12, 0.5], [3.9, -4.9, 0.5], 0.01, '#ef4444')], 0, 0, 0);
    /* ---------- la machine à éclairs ---------- */
    L.cyl(ECLAIR[0], ECLAIR[1], 0.1, 0.9, '#94a3b8'); L.put([makeBallPart(0, 0, 1.1, 0.3, 12, 8, '#cbd5e1')], ECLAIR[0], ECLAIR[1]); L.cyl(ECLAIR[0], ECLAIR[1], 0.34, 0.08, '#334155', { n: 12 });
    const eclairs = L.gadget({ id: 'eclairs', x: ECLAIR[0] + 0.85, y: ECLAIR[1], at: [ECLAIR[0], ECLAIR[1], 1.5], r: 0.5, name: 'La machine à éclairs', verb: 'Poser la main sur', icon: '⚡', dur: 5,
      text: "Une grosse boule de métal chargée d'électricité : pose la main dessus, et tes cheveux se dressent ! Elle monte à 200 000 volts (sans danger, le courant est minuscule).",
      ask: { q: 'En écriture scientifique, 200 000 s\'écrit 2 × 10ⁿ. Combien vaut n ?', answer: 5, hint: '200 000 = 2 × 100 000, et 100 000 = 10⁵.' },
      ride: { dur: 5, pose: 'cheer', at: u => [X(ECLAIR[0] + 0.85 - 0.3 * Math.min(1, u / 0.15, (1 - u) / 0.15)), Y(ECLAIR[1]), 0.03 * Math.abs(Math.sin(u * 40)), Math.PI] },
      sfx: [0.6, 1.3, 2.1, 2.8, 3.6].map(t => [2000, 0.05, 'square', 0.03, t]), landed: 'Bzzt ! Deux cent mille volts, et une coiffure de hérisson.' });
    fxSpray(L, eclairs, ECLAIR[0], ECLAIR[1], 1.1, 10, ['#fef08a', '#f8fafc', '#93c5fd'], 0.8, 0.3, { rate: 2.2, size: 0.03 });
    L.glow(ECLAIR[0], ECLAIR[1], 1.1, 1.0, '147,197,253', () => (gadgetU(eclairs) > 0 && gadgetU(eclairs) < 1 ? 1 : 0));
    /* ---------- la soufflerie ---------- */
    L.ring(VENT[0], VENT[1], 0.8, 0.95, '#f59e0b', 24); for (let k = -3; k <= 3; k++) { const w = Math.sqrt(0.64 - (k * 0.2) ** 2); L.line(VENT[0] - w, VENT[1] + k * 0.2, VENT[0] + w, VENT[1] + k * 0.2, '#64748b', 0.03); L.line(VENT[0] + k * 0.2, VENT[1] - w, VENT[0] + k * 0.2, VENT[1] + w, '#64748b', 0.03); }
    const soufflerie = L.gadget({ id: 'soufflerie', x: VENT[0], y: VENT[1] - 1.25, at: [VENT[0], VENT[1], 1.0], r: 0.55, name: 'La soufflerie', verb: 'Entrer dans', icon: '🌬️', dur: 8,
      text: "La soufflerie verticale : le ventilateur souffle si fort qu'on y flotte comme un parachutiste. L'air y monte à 180 km/h.",
      ask: { q: 'Quelle est cette vitesse, en mètres par seconde ?', answer: 50, hint: '180 km en 1 h, c\'est 180 000 m en 3 600 s. Ou bien : 180 ÷ 3,6.' },
      ride: { dur: 8, ease: false, pose: 'fly', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), k = Math.min(1, Math.max(0, (u - 0.12) / 0.2), Math.max(0, (0.88 - u) / 0.2)); return [X(VENT[0]), Y(VENT[1] - 1.25 * (1 - on)), (1.0 + 0.15 * Math.sin(u * 30)) * k, u * TAU * 2]; } },
      sfx: [[120, 6, 'sawtooth', 0.04, 0.8]], landed: 'Tu as volé ! Cinquante mètres par seconde sous le ventre, sans quitter le laboratoire.' });
    fxRise(L, soufflerie, VENT[0], VENT[1], 0.05, 10, ['#f8fafc', '#dbeafe'], 1.8, { size: 0.04, spread: 0.7, rate: 1.6 });
    /* ---------- la salle blanche : le robot, l'établi ---------- */
    L.lm('robot', 6.0, 6.0, 0, 'Le robot', { s: 0.9, at: [6, 6] }); L.box(3.0, 6.4, 1.2, 0.5, 0.42, PIED, { top: PAILLASSE }); L.box(3.0, 6.4, 0.3, 0.3, 0.2, '#fbbf24', { z: 0.42, ghost: true });
    /* ---------- armoires, tabourets, tableau ---------- */
    L.box(-6.6, -3.4, 0.5, 1.4, 1.0, '#cbd5e1', { top: '#94a3b8' }); L.box(0, 6.88, 2.4, 0.04, 0.7, '#14532d', { z: 0.4, ghost: true }); for (const x of [-1.5, 0, 1.5]) L.cyl(x, -0.1, 0.12, 0.26, '#475569', { top: '#f59e0b', n: 8 });
    /* ---------- cinq paires de lunettes de protection ---------- */
    [[6.4, -6.3], [-6.4, 2.2], [0.4, 6.2], [-1.2, 3.8], [6.3, 2.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'lunettes' + i, group: 'lunettes', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les lunettes de protection' : 'Des lunettes de protection', verb: 'Ramasser', icon: '👓',
        done: 'Cinq paires de lunettes rangées : au laboratoire, on protège ses yeux avant toute expérience.' });
      fxItem(L, q, [makeBoxPart(-0.08, -0.02, 0.04, 0.16, 0.04, 0.05, VERRE, '#38bdf8', { includeBottom: true })]);
    });
    /* ---------- les gens du laboratoire ---------- */
    L.cast(-3.4, 0.9, 'Un doctorant', 'astronome', "« Un cheveu mesure 10⁻⁴ m d'épaisseur, une bactérie 10⁻⁶ m. Le cheveu est 100 fois plus épais : 10² fois. »");
    L.cast(3.4, -0.2, 'Une technicienne', 'botaniste', "« Ma solution est à 4 g de sel par litre. Pour en préparer 250 mL, un quart de litre, je pèse 1 g de sel. »");
    L.cast(-0.6, -4.4, 'Un stagiaire', 'profmaths', "« La lumière parcourt 3 × 10⁵ km chaque seconde. La Lune est à 384 000 km : un peu plus d'une seconde-lumière. »");
    L.chase(3, 0, 'Pipette le chapardeur', { col: '#f8fafc', col2: '#22d3ee', boast: 'J\'ai mélangé du bleu et du jaune. Ça a fait… du marron.' });
    L.spawn(0, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['bonbonne', 3], ['bonbonne', 1, '#22c55e'], ['tabouret', 3, '#0ea5e9'], ['poubelle', 2, '#facc15'], ['plante', 2], ['ficus', 1]], n: 14 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'La loupe du laboratoire', piece: 'la loupe graduée',
    intro: "Bienvenue au laboratoire ! Des paillasses, une soufflerie, une salle blanche, une machine à éclairs. L'origine du repère est au milieu du laboratoire, 1 carreau = 2 m, et les coordonnées vont de −7 à 7. La loupe graduée du Compas d'Or, qui mesurait les plus petits détails, a disparu. Interroge les chercheurs, et essaie tout : la soufflerie, le microscope, la centrifugeuse !",
    steps: [
      { lvl: '4e', title: 'La directrice du laboratoire', at: [0, -5], who: { id: 'directricelabo', name: 'La directrice du laboratoire', look: 'ingenieure', off: [0.6, 0.3] },
        clue: "La directrice du laboratoire t'attend à l'entrée, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : tout droit en entrant.",
        found: "« La loupe graduée a disparu ! Le chimiste a vu passer une petite forme blanche. Son abscisse vaut 10⁻¹ × (−40) ; son ordonnée, 10² × 0,03. »" },
      { lvl: '4e', title: 'Le chimiste', at: [-4, 3], who: { id: 'chimiste', name: 'Le chimiste', look: 'botaniste', off: [0.5, -0.4] },
        clue: "Le chimiste. Son abscisse : 10⁻¹ × (−40). Son ordonnée : 10² × 0,03.",
        hint: "10⁻¹ = 0,1 : 0,1 × (−40) = −4. Et 10² = 100 : 100 × 0,03 = 3. Le point (−4 ; 3).",
        found: "« Une souris en blouse, je te jure ! Elle a trotté vers le banc laser. La physicienne : son abscisse vaut 5 × 10⁰ ; son ordonnée, −10³ ÷ 500. »",
        proof: [['pt', [-4, 3], '(−4 ; 3)']] },
      { lvl: '4e', title: 'La physicienne', at: [5, -2], who: { id: 'physicienne', name: 'La physicienne', look: 'astronome', off: [0.5, 0.3] },
        clue: "La physicienne. Son abscisse : 5 × 10⁰. Son ordonnée : −10³ ÷ 500.",
        hint: "10⁰ = 1, donc 5 × 1 = 5. Et 10³ = 1 000 : −1 000 ÷ 500 = −2. Le point (5 ; −2).",
        found: "« Elle a grimpé sur mon laser, puis elle a détalé. Le chat de la laborantine l'a prise en chasse ! La laborantine est au point (−5 ; −3). »",
        quiz: { q: 'Quelle est l\'écriture scientifique de 0,0042 ?', opts: ['4,2 × 10⁻³', '42 × 10⁻⁴', '4,2 × 10³', '0,42 × 10⁻²'], ok: 0, why: 'On déplace la virgule de 3 rangs vers la droite pour obtenir 4,2 (un seul chiffre non nul avant la virgule) : 0,0042 = 4,2 × 10⁻³.' },
        proof: [['pt', [5, -2], '(5 ; −2)']] },
      { lvl: '4e', title: 'Le chat de la laborantine', at: [-5, -3], who: { id: 'livr', name: 'La laborantine', look: 'ingenieure', off: [0.5, 0.3] },
        deliver: { item: { name: 'le chat de la laborantine', kind: 'cat', col: '#f8fafc', col2: '#22d3ee' }, spots: [[4, 6], [-4, 6], [6, 4]],
          wrong: p => `« Ce n'est pas Proton ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 2,5 × 10⁻¹ × 16, et son ordonnée 6 × 10⁻¹ × 10. »` },
        clue: "La laborantine est au point (−5 ; −3). L'abscisse de son chat vaut 2,5 × 10⁻¹ × 16 ; son ordonnée, 6 × 10⁻¹ × 10. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "2,5 × 10⁻¹ = 0,25, le quart : le quart de 16 est 4. Et 6 × 10⁻¹ = 0,6 : 0,6 × 10 = 6. Le point (4 ; 6), dans la salle blanche.",
        found: "« Proton ! » Il était en (4 ; 6), dans la salle blanche. « Il renifle une feuille blanche, épinglée au point (0 ; 3)… Elle sent le citron ! »",
        proof: [['pt', [-5, -3], ''], ['pt', [4, 6], 'le bon']] },
      { lvl: '4e', title: 'La feuille blanche', at: [-3, 5],
        code: { kind: 'encre', msg: [['Abscisse : 3 − 2 × 3'], ['Ordonnée : −1 + (−3) × (−2)']], sign: { at: [0, 3], name: 'la feuille blanche' }, paper: { at: [3, -4] } },
        clue: "Une feuille blanche est épinglée au point (0 ; 3). Elle sent le citron : c'est de l'encre invisible ! La lampe du laboratoire la fait apparaître : elle est posée au point (3 ; −4). Ramasse-la, relis la feuille, puis va au point que donnent les deux calculs.",
        hint: "Avec la lampe dans ta sacoche, la feuille se lit. Dans chaque calcul, fais d'abord la multiplication, même si elle est écrite à la fin. Attention aux signes : le produit de deux nombres négatifs est positif.",
        trace: 'miettes:#facc15', found: "3 − 2 × 3 = 3 − 6 = −3, et −1 + (−3) × (−2) = −1 + 6 = 5 : le point (−3 ; 5). Des miettes de fromage… et une dernière ligne apparaît sous la lampe : « La suite : abscisse, la valeur de 2x + 7 pour x = −2 ; ordonnée, le nombre x tel que 2x + 9 = 3. »",
        quiz: { q: 'Combien vaut 4 − 2 × (−3) ?', opts: ['10', '−6', '−2', '−10'], ok: 0, why: 'La multiplication d\'abord : 2 × (−3) = −6. Puis 4 − (−6) = 4 + 6 = 10.' },
        proof: [['pt', [-3, 5], '(−3 ; 5)']] },
      { lvl: '4e', title: 'La dernière ligne', at: [3, -3],
        clue: "La dernière ligne de la feuille. Abscisse : la valeur de 2x + 7 pour x = −2. Ordonnée : le nombre x tel que 2x + 9 = 3.",
        hint: "Pour l'abscisse, remplace x par −2 : 2 × (−2) + 7. Pour l'ordonnée, enlève 9 des deux côtés, puis divise par 2.",
        trace: 'miettes:#facc15+etiquette', found: "2 × (−2) + 7 = −4 + 7 = 3. Et 2x + 9 = 3 donne 2x = −6, donc x = −3 : le point (3 ; −3). Des miettes de fromage, et une étiquette grignotée : « Le voleur : abscisse, −6 × 10⁰ ; ordonnée, 6 × 10⁵ ÷ 10⁵. »",
        quiz: { q: 'Quelle est la solution de l\'équation 3x + 5 = −4 ?', opts: ['−3', '3', '−27', '1/3'], ok: 0, why: '3x = −4 − 5 = −9, donc x = −9 ÷ 3 = −3. On vérifie : 3 × (−3) + 5 = −4.' },
        proof: [['pt', [3, -3], '(3 ; −3)']] },
      { lvl: '4e', title: 'Le voleur', at: [-6, 6], who: { id: 'sourispuissance', ...THIEF('La Souris Puissance', '#f8fafc', '#fda4af'), off: [0.5, -0.4] },
        clue: "Le voleur. Son abscisse : −6 × 10⁰. Son ordonnée : 6 × 10⁵ ÷ 10⁵.",
        hint: "10⁰ = 1 : −6 × 1 = −6. Et 10⁵ ÷ 10⁵ = 1 : il reste 6. Le point (−6 ; 6).",
        found: "La Souris Puissance, la loupe sur l'épaule ! « Couic… Vue à la loupe, je mesure 10 fois plus. Avec dix loupes, 10¹⁰ fois ? Non ? Dommage. Tiens, ta loupe. »",
        proof: [['pt', [-6, 6], '(−6 ; 6)']] }
    ]
  }
};
