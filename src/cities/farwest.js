/* La ville du Far West — une seule rue de terre battue, sans voitures : le saloon, la banque, le bureau du shérif, le magasin général, l'écurie, la forge,
   la mine d'or et la rivière des orpailleurs. Repère : origine dans le coin, 1 carreau = 5 m, coordonnées de 0 à 14 (5e : proportionnalité, pourcentages, vitesses).
   Neuf manipulations : la diligence (un aller et retour dans la grand-rue), le wagonnet de la mine, le taureau mécanique (trois où l'on est emmené), la batée,
   le coffre de la banque (un cadran d'angles), le piano du saloon, la pompe de l'abreuvoir, l'avis de recherche, le télégraphe ; et les pépites à ramasser.
   Et aussi : la course d'orientation, la poursuite de Billy le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxMove, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const SABLE = '#dcbb84', TERRE = '#c9a36a', BOIS = '#a16207', BOIS2 = '#854d0e', PLANCHE = '#d6b37a';
const RUE = 7, RAIL = 12.2, TAUREAU = [5.4, 2.3];

export default {
  id: 'farwest',
  label: 'La ville du Far West', icon: '🤠', meta: '1 carreau = 5 m • origine dans le coin', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('farwest', { half: 7, origin: 'coin', ground: SABLE, seed: 563, dust: true, walkers: 9, crowd: ['berger', 'taverniere', 'kid', 'elder', 'berger', 'forgeron', 'plain', 'tourist', 'berger'] });
    const X = L.X, Y = L.Y;
    /* une maison de planches et sa fausse façade, tournée vers la grand-rue ; col : la couleur de la façade */
    const maison = (x, w, col, name, text) => {
      L.box(x, 9.4, w, 1.2, 1.0, BOIS, { top: BOIS2 }); L.box(x, 8.78, w + 0.1, 0.12, 1.55, col, { top: BOIS2, ghost: true });
      L.box(x, 8.42, w, 0.6, 0.05, PLANCHE, { ghost: true }); L.box(x, 8.4, w + 0.1, 0.66, 0.05, BOIS2, { z: 0.82, ghost: true });
      for (const d of [-1, 1]) L.cyl(x + d * (w / 2 - 0.05), 8.16, 0.035, 0.82, BOIS2, { ghost: true });
      L.box(x, 8.705, 0.3, 0.03, 0.55, '#422006', { z: 0.05, ghost: true }); L.box(x, 8.705, w * 0.7, 0.03, 0.22, '#fef3c7', { z: 1.15, ghost: true });
      /* la façade : fronton à gradins, deux fenêtres à croisillons, portes battantes ; sous l'auvent : balustrade, tonneau, lanterne ; devant : la barre pour attacher les chevaux */
      L.box(x, 8.78, w * 0.56, 0.12, 0.14, col, { z: 1.55, top: BOIS2, ghost: true }); L.box(x, 8.78, w * 0.28, 0.12, 0.1, col, { z: 1.69, top: BOIS2, ghost: true });   /* le fronton à gradins */
      for (const d of [-1, 1]) C.parts.push(makeBallPart(X(x + d * (w / 2 - 0.02)), Y(8.78), 1.6, 0.05, 6, 4, BOIS2));
      for (const d of [-1, 1]) {
        const fx = x + d * w * 0.3;
        L.box(fx, 8.712, 0.3, 0.016, 0.34, '#fde68a', { z: 0.3, ghost: true }); L.box(fx, 8.704, 0.34, 0.012, 0.03, BOIS2, { z: 0.27, ghost: true }); L.box(fx, 8.704, 0.34, 0.012, 0.03, BOIS2, { z: 0.64, ghost: true });
        L.box(fx, 8.702, 0.025, 0.01, 0.34, BOIS2, { z: 0.3, ghost: true }); L.box(fx, 8.702, 0.3, 0.01, 0.025, BOIS2, { z: 0.46, ghost: true });
        L.box(x + d * 0.08, 8.69, 0.14, 0.012, 0.24, '#d6a15a', { z: 0.2, ghost: true });   /* un battant */
        L.rod([x + d * (w / 2 - 0.05), 8.16, 0.3], [x + d * 0.35, 8.16, 0.3], 0.014, BOIS2); for (let k = 0; k < 3; k++) L.rod([x + d * (0.45 + k * (w / 2 - 0.55) / 2.4), 8.16, 0.06], [x + d * (0.45 + k * (w / 2 - 0.55) / 2.4), 8.16, 0.3], 0.01, BOIS2);
      }
      L.cyl(x + w / 2 - 0.22, 8.5, 0.085, 0.2, '#92400e', { z: 0.1, top: '#78350f', n: 10, ghost: true }); for (const z of [0.14, 0.24]) L.cyl(x + w / 2 - 0.22, 8.5, 0.09, 0.016, '#44403c', { z, n: 10, ghost: true });
      L.rod([x - w / 2 + 0.2, 8.2, 0.82], [x - w / 2 + 0.2, 8.2, 0.7], 0.006, '#1c1917'); C.parts.push(makeBallPart(X(x - w / 2 + 0.2), Y(8.2), 0.66, 0.04, 6, 4, '#fde047'));
      for (const d of [-0.3, 0.3]) L.cyl(x + d, 7.98, 0.025, 0.26, BOIS2, { ghost: true }); L.rod([x - 0.38, 7.98, 0.24], [x + 0.38, 7.98, 0.24], 0.018, BOIS2);
      L.poi(name, x, 8.8, 1.8, text);
    };
    const cactus = (x, y, s = 1) => { L.cyl(x, y, 0.07 * s, 0.6 * s, '#3f8f4f', { top: '#4caf62' }); L.rod([x, y, 0.3 * s], [x + 0.16 * s, y, 0.34 * s], 0.035 * s, '#3f8f4f'); L.rod([x + 0.16 * s, y, 0.32 * s], [x + 0.16 * s, y, 0.5 * s], 0.035 * s, '#3f8f4f'); L.rod([x, y, 0.2 * s], [x - 0.14 * s, y, 0.24 * s], 0.03 * s, '#3f8f4f'); L.rod([x - 0.14 * s, y, 0.22 * s], [x - 0.14 * s, y, 0.38 * s], 0.03 * s, '#3f8f4f'); };
    /* ---------- la grand-rue et ses maisons ---------- */
    L.path([[0.6, RUE], [13.4, RUE]], 1.2, TERRE);
    maison(3.0, 2.0, '#b91c1c', 'Le saloon', 'Le saloon : 40 places, un piano, et de la limonade pour tout le monde.');
    maison(5.9, 1.6, '#15803d', 'La banque', 'La banque : son coffre-fort s\'ouvre avec un cadran gradué.');
    maison(8.5, 1.6, '#1d4ed8', 'Le bureau du shérif', 'Le bureau du shérif : une étoile sur la porte, des avis de recherche sur le panneau.');
    maison(11.2, 1.8, '#a16207', 'Le magasin général', 'Le magasin général : farine, clous, pelles et batées pour les chercheurs d\'or.');
    L.lm('ecurie', 2.0, 4.6, 0, "L'écurie", { at: [2, 5], text: "L'écurie : on y loue un cheval 2 dollars la journée." });
    L.lm('forge', 6.2, 4.8, 0, 'La forge', { at: [6, 5], text: 'La forge : un fer à cheval toutes les dix minutes.' });
    L.lm('chateaudeau', 12.4, 4.4, 0, "Le château d'eau", { at: [12, 4], text: "Le château d'eau : 6 000 litres, pour la locomotive et pour les chevaux." });
    /* ---------- le corral ---------- */
    L.fence([[3.0, 1.9], [3.0, 3.2], [0.8, 3.2], [0.8, 1.0], [3.0, 1.0], [3.0, 1.5]], { h: 0.28, col: BOIS2 }); L.animals('cheval', 1.9, 2.1, 3, { r: 0.62, speed: 0.35, z: 0.02 });
    L.poi('Le corral', 1.9, 2.1, 0.8, 'Le corral : trois chevaux y tournent en attendant leur cavalier.');
    /* ---------- la diligence : un aller et retour dans la grand-rue ---------- */
    const va = () => (GAD.ride === dili ? Math.min(1, Math.max(0, (dili.t / dili.ride.dur - 0.08) / 0.84)) : 0);
    const dx = () => 1.6 + 10.8 * (1 - Math.abs(1 - 2 * va())), sens = () => (va() > 0.5 ? Math.PI : 0);
    const dili = L.gadget({ id: 'diligence', x: 1.6, y: 7.95, at: [1.6, RUE, 1.1], r: 0.55, name: 'La diligence', verb: 'Monter dans', icon: '🐴', dur: 12,
      text: "La diligence de la Compagnie des Plaines. Elle roule à 12 km/h, et la ville voisine est à 30 km.",
      ask: { q: 'Combien de minutes dure le voyage ?', answer: 150, hint: '12 km en 60 minutes, donc 6 km en 30 minutes. Et 30 km, c\'est 5 fois 6 km.' },
      ride: { dur: 12, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08); return [X(dx()), Y(RUE + 0.95 * (1 - on)), 0.34 * on, sens()]; } },
      sfx: [[98, 0.1, 'triangle', 0.06, 1], [98, 0.1, 'triangle', 0.06, 1.3], [98, 0.1, 'triangle', 0.06, 1.6]], landed: 'Aller et retour dans la grand-rue : hue, et retour à l\'arrêt !' });
    L.anim([makeBoxPart(-0.34, -0.2, 0.2, 0.6, 0.4, 0.36, '#7f1d1d', '#facc15', { includeBottom: true }), makeBoxPart(0.26, -0.18, 0.3, 0.14, 0.36, 0.08, BOIS2, BOIS2, { includeBottom: true }),
      ...[-0.2, 0.14].flatMap(x => [-0.22, 0.22].map(y => makeCylPart(x, y, 0.02, 0.13, 0.03, 10, '#422006', '#fde68a'))), makeRodPart([0.3, 0, 0.26], [0.62, 0, 0.26], 0.014, BOIS2),
      makeBoxPart(0.52, -0.08, 0.14, 0.34, 0.16, 0.18, '#78350f', '#92400e', { includeBottom: true }), makeBoxPart(0.82, -0.05, 0.26, 0.13, 0.1, 0.13, '#78350f', '#92400e', { includeBottom: true }),
      ...[0.56, 0.8].flatMap(x => [-0.05, 0.05].map(y => makeRodPart([x, y, 0], [x, y, 0.14], 0.016, '#78350f')))],
      () => M4.mul(M4.T(X(dx()), Y(RUE), 0), M4.RZ(sens())));
    L.solidCirc(1.6, RUE, 0.34);
    /* ---------- la mine d'or et son wagonnet ---------- */
    L.dome(1.5, 12.6, 1.3, 1.1, '#a8866a'); L.dome(0.9, 11.6, 0.6, 0.5, '#967558'); L.box(2.7, 12.2, 0.3, 0.6, 0.6, '#1c1917', { top: BOIS2 });
    for (const d of [-0.34, 0.34]) L.cyl(2.86, 12.2 + d, 0.04, 0.7, BOIS2, { ghost: true }); L.box(2.86, 12.2, 0.1, 0.8, 0.08, BOIS2, { z: 0.7, ghost: true });
    for (const d of [-0.12, 0.12]) L.line(2.9, RAIL + d, 8.6, RAIL + d, '#57534e', 0.03); for (let x = 3.1; x < 8.6; x += 0.4) L.line(x, RAIL - 0.2, x, RAIL + 0.2, BOIS2, 0.06);
    L.box(8.75, RAIL, 0.14, 0.5, 0.2, BOIS2); L.poi("La mine d'or", 1.8, 12.4, 1.4, "La mine d'or : une galerie creusée dans la colline, et des rails pour sortir le minerai.");
    const roule = () => (GAD.ride === wagon ? Math.sin(Math.min(1, Math.max(0, (wagon.t / wagon.ride.dur - 0.1) / 0.8)) * Math.PI) : 0);
    const wagon = L.gadget({ id: 'wagonnet', x: 3.6, y: RAIL - 0.75, at: [3.6, RAIL, 0.8], r: 0.5, name: 'Le wagonnet', verb: 'Grimper dans', icon: '⛏️', dur: 9,
      text: "Un wagonnet plein de minerai : 250 kg de cailloux. Dans ce filon, 2 % de la masse du minerai est de l'or.",
      ask: { q: 'Combien de kilogrammes d\'or y a-t-il dans le wagonnet ?', answer: 5, hint: '1 % de 250 kg, c\'est 2,5 kg. 2 %, c\'est le double.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(3.6 + 4.6 * roule()), Y(RAIL - 0.75 * (1 - on)), 0.2 * on, 0]; } },
      sfx: [[70, 7, 'sawtooth', 0.03, 0.9]], landed: 'Jusqu\'au butoir et retour : les roues grincent, mais ça roule.' });
    L.anim([makeBoxPart(-0.24, -0.17, 0.08, 0.48, 0.34, 0.2, '#57534e', '#a8866a', { includeBottom: true }), ...[-0.14, 0.14].flatMap(x => [-0.14, 0.14].map(y => makeCylPart(x, y, 0.0, 0.06, 0.05, 8, '#1c1917', '#1c1917')))], () => M4.T(X(3.6 + 4.6 * roule()), Y(RAIL), 0));
    L.solidCirc(3.6, RAIL, 0.28);
    /* ---------- la rivière des orpailleurs ---------- */
    L.river([[10.3, 14.2], [14.2, 10.3]], 1.0, '#7cc4e8'); L.poi('La rivière', 12.3, 12.3, 0.4, 'La rivière : on y lave le sable à la batée pour trouver des paillettes d\'or.');
    const batee = L.gadget({ id: 'batee', x: 11.3, y: 12.0, at: [11.8, 12.5, 0.6], r: 0.5, name: 'La batée', verb: 'Laver le sable à', icon: '🥘', dur: 3.5,
      text: "Une batée : une grande assiette de fer. On la remplit de sable, on la fait tourner dans l'eau, et l'or, plus lourd, reste au fond. En 4 heures, un bon chercheur trouve 6 g d'or.",
      ask: { q: 'À ce rythme, combien de grammes trouve-t-il en 10 heures ?', answer: 15, hint: '6 g en 4 h, donc 1,5 g par heure.' }, again: 'Ça brille au fond de la batée !' });
    fxSpray(L, batee, 11.75, 12.45, 0.03, 9, ['#bae6fd', '#fde047', '#e0f2fe'], 0.4, 0.25, { rate: 1.5 });
    /* ---------- le coffre-fort de la banque : un cadran d'angles ---------- */
    const CX = 5.9, CY = 8.45, TOURS = [40, -15, 75], FIN = 100;
    L.box(CX, CY, 0.5, 0.44, 0.5, '#374151', { top: '#4b5563' }); L.cyl(CX, CY, 0.17, 0.03, '#e5e7eb', { z: 0.5, ghost: true, n: 16 });
    const coffre = L.gadget({ id: 'coffre', x: CX, y: 7.75, at: [CX, CY, 1.0], r: 0.5, name: 'Le coffre-fort de la banque', verb: 'Tourner le cadran de', icon: '🔐', dur: 6, bonus: 3,
      text: "Le coffre-fort, sorti sur le trottoir de planches pour être réparé. Son cadran est gradué en degrés, l'aiguille est sur 0. Le banquier explique : « Le sens direct est le sens inverse des aiguilles d'une montre ; le sens indirect, celui des aiguilles. »",
      ask: [{ q: 'Tourne de 40° dans le sens direct, puis de 15° dans le sens indirect. Sur quelle graduation est l\'aiguille ?', answer: 25, hint: 'Sens direct : on ajoute. Sens indirect : on retire. 40 − 15.' },
        { q: 'Puis de 75° dans le sens direct : sur quelle graduation s\'arrête-t-elle ?', answer: FIN, hint: '25 + 75.' }],
      fire: () => { coffre.ok = true; }, again: 'Clic ! L\'aiguille est sur 100 : un angle obtus, et la porte s\'ouvre.' });
    const angle = () => { if (coffre.t < 0) return coffre.ok ? FIN : 0; let a = 0, u = Math.min(1, coffre.t / 5.5) * TOURS.length; for (const d of TOURS) { const k = Math.min(1, Math.max(0, u)); a += d * k * k * (3 - 2 * k); u -= 1; } return a; };
    L.anim([makeRodPart([0, 0, 0.545], [0.15, 0, 0.545], 0.014, '#dc2626')], () => M4.mul(M4.T(X(CX), Y(CY), 0), M4.RZ(angle() * TAU / 360)));
    /* ---------- le piano du saloon, l'avis de recherche ---------- */
    L.box(3.9, 8.46, 0.5, 0.24, 0.45, '#422006', { top: '#78350f' }); L.box(3.9, 8.31, 0.44, 0.08, 0.03, '#f8fafc', { z: 0.3, ghost: true });
    const piano = L.gadget({ id: 'piano', x: 3.9, y: 7.85, at: [3.9, 8.46, 0.9], r: 0.45, name: 'Le piano du saloon', verb: 'Jouer du', icon: '🎹', dur: 3,
      text: "Le piano mécanique du saloon, sorti devant la porte. Ce soir, le saloon affiche 40 places, et 65 % sont déjà occupées.",
      ask: { q: 'Combien de places sont occupées ?', answer: 26, hint: '10 % de 40, c\'est 4. 65 %, c\'est 6 fois 4, plus la moitié de 4.' },
      sfx: [[523, 0.15, 'square', 0.04, 0], [659, 0.15, 'square', 0.04, 0.2], [784, 0.15, 'square', 0.04, 0.4], [659, 0.15, 'square', 0.04, 0.6], [1047, 0.4, 'square', 0.04, 0.8]], again: 'Un air de ragtime : il reste 14 places libres.' });
    fxRise(L, piano, 3.9, 8.46, 0.6, 4, ['#1f2937', '#b91c1c'], 0.8, { size: 0.05 });
    for (const d of [-0.28, 0.28]) L.cyl(9.8 + d, 8.3, 0.03, 0.9, BOIS2); L.box(9.8, 8.3, 0.62, 0.05, 0.46, '#fef3c7', { z: 0.42, ghost: true });
    L.gadget({ id: 'avis', x: 9.8, y: 7.8, at: [9.8, 8.3, 1.1], r: 0.45, name: "L'avis de recherche", verb: 'Lire', icon: '📜', dur: 1.5,
      text: "« RECHERCHÉ : un mystérieux voleur de pépites. Récompense : 500 dollars. » Dessous, à la craie : « Récompense augmentée de 20 % ! »",
      ask: { q: 'À combien de dollars s\'élève la nouvelle récompense ?', answer: 600, hint: '20 % de 500, c\'est 100. On les ajoute.' }, again: 'Six cents dollars : augmenter de 20 %, c\'est multiplier par 1,2.' });
    /* ---------- le taureau mécanique ---------- */
    L.disc(TAUREAU[0], TAUREAU[1], 0.9, '#c79a5b', 24); L.poi('Le taureau mécanique', TAUREAU[0], TAUREAU[1], 0.9, 'Le taureau mécanique de la fête du rodéo : tiendras-tu dessus ?');
    const rodeo = L.gadget({ id: 'rodeo', x: TAUREAU[0], y: TAUREAU[1] - 1.1, at: [TAUREAU[0], TAUREAU[1], 1.0], r: 0.5, name: 'Le taureau mécanique', verb: 'Chevaucher', icon: '🐂', dur: 8,
      text: "Le taureau mécanique du rodéo. Le record de la ville est de 20 secondes. Tu comptes bien tenir 8 secondes.",
      ask: { q: 'Quel pourcentage du record cela représente-t-il ?', answer: 40, hint: '8 sur 20, c\'est 4 sur 10, donc 40 sur 100.' },
      ride: { dur: 8, pose: 'cheer', at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(TAUREAU[0]), Y(TAUREAU[1] - 1.1 * (1 - on)), (0.42 + 0.06 * Math.sin(u * 60)) * on, 1.57 + Math.sin(u * 22) * 1.6 * on]; } }, landed: 'Huit secondes : 40 % du record. Yiha !' });
    fxMove(L, rodeo, [makeBoxPart(-0.26, -0.11, 0.2, 0.52, 0.22, 0.22, '#44403c', '#57534e', { includeBottom: true }), makeBoxPart(0.24, -0.08, 0.3, 0.16, 0.16, 0.16, '#44403c', '#57534e', { includeBottom: true }),
      makeRodPart([0.34, -0.14, 0.46], [0.34, 0.14, 0.46], 0.016, '#fef3c7'), makeCylPart(0, 0, 0, 0.06, 0.2, 8, '#1f2937', '#1f2937')], TAUREAU[0], TAUREAU[1], 0,
      u => M4.mul(M4.RZ(1.57 + (u > 0 && u < 1 ? Math.sin(u * 22) * 1.6 : 0)), M4.T(0, 0, u > 0 && u < 1 ? 0.05 * Math.sin(u * 60) : 0)));
    L.solidCirc(TAUREAU[0], TAUREAU[1], 0.3);
    /* ---------- la pompe et l'abreuvoir, le télégraphe ---------- */
    L.box(10.3, 4.4, 1.0, 0.3, 0.22, BOIS2, { top: '#7cc4e8' }); L.cyl(9.6, 4.4, 0.05, 0.6, '#b91c1c'); L.rod([9.6, 4.4, 0.55], [9.85, 4.4, 0.45], 0.02, '#b91c1c');
    const pompe = L.gadget({ id: 'pompe', x: 9.9, y: 5.1, at: [9.9, 4.4, 0.9], r: 0.5, name: "La pompe de l'abreuvoir", verb: 'Actionner', icon: '🚰', toggle: true, dur: 1,
      text: "La pompe à bras de l'abreuvoir. Elle donne 15 litres d'eau en 2 minutes ; l'abreuvoir en contient 90.",
      ask: { q: 'Combien de minutes faut-il pour le remplir ?', answer: 12, hint: '90 litres, c\'est 6 fois 15 litres : 6 fois 2 minutes.' }, again: 'L\'eau coule ou s\'arrête : les chevaux te remercient.' });
    fxSpray(L, pompe, 9.86, 4.4, 0.42, 6, ['#bae6fd', '#7dd3fc'], 0.3, 0.06, { dir: 0, fan: 0.3, rate: 1.8 });
    L.box(8.8, 1.2, 0.8, 0.6, 0.8, PLANCHE, { top: BOIS2 }); L.box(8.8, 0.88, 0.5, 0.03, 0.2, '#fef3c7', { z: 0.5, ghost: true });
    [1.4, 5.0, 8.8, 12.6].forEach((x, i, a) => { L.cyl(x, 0.5, 0.035, 1.5, BOIS2); L.rod([x - 0.16, 0.5, 1.4], [x + 0.16, 0.5, 1.4], 0.02, BOIS2); if (i) L.rod([a[i - 1], 0.5, 1.42], [x, 0.5, 1.42], 0.006, '#1f2937'); });
    const telegraphe = L.gadget({ id: 'telegraphe', x: 8.8, y: 2.0, at: [8.8, 1.2, 1.2], r: 0.5, name: 'Le télégraphe', verb: 'Envoyer un message par', icon: '📡', dur: 2.5,
      text: "Le bureau du télégraphe. Le prix d'un message est proportionnel au nombre de mots : 2 mots coûtent 3 cents.",
      ask: { q: 'Combien de cents coûte un message de 14 mots ?', answer: 21, hint: '14 mots, c\'est 7 fois 2 mots : 7 fois 3 cents.' },
      sfx: [[880, 0.08, 'square', 0.04, 0], [880, 0.24, 'square', 0.04, 0.15], [880, 0.08, 'square', 0.04, 0.5], [880, 0.08, 'square', 0.04, 0.65], [880, 0.24, 'square', 0.04, 0.8]], again: 'Ti, taaa, ti, ti, taaa… Message envoyé : 1,5 cent le mot.' });
    fxRise(L, telegraphe, 8.8, 0.6, 1.4, 3, ['#facc15', '#f8fafc'], 0.5, { size: 0.04, rate: 1.2 });
    /* ---------- cinq pépites ---------- */
    [[0.7, 8.6], [13.2, 8.6], [7.2, 13.4], [13.2, 0.9], [4.4, 5.5]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'pepite' + i, group: 'pepites', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les pépites' : 'Une pépite', verb: 'Ramasser', icon: '✨',
        done: 'Cinq pépites de 12 g : 60 g d\'or. À 20 dollars les 30 g, cela fait 40 dollars.' });
      fxItem(L, q, [makeBallPart(0, 0, 0.05, 0.05, 6, 4, '#facc15'), makeBallPart(0.04, 0.02, 0.04, 0.035, 6, 4, '#eab308')]);
    });
    /* ---------- cactus, tonneaux, buissons qui roulent, gens de la ville ---------- */
    [[0.6, 5.8], [13.4, 5.8, 1.2], [4.6, 13.3, 1.3], [9.6, 13.4], [7.0, 2.9, 1.2], [11.0, 0.9], [13.4, 3.0], [0.6, 10.2, 1.2], [6.9, 10.9], [12.9, 9.9]].forEach(([x, y, s]) => cactus(x, y, s));
    L.prop('barrels', 4.5, 9.5); L.prop('barrels', 1.5, 9.6, 1.57); L.prop('well', 8.9, 5.7);
    [0, 1].forEach(i => L.anim([makeBallPart(0, 0, 0.1, 0.1, 7, 5, '#b08d57')], t => { const k = ((t * 0.05 + i * 0.55) % 1); return M4.T(X(0.4 + 13.2 * k), Y(i ? 5.9 : 10.6) + 0.2 * Math.sin(k * 9), Math.abs(Math.sin(k * 40)) * 0.12); }));
    L.cast(7.2, 8.2, "L'institutrice", 'profmaths', "« Ma classe compte 25 élèves, et 40 % sont des filles : cela fait 10 filles et 15 garçons. »");
    L.cast(10.3, 12.7, "Un chercheur d'or", 'berger', "« Sur 200 batées lavées ce mois-ci, 30 contenaient de l'or : 15 %. Les 85 % restants ? Du sable ! »");
    L.cast(4.4, 3.7, 'Un vieux cow-boy', 'grandpere', "« Mon cheval trotte à 15 km/h. En 20 minutes, un tiers d'heure, il parcourt 5 km. »");
    L.spot(7, RUE, 0.9, '🤠', 'La grand-rue', 'La grand-rue mesure 64 m de long. À pied, à 4 km/h, on la parcourt en un peu moins d\'une minute.');
    L.course(10.7, 6.0, 'La cavalière du Pony Express', 'guide');
    L.chase(2, 6, 'Billy le chapardeur', { col: '#b08d57', col2: '#7f1d1d', boast: 'J\'ai attrapé mon ombre au lasso. Enfin, presque.' });
    L.spawn(7, 0.9);
    L.dress({ mix: [['cactus', 3], ['rocher', 3, '#c4a57b', '#b08968'], ['ballot', 2], ['termitiere', 0.5, '#c9a36b'], ['souche', 1]], n: 12 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['caillou', 3, ['#b08968', '#a1887f', '#c4a57b']], ['touffe', 3, ['#b5a55a', '#a3a04e']], ['brindille', 1, ['#7c5a3a']], [null, 4, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: "La chaîne d'arpenteur", piece: "la chaîne d'arpenteur",
    intro: "Bienvenue dans la ville du Far West ! Une seule rue de terre battue, pas une voiture : des chevaux, une diligence, une mine d'or. L'origine du repère est dans le coin, et 1 carreau = 5 m. La chaîne d'arpenteur du Compas d'Or, qui a servi à mesurer les terrains des pionniers, a disparu du bureau du shérif. Interroge les habitants, et essaie tout : diligence, wagonnet, taureau mécanique !",
    steps: [
      { lvl: '5e', title: 'Le shérif', at: [8, 7], who: { id: 'sherif', name: 'Le shérif', look: 'garde', off: [0.5, 0.3] },
        clue: "Le shérif t'attend au milieu de la grand-rue, au point (8 ; 7).",
        hint: "Abscisse 8, ordonnée 7 : devant son bureau, la maison à façade bleue.",
        found: "« On a fouillé mon bureau ! La patronne du saloon a tout vu. Son abscisse vaut 25 % de 12, son ordonnée vaut 50 % de 16. »" },
      { lvl: '5e', title: 'La patronne du saloon', at: [3, 8], who: { id: 'patronne', name: 'La patronne du saloon', look: 'taverniere', off: [-0.5, 0.3] },
        clue: "La patronne du saloon. Son abscisse : 25 % de 12. Son ordonnée : 50 % de 16.",
        hint: "25 %, c'est le quart : 12 ÷ 4 = 3. 50 %, c'est la moitié : 16 ÷ 2 = 8. Le point (3 ; 8).",
        found: "« Une bête au poil jaune, qui ricanait ! Elle a filé vers la forge. Le forgeron : son abscisse vaut 10 % de 60, son ordonnée vaut 75 % de 8. »",
        proof: [['pt', [3, 8], '(3 ; 8)']] },
      { lvl: '5e', title: 'Le forgeron', at: [6, 6], who: { id: 'forgeronfw', name: 'Le forgeron', look: 'forgeron', off: [-0.5, -0.2] },
        clue: "Le forgeron. Son abscisse : 10 % de 60. Son ordonnée : 75 % de 8.",
        hint: "10 %, c'est le dixième : 60 ÷ 10 = 6. 75 %, c'est les trois quarts : 8 ÷ 4 × 3 = 6. Le point (6 ; 6).",
        found: "« Elle m'a chipé un fer à cheval, puis elle a fait peur au chien du cow-boy ! Le cow-boy est au point (8 ; 4). »",
        quiz: { q: 'Une selle coûte 80 dollars. Le sellier accorde une réduction de 25 %. Quel est le nouveau prix ?', opts: ['60 dollars', '55 dollars', '20 dollars', '100 dollars'], ok: 0, why: '25 % de 80, c\'est le quart : 20 dollars de réduction. 80 − 20 = 60.' },
        proof: [['pt', [6, 6], '(6 ; 6)']] },
      { lvl: '5e', title: 'Le chien du cow-boy', at: [8, 4], who: { id: 'livr', name: 'Le cow-boy', look: 'berger', off: [-0.5, 0.3] },
        deliver: { item: { name: 'le chien du cow-boy', kind: 'dog', col: '#92400e', col2: '#fef3c7' }, spots: [[12, 2], [4, 2], [12, 6]],
          wrong: p => `« Ce n'est pas Lasso ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse vaut 150 % de la mienne, 8, et son ordonnée 50 % de la mienne, 4. »` },
        clue: "Le cow-boy est au point (8 ; 4). L'abscisse de son chien vaut 150 % de l'abscisse du cow-boy, et l'ordonnée de son chien, 50 % de l'ordonnée du cow-boy. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "150 % de 8 : 8 plus la moitié de 8, soit 12. 50 % de 4 : la moitié, 2. Le point (12 ; 2).",
        found: "« Lasso ! » Il était en (12 ; 2). « Il grogne vers l'arrière des maisons… Le voleur : abscisse, 20 % de 50 ; ordonnée, 10 % de 110. »",
        proof: [['pt', [8, 4], ''], ['pt', [12, 2], 'le bon']] },
      { lvl: '5e', title: 'Le voleur', at: [10, 11], who: { id: 'coyotepourcent', ...THIEF('Le Coyote Pourcent', '#b08d57', '#fef3c7'), off: [0.5, -0.3] },
        clue: "Le voleur. Son abscisse : 20 % de 50. Son ordonnée : 10 % de 110.",
        hint: "20 %, c'est le cinquième : 50 ÷ 5 = 10. 10 % de 110 : 11. Le point (10 ; 11).",
        found: "Le Coyote Pourcent, enroulé dans la chaîne ! « Hi hi hi… Je voulais mesurer mon territoire : il a augmenté de 100 %. De zéro. Tiens, ta chaîne. »",
        proof: [['pt', [10, 11], '(10 ; 11)']] }
    ]
  }
};
