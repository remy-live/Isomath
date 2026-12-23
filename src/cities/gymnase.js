/* Le gymnase — un vrai intérieur, vu sans plafond : le terrain et ses lignes, le mur d'escalade, le trampoline, la poutre, la corde à grimper, les espaliers.
   Repère : l'origine O est au centre du terrain ; 1 carreau = 3 m ; coordonnées de −7 à 7 (5e : nombres relatifs, fractions d'une quantité, proportionnalité, durées).
   Huit manipulations : le mur d'escalade, le trampoline, la poutre, la corde à grimper, la course navette (cinq où l'on est emmené), le panier de basket,
   le tableau de score ; et les volants à ramasser. Et aussi : la poursuite de Dribble le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeConePart, makeCylPart } from '../geom/primitives.js';
import { fxItem, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f1f5f9', top: '#94a3b8' }, PARQUET = '#e0b87e', TERRAIN = '#d99a52', LIGNE = '#f8fafc', TAPIS = '#2563eb';
const PRISES = ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6', '#fb923c'];

export default {
  id: 'gymnase',
  label: 'Le gymnase', icon: '🤸', meta: '1 carreau = 3 m • origine au centre du terrain', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('gymnase', { half: 7, salle: true, bg: '#1f2937', seed: 617, walkers: 7, crowd: ['sportif', 'kid', 'arbitre', 'sportif', 'kid', 'jogger', 'kid'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sol, les murs, le terrain et ses lignes ---------- */
    L.rect(-7, -7, 7, 7, PARQUET); L.rect(-4.5, -3, 4.5, 3, TERRAIN);
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7]]) L.wall(x0, y0, x1, y1, MUR);
    for (const [a, b, c, d] of [[-4.5, -3, 4.5, -3], [4.5, -3, 4.5, 3], [4.5, 3, -4.5, 3], [-4.5, 3, -4.5, -3], [0, -3, 0, 3]]) L.line(a, b, c, d, LIGNE, 0.06);
    L.ring(0, 0, 0.85, 0.91, LIGNE, 30); for (const s of [-1, 1]) { L.line(s * 4.5, -1, s * 3.1, -1, LIGNE, 0.05); L.line(s * 3.1, -1, s * 3.1, 1, LIGNE, 0.05); L.line(s * 3.1, 1, s * 4.5, 1, LIGNE, 0.05); }
    L.poi('Le terrain', 0, 0.4, 0.4, 'Le terrain : 27 m de long, 18 m de large. L\'origine du repère est au centre du rond central.');
    /* ---------- le panier de basket ---------- */
    L.cyl(4.95, 0, 0.05, 1.5, '#475569'); L.rod([4.95, 0, 1.45], [4.6, 0, 1.45], 0.025, '#475569'); L.box(4.6, 0, 0.04, 0.7, 0.45, LIGNE, { z: 1.3, ghost: true }); L.cyl(4.4, 0, 0.14, 0.02, '#ea580c', { z: 1.3, ghost: true, n: 12 });
    L.cyl(-4.95, 0, 0.05, 1.5, '#475569'); L.rod([-4.95, 0, 1.45], [-4.6, 0, 1.45], 0.025, '#475569'); L.box(-4.6, 0, 0.04, 0.7, 0.45, LIGNE, { z: 1.3, ghost: true }); L.cyl(-4.4, 0, 0.14, 0.02, '#ea580c', { z: 1.3, ghost: true, n: 12 });
    const panier = L.gadget({ id: 'panier', x: 2.6, y: 0, at: [4.4, 0, 1.7], r: 0.6, name: 'Le panier de basket', verb: 'Tirer au', icon: '🏀', dur: 2.6,
      text: "La ligne des lancers francs. Pour entrer dans l'équipe du collège, il faut réussir trois tirs sur quatre. L'entraîneur te fait tirer 20 fois.",
      ask: { q: 'Combien de paniers dois-tu marquer, au moins ?', answer: 15, hint: 'Les trois quarts de 20 : un quart, c\'est 5 ; trois quarts, c\'est 15.' }, sfx: [[220, 0.08, 'triangle', 0.06, 0], [160, 0.1, 'triangle', 0.06, 1.5]], again: 'Tchac ! Sans toucher l\'arceau.' });
    fxShow(L, panier, [makeBallPart(0, 0, 0, 0.11, 8, 6, '#ea580c')], 2.7, 0, 0.8, u => { const k = Math.min(1, u * 1.5), f = Math.max(0, (u - 0.67) / 0.33); return M4.T(1.7 * k, 0, 0.5 * k + 2.2 * k * (1 - k) - 1.2 * f); });
    /* ---------- le tableau de score ---------- */
    L.box(0, 6.9, 1.6, 0.04, 0.6, '#0f172a', { z: 0.5, ghost: true }); L.box(-0.45, 6.87, 0.4, 0.012, 0.3, '#2563eb', { z: 0.65, ghost: true }); L.box(0.45, 6.87, 0.4, 0.012, 0.3, '#dc2626', { z: 0.65, ghost: true });
    L.gadget({ id: 'score', x: 0, y: 6.2, at: [0, 6.9, 1.3], r: 0.5, name: 'Le tableau de score', verb: 'Lire', icon: '🔢', dur: 1.5,
      text: "Le tableau de score du match de basket. Les Bleus ont marqué 12 paniers à 2 points et 5 paniers à 3 points. Les Rouges ont 45 points.",
      ask: [{ q: 'Combien de points ont les Bleus ?', answer: 39, hint: '12 × 2 = 24 et 5 × 3 = 15.' }, { q: 'De combien de points les Rouges mènent-ils ?', answer: 6, hint: '45 − 39.' }], again: 'Bleus 39, Rouges 45 : il reste deux paniers à 3 points pour égaliser.' });
    /* ---------- le mur d'escalade ---------- */
    L.box(6.8, 1.0, 0.3, 4.0, 2.2, '#a8a29e', { top: '#78716c' }); for (let k = 0; k < 26; k++) L.box(6.64, -0.8 + (k * 0.37) % 3.6, 0.06, 0.1, 0.08, PRISES[k % 6], { z: 0.15 + ((k * 0.53) % 1.95), ghost: true });
    L.rect(5.4, -1.0, 6.65, 3.0, TAPIS); L.poi("Le mur d'escalade", 6.6, 1.0, 2.5, "Le mur d'escalade : 9 m de haut, des prises de toutes les couleurs.");
    L.gadget({ id: 'escalade', x: 5.9, y: 1.0, at: [6.6, 1.0, 1.4], r: 0.6, name: "Le mur d'escalade", verb: 'Grimper sur', icon: '🧗', dur: 9,
      text: "Le mur d'escalade mesure 9 m de haut. Aujourd'hui, la voie jaune s'arrête aux deux tiers du mur.",
      ask: { q: 'À quelle hauteur s\'arrête la voie jaune, en mètres ?', answer: 6, hint: 'Un tiers de 9 m, c\'est 3 m. Deux tiers : 6 m.' },
      ride: { dur: 9, pose: 'hang', at: u => { const k = Math.min(1, u / 0.42, (1 - u) / 0.42); return [X(5.9 + 0.5 * Math.min(1, k * 4)), Y(1.0 + 0.5 * Math.sin(u * 9) * k), 1.5 * k, 0]; } }, landed: 'Six mètres de grimpe, et une descente en rappel. Les bras brûlent un peu !' });
    /* ---------- le trampoline ---------- */
    L.cyl(-2.5, 5.3, 0.75, 0.22, '#1f2937', { top: '#0ea5e9', n: 18 });
    L.poi('Le trampoline', -2.5, 5.3, 0.6, 'Le trampoline : un mètre de rebond, au moins.'); L.poi('La poutre', 2.0, 5.4, 0.8, 'La poutre : 5 m de long, 10 cm de large.');
    L.gadget({ id: 'trampoline', x: -2.5, y: 4.2, at: [-2.5, 5.3, 0.9], r: 0.55, name: 'Le trampoline', verb: 'Sauter sur', icon: '🤸', dur: 7,
      text: "Le trampoline. Un gymnaste régulier y fait 15 sauts en 30 secondes.",
      ask: { q: 'À ce rythme, combien de sauts fait-il en 2 minutes ?', answer: 60, hint: '2 minutes, c\'est 120 secondes : 4 fois 30 secondes.' },
      ride: { dur: 7, ease: false, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12); return [X(-2.5), Y(5.3 - 1.1 * (1 - on)), 0.22 * on + 1.1 * Math.abs(Math.sin(u * 7 * Math.PI)) * on, u * TAU * 3]; } },
      sfx: [0.6, 1.6, 2.6, 3.6, 4.6, 5.6].map(t => [140, 0.12, 'sine', 0.06, t]), landed: 'Boing, boing, boing ! Sept sauts, dont un presque salto.' });
    /* ---------- la poutre ---------- */
    L.box(2.0, 5.4, 3.0, 0.14, 0.08, '#d6b98c', { z: 0.42, ghost: true }); for (const x of [0.7, 3.3]) L.box(x, 5.4, 0.1, 0.4, 0.42, '#64748b', { ghost: true });
    L.rect(0.2, 4.8, 3.8, 6.0, TAPIS); L.solidRect(2.0, 5.4, 3.0, 0.3);
    L.gadget({ id: 'poutre', x: 0.1, y: 5.4, at: [2.0, 5.4, 1.0], r: 0.6, name: 'La poutre', verb: 'Traverser', icon: '🤸', dur: 8,
      text: "La poutre de gymnastique : 5 m de long, 10 cm de large. Tu la traverses à petits pas de 25 cm.",
      ask: { q: 'Combien de pas faut-il pour la traverser ?', answer: 20, hint: '5 m = 500 cm, et 500 ÷ 25 = 20.' },
      ride: { dur: 8, ease: false, walk: () => 0.35, at: u => { const k = Math.min(1, Math.max(0, (u - 0.1) / 0.8)), on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(0.1 + 0.4 * Math.min(1, u / 0.1) + 3.0 * k + 0.4 * Math.max(0, (u - 0.9) / 0.1)), Y(5.4 + 0.04 * Math.sin(u * 30) * on), 0.5 * on, 0]; } }, landed: 'Vingt petits pas, les bras en balancier, sans tomber !' });
    /* ---------- la corde à grimper, les espaliers ---------- */
    L.rod([-6.0, 0.5, 0], [-6.0, 0.5, 2.3], 0.03, '#d6b98c'); for (let k = 1; k <= 8; k++) L.box(-6.0, 0.5, 0.09, 0.09, 0.05, '#a16207', { z: k * 0.26, ghost: true }); L.rect(-6.6, -0.1, -5.4, 1.1, TAPIS);
    L.gadget({ id: 'corde', x: -5.3, y: 0.5, at: [-6.0, 0.5, 1.4], r: 0.5, name: 'La corde à grimper', verb: 'Grimper à', icon: '🪢', dur: 8,
      text: "La corde à nœuds mesure 6 m. Elle a un nœud tous les 75 cm, le premier à 75 cm du sol et le dernier tout en haut.",
      ask: { q: 'Combien de nœuds compte-t-elle ?', answer: 8, hint: '6 m = 600 cm, et 600 ÷ 75 = 8.' },
      ride: { dur: 8, pose: 'hang', at: u => { const k = Math.min(1, u / 0.42, (1 - u) / 0.42); return [X(-5.3 - 0.55 * Math.min(1, k * 4)), Y(0.5), 1.7 * k, Math.PI]; } }, landed: 'Huit nœuds à la force des bras, et la cloche du plafond a sonné.' });
    L.box(-6.86, 3.6, 0.08, 2.4, 1.6, '#d6b98c', { top: '#a16207', ghost: true }); for (let k = 1; k < 9; k++) L.rod([-6.8, 2.4, k * 0.18], [-6.8, 4.8, k * 0.18], 0.014, '#a16207');
    /* ---------- la course navette ---------- */
    for (const x of [-5, 5]) for (const d of [-0.3, 0.3]) L.put([makeConePart(0, 0, 0, 0.07, 0.2, 8, '#f97316', { closeBottom: true })], x, -4.4 + d);
    L.line(-5, -4.4, 5, -4.4, '#fde047', 0.04);
    L.gadget({ id: 'navette', x: -5.6, y: -4.4, at: [-5, -4.4, 0.7], r: 0.55, name: 'La course navette', verb: 'Courir', icon: '🏃', dur: 8,
      text: "La course navette : deux rangées de plots séparées de 30 m. Un aller et retour, c'est donc 60 m. Le test du jour : 10 allers et retours.",
      ask: { q: 'Quelle distance court-on pendant le test, en mètres ?', answer: 600, hint: '10 × 60.' },
      ride: { dur: 8, ease: false, walk: () => 1.4, at: u => { const k = Math.min(1, Math.max(0, (u - 0.04) / 0.92)), a = Math.abs(((k * 4) % 2) - 1); return [X(-5.6 + 0.6 * Math.min(1, u / 0.04) * Math.min(1, (1 - u) / 0.04) + 10 * (1 - a)), Y(-4.4), 0, (k * 4) % 2 < 1 ? 0 : Math.PI]; } },
      sfx: [[1500, 0.25, 'square', 0.04, 0]], landed: 'Deux allers et retours à fond : plus que huit. Souffle !' });
    /* ---------- bancs, ballons, plinth ---------- */
    L.prop('bench', -3.6, -6.5, 0); L.prop('bench', 3.6, -6.5, 0); L.prop('bench', 6.4, -4.6, 1.57);
    L.box(-5.6, -2.2, 0.6, 1.1, 0.5, '#d6b98c', { top: '#b45309' }); for (const [x, y, col] of [[5.6, 5.9, '#ea580c'], [5.95, 5.6, '#facc15'], [6.2, 6.1, '#f8fafc']]) L.put([makeBallPart(0, 0, 0.11, 0.11, 8, 6, col)], x, y);
    L.solidCirc(5.9, 5.9, 0.4);
    /* ---------- cinq volants de badminton ---------- */
    [[6.3, 4.2], [-6.4, -3.6], [6.4, -3.0], [-4.6, 6.4], [2.2, -6.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'volant' + i, group: 'volants', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les volants perdus' : 'Un volant perdu', verb: 'Ramasser', icon: '🏸',
        done: 'Cinq volants de 5 g : 25 g de plumes, de quoi finir le match de badminton.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.025, 0.03, 6, '#f8fafc', '#dc2626', { closeBottom: true }), makeConePart(0, 0, 0.12, 0.06, -0.07, 8, '#f8fafc', { closeBottom: true })]);
    });
    /* ---------- les gens du gymnase ---------- */
    L.cast(-1.6, -1.8, 'Une basketteuse', 'sportif', "« J'ai réussi 12 lancers francs sur 16 : c'est exactement trois quarts. Juste ce qu'il faut ! »");
    L.cast(3.6, 3.6, 'Un arbitre', 'arbitre', "« Un match de handball : deux mi-temps de 30 minutes et une pause de 10 minutes. Une heure dix en tout. »");
    L.cast(-4.4, 3.4, 'Une jeune gymnaste', 'acrobate', "« Mes notes : 8, puis 9, puis 7. Ma moyenne : 8, pile au milieu ! »");
    L.chase(3, -5, 'Dribble le chapardeur', { col: '#ea580c', col2: '#1f2937', boast: 'J\'ai marqué un panier. Dans le mauvais camp.' });
    L.spawn(0, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['ballon', 4], ['ballon', 2, '#f8fafc', '#dc2626'], ['plot', 4], ['plot', 1, '#facc15'], ['tabouret', 1, '#2563eb'], ['poubelle', 1]], n: 14 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le sifflet du gymnase', piece: 'le sifflet du Compas',
    intro: "Bienvenue au gymnase ! Un terrain, un mur d'escalade, un trampoline, une poutre. L'origine du repère est au centre du rond central, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le sifflet du Compas d'Or, qui donnait le départ de toutes les courses, a disparu du bureau des professeurs. Interroge les sportifs, et essaie tout : grimpe, saute, cours !",
    steps: [
      { lvl: '5e', title: "Le professeur d'EPS", at: [0, -5], who: { id: 'profeps', name: "Le professeur d'EPS", look: 'sportif', off: [0.6, 0.2] },
        clue: "Le professeur d'EPS t'attend à l'entrée, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : sur l'axe des ordonnées, tout près de la porte.",
        found: "« Mon sifflet a disparu ! La gymnaste a vu quelqu'un bondir. Son abscisse vaut −3 + (−2) ; son ordonnée, 7 − 4. »" },
      { lvl: '5e', title: 'La gymnaste', at: [-5, 3], who: { id: 'gymnaste', name: 'La gymnaste', look: 'acrobate', off: [0.5, -0.4] },
        clue: "La gymnaste. Son abscisse : −3 + (−2). Son ordonnée : 7 − 4.",
        hint: "Deux nombres négatifs : on ajoute leurs distances à zéro, et le résultat est négatif : −5. Et 7 − 4 = 3. Le point (−5 ; 3).",
        found: "« Une grande bête qui sautait à pieds joints, plus haut que le trampoline ! Elle est partie vers le mur d'escalade. Le grimpeur : son abscisse vaut les deux tiers de 9 ; son ordonnée, −1 − 1. »",
        proof: [['pt', [-5, 3], '(−5 ; 3)']] },
      { lvl: '5e', title: 'Le grimpeur', at: [6, -2], who: { id: 'grimpeur', name: 'Le grimpeur', look: 'guide', off: [-0.5, -0.3] },
        clue: "Le grimpeur. Son abscisse : les deux tiers de 9. Son ordonnée : −1 − 1.",
        hint: "Un tiers de 9, c'est 3 ; deux tiers, c'est 6. Et −1 − 1 = −2. Le point (6 ; −2).",
        found: "« Elle a sauté par-dessus mon tapis ! Et le chat du gardien l'a suivie. Le gardien est au point (−6 ; −6). »",
        quiz: { q: 'Combien vaut −4 − 3 ?', opts: ['−7', '−1', '1', '7'], ok: 0, why: 'Soustraire 3, c\'est ajouter son opposé : −4 + (−3) = −7. On descend encore de 3 sur la droite graduée.' },
        proof: [['pt', [6, -2], '(6 ; −2)']] },
      { lvl: '5e', title: 'Le chat du gardien', at: [-6, -6], who: { id: 'livr', name: 'Le gardien', look: 'gardien', off: [0.5, 0.4] },
        deliver: { item: { name: 'le chat du gardien', kind: 'cat', col: '#f8fafc', col2: '#ea580c' }, spots: [[5, 6], [-5, 6], [5, -6]],
          wrong: p => `« Ce n'est pas Chrono ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est l'opposé de la mienne, −6, diminué de 1 ; son ordonnée vaut les trois quarts de 8. »` },
        clue: "Le gardien est au point (−6 ; −6). L'abscisse de son chat est l'opposé de −6, diminué de 1. Son ordonnée vaut les trois quarts de 8. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "L'opposé de −6 est 6, et 6 − 1 = 5. Un quart de 8, c'est 2 ; trois quarts, c'est 6. Le point (5 ; 6).",
        found: "« Chrono ! » Il était en (5 ; 6), au pied de la poutre. « Il fixe le coin des espaliers… Le voleur : abscisse, (−2) − 4 ; ordonnée, 3 − (−3). »",
        proof: [['pt', [-6, -6], ''], ['pt', [5, 6], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [-6, 6], who: { id: 'kangourourelatif', ...THIEF('Le Kangourou Relatif', '#b45309', '#fde68a'), off: [0.5, -0.3] },
        clue: "Le voleur. Son abscisse : (−2) − 4. Son ordonnée : 3 − (−3).",
        hint: "(−2) − 4 = −6. Soustraire −3, c'est ajouter 3 : 3 + 3 = 6. Le point (−6 ; 6).",
        found: "Le Kangourou Relatif, le sifflet dans la poche ! « Je voulais siffler le départ de mes sauts. Un bond en avant, +3 ; un bond en arrière, −3 : je n'avance pas. Tiens, ton sifflet. »",
        proof: [['pt', [-6, 6], '(−6 ; 6)']] }
    ]
  }
};
