/* Le musée des Mesures — un vrai musée, vu sans plafond : le grand hall et son squelette de dinosaure, la galerie des tableaux, la salle des machines,
   la salle égyptienne, la salle du ciel. Repère : l'origine O est au centre du musée ; 1 carreau = 3 m ; coordonnées de −7 à 7
   (5e : symétries, nombres relatifs, échelles, pourcentages, angles).
   Dix manipulations : dinosaure (on grimpe), tableau penché, miroir, engrenages, pendule, sarcophage, pyramide, lunette de la salle du ciel (un cadran d'angles),
   tours de Hanoï à quatre disques, pièces antiques à ramasser. Et aussi : la poursuite de Vernis la chapardeuse. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxShow, gearParts } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f5f5f4', top: '#a8a29e' }, MARBRE = '#ece7dd';
const SALLES = [[-7, -7, -3, 2, '#e7d5c4', 'La galerie des tableaux'], [3, -7, 7, 2, '#d6dde6', 'La salle des machines'], [-7, 2, 0, 7, '#ecdcaa', 'La salle égyptienne'], [0, 2, 7, 7, '#1e2a4a', 'La salle du ciel']];
const OS = '#f5f0e1';

export default {
  id: 'musee',
  label: 'Le musée des Mesures', icon: '🏛️', meta: '1 carreau = 3 m • origine au centre du musée', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('musee', { half: 7, salle: true, bg: '#1c1917', seed: 487, walkers: 7, crowd: ['tourist', 'kid', 'elder', 'guide', 'tourist', 'kid', 'peintre'] });
    const X = L.X, Y = L.Y;
    /* ---------- les sols, les murs : le hall au milieu (entrée en bas), une porte vers chaque salle ---------- */
    L.rect(-7, -7, 7, 7, MARBRE); for (const [x0, y0, x1, y1, col, name] of SALLES) { L.rect(x0, y0, x1, y1, col); L.poi(name, (x0 + x1) / 2, (y0 + y1) / 2, 0.8, `${name} du musée.`); }
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7], [-3, -7, -3, -3.7], [-3, -2.3, -3, 2], [3, -7, 3, -3.7], [3, -2.3, 3, 2],
      [-7, 2, -2.2, 2], [-0.8, 2, 0.8, 2], [2.2, 2, 7, 2], [0, 2, 0, 7]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('Le grand hall', 0, -3.4, 0.8, 'Le grand hall : sous la verrière, le squelette du diplodocus.');
    /* ---------- le hall : le squelette du dinosaure, son échafaudage ---------- */
    L.box(0, -0.5, 2.8, 0.9, 0.12, '#57534e', { top: '#78716c' });
    L.put([makeRodPart([-1.2, 0, 0.5], [0.7, 0, 0.75], 0.05, OS), makeRodPart([0.7, 0, 0.75], [1.15, 0, 1.3], 0.04, OS), makeBoxPart(1.08, -0.07, 1.26, 0.26, 0.14, 0.12, OS, OS, { includeBottom: true }), makeRodPart([-1.2, 0, 0.5], [-1.9, 0, 0.25], 0.03, OS),
      ...[-0.7, 0.3].flatMap(x => [-0.16, 0.16].map(y => makeRodPart([x, y, 0.12], [x, y * 0.6, 0.6], 0.035, OS))), ...[-0.8, -0.5, -0.2, 0.1, 0.4].map(x => makeRodPart([x, -0.18, 0.5], [x, 0.18, 0.5], 0.018, OS))], 0, -0.5);
    for (const d of [-0.2, 0.2]) L.rod([1.75 + d, -0.5, 0], [1.75 + d, -0.5, 1.3], 0.015, '#64748b');
    L.gadget({ id: 'dinosaure', x: 1.75, y: -1.15, at: [0, -0.5, 1.9], r: 0.5, name: 'Le squelette du diplodocus', verb: 'Grimper voir', icon: '🦕', dur: 7,
      text: "Le squelette du diplodocus : 24 m de la tête au bout de la queue. À la boutique, on vend sa maquette à l'échelle 1/40.",
      ask: { q: 'Quelle est la longueur de la maquette, en centimètres ?', answer: 60, hint: '24 m = 2 400 cm. À l\'échelle 1/40, on divise par 40.' },
      ride: { dur: 7, ease: false, at: u => { const k = Math.min(1, u / 0.4, (1 - u) / 0.4); return [X(1.75), Y(-1.15 + 0.6 * Math.min(1, k * 3)), 1.15 * k, 2.2]; } }, landed: 'Nez à nez avec le diplodocus : une bien petite tête pour un animal de 24 m !' });
    /* ---------- la vitrine du jeu ancien : des tours de Hanoï à quatre disques ---------- */
    L.box(-1.8, -5.7, 1.3, 0.44, 0.3, '#44403c', { top: '#78716c' }); for (const d of [-0.42, 0, 0.42]) L.cyl(-1.8 + d, -5.7, 0.02, 0.42, '#a16207', { z: 0.3, ghost: true });
    const tours = { fait: false };
    const jeuHanoi = L.gadget({ id: 'hanoi', x: -1.8, y: -5.0, at: [-1.8, -5.7, 1.1], r: 0.5, name: 'Le jeu des quatre disques', verb: 'Jouer au', icon: '🗼', dur: 1.5,
      text: "Dans une vitrine ouverte, un jeu très ancien : trois tiges et quatre disques d'ivoire. L'étiquette dit : « Déplacez la tour d'une tige à l'autre. Un seul disque à la fois, jamais un grand sur un petit. »",
      game: { kind: 'hanoi', n: 4, skin: { cols: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626'], forme: 'glace' }, rule: 'Amène les quatre disques sur la tige de droite. Touche une tige pour prendre son disque du dessus, puis une autre pour le poser. Un grand disque ne se pose jamais sur un plus petit.' },
      fire: () => { tours.fait = true; }, again: 'Quatre disques : 15 coups au moins, soit 2 × 2 × 2 × 2 − 1. Avec cinq disques, il en faudrait 31.' });
    [0.19, 0.15, 0.11, 0.07].forEach((r, k) => L.anim([makeCylPart(0, 0, 0, r, 0.05, 14, ['#dc2626', '#f59e0b', '#16a34a', '#2563eb'][k], '#fef3c7', { closeBottom: true })], () => (L.atTable(jeuHanoi) ? M4.T(0, 0, -50) : M4.T(X(-1.8 + (tours.fait ? 0.42 : -0.42)), Y(-5.7), 0.31 + k * 0.055))));
    /* ---------- la galerie des tableaux : le tableau penché sur son chevalet, le grand miroir ---------- */
    for (const y of [-5.6, -3.6, -1.4, 0.6]) L.box(-6.88, y, 0.06, 1.1, 0.36, ['#b91c1c', '#1d4ed8', '#15803d', '#a16207'][Math.round(y + 6) % 4], { z: 0.2, top: '#facc15', ghost: true });
    for (const d of [-0.25, 0.25]) L.rod([-5.9 + d, -6.2, 0], [-5.9, -6.05, 0.9], 0.018, '#78350f');
    const penche = L.gadget({ id: 'tableau', x: -5.2, y: -6.0, at: [-5.9, -6.1, 1.2], r: 0.5, name: 'Le tableau penché', verb: 'Redresser', icon: '🖼️', toggle: true, dur: 1.2,
      text: "Sur un chevalet, un tableau accroché de travers : il penche de 12°. Chaque petit coup de pouce le redresse de 3°.",
      ask: { q: 'Combien de coups de pouce faut-il pour le remettre droit ?', answer: 4, hint: 'Combien de fois 3° dans 12° ?' }, again: 'Le tableau se redresse… ou repenche.' });
    fxMove(L, penche, [makeBoxPart(-0.36, -0.02, -0.26, 0.72, 0.04, 0.52, '#facc15', '#fde047', { includeBottom: true }), makeBoxPart(-0.3, -0.03, -0.2, 0.6, 0.02, 0.4, '#0ea5e9', '#0ea5e9', { includeBottom: true })], -5.9, -6.12, 0.62, u => M4.RY(0.21 * (1 - u)));
    L.box(-6.86, 0.9, 0.08, 1.2, 0.8, '#bae6fd', { z: 0.05, top: '#e0f2fe', ghost: true });
    L.gadget({ id: 'miroir', x: -6.1, y: 0.9, at: [-6.8, 0.9, 1.2], r: 0.5, name: 'Le grand miroir', verb: 'Se regarder dans', icon: '🪞', dur: 1.5,
      text: "Un grand miroir. Ton reflet est ton symétrique par rapport au miroir : il semble aussi loin derrière la glace que tu es loin devant.",
      ask: { q: 'Tu te tiens à 120 cm du miroir. À combien de centimètres de toi ton reflet semble-t-il être ?', answer: 240, hint: '120 cm jusqu\'au miroir, et encore 120 cm derrière.' }, again: 'Ton reflet lève la main gauche quand tu lèves la droite.' });
    /* ---------- la salle des machines : les engrenages, le pendule ---------- */
    const GX = 6.0, GY = -4.0;
    const rouages = L.gadget({ id: 'engrenages', x: GX - 0.95, y: GY + 0.65, at: [GX - 0.4, GY, 0.8], r: 0.5, name: 'Les engrenages', verb: 'Tourner la manivelle de', icon: '⚙️', dur: 5,
      text: "Deux roues dentées qui s'engrènent : la petite a 12 dents, la grande 36. Une manivelle fait tourner la grande.",
      ask: { q: 'Quand la grande roue fait 5 tours, combien de tours fait la petite ?', answer: 15, hint: 'À chaque tour de la grande, 36 dents passent : la petite, qui n\'en a que 12, fait 3 tours.' }, again: 'Clic, clic, clic : la petite roue file trois fois plus vite.' });
    fxMove(L, rouages, gearParts(0.66, 36, '#a8a29e', '#d6d3d1'), GX, GY, 0, u => M4.RZ(-u * TAU + TAU / 72));
    fxMove(L, rouages, gearParts(0.22, 12, '#b45309', '#f59e0b'), GX - 0.95, GY, 0, u => M4.RZ(u * 3 * TAU));
    const PX = 5, PY = 0.4;
    for (const d of [-0.5, 0.5]) L.rod([PX + d, PY, 0], [PX, PY, 1.7], 0.02, '#64748b'); L.ring(PX, PY, 0.5, 0.56, '#94a3b8');
    const pendule = L.gadget({ id: 'pendule', x: PX, y: PY - 0.95, at: [PX, PY, 1.9], r: 0.5, name: 'Le pendule', verb: 'Lancer', icon: '🕰️', toggle: true, dur: 1,
      text: "Un grand pendule : une boule de laiton au bout d'un fil. Il fait un aller-retour en 8 secondes, toujours.",
      ask: { q: 'Combien d\'allers-retours fait-il en 2 minutes ?', answer: 15, hint: '2 minutes = 120 secondes. Combien de fois 8 secondes ?' }, again: 'Le pendule se balance ou s\'arrête.' });
    L.anim([makeRodPart([0, 0, 0], [0, 0, -1.4], 0.008, '#475569'), makeBallPart(0, 0, -1.45, 0.1, 8, 6, '#eab308')], t => M4.mul(M4.T(X(PX), Y(PY), 1.7), M4.RY(0.3 * gadgetU(pendule) * Math.sin(t * TAU / 8))));
    /* ---------- la salle égyptienne : la maquette de la pyramide, le sarcophage ---------- */
    L.cone(-2, 5.3, 0.85, 0.7, '#e3cf8f', { n: 4 });
    L.gadget({ id: 'pyramide', x: -2, y: 4.1, at: [-2, 5.3, 1.2], r: 0.5, name: 'La maquette de la pyramide', verb: 'Mesurer', icon: '🔺', dur: 1.5,
      text: "La maquette de la grande pyramide. La vraie a une base carrée de 230 m de côté.",
      ask: { q: 'Quelle distance parcourt-on en faisant le tour de la vraie pyramide, en mètres ?', answer: 920, hint: 'Le périmètre d\'un carré : 4 fois le côté.' }, again: '920 m de tour : presque un kilomètre !' });
    L.box(-6.4, 3.7, 0.5, 1.3, 0.3, '#a16207', { top: '#facc15' });
    const sarco = L.gadget({ id: 'sarcophage', x: -5.7, y: 3.7, at: [-6.4, 3.7, 0.9], r: 0.5, name: 'Le sarcophage', verb: 'Soulever le couvercle du', icon: '⚱️', dur: 3,
      text: "Un sarcophage doré. Il a été fabriqué il y a 3 300 ans, et les archéologues l'ont découvert il y a 120 ans.",
      ask: { q: 'Quel âge avait-il, en années, quand on l\'a découvert ?', answer: 3180, hint: '3 300 − 120.' }, again: 'Le couvercle se soulève : des bandelettes, et beaucoup de poussière.' });
    fxMove(L, sarco, [makeBoxPart(-0.25, -0.65, 0, 0.5, 1.3, 0.06, '#ca8a04', '#fde047', { includeBottom: true })], -6.4, 3.7, 0.3, u => M4.T(0, 0, 0.35 * Math.sin(u * Math.PI)));
    /* ---------- la salle du ciel : la lunette et son cadran d'angles, les planètes ---------- */
    const CX = 2.2, CY = 4.7, SUITE = [120, -45, 15], FIN = 90;
    L.disc(CX, CY, 0.9, '#334155', 32); L.ring(CX, CY, 0.78, 0.88, '#facc15', 32);
    for (let k = 0; k < 24; k++) { const a = k / 24 * TAU, r0 = k % 2 ? 0.7 : 0.6; L.line(CX + Math.cos(a) * r0, CY + Math.sin(a) * r0, CX + Math.cos(a) * 0.77, CY + Math.sin(a) * 0.77, '#e2e8f0', k % 2 ? 0.02 : 0.04); }
    C.floorText = C.floorText || []; for (const deg of [0, 90, 180, 270]) C.floorText.push({ x: X(CX + Math.cos(deg * TAU / 360) * 1.2), y: Y(CY + Math.sin(deg * TAU / 360) * 1.2), txt: String(deg), col: '#1e293b' });
    const lunette = L.gadget({ id: 'lunette', x: CX, y: CY - 1.2, at: [CX, CY, 1.2], r: 0.55, name: 'La lunette astronomique', verb: 'Orienter', icon: '🔭', dur: 6,
      text: "La lunette de la salle du ciel pivote sur un cadran gradué en degrés. Elle pointe vers 0°. Rappel du cartel : le sens direct est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles.",
      ask: [{ q: 'Tourne la lunette de 120° dans le sens direct, puis de 45° dans le sens indirect. Vers quelle graduation pointe-t-elle ?', answer: 75, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 120 − 45.' },
        { q: 'Encore 15° dans le sens direct : vers quelle graduation pointe-t-elle maintenant ?', answer: FIN, hint: '75 + 15.' }],
      fire: () => { lunette.vue = true; }, again: 'La lunette pointe vers 90° : pile sur Jupiter.' });
    const angle = () => { if (lunette.t < 0) return lunette.vue ? FIN : 0; let a = 0, u = Math.min(1, lunette.t / 5.5) * SUITE.length; for (const d of SUITE) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeCylPart(0, 0, 0.02, 0.12, 0.5, 10, '#475569', '#64748b'), makeRodPart([-0.2, 0, 0.62], [0.75, 0, 0.9], 0.06, '#e2e8f0'), makeRodPart([0.7, 0, 0.885], [0.82, 0, 0.92], 0.075, '#facc15')], () => M4.mul(M4.T(X(CX), Y(CY), 0), M4.RZ(angle() * TAU / 360)));
    [['#f59e0b', 0.16, 1.5, 0.25], ['#38bdf8', 0.1, 0.9, 0.6], ['#f87171', 0.07, 0.55, 1.1]].forEach(([col, r, d, v], i) => L.anim([makeBallPart(0, 0, 0, r, 10, 6, col)], t => M4.T(X(5.2 + Math.cos(t * v + i * 2) * d), Y(4.5 + Math.sin(t * v + i * 2) * d * 0.8), 1.3 + 0.2 * i)));
    L.anim([makeBallPart(0, 0, 0, 0.24, 10, 7, '#fde047')], () => M4.T(X(5.2), Y(4.5), 1.4)); L.glow(5.2, 4.5, 1.4, 1.2, '255,230,120', () => 0.8);
    /* ---------- cinq pièces antiques tombées d'une vitrine ---------- */
    [[-1.2, 1.2], [6.3, -6.3], [-6.2, -0.6], [-0.8, 6.2], [6.2, 6.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'piece' + i, group: 'pieces', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les pièces antiques' : 'Une pièce antique', verb: 'Ramasser', icon: '🪙',
        done: 'Cinq pièces antiques : chacune pèse 8 g d\'argent. 40 g remis en vitrine !' });
      fxItem(L, q, [makeCylPart(0, 0, 0, 0.06, 0.014, 10, '#cbd5e1', '#f1f5f9', { closeBottom: true })]);
    });
    fxShow(L, rouages, [makeRodPart([0, 0, 0.1], [0.3, 0, 0.1], 0.016, '#44403c'), makeCylPart(0.3, 0, 0.1, 0.022, 0.1, 6, '#dc2626', '#dc2626')], GX, GY, 0, u => M4.RZ(-u * TAU));
    /* ---------- les visiteurs à qui parler ---------- */
    L.cast(-1.6, -2.4, 'Une guide', 'guide', "« Notre diplodocus mesure 24 m, et pesait 12 tonnes de son vivant : le poids de deux éléphants. »");
    L.cast(-4.2, -3.9, 'Une peintre', 'peintre', "« Mon tableau fait 80 cm sur 60 cm. Je l'ai agrandi d'un dessin de 20 cm sur 15 cm : j'ai tout multiplié par 4. »");
    L.cast(4.2, -6.2, 'Un horloger', 'ouvrier', "« Trente-six dents contre douze : le rapport est de 3. La petite roue tourne trois fois plus vite, mais force trois fois moins. »");
    L.cast(-3.4, 6.2, 'Un égyptologue amateur', 'archeologue', "« La grande pyramide : 230 m de côté et 146 m de haut. On a mis vingt ans à la bâtir. »");
    L.chase(2, -6, 'Vernis la chapardeuse', { col: '#7c2d12', col2: '#fde68a', boast: 'J\'ai fait mes griffes sur un cadre doré.' });
    L.spawn(0, -6.3);
    L.dress({ on: 'tout', gap: 1.8, mix: [['ficus', 3], ['fauteuil', 2, '#7f1d1d'], ['jarre', 2], ['lampadaire', 2], ['plante', 2]], n: 12 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Nuit blanche au musée', piece: 'le rapporteur doré',
    intro: "Bienvenue au musée des Mesures, vu sans plafond : un grand hall et quatre salles. L'origine du repère est au centre du musée, et 1 carreau = 3 m : les coordonnées vont de −7 à 7. Cette nuit, le rapporteur doré du Compas d'Or a disparu de sa vitrine. Interroge les gardiens et les visiteurs, et touche à tout : ici, c'est permis !",
    steps: [
      { lvl: '5e', title: 'La gardienne', at: [0, -5], who: { id: 'gardiennemusee', name: 'La gardienne de nuit', look: 'gardien', off: [0.55, 0.3] },
        clue: "La gardienne de nuit t'attend dans le hall, au point (0 ; −5).",
        hint: "Abscisse 0 : reste sur l'axe des ordonnées. Arrête-toi à la graduation −5.",
        found: "« La vitrine du rapporteur doré était ouverte ce matin ! Le guide de la galerie des tableaux a entendu du bruit. Son abscisse est l'opposé de 5, son ordonnée vaut 1 − 3. »" },
      { lvl: '5e', title: 'Le guide de la galerie', at: [-5, -2], who: { id: 'guidemusee', name: 'Le guide de la galerie', look: 'guide', off: [0.5, 0.4] },
        clue: "Le guide de la galerie des tableaux. Son abscisse : l'opposé de 5. Son ordonnée : 1 − 3.",
        hint: "L'opposé de 5 est −5. Et 1 − 3 = −2 : le point (−5 ; −2).",
        found: "« Des pas sur le marbre, puis plus rien. La conservatrice, dans la salle des machines, se tient au symétrique de ma place, (−5 ; −2), par rapport à l'axe des ordonnées. »",
        proof: [['pt', [-5, -2], '(−5 ; −2)']] },
      { lvl: '5e', title: 'La conservatrice', at: [5, -2], who: { id: 'conservatrice', name: 'La conservatrice', look: 'ingenieure', off: [0.4, 0.5] },
        clue: "La conservatrice est au symétrique du point (−5 ; −2) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« Quelqu'un a touché à mes engrenages : il y a des poils dessus ! L'égyptologue a perdu son chat cette nuit, justement. Va voir l'égyptologue au point (−5 ; 5). »",
        quiz: { q: 'Une maquette est à l\'échelle 1/50. Un mur de 4 m y mesure…', opts: ['8 cm', '200 cm', '0,8 cm', '12,5 cm'], ok: 0, why: '4 m = 400 cm, et 400 ÷ 50 = 8 cm.' },
        proof: [['axis', [0, -7], [0, 7]], ['seg', [-5, -2], [5, -2], 1], ['pt', [-5, -2], ''], ['pt', [5, -2], 'symétrique']] },
      { lvl: '5e', title: "Le chat de l'égyptologue", at: [-5, 5], who: { id: 'livr', name: "L'égyptologue", look: 'archeologue', off: [0.55, 0.3] },
        deliver: { item: { name: "le chat de l'égyptologue", kind: 'cat', col: '#d6b98c', col2: '#78350f' }, spots: [[5, -5], [5, 5], [-5, -5]],
          wrong: p => `« Ce n'est pas Ramsès ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique de ma place, (−5 ; 5), par rapport à l'origine : les deux coordonnées changent de signe. »` },
        clue: "L'égyptologue est au point (−5 ; 5). Son chat Ramsès est au symétrique du point (−5 ; 5) par rapport à l'origine O, le centre du musée. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Symétrie par rapport à l'origine : l'opposé de l'abscisse, l'opposé de l'ordonnée.",
        found: "« Ramsès ! » Il était en (5 ; −5), dans la salle des machines. « Il renifle le papyrus de la vitrine, au point (−3 ; 3)… Quelqu'un a peint des signes dessus cette nuit ! »",
        proof: [['seg', [-5, 5], [5, -5], 1], ['pt', [0, 0], 'O'], ['pt', [-5, 5], ''], ['pt', [5, -5], 'le bon']] },
      { lvl: '5e', title: 'Le papyrus', at: [-4, -1],
        code: { kind: 'egypte', msg: [['Abscisse : ', 12, ' − ', 16], ['Ordonnée : ', 14, ' − ', 15]], sign: { at: [-3, 3], name: 'le papyrus de la vitrine' }, paper: { at: [2, -4] } },
        clue: "Sur le papyrus de la vitrine, au point (−3 ; 3), quelqu'un a peint deux soustractions avec des signes égyptiens. Le cartel qui explique ces signes s'est décroché : il est au point (2 ; −4). Ramasse-le, lis le papyrus, puis va au point que donnent les calculs.",
        hint: "Ouvre ta sacoche : sur le cartel, un bâton vaut 1 et une anse vaut 10. Traduis les quatre nombres. Attention : dans chaque soustraction, on enlève plus que ce qu'on a, le résultat est négatif.",
        trace: 'pattes:#7c2d12', found: "12 − 16 = −4 et 14 − 15 = −1 : le point (−4 ; −1). Des traces de pattes vernies partent de là… Elles mènent à la salle du ciel. Le voleur y est : abscisse, 20 % de 20 ; ordonnée, 25 % de 20.",
        quiz: { q: 'Sur un papyrus : 3 anses et 2 bâtons. Quel nombre est-ce ?', opts: ['32', '23', '5', '302'], ok: 0, why: '3 anses valent 30 et 2 bâtons valent 2 : 30 + 2 = 32.' },
        proof: [['pt', [-4, -1], '(−4 ; −1)']] },
      { lvl: '5e', title: 'Le voleur', at: [4, 5], who: { id: 'chatvernis', ...THIEF('Le Chat Vernis', '#44403c', '#facc15'), off: [0.5, 0.4] },
        clue: "Le voleur est dans la salle du ciel. Son abscisse : 20 % de 20. Son ordonnée : 25 % de 20.",
        hint: "20 % de 20 : un cinquième de 20, soit 4. 25 % de 20 : un quart de 20, soit 5. Le point (4 ; 5).",
        found: "Le Chat Vernis, sous les planètes ! « Miaou… 4 et 5. Je voulais mesurer l'angle entre deux étoiles. Tiens, ton rapporteur. »",
        proof: [['pt', [4, 5], '(4 ; 5)']] }
    ]
  }
};
