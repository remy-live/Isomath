/* Le campement du cirque — un vrai campement dans un pré, sans rues : le Grand Chapiteau au milieu, sept roulottes en demi-cercle derrière lui,
   la ménagerie et l'enclos de l'éléphant d'un côté, la piste d'entraînement et le canon de l'autre, la caisse au portail. Allées de sciure.
   Repère : l'origine O est juste devant l'entrée du chapiteau ; 1 carreau = 10 m ; coordonnées de −7 à 7 (nombres relatifs).
   Onze manipulations (game/gadgets.js) : canon, trapèze, cloche, ballons, haltère, billet, chamboule-tout, orgue, lampions, éléphant, quilles à ramasser.
   Thèmes de l'enquête (5e) : repérage avec des relatifs, symétrie axiale et centrale, déplacement, milieu, opposé. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, fmtFr, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { emote, W } from '../game/world.js';
import { makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { balloonParts, fxItem, fxMove, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { arcPts, makeLieu } from '../world/lieu.js';

const SCIURE = '#e3cf9a', PRE = '#cfe3ae';

export default {
  id: 'cirque',
  label: 'Le campement du cirque', icon: '🎪', meta: '1 carreau = 10 m • origine devant le chapiteau', yaw: 0.7, pitch: 0.82, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('cirque', { dust: '#e8d5a6', crowd: ['kid', 'tourist', 'forain', 'kid', 'plain', 'clown', 'shopper', 'jongleur', 'elder', 'palefrenier'], half: 7, ground: PRE, seed: 269, walkers: 10 });
    const X = L.X, Y = L.Y;
    /* ---------- le pré, les allées de sciure ---------- */
    L.disc(0, 2.5, 3.0, SCIURE); L.path([[0, -7], [0, 0.4]], 0.95, SCIURE); L.path([[-5.2, -3], [4.2, -3]], 0.7, SCIURE);
    L.path([[-5, 0], [-2.7, 1.2]], 0.6, SCIURE); L.path([[2.7, 1.2], [4.2, 0.6]], 0.6, SCIURE); L.rect(-6.5, -6.5, -3.3, -4.3, '#e2cf9f');
    /* la clôture du pré et le portail (deux mâts et une banderole) */
    L.fence([[0.9, -6.8], [6.8, -6.8], [6.8, 6.8], [-6.8, 6.8], [-6.8, -6.8], [-0.9, -6.8]], { h: 0.24, col: '#f8fafc', step: 0.68 });
    for (const s of [-1, 1]) { L.cyl(s * 0.9, -6.8, 0.07, 1.3, '#dc2626', { top: '#facc15' }); L.cone(s * 0.9, -6.8, 0.1, 0.16, '#facc15', { z: 1.3, ghost: true }); }
    L.box(0, -6.8, 1.8, 0.05, 0.3, '#dc2626', { z: 1.0, top: '#facc15', ghost: true });
    for (let k = -3; k <= 3; k++) L.box(k * 0.24, -6.83, 0.1, 0.02, 0.12, '#facc15', { z: 1.09, ghost: true });
    L.look(0, -6.3, 0.5, 'Le portail', 'Le portail du campement : « CIRQUE PYTHAGORE ». Sept étoiles dorées sur la banderole.',
      { q: 'Chaque étoile a 5 branches. Combien de branches pour les 7 étoiles ?', answer: 35, hint: '7 étoiles de 5 branches : une multiplication.' });
    /* ---------- le Grand Chapiteau (on y entre : passage vers « Sous le chapiteau ») ---------- */
    L.lm('chapiteau', 0, 2.5, Math.PI, 'Le Grand Chapiteau', { s: 2.6, at: [0, 0], text: "Le Grand Chapiteau : une toile ronde rayée de rouge et de blanc, tendue sur son mât. L'origine du repère est juste devant son entrée." });
    L.passage(0, -0.05, 'Le Grand Chapiteau', 'chapiteau', "« Le spectacle n'est pas prêt ! » La vis de réglage du trapèze a disparu : retrouve-la d'abord, et le chapiteau ouvrira.");
    /* ---------- les sept roulottes, en demi-cercle derrière le chapiteau : une tous les 30° ---------- */
    for (let k = 0; k < 7; k++) { const a = k * Math.PI / 6; L.lm('roulotte', Math.cos(a) * 5.4, 1 + Math.sin(a) * 5.4, a + Math.PI / 2); }
    L.poi('Les roulottes', 0, 6.4, 0.9, 'Les roulottes des artistes : il y en a sept, rangées en demi-cercle derrière le chapiteau.');
    L.look(0, 5.75, 0.6, 'La roulotte de Monsieur Loyal', 'La roulotte de Monsieur Loyal, au milieu du demi-cercle. Les sept roulottes sont régulièrement espacées, de la première à la dernière : un demi-tour, 180°.',
      { q: "Quel angle y a-t-il entre deux roulottes voisines, en degrés ? (7 roulottes : 6 intervalles)", answer: 30, hint: 'Partage 180° en 6 intervalles égaux.' });
    /* le feu de camp des artistes */
    L.cyl(-2.6, 4.5, 0.2, 0.05, '#78716c', { top: '#44403c' }); L.cone(-2.6, 4.5, 0.09, 0.24, '#f97316', { z: 0.05, ghost: true }); L.cone(-2.6, 4.5, 0.05, 0.32, '#facc15', { z: 0.05, ghost: true });
    L.look(-2.6, 4.5, 0.6, 'Le feu de camp', 'Le feu de camp des artistes. Autour, trois bûches servent de bancs.');
    for (const [x, y, a] of [[-3.25, 4.6, 1.4], [-2.3, 5.1, 0.3], [-2.15, 4.05, 2.2]]) L.box(x, y, 0.44, 0.13, 0.1, '#92400e', { ang: a, top: '#b45309' });
    /* ---------- la caisse, près du portail ---------- */
    L.box(-1.7, -5.4, 0.7, 0.8, 0.62, '#b91c1c', { top: '#b91c1c' }); L.box(-1.7, -5.4, 0.86, 0.96, 0.06, '#facc15', { z: 0.62, ghost: true });
    L.box(-1.34, -5.4, 0.02, 0.46, 0.22, '#bae6fd', { z: 0.3, ghost: true }); L.box(-1.28, -5.4, 0.14, 0.5, 0.03, '#7c2d12', { z: 0.27, ghost: true });
    L.poi('La caisse', -1.7, -5.4, 0.9, 'La caisse du cirque : une guérite rouge au toit jaune. Tarifs affichés : adulte 12 €, enfant 7 €.');
    const billet = L.gadget({ id: 'billet', x: -0.95, y: -5.4, at: [-1.3, -5.4, 0.75], r: 0.6, name: 'La caisse', verb: 'Prendre un billet', icon: '🎟', dur: 2.2,
      text: 'La caisse du cirque. Tarifs : 12 € la place adulte, 7 € la place enfant.',
      ask: { q: 'Combien paient 2 adultes et 3 enfants, en euros ?', answer: 45, hint: '2 × 12 pour les adultes, 3 × 7 pour les enfants, puis ajoute.' }, again: 'Un billet de plus : 12 € pour un adulte, 7 € pour un enfant.' });
    fxShow(L, billet, [makeBoxPart(-0.01, -0.08, 0, 0.02, 0.16, 0.09, '#fde047', '#fde047', { includeBottom: true })], -1.24, -5.4, 0.32, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.3));
    /* ---------- la ménagerie : deux cages et l'enclos de l'éléphant ---------- */
    L.lm('cage', -6.0, -0.8, -Math.PI / 2, 'La ménagerie', { at: [-5, -1], text: 'La ménagerie : deux roulottes-cages aux barreaux dorés.' }); L.lm('cage', -6.0, -2.6, -Math.PI / 2);
    L.look(-5.4, -0.8, 0.6, 'La cage du lion', 'Le lion fait la sieste derrière ses barreaux dorés. Un lion dort environ 20 heures par jour.',
      { q: 'Combien d\'heures par jour reste-t-il éveillé ?', answer: 4, hint: 'Une journée dure 24 heures.' });
    L.look(-5.4, -2.6, 0.6, 'La cage du tigre', 'Le tigre. Sur la pancarte : « 9 barreaux de chaque côté de la cage, 2 côtés ».',
      { q: 'Combien de barreaux en tout ?', answer: 18, hint: '2 côtés de 9 barreaux.' });
    L.fence([[-6.5, -4.3], [-3.3, -4.3], [-3.3, -6.5], [-6.5, -6.5], [-6.5, -4.3]], { h: 0.3, col: '#8d6e4f' });
    L.animals('elephant', -4.9, -5.4, 1, { r: 0.6, speed: 0.22 });
    L.cyl(-3.75, -4.75, 0.2, 0.14, '#64748b', { top: '#38bdf8', ghost: true }); L.box(-6.1, -4.75, 0.4, 0.3, 0.24, '#eab308', { top: '#fde047', ghost: true });
    L.poi("L'enclos de l'éléphant", -4.9, -5.4, 1.0, "L'enclos de l'éléphant : une clôture de bois, une bassine d'eau, une botte de foin.");
    const elephant = L.gadget({ id: 'elephant', x: -4.9, y: -3.95, at: [-4.9, -5.4, 1.0], name: "L'éléphant", verb: 'Nourrir', icon: '🐘', dur: 3.5,
      text: "L'éléphant Dix-Tonnes tourne dans son enclos. Il mange 150 kg de foin par jour. Une botte de foin pèse 25 kg.",
      ask: { q: 'Combien de bottes de foin mange-t-il par jour ?', answer: 6, hint: 'Combien de fois 25 kg dans 150 kg ?' }, again: 'Dix-Tonnes te remercie à sa façon : une bonne douche !' });
    fxSpray(L, elephant, -3.75, -4.75, 0.2, 14, ['#38bdf8', '#7dd3fc', '#bae6fd'], 1.2, 0.5, { dir: 1.7, fan: 1.4, rate: 1.4 });
    /* ---------- le portique du trapèze : on y monte et on se balance ---------- */
    L.lm('trapeze', -3.3, -1.9, 0, 'Le portique du trapèze', { s: 1.4, at: [-3, -1], text: 'Le portique du trapèze : deux mâts rouges, la barre tout en haut, le filet dessous.' });
    const PV = [-3.3, -1.9, 1.82], ROPE = 0.55, AMP = 1.0;   /* le pivot du trapèze, la longueur des cordes, l'amplitude du balancement */
    const swing = s => -AMP * Math.cos(s * TAU * 2.5);   /* angle du trapèze pendant le balancement : deux allers-retours et demi */
    const trapAt = u => {   /* le trajet du détective : il marche au mât, grimpe, se balance, lâche la barre, rebondit dans le filet et redescend */
      const S0 = [-3.3, -1.05, 0], F = [-4.12, -1.9, 0], mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k], bar = th => [PV[0] + ROPE * Math.sin(th), PV[1], PV[2] - ROPE * Math.cos(th) - 0.44];
      if (u < 0.12) return [...mix(S0, F, u / 0.12), Math.PI];
      if (u < 0.3) return [F[0], F[1], (u - 0.12) / 0.18 * 1.3, 0];
      if (u < 0.34) return [...mix([F[0], F[1], 1.3], bar(swing(0)), (u - 0.3) / 0.04), 0];
      if (u < 0.8) return [...bar(swing((u - 0.34) / 0.46)), 0];
      if (u < 0.9) { const k = (u - 0.8) / 0.1, b = bar(swing(1)); return [b[0] + (PV[0] - b[0]) * k, PV[1], b[2] + (0.36 - b[2]) * k + 0.5 * Math.sin(k * Math.PI), 0]; }
      const k = (u - 0.9) / 0.1; return [PV[0], PV[1] + (S0[1] - PV[1]) * k, 0.36 * (1 - k) + 0.3 * Math.sin(k * Math.PI), Math.PI / 2];
    };
    const trap = L.gadget({ id: 'trapeze', x: -3.3, y: -1.05, at: [-3.3, -1.9, 2.0], name: 'Le trapèze', verb: 'Monter', icon: '🤸', dur: 9,
      text: "Le trapèze volant ! On grimpe au mât, on attrape la barre et on se balance au-dessus du filet. Ici, un aller-retour du trapèze dure 4 secondes.",
      ask: { q: "Combien d'allers-retours le trapèze fait-il en 1 minute ?", answer: 15, hint: 'Une minute, c\'est 60 secondes : combien de fois 4 secondes ?' },
      ride: { dur: 9, pose: 'hang', at: u => { const q = trapAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; } }, landed: 'Quel numéro ! Tu peux remonter quand tu veux.' });
    L.anim([makeRodPart([0, -0.16, -ROPE], [0, 0.16, -ROPE], 0.012, '#f8fafc'), makeRodPart([0, -0.16, 0], [0, -0.16, -ROPE], 0.006, '#cbd5e1'), makeRodPart([0, 0.16, 0], [0, 0.16, -ROPE], 0.006, '#cbd5e1')], t => {
      const u = GAD.ride === trap ? trap.t / 9 : -1, th = u >= 0.3 && u < 0.8 ? swing(Math.max(0, (u - 0.34) / 0.46)) : 0.28 * Math.sin(t * 1.5);
      return M4.mul(M4.T(X(PV[0]), Y(PV[1]), PV[2]), M4.RY(-th));
    });
    /* ---------- l'haltère de l'hercule ---------- */
    L.box(-1.9, -3.9, 0.9, 0.5, 0.06, '#7c2d12', { top: '#b45309' });
    const haltere = L.gadget({ id: 'haltere', x: -1.9, y: -3.3, at: [-1.9, -3.9, 0.8], r: 0.6, name: "L'haltère de l'hercule", verb: 'Soulever', icon: '🏋', dur: 2.6,
      text: "L'haltère de l'hercule du cirque : une barre de 10 kg, et deux disques de 20 kg de chaque côté.",
      ask: { q: 'Combien pèse l\'haltère en tout, en kilogrammes ?', answer: 90, hint: 'Quatre disques de 20 kg, plus la barre de 10 kg.' }, again: 'Et hop, 90 kg au-dessus de la tête !' });
    fxMove(L, haltere, [makeRodPart([-0.36, 0, 0.14], [0.36, 0, 0.14], 0.014, '#94a3b8'), ...[-0.34, -0.27, 0.27, 0.34].map(x => makeCylHorizX(x, 0, 0.14, 0.11, 0.045, 12, '#1f2937', '#475569'))],
      -1.9, -3.9, 0.06, u => M4.T(0, 0, Math.sin(u * Math.PI) * 0.5));
    /* ---------- le canon et son filet : on est tiré d'un bout à l'autre ---------- */
    L.put([makeCylHorizY(0.18, -0.17, 0.14, 0.14, 0.06, 10, '#7c2d12', '#facc15'), makeCylHorizY(0.18, 0.17, 0.14, 0.14, 0.06, 10, '#7c2d12', '#facc15'), makeBoxPart(-0.1, -0.12, 0, 0.5, 0.24, 0.1, '#7c2d12', '#92400e')], 5.6, -5.5);
    L.solidRect(5.6, -5.5, 0.9, 0.5); L.poi('Le canon', 5.6, -5.5, 0.9, "Le canon de l'homme-canon, pointé vers son filet : 3 carreaux plus loin, sur la même ordonnée.");
    /* Le canon se règle : la poudre du jour fixe la durée du vol, à l'élève de choisir la vitesse qui fait 30 m. Trop lent, on tombe avant le filet ; trop fort, on le dépasse. */
    const BOUCHE = 5.3, FILET = 3, tir = { k: -1, vol: 2, v: 15 };   /* abscisse de la bouche, distance du filet en carreaux, réglage du tir en cours */
    const POUDRES = [[2, [10, 15, 20]], [1.5, [10, 20, 25]], [2.5, [8, 12, 16]], [3, [5, 8, 10]]];   /* [durée du vol en s, vitesses proposées en m/s] : une seule fait 30 m */
    const portee = () => tir.v * tir.vol, way = pts => pts.map(p => [X(p[0]), Y(p[1]), p[2]]);
    const canon = L.gadget({ id: 'canon', x: 5.6, y: -4.8, at: [5.6, -5.5, 0.95], name: 'Le canon', verb: 'Entrer dans le canon', icon: '💥', dur: 3.4,
      text: "Le canon de l'homme-canon ! Le filet est à 3 carreaux de la bouche du canon, soit 30 m. Selon la poudre du jour, le vol dure plus ou moins longtemps : à toi de régler la vitesse pour tomber pile dans le filet.",
      choose: {
        setup() { tir.k = (tir.k + 1) % POUDRES.length; tir.vol = POUDRES[tir.k][0]; },
        text: () => `Poudre du jour : le vol durera ${fmtFr(tir.vol, tir.vol % 1 ? 1 : 0)} seconde${tir.vol >= 2 ? 's' : ''}. Le filet est à 30 m. À quelle vitesse régler le canon ?`,
        opts: () => POUDRES[tir.k][1].map(v => ({ label: `${v} m/s`, value: v, good: v * tir.vol === FILET * 10 })),
        pick(v) {
          tir.v = v; const x = BOUCHE - portee() / 10, hit = portee() === FILET * 10, depart = [[5.6, -4.8, 0], [5.85, -5.5, 0.26], [5.4, -5.5, 0.5]];
          canon.ride.pts = way(hit ? [...depart, ...arcPts([BOUCHE, -5.5, 0.55], [x, -5.5, 0.36], 1.5, 14), ...arcPts([x, -5.5, 0.36], [x - 1, -5.5, 0], 0.5, 6)] : [...depart, ...arcPts([BOUCHE, -5.5, 0.55], [x, -5.5, 0], 1.5, 16)]);
        }
      },
      ride: { dur: 3.4, ease: false, pose: 'fly', pts: [[5.6, -4.8, 0], [BOUCHE, -5.5, 0.55]], after: () => { if (portee() !== FILET * 10) emote(W.player, 'think', 2.2); } },
      sfx: [[90, 0.5, 'sawtooth', 0.09, 0.25], [60, 0.7, 'sine', 0.09, 0.25]],
      landed: () => { const d = portee(), t = fmtFr(tir.vol, tir.vol % 1 ? 1 : 0), calc = `${tir.v} × ${t} = ${fmtFr(d, d % 1 ? 1 : 0)} m`;
        return d === 30 ? `Pile dans le filet : ${calc} !` : d < 30 ? `Patatras, dans la sciure ! ${calc} : il manquait ${fmtFr(30 - d, (30 - d) % 1 ? 1 : 0)} m pour atteindre le filet.` : `Trop fort ! ${calc} : tu as dépassé le filet de ${fmtFr(d - 30, (d - 30) % 1 ? 1 : 0)} m. Aïe.`; } });
    fxMove(L, canon, [makeRodPart([0.28, 0, 0.22], [-0.34, 0, 0.56], 0.1, '#1f2937'), makeRodPart([-0.3, 0, 0.54], [-0.36, 0, 0.57], 0.115, '#facc15')], 5.6, -5.5, 0, u => M4.T(u > 0.12 && u < 0.3 ? 0.08 : 0, 0, 0));
    fxSpray(L, canon, 5.25, -5.5, 0.58, 10, ['#e5e7eb', '#9ca3af', '#fde047'], 0.7, 0.3, { dir: Math.PI, fan: 1.2, rate: 1.6 });
    for (const [dx, dy] of [[-0.6, -0.45], [0.6, -0.45], [-0.6, 0.45], [0.6, 0.45]]) { L.cyl(2.3 + dx, -5.5 + dy, 0.03, 0.36, '#475569'); }
    L.box(2.3, -5.5, 1.2, 0.9, 0.012, '#f8fafc', { z: 0.34, alpha: 0.55, ghost: true });
    /* ---------- la piste d'entraînement et ses trois chevaux ---------- */
    L.lm('piste', 4.7, -1.8, 0, "La piste d'entraînement", { s: 1.5, at: [5, -2] }); L.animals('cheval', 4.7, -1.8, 3, { r: 0.72, speed: 0.5, z: 0.03 });
    L.look(4.7, -0.45, 0.6, "La piste d'entraînement", "Trois chevaux tournent sur la piste, à égale distance les uns des autres.",
      { q: 'Un tour complet fait 360°. Quel angle sépare deux chevaux voisins, en degrés ?', answer: 120, hint: 'Partage 360° en 3 parts égales.' });
    /* ---------- le chamboule-tout : une pyramide de dix boîtes ---------- */
    L.box(2.6, -1.1, 0.9, 0.36, 0.3, '#1d4ed8', { top: '#f8fafc' });
    const chamb = L.gadget({ id: 'chamboule', x: 2.6, y: -1.9, at: [2.6, -1.1, 0.85], r: 0.6, name: 'Le chamboule-tout', verb: 'Lancer la balle', icon: '🎯', dur: 2.4,
      text: 'Le chamboule-tout : une pyramide de boîtes de conserve sur une table bleue. 4 boîtes en bas, puis 3, puis 2, puis 1 tout en haut.',
      ask: { q: 'Combien de boîtes y a-t-il en tout ?', answer: 10, hint: 'Ajoute les quatre étages : 4 + 3 + 2 + 1.' }, again: 'Patatras ! Les dix boîtes volent, et le forain les remet en place.' });
    for (let row = 0; row < 4; row++) for (let k = 0; k < 4 - row; k++) {
      const bx = (k - (3 - row) / 2) * 0.09, bz = 0.3 + row * 0.085, dir = bx * 8 + (k % 2 ? 0.6 : -0.6), col = ['#dc2626', '#facc15', '#16a34a'][(row + k) % 3];
      fxMove(L, chamb, [makeCylPart(0, 0, 0, 0.036, 0.08, 8, col, '#e5e7eb', { closeBottom: true })], 2.6 + bx, -1.1, bz, u => { const k2 = u < 0.25 ? 0 : (u - 0.25) / 0.75; return k2 ? M4.mul(M4.T(dir * 0.5 * k2, 0.5 * k2, 1.2 * k2 * (1 - k2) - (bz - 0.02) * k2), M4.RX(k2 * 9)) : M4.I(); });
    }
    fxShow(L, chamb, [makeDomePart(0, 0, 0, 0.04, 0.04, 0.04, 8, 4, '#f8fafc', { closeBottom: true })], 2.6, -1.9, 0.4, u => M4.T(0, Math.min(1, u / 0.25) * 0.8, Math.sin(Math.min(1, u / 0.25) * Math.PI) * 0.25));
    /* ---------- l'orgue de barbarie ---------- */
    L.box(1.5, -4.0, 0.5, 0.36, 0.3, '#7c2d12', { z: 0.1, top: '#92400e' }); L.solidRect(1.5, -4.0, 0.5, 0.36);
    L.put([makeCylHorizY(-0.18, -0.2, 0.1, 0.1, 0.03, 10, '#1f2937', '#facc15'), makeCylHorizY(0.18, -0.2, 0.1, 0.1, 0.03, 10, '#1f2937', '#facc15'), makeCylHorizY(-0.18, 0.2, 0.1, 0.1, 0.03, 10, '#1f2937', '#facc15'), makeCylHorizY(0.18, 0.2, 0.1, 0.1, 0.03, 10, '#1f2937', '#facc15'),
      ...[-0.16, -0.08, 0, 0.08, 0.16].map((x, i) => makeCylPart(x, -0.08, 0.4, 0.025, 0.1 + i * 0.03, 6, '#facc15', '#fde047'))], 1.5, -4.0);
    const orgue = L.gadget({ id: 'orgue', x: 1.5, y: -3.3, at: [1.5, -4.0, 0.85], r: 0.6, name: "L'orgue de barbarie", verb: 'Tourner la manivelle', icon: '🎶', toggle: true, dur: 0.4,
      text: "Un orgue de barbarie sur son chariot : cinq tuyaux dorés, une manivelle. Chaque tour de manivelle joue 4 notes. Tourne, et la musique part !",
      again: 'Manivelle lancée ou arrêtée : 4 notes à chaque tour.', sfx: [[523, 0.16, 'square', 0.04, 0], [659, 0.16, 'square', 0.04, 0.17], [784, 0.16, 'square', 0.04, 0.34], [659, 0.16, 'square', 0.04, 0.51], [523, 0.3, 'square', 0.04, 0.68]] });
    L.anim([makeRodPart([0, 0, 0], [0.1, 0, 0], 0.01, '#facc15'), makeRodPart([0.1, 0, 0], [0.1, 0.07, 0], 0.012, '#1f2937')], t => M4.mul(M4.T(X(1.76), Y(-4.0), 0.28), M4.RX(orgue.on ? t * 6 : 0)));
    fxRise(L, orgue, 1.5, -4.0, 0.6, 6, ['#f472b6', '#38bdf8', '#facc15', '#4ade80'], 1.1, { size: 0.06 });
    /* ---------- la cloche de la parade et les ballons, de part et d'autre de l'entrée du chapiteau ---------- */
    L.cyl(1.3, -0.2, 0.04, 0.95, '#7c2d12'); L.box(1.3, -0.36, 0.04, 0.32, 0.04, '#7c2d12', { z: 0.9, ghost: true });
    const cloche = L.gadget({ id: 'cloche', x: 1.3, y: -0.95, at: [1.3, -0.5, 1.15], r: 0.6, name: 'La cloche de la parade', verb: 'Sonner', icon: '🔔', dur: 3,
      text: 'La cloche de la parade, accrochée à sa potence. Elle sonne 3 coups avant chaque numéro. Ce soir, il y a 8 numéros au programme.',
      ask: { q: 'Combien de coups de cloche en tout pendant le spectacle ?', answer: 24, hint: '8 numéros, 3 coups chacun.' }, again: 'Ding, ding, ding !',
      sfx: [[1320, 0.5, 'sine', 0.08, 0], [1320, 0.5, 'sine', 0.08, 0.6], [1320, 0.7, 'sine', 0.08, 1.2]] });
    fxMove(L, cloche, [makeConePart(0, 0, -0.2, 0.1, 0.16, 10, '#facc15', { closeBottom: true }), makeRodPart([0, 0, -0.04], [0, 0, 0], 0.008, '#78350f'), makeDomePart(0, 0, -0.24, 0.03, 0.03, 0.03, 6, 3, '#78350f', { closeBottom: true })],
      1.3, -0.5, 0.9, u => M4.RX(u > 0 ? Math.sin(u * 30) * 0.7 * (1 - u) : 0));
    L.cyl(-1.3, -0.2, 0.035, 0.5, '#475569');
    const ballons = L.gadget({ id: 'ballons', x: -1.3, y: -0.95, at: [-1.3, -0.2, 1.3], r: 0.6, name: 'Les ballons', verb: 'Lâcher', icon: '🎈', dur: 5,
      text: 'Une grappe de 12 ballons attachée à un piquet. Le tiers des ballons sont rouges, les autres sont bleus ou jaunes.',
      ask: { q: 'Combien de ballons sont rouges ?', answer: 4, hint: 'Le tiers de 12 : partage 12 en 3 parts égales.' }, again: 'Les 12 ballons s\'envolent… et le clown en regonfle 12 autres.' });
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4, r = 0.07 + (i % 3) * 0.06, col = i % 3 === 0 ? '#dc2626' : i % 3 === 1 ? '#2563eb' : '#facc15';   /* 4 rouges, 4 bleus, 4 jaunes */
      fxMove(L, ballons, balloonParts(col), -1.3 + Math.cos(a) * r, -0.2 + Math.sin(a) * r, 0.76 + (i % 4) * 0.09, (u, t) => M4.T(Math.sin(t * 1.3 + i) * 0.02 + u * Math.sin(i * 1.9) * 0.8, u * Math.cos(i * 1.3) * 0.6, u * u * 5));
    }
    /* ---------- les lampions : quatre guirlandes de neuf, du sommet du chapiteau à quatre mâts ---------- */
    L.box(3.4, 2.0, 0.6, 0.45, 0.4, '#475569', { top: '#64748b' }); L.box(3.4, 1.76, 0.2, 0.03, 0.16, '#facc15', { z: 0.14, ghost: true });
    const lampions = L.gadget({ id: 'lampions', x: 3.4, y: 1.35, at: [3.4, 2.0, 0.9], r: 0.6, name: 'Le groupe électrogène', verb: 'Basculer le levier', icon: '💡', toggle: true, dur: 0.5,
      text: 'Le groupe électrogène du cirque, avec son gros levier jaune. Il alimente 4 guirlandes de 9 lampions, tendues du sommet du chapiteau jusqu\'à quatre mâts.',
      ask: { q: 'Combien de lampions s\'allument quand on bascule le levier ?', answer: 36, hint: '4 guirlandes de 9 lampions.' }, again: 'Clac ! Les 36 lampions changent d\'état.' });
    const bulbs = [];
    for (const [px, py] of [[3.6, -0.4], [-3.6, -0.4], [1.35, 5.75], [-1.35, 5.75]]) {
      L.cyl(px, py, 0.04, 1.3, '#7c2d12'); L.rod([0, 2.5, 2.75], [px, py, 1.3], 0.006, '#334155');
      for (let k = 1; k <= 9; k++) { const u = k / 10, x = px * u, y = 2.5 + (py - 2.5) * u, z = 2.75 + (1.3 - 2.75) * u - 0.1; C.parts.push(makeBoxPart(X(x) - 0.03, Y(y) - 0.03, z, 0.06, 0.06, 0.08, '#94a3b8', '#94a3b8', { includeBottom: true }));
        const col = ['#f87171', '#facc15', '#4ade80', '#38bdf8'][k % 4]; bulbs.push(makeBoxPart(X(x) - 0.045, Y(y) - 0.045, z - 0.015, 0.09, 0.09, 0.11, col, '#fef9c3', { includeBottom: true })); }
    }
    L.anim(bulbs, () => (gadgetU(lampions) > 0.5 ? M4.I() : M4.S(0)));
    /* ---------- les cinq quilles du jongleur, perdues dans le campement ---------- */
    [[1.2, -1.9], [-2.6, 0.6], [5.9, 0], [-4.6, -3.7], [0.9, 5.3]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'quille' + i, group: 'quilles', first: i === 0, item: true, x, y, r: 0.55, name: i === 0 ? 'Les quilles du jongleur' : 'Une quille du jongleur', verb: 'Ramasser', icon: '🎳',
        done: 'Tu as retrouvé les 5 quilles ! Le jongleur reprend son numéro : il fait 2 lancers par seconde. En 30 secondes, cela fait 60 lancers.' });
      fxItem(L, q, [makeCylPart(0, 0, 0, 0.03, 0.1, 8, '#f8fafc', '#f8fafc'), makeCylPart(0, 0, 0.1, 0.045, 0.06, 8, '#dc2626', '#dc2626'), makeDomePart(0, 0, 0.16, 0.035, 0.035, 0.05, 8, 3, '#f8fafc')]);
    });
    /* ---------- les artistes à qui parler ---------- */
    L.cast(4.2, -3.9, 'Le jongleur', 'jongleur', "« J'ai perdu mes 5 quilles dans le campement ! Si tu les vois, ramasse-les. Avec elles, je fais 2 lancers par seconde. »");
    L.cast(-2.0, -0.9, "L'acrobate", 'acrobate', "« Tu vois le trapèze, là-haut ? Grimpe au mât si tu l'oses : le filet est juste dessous. »");
    L.cast(6.25, -4.5, 'Le canonnier', 'canonnier', "« Mon canon envoie l'artiste dans le filet, 3 carreaux plus loin. Entre dans le fût si tu veux essayer ! »");
    L.cast(0.9, -4.25, "Le joueur d'orgue", 'musicien', "« Mon orgue joue 4 notes par tour de manivelle. Une chanson de 120 notes, c'est 30 tours de manivelle ! »");
    L.cast(-1.0, -4.3, "L'hercule", 'forain', "« Deux disques de 20 kg de chaque côté, et une barre de 10 kg. Devine ce que je soulève tous les soirs ! »");
    L.cast(-5.0, -1.9, 'La soigneuse', 'soigneur', "« Le lion dort 20 heures par jour. Et l'éléphant avale 6 bottes de foin : chacun son rythme. »");
    L.cast(-0.9, 5.4, 'La costumière', 'confiseuse', "« Sept roulottes en demi-cercle, une tous les 30 degrés : 6 × 30 = 180. Le compte est bon, c'est bien un demi-tour ! »");
    /* quelques arbres au bord du pré, des caisses et des tonneaux près des roulottes */
    for (const [x, y, k] of [[6.2, 6.2, 'round'], [-6.2, 6.2, 'round'], [6.3, -2.9, 'round'], [-6.3, 2.9, 'pine'], [6.2, 3.1, 'pine'], [-2.9, -6.2, 'round'], [3.9, -6.3, 'round']]) L.prop('tree', x, y, k);
    L.prop('barrels', 6.15, 4.9, 0.4); L.prop('bench', -1.5, -2.2, 0); L.prop('signpost', 0.75, -2.3, 0);
    L.spot(0, 2.5, 3.6, '🚩', 'Le fanion', 'Le mât du chapiteau porte un fanion bleu. Le chapiteau est rond : vu de dessus, c\'est un disque.');
    L.spot(-4.9, -5.4, 1.1, '🐘', 'Dix-Tonnes', "L'éléphant s'appelle Dix-Tonnes, mais il n'en pèse que 5 : 5 000 kg tout de même.");
    /* ---------- la course d'orientation du cirque, et Chipie, la chatte chapardeuse des roulottes ---------- */
    L.course(-2, -6, 'Le moniteur d\'orientation');
    L.chase(-6, 3, 'Chipie la chapardeuse', { col: '#f59e0b', col2: '#78350f', boast: 'C\'est moi qui ai chipé les pompons des clowns.' });
    L.spawn(0, -6.2);
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#facc15'], ['ballot', 2], ['massif', 2], ['souche', 1]], n: 9 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['touffe', 5, ['#86bd6f', '#74ad5f', '#98cc80']], ['fleur', 3, ['#facc15', '#f8fafc', '#f472b6', '#fb923c']], ['champignon', 0.5, ['#dc2626']], [null, 3, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Le numéro disparu du Cirque Pythagore', piece: 'la vis de réglage',
    intro: "Le cirque Pythagore a planté son chapiteau dans le pré. Ici, pas de rues : des allées de sciure, des roulottes, une ménagerie. L'origine du repère est juste devant l'entrée du chapiteau, et 1 carreau = 10 m : les coordonnées vont de −7 à 7. Ce soir, grande première… mais deux vis de réglage ont disparu : celle du trapèze et celle du Compas d'Or ! Mène l'enquête, et essaie tout ce qui porte une pastille orange : canon, trapèze, cloche…",
    steps: [
      { lvl: '5e', title: 'Monsieur Loyal', at: [0, -5], who: { id: 'loyal', name: 'Monsieur Loyal', look: 'loyal', off: [0.6, 0.35] },
        clue: "Passe le portail et remonte l'allée de sciure. Monsieur Loyal t'attend au point (0 ; −5) : abscisse 0, ordonnée −5.",
        hint: "Les points d'abscisse 0 sont sur l'axe des ordonnées : l'allée le suit. Avance jusqu'à la graduation −5.",
        found: "« Détective, enfin ! La vis de réglage du trapèze a disparu : sans elle, pas de spectacle. La dompteuse a vu une ombre filer. Tu la trouveras au symétrique du point (3 ; −3) par rapport à l'axe des ordonnées. »" },
      { lvl: '5e', title: 'La dompteuse', at: [-3, -3], who: { id: 'dompteuse', name: 'La dompteuse', look: 'soigneur', off: [-0.5, -0.45] },
        clue: "La dompteuse est au symétrique du point (3 ; −3) par rapport à l'axe des ordonnées.",
        hint: "Par rapport à l'axe des ordonnées, l'ordonnée ne change pas et l'abscisse devient son opposé.",
        found: "« L'ombre a couru vers les cages ! » L'opposé de 3 est −3 : tu es au point (−3 ; −3). « Depuis ici, fais ce déplacement : abscisse −2, ordonnée +3. »",
        quiz: { q: 'Quelle distance sépare les points (3 ; −3) et (−3 ; −3) ? Rappel : 1 carreau = 10 m.', opts: ['60 m', '30 m', '6 m', '90 m'], ok: 0, why: "De −3 à 3, il y a 6 carreaux : 6 × 10 m = 60 m." },
        proof: [['axis', [0, -7], [0, 7]], ['seg', [3, -3], [-3, -3], 1], ['pt', [3, -3], ''], ['pt', [-3, -3], 'symétrique']] },
      { lvl: '5e', title: 'Devant les cages', at: [-5, 0],
        clue: "Depuis la dompteuse (−3 ; −3), fais ce déplacement : abscisse −2, ordonnée +3.",
        hint: "Abscisse : −3 − 2. Ordonnée : −3 + 3.",
        trace: 'poils:#e7e5e4', found: "−3 − 2 = −5 et −3 + 3 = 0 : te voilà au point (−5 ; 0), sur l'axe des abscisses, devant les cages. Des poils de chat dans la sciure… et le caniche savant du clown a disparu, lui aussi !",
        proof: [['vec', [-3, -3], [-5, -3]], ['vec', [-5, -3], [-5, 0]], ['pt', [-3, -3], 'départ'], ['pt', [-5, 0], 'arrivée']] },
      { lvl: '5e', title: 'Le caniche savant', at: [-4, 2], who: { id: 'livr', name: 'Le clown Zéro', look: 'clown', off: [-0.55, 0.2] },
        deliver: { item: { name: 'le caniche savant', kind: 'dog', col: '#f8fafc', col2: '#e5e7eb' }, spots: [[3, 4], [3, -4], [-3, 4]],
          wrong: p => `« Ce n'est pas Virgule ! Ce caniche-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien est au symétrique du point (−3 ; −4) par rapport à l'origine : l'abscisse ET l'ordonnée deviennent leurs opposés. »` },
        clue: "Le clown Zéro attend au point (−4 ; 2). Son caniche Virgule s'est sauvé : il est au symétrique du point (−3 ; −4) par rapport à l'origine du repère. Trois caniches blancs se ressemblent : prends le bon (Espace) et ramène-le au clown.",
        hint: "Symétrie par rapport à l'origine : on prend l'opposé de l'abscisse et l'opposé de l'ordonnée.",
        found: "« Virgule ! » Il était bien en (3 ; 4), derrière le chapiteau. « Il a flairé le voleur : il tire sur sa laisse vers les allées… »",
        proof: [['seg', [-3, -4], [3, 4], 1], ['pt', [0, 0], 'O'], ['pt', [-3, -4], ''], ['pt', [3, 4], 'le bon']] },
      { lvl: '5e', title: 'La piste des coussinets', at: [3, -3],
        clue: "Le caniche Virgule suit la piste du voleur. Il s'arrête au milieu du segment qui joint les points (6 ; −4) et (0 ; −2).",
        hint: "Milieu : (6 + 0) ÷ 2 pour l'abscisse, (−4 + (−2)) ÷ 2 pour l'ordonnée.",
        trace: 'mot:#fef3c7', found: "((6 + 0) ÷ 2 ; (−4 − 2) ÷ 2) = (3 ; −3). Dans la sciure, un billet griffonné !",
        quiz: { q: 'Combien vaut (−4) + (−2) ?', opts: ['−6', '6', '−2', '2'], ok: 0, why: 'On ajoute deux nombres négatifs : −4 − 2 = −6. Et −6 ÷ 2 = −3, l\'ordonnée du milieu.' },
        proof: [['seg', [6, -4], [0, -2]], ['pt', [6, -4], ''], ['pt', [0, -2], ''], ['pt', [3, -3], 'milieu']] },
      { lvl: '5e', title: 'Le voleur', at: [4, 1], who: { id: 'chatfunambule', ...THIEF('Le Chat Funambule', '#57534e', '#292524'), off: [0.5, -0.45] },
        clue: "Le billet dit : « Mon abscisse est l'opposé de −4. Mon ordonnée est le résultat de 4 − 3. » Trouve la cachette.",
        hint: "L'opposé de −4 est 4. Et 4 − 3 = 1.",
        found: "Le Chat Funambule, tapi près du groupe électrogène ! « Miaou… L'opposé de −4, c'est 4, et 4 − 3 = 1 : le point (4 ; 1). Tiens, ta vis… et la vis de réglage du Compas d'Or. » Le spectacle peut commencer : le Grand Chapiteau est ouvert !",
        proof: [['pt', [4, 1], '(4 ; 1)']] }
    ]
  }
};
