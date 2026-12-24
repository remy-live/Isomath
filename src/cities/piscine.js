/* La piscine — un vrai intérieur, vu sans plafond : le grand bassin de 25 m et ses lignes d'eau, le toboggan, le bain à bulles, la pataugeoire,
   les douches et les casiers. Repère : origine dans le coin du bâtiment, 1 carreau = 2,5 m, coordonnées de 0 à 14
   (6e : longueurs et multiples de 2,5, durées, volume du pavé droit, contenances).
   Huit manipulations : la longueur de bassin (on nage), le toboggan, la chaise du maître-nageur (trois où l'on est emmené), le bain à bulles, les douches,
   le chronomètre mural, le panneau du bassin, les casiers ; et les anneaux lestés à ramasser. Et aussi : la poursuite de Bouchon le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#e0f2fe', top: '#7dd3fc' }, PLAGE = '#f3ead8', EAU = '#38bdf8', BLANC = '#f8fafc';
const B = [2, 5.5, 12, 9.5];   /* le grand bassin : 10 carreaux sur 4, soit 25 m sur 10 m */
const TOB = [12.2, 12.2], RT = 0.9, HT = 1.8;
/* la descente du toboggan : un tour un quart de spirale autour de la tour, puis la chute dans le bassin, et la sortie par l'échelle */
const GLISSE = [...Array.from({ length: 17 }, (_, i) => { const a = -i / 16 * 2.5 * Math.PI; return [TOB[0] + Math.cos(a) * RT, TOB[1] + Math.sin(a) * RT, HT - 1.5 * i / 16]; }), [12.0, 10.4, 0.16], [11.7, 9.2, -0.12], [11.2, 9.1, -0.12], [11.2, 10.1, 0]];
const le = (P, k) => { const f = Math.min(P.length - 1.001, Math.max(0, k) * (P.length - 1)), i = Math.floor(f), u = f - i, a = P[i], b = P[i + 1]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; };

export default {
  id: 'piscine',
  label: 'La piscine', icon: '🏊', meta: '1 carreau = 2,5 m • origine dans le coin du bâtiment', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('piscine', { half: 7, origin: 'coin', salle: true, bg: '#0c4a6e', seed: 613, walkers: 6, crowd: ['nageur', 'surfeuse', 'kid', 'nageur', 'kid', 'vacancier'] });
    const X = L.X, Y = L.Y;
    /* ---------- le sol, les murs, le grand bassin et ses lignes d'eau ---------- */
    L.rect(0, 0, 14, 14, PLAGE); L.rect(B[0] - 0.3, B[1] - 0.3, B[2] + 0.3, B[3] + 0.3, '#cfe8f3');
    for (const [x0, y0, x1, y1] of [[0, 0, 6.2, 0], [7.8, 0, 14, 0], [0, 14, 14, 14], [0, 0, 0, 14], [14, 0, 14, 14]]) L.wall(x0, y0, x1, y1, MUR);
    L.pool(B[0], B[1], B[2], B[3], EAU);
    for (const y of [6.5, 7.5, 8.5]) for (let k = 0; k < 10; k++) L.rod([B[0] + k, y, 0.025], [B[0] + k + 1, y, 0.025], 0.02, k % 2 ? '#ef4444' : BLANC);
    for (const y of [6, 7, 8, 9]) for (const x of [B[0] - 0.16, B[2] + 0.16]) L.box(x, y, 0.3, 0.4, 0.16, BLANC, { top: '#0ea5e9', ghost: true });
    L.poi('Le grand bassin', 7, 7.5, 0.5, 'Le grand bassin : 25 m de long, 10 m de large, quatre lignes d\'eau.');
    /* ---------- nager une longueur ---------- */
    const nage = () => (GAD.ride === longueur ? Math.sin(Math.min(1, Math.max(0, (longueur.t / longueur.ride.dur - 0.08) / 0.84)) * Math.PI) : 0);
    const longueur = L.gadget({ id: 'longueur', x: 1.4, y: 6.0, at: [2.4, 6.0, 0.6], r: 0.55, name: "La ligne d'eau n° 1", verb: 'Nager dans', icon: '🏊', dur: 12,
      text: "La ligne d'eau n° 1 : le bassin mesure 25 m. À l'entraînement, l'équipe du club enchaîne 8 longueurs sans s'arrêter.",
      ask: { q: 'Quelle distance cela fait-il, en mètres ?', answer: 200, hint: '8 × 25 : 4 longueurs font 100 m.' },
      ride: { dur: 12, ease: false, pose: 'fly', at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), k = nage(); return [X(1.4 + 1.0 * on + 9.2 * k), Y(6.0), -0.16 * on, u < 0.5 ? 0 : Math.PI]; } },
      sfx: [[300, 0.1, 'sine', 0.03, 1], [300, 0.1, 'sine', 0.03, 3], [300, 0.1, 'sine', 0.03, 5], [300, 0.1, 'sine', 0.03, 7], [300, 0.1, 'sine', 0.03, 9]], landed: 'Un aller et un retour : 50 m. Plus que six longueurs !' });
    fxSpray(L, longueur, 7, 6.0, 0.02, 10, ['#e0f2fe', '#bae6fd'], 4.6, 0.12, { dir: 0, fan: 0.1, rate: 0.9 });
    /* ---------- le toboggan ---------- */
    L.cyl(TOB[0], TOB[1], 0.34, HT, '#f59e0b', { top: '#fbbf24', n: 12 }); L.cyl(TOB[0], TOB[1], 0.6, 0.06, '#fbbf24', { z: HT, ghost: true, n: 12 });
    for (let i = 0; i < GLISSE.length - 3; i++) { const a = GLISSE[i], b = GLISSE[i + 1]; L.rod([a[0], a[1], Math.max(0.02, a[2])], [b[0], b[1], Math.max(0.02, b[2])], 0.09, i % 2 ? '#0ea5e9' : '#38bdf8'); }
    for (let k = 1; k < 9; k++) L.rod([TOB[0] + 1.02, TOB[1] - 0.14, k * 0.2], [TOB[0] + 1.02, TOB[1] + 0.14, k * 0.2], 0.012, '#94a3b8'); for (const d of [-0.14, 0.14]) L.rod([TOB[0] + 1.04, TOB[1] + d, 0], [TOB[0] + 0.98, TOB[1] + d, HT], 0.016, '#94a3b8');
    L.poi('Le toboggan', TOB[0], TOB[1], 2.2, 'Le toboggan : un tour un quart de spirale, et plouf dans le grand bassin.');
    const toboggan = L.gadget({ id: 'toboggan', x: 13.45, y: TOB[1], at: [TOB[0], TOB[1], 2.0], r: 0.6, name: 'Le toboggan', verb: 'Dévaler', icon: '🎢', dur: 9,
      text: "Le grand toboggan bleu. Sa glissière mesure 18 m, et l'on y descend à 3 mètres par seconde.",
      ask: { q: 'Combien de secondes dure la descente ?', answer: 6, hint: '18 ÷ 3.' },
      ride: { dur: 9, ease: false, pose: 'fly', walk: u => (u < 0.3 ? 0.5 : 0), at: u => { if (u < 0.3) { const k = u / 0.3; return [X(13.45 - 0.35 * k), Y(TOB[1]), HT * k, Math.PI]; } const q = le(GLISSE, (u - 0.3) / 0.7); return [X(q[0]), Y(q[1]), q[2] + 0.08, q[3]]; } },
      sfx: [[500, 0.4, 'sine', 0.04, 2.6], [200, 0.3, 'sawtooth', 0.05, 7.0]], landed: 'Plouf ! Dix-huit mètres de glissade en six secondes.' });
    fxSpray(L, toboggan, 11.7, 9.2, 0.02, 12, ['#e0f2fe', '#bae6fd', BLANC], 0.6, 0.5, { rate: 1.4 });
    /* ---------- la chaise du maître-nageur ---------- */
    for (const [dx, dy] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) L.rod([13.0 + dx * 1.4, 7.5 + dy * 1.4, 0], [13.0 + dx, 7.5 + dy, 1.2], 0.02, BLANC);
    L.box(13.0, 7.5, 0.5, 0.5, 0.05, '#ef4444', { z: 1.2, ghost: true }); L.solidCirc(13.0, 7.5, 0.3);
    L.gadget({ id: 'chaise', x: 13.0, y: 6.75, at: [13.0, 7.5, 1.6], r: 0.5, name: 'La chaise du maître-nageur', verb: 'Grimper sur', icon: '💺', dur: 6,
      text: "La chaise haute du maître-nageur : de là-haut, on voit tout le bassin, 25 m de long sur 10 m de large.",
      ask: { q: 'Quelle distance parcourt-on en faisant le tour du bassin, en mètres ?', answer: 70, hint: 'Le périmètre du rectangle : 2 × (25 + 10).' },
      ride: { dur: 6, pose: 'cheer', at: u => { const k = Math.min(1, u / 0.3, (1 - u) / 0.3); return [X(13.0), Y(6.75 + 0.75 * Math.min(1, k * 2)), 1.25 * k, Math.PI]; } }, landed: 'Rien à signaler : personne ne court au bord du bassin.' });
    /* ---------- le bain à bulles, la pataugeoire ---------- */
    L.rect(4.95, 11.65, 6.05, 12.75, '#cfe8f3'); L.pool(5.1, 11.8, 5.9, 12.6, '#5eead4');
    const bulles = L.gadget({ id: 'bulles', x: 5.5, y: 11.2, at: [5.5, 12.2, 0.6], r: 0.5, name: 'Le bain à bulles', verb: 'Mettre en route', icon: '💦', toggle: true, dur: 1,
      text: "Le bain à bulles : un petit bassin carré de 2 m de côté, rempli sur 0,50 m de hauteur d'une eau à 34 °C.",
      ask: [{ q: 'Quel volume d\'eau contient-il, en mètres cubes ?', answer: 2, hint: '2 × 2 × 0,5.' }, { q: 'Combien de litres cela fait-il ?', answer: 2000, hint: '1 m³, c\'est 1 000 litres.' }], again: 'Les bulles démarrent ou s\'arrêtent : glouglouglou.' });
    fxRise(L, bulles, 5.5, 12.2, 0.02, 9, [BLANC, '#ccfbf1'], 0.35, { size: 0.05, spread: 0.3, rate: 1.4 });
    L.pond(3.6, 3.0, 1.0, 1.0, '#7dd3fc'); L.ring(3.6, 3.0, 1.0, 1.16, '#cfe8f3'); L.poi('La pataugeoire', 3.6, 3.0, 0.5, 'La pataugeoire : 30 cm d\'eau, pas plus.');
    L.cyl(3.6, 3.0, 0.05, 0.6, '#f472b6', { ghost: true }); L.cone(3.6, 3.0, 0.4, 0.2, '#ef4444', { z: 0.6, n: 10, ghost: true });
    for (let i = 0; i < 6; i++) L.anim([makeBoxPart(-0.02, -0.02, 0, 0.04, 0.04, 0.04, '#e0f2fe', BLANC, { includeBottom: true })], t => { const k = (t * 0.9 + i / 6) % 1, a = i * TAU / 6; return M4.T(X(3.6) + Math.cos(a) * 0.4, Y(3.0) + Math.sin(a) * 0.4, 0.6 * (1 - k)); });
    /* ---------- les douches ---------- */
    for (const y of [1.0, 1.8, 2.6]) { L.cyl(13.6, y, 0.03, 1.2, '#94a3b8'); L.rod([13.6, y, 1.2], [13.3, y, 1.15], 0.02, '#94a3b8'); }
    L.rect(12.6, 0.5, 13.8, 3.1, '#bfdbe6');
    const douches = L.gadget({ id: 'douches', x: 12.5, y: 1.8, at: [13.3, 1.8, 1.3], r: 0.6, name: 'Les douches', verb: 'Ouvrir', icon: '🚿', toggle: true, dur: 1,
      text: "Les douches, obligatoires avant le bain. Chacune débite 12 litres d'eau par minute.",
      ask: { q: 'Combien de litres consomme une douche de 5 minutes ?', answer: 60, hint: '12 × 5.' }, again: 'L\'eau coule ou s\'arrête. Brrr, elle est fraîche !' });
    for (const y of [1.0, 1.8, 2.6]) fxSpray(L, douches, 13.3, y, 1.1, 5, ['#bae6fd', '#e0f2fe'], 0.12, 0.02, { rate: 1.8, size: 0.03 });
    /* ---------- le panneau du bassin, le chronomètre mural, les casiers ---------- */
    for (const d of [-0.3, 0.3]) L.cyl(7 + d, 4.6, 0.03, 0.9, '#0ea5e9'); L.box(7, 4.6, 0.7, 0.05, 0.42, BLANC, { z: 0.44, ghost: true });
    L.gadget({ id: 'panneau', x: 7, y: 3.9, at: [7, 4.6, 1.1], r: 0.5, name: 'Le panneau du bassin', verb: 'Lire', icon: '📋', dur: 1.5,
      text: "« Grand bassin : longueur 25 m, largeur 10 m, profondeur 2 m partout. » C'est un pavé droit rempli d'eau.",
      ask: [{ q: 'Quel est son volume, en mètres cubes ?', answer: 500, hint: '25 × 10 = 250, et 250 × 2 = 500.' }, { q: 'Combien de litres d\'eau contient-il ?', answer: 500000, hint: '1 m³ = 1 000 L : on multiplie par 1 000.' }], again: 'Cinq cents mètres cubes : un demi-million de litres.' });
    L.box(7, 13.9, 0.7, 0.04, 0.7, BLANC, { z: 0.45, top: '#0ea5e9', ghost: true });
    L.anim([makeRodPart([0, 0, 0], [0, 0, 0.28], 0.012, '#dc2626')], t => M4.mul(M4.T(X(7), Y(13.86), 0.8), M4.RY(t * TAU / 60)));
    L.gadget({ id: 'chrono', x: 7, y: 13.1, at: [7, 13.8, 1.1], r: 0.5, name: 'Le chronomètre mural', verb: 'Regarder', icon: '⏱️', dur: 1.5,
      text: "Le grand chronomètre du mur : son aiguille rouge fait un tour par minute. Léna nage son premier 100 m en 1 min 12 s, et le second en 1 min 53 s.",
      ask: { q: 'Combien de secondes a-t-elle mis en tout pour ses 200 m ?', answer: 185, hint: '1 min 12 s = 72 s et 1 min 53 s = 113 s.' }, again: 'Cent quatre-vingt-cinq secondes : 3 minutes et 5 secondes.' });
    L.box(2.6, 0.36, 3.6, 0.4, 0.9, '#0ea5e9', { top: '#0369a1' }); for (let k = 0; k < 12; k++) for (const z of [0.08, 0.5]) L.box(0.95 + k * 0.3, 0.566, 0.26, 0.012, 0.36, ['#fde047', '#f472b6', '#4ade80', '#fb923c'][(k + (z > 0.3 ? 1 : 0)) % 4], { z, ghost: true });
    L.gadget({ id: 'casiers', x: 2.6, y: 1.15, at: [2.6, 0.4, 1.2], r: 0.55, name: 'Les casiers', verb: 'Chercher dans', icon: '🔑', dur: 1.5,
      text: "Les casiers du vestiaire sont numérotés de 1 à 60, par rangées de 12 : la rangée 1 va du casier 1 au casier 12, la rangée 2 du 13 au 24, et ainsi de suite. Ta clé porte le numéro 41.",
      ask: { q: 'Dans quelle rangée se trouve ton casier ?', answer: 4, hint: '3 × 12 = 36 et 4 × 12 = 48 : la rangée 4 va du casier 37 au casier 48.' }, again: 'Casier 41 : quatrième rangée, cinquième porte.' });
    /* ---------- bancs, bouées, plantes ---------- */
    L.prop('bench', 9.6, 1.0, 0); L.prop('bench', 0.7, 11.6, 1.57); L.prop('bench', 9.0, 13.3, 0);
    for (const [x, y, col] of [[1.0, 13.2, '#ef4444'], [10.6, 4.4, '#f59e0b'], [13.2, 10.2, '#ef4444']]) { L.cyl(x, y, 0.2, 0.07, col, { top: BLANC, n: 12 }); }
    /* ---------- cinq anneaux lestés ---------- */
    [[0.8, 12.6], [13.3, 4.9], [0.8, 4.6], [9.6, 2.4], [2.4, 10.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'anneau' + i, group: 'anneaux', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les anneaux lestés' : 'Un anneau lesté', verb: 'Ramasser', icon: '⭕',
        done: 'Cinq anneaux de 250 g : 1,25 kg à remettre au fond du bassin pour le prochain cours.' });
      fxItem(L, q, [makeCylPart(0, 0, 0.03, 0.08, 0.025, 10, ['#ef4444', '#facc15', '#22c55e', '#3b82f6', '#f472b6'][i], BLANC, { closeBottom: true })]);
    });
    /* ---------- les gens de la piscine ---------- */
    L.cast(4.4, 10.4, 'Une nageuse du club', 'surfeuse', "« Je nage 50 m en 40 secondes. À ce rythme, 200 m me prennent 160 secondes : 2 minutes 40. »");
    L.cast(10.4, 3.2, 'Un papa frileux', 'vacancier', "« L'eau est à 27 °C, l'air à 29 °C : deux degrés d'écart, et pourtant je grelotte. »");
    L.cast(1.2, 2.2, 'Une petite nageuse', 'nageur', "« J'ai fait 6 longueurs de 25 m : 150 m ! Encore 2 et j'ai mon brevet de 200 m. »");
    L.chase(5, 4, 'Bouchon le chapardeur', { col: '#f59e0b', col2: '#0ea5e9', boast: 'J\'ai plongé sans me mouiller. Enfin, j\'ai essayé.' });
    L.spawn(7, 0.7);
    L.dress({ on: 'tout', gap: 1.8, mix: [['bouee', 3], ['bouee', 2, '#facc15'], ['ballon', 3, '#f8fafc', '#ef4444'], ['plante', 2], ['fauteuil', 1, '#fde047'], ['poubelle', 1]], n: 12 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le décamètre du bassin', piece: 'le décamètre à ruban',
    intro: "Bienvenue à la piscine ! Un grand bassin de 25 m, un toboggan, un bain à bulles. L'origine du repère est dans le coin du bâtiment, et attention : 1 carreau = 2,5 m. Le décamètre à ruban du Compas d'Or, qui a servi à mesurer le bassin au centimètre près, a disparu. Interroge les nageurs, et essaie tout : la ligne d'eau, le toboggan, la chaise du maître-nageur !",
    steps: [
      { lvl: '6e', title: 'Le maître-nageur', at: [7, 2], who: { id: 'maitrenageur', name: 'Le maître-nageur', look: 'nageur', off: [-0.6, 0.3] },
        clue: "Le maître-nageur t'attend à l'entrée, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : juste après la porte, avant le panneau du bassin.",
        found: "« Mon décamètre a disparu ! La monitrice d'aquagym a vu quelqu'un. Ici, 1 carreau vaut 2,5 m : elle est à 2,5 m de l'axe des ordonnées et à 20 m de l'axe des abscisses. »" },
      { lvl: '6e', title: "La monitrice d'aquagym", at: [1, 8], who: { id: 'monitriceaqua', name: "La monitrice d'aquagym", look: 'surfeuse', off: [-0.3, 0.6] },
        clue: "La monitrice d'aquagym est à 2,5 m de l'axe des ordonnées et à 20 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m.",
        hint: "2,5 m, c'est 1 carreau : abscisse 1. 20 m, c'est 20 ÷ 2,5 = 8 carreaux : ordonnée 8. Le point (1 ; 8).",
        found: "« Une bête à moustaches, qui nageait sur le dos ! Elle est sortie de l'autre côté. Le plongeur : son abscisse correspond à 30 m, son ordonnée à 10 m. »",
        proof: [['pt', [1, 8], '(1 ; 8)']] },
      { lvl: '6e', title: 'Le plongeur', at: [12, 4], who: { id: 'plongeur', name: 'Le plongeur', look: 'nageur', off: [0.5, -0.3] },
        clue: "Le plongeur. Son abscisse correspond à 30 m ; son ordonnée, à 10 m. Rappel : 1 carreau = 2,5 m.",
        hint: "30 ÷ 2,5 = 12 (car 12 × 2,5 = 30) et 10 ÷ 2,5 = 4. Le point (12 ; 4).",
        found: "« Elle m'a éclaboussé, puis elle a filé vers le toboggan. Le chien de la sauveteuse s'est jeté à l'eau derrière elle ! La sauveteuse est au point (3 ; 12). »",
        quiz: { q: 'Combien de longueurs de 25 m faut-il nager pour parcourir 1 km ?', opts: ['40', '25', '4', '400'], ok: 0, why: '1 km = 1 000 m, et 1 000 ÷ 25 = 40 : quatre longueurs font 100 m, donc quarante font 1 000 m.' },
        proof: [['pt', [12, 4], '(12 ; 4)']] },
      { lvl: '6e', title: 'Le chien de la sauveteuse', at: [3, 12], who: { id: 'livr', name: 'La sauveteuse', look: 'surfeuse', off: [-0.5, 0.3] },
        deliver: { item: { name: 'le chien de la sauveteuse', kind: 'dog', col: '#1f2937', col2: '#f8fafc' }, spots: [[9, 11], [9, 12], [11, 11]],
          wrong: p => `« Ce n'est pas Palme ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est à 22,5 m de l'axe des ordonnées et à 27,5 m de l'axe des abscisses. Un carreau, c'est 2,5 m ! »` },
        clue: "La sauveteuse est au point (3 ; 12). Son chien est à 22,5 m de l'axe des ordonnées et à 27,5 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "22,5 ÷ 2,5 = 9 (car 9 × 2,5 = 22,5) et 27,5 ÷ 2,5 = 11. Le point (9 ; 11).",
        found: "« Palme ! » Il était en (9 ; 11), tout trempé. « Il aboie vers le coin… Le voleur est à 32,5 m de chacun des deux axes. »",
        proof: [['pt', [3, 12], ''], ['pt', [9, 11], 'le bon']] },
      { lvl: '6e', title: 'Le voleur', at: [13, 13], who: { id: 'loutredecimetre', ...THIEF('La Loutre Décimètre', '#92400e', '#fde68a'), off: [-0.4, 0.4] },
        clue: "Le voleur est à 32,5 m de l'axe des ordonnées et à 32,5 m de l'axe des abscisses. Rappel : 1 carreau = 2,5 m.",
        hint: "32,5 ÷ 2,5 = 13 (car 13 × 2,5 = 32,5). Le point (13 ; 13).",
        found: "La Loutre Décimètre, enroulée dans le ruban ! « Je voulais mesurer ma plus longue glissade. Dix-huit mètres ! Tiens, ton décamètre… il est un peu mouillé. »",
        proof: [['pt', [13, 13], '(13 ; 13)']] }
    ]
  }
};
