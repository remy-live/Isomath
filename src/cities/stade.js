/* Le stade des Records — un vrai stade, sans rues : la piste ovale de 400 m, le terrain au milieu, la tribune, le sautoir, le podium, la buvette.
   Repère : origine dans le coin du stade, 1 carreau = 10 m, coordonnées de 0 à 14 (6e-5e : périmètres, durées, vitesses, moyennes).
   Huit manipulations : tour de piste, sprint, saut en longueur, podium (quatre où l'on est emmené), penalty, tableau d'affichage, buvette, médailles à ramasser.
   Et aussi : la course d'orientation de l'entraîneur, la poursuite de Crampon le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { makeBallPart, makeBlobPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { arcPts, makeLieu, polyAt } from '../world/lieu.js';

const PELOUSE = '#a7d58a', TARTAN = '#c2562b', SABLE = '#ecd9a0';
const CX = 7, CY = 7, DROIT = 2.5, R = 2.8;   /* la piste : deux lignes droites de 2 × DROIT, deux virages de rayon R (au milieu du couloir) */
const ovale = (r, n = 14) => [...Array.from({ length: n + 1 }, (_, k) => { const a = -Math.PI / 2 + k / n * Math.PI; return [CX + DROIT + Math.cos(a) * r, CY + Math.sin(a) * r]; }),
  ...Array.from({ length: n + 1 }, (_, k) => { const a = Math.PI / 2 + k / n * Math.PI; return [CX - DROIT + Math.cos(a) * r, CY + Math.sin(a) * r]; })];
const PISTE = (() => { const p = ovale(R); return [...p, p[0]]; })();

export default {
  id: 'stade',
  label: 'Le stade des Records', icon: '🏟️', meta: '1 carreau = 10 m • origine dans le coin du stade', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('stade', { half: 7, origin: 'coin', ground: PELOUSE, seed: 491, walkers: 9, crowd: ['sportif', 'kid', 'arbitre', 'sportif', 'kid', 'tourist', 'elder', 'sportif', 'kid'] });
    const X = L.X, Y = L.Y;
    /* ---------- la piste, le terrain et ses lignes, l'allée d'entrée ---------- */
    L.rect(6.2, 0, 7.8, 3.0, '#e5dcc3'); L.rect(0.6, 1.4, 13.4, 3.0, '#e5dcc3');
    L.poly(ovale(R + 0.45), TARTAN); L.poly(ovale(R - 0.45), '#7fbf63');
    for (const r of [R - 0.15, R + 0.15]) L.path([...ovale(r), ovale(r)[0]], 0.03, '#f8fafc');
    L.line(CX, CY - 1.4, CX, CY + 1.4, '#f8fafc', 0.04); L.ring(CX, CY, 0.5, 0.54, '#f8fafc');
    for (const [a, b, c, d] of [[CX - 2.2, CY - 1.4, CX + 2.2, CY - 1.4], [CX - 2.2, CY + 1.4, CX + 2.2, CY + 1.4], [CX - 2.2, CY - 1.4, CX - 2.2, CY + 1.4], [CX + 2.2, CY - 1.4, CX + 2.2, CY + 1.4]]) L.line(a, b, c, d, '#f8fafc', 0.04);
    for (const s of [-1, 1]) { for (const d of [-0.4, 0.4]) L.cyl(CX + s * 2.2, CY + d, 0.025, 0.36, '#f8fafc'); L.rod([CX + s * 2.2, CY - 0.4, 0.36], [CX + s * 2.2, CY + 0.4, 0.36], 0.02, '#f8fafc'); }
    L.poi('La piste', CX, CY - R, 0.5, 'La piste d\'athlétisme : 400 m au couloir intérieur.'); L.poi('Le terrain', CX, CY + 0.9, 0.5, 'Le terrain central : deux buts, un rond central.');
    /* ---------- la tribune (trois gradins), le tableau d'affichage ---------- */
    for (let k = 0; k < 3; k++) L.box(7, 11.7 + k * 0.5, 8, 0.5, 0.2 + k * 0.22, ['#1d4ed8', '#2563eb', '#3b82f6'][k], { top: '#bfdbfe' });
    /* les sièges : une rangée de coques par gradin ; trente spectateurs (un quart des places), chacun un buste et une tête ronde, certains avec une écharpe */
    for (let g = 0; g < 3; g++) for (let k = 0; k < 20; k++) C.parts.push(makeBlobPart(X(3.2 + k * 0.4), Y(11.74 + g * 0.5), 0.215 + g * 0.22, 0.13, 0.1, 0.02, 6, 2, '#e0e7ff'));
    for (let k = 0; k < 30; k++) { const g = k % 3, x = 3.2 + ((k * 7) % 20) * 0.4, y = 11.74 + g * 0.5, z = 0.2 + g * 0.22, col = ['#f59e0b', '#ef4444', '#22c55e', '#f8fafc', '#a855f7'][k % 5];
      C.parts.push(makeCylPart(X(x), Y(y), z + 0.02, 0.06, 0.13, 7, col, col, { smooth: true }), makeBallPart(X(x), Y(y), z + 0.2, 0.055, 7, 4, ['#f2c9a0', '#c98d5e', '#8d5a3b'][k % 3]), ...(k % 4 === 0 ? [makeCylPart(X(x), Y(y), z + 0.135, 0.066, 0.025, 7, '#facc15', '#facc15', { smooth: true, closeBottom: true })] : [])); }
    L.poi('La tribune', 7, 12.2, 1.0, 'La tribune : 3 gradins de 40 places.');
    L.box(12.6, 11.4, 1.3, 0.14, 0.8, '#111827', { z: 0.5, top: '#f59e0b', ghost: true }); for (const d of [-0.5, 0.5]) L.cyl(12.6 + d, 11.4, 0.04, 0.5, '#475569');
    L.gadget({ id: 'tableau', x: 12.6, y: 10.7, at: [12.6, 11.4, 1.6], r: 0.5, name: "Le tableau d'affichage", verb: 'Lire', icon: '📟', dur: 1.5,
      text: "Le tableau d'affichage donne les trois essais d'une sauteuse en longueur : 4,20 m, 4,50 m et 4,80 m.",
      ask: { q: 'Quelle est la moyenne de ses trois sauts, en centimètres ?', answer: 450, hint: 'Additionne : 420 + 450 + 480 = 1 350 cm. Divise par 3.' }, again: 'Moyenne : 4,50 m. Record du stade : 5,10 m.' });
    /* ---------- le tour de piste et le sprint ---------- */
    const tourAt = u => { const q = polyAt(PISTE, u < 0.06 ? 0 : u > 0.94 ? 1 : (u - 0.06) / 0.88), on = Math.min(1, u / 0.06, (1 - u) / 0.06); return [q[0], q[1] - 0.75 * (1 - on), q[2]]; };
    L.gadget({ id: 'tour', x: PISTE[0][0], y: PISTE[0][1] - 0.75, at: [PISTE[0][0], PISTE[0][1], 0.9], r: 0.5, name: 'Le tour de piste', verb: 'Courir', icon: '🏃', dur: 11,
      text: "Un tour de piste : 400 m. Une championne le court en 50 secondes ; toi, tu vises 1 minute 20.",
      ask: { q: 'En 1 minute 20, quelle est ta vitesse, en mètres par seconde ?', answer: 5, hint: '1 min 20 s = 80 secondes. 400 ÷ 80.' },
      ride: { dur: 11, ease: false, at: u => { const q = tourAt(u); return [X(q[0]), Y(q[1]), 0, u < 0.06 ? 1.57 : u > 0.94 ? -1.57 : q[2]]; }, walk: () => 1 }, landed: 'Quatre cents mètres ! À 5 mètres par seconde, un tour en 80 secondes.' });
    L.line(CX - DROIT, CY - R - 0.45, CX - DROIT, CY - R + 0.45, '#f8fafc', 0.06); L.line(CX + DROIT, CY - R - 0.45, CX + DROIT, CY - R + 0.45, '#f8fafc', 0.06);
    L.gadget({ id: 'sprint', x: CX - DROIT - 0.2, y: CY - R - 0.95, at: [CX - DROIT, CY - R, 0.9], r: 0.45, name: 'La ligne droite', verb: 'Sprinter sur', icon: '⚡', dur: 4,
      text: "La ligne droite du stade : 50 m entre les deux traits blancs. Le record de l'école est de 8 secondes.",
      ask: { q: 'À cette vitesse, combien de secondes faudrait-il pour 100 m ?', answer: 16, hint: '100 m, c\'est deux fois 50 m : deux fois plus de temps.' },
      ride: { dur: 4, ease: false, at: u => { const on = Math.min(1, u / 0.12, (1 - u) / 0.12), k = Math.min(1, Math.max(0, (u - 0.12) / 0.76)); return [X(CX - DROIT - 0.2 + (2 * DROIT + 0.4) * k), Y(CY - R - 0.95 + 0.95 * on), 0, 0]; }, walk: () => 1 }, landed: 'Cinquante mètres avalés ! Tu reviendras en marchant.' });
    /* ---------- le sautoir en longueur ---------- */
    L.rect(1.0, 2.0, 4.0, 2.5, TARTAN); L.rect(4.0, 1.75, 5.6, 2.75, SABLE); L.line(3.9, 2.0, 3.9, 2.5, '#f8fafc', 0.08);
    const saut = L.gadget({ id: 'saut', x: 1.2, y: 2.25, at: [4.8, 2.25, 0.8], r: 0.5, name: 'Le sautoir en longueur', verb: 'Sauter au', icon: '🤸', dur: 4.5,
      text: "Le sautoir : 30 m d'élan, une planche d'appel, un bac à sable. Ton saut : 3,85 m. Le record de la classe : 4,10 m.",
      ask: { q: 'Combien de centimètres te manque-t-il pour égaler le record ?', answer: 25, hint: '4,10 m = 410 cm et 3,85 m = 385 cm.' },
      ride: { dur: 4.5, ease: false, pose: 'fly', pts: [[1.2, 2.25, 0], [3.9, 2.25, 0], ...arcPts([3.9, 2.25, 0], [5.0, 2.25, 0], 0.55, 8), [5.9, 2.25, 0]], walk: u => (u < 0.6 ? 1 : 0) }, landed: '3,85 m ! Encore 25 cm et tu tiens le record.' });
    fxSpray(L, saut, 5.0, 2.25, 0.02, 8, ['#ecd9a0', '#f5e9bf'], 0.4, 0.3, { rate: 1.2 });
    /* ---------- le podium ---------- */
    [[0, 0.42, '#facc15'], [-0.5, 0.28, '#cbd5e1'], [0.5, 0.18, '#d97706']].forEach(([d, hgt, col]) => L.box(12.6 + d, 5.2, 0.5, 0.5, hgt, '#f8fafc', { top: col }));
    L.gadget({ id: 'podium', x: 12.6, y: 4.55, at: [12.6, 5.2, 1.2], r: 0.5, name: 'Le podium', verb: 'Monter sur', icon: '🥇', dur: 4,
      text: "Le podium des champions. Aux derniers jeux du collège, les trois premières ont marqué 12, 9 et 6 points pour leur classe.",
      ask: { q: 'Combien de points cela fait-il en tout ?', answer: 27, hint: '12 + 9 + 6.' },
      ride: { dur: 4, ease: false, pose: 'cheer', at: u => { const k = Math.min(1, u / 0.25, (1 - u) / 0.25); return [X(12.6), Y(4.55 + 0.65 * k), 0.42 * k, -1.57]; } }, sfx: [[523, 0.2, 'triangle', 0.06, 0.8], [659, 0.2, 'triangle', 0.06, 1.0], [784, 0.5, 'triangle', 0.06, 1.2]], landed: 'Sur la plus haute marche ! Vingt-sept points pour la classe.' });
    /* ---------- le penalty ---------- */
    const penalty = L.gadget({ id: 'penalty', x: CX + 1.1, y: CY, at: [CX + 2.2, CY, 0.9], r: 0.45, name: 'Le point de penalty', verb: 'Tirer depuis', icon: '⚽', dur: 2,
      text: "Le point de penalty, à 11 m du but. Cette saison, l'avant-centre a tiré 20 penalties et en a marqué 15.",
      ask: { q: 'Quel pourcentage de ses penalties a-t-il marqué ?', answer: 75, hint: '15 sur 20, c\'est trois quarts. Trois quarts, c\'est combien pour cent ?' }, again: 'But ! En pleine lucarne.' });
    fxShow(L, penalty, [makeBallPart(0, 0, 0, 0.07, 8, 6, '#f8fafc', { band: '#1f2937' })], CX + 1.2, CY, 0.08, u => M4.T(Math.min(1, u * 1.6) * 1.1, 0.25 * Math.min(1, u * 1.6), 0.45 * Math.sin(Math.min(1, u * 1.6) * Math.PI) * 0.6));
    /* ---------- la buvette ---------- */
    L.box(2.2, 11.9, 1.3, 0.8, 0.6, '#fef3c7', { top: '#dc2626' });
    const buvette = L.gadget({ id: 'buvette', x: 2.2, y: 11.1, at: [2.2, 11.9, 1.0], r: 0.5, name: 'La buvette', verb: 'Commander à', icon: '🥤', dur: 2,
      text: "La buvette du stade. Une gourde d'eau : 1,50 €. Une barre de céréales : 0,80 €.",
      ask: { q: 'Combien coûtent 2 gourdes et 5 barres, en euros ?', answer: 7, hint: '2 × 1,50 = 3 €, et 5 × 0,80 = 4 €.' }, again: 'Une gourde bien fraîche après l\'effort !' });
    fxRise(L, buvette, 2.2, 11.9, 0.65, 3, ['#38bdf8', '#bae6fd'], 0.5, { size: 0.05 });
    /* ---------- cinq médailles perdues ---------- */
    [[0.9, 6.2], [13.0, 8.4], [9.2, 1.0], [5.0, 10.9], [12.8, 1.9]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'medaille' + i, group: 'medailles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les médailles perdues' : 'Une médaille perdue', verb: 'Ramasser', icon: '🏅',
        done: 'Cinq médailles : deux d\'or, deux d\'argent, une de bronze. Deux cinquièmes sont en or.' });
      fxItem(L, q, [makeCylPart(0, 0, 0, 0.06, 0.014, 10, ['#facc15', '#cbd5e1', '#facc15', '#cbd5e1', '#d97706'][i], '#fef3c7', { closeBottom: true }), makeRodPart([0, 0, 0.014], [0, 0.05, 0.1], 0.008, '#dc2626')]);
    });
    /* ---------- les gens du stade ---------- */
    L.cast(8.6, 3.4, 'Une sprinteuse', 'sportif', "« Mon record : 100 m en 12,5 secondes. Cela fait 8 mètres par seconde, presque 29 km/h ! »");
    L.cast(0.9, 7.6, 'Un lanceur de poids', 'sportif', "« Mon poids pèse 4 kg. Je le lance à 9,60 m : douze fois la longueur de mon bras tendu, 0,80 m. »");
    L.cast(5.6, 11.1, 'Une supportrice', 'grandmere', "« Trois gradins de 40 places : 120 places. Aujourd'hui, un quart est occupé : nous sommes 30. »");
    L.cast(13.2, 6.8, 'Un arbitre de touche', 'arbitre', "« Un match dure 2 mi-temps de 45 minutes, avec 15 minutes de pause : 105 minutes en tout. »");
    L.spot(CX, CY, 0.5, '⚽', 'Le rond central', 'Le centre du terrain est au point (7 ; 7) : le milieu du segment qui joint les deux buts.');
    L.course(5.4, 1.2, "L'entraîneur", 'sportif');
    L.chase(10, 2, 'Crampon le chapardeur', { col: '#16a34a', col2: '#14532d', boast: 'J\'ai caché le ballon du match.' });
    L.spawn(7, 0.8);
    L.dress({ mix: [['buisson', 3, '#4f9a4a'], ['massif', 1, '#f8fafc', '#2563eb']], n: 6 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 2, ['#7fb069', '#6aa35a']], ['fleur', 1, ['#f8fafc']], [null, 6, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Faux départ au stade', piece: 'la vis de blocage',
    intro: "Bienvenue au stade des Records ! Pas de rues : une piste de 400 m, un terrain, une tribune. L'origine du repère est dans le coin du stade, et 1 carreau = 10 m. Juste avant la finale, la vis de blocage du Compas d'Or, qui servait à tracer le rond central, a disparu. Interroge les sportifs, et essaie tout : tour de piste, saut en longueur, podium !",
    steps: [
      { lvl: '6e', title: "L'entraîneuse", at: [7, 2], who: { id: 'entraineuse', name: "L'entraîneuse", look: 'sportif', off: [0.55, 0.3] },
        clue: "L'entraîneuse t'attend dans l'allée d'entrée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : avance tout droit depuis l'entrée.",
        found: "« Sans la vis du compas, impossible de retracer le rond central ! Le lanceur de poids a vu quelqu'un filer. Son abscisse : 100 ÷ 50. Son ordonnée : le nombre de tours de 400 m qu'il faut pour courir 2 km. »" },
      { lvl: '6e', title: 'Le lanceur de poids', at: [2, 5], who: { id: 'lanceur', name: 'Le lanceur de poids', look: 'sportif', off: [-0.5, 0.4] },
        clue: "Le lanceur de poids. Son abscisse : 100 ÷ 50. Son ordonnée : le nombre de tours de piste de 400 m dans 2 km.",
        hint: "100 ÷ 50 = 2. Et 2 km = 2 000 m : 2 000 ÷ 400 = 5 tours. Le point (2 ; 5).",
        found: "« Quelqu'un a traversé le terrain en courant, à quatre pattes ! L'arbitre était au rond central : c'est le milieu du segment qui joint les deux buts, (4,8 ; 7) et (9,2 ; 7). »",
        quiz: { q: 'Combien de tours de piste de 400 m faut-il courir pour faire 3 km ?', opts: ['7,5', '12', '75', '8'], ok: 0, why: '3 km = 3 000 m, et 3 000 ÷ 400 = 7,5 tours.' },
        proof: [['pt', [2, 5], '(2 ; 5)']] },
      { lvl: '6e', title: "L'arbitre", at: [7, 7], who: { id: 'arbitre', name: "L'arbitre", look: 'arbitre', off: [0.3, -0.6] },
        clue: "L'arbitre est au rond central : le milieu du segment qui joint les deux buts, (4,8 ; 7) et (9,2 ; 7).",
        hint: "Même ordonnée, 7. Pour l'abscisse : à mi-chemin entre 4,8 et 9,2, c'est (4,8 + 9,2) ÷ 2 = 7.",
        found: "« (4,8 + 9,2) ÷ 2 = 7 : te voilà au centre. Le fuyard a filé vers le virage ! La soigneuse cherche son chien depuis : elle est au point (12 ; 9). »",
        proof: [['seg', [4.8, 7], [9.2, 7], 1], ['pt', [7, 7], 'milieu']] },
      { lvl: '6e', title: 'Le chien de la soigneuse', at: [12, 9], who: { id: 'livr', name: 'La soigneuse', look: 'veterinaire', off: [0.5, -0.4] },
        deliver: { item: { name: 'le chien de la soigneuse', kind: 'dog', col: '#f5f5f4', col2: '#b45309' }, spots: [[2, 9], [4, 9], [2, 3]],
          wrong: p => `« Ce n'est pas Chrono ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 9, et son abscisse est la mienne divisée par 6. »` },
        clue: "La soigneuse est au point (12 ; 9). Son chien a la même ordonnée qu'elle, et son abscisse est celle de la soigneuse divisée par 6. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "12 ÷ 6 = 2, même ordonnée 9 : le point (2 ; 9), de l'autre côté de la piste.",
        found: "« Chrono ! » Il était en (2 ; 9). « Il tire vers le podium… Le voleur y est sûrement. Son abscisse : la longueur de 3 tours de piste, en centaines de mètres. Son ordonnée : le nombre de marches d'un podium. »",
        proof: [['seg', [12, 9], [2, 9], 1], ['pt', [12, 9], ''], ['pt', [2, 9], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [12, 3], who: { id: 'lievrechrono', ...THIEF('Le Lièvre Chrono', '#a16207', '#fef3c7'), off: [0.5, 0.3] },
        clue: "Le voleur. Son abscisse : la longueur de 3 tours de piste de 400 m, comptée en centaines de mètres. Son ordonnée : le nombre de marches d'un podium.",
        hint: "3 × 400 m = 1 200 m, soit 12 centaines de mètres. Un podium a 3 marches. Le point (12 ; 3).",
        found: "Le Lièvre Chrono, caché non loin du podium ! « Zut… 12 et 3. Je voulais visser ma médaille au mur. Tiens, ta vis. »",
        proof: [['pt', [12, 3], '(12 ; 3)']] }
    ]
  }
};
