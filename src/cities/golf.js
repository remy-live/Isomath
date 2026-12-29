/* Le golf des Collines — cinq trous de verdure autour d'un lac. Repère : origine au milieu du parcours, 1 carreau = 10 m, coordonnées de −12 à 12 (5e : nombres relatifs ; 6e : mesurer un angle).
   On y joue pour de vrai (game/golf.js) : un angle, une distance, et un score par trou qui est un nombre relatif. Le terrain de jeu est décrit par C.golf : ce qui est peint au sol et ce que la balle rencontre viennent des mêmes nombres.
   Sept manipulations : la partie de golf, la voiturette (on y est emmené), le tableau des scores, le sac de clubs, l'arroseur, la fosse de sable et son râteau, le seau de balles ; et les balles perdues à ramasser. */
import { M4 } from '../core/math3d.js';
import { TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { balle, GOLF } from '../game/golf.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeRodPart, makeRotZBox, makeThickGableRoof } from '../geom/primitives.js';
import { jouerGolf } from '../ui/golf-panel.js';
import { fxItem, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const ROUGH = '#7dbb5e', FAIRWAY = '#9ad678', GREENS = '#bdf09b', SABLE = '#f1dfa8', EAU = '#4fb3dd', ALLEE = '#e7dcc0';
/* vent : ce qu'il ajoute à chaque coup, en mètres (il souffle toujours dans le sens du coup, ou contre lui) */
const TROUS = [{ de: [-9, -10], a: [3, -10], par: 3, vent: 0 }, { de: [8, -9], a: [8, 2], par: 3, vent: 0 }, { de: [9, 6], a: [-1, 11], par: 3, vent: -10 }, { de: [-4, 10], a: [-10, -4], par: 4, vent: -20 }, { de: [-8, -7], a: [10, 10], par: 4, vent: 10 }];
const LAC = [1, 1.5, 3.3, 2.5], MARE = [-10.2, 2.4, 1.3, 1.1];   /* [x, y, demi-largeur, demi-hauteur] */
const BUNKERS = [[4.9, -9.3, 0.7, 0.5], [6.1, 2.6, 0.6, 0.75], [-3.0, 10.6, 0.7, 0.55], [-8.2, -3.4, 0.6, 0.7], [8.3, 11.0, 0.75, 0.5]];
const BOIS_SEMES = [[3.4, -5.6, 2.5, 1.5], [-5, 3.2, 1.7, 2.1], [-9.6, 8.6, 1.7, 2.4], [5.3, 9.7, 1.6, 1.2], [11, -4.5, 0.9, 3.6]];
const BALLES = [[-11.2, -11.0], [11.0, 8.0], [-1.6, 5.4], [6.2, -6.9], [-7.0, 0.4]];   /* les balles perdues : rien ne pousse dessus */
const TOUR = [[-5.6, -8.4], [0.2, -8.4], [0.2, -5.2], [-3.4, -5.2], [-5.6, -7.0], [-5.6, -8.4]];
const JOUEURS = [['Léa', [-1, 2, 0, -1, -2]], ['Tom', [1, 1, -1, 2, 0]], ['Inès', [0, -2, 1, 3, 1]]], R = v => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
const TABLEAU = `<table class="dlg-table"><tr><th>Joueur</th>${[1, 2, 3, 4, 5].map(n => `<th>${n}</th>`).join('')}</tr>${JOUEURS.map(([n, S]) => `<tr><td>${n}</td>${S.map(v => `<td>${R(v)}</td>`).join('')}</tr>`).join('')}</table>`;

export default {
  id: 'golf',
  label: 'Le golf des Collines', icon: '🏌️', meta: '1 carreau = 10 m • origine au milieu du parcours', yaw: 0.6, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('golf', { size: 26, half: 12, origin: 'centre', ground: ROUGH, seed: 89, leaves: true, walkers: 6, crowd: ['sportif', 'elder', 'vacancier', 'plain', 'sportif', 'tourist'] });
    const X = L.X, Y = L.Y; C.golf = { trous: TROUS, eau: [LAC, MARE], sable: BUNKERS, foret: BOIS_SEMES };
    /* ---------- les trous : l'allée tondue, le green, le départ, le drapeau ---------- */
    L.path(TOUR, 0.55, ALLEE);
    for (const t of TROUS) L.path([t.de, t.a], 2.1, FAIRWAY);
    for (const t of TROUS) L.disc(...t.a, 1.35, GREENS);
    TROUS.forEach(({ de, a, par }, i) => {
      L.disc(...a, 0.1, '#14532d', 12); L.rect(de[0] - 0.42, de[1] - 0.42, de[0] + 0.42, de[1] + 0.42, '#5a9a45');
      const u = Math.atan2(a[1] - de[1], a[0] - de[0]); for (const s of [-1, 1]) L.put([makeBallPart(0, 0, 0.045, 0.045, 8, 5, '#dc2626')], de[0] - Math.sin(u) * 0.3 * s, de[1] + Math.cos(u) * 0.3 * s);
      L.cyl(...a, 0.014, 1.0, '#f8fafc', { ghost: true }); L.anim([makeBoxPart(0, -0.006, 0, 0.34, 0.012, 0.22, '#dc2626', '#dc2626', { includeBottom: true })], t => M4.mul(M4.T(X(a[0]), Y(a[1]), 0.77), M4.RZ(0.25 * Math.sin(t * 2 + i))));
      L.put([makeRodPart([0, 0, 0], [0, 0, 0.34], 0.02, '#78350f'), makeBoxPart(-0.17, -0.02, 0.3, 0.34, 0.04, 0.2, '#f8fafc', '#e2e8f0', { includeBottom: true })], de[0] - Math.cos(u) * 0.95, de[1] - Math.sin(u) * 0.95); L.solidCirc(de[0] - Math.cos(u) * 0.95, de[1] - Math.sin(u) * 0.95, 0.12);
      (C.floorText ||= []).push({ x: X(de[0]), y: Y(de[1]), txt: String(i + 1), col: '#14532d' }); L.poi(`Le trou n° ${i + 1}`, ...a, 1.15, `Le trou n° ${i + 1} : un par ${par}. Un bon joueur y met ${par} coups.`);
    });
    for (const [x, y, rx, ry] of BUNKERS) { L.poly(Array.from({ length: 26 }, (_, k) => { const t = k / 26 * TAU, b = 1 + 0.12 * Math.sin(t * 3 + x); return [x + Math.cos(t) * rx * b, y + Math.sin(t) * ry * b]; }), SABLE); }
    L.pond(...LAC, EAU); L.pond(...MARE, EAU);
    for (let k = 0; k < 26; k++) { const a = k / 26 * TAU + 0.1; if (k % 5) L.put([makeBlobPart(0, 0, 0.05, 0.12 + 0.05 * Math.sin(k * 7), 0.1, 0.07, 7, 4, k % 2 ? '#a8a29e' : '#8d877c')], LAC[0] + Math.cos(a) * (LAC[2] + 0.12), LAC[1] + Math.sin(a) * (LAC[3] + 0.12)); }
    for (const [x, y, c] of [[-0.6, 2.4, 0], [1.9, 0.4, 1], [2.7, 2.2, 2]]) { L.cyl(x, y, 0.2, 0.015, '#16a34a', { top: '#22c55e', ghost: true, n: 11 }); if (c) L.put([makeBallPart(0, 0, 0.06, 0.05, 7, 4, '#f9a8d4')], x, y); }
    [0, 1].forEach(k => L.anim([makeBlobPart(0, 0, 0.05, 0.13, 0.08, 0.06, 9, 5, k ? '#f8fafc' : '#a16207'), makeBallPart(0.12, 0, 0.15, 0.05, 8, 5, k ? '#f8fafc' : '#15803d'), makeConePart(0.17, 0, 0.14, 0.02, 0.03, 5, '#f59e0b')], t => { const a = t * 0.16 + k * 0.5; return M4.mul(M4.T(X(LAC[0] + 1.7 * Math.cos(a)), Y(LAC[1] + 1.1 * Math.sin(a)), 0.01), M4.RZ(Math.atan2(1.1 * Math.cos(a), -1.7 * Math.sin(a)))); }));
    /* ---------- les bois : des arbres, là où la balle se perd ---------- */
    const dansBois = (x, y) => BOIS_SEMES.some(([a, b, u, v]) => ((x - a) / u) ** 2 + ((y - b) / v) ** 2 < 0.9);
    L.scatter(0.85, dansBois, (x, y, i) => L.prop('tree', x, y, 0.85 + (i % 4) * 0.12)); L.scatter(1.7, (x, y) => !dansBois(x, y) && Math.max(Math.abs(x), Math.abs(y)) > 11.2 && TROUS.every(t => L.far([t.de, t.a], x, y) > 1.6) && [...BALLES, [9, -11]].every(q => Math.hypot(x - q[0], y - q[1]) > 1.1), (x, y, i) => L.prop('tree', x, y, 0.8 + (i % 3) * 0.12));
    /* ---------- la balle, quand on joue ---------- */
    L.anim([makeBallPart(0, 0, 0.06, 0.06, 10, 6, '#ffffff')], () => { if (!GOLF.on) return M4.S(0); const [x, y, z] = balle(); return M4.T(X(x), Y(y), z); });
    L.gadget({ id: 'partie', x: -8.2, y: -8.6, at: [-9, -10, 0.95], r: 0.7, name: 'La partie de golf', verb: 'Jouer', icon: '🏌️', dur: 0.4, text: 'Cinq trous. À chaque coup, tu choisis un angle et une distance. Ton score, c\'est le nombre de coups moins le par : au golf, le plus petit total gagne !', fire: () => jouerGolf() });
    /* ---------- la maison du club, et son allée ---------- */
    { const mur = '#f8f1e0', toit = '#a63d2f'; L.box(-2.6, -6.8, 2.6, 1.5, 0.95, mur, { top: mur }); L.put(makeThickGableRoof(-1.3, -0.75, 0.95, 2.6, 1.5, 0.75, 0.2, 0.09, toit, mur).parts, -2.6, -6.8); L.box(-2.6, -7.57, 0.42, 0.03, 0.62, '#5b3a1e', { ghost: true }); for (const d of [-0.85, 0.85]) L.box(-2.6 + d, -7.57, 0.42, 0.03, 0.34, '#8ecae6', { z: 0.36, ghost: true });
      for (const d of [-1.15, -0.4, 0.4, 1.15]) L.rod([-2.6 + d, -8.0, 0], [-2.6 + d, -8.0, 0.62], 0.025, '#5b3a1e'); L.box(-2.6, -7.8, 2.6, 0.62, 0.05, '#c9563f', { z: 0.62, ghost: true }); L.poi('La maison du club', -2.6, -6.8, 1.9, 'La maison du club : on y range les clubs, et on y raconte ses exploits.'); }
    const roule = () => (GAD.ride === voiturette ? Math.min(1, Math.max(0, (voiturette.t / voiturette.ride.dur - 0.08) / 0.84)) : 0);
    const voiturette = L.gadget({ id: 'voiturette', x: -6.2, y: -8.9, at: [...TOUR[0], 0.9], r: 0.55, name: 'La voiturette', verb: 'Conduire', icon: '🚙', dur: 10, text: 'La voiturette du club. Elle roule à 5 mètres par seconde, et l\'allée fait un tour de 150 m.', ask: { q: 'Combien de secondes dure un tour ?', answer: 30, hint: '150 ÷ 5.' },
      ride: { dur: 10, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(TOUR, roule()); return [X(q[0] - 0.6 * (1 - on)), Y(q[1] - 0.5 * (1 - on)), 0.2 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } }, sfx: [[220, 8, 'sine', 0.02, 1]], landed: 'Un tour de 150 m, cheveux au vent… ou presque.' });
    L.anim([makeBoxPart(-0.26, -0.17, 0.08, 0.52, 0.34, 0.12, '#f8fafc', '#e2e8f0', { includeBottom: true }), makeBoxPart(-0.24, -0.15, 0.2, 0.2, 0.3, 0.14, '#1d4ed8', '#3b82f6', { includeBottom: true }), ...[-0.24, 0.24].flatMap(x => [-0.15, 0.15].map(y => makeRodPart([x, y, 0.2], [x, y, 0.56], 0.012, '#94a3b8'))), makeBoxPart(-0.28, -0.19, 0.56, 0.56, 0.38, 0.03, '#1d4ed8', '#3b82f6', { includeBottom: true }), ...[-0.17, 0.17].flatMap(x => [-0.17, 0.17].map(y => makeCylPart(x, y, 0, 0.07, 0.04, 8, '#1f2937', '#1f2937')))], () => { const q = polyAt(TOUR, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); }); L.solidCirc(...TOUR[0], 0.3);
    /* ---------- le tableau des scores, le sac de clubs, le seau de balles ---------- */
    for (const d of [-0.55, 0.55]) L.cyl(-6.6 + d, -5.4, 0.035, 1.15, '#78350f'); L.box(-6.6, -5.4, 1.3, 0.06, 0.72, '#14532d', { z: 0.44, ghost: true }); for (let k = 0; k < 3; k++) L.box(-6.6, -5.438, 1.12, 0.012, 0.03, '#f8fafc', { z: 0.58 + k * 0.17, ghost: true });
    L.gadget({ id: 'tableau', x: -6.6, y: -6.1, at: [-6.6, -5.4, 1.45], r: 0.6, name: 'Le tableau des scores', verb: 'Lire', icon: '📋', dur: 1.2, figure: TABLEAU, text: 'Les scores des cinq trous. Un score négatif, c\'est moins de coups que le par : bravo !', again: 'Pour avoir un total, additionne les cinq scores d\'une ligne.' });
    L.put([makeCylPart(0, 0, 0, 0.13, 0.52, 12, '#7c2d12', '#431407', { smooth: true }), makeCylPart(0, 0, 0.3, 0.138, 0.05, 12, '#e0b040', '#e0b040', { smooth: true }), ...[[-0.05, 0.03, '#94a3b8'], [0.04, 0.05, '#cbd5e1'], [0.02, -0.05, '#94a3b8'], [-0.06, -0.04, '#1f2937']].flatMap(([a, b, c], k) => [makeRodPart([a, b, 0.5], [a * 1.5, b * 1.5, 0.82 + k * 0.04], 0.012, '#cbd5e1'), makeBlobPart(a * 1.5 + 0.03, b * 1.5, 0.84 + k * 0.04, 0.05, 0.03, 0.03, 7, 4, c)])], -0.4, -7.6); L.solidCirc(-0.4, -7.6, 0.17);
    const sac = L.gadget({ id: 'sac', x: 0.2, y: -7.6, at: [-0.4, -7.6, 1.2], r: 0.5, name: 'Le sac de clubs', verb: 'Choisir un club dans', icon: '🎒', dur: 1.8, text: 'Avec le grand bois, la balle fait 160 m. Avec le petit fer, elle fait trois quarts de cette distance.', ask: { q: 'Combien de mètres avec le petit fer ?', answer: 120, hint: 'Un quart de 160, c\'est 40. Trois quarts : 3 × 40.' }, again: 'Grand bois : 160 m. Petit fer : 120 m.' });
    fxShow(L, sac, [makeRodPart([0, 0, 0], [0, 0, 0.7], 0.016, '#cbd5e1'), makeBlobPart(0.05, 0, 0, 0.08, 0.04, 0.045, 8, 4, '#1f2937')], -0.4, -7.6, 0.75, u => M4.mul(M4.T(0, 0, 0.35 * Math.sin(u * Math.PI)), M4.RY(2.4 * Math.sin(u * Math.PI))));
    L.put([makeCylPart(0, 0, 0, 0.14, 0.22, 12, '#94a3b8', '#64748b', { smooth: true }), ...[[0, 0], [0.07, 0.03], [-0.06, 0.05], [0.01, -0.07], [-0.05, -0.04]].map(q => makeBallPart(q[0], q[1], 0.23, 0.045, 7, 4, '#ffffff'))], -5.0, -7.5); L.solidCirc(-5.0, -7.5, 0.17);
    L.gadget({ id: 'seau', x: -4.5, y: -7.9, at: [-5.0, -7.5, 0.75], r: 0.5, name: 'Le seau de balles', verb: 'Compter', icon: '⚪', dur: 1.5, text: 'Un seau de 60 balles pour s\'entraîner. Un joueur en a déjà frappé deux tiers.', ask: { q: 'Combien de balles reste-t-il ?', answer: 20, hint: 'Un tiers de 60, c\'est 20. Il en a frappé deux tiers : il en reste un.' }, again: 'Vingt balles : de quoi s\'entraîner encore.' });
    /* ---------- l'arroseur, le râteau de la fosse de sable ---------- */
    L.put([makeCylPart(0, 0, 0, 0.09, 0.07, 10, '#1f2937', '#334155'), makeRodPart([0, 0, 0.07], [0, 0, 0.2], 0.022, '#94a3b8'), makeRodPart([-0.09, 0, 0.2], [0.09, 0, 0.23], 0.02, '#f59e0b')], 5.6, -1.4);
    const eau = L.gadget({ id: 'arroseur', x: 5.0, y: -1.8, at: [5.6, -1.4, 0.7], r: 0.55, name: 'L\'arroseur', verb: 'Ouvrir', icon: '💦', toggle: true, dur: 0.6, text: 'L\'arroseur fait un tour complet en 12 secondes.', ask: { q: 'De combien de degrés tourne-t-il chaque seconde ?', answer: 30, hint: 'Un tour, c\'est 360°. 360 ÷ 12.' }, again: 'L\'arroseur s\'ouvre ou se ferme : 30° par seconde.' });
    fxSpray(L, eau, 5.6, -1.4, 0.22, 14, ['#bae6fd', '#e0f2fe', '#7dd3fc'], 1.2, 0.5); L.glow(5.6, -1.4, 0.5, 0.9, '186,230,253', () => 0.4 * gadgetU(eau));
    const rateau = L.gadget({ id: 'rateau', x: 5.3, y: -8.4, at: [4.9, -9.3, 0.6], r: 0.55, name: 'Le râteau du bunker', verb: 'Ratisser avec', icon: '🏖️', dur: 3, text: 'La fosse de sable s\'appelle un bunker. Celle-ci est un rectangle d\'environ 14 m sur 10 m.', ask: { q: 'Quelle est son aire, en mètres carrés ?', answer: 140, hint: 'Longueur × largeur : 14 × 10.' }, again: 'Le sable est tout lisse : 140 m² ratissés.' });
    fxShow(L, rateau, [makeRodPart([0, 0, 0.04], [0.5, 0.3, 0.6], 0.016, '#a16207'), makeRotZBox(0, 0, 0.02, 0.06, 0.34, 0.03, 0.5, '#78350f', '#78350f', { includeBottom: true })], 4.9, -9.3, 0, u => M4.T(0.35 * Math.sin(u * TAU * 2), 0.12 * Math.sin(u * TAU), 0));
    L.put([makeRodPart([0, 0, 0.02], [0.62, 0.1, 0.02], 0.016, '#a16207'), makeRotZBox(0, 0, 0, 0.05, 0.3, 0.03, 0.15, '#78350f', '#78350f')], 5.75, -9.0);
    /* ---------- cinq balles perdues ---------- */
    BALLES.forEach(([x, y], i) => { const q = L.gadget({ id: 'balle' + i, group: 'balles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les balles perdues' : 'Une balle perdue', verb: 'Ramasser', icon: '⚪', done: 'Cinq balles perdues, retrouvées ! Le club t\'offre une tournée de limonade.' }); fxItem(L, q, [makeBallPart(0, 0, 0.055, 0.055, 9, 5, '#ffffff')]); });
    /* ---------- les gens du club ---------- */
    L.cast(-0.6, -9.0, 'Un champion', 'sportif', '« Sur un par 4, j\'ai mis 3 coups : mon score est −1. On appelle ça un birdie, un petit oiseau ! »'); L.cast(9.6, 4.4, 'Une joueuse', 'vacancier', '« Avec un vent de −10 m, ma balle va moins loin. Pour faire 110 m, je vise 120 m. »'); L.cast(-6.6, 7.4, 'Un vieux golfeur', 'grandpere', '« J\'ai fait +3, puis −3. Total : 0. Mes erreurs sont effacées ! »');
    L.spawn(-4.4, -9.0); L.dress({ on: [], gap: 2.6, mix: [['buisson', 3, '#4f9a4a', '#f9a8d4'], ['rocher', 2], ['massif', 1]], n: 9 }); L.details({ n: 40, mix: [['fleur', 2, '#fde68a'], ['fleur', 1, '#f9a8d4']] });
    return C;
  },
  quest: {
    title: 'Le drapeau d\'or', piece: 'la pointe de visée',
    intro: 'Le drapeau d\'or du club a disparu, avec un morceau du Compas à l\'intérieur. Ici, tout se compte en plus et en moins : à toi de jouer !',
    steps: [
      { lvl: '5e', title: 'La patronne du club', at: [-8, -8], who: { id: 'patronne', name: 'La patronne du club', look: 'capitaine', off: [0.4, 0.3] },
        clue: 'La patronne du club. Abscisse : −8. Ordonnée : −8.', hint: 'Deux nombres négatifs : à gauche de zéro, et en dessous.',
        found: '« Le voleur a joué ses cinq trous, puis il a filé avec mon drapeau ! Regarde le tableau des scores. »', proof: [['pt', [-8, -8], '(−8 ; −8)']] },
      { lvl: '5e', title: 'Deux totaux', at: [-2, 3], see: 'tableau',
        clue: 'Lis le tableau des scores. Abscisse : quel est le total de Léa ? Ordonnée : quel est le total de Tom ?', hint: 'Un total, c\'est la somme des cinq scores. Regroupe d\'abord ceux qui s\'effacent, comme +1 et −1.',
        trace: 'plume:#f8fafc', found: 'Léa : −2. Tom : 3. Au bord du lac, une balle marquée d\'un F.', quiz: { q: 'Au golf, le plus petit total gagne. Qui a gagné, entre Léa (−2), Tom (3) et Inès (3) ?', opts: ['Léa', 'Tom', 'Inès', 'Ils sont ex æquo'], ok: 0, why: '−2 est plus petit que 3 : Léa a joué moins de coups que le par.' },
        proof: [['pt', [-2, 3], '(−2 ; 3)']] },
      { lvl: '5e', title: 'La balle marquée d\'un F', at: [-1, 5],
        clue: 'Abscisse : quel est le score de 4 coups sur un par 5 ? Ordonnée : quel est le score de 8 coups sur un par 3 ?', hint: 'Le score, c\'est le nombre de coups moins le par : 4 − 5, puis 8 − 3.',
        trace: 'pas:#8a6d3b', found: 'Une deuxième balle marquée d\'un F, et des traces de pas qui repartent.', proof: [['pt', [-1, 5], '(−1 ; 5)']] },
      { lvl: '5e', title: 'Le chien du jardinier', at: [6, -5], who: { id: 'livr', name: 'La jardinière du club', look: 'jardiniere', off: [0.5, 0.3] },
        deliver: { item: { name: 'le chien de la jardinière', kind: 'dog', col: '#d6a35c', col2: '#f8fafc' }, spots: [[-7, -2], [7, -2], [-7, 2]], wrong: p => `« Ce n'est pas Birdie ! Celui-là était en (${R(p[0]).replace('+', '')} ; ${R(p[1]).replace('+', '')}). Pour le mien, calcule −3 − 4, puis −5 + 3. »` },
        clue: 'Le chien. Abscisse : −3 − 4. Ordonnée : −5 + 3. Ramène-le en (6 ; −5).', hint: 'Pars de −3 et recule de 4. Puis pars de −5 et avance de 3.', found: '« Birdie ! Il a mordu un drôle de joueur, qui se vantait de tricher. Il est parti vers le premier trou. »', proof: [['pt', [-7, -2], 'le chien'], ['pt', [6, -5], '']] },
      { lvl: '5e', title: 'Le score effacé', at: [4, -8],
        clue: 'Abscisse : −1 + 2 − 3 + 6. Ordonnée : −4 + 1 − 5.', hint: 'Ajoute d\'abord ensemble les nombres positifs, puis les négatifs.',
        trace: 'papier', found: 'Une carte de score déchirée : « Fairplay. −1, +3, −2, 0, −4. »', quiz: { q: 'Quel est le total de Fairplay : −1, +3, −2, 0 et −4 ?', opts: ['−4', '−10', '4', '−7'], ok: 0, why: '−1 + 3 = 2 ; 2 − 2 = 0 ; 0 + 0 = 0 ; 0 − 4 = −4.' }, proof: [['pt', [4, -8], '(4 ; −8)']] },
      { lvl: '5e', title: 'Le tricheur', at: [9, -11], who: { id: 'fairplay', ...THIEF('Fairplay le Tricheur', '#15803d', '#fde68a'), off: [-0.4, 0.3] },
        clue: 'Le voleur ! Abscisse : −2 + 11. Ordonnée : 3 − 14.', hint: 'Pour l\'ordonnée, pars de 3 et descends de 14 : tu passes sous zéro.',
        found: 'Fairplay le Tricheur ! « Un trou en un, tu parles… j\'avais mis la balle dedans avec la main. Tiens, ton drapeau. »', proof: [['pt', [9, -11], '(9 ; −11)']] }
    ]
  }
};
