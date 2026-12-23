/* Le sous-marin — l'intérieur d'un sous-marin d'exploration, vu d'en haut, la mer tout autour : le sas de plongée à l'avant, le poste de commandement
   et son périscope, le carré de l'équipage, la salle des machines. Repère : l'origine O est au milieu du poste de commandement ; 1 carreau = 3 m ;
   l'intérieur va de −6 à 6 en abscisse et de −2 à 2 en ordonnée (5e : nombres relatifs — les profondeurs —, proportionnalité, fractions).
   Sept manipulations : le périscope, le sas de plongée (on sort nager), les couchettes (trois où l'on est emmené), le sonar, la barre de plongée
   (on choisit le nombre de crans), le moteur, le hublot ; et les lampes à ramasser. Et aussi : la poursuite de Bulle le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxItem, fxMove, fxRise } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const TOLE = '#9fb0bf', TOLE2 = '#6b7f90', SOL = '#c5d0d8', JAUNE = '#facc15', MER = '#14506e';
const LONG = 4.5, BOUT = 2.3, LARG = 2.6;   /* demi-longueur du cylindre, longueur de chaque bout arrondi, demi-largeur */
const dansCoque = (x, y) => (Math.abs(x) < LONG ? Math.abs(y) < LARG : ((Math.abs(x) - LONG) / BOUT) ** 2 + (y / LARG) ** 2 < 1);
const ARC = Array.from({ length: 9 }, (_, i) => { const a = -Math.PI / 2 + i / 8 * Math.PI; return [LONG + BOUT * Math.cos(a), LARG * Math.sin(a)]; });   /* le bout arrière, du bas vers le haut */
const COQUE = [...ARC, ...ARC.map(([x, y]) => [-x, -y])];
const CLOISONS = [-3.4, 1.6, 3.8];
const fmt = v => String(v).replace('-', '−');

export default {
  id: 'sousmarin',
  label: 'Le sous-marin', icon: '🤿', meta: '1 carreau = 3 m • origine au milieu du poste de commandement', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('sousmarin', { half: 7, salle: true, bg: '#0c3a52', seed: 643, walkers: 4, crowd: ['marin', 'ingenieure', 'marin', 'mecano'], shape: dansCoque });
    const X = L.X, Y = L.Y;
    const PAROI = { h: 0.5, t: 0.16, col: TOLE, top: TOLE2 };
    /* ---------- la mer, le plancher, la coque, les cloisons ---------- */
    /* la mer entoure la coque sans passer dessous : deux nappes, de part et d'autre de l'axe du sous-marin */
    { const AV = ARC.map(([x, y]) => [-x, -y]);   /* le bout avant, du haut vers le bas */
      L.poly([[-7, -7], [7, -7], [7, 0], ...ARC.slice(0, 5).reverse(), ...AV.slice(4).reverse(), [-7, 0]], MER, { water: true });
      L.poly([[-7, 0], ...AV.slice(0, 5).reverse(), ...ARC.slice(4).reverse(), [7, 0], [7, 7], [-7, 7]], MER, { water: true }); }
    L.poly(COQUE, SOL); L.rect(-3.4, -LARG, 1.6, LARG, '#d4dde4'); L.rect(3.8, -LARG, LONG, LARG, '#b6c2cc');
    COQUE.forEach((p, i) => { const q = COQUE[(i + 1) % COQUE.length]; L.wall(p[0], p[1], q[0], q[1], PAROI); });
    for (const x of CLOISONS) { L.wall(x, -LARG, x, -0.55, PAROI); L.wall(x, 0.55, x, LARG, PAROI); }
    L.poi('Le poste de commandement', -0.9, 2.0, 0.8, 'Le poste de commandement : périscope, sonar, barre de plongée.'); L.poi('Le carré', 2.7, 0.2, 0.7, 'Le carré : c\'est ici que l\'équipage mange et dort, à tour de rôle.');
    L.poi('La salle des machines', 5.3, 1.7, 0.8, 'La salle des machines : un moteur électrique, silencieux comme un poisson.'); L.poi('Le sas de plongée', -5.2, -1.3, 0.7, 'Le sas de plongée : la seule porte vers le grand bleu.');
    /* ---------- le périscope ---------- */
    L.cyl(-0.8, 1.2, 0.1, 0.5, TOLE2, { top: '#475569' });
    const periscope = L.gadget({ id: 'periscope', x: -0.8, y: 0.45, at: [-0.8, 1.2, 1.2], r: 0.5, name: 'Le périscope', verb: 'Hisser', icon: '🔭', dur: 7,
      text: "Le périscope : un long tube à miroirs pour regarder au-dessus des vagues. Le sous-marin navigue à 14 m sous la surface, et le périscope hissé dépasse de la coque de 11 m.",
      ask: { q: 'À combien de mètres sous la surface se trouve encore sa lentille ?', answer: 3, hint: '−14 + 11 = −3 : elle est encore 3 m sous l\'eau. Il faut remonter un peu !' },
      ride: { dur: 7, pose: 'hang', at: u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return [X(-0.8), Y(0.45 + 0.4 * Math.min(1, k * 4)), 0.9 * k, 1.57]; } }, sfx: [[400, 2, 'sine', 0.03, 0.4]], landed: 'Rien que de l\'eau verte… Encore trois mètres à remonter, commandante !' });
    fxMove(L, periscope, [makeCylPart(0, 0, 0, 0.05, 1.6, 8, '#475569', '#1f2937', { closeBottom: true }), makeBoxPart(-0.12, -0.05, 0.3, 0.24, 0.1, 0.08, '#1f2937', '#1f2937', { includeBottom: true })], -0.8, 1.2, 0.5, u => M4.T(0, 0, 0.9 * Math.min(1, u / 0.4, (1 - u) / 0.4) * (u > 0 && u < 1 ? 1 : 0)));
    /* ---------- le sonar ---------- */
    L.box(-1.6, -2.2, 1.0, 0.5, 0.5, TOLE2, { top: '#0f172a' });
    const sonar = L.gadget({ id: 'sonar', x: -1.6, y: -1.45, at: [-1.6, -2.2, 1.0], r: 0.5, name: 'Le sonar', verb: 'Écouter', icon: '📡', toggle: true, dur: 1,
      text: "Le sonar envoie un « ping » et écoute son écho. Dans l'eau, le son parcourt 1 500 m par seconde. L'écho d'un rocher revient 4 secondes après le ping.",
      ask: { q: 'À quelle distance se trouve le rocher, en mètres ?', answer: 3000, hint: 'En 4 s, le son parcourt 6 000 m… mais c\'est un aller et un retour.' }, sfx: [[1300, 0.5, 'sine', 0.05, 0]], again: 'Ping… ping… Le sonar s\'allume ou s\'éteint.' });
    L.anim([makeRodPart([0, 0, 0], [0.22, 0, 0], 0.012, '#4ade80')], t => (gadgetU(sonar) > 0 ? M4.mul(M4.T(X(-1.6), Y(-2.2), 0.51), M4.RZ(t * 2.5)) : M4.S(0)));
    L.glow(-1.6, -2.2, 0.6, 0.6, '74,222,128', () => gadgetU(sonar));
    /* ---------- la barre de plongée : on choisit le nombre de crans ---------- */
    L.box(0.6, 2.2, 0.9, 0.5, 0.5, TOLE2, { top: '#1e293b' }); L.box(0.6, 2.2, 0.5, 0.06, 0.3, '#0f172a', { z: 0.5, ghost: true });
    const ORDRES = [[-40, -100, 15, [3, 4, 5]], [-20, -110, 30, [2, 3, 4]], [-150, -60, 18, [4, 5, 6]], [-75, -15, 12, [4, 5, 6]]], plongee = { k: -1, n: 0 };
    const barre = L.gadget({ id: 'barre', x: 0.6, y: 1.45, at: [0.6, 2.2, 1.1], r: 0.5, name: 'La barre de plongée', verb: 'Manœuvrer', icon: '🎚️', dur: 3,
      text: "La barre de plongée : chaque cran fait descendre ou remonter le sous-marin d'un même nombre de mètres. Les profondeurs se notent avec des nombres négatifs : −40 m, c'est 40 m sous la surface.",
      choose: {
        setup() { plongee.k = (plongee.k + 1) % ORDRES.length; },
        text: () => { const [a, b, pas] = ORDRES[plongee.k]; return `Profondeur actuelle : ${fmt(a)} m. Ordre de la commandante : atteindre ${fmt(b)} m. Chaque cran fait ${b < a ? 'descendre' : 'remonter'} de ${pas} m. Combien de crans ?`; },
        opts: () => { const [a, b, pas, choix] = ORDRES[plongee.k]; return choix.map(n => ({ label: `${n} crans`, value: n, good: n * pas === Math.abs(b - a) })); },
        pick(n) { plongee.n = n; }
      },
      fire() { const [a, b, pas] = ORDRES[plongee.k], z = a + (b < a ? -1 : 1) * plongee.n * pas; toast(z === b ? `🎚️ ${fmt(a)} ${b < a ? '−' : '+'} ${plongee.n} × ${pas} = ${fmt(b)} : profondeur atteinte !` : `🎚️ ${fmt(a)} ${b < a ? '−' : '+'} ${plongee.n} × ${pas} = ${fmt(z)} m : il fallait atteindre ${fmt(b)} m.`, z === b ? 'ok' : 'warn'); },
      sfx: [[160, 2, 'sine', 0.04, 0.2]] });
    fxMove(L, barre, [makeRodPart([0, 0, 0], [0.2, 0, 0], 0.014, '#f87171')], 0.6, 2.17, 0.66, u => M4.RY(-1.2 + 2.4 * (u > 0 && u < 1 ? u : 0)));
    /* ---------- le sas de plongée : on sort nager le long de la coque ---------- */
    L.cyl(-5.3, -1.0, 0.32, 0.05, JAUNE, { top: '#1f2937', ghost: true, n: 12 });
    const sas = L.gadget({ id: 'sas', x: -4.8, y: -0.35, at: [-5.3, -1.0, 0.6], r: 0.5, name: 'Le sas de plongée', verb: 'Sortir par', icon: '🤿', dur: 12,
      text: "Le sas de plongée. À la surface, la pression est de 1 bar ; elle augmente de 1 bar chaque fois que l'on descend de 10 m.",
      ask: { q: 'Quelle est la pression, en bars, à 60 m de profondeur ?', answer: 7, hint: '60 m, c\'est 6 fois 10 m : 6 bars de plus que le bar de la surface.' },
      ride: { dur: 12, ease: false, pose: 'fly', at: u => { if (u < 0.08) return [X(-4.8 - 0.5 * u / 0.08), Y(-0.35 - 0.65 * u / 0.08), 0, -2.2]; if (u > 0.92) { const k = (1 - u) / 0.08; return [X(-4.8 - 0.5 * k), Y(-0.35 - 0.65 * k), 0, 0.9]; }
        const k = (u - 0.08) / 0.84, s = Math.sin(k * Math.PI), out = Math.min(1, k / 0.12, (1 - k) / 0.12); return [X(-5.3 + 6.6 * s), Y(-1.0 - 2.6 * out), -0.35 * out + 0.05 * Math.sin(k * 40), k < 0.5 ? 0 : Math.PI]; } },
      sfx: [[220, 0.6, 'sine', 0.04, 1], [220, 0.6, 'sine', 0.04, 10.4]], landed: 'Une balade le long de la coque, parmi les poissons : sept bars, ça serre les oreilles !' });
    fxRise(L, sas, -2, -3.6, -0.2, 6, ['#e0f2fe', '#bae6fd'], 0.8, { size: 0.05, spread: 2.5, rate: 0.6 });
    /* ---------- le carré : la table, les couchettes ---------- */
    L.box(2.3, -1.0, 0.6, 0.6, 0.34, '#a16207', { top: '#fde68a' }); L.box(2.7, 2.0, 1.7, 0.6, 0.22, '#1e3a8a', { top: '#93c5fd' }); L.box(2.7, 2.0, 1.7, 0.6, 0.06, '#1e3a8a', { z: 0.7, top: '#bfdbfe', ghost: true }); for (const d of [-0.82, 0.82]) L.box(2.7 + d, 2.0, 0.05, 0.6, 0.84, TOLE2, { ghost: true });
    L.gadget({ id: 'couchettes', x: 2.7, y: 1.25, at: [2.7, 2.0, 1.0], r: 0.5, name: 'Les couchettes', verb: "S'allonger sur", icon: '🛏️', dur: 6,
      text: "Les couchettes superposées. À bord, on dort à tour de rôle : deux marins se partagent chaque couchette, l'un dort pendant que l'autre travaille. L'équipage compte 24 marins.",
      ask: { q: 'Combien de couchettes suffisent ?', answer: 12, hint: 'La moitié de 24.' },
      ride: { dur: 6, pose: 'fly', at: u => { const k = Math.min(1, u / 0.25, (1 - u) / 0.25); return [X(2.7), Y(1.25 + 0.75 * k), 0.26 * k, 0]; } }, landed: 'Zzz… Dix secondes de sieste, et c\'est déjà ton tour de quart.' });
    /* ---------- la salle des machines ---------- */
    L.box(5.6, -1.0, 1.0, 0.8, 0.6, '#475569', { top: '#64748b' }); for (const d of [-0.3, 0, 0.3]) L.cyl(5.6 + d, -1.0, 0.09, 0.2, JAUNE, { z: 0.6, ghost: true, n: 8 });
    const moteur = L.gadget({ id: 'moteur', x: 4.7, y: -1.0, at: [5.6, -1.0, 1.2], r: 0.5, name: 'Le moteur', verb: 'Lancer', icon: '⚙️', toggle: true, dur: 1,
      text: "Le moteur électrique du sous-marin. En plongée, il le pousse à 20 km/h. La base est à 3 heures et demie de route.",
      ask: { q: 'À quelle distance se trouve la base, en kilomètres ?', answer: 70, hint: '3 h : 60 km. Une demi-heure : 10 km.' }, sfx: [[110, 1.5, 'sine', 0.04, 0]], again: 'Le moteur ronronne ou se tait.' });
    for (const [i, d] of [-0.3, 0, 0.3].entries()) L.anim([makeCylPart(0, 0, 0, 0.07, 0.16, 8, '#e5e7eb', '#f8fafc', { closeBottom: true })], t => M4.T(X(5.6 + d), Y(-1.0), 0.72 + (gadgetU(moteur) > 0 ? 0.08 * Math.sin(t * 9 + i * 2.1) : 0)));
    L.box(4.7, 2.1, 0.9, 0.5, 0.7, '#334155', { top: '#475569' }); for (let k = 0; k < 3; k++) L.box(4.4 + k * 0.3, 1.84, 0.2, 0.012, 0.2, ['#4ade80', '#facc15', '#f87171'][k], { z: 0.36, ghost: true });
    /* ---------- le hublot, à l'avant ---------- */
    L.box(-4.9, 2.36, 0.7, 0.06, 0.34, '#38bdf8', { z: 0.1, ghost: true, alpha: 0.8 });
    L.gadget({ id: 'hublot', x: -4.7, y: 1.6, at: [-4.9, 2.3, 0.8], r: 0.5, name: 'Le hublot', verb: 'Regarder par', icon: '🐟', dur: 2,
      text: "Le hublot de l'avant : un banc de 240 sardines argentées passe juste devant. Le phare du sous-marin s'allume : un tiers du banc s'enfuit.",
      ask: { q: 'Combien de sardines restent devant le hublot ?', answer: 160, hint: 'Un tiers de 240, c\'est 80. Il en reste les deux tiers.' }, again: 'Cent soixante sardines te regardent, toi, le drôle de poisson derrière la vitre.' });
    for (let i = 0; i < 7; i++) L.anim([makeBoxPart(-0.09, -0.02, 0, 0.18, 0.04, 0.08, i % 2 ? '#e2e8f0' : '#cbd5e1', '#f8fafc', { includeBottom: true })], t => { const k = ((t * 0.08 + i * 0.137) % 1); return M4.T(X(-6.6 + 13.2 * k), Y(3.4 + 0.5 * Math.sin(i * 2.3)) + 0.15 * Math.sin(t + i), 0.02 + 0.1 * (i % 3)); });
    /* ---------- cinq lampes frontales ---------- */
    [[-2.8, 2.0], [0.2, -2.1], [3.3, 0.9], [4.4, 0.4], [6.3, 0.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'lampe' + i, group: 'lampes', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les lampes frontales' : 'Une lampe frontale', verb: 'Ramasser', icon: '🔦',
        done: 'Cinq lampes de 8 heures d\'autonomie : 40 heures de lumière pour les plongeurs.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.045, 0.04, 8, JAUNE, '#fef9c3', { closeBottom: true })]);
    });
    /* ---------- l'équipage ---------- */
    L.cast(-2.6, -0.9, 'Un matelot', 'marin', "« Hier, nous étions à −35 m ; aujourd'hui, à −80 m. Nous sommes descendus de 45 m. »");
    L.cast(2.4, 0.2, 'Une océanographe', 'exploratrice', "« La fosse la plus profonde : environ −11 000 m. Le sommet de l'Everest : +8 849 m. Près de 20 km d'écart ! »");
    L.cast(4.5, -2.0, 'Un électricien', 'mecano', "« Les batteries sont à 60 %. À 5 % de moins par heure, il nous reste 12 heures de plongée. »");
    L.chase(0, -2, 'Bulle le chapardeur', { col: JAUNE, col2: '#0e7490', boast: 'J\'ai ouvert un hublot pour aérer. Non, je plaisante.' });
    L.spawn(0.3, -0.2);
    L.dress({ on: 'tout', gap: 1.8, mix: [['futs', 2, '#475569', '#f59e0b'], ['bonbonne', 3, '#facc15'], ['tabouret', 2, '#475569'], ['bouee', 1], ['poubelle', 1, '#334155']], n: 8 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le profondimètre', piece: "l'aiguille des profondeurs",
    intro: "Bienvenue à bord du sous-marin ! Un long tube d'acier : le sas à l'avant, le poste de commandement, le carré, les machines à l'arrière. L'origine du repère est au milieu du poste de commandement, 1 carreau = 3 m. Ici, on compte les profondeurs en nombres négatifs. L'aiguille des profondeurs du Compas d'Or a disparu du tableau de bord. Interroge l'équipage, et essaie tout : le périscope, le sas, la barre de plongée !",
    steps: [
      { lvl: '5e', title: 'La commandante', at: [1, -1], who: { id: 'commandantesm', name: 'La commandante', look: 'commandante', off: [0.5, -0.3] },
        clue: "La commandante t'attend au poste de commandement, au point (1 ; −1).",
        hint: "Abscisse 1, ordonnée −1 : un pas vers les abscisses positives, un pas vers les ordonnées négatives.",
        found: "« L'aiguille des profondeurs a disparu : nous naviguons à l'aveugle ! Le sonariste a entendu un drôle de bruit. Son abscisse vaut (−3) + (−1) ; son ordonnée, 5 − 7. »" },
      { lvl: '5e', title: 'Le sonariste', at: [-4, -2], who: { id: 'sonariste', name: 'Le sonariste', look: 'operateur', off: [0.4, 0.5] },
        clue: "Le sonariste. Son abscisse : (−3) + (−1). Son ordonnée : 5 − 7.",
        hint: "(−3) + (−1) = −4. Et 5 − 7 = −2 : on retire plus que ce qu'on a. Le point (−4 ; −2), à l'avant.",
        found: "« Flop, flop, flop : huit bras qui se déplaçaient le long de la coque ! Ça allait vers l'arrière. La mécanicienne : son abscisse vaut −2 − (−7) ; son ordonnée, −3 + 4. »",
        proof: [['pt', [-4, -2], '(−4 ; −2)']] },
      { lvl: '5e', title: 'La mécanicienne', at: [5, 1], who: { id: 'mecaniciennesm', name: 'La mécanicienne', look: 'mecano', off: [0.5, -0.3] },
        clue: "La mécanicienne. Son abscisse : −2 − (−7). Son ordonnée : −3 + 4.",
        hint: "Soustraire −7, c'est ajouter 7 : −2 + 7 = 5. Et −3 + 4 = 1. Le point (5 ; 1), dans la salle des machines.",
        found: "« Il a collé une ventouse sur mon tableau de bord ! Puis il est reparti vers l'avant, et le chat du cuisinier l'a suivi. Le cuisinier est au point (−2 ; 1). »",
        quiz: { q: 'Un plongeur est à −12 m. Il descend encore de 9 m. À quelle profondeur est-il ?', opts: ['−21 m', '−3 m', '21 m', '3 m'], ok: 0, why: 'Descendre de 9 m, c\'est ajouter −9 : −12 + (−9) = −21. Il est à 21 m sous la surface.' },
        proof: [['pt', [5, 1], '(5 ; 1)']] },
      { lvl: '5e', title: 'Le chat du cuisinier', at: [-2, 1], who: { id: 'livr', name: 'Le cuisinier', look: 'cuisinier', off: [-0.5, 0.4] },
        deliver: { item: { name: 'le chat du cuisinier', kind: 'cat', col: '#64748b', col2: '#f8fafc' }, spots: [[3, -2], [-3, -2], [3, 0]],
          wrong: p => `« Ce n'est pas Sardine ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est l'opposé de la mienne, −2, augmenté de 1 ; son ordonnée, c'est la mienne, 1, diminuée de 3. »` },
        clue: "Le cuisinier est au point (−2 ; 1). L'abscisse de son chat est l'opposé de −2, augmenté de 1. Son ordonnée vaut 1 − 3. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "L'opposé de −2 est 2, et 2 + 1 = 3. Puis 1 − 3 = −2. Le point (3 ; −2), dans le carré.",
        found: "« Sardine ! » Il était en (3 ; −2), dans le carré. « Il feule vers le sas… Le voleur : abscisse, −10 + 4 ; ordonnée, −5 − (−5). »",
        proof: [['pt', [-2, 1], ''], ['pt', [3, -2], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [-6, 0], who: { id: 'poulpenegatif', ...THIEF('Le Poulpe Négatif', '#7c3aed', '#f0abfc'), off: [0.3, 0.5] },
        clue: "Le voleur. Son abscisse : −10 + 4. Son ordonnée : −5 − (−5).",
        hint: "−10 + 4 = −6. Soustraire −5, c'est ajouter 5 : −5 + 5 = 0. Le point (−6 ; 0), tout à l'avant.",
        found: "Le Poulpe Négatif, une ventouse collée à la coque ! « Blub… Chez moi, tout est négatif : −200 m, −1 °C. Je voulais savoir si zéro existait vraiment. Tiens, ton aiguille. »",
        proof: [['pt', [-6, 0], '(−6 ; 0)']] }
    ]
  }
};
