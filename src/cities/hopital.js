/* L'hôpital des Chiffres — un vrai intérieur, vu sans plafond : l'accueil et sa salle d'attente, le grand couloir, la radiologie, la salle de soins,
   la pharmacie, la chambre des tout-petits. Repère : l'origine O est au milieu du bâtiment ; 1 carreau = 3 m ; coordonnées de −7 à 7
   (3e : moyenne, médiane, étendue, proportionnalité, agrandissements, inéquations).
   Huit manipulations : le fauteuil roulant (le tour de la salle d'attente), le brancard (deux où l'on est emmené), la radio, le moniteur cardiaque,
   le tableau des attentes, la balance des bébés, la perfusion, le doseur de la pharmacie (un transvasement) ; et les pansements à ramasser.
   Et aussi : la poursuite de Sparadrap le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD, gadgetU } from '../game/gadgets.js';
import { makeBallPart, makeBlobPart, makeBoxPart, makeCylPart, makeRodPart, makeVaultPart } from '../geom/primitives.js';
import { fxItem, fxShow } from '../world/lieu-fx.js';
import { makeLieu, polyAt } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#f8fafc', top: '#a5b4c4' }, LINO = '#e8eef2', BLANC = '#f8fafc', VERT = '#99d5c9', CROIX = '#dc2626';
const SALLES = [[-7, -3.5, -1, 2, '#dbe4ee', 'La radiologie'], [1, -3.5, 7, 2, '#dff1ea', 'La salle de soins'], [-7, 2, -1, 7, '#e9e2f3', 'La pharmacie'], [1, 2, 7, 7, '#fde9d2', 'La chambre des tout-petits']];
const RONDE = [[-6.2, -6.4], [-1.8, -6.4], [-1.8, -3.95], [-6.2, -3.95], [-6.2, -6.4]];   /* le tour de la salle d'attente, en fauteuil */

export default {
  id: 'hopital',
  label: "L'hôpital des Chiffres", icon: '🏥', meta: '1 carreau = 3 m • origine au milieu du bâtiment', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('hopital', { half: 7, salle: true, bg: '#1e293b', seed: 607, walkers: 6, crowd: ['soigneur', 'veterinaire', 'elder', 'kid', 'soigneur', 'plain'] });
    const X = L.X, Y = L.Y;
    const lit = (x, y, col) => {   /* un lit d'hôpital : sommier sur roulettes, matelas, oreiller rebondi, couverture bombée, tête et pied de lit en tubes */
      L.box(x, y, 1.6, 0.7, 0.05, '#94a3b8', { z: 0.14, ghost: true }); L.box(x, y, 1.54, 0.64, 0.1, BLANC, { z: 0.19, top: BLANC, ghost: true }); L.solidRect(x, y, 1.6, 0.7);
      for (const sx of [-0.72, 0.72]) for (const sy of [-0.28, 0.28]) { L.rod([x + sx, y + sy, 0.14], [x + sx, y + sy, 0.05], 0.014, '#64748b'); C.parts.push(makeBallPart(X(x + sx), Y(y + sy), 0.035, 0.035, 6, 4, '#1f2937')); }
      C.parts.push(makeBlobPart(X(x - 0.58), Y(y), 0.32, 0.15, 0.24, 0.05, 8, 4, BLANC), makeVaultPart(X(x + 0.22), Y(y), 0.29, 1.02, 0.31, 0.09, 6, col, { endCol: col, endAlpha: 1 }));
      for (const [ex, h] of [[-0.8, 0.62], [0.8, 0.44]]) { for (const sy of [-0.33, 0.33]) L.rod([x + ex, y + sy, 0.14], [x + ex, y + sy, h], 0.016, '#94a3b8'); L.rod([x + ex, y - 0.33, h], [x + ex, y + 0.33, h], 0.016, '#94a3b8'); L.rod([x + ex, y - 0.33, h * 0.62], [x + ex, y + 0.33, h * 0.62], 0.012, '#cbd5e1'); }
    };
    /* ---------- les sols et les murs : l'accueil en bas, le couloir au milieu, quatre salles ---------- */
    L.rect(-7, -7, 7, 7, LINO); for (const [x0, y0, x1, y1, col, name] of SALLES) { L.rect(x0, y0, x1, y1, col); L.poi(name, (x0 + x1) / 2, y1 - 0.9, 0.8, `${name} de l'hôpital.`); }
    L.rect(-0.12, -3.4, 0.12, 6.9, VERT);
    for (const [x0, y0, x1, y1] of [[-7, -7, -0.8, -7], [0.8, -7, 7, -7], [-7, 7, 7, 7], [-7, -7, -7, 7], [7, -7, 7, 7], [-7, -3.5, -1, -3.5], [1, -3.5, 7, -3.5], [-7, 2, -1, 2], [1, 2, 7, 2],
      [-1, -3.5, -1, -1.4], [-1, -0.2, -1, 4], [-1, 5.2, -1, 7], [1, -3.5, 1, -1.4], [1, -0.2, 1, 4], [1, 5.2, 1, 7]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi("L'accueil", 3, -4.6, 0.8, "L'accueil : on y prend un ticket, puis on patiente."); L.poi('Le grand couloir', 0, 3, 0.5, 'Le grand couloir : suivez la ligne verte.');
    /* ---------- l'accueil : la banque, la salle d'attente, le tableau des attentes ---------- */
    L.box(4.2, -5.5, 1.6, 0.5, 0.45, '#0ea5e9', { top: '#e0f2fe' }); L.box(4.2, -5.24, 0.3, 0.012, 0.2, CROIX, { z: 0.14, ghost: true }); L.box(4.2, -5.24, 0.1, 0.014, 0.36, CROIX, { z: 0.06, ghost: true });
    for (const y of [-5.6, -4.75]) {   /* deux rangées de sièges coques sur une poutre : assise et dossier arrondis, pieds en tube */
      L.rod([-5.4, y, 0.14], [-2.4, y, 0.14], 0.02, '#64748b'); for (const x of [-5.3, -3.9, -2.5]) { L.rod([x, y - 0.12, 0], [x, y, 0.14], 0.016, '#64748b'); L.rod([x, y + 0.12, 0], [x, y, 0.14], 0.016, '#64748b'); }
      for (let k = 0; k < 5; k++) { const x = -5.2 + k * 0.65, col = ['#38bdf8', '#34d399'][k % 2]; C.parts.push(makeBlobPart(X(x), Y(y - 0.02), 0.19, 0.19, 0.17, 0.045, 8, 3, col), makeBlobPart(X(x), Y(y + 0.15), 0.34, 0.18, 0.04, 0.14, 8, 4, col)); L.solidRect(x, y, 0.4, 0.36); }
    }
    L.box(4.0, -3.62, 1.2, 0.03, 0.5, '#0f172a', { z: 0.3, ghost: true }); for (let k = 0; k < 5; k++) L.box(3.56 + k * 0.22, -3.64, 0.12, 0.012, [0.06, 0.09, 0.13, 0.2, 0.4][k], '#22d3ee', { z: 0.34, ghost: true });
    L.gadget({ id: 'attentes', x: 4.0, y: -4.2, at: [4.0, -3.6, 1.1], r: 0.5, name: 'Le tableau des attentes', verb: 'Lire', icon: '📊', dur: 1.5,
      text: "Le tableau de la salle d'attente. Ce matin, cinq patients ont attendu, en minutes : 5 ; 8 ; 12 ; 20 ; 45.",
      ask: [{ q: 'Quelle est la médiane de cette série ?', answer: 12, hint: 'La série est rangée : la médiane est la valeur du milieu, la troisième des cinq.' }, { q: 'Quelle est sa moyenne ?', answer: 18, hint: '5 + 8 + 12 + 20 + 45 = 90, à partager en 5.' }, { q: 'Et son étendue ?', answer: 40, hint: 'La plus grande valeur moins la plus petite : 45 − 5.' }],
      again: 'Médiane 12, moyenne 18 : une seule très longue attente suffit à tirer la moyenne vers le haut.' });
    /* ---------- le fauteuil roulant ---------- */
    const roule = () => (GAD.ride === fauteuil ? Math.min(1, Math.max(0, (fauteuil.t / fauteuil.ride.dur - 0.08) / 0.84)) : 0);
    const fauteuil = L.gadget({ id: 'fauteuil', x: -6.55, y: -5.7, at: [RONDE[0][0], RONDE[0][1], 0.8], r: 0.5, name: 'Le fauteuil roulant', verb: "S'asseoir dans", icon: '♿', dur: 10,
      text: "Un fauteuil roulant de l'hôpital. Un brancardier le pousse à 1,5 mètre par seconde, de l'accueil à l'autre bout de l'hôpital et avec un détour : un trajet de 45 m.",
      ask: { q: 'Combien de secondes lui faut-il pour faire ce trajet ?', answer: 30, hint: '45 ÷ 1,5 : c\'est 450 ÷ 15.' },
      ride: { dur: 10, ease: false, at: u => { const on = Math.min(1, u / 0.08, (1 - u) / 0.08), q = polyAt(RONDE, roule()); return [X(q[0] - 0.35 * (1 - on)), Y(q[1] + 0.7 * (1 - on)), 0.16 * on, u < 0.08 || u > 0.92 ? 0 : q[2]]; } }, landed: 'Un tour de la salle d\'attente en fauteuil : les patients applaudissent.' });
    L.anim([makeBoxPart(-0.14, -0.14, 0.2, 0.28, 0.28, 0.04, '#1e3a8a', '#3b82f6', { includeBottom: true }), makeBoxPart(-0.17, -0.14, 0.24, 0.04, 0.28, 0.3, '#1e3a8a', '#3b82f6', { includeBottom: true }), makeRodPart([-0.17, -0.14, 0.54], [-0.26, -0.14, 0.56], 0.012, '#1f2937'), makeRodPart([-0.17, 0.14, 0.54], [-0.26, 0.14, 0.56], 0.012, '#1f2937'),
      makeBoxPart(-0.15, -0.19, 0.0, 0.3, 0.03, 0.3, '#94a3b8', '#cbd5e1', { includeBottom: true }), makeBoxPart(-0.15, 0.16, 0.0, 0.3, 0.03, 0.3, '#94a3b8', '#cbd5e1', { includeBottom: true })], () => { const q = polyAt(RONDE, roule()); return M4.mul(M4.T(X(q[0]), Y(q[1]), 0), M4.RZ(q[2])); });
    L.solidCirc(RONDE[0][0], RONDE[0][1], 0.22);
    /* ---------- le brancard, dans le grand couloir ---------- */
    const file = () => (GAD.ride === brancard ? Math.sin(Math.min(1, Math.max(0, (brancard.t / brancard.ride.dur - 0.1) / 0.8)) * Math.PI) : 0);
    const brancard = L.gadget({ id: 'brancard', x: -0.45, y: -2.8, at: [0.42, -2.8, 0.8], r: 0.5, name: 'Le brancard', verb: "S'allonger sur", icon: '🛏️', dur: 10,
      text: "Un brancard à roulettes. Il pèse 30 kg, et chaque personne 75 kg en moyenne. L'ascenseur de l'hôpital supporte 630 kg au maximum.",
      ask: { q: 'Avec le brancard, combien de personnes au plus peuvent monter dans l\'ascenseur ?', answer: 8, hint: '630 − 30 = 600 kg pour les personnes, et 600 ÷ 75 = 8.' },
      ride: { dur: 10, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1); return [X(0.42 - 0.87 * (1 - on)), Y(-2.8 + 9.0 * file()), 0.4 * on, 1.57]; } },
      sfx: [[500, 0.04, 'triangle', 0.03, 1], [500, 0.04, 'triangle', 0.03, 2.5], [500, 0.04, 'triangle', 0.03, 4]], landed: 'Tout le couloir, allongé, à regarder défiler les néons.' });
    L.anim([makeBoxPart(-0.2, -0.5, 0.3, 0.4, 1.0, 0.08, BLANC, '#bae6fd', { includeBottom: true }), ...[-0.17, 0.17].flatMap(x => [-0.42, 0.42].map(y => makeRodPart([x, y, 0.04], [x, y, 0.3], 0.012, '#94a3b8'))), ...[-0.17, 0.17].flatMap(x => [-0.42, 0.42].map(y => makeCylPart(x, y, 0, 0.04, 0.03, 6, '#1f2937', '#1f2937')))], () => M4.T(X(0.42), Y(-2.8 + 9.0 * file()), 0));
    L.solidRect(0.42, -2.8, 0.44, 1.0);
    /* ---------- la radiologie ---------- */
    L.box(-4.6, -1.7, 1.6, 0.6, 0.4, '#64748b', { top: '#cbd5e1' }); L.cyl(-3.6, -1.7, 0.05, 1.2, '#475569'); L.box(-4.2, -1.7, 1.1, 0.3, 0.1, '#475569', { z: 1.1, ghost: true }); L.box(-4.6, -1.7, 0.4, 0.3, 0.14, '#334155', { z: 0.96, ghost: true });
    L.box(-6.88, -0.6, 0.04, 1.2, 0.7, '#0f172a', { z: 0.25, ghost: true });
    const radio = L.gadget({ id: 'radio', x: -4.6, y: -0.85, at: [-4.6, -1.7, 1.5], r: 0.5, name: "L'appareil de radio", verb: 'Faire une radio avec', icon: '📷', toggle: true, dur: 1,
      text: "L'appareil de radiographie. Sur l'écran, l'image est agrandie : toutes les longueurs sont multipliées par 1,5. L'os de l'avant-bras y mesure 36 cm.",
      ask: { q: 'Quelle est sa longueur réelle, en centimètres ?', answer: 24, hint: 'On divise par 1,5 : 36 ÷ 1,5 = 24. (Vérifie : 24 × 1,5 = 36.)' }, sfx: [[1800, 0.3, 'sine', 0.03, 0.1]], again: 'Clic : la radio s\'affiche ou s\'éteint sur le grand écran.' });
    fxShow(L, radio, [makeBoxPart(0, -0.5, 0, 0.012, 1.0, 0.56, '#1e3a8a', '#1e3a8a', { includeBottom: true }), makeRodPart([-0.01, -0.3, 0.1], [-0.01, 0.25, 0.44], 0.03, '#e0f2fe'), makeRodPart([-0.01, -0.24, 0.06], [-0.01, 0.3, 0.38], 0.022, '#e0f2fe'), ...[0, 1, 2, 3].map(k => makeRodPart([-0.01, 0.27, 0.42], [-0.01, 0.4, 0.5 - k * 0.05], 0.01, '#e0f2fe'))], -6.84, -0.6, 0.32);
    L.glow(-6.6, -0.6, 0.6, 0.9, '125,211,252', () => gadgetU(radio));
    /* ---------- la salle de soins : le lit, le moniteur cardiaque, la perfusion ---------- */
    lit(5.2, 0.8, '#a7f3d0'); L.cyl(6.5, 0.9, 0.03, 0.8, '#94a3b8'); L.box(6.5, 0.9, 0.36, 0.1, 0.28, '#0f172a', { z: 0.8, ghost: true });
    const moniteur = L.gadget({ id: 'moniteur', x: 5.2, y: -0.05, at: [6.5, 0.9, 1.4], r: 0.6, name: 'Le moniteur cardiaque', verb: 'Écouter', icon: '💓', dur: 3.5,
      text: "Le moniteur cardiaque : chaque « bip » est un battement de cœur. L'infirmier en compte 18 en 15 secondes.",
      ask: { q: 'Combien de battements cela fait-il par minute ?', answer: 72, hint: 'Une minute, c\'est 4 fois 15 secondes : 4 × 18.' }, sfx: [0, 0.8, 1.6, 2.4].map(t => [880, 0.1, 'sine', 0.05, t]), again: 'Bip… bip… bip… Soixante-douze par minute : un cœur tranquille.' });
    fxShow(L, moniteur, [makeBoxPart(-0.02, -0.062, -0.02, 0.04, 0.012, 0.04, '#4ade80', '#4ade80', { includeBottom: true })], 6.5, 0.9, 0.94, u => M4.T(-0.14 + 0.28 * ((u * 4) % 1), 0, 0.08 * Math.max(0, Math.sin(((u * 4) % 1) * Math.PI * 4))));
    L.cyl(2.2, 1.2, 0.025, 1.2, '#94a3b8'); L.box(2.2, 1.2, 0.3, 0.3, 0.03, '#94a3b8', { ghost: true }); L.box(2.2, 1.2, 0.16, 0.06, 0.24, '#bae6fd', { z: 0.9, ghost: true, alpha: 0.85 });
    const perf = L.gadget({ id: 'perfusion', x: 2.2, y: 0.45, at: [2.2, 1.2, 1.4], r: 0.5, name: 'La perfusion', verb: 'Régler', icon: '💧', toggle: true, dur: 1,
      text: "Une poche de perfusion de 500 mL. Il faut 20 gouttes pour faire 1 mL, et le goutte-à-goutte est réglé sur 100 gouttes par minute.",
      ask: { q: 'En combien de minutes la poche sera-t-elle vide ?', answer: 100, hint: '500 mL, c\'est 500 × 20 = 10 000 gouttes. À 100 gouttes par minute : 10 000 ÷ 100.' }, again: 'Ploc… ploc… Le goutte-à-goutte coule ou s\'arrête.' });
    for (let i = 0; i < 3; i++) L.anim([makeBoxPart(-0.012, -0.012, 0, 0.024, 0.024, 0.03, '#38bdf8', '#38bdf8', { includeBottom: true })], t => (gadgetU(perf) > 0 ? M4.T(X(2.2), Y(1.2), 0.88 - 0.5 * ((t * 0.8 + i / 3) % 1)) : M4.S(0)));
    L.box(3.4, -2.9, 1.0, 0.4, 0.6, BLANC, { top: '#cbd5e1' }); L.box(3.4, -2.69, 0.16, 0.012, 0.16, CROIX, { z: 0.24, ghost: true });
    /* ---------- la pharmacie : les étagères, le doseur ---------- */
    L.box(-6.7, 4.5, 0.3, 4.2, 0.9, BLANC, { top: '#cbd5e1' }); for (let k = 0; k < 13; k++) for (const z of [0.12, 0.5]) L.box(-6.544, 2.6 + k * 0.32, 0.012, 0.26, 0.26, ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#c084fc'][(k + (z > 0.3 ? 2 : 0)) % 5], { z, ghost: true });
    L.box(-3.0, 6.3, 1.4, 0.5, 0.45, '#a78bfa', { top: '#ede9fe' });
    L.gadget({ id: 'doseur', x: -3.0, y: 5.55, at: [-3.0, 6.3, 1.0], r: 0.5, name: 'Le doseur de sirop', verb: 'Doser avec', icon: '⚗️', dur: 2,
      text: "La pharmacienne doit préparer exactement 5 mL de sirop. Elle n'a que deux petits gobelets sans graduation : un de 7 mL et un de 3 mL, et un grand flacon pour les remplir.",
      prop() { L.cyl(-3.3, 6.3, 0.07, 0.2, '#fca5a5', { z: 0.45, ghost: true }); L.cyl(-2.8, 6.3, 0.05, 0.14, '#93c5fd', { z: 0.45, ghost: true }); },
      game: { kind: 'jugs', a: 7, b: 3, goal: 5, unit: ['millilitres', 'mL'], names: ['le gobelet de 7 mL', 'le gobelet de 3 mL'], rule: 'Obtiens exactement 5 mL dans le grand gobelet. Tu peux remplir un gobelet au flacon, le vider, ou le verser dans l\'autre (jusqu\'à ce que l\'un soit vide ou l\'autre plein).' },
      again: 'Cinq millilitres : trois fois le petit gobelet, moins une fois le grand, puis encore un petit. 3 + 3 + 3 − 7 + 3 = 5.' });
    L.box(-4.6, 3.2, 1.6, 0.4, 0.45, '#a78bfa', { top: '#ede9fe' });
    /* ---------- la chambre des tout-petits : les berceaux, la balance ---------- */
    for (const x of [2.2, 3.4, 4.6]) { L.box(x, 6.3, 0.6, 0.8, 0.3, BLANC, { top: ['#fbcfe8', '#bfdbfe', '#fef08a'][Math.round(x) % 3] }); for (const d of [-0.3, 0.3]) L.box(x + d, 6.3, 0.03, 0.8, 0.14, '#e2e8f0', { z: 0.3, ghost: true }); }
    L.box(5.9, 5.6, 0.6, 0.5, 0.45, BLANC, { top: '#fde68a' }); L.box(5.9, 5.6, 0.4, 0.3, 0.06, '#f472b6', { z: 0.45, ghost: true });
    L.gadget({ id: 'pesebebe', x: 5.15, y: 5.6, at: [5.9, 5.6, 1.0], r: 0.5, name: 'Le pèse-bébé', verb: 'Lire', icon: '👶', dur: 1.5,
      text: "Le pèse-bébé de la chambre. Les quatre bébés nés cette semaine pèsent 3 200 g, 3 400 g, 3 500 g et 3 900 g.",
      ask: { q: 'Quelle est leur masse moyenne, en grammes ?', answer: 3500, hint: '3 200 + 3 400 + 3 500 + 3 900 = 14 000, à partager en 4.' }, again: 'Trois kilos et demi en moyenne : de beaux bébés.' });
    L.rect(2.0, 2.6, 4.0, 4.2, '#fbcfe8'); for (const [x, y, col] of [[2.5, 3.0, '#60a5fa'], [3.4, 3.7, '#facc15'], [2.6, 3.8, '#4ade80']]) L.box(x, y, 0.2, 0.2, 0.2, col, { ghost: true });
    /* ---------- cinq pansements ---------- */
    [[6.4, -4.0], [-6.3, -2.8], [6.3, -3.0], [-1.6, 6.4], [0, 6.5]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'pansement' + i, group: 'pansements', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les pansements' : 'Un pansement', verb: 'Ramasser', icon: '💊',
        done: 'Cinq boîtes de 24 pansements : 120 pansements rendus à la pharmacie.' });
      fxItem(L, q, [makeBoxPart(-0.07, -0.03, 0.03, 0.14, 0.06, 0.01, '#fcd9b6', '#fde8d0', { includeBottom: true })]);
    });
    /* ---------- les gens de l'hôpital ---------- */
    L.cast(2.0, -6.0, 'Un interne', 'veterinaire', "« Huit patients ce matin, douze cet après-midi : dix en moyenne par demi-journée. »");
    L.cast(3.0, -1.6, 'Une kiné', 'sportif', "« Trois séries de 15 flexions, deux fois par jour : 90 flexions quotidiennes. »");
    L.cast(2.4, 5.0, 'Un jeune papa', 'vacancier', "« Ma fille est née il y a 36 heures : un jour et demi, déjà ! »");
    L.chase(0, 2, 'Sparadrap le chapardeur', { col: '#f8fafc', col2: '#dc2626', boast: 'Je me suis fait un plâtre. Pour voir.' });
    L.spawn(0, -6.4);
    L.dress({ on: 'tout', gap: 1.8, mix: [['plante', 3], ['ficus', 2], ['fauteuil', 3, '#38bdf8'], ['fauteuil', 1, '#34d399'], ['poubelle', 2, '#94a3b8'], ['tabouret', 1, '#38bdf8'], ['bonbonne', 1, '#22c55e']], n: 16 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: "Le pied à coulisse du docteur", piece: 'le pied à coulisse',
    intro: "Bienvenue à l'hôpital des Chiffres ! Un accueil, un grand couloir à la ligne verte, quatre salles. L'origine du repère est au milieu du bâtiment, 1 carreau = 3 m, et les coordonnées vont de −7 à 7. Le pied à coulisse du Compas d'Or, qui servait à mesurer les plâtres au millimètre, a disparu. Interroge les soignants, et essaie tout : le fauteuil, le brancard, la radio !",
    steps: [
      { lvl: '3e', title: "L'infirmière d'accueil", at: [0, -5], who: { id: 'infirmiere', name: "L'infirmière d'accueil", look: 'soigneur', off: [0.6, 0.3] },
        clue: "L'infirmière d'accueil t'attend dans le hall, au point (0 ; −5).",
        hint: "Abscisse 0, ordonnée −5 : tout droit en entrant.",
        found: "« Le pied à coulisse a disparu ! Le radiologue a vu passer une ombre. Son abscisse est la moyenne de −6, −4 et −2 ; son ordonnée, la médiane de la série −3 ; 0 ; 1 ; 4 ; 9. »" },
      { lvl: '3e', title: 'Le radiologue', at: [-4, 1], who: { id: 'radiologue', name: 'Le radiologue', look: 'veterinaire', off: [0.5, 0.3] },
        clue: "Le radiologue. Son abscisse : la moyenne de −6, −4 et −2. Son ordonnée : la médiane de la série −3 ; 0 ; 1 ; 4 ; 9.",
        hint: "Moyenne : (−6 − 4 − 2) ÷ 3 = −12 ÷ 3 = −4. Médiane : la valeur du milieu de la série rangée, la troisième : 1. Le point (−4 ; 1).",
        found: "« Un oiseau blanc, très distingué, qui boitait un peu ! Il est allé vers la pharmacie. La pharmacienne : son abscisse est l'opposé de l'étendue de la série 4 ; 6 ; 9. Son ordonnée, la médiane de 2 ; 5 ; 11. »",
        proof: [['pt', [-4, 1], '(−4 ; 1)']] },
      { lvl: '3e', title: 'La pharmacienne', at: [-5, 5], who: { id: 'pharmaciennehop', name: 'La pharmacienne', look: 'pharmacienne', off: [0.5, 0.3] },
        clue: "La pharmacienne. Son abscisse : l'opposé de l'étendue de la série 4 ; 6 ; 9. Son ordonnée : la médiane de la série 2 ; 5 ; 11.",
        hint: "Étendue : 9 − 4 = 5, dont l'opposé est −5. Médiane de trois valeurs rangées : celle du milieu, 5. Le point (−5 ; 5).",
        found: "« Il voulait une attelle pour sa patte ! Puis il est reparti, et le chien d'assistance de la pédiatre l'a suivi. La pédiatre est au point (5 ; 4). »",
        quiz: { q: 'Les notes d\'Inès : 8 ; 11 ; 12 ; 13 ; 16. Quelle est sa moyenne ?', opts: ['12', '11', '13', '60'], ok: 0, why: '8 + 11 + 12 + 13 + 16 = 60, et 60 ÷ 5 = 12. Ici, la médiane vaut 12 aussi.' },
        proof: [['pt', [-5, 5], '(−5 ; 5)']] },
      { lvl: '3e', title: "Le chien d'assistance", at: [5, 4], who: { id: 'livr', name: 'La pédiatre', look: 'veterinaire', off: [0.5, 0.3] },
        deliver: { item: { name: "le chien d'assistance de la pédiatre", kind: 'dog', col: '#fde68a', col2: '#dc2626' }, spots: [[4, -2], [2, -2], [4, -1]],
          wrong: p => `« Ce n'est pas Stétho ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est la moyenne de la série 1 ; 2 ; 9, et son ordonnée la médiane de la série −5 ; −2 ; 4. Attention à ne pas confondre moyenne et médiane ! »` },
        clue: "La pédiatre est au point (5 ; 4). L'abscisse de son chien est la moyenne de la série 1 ; 2 ; 9. Son ordonnée est la médiane de la série −5 ; −2 ; 4. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Moyenne : (1 + 2 + 9) ÷ 3 = 4. Médiane : la valeur du milieu, −2. Le point (4 ; −2), dans la salle de soins.",
        found: "« Stétho ! » Il était en (4 ; −2). « Il tire vers l'accueil… Le voleur : abscisse, la moyenne de 4 ; 5 ; 9 ; ordonnée, l'opposé de l'étendue de la série 2 ; 5 ; 8. »",
        proof: [['pt', [5, 4], ''], ['pt', [4, -2], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [6, -6], who: { id: 'heronmedian', ...THIEF('Le Héron Médian', '#e2e8f0', '#64748b'), off: [-0.2, 0.6] },
        clue: "Le voleur. Son abscisse : la moyenne de la série 4 ; 5 ; 9. Son ordonnée : l'opposé de l'étendue de la série 2 ; 5 ; 8.",
        hint: "Moyenne : 18 ÷ 3 = 6. Étendue : 8 − 2 = 6, dont l'opposé est −6. Le point (6 ; −6).",
        found: "Le Héron Médian, perché sur une patte ! « Je voulais mesurer mes deux pattes : l'une me semblait plus courte. Elles sont égales. C'est moi qui penche. Tiens, ton pied à coulisse. »",
        proof: [['pt', [6, -6], '(6 ; −6)']] }
    ]
  }
};
