/* Château-Fort — un vrai château, sans rues : des douves, un pont, une muraille carrée et ses quatre tours, la cour, le donjon, la forge, l'écurie, la lice.
   Repère : l'origine O est le puits, au centre de la cour ; 1 carreau = 10 m ; coordonnées de −8 à 8 (5e : nombres relatifs, symétries, distances sur un axe).
   Dix manipulations : donjon (on monte), chemin de ronde (on le parcourt), catapulte réglable, puits, forge, quintaine, tir à l'arc, herse de la salle du trésor,
   coffre du trésor, écus à ramasser. Et aussi : la course d'orientation du héraut, la poursuite d'Hermine la chapardeuse. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { W } from '../game/world.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxFlames, fxItem, fxMove, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const PAVE = '#cfc8bb', PRE = '#b9d7a0', M = 5, MUR = { h: 0.9, t: 0.36, col: '#b5aea9', top: '#8a817c' };   /* M : demi-côté de la muraille */
const DOUVE = 6;   /* les douves : un carré d'eau à cette distance du puits */

export default {
  id: 'chateau',
  label: 'Château-Fort', icon: '🏰', meta: '1 carreau = 10 m • origine au puits de la cour', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('chateau', { half: 8, ground: PRE, seed: 431, walkers: 8, crowd: ['garde', 'moine', 'taverniere', 'kid', 'palefrenier', 'tourist', 'forgeron', 'garde'] });
    const X = L.X, Y = L.Y;
    /* ---------- les douves, le pont, le chemin qui y mène ---------- */
    L.river([[-DOUVE, -DOUVE], [DOUVE, -DOUVE], [DOUVE, DOUVE], [-DOUVE, DOUVE], [-DOUVE, -DOUVE]], 1.1);
    L.rect(-0.7, -8, 0.7, -DOUVE - 0.5, '#d9cfb4'); L.bridge(0, -DOUVE, 1.7, 1.2, Math.PI / 2, '#8d6e4f');
    L.poi('Le pont-levis', 0, -DOUVE, 0.6, 'Le pont-levis, baissé sur les douves : 17 m de madriers.');
    /* ---------- la cour pavée, la muraille (porte au milieu du côté d'en bas), les quatre tours ---------- */
    L.rect(-M, -M, M, M, PAVE); L.rect(-0.7, -DOUVE + 0.5, 0.7, -M, PAVE);
    for (const [x0, y0, x1, y1] of [[-M, -M, -0.8, -M], [0.8, -M, M, -M], [-M, M, M, M], [-M, -M, -M, M], [M, -M, M, M]]) L.wall(x0, y0, x1, y1, MUR);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) L.lm('tourronde', sx * M, sy * M, 0, '', { s: 1.25 });
    for (const s of [-1, 1]) L.box(s * 0.95, -M, 0.36, 0.5, 1.3, '#a39b95', { top: '#8a817c' });
    L.poi('La porte du château', 0, -M, 1.2, 'La porte du château, entre deux piliers : la seule entrée de la muraille.');
    /* ---------- le puits (l'origine), le donjon ---------- */
    L.prop('well', 0, 0);
    const puits = L.gadget({ id: 'puits', x: 0, y: -0.75, at: [0, 0, 1.0], r: 0.5, name: 'Le puits', verb: 'Descendre le seau dans', icon: '💧', dur: 3.2,
      text: "Le puits de la cour : son centre est l'origine du repère. Il est profond de 24 m, et le seau descend de 3 mètres par seconde.",
      ask: { q: 'En combien de secondes le seau touche-t-il l\'eau ?', answer: 8, hint: 'Combien de fois 3 m dans 24 m ?' }, again: 'Plouf ! Huit secondes de descente… en vrai.' });
    fxShow(L, puits, [makeCylPart(0, 0, 0, 0.06, 0.09, 8, '#78350f', '#451a03'), makeRodPart([0, 0, 0.09], [0, 0, 0.5], 0.006, '#d6d3d1')], 0, 0, 0.3, u => M4.T(0, 0, -0.28 * Math.sin(u * Math.PI)));
    L.lm('donjon', 0, 3, 0, 'Le donjon', { s: 1.3, at: [0, 3], text: 'Le donjon : la plus haute tour du château, 30 m de pierre.' });
    const DZ = 2.56;   /* le sommet du donjon */
    const donjonAt = u => {   /* on entre par la porte, on monte, on fait le tour du sommet, on redescend */
      if (u < 0.3) { const k = u / 0.3; return [0, 1.5 + 0.95 * k, DZ * k, 1.57]; }
      if (u > 0.7) { const k = (1 - u) / 0.3; return [0, 1.5 + 0.95 * k, DZ * k, -1.57]; }
      const a = -Math.PI / 2 + (u - 0.3) / 0.4 * TAU; return [Math.cos(a) * 0.55, 3 + Math.sin(a) * 0.55, DZ, a + Math.PI / 2];
    };
    L.gadget({ id: 'donjon', x: 0, y: 1.45, at: [0, 3, 3.0], r: 0.5, name: "L'escalier du donjon", verb: 'Monter', icon: '🏰', dur: 10,
      text: "L'escalier à vis du donjon : 150 marches de 20 cm de haut chacune, jusqu'au sommet.",
      ask: { q: 'Quelle est la hauteur du donjon, en mètres ?', answer: 30, hint: '150 × 20 cm = 3 000 cm. Convertis en mètres.' },
      ride: { dur: 10, ease: false, at: u => { const q = donjonAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u > 0.3 && u < 0.7 ? 0.6 : 0) },
      landed: 'De là-haut, on voit tout : les douves, les quatre tours, et la cour carrée de 100 m de côté.' });
    /* ---------- le chemin de ronde : quatre marches, on monte sur la muraille du fond, on la longe, on revient ---------- */
    for (let k = 0; k < 4; k++) L.box(-2.5, 4.28 + k * 0.18, 0.5, 0.18, 0.2 * (k + 1), '#a39b95', { top: '#8a817c' });
    const rondeAt = u => {
      if (u < 0.15) { const k = u / 0.15; return [-2.5, 4.1 + 0.9 * k, MUR.h * k, 1.57]; }
      if (u < 0.5) { const k = (u - 0.15) / 0.35; return [-2.5 + 4.5 * k, M, MUR.h, 0]; }
      if (u < 0.85) { const k = (u - 0.5) / 0.35; return [2 - 4.5 * k, M, MUR.h, Math.PI]; }
      const k = (u - 0.85) / 0.15; return [-2.5, M - 0.9 * k, MUR.h * (1 - k), -1.57];
    };
    L.gadget({ id: 'ronde', x: -2.5, y: 3.85, at: [-2.5, 5, 1.6], r: 0.5, name: 'Le chemin de ronde', verb: 'Monter sur', icon: '🛡️', dur: 9,
      text: "Quelques marches mènent au chemin de ronde, en haut de la muraille. La muraille forme un carré de 100 m de côté.",
      ask: { q: 'Quelle distance un garde parcourt-il en faisant tout le tour du chemin de ronde, en mètres ?', answer: 400, hint: 'Le périmètre d\'un carré : 4 fois le côté.' },
      ride: { dur: 9, ease: false, at: u => { const q = rondeAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u > 0.15 && u < 0.85 ? 0.7 : 0.4) }, landed: 'Rien à signaler sur le chemin de ronde.' });
    /* ---------- la forge : le soufflet ranime le feu ---------- */
    L.lm('forge', -3.6, -3.8, 0, 'La forge', { at: [-4, -4], text: 'La forge : une enclume, un soufflet, et des fers à cheval qui refroidissent.' });
    const forge = L.gadget({ id: 'forge', x: -2.7, y: -3.8, at: [-3.6, -3.8, 1.5], r: 0.5, name: 'Le soufflet de la forge', verb: 'Actionner', icon: '🔨', toggle: true, dur: 1,
      text: "Le grand soufflet de la forge. Le forgeron ferre les 15 chevaux du château : 4 fers par cheval.",
      ask: { q: 'Combien de fers doit-il forger ?', answer: 60, hint: '15 × 4 : calcule 10 × 4, puis 5 × 4.' }, again: 'Le feu de la forge se ranime ou s\'endort.' });
    fxFlames(L, forge, -3.0, -3.3, 0.05, 4, 0.07, 0.3);
    /* ---------- l'écurie, la lice et ses chevaux, la quintaine ---------- */
    L.lm('ecurie', 3.4, -3.9, 0, "L'écurie", { at: [3, -4], text: "L'écurie : quinze stalles, quinze chevaux, et beaucoup de foin." });
    L.lm('lice', -3.3, 0.4, 0, 'La lice', { at: [-3, 0], text: 'La lice : c\'est ici que les chevaliers s\'entraînent à la joute.' });
    L.cyl(-1.6, 1.4, 0.04, 0.6, '#78350f');
    const quintaine = L.gadget({ id: 'quintaine', x: -1.6, y: 0.75, at: [-1.6, 1.4, 1.1], r: 0.5, name: 'La quintaine', verb: 'Frapper', icon: '🎯', dur: 2,
      text: "La quintaine : un mannequin qui pivote quand on le frappe. Bien lancé, il fait 3 tours en 2 secondes.",
      ask: { q: 'À ce rythme, combien de tours ferait-il en 10 secondes ?', answer: 15, hint: '10 secondes, c\'est 5 fois 2 secondes : 5 × 3 tours.' }, again: 'Clac ! Le mannequin tourne comme une toupie.' });
    fxMove(L, quintaine, [makeBoxPart(-0.3, -0.02, 0, 0.6, 0.04, 0.04, '#78350f', '#92400e', { includeBottom: true }), makeBoxPart(-0.34, -0.08, -0.14, 0.1, 0.16, 0.2, '#dc2626', '#fca5a5', { includeBottom: true }), makeBallPart(0.3, 0, -0.1, 0.06, 6, 4, '#57534e')],
      -1.6, 1.4, 0.6, u => M4.RZ(u * 3 * TAU));
    /* ---------- le tir à l'arc ---------- */
    L.cyl(1.9, -1.9, 0.26, 0.05, '#fef3c7', { z: 0.32, ghost: true, n: 14 }); L.cyl(1.9, -1.9, 0.03, 0.34, '#78350f');
    const arc = L.gadget({ id: 'arc', x: 1.9, y: -3.6, at: [1.9, -1.9, 0.9], r: 0.5, name: 'La cible des archers', verb: 'Tirer sur', icon: '🏹', dur: 1.6,
      text: "Le pas de tir des archers, à 17 m de la cible. Trois flèches sont plantées : une dans le 9, une dans le 7, une dans le 5.",
      ask: { q: 'Combien de points font ces trois flèches ?', answer: 21, hint: '9 + 7 + 5.' }, again: 'Tchac ! En plein dans le jaune.' });
    fxShow(L, arc, [makeRodPart([0, -0.16, 0], [0, 0.12, 0], 0.01, '#a16207'), makeRodPart([0, 0.12, 0], [0, 0.18, 0], 0.02, '#e5e7eb')], 1.9, -3.4, 0.36, u => M4.T(0, 1.35 * Math.min(1, u * 2.5), 0));
    /* ---------- la catapulte réglable : des sacs de contrepoids, une botte de paille pour cible ---------- */
    L.box(4.1, 1.2, 0.6, 0.5, 0.22, '#78350f', { top: '#92400e' }); L.rod([4.1, 1.2, 0.22], [4.45, 1.2, 0.7], 0.03, '#a16207');
    L.cyl(0.1, 1.2, 0.2, 0.2, '#eab308', { top: '#ca8a04', n: 10 }); L.poi('La cible de paille', 0.1, 1.2, 0.5, 'Une botte de paille : la cible de la catapulte, à 40 m.');
    const CIBLE = 40, tir = { k: -1, par: 10, sacs: 4 };   /* la cible est à 40 m ; chaque sac de contrepoids ajoute `par` mètres de portée */
    const REGLAGES = [[10, [2, 4, 5]], [8, [4, 5, 8]], [20, [2, 3, 4]], [5, [4, 6, 8]]];
    const catapulte = L.gadget({ id: 'catapulte', x: 4.1, y: 0.45, at: [4.1, 1.2, 1.2], r: 0.5, name: 'La catapulte', verb: 'Charger', icon: '☄️', dur: 2.4,
      text: "Une catapulte à contrepoids, pointée vers une botte de paille à 40 m. Plus on accroche de sacs de sable, plus le boulet va loin.",
      choose: {
        setup() { tir.k = (tir.k + 1) % REGLAGES.length; tir.par = REGLAGES[tir.k][0]; },
        text: () => `Aujourd'hui, chaque sac de contrepoids ajoute ${tir.par} m de portée. La botte de paille est à ${CIBLE} m. Combien de sacs accrocher ?`,
        opts: () => REGLAGES[tir.k][1].map(n => ({ label: `${n} sacs`, value: n, good: n * tir.par === CIBLE })),
        pick(n) { tir.sacs = n; }
      },
      fire() { const d = tir.sacs * tir.par; toast(d === CIBLE ? `☄️ En plein dans la paille : ${tir.sacs} × ${tir.par} = ${CIBLE} m !` : `☄️ ${tir.sacs} × ${tir.par} = ${d} m : ${d < CIBLE ? 'trop court' : 'trop long'} de ${Math.abs(CIBLE - d)} m !`, d === CIBLE ? 'ok' : 'warn'); },
      sfx: [[110, 0.3, 'sawtooth', 0.08, 0], [70, 0.4, 'sine', 0.08, 1.4]] });
    fxShow(L, catapulte, [makeBallPart(0, 0, 0, 0.09, 8, 6, '#57534e')], 4.45, 1.2, 0.7, u => { const k = Math.min(1, u * 1.4), d = tir.sacs * tir.par / 10; return M4.T(-(d + 0.35) * k, 0, 1.8 * k * (1 - k) * 2 - 0.62 * k); });
    fxMove(L, catapulte, [makeRodPart([0, 0, 0], [0.5, 0, 0.45], 0.022, '#78350f')], 4.1, 1.2, 0.24, u => M4.RY(u > 0 && u < 0.3 ? -1.2 * u / 0.3 : u > 0 ? -1.2 * (1 - u) : 0));
    /* ---------- la salle du trésor, dans un coin de la cour : sa herse s'ouvre au treuil ---------- */
    L.rect(3.5, 3.5, M, M, '#bfb5a3'); L.wall(3.5, 3.5, M, 3.5, { ...MUR, h: 0.6, t: 0.24 }); L.wall(3.5, 3.5, 3.5, 3.85, { ...MUR, h: 0.6, t: 0.24 }); L.wall(3.5, 4.65, 3.5, M, { ...MUR, h: 0.6, t: 0.24 });
    const herseGate = L.gate(3.5, 4.25, 0.3, 0.8);
    L.anim([...[-0.3, -0.15, 0, 0.15, 0.3].map(d => makeBoxPart(-0.02, d - 0.02, 0, 0.04, 0.04, 0.5, '#44403c', '#292524')), makeBoxPart(-0.025, -0.34, 0.24, 0.05, 0.68, 0.04, '#44403c', '#292524')], () => M4.T(X(3.5), Y(4.25), herseGate.open ? 0.45 * Math.min(1, (W.time - herseGate.t0) / 1.2) : 0));
    L.poi('La salle du trésor', 4.25, 4.25, 0.8, 'La salle du trésor : des murs épais et une herse de fer.');
    L.cyl(2.9, 4.7, 0.1, 0.3, '#57534e'); L.rod([2.76, 4.7, 0.2], [3.04, 4.7, 0.2], 0.02, '#a16207');
    L.gadget({ id: 'herse', x: 2.9, y: 4.15, at: [2.9, 4.7, 0.9], r: 0.5, name: 'Le treuil de la herse', verb: 'Tourner', icon: '⛓️', dur: 2, gate: herseGate,
      text: "Le treuil qui lève la herse de la salle du trésor. Chaque tour de manivelle la soulève de 15 cm, et il faut la lever de 1,80 m pour passer.",
      ask: { q: 'Combien de tours de manivelle faut-il ?', answer: 12, hint: '1,80 m = 180 cm. Combien de fois 15 cm dans 180 cm ?' }, again: 'La herse est déjà levée.' });
    L.box(4.4, 4.55, 0.5, 0.36, 0.3, '#78350f', { top: '#92400e' });
    const coffre = L.gadget({ id: 'coffre', x: 4.3, y: 4.0, at: [4.4, 4.55, 0.8], r: 0.5, name: 'Le coffre du trésor', verb: 'Ouvrir', icon: '💰', dur: 3,
      text: "Le coffre du château. Sur le registre : « 240 écus d'or. Un quart pour la garde, un tiers pour les réparations, le reste pour le seigneur. »",
      ask: { q: 'Combien d\'écus reviennent au seigneur ?', answer: 100, hint: 'Un quart de 240 : 60. Un tiers de 240 : 80. Retire-les de 240.' }, again: 'Deux cent quarante écus : le compte y est.' });
    fxMove(L, coffre, [makeBoxPart(-0.25, -0.18, 0, 0.5, 0.36, 0.05, '#78350f', '#b45309', { includeBottom: true })], 4.4, 4.73, 0.3, u => M4.RX(-Math.sin(u * Math.PI) * 1.1));
    fxShow(L, coffre, [makeCylPart(0, 0, 0, 0.06, 0.02, 10, '#facc15', '#fef3c7', { closeBottom: true })], 4.4, 4.55, 0.34, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.3));
    /* ---------- cinq écus tombés de la bourse du voleur ---------- */
    [[-2.2, -1.2], [2.8, 0.2], [-1.2, 4.3], [-4.3, 2.4], [3.2, -7.4]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'ecu' + i, group: 'ecus', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les écus perdus' : 'Un écu perdu', verb: 'Ramasser', icon: '💰',
        done: 'Cinq écus retrouvés ! Avec les 240 du coffre, cela ferait 245… mais ceux-là étaient déjà comptés.' });
      fxItem(L, q, [makeCylPart(0, 0, 0, 0.06, 0.016, 10, '#facc15', '#fde047', { closeBottom: true })]);
    });
    /* ---------- tonneaux, arbres du pré, gens du château ---------- */
    L.prop('barrels', 2.3, 2.6, 0.4); L.prop('barrels', -4.3, 4.3, 1.2);
    L.scatter(1.7, (x, y) => Math.max(Math.abs(x), Math.abs(y)) > DOUVE + 0.9 && !(Math.abs(x) < 3.2 && y < 0), (x, y, i) => L.prop('tree', x, y, i % 2 ? 'round' : 'pine'));
    L.animals('cheval', -3.3, 0.4, 1, { r: 0.32, speed: 0.5, z: 0.03, round: true });
    L.cast(1.6, -7.4, 'Une sentinelle', 'garde', "« Les douves font le tour du château : un carré de 120 m de côté. Leur longueur ? 4 × 120 = 480 m d'eau à surveiller. »");
    L.cast(-4.4, 1.6, 'Un écuyer', 'palefrenier', "« À la joute, mon maître charge à 8 mètres par seconde. La lice fait 16 m : il la traverse en 2 secondes ! »");
    L.cast(1.0, -2.6, 'Une archère', 'garde', "« Sur la cible : 10 points au centre, puis 9, 8, 7… Mes trois flèches font 21 points. Peux-tu faire mieux ? »");
    L.cast(-1.0, -2.4, 'Un marchand ambulant', 'vendeur', "« Un écu vaut 12 deniers. Mon pain coûte 3 deniers : avec un écu, tu en as 4. »");
    L.cast(1.6, 4.4, 'Le trésorier', 'moine', "« Un quart, un tiers… et le reste. Sais-tu quelle fraction du trésor revient au seigneur ? Cinq douzièmes ! »");
    L.spot(0, 0, 1.0, '💧', 'Le puits', "Le puits est au centre exact de la cour : c'est l'origine du repère, le point (0 ; 0).");
    L.course(1.6, -4.3, 'Le héraut du château', 'garde');
    L.chase(3, 1, 'Hermine la chapardeuse', { col: '#f8fafc', col2: '#1f2937', boast: 'J\'ai goûté le rôti du seigneur.' });
    L.spawn(0, -7.5);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#f472b6'], ['rocher', 3], ['ballot', 1], ['souche', 1], ['tronc', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 4, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 2, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['caillou', 2, ['#a8a29e', '#bdb5a6']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le voleur du Château-Fort', piece: 'la charnière',
    intro: "Voici Château-Fort ! Des douves, un pont, une muraille carrée, quatre tours et un donjon. L'origine du repère est le puits, au centre de la cour, et 1 carreau = 10 m : les coordonnées vont de −8 à 8. La charnière du Compas d'Or a disparu de la salle du trésor… Passe le pont, interroge les gens du château, et essaie tout : catapulte, donjon, chemin de ronde !",
    steps: [
      { lvl: '5e', title: 'Le garde du pont', at: [-2, -7], who: { id: 'garde', name: 'Le garde du pont', look: 'garde', off: [-0.55, 0.2] },
        clue: "Le garde du pont t'attend devant les douves, au point (−2 ; −7).",
        hint: "Abscisse −2, ordonnée −7 : tout près de l'entrée, du côté des abscisses négatives.",
        found: "« Halte ! Ah, c'est toi, détective. On a volé la charnière dorée du trésor. Passe le pont : le palefrenier a vu quelqu'un rôder. Son abscisse est l'opposé de −4, son ordonnée vaut −6 + 4. »" },
      { lvl: '5e', title: 'Le palefrenier', at: [4, -2], who: { id: 'palefrenier', name: 'Le palefrenier', look: 'palefrenier', off: [0.5, 0.35] },
        clue: "Le palefrenier, dans la cour : son abscisse est l'opposé de −4, son ordonnée vaut −6 + 4.",
        hint: "L'opposé de −4 est 4. Et −6 + 4 = −2 : on avance de 4 en partant de −6.",
        found: "« Une ombre a sauté par-dessus les bottes de foin, puis a filé chez le forgeron. Il est au symétrique de ma place, (4 ; −2), par rapport à l'axe des ordonnées. »",
        proof: [['pt', [4, -2], '(4 ; −2)']] },
      { lvl: '5e', title: 'Le forgeron', at: [-4, -2], who: { id: 'forgeron', name: 'Le forgeron', look: 'forgeron', off: [-0.3, 0.55] },
        clue: "Le forgeron est au symétrique du point (4 ; −2) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Mon marteau a disparu une minute, et je l'ai retrouvé… avec des poils de chat dessus ! Le moine cherche justement le sien. Il est au point (−3 ; 3). »",
        quiz: { q: 'Quel est le symétrique du point (−5 ; 2) par rapport à l\'axe des abscisses ?', opts: ['(−5 ; −2)', '(5 ; 2)', '(5 ; −2)', '(2 ; −5)'], ok: 0, why: 'Par rapport à l\'axe des abscisses, l\'abscisse ne change pas et l\'ordonnée devient son opposé.' },
        proof: [['axis', [0, -8], [0, 8]], ['seg', [4, -2], [-4, -2], 1], ['pt', [4, -2], ''], ['pt', [-4, -2], 'symétrique']] },
      { lvl: '5e', title: 'Le chat du moine', at: [-3, 3], who: { id: 'livr', name: 'Le moine', look: 'moine', off: [-0.5, 0.4] },
        deliver: { item: { name: 'le chat du moine', kind: 'cat', col: '#f5f5f4', col2: '#a8a29e' }, spots: [[3, -3], [3, 3], [-3, -3]],
          wrong: p => `« Ce n'est pas Psautier ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−3 ; 3), par rapport à l'origine : les deux coordonnées changent de signe. »` },
        clue: "Le moine est au point (−3 ; 3). Son chat Psautier a suivi le voleur : il est au symétrique du point (−3 ; 3) par rapport à l'origine O, le puits. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.",
        found: "« Psautier ! » Il était en (3 ; −3), de l'autre côté du puits. « Il miaule vers le donjon… Va voir la tavernière : son abscisse vaut −3 + 5, son ordonnée est la distance entre −1 et 3 sur un axe. »",
        proof: [['seg', [-3, 3], [3, -3], 1], ['pt', [0, 0], 'O'], ['pt', [-3, 3], ''], ['pt', [3, -3], 'le bon']] },
      { lvl: '5e', title: 'La tavernière', at: [2, 4], who: { id: 'taverniere', name: 'La tavernière', look: 'taverniere', off: [0.35, -0.5] },
        clue: "La tavernière : son abscisse vaut −3 + 5, son ordonnée est la distance entre les nombres −1 et 3 sur un axe gradué.",
        hint: "−3 + 5 = 2. De −1 à 3, on compte 4 graduations : la distance est 3 − (−1) = 4.",
        found: "« De −1 à 3, il y a 4 : tu ne t'es pas fait avoir ! J'ai vu un chat à blason se glisser près de la porte. Son abscisse : −7 + 5. Son ordonnée : 3 − 7. »",
        quiz: { q: 'Quelle est la distance entre −6 et 2 sur un axe gradué ?', opts: ['8', '4', '−4', '−8'], ok: 0, why: 'De −6 à 0 il y a 6, de 0 à 2 il y a 2 : 6 + 2 = 8. Une distance est toujours positive.' },
        proof: [['pt', [2, 4], '(2 ; 4)']] },
      { lvl: '5e', title: 'Le voleur', at: [-2, -4], who: { id: 'chatblason', ...THIEF('Le Chat Blason', '#1e3a8a', '#fde047'), off: [0.3, 0.5] },
        clue: "Le voleur se cache là où l'abscisse vaut −7 + 5 et l'ordonnée 3 − 7.",
        hint: "−7 + 5 = −2 et 3 − 7 = −4 : le point (−2 ; −4), près de la porte.",
        found: "Le Chat Blason, tapi derrière la forge ! « Miaou… −7 + 5 = −2 et 3 − 7 = −4. Tu comptes bien, pour un deux-pattes. Voilà la charnière. »",
        proof: [['pt', [-2, -4], '(−2 ; −4)']] }
    ]
  }
};
