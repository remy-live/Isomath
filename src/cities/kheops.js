/* La pyramide de Khéops — un lieu emblématique (world/monument.js), à étages (game/etages.js) : le plateau de Gizeh (0), la chambre souterraine (−1), la chambre de la Reine (1) et la chambre du Roi (2).
   L'origine est au milieu : on y travaille les coordonnées relatives. Sur le plateau, 1 carreau = 40 m : la pyramide y est à l'échelle (230 m de côté, 147 m de haut). Dans la chambre de la Reine, 1 carreau = 1 coudée ; dans les deux autres, 1 carreau = 2 coudées.
   L'ascenseur est une invention du jeu : dans la vraie pyramide, on monte à pied par la Grande Galerie.
   La plaque est à chaque étage et ne compte que pour une manipulation (floors.tries). */
import { M4 } from '../core/math3d.js';
import { mulberry32 } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU, ridePos } from '../game/gadgets.js';
import { finalizePart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeLathePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { fxFlames, fxItem, fxMove, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';
import { plaque } from '../world/monument.js';

const SABLE = '#ecd19b', SABLE2 = '#e3c285', PIERRE = '#dcc08a', PIERRE2 = '#cdac73', CIEL = '#f6e3bd', OR = '#eab308', BLEU = '#1d4ed8', NOIR = '#1f2937', GRANIT = '#a8807a', GRANIT2 = '#94706b', ROCHE = '#a58a63', ROCHE2 = '#8f7651';
const CAB = [-0.6, -4.6, 0.6, -3.5], H = 3, CY = 1.9, COTE = 2.88, HAUT = 3.45;
const NOMBRES = [['Côté de sa base', '440 coudées, 230 m'], ['Hauteur au départ', '280 coudées, 147 m'], ['Une coudée', '7 paumes'], ['Une paume', '4 doigts'], ['Les blocs', '2 300 000'], ['Un bloc', '2,5 t en moyenne'], ['Chambre de la Reine', '11 coudées sur 10'], ['Chambre du Roi', '20 coudées sur 10']];
const nombres = (C, L, x, y) => plaque(C, L, { x, y, name: 'La plaque', text: 'Les vrais nombres de la pyramide. Une coudée va du coude au bout des doigts.', rows: NOMBRES, source: 'Mesures des égyptologues, arrondies', again: 'La plaque est à chaque étage : tu peux la relire quand tu veux.' });

/* ---------- la numération égyptienne : un bâton vaut 1, une anse vaut 10, une corde enroulée vaut 100, une fleur de lotus vaut 1 000 ---------- */
const SIGNES = { b: ['M7 3V25', 10], a: ['M3 25V12A7 7 0 0 1 17 12V25', 20], c: ['M4 22C1 12 9 3 16 8C22 13 17 21 11 18C7 16 10 11 13 13', 23], l: ['M11 25V15M11 15C4 14 2 8 3 4C7 5 10 9 11 15C12 9 15 5 19 4C20 8 18 14 11 15M11 3V14', 23] };
/* une suite de signes (« b », « a », « c », « l ») ou un symbole d'opération, en dessin */
export function hieroglyphes(txt, col = '#7c2d12') {
  let x = 0; const D = [...txt].map(k => { if (k === ' ') { x += 8; return ''; } if (!SIGNES[k]) { const t = `<text x="${x + 9}" y="21" font-size="22" font-weight="700" text-anchor="middle" fill="${col}" stroke="none">${k}</text>`; x += 20; return t; } const [d, w] = SIGNES[k], g = `<path d="${d}" transform="translate(${x} 0)"/>`; x += w; return g; }).join('');
  return `<svg viewBox="-3 -1 ${x + 6} 30" height="34" style="max-width:100%" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${D}</svg>`;
}
const MUR_GRAVE = `<table class="dlg-table plaque hiero"><tr><th>${hieroglyphes('b')}</th><td>1</td></tr><tr><th>${hieroglyphes('a')}</th><td>10</td></tr><tr><th>${hieroglyphes('c')}</th><td>100</td></tr><tr><th>${hieroglyphes('l')}</th><td>1 000</td></tr><tr><th>Abscisse</th><td>${hieroglyphes('a−bbbbbb', '#c81e3a')}</td></tr><tr><th>Ordonnée</th><td>${hieroglyphes('aa÷bbbb', '#1558d6')}</td></tr></table>`;

/* ---------- ce qu'on voit du plateau ---------- */
/* la grande pyramide : des assises de plus en plus petites ; en bas, quelques blocs lisses de l'ancien parement ; sur la face, l'entrée et ses chevrons */
function pyramide(x, y, w, h, n, r) {
  const P = [], e = h / n; for (let k = 0; k < n; k++) { const u = k / n, q = w * (1 - u) + 0.06 * u, c = r() < 0.5 ? PIERRE : '#d6b87f'; P.push(makeBoxPart(x - q, y - q, k * e, 2 * q, 2 * q, e, c, '#ead2a0')); }
  for (const p of P) for (const f of p.faces) f.noEdge = true; return P;
}
function entree(x, y, w, h) {   /* sur la face du devant, au cinquième de la hauteur */
  const u = 0.13, q = w * (1 - u), z = h * u; return [makeBoxPart(x - 0.13, y - q - 0.05, z, 0.26, 0.1, 0.24, '#3b2a18', '#c8a86c', { includeBottom: true }), ...[-1, 1].flatMap(s => [makeRodPart([x + s * 0.2, y - q - 0.05, z + 0.22], [x, y - q - 0.05, z + 0.42], 0.045, '#c8a86c', { sides: 4 }), makeRodPart([x + s * 0.27, y - q - 0.04, z + 0.27], [x, y - q - 0.04, z + 0.53], 0.045, '#d9bd84', { sides: 4 })])];
}
/* le Sphinx, couché, la tête vers les petites ordonnées */
function sphinx() {
  const c = '#dbb97c', d = '#c9a468'; return [makeBoxPart(-0.62, -1.15, 0, 1.24, 2.35, 0.08, '#cbb07a', '#e2c78f'), makeBoxPart(-0.3, -0.35, 0.08, 0.6, 1.4, 0.36, c, '#e6c98f'), makeBlobPart(0, 0.95, 0.27, 0.34, 0.3, 0.25, 14, 8, c), makeBoxPart(-0.32, -1.1, 0.08, 0.18, 0.95, 0.14, c, '#e6c98f'), makeBoxPart(0.14, -1.1, 0.08, 0.18, 0.95, 0.14, c, '#e6c98f'), ...[-0.23, 0.23].flatMap(a => [-0.05, 0, 0.05].map(t => makeBoxPart(a + t - 0.008, -1.106, 0.09, 0.016, 0.012, 0.09, d, d, { includeBottom: true }))),
    makeBlobPart(0, -0.36, 0.42, 0.25, 0.18, 0.26, 12, 7, c), makeBlobPart(0, -0.42, 0.82, 0.15, 0.15, 0.19, 14, 9, c), finalizePart(nemes(), { center: [0, -0.32, 0.8] }), makeRodPart([-0.05, -0.565, 0.86], [-0.02, -0.57, 0.86], 0.012, NOIR), makeRodPart([0.02, -0.57, 0.86], [0.05, -0.565, 0.86], 0.012, NOIR), makeRodPart([-0.035, -0.562, 0.74], [0.035, -0.562, 0.74], 0.008, '#8a5a33'),
    makeRotZBox(-0.38, 0.75, 0.09, 0.09, 0.75, 0.1, 0.12, c, c), makeRodPart([0.28, 1.1, 0.13], [0.36, 0.5, 0.13], 0.035, c)];
}
/* sa coiffe rayée : un trapèze qui descend sur les épaules */
function nemes() { const F = [[-0.15, 1.0], [0.15, 1.0], [0.27, 0.52], [-0.27, 0.52]], A = F.map(([x, z]) => [x, -0.47, z]), B = F.map(([x, z]) => [x * 0.9, -0.2, z]), c = '#e6c98f'; return [{ verts: B, color: c }, ...[0, 1, 2, 3].map(k => ({ verts: [A[k], A[(k + 1) % 4], B[(k + 1) % 4], B[k]], color: c })), { verts: [A[0], [-0.1, -0.47, 0.99], [-0.14, -0.47, 0.52], A[3]], color: '#3b6fb5' }, { verts: [[0.1, -0.47, 0.99], A[1], A[2], [0.14, -0.47, 0.52]], color: '#3b6fb5' }, { verts: [[-0.1, -0.47, 0.99], [0.1, -0.47, 0.99], [0.09, -0.47, 0.93], [-0.09, -0.47, 0.93]], color: OR }]; }
const DROMADAIRE = [makeBlobPart(0, 0, 0.36, 0.25, 0.12, 0.11, 12, 7, '#c9a35f'), makeDomePart(-0.02, 0, 0.42, 0.12, 0.09, 0.14, 10, 5, '#c9a35f'), makeRodPart([0.2, 0, 0.38], [0.33, 0, 0.6], 0.042, '#c9a35f'), makeBlobPart(0.38, 0, 0.62, 0.085, 0.045, 0.045, 9, 6, '#c9a35f'), makeRotZBox(-0.02, 0, 0.43, 0.2, 0.25, 0.03, 0, '#b91c1c', '#dc2626'), ...[-0.15, 0.15].flatMap(x => [-0.06, 0.06].map(y => makeRodPart([x, y, 0.32], [x, y, 0], 0.024, '#b8935a'))), makeRodPart([-0.24, 0, 0.36], [-0.3, 0, 0.22], 0.012, '#b8935a')];

function plateauDeGizeh() {
  const { C, L } = makeLieu('kheops', { half: 7, origin: 'centre', ground: SABLE, bg: CIEL, seed: 2560, walkers: 5, crowd: ['tourist', 'plain', 'elder', 'kid'], dust: '#e8cf9c' });
  const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts), r = mulberry32(280);
  L.rect(-3.5, -1.6, 3.5, 5.4, SABLE2); L.path([[0, -6.4], [0, -1.6]], 1.0, '#d9bd84'); L.path([[-6.8, -5.6], [6.8, -5.6]], 0.5, '#d9bd84'); L.path([[4.6, -5.6], [4.6, 6.2]], 0.44, '#d9bd84'); L.path([[-4.4, -5.6], [-4.4, 6.2], [4.6, 6.2]], 0.44, '#d9bd84');
  P(...pyramide(X(0), Y(CY), COTE, HAUT, 24, r), ...entree(X(0), Y(CY), COTE, HAUT)); L.solidRect(0, CY, 2 * COTE, 2 * COTE);
  for (let k = 0; k < 9; k++) P(makeBoxPart(X(-2.8 + k * 0.62), Y(CY - COTE - 0.16), 0, 0.5, 0.16, 0.14, '#f1e4c6', '#faf1db'));
  L.poi('La pyramide de Khéops', 0, CY, 3.9, 'La pyramide de Khéops, à l\'échelle : 1 carreau pour 40 m. Elle a perdu sa pointe et ses pierres blanches et lisses.', [0, -2]);
  /* les trois petites pyramides des reines */
  [[5.75, 0.3], [5.75, 1.9], [5.75, 3.5]].forEach(([x, y], i) => { P(...pyramide(X(x), Y(y), 0.58, 0.72, 8, r)); L.solidRect(x, y, 1.16, 1.16); if (!i) L.poi('Les pyramides des reines', x, 1.9, 1.0, 'Trois petites pyramides, pour la mère et les épouses du pharaon.', [5, 2]); });
  nombres(C, L, 1.7, -4.0);
  /* le Sphinx et sa devinette */
  L.put(sphinx(), -5.75, -2.4, 0); L.solidRect(-5.75, -2.35, 1.3, 2.4); L.poi('Le Sphinx', -5.75, -2.4, 1.3, 'Le Sphinx : un corps de lion, une tête de roi, 73 m de long.', [-6, -4]);
  const devin = L.gadget({ id: 'sphinx', x: -5.75, y: -4.2, at: [-5.75, -2.9, 1.35], r: 0.5, name: 'La devinette du Sphinx', verb: 'Écouter', icon: '🦁', dur: 1.8, text: '« Quel être marche à quatre pattes le matin, sur deux à midi, et sur trois le soir ? » C\'est l\'être humain : bébé, adulte, puis vieux avec sa canne.', ask: { q: '« Additionne ces pattes : combien en tout ? »', answer: 9, hint: '4 le matin, 2 à midi, 3 le soir.' }, again: '« Tu connais déjà la réponse, passant. »' });
  fxSpray(L, devin, -5.75, -2.95, 0.95, 10, [OR, '#fde68a'], 0.5, 0.35, { size: 0.035 });
  /* le tour de la pyramide à dos de dromadaire */
  const PISTE = [[4.6, -5.0, 0], [4.6, 5.9, 0.34], [-4.4, 5.9, 0.34], [-4.4, -5.3, 0.34], [4.6, -5.3, 0.34], [4.6, -5.0, 0]]; PISTE.splice(1, 0, [4.6, -4.6, 0.34]);
  const chameau = L.gadget({ id: 'dromadaire', x: 4.6, y: -5.0, at: [5.2, -4.7, 0.95], r: 0.5, name: 'Le dromadaire', verb: 'Monter sur', icon: '🐪', dur: 13, text: 'Le dromadaire fait le tour de la pyramide. Quand il a soif, il boit 100 litres d\'eau en 10 minutes.', ask: { q: 'Combien de litres par minute ?', answer: 10, hint: '100 partagé en 10.' }, ride: { pts: PISTE, dur: 13 }, landed: 'Le tour complet : la base est un carré, tu as tourné quatre fois à angle droit.' });
  L.anim(DROMADAIRE, t => { const u = gadgetU(chameau), q = ridePos(chameau); return u > 0.02 && u < 0.98 ? M4.mul(M4.T(q[0], q[1], 0.015 * Math.abs(Math.sin(t * 7))), M4.RZ(q[3])) : M4.mul(M4.T(X(5.2), Y(-4.7), 0), M4.RZ(2.2)); });
  /* le traîneau : on mouille le sable, et ça glisse */
  const bloc = [makeBoxPart(-0.24, -0.17, 0.07, 0.48, 0.34, 0.26, PIERRE2, '#e6cd98', { includeBottom: true }), ...[-0.15, 0.15].map(b => makeBoxPart(-0.34, b - 0.02, 0, 0.72, 0.04, 0.07, '#7c4a24', '#94622f', { includeBottom: true })), makeRodPart([0.36, 0, 0.05], [0.75, 0, 0.16], 0.01, '#5b3a1e')];
  const traineau = L.gadget({ id: 'traineau', x: 2.2, y: -2.35, at: [3.0, -2.35, 0.7], r: 0.5, name: 'Le traîneau de pierre', verb: 'Tirer', icon: '💪', dur: 4, text: 'Un bloc de 2,5 tonnes sur son traîneau. Les ouvriers mouillaient le sable devant lui pour qu\'il glisse mieux.', ask: { q: 'Combien de blocs comme celui-ci pour faire 10 tonnes ?', answer: 4, hint: 'Deux blocs font 5 tonnes. Et 10 tonnes, c\'est deux fois 5.' }, again: 'Oh… hisse ! Il avance d\'un carreau.' });
  L.solidRect(3.0, -2.35, 0.7, 0.4); L.anim(bloc, () => { const u = gadgetU(traineau); return M4.mul(M4.T(X(3.0 + 0.45 * Math.sin(Math.PI * u) ** 2), Y(-2.35), 0), M4.RZ(0)); });
  /* le bâton de Thalès */
  L.cyl(-2.4, -3.4, 0.03, 0.55, '#b91c1c', { n: 8 }); P(makeBallPart(X(-2.4), Y(-3.4), 0.57, 0.045, 8, 5, OR)); L.box(-2.62, -3.1, 0.62, 0.045, 0.006, '#b8935a', { z: 0.004, ang: -0.95, ghost: true });
  L.gadget({ id: 'thales', x: -3.1, y: -3.5, at: [-2.4, -3.4, 0.95], r: 0.45, name: 'Le bâton de Thalès', verb: 'Mesurer', icon: '📏', dur: 1.5, text: 'Le bâton de Thalès. On raconte qu\'il attendit l\'heure où l\'ombre d\'un bâton est aussi longue que le bâton. À cet instant, c\'est vrai pour tout le monde.', ask: { q: 'À cet instant, l\'ombre de la pyramide, mesurée depuis son centre, fait 147 m. Combien de mètres mesure la pyramide ?', answer: 147, hint: 'L\'ombre a la même longueur que l\'objet.' }, again: 'Il a mesuré la pyramide sans y monter !' });
  /* la barque du pharaon */
  L.box(-1.9, 6.1, 2.1, 0.9, 0.05, '#cbb07a', { top: '#d9c08c', ghost: true }); L.put([...Array.from({ length: 9 }, (_, k) => { const a = -0.88 + k * 0.22, z = 0.1 + 0.3 * (a / 0.88) ** 4, w = 0.2 * Math.sqrt(Math.max(0.03, 1 - (a / 0.95) ** 2)); return makeBoxPart(a - 0.11, -w, z, 0.22, 2 * w, 0.13, '#a16f42', '#c08a56', { includeBottom: true }); }), makeRodPart([-0.9, 0, 0.45], [-1.02, 0, 0.85], 0.035, '#a16f42'), makeRodPart([0.9, 0, 0.45], [1.05, 0, 0.75], 0.035, '#a16f42'), makeBoxPart(-0.25, -0.12, 0.23, 0.5, 0.24, 0.2, '#c08a56', '#e2c08d'), ...[-0.5, -0.2, 0.1, 0.4].flatMap(a => [-1, 1].map(s => makeRodPart([a, s * 0.12, 0.28], [a - 0.12, s * 0.42, 0.06], 0.011, '#e2c08d')))], -1.9, 6.1, 0); L.solidRect(-1.9, 6.1, 2.15, 0.95);
  L.gadget({ id: 'barque', x: -1.9, y: 5.25, at: [-1.9, 6.0, 1.0], r: 0.5, name: 'La barque du pharaon', verb: 'Examiner', icon: '🛶', dur: 1.6, text: 'La barque du pharaon, retrouvée en morceaux au pied de la pyramide. Elle mesure plus de 43 m : on a mis des années à la remonter.', ask: { q: 'Elle a 10 rames, autant de chaque côté. Combien par côté ?', answer: 5, hint: '10 partagé en 2.' }, again: 'Pas un seul clou : ses planches sont cousues avec des cordes.' });
  /* l'oasis */
  L.pond(-5.6, 4.6, 0.75, 0.6, '#4fb3d9'); for (const [x, y] of [[-6.5, 5.4], [-5.2, 5.6], [-6.5, 3.7], [6.4, -6.3], [-6.4, -6.4], [6.4, 6.4]]) L.prop('palm', x, y);
  const puits = L.gadget({ id: 'oasis', x: -4.7, y: 4.2, at: [-5.4, 4.6, 0.6], r: 0.45, name: 'L\'oasis', verb: 'Puiser à', icon: '💧', dur: 2, text: 'L\'oasis. Une gourde contient 750 millilitres.', ask: { q: 'Combien de litres dans 4 gourdes ?', answer: 3, hint: '4 × 750 = 3 000 millilitres. Un litre, c\'est 1 000 millilitres.' }, again: 'Que ça fait du bien !' }); fxSpray(L, puits, -5.3, 4.5, 0.05, 10, ['#bae6fd', '#ffffff'], 0.4, 0.4, { size: 0.04 });
  L.cast(3.6, 0.6, 'Un tailleur de pierre', 'ouvrier', '« 2 300 000 blocs en 20 ans : cela fait 115 000 blocs par an, plus de 300 par jour ! »');
  L.cast(-4.0, 0.9, 'Une dessinatrice', 'peintre', '« Quatre faces, quatre triangles, un carré : cinq faces en tout, et cinq sommets. »');
  L.cast(2.4, -6.2, 'Un marchand de tapis', 'marchand', '« Mon tapis mesure 3 coudées sur 2. Son aire ? 6 coudées carrées ! »');
  L.spot(0, -2.0, 0.9, '🐪', 'La pyramide de Khéops', 'Elle a environ 4 600 ans. Pendant près de 3 800 ans, aucun monument n\'a été plus haut qu\'elle.');
  L.spawn(0, -5.35, 1.57);
  L.dress({ mix: [['rocher', 3, '#d6bb85', '#c2a269'], ['jarre', 2], ['cactus', 0.4]], n: 9 }); L.details({ step: 0.8, on: [SABLE2], mix: [['caillou', 3, ['#d6bb85', '#c9ab74']], ['touffe', 1, ['#b9a75e', '#a99a55']], [null, 5, ['']]] });
  return C;
}

/* ---------- les chambres : creusées dans la masse ; on la voit coupée à mi-hauteur ----------
   salles : [[x0, y0, x1, y1], …], du bas vers le haut, sans trou entre elles ; pierre(r, d) : la couleur d'un bloc, à la distance d de la chambre (r : un tirage) ; sol : la couleur des dalles */
function chambre(n, salles, pierre, sol, o) {
  const dedans = (x, y) => salles.some(s => x > s[0] && x < s[2] && y > s[1] && y < s[3]), { C, L } = makeLieu('kheops', { half: 7, origin: 'centre', salle: true, bg: o.bg, seed: 2570 + n, walkers: o.gens ?? 2, crowd: ['tourist', 'plain'], shape: dedans });
  const P = [], r = mulberry32(440 + n), E = 7.5, h = 0.46, ys = [...new Set([-E, ...salles.flatMap(s => [s[1], s[3]]), E])].sort((a, b) => a - b);
  C.noSnow = true; C.gridOut = true;
  for (const [x0, y0, x1, y1] of salles) L.rect(x0, y0, x1, y1, sol);
  for (let i = 1; i < ys.length; i++) { const N = Math.max(1, Math.round((ys[i] - ys[i - 1]) / 1.05)), pas = (ys[i] - ys[i - 1]) / N; for (let j = 0; j < N; j++) { const y0 = ys[i - 1] + j * pas, y1 = y0 + pas, s = salles.find(q => (y0 + y1) / 2 > q[1] && (y0 + y1) / 2 < q[3]); for (const [a, b] of s ? [[-E, s[0]], [s[2], E]] : [[-E, E]]) for (let x = a; x < b - 1e-6;) { let w = 1.3 + r() * 1.1; if (b - x - w < 0.7) w = b - x; const m = x + w / 2, k = (y0 + y1) / 2, c = pierre(r, Math.min(...salles.map(q => Math.hypot(Math.max(q[0] - m, 0, m - q[2]), Math.max(q[1] - k, 0, k - q[3]))))); P.push(makeBoxPart(L.X(x), L.Y(y0), -0.9, w, pas, 0.9 + h + r() * (o.brut || 0), c, c)); x += w; } } }
  C.parts.push(...P);
  for (const [x0, y0, x1, y1] of salles) for (let k = 0; k < (o.dalles || 0) && y0 > -3.5; k++) L.line(x0 + (x1 - x0) * (k + 1) / (o.dalles + 1), y0, x0 + (x1 - x0) * (k + 1) / (o.dalles + 1), y1, o.joint, 0.025);
  L.poi('L\'ascenseur', 0, -4.05, 1.25, 'L\'ascenseur des archéologues. Il n\'existe que dans ce jeu : dans la vraie pyramide, on monte à pied.', [0, -5]); L.spawn(0, -5.35, 1.57);
  return { C, L };
}
const ENTREE = [-1.8, -6.0, 1.8, -3.0];
/* une torche sur pied, toujours allumée */
const ALLUME = { toggle: true, on: true, t: -1, dur: 1 };
const torche = (L, x, y) => { L.cyl(x, y, 0.05, 0.42, '#7c4a24', { n: 7 }); L.cyl(x, y, 0.085, 0.07, '#475569', { z: 0.42, n: 9, ghost: true }); fxFlames(L, ALLUME, x, y, 0.49, 6, 0.06, 0.28); L.glow(x, y, 0.62, 1.7, '255,176,72', () => 1); };

/* ---------- étage 1 : la chambre de la Reine, 11 coudées sur 10 ; 1 carreau = 1 coudée ---------- */
function reine() {
  const { C, L } = chambre(1, [ENTREE, [-5.5, -3, 5.5, 7]], r => (r() < 0.5 ? PIERRE : r() < 0.5 ? '#d6b87f' : '#e3c994'), '#e8d3a4', { bg: '#3a2c1c', dalles: 10, joint: '#cdb07a' }), X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts);
  nombres(C, L, -3.6, -1.9);
  /* le mur gravé */
  L.box(3.4, 6.6, 2.5, 0.2, 0.95, '#d6b87f', { top: '#c9a468' }); const n0 = C.parts.length; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 2.36 + i * 0.26, z = 0.16 + j * 0.2, k = (i * 5 + j * 3) % 5, c = ['#b91c1c', BLEU, '#15803d', '#7c2d12', '#ca8a04'][k]; P(k < 2 ? makeBoxPart(X(x) - 0.012, Y(6.495), z, 0.024, 0.012, 0.13, c, c, { includeBottom: true }) : k === 2 ? makeBallPart(X(x), Y(6.49), z + 0.06, 0.045, 7, 5, c) : makeRodPart([X(x) - 0.05, Y(6.49), z + 0.02], [X(x) + 0.05, Y(6.49), z + 0.11], 0.014, c)); } for (const p of C.parts.slice(n0)) for (const f of p.faces) f.noEdge = true;
  L.gadget({ id: 'hiero', x: 3.4, y: 5.9, at: [3.4, 6.5, 1.3], r: 0.55, name: 'Le mur gravé', verb: 'Lire', icon: '📜', dur: 0.8, text: 'Le mur gravé. Les Égyptiens écrivaient les nombres avec des dessins : un bâton vaut 1, une anse vaut 10, une corde enroulée vaut 100, une fleur de lotus vaut 1 000. On répète le dessin autant de fois qu\'il faut.', figure: MUR_GRAVE, again: 'Un bâton : 1. Une anse : 10. Une corde enroulée : 100.' });
  L.gadget({ id: 'scribe', x: -1.6, y: 5.9, at: [-1.6, 6.5, 0.95], r: 0.5, name: 'Le papyrus du scribe', verb: 'Déchiffrer', icon: '✒️', dur: 1.2, text: `Le papyrus du scribe. Il a compté les pains du jour : 2 cordes enroulées, 3 anses et 4 bâtons.`, ask: [{ q: 'Combien de pains a-t-il comptés ?', answer: 234, hint: 'Une corde vaut 100, une anse vaut 10, un bâton vaut 1.' }, { q: 'Combien de dessins faut-il pour écrire 53 ?', answer: 8, hint: '5 anses et 3 bâtons.' }], again: 'Le scribe a de l\'encre jusqu\'aux coudes.' });
  L.box(-1.6, 6.5, 1.0, 0.42, 0.3, '#a8703d', { top: '#c08a56' }); L.box(-1.6, 6.46, 0.56, 0.28, 0.012, '#f3e2b4', { z: 0.3, ghost: true }); P(makeCylPart(X(-1.22), Y(6.55), 0.3, 0.04, 0.07, 9, NOIR, NOIR, { smooth: true }), makeRodPart([X(-1.22), Y(6.55), 0.34], [X(-1.12), Y(6.6), 0.56], 0.008, '#f8fafc'));
  /* la niche, et le chat de pierre */
  for (let k = 0; k < 5; k++) L.box(5.3 - k * 0.07, 2.0, 0.36, 1.5 - k * 0.24, 0.24, k % 2 ? '#d6b87f' : '#cdac73', { z: k * 0.24, ghost: k > 0 }); L.box(5.0, 2.0, 0.24, 0.42, 0.9, '#3a2c1c', { z: 0.02, ghost: true }); P(makeBlobPart(X(4.72), Y(2.0), 0.2, 0.09, 0.08, 0.17, 10, 7, NOIR), makeBallPart(X(4.68), Y(2.0), 0.42, 0.075, 10, 7, NOIR), ...[-0.035, 0.035].map(b => makeConePart(X(4.68), Y(2.0 + b), 0.47, 0.025, 0.06, 5, NOIR)), makeCylPart(X(4.7), Y(2.0), 0.33, 0.062, 0.025, 10, OR, OR, { smooth: true })); L.solidRect(4.85, 2.0, 0.6, 0.6);
  const bastet = L.gadget({ id: 'bastet', x: 4.0, y: 2.0, at: [4.7, 2.0, 0.95], r: 0.5, name: 'La statue de Bastet', verb: 'Caresser', icon: '🐱', dur: 1.8, text: 'Bastet, la déesse à tête de chat. En Égypte, les chats protégeaient les greniers : un bon chat attrape 6 souris par nuit.', ask: { q: 'Combien de souris en une semaine ?', answer: 42, hint: 'Une semaine, c\'est 7 nuits : 7 × 6.' }, again: 'On dirait qu\'elle ronronne.' }); fxRise(L, bastet, 4.7, 2.0, 0.55, 8, [OR, '#fde68a'], 0.6, { size: 0.05, spread: 0.2, rate: 0.7 });
  /* la balance des plumes */
  P(makeCylPart(X(-4.4), Y(2.6), 0, 0.2, 0.05, 12, '#7c4a24', '#94622f'), makeCylPart(X(-4.4), Y(2.6), 0.05, 0.028, 0.75, 8, '#7c4a24', '#7c4a24'), makeBallPart(X(-4.4), Y(2.6), 0.83, 0.045, 8, 5, OR)); L.solidCirc(-4.4, 2.6, 0.22);
  const balance = L.gadget({ id: 'balance', x: -3.6, y: 2.6, at: [-4.4, 2.6, 1.15], r: 0.5, name: 'La balance', verb: 'Peser avec', icon: '⚖️', dur: 3, text: 'La balance du trésor. À gauche, 3 lingots d\'or identiques. À droite, 12 kilogrammes. Elle est en équilibre.', ask: { q: 'Combien de kilogrammes pèse un lingot ?', answer: 4, hint: '12 partagé en 3.' }, again: 'Elle penche… puis revient, bien à plat.' });
  const penche = () => 0.3 * Math.sin(gadgetU(balance) * 4 * Math.PI) * (1 - gadgetU(balance)); L.anim([makeRodPart([-0.42, 0, 0], [0.42, 0, 0], 0.016, OR)], () => M4.mul(M4.T(X(-4.4), Y(2.6), 0.78), M4.RY(penche()))); for (const s of [-1, 1]) L.anim([makeCylPart(0, 0, -0.42, 0.13, 0.018, 12, OR, '#facc15', { closeBottom: true }), ...[0, 1, 2].map(k => makeRodPart([Math.cos(k * 2.094) * 0.12, Math.sin(k * 2.094) * 0.12, -0.41], [0, 0, 0], 0.005, '#a16207')), ...(s < 0 ? [-0.05, 0.03, 0.0].map((a, k) => makeBoxPart(a - 0.04, k * 0.05 - 0.07, -0.402 + (k === 2 ? 0.035 : 0), 0.08, 0.05, 0.035, OR, '#fde047', { includeBottom: true })) : [makeCylPart(0, 0, -0.402, 0.06, 0.09, 10, '#64748b', '#94a3b8', { smooth: true })])], () => { const a = penche(); return M4.T(X(-4.4) + s * 0.42 * Math.cos(a), Y(2.6), 0.78 - s * 0.42 * Math.sin(a)); });
  torche(L, -5.1, -2.6); torche(L, 5.1, -2.6); torche(L, -5.1, 6.6); torche(L, 0.6, 6.6);
  [[-5, 0], [1, 1], [-2, 3], [2, -2], [5, 4]].forEach(([x, y], i) => { const q = L.gadget({ id: 'scarabee' + i, group: 'scarabees', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les scarabées bleus' : 'Un scarabée bleu', verb: 'Ramasser', icon: '🐞', done: 'Cinq scarabées bleus ! Pour les Égyptiens, ils portaient bonheur.' }); fxItem(L, q, [makeBlobPart(0, 0, 0.055, 0.1, 0.07, 0.05, 12, 7, '#2563eb'), makeBlobPart(0.09, 0, 0.05, 0.035, 0.04, 0.032, 8, 5, '#1e3a8a'), makeRodPart([-0.09, 0, 0.1], [0.06, 0, 0.105], 0.005, OR), ...[-0.05, 0, 0.05].flatMap(a => [-1, 1].map(s => makeRodPart([a, s * 0.05, 0.04], [a + 0.01, s * 0.11, 0], 0.006, '#1e3a8a')))]); });
  L.cast(1.9, 3.3, 'Une égyptologue', 'archeologue', '« La Reine n\'a jamais reposé ici. Ce nom vient des voyageurs arabes, à cause du toit pointu de la chambre. »');
  return C;
}

/* ---------- étage −1 : la chambre souterraine, à peine creusée ; 1 carreau = 2 coudées ---------- */
function souterrain() {
  const { C, L } = chambre(-1, [ENTREE, [-6.6, -3, 6.6, 5]], r => (r() < 0.5 ? ROCHE : r() < 0.5 ? ROCHE2 : '#b2976f'), '#b59b72', { bg: '#1c150d', brut: 0.16, gens: 1 }), X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts), r = mulberry32(30);
  nombres(C, L, 3.4, -1.9);
  for (const [x, y, s] of [[-5.9, 4.3, 0.6], [-5.2, 4.6, 0.4], [-6.1, 3.4, 0.45], [5.9, 4.4, 0.55], [6.1, 3.6, 0.4], [5.2, 4.7, 0.35], [-6.2, -2.4, 0.35]]) { P(makeDomePart(X(x), Y(y), 0, s, s * 0.8, s * (0.7 + r() * 0.4), 7, 3, r() < 0.5 ? ROCHE2 : '#b2976f', { closeBottom: true })); L.solidCirc(x, y, s * 0.8); }
  /* le puits */
  L.cyl(1.2, 2.6, 0.62, 0.12, ROCHE2, { n: 16, top: '#c2a77d' }); L.cyl(1.2, 2.6, 0.46, 0.006, '#0b0805', { z: 0.121, ghost: true, n: 16 });
  const puits = L.gadget({ id: 'puits', x: 1.2, y: 1.5, at: [1.2, 2.6, 0.7], r: 0.5, name: 'Le puits sans eau', verb: 'Jeter une pierre dans', icon: '🕳️', dur: 2.4, text: 'Le puits de la chambre souterraine. On ne sait pas pourquoi il a été creusé. La chambre est à 30 m environ sous le sol, soit −30.', ask: { q: 'La chambre du Roi est à 43 m au-dessus du sol. Combien de mètres séparent les deux chambres ?', answer: 73, hint: '30 m pour remonter jusqu\'au sol, puis encore 43 m.' }, again: 'Un… deux… plouf ? Non : toc. Il est à sec.' });
  fxMove(L, puits, [makeBallPart(0, 0, 0, 0.07, 7, 5, '#8a7450')], 1.2, 2.6, 0, u => M4.T(0, 0, 0.7 - 2.6 * u * u));
  /* la fouille : une carcasse à dégager */
  L.disc(-3.4, 2.4, 0.85, '#c9ae82'); const os = [...Array.from({ length: 6 }, (_, k) => makeRodPart([-0.3 + k * 0.12, -0.16, 0.02], [-0.3 + k * 0.12, 0.16, 0.02], 0.018, '#f5efdf')), makeRodPart([-0.42, 0, 0.03], [0.38, 0, 0.03], 0.022, '#f5efdf'), makeBlobPart(0.52, 0, 0.06, 0.13, 0.09, 0.07, 10, 6, '#f5efdf'), makeRodPart([0.6, 0.04, 0.1], [0.68, 0.16, 0.2], 0.018, '#e7dcc2'), makeRodPart([0.6, -0.04, 0.1], [0.68, -0.16, 0.2], 0.018, '#e7dcc2')];
  const fouille = L.gadget({ id: 'fouille', x: -3.4, y: 1.3, at: [-3.4, 2.4, 0.6], r: 0.5, name: 'Le carré de fouille', verb: 'Brosser', icon: '🖌️', dur: 2.6, text: 'Le carré de fouille : un carré de 5 m de côté, à brosser grain par grain. Les archéologues dégagent 1 mètre carré par jour.', ask: { q: 'Combien de jours pour tout le carré ?', answer: 25, hint: 'L\'aire du carré : 5 × 5.' }, again: 'Un squelette de bœuf ! C\'était le déjeuner d\'un ouvrier.' });
  let trouve = false; L.anim(os, () => { const u = gadgetU(fouille); if (u > 0.95) trouve = true; return M4.T(X(-3.4), Y(2.4), trouve ? 0 : -0.35 + 0.35 * u); }); fxRise(L, fouille, -3.4, 2.4, 0.05, 9, ['#e6d3ad', '#d6bf94'], 0.5, { size: 0.08, spread: 0.5, rate: 0.7 });
  /* la lampe à huile */
  L.cyl(4.6, 1.6, 0.18, 0.42, ROCHE2, { n: 9, top: '#c2a77d' }); P(makeLathePart(X(4.6), Y(1.6), 0.42, [[0.05, 0], [0.12, 0.05], [0.1, 0.08]], 12, '#c2703d'), makeRodPart([X(4.7), Y(1.6), 0.48], [X(4.8), Y(1.6), 0.53], 0.025, '#c2703d'));
  const lampe = L.gadget({ id: 'lampe', x: 3.9, y: 1.6, at: [4.6, 1.6, 0.95], r: 0.5, name: 'La lampe à huile', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.6, text: 'Une lampe à huile. Une mesure d\'huile l\'éclaire pendant 6 heures.', ask: { q: 'Combien de mesures pour éclairer une journée entière, 24 heures ?', answer: 4, hint: 'Combien de fois 6 dans 24 ?' }, again: 'Les ombres dansent sur la roche.' }); fxFlames(L, lampe, 4.8, 1.6, 0.54, 5, 0.035, 0.18); L.glow(4.8, 1.6, 0.65, 2.0, '255,176,72', () => gadgetU(lampe));
  torche(L, -6.0, 0.6); torche(L, 6.0, -2.4); torche(L, -1.2, 4.6);
  L.cast(-1.2, 0.6, 'Un archéologue', 'explorateur', '« Une coudée, c\'est 7 paumes, et une paume, c\'est 4 doigts : une coudée fait donc 28 doigts. »');
  return C;
}

/* ---------- étage 2 : la chambre du Roi, tout en granit ; 1 carreau = 2 coudées ---------- */
function roi() {
  const { C, L } = chambre(2, [ENTREE, [-5, -3, 5, 2]], (r, d) => (d < 1.2 ? (r() < 0.5 ? GRANIT : GRANIT2) : r() < 0.5 ? PIERRE : '#d6b87f'), '#b9928b', { bg: '#2a1d1b', dalles: 8, joint: '#94706b' }), X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts);
  nombres(C, L, 3.5, -1.8);
  /* le sarcophage et son couvercle, qui glisse */
  const [sx, sy] = [-4.1, -0.7]; L.box(sx, sy, 0.95, 2.1, 0.42, '#7f5f5a', { top: '#2b1b18' }); for (const s of [-1, 1]) { L.box(sx + s * 0.44, sy, 0.09, 2.1, 0.03, '#94706b', { z: 0.42, ghost: true }); L.box(sx, sy + s * 1.005, 0.79, 0.09, 0.03, '#94706b', { z: 0.42, ghost: true }); }
  const sarco = L.gadget({ id: 'sarcophage', x: -3.1, y: -0.7, at: [sx, sy, 1.0], r: 0.5, name: 'Le sarcophage', verb: 'Ouvrir', icon: '⚰️', toggle: true, dur: 1.8, text: 'Le sarcophage du pharaon, taillé dans un seul bloc de granit. Il mesure 2,28 m de long : il est plus large que le couloir, on l\'a posé avant de construire le toit.', ask: { q: 'Arrondis sa longueur au mètre : combien de mètres ?', answer: 2, hint: '2,28 est entre 2 et 3. Duquel est-il le plus près ?' }, again: 'Vide ! Les pilleurs sont passés il y a très longtemps.' });
  L.anim([makeBoxPart(-0.49, -1.07, 0, 0.98, 2.14, 0.09, '#a8807a', '#b9928b', { includeBottom: true }), makeBlobPart(0, 0.55, 0.13, 0.2, 0.24, 0.08, 12, 6, OR), makeBoxPart(-0.17, -0.85, 0.09, 0.34, 1.2, 0.05, OR, '#facc15'), ...[-0.6, -0.3, 0].map(b => makeBoxPart(-0.172, b, 0.14, 0.344, 0.08, 0.006, BLEU, BLEU, { includeBottom: true })), ...[-0.06, 0.06].map(a => makeBallPart(a, 0.6, 0.2, 0.025, 6, 4, NOIR))], () => { const u = gadgetU(sarco), e = u * u * (3 - 2 * u); return M4.mul(M4.T(X(sx), Y(sy + 0.75 * e), 0.451 + 0.02 * Math.sin(Math.PI * u)), M4.RZ(0.28 * e)); });
  /* le miroir qui conduit la lumière */
  P(makeCylPart(X(3.9), Y(1.2), 0, 0.17, 0.05, 12, '#7c4a24', '#94622f'), makeCylPart(X(3.9), Y(1.2), 0.05, 0.025, 0.5, 8, OR, OR)); L.solidCirc(3.9, 1.2, 0.18);
  const miroir = L.gadget({ id: 'miroirroi', x: 3.1, y: 1.2, at: [3.9, 1.2, 1.1], r: 0.5, name: 'Le miroir de bronze', verb: 'Tourner', icon: '✨', toggle: true, dur: 1, text: 'Un miroir de bronze. Il renvoie la lumière avec le même angle qu\'elle est arrivée.', ask: { q: 'Le rayon arrive à 35° de la perpendiculaire au miroir. Avec quel angle repart-il, en degrés ?', answer: 35, hint: 'L\'angle de départ est égal à l\'angle d\'arrivée, comme au billard.' }, again: 'La lumière traverse toute la chambre.' });
  L.anim([makeCylPart(0, 0, -0.012, 0.2, 0.024, 20, '#ca8a04', '#fde68a', { closeBottom: true, smooth: true })], () => M4.mul(M4.T(X(3.9), Y(1.2), 0.72), M4.RZ(-0.5 + 0.9 * gadgetU(miroir)), M4.RY(Math.PI / 2 - 0.1))); L.anim([makeBoxPart(-7.6, -0.05, -0.015, 7.6, 0.1, 0.03, '#fef3c7', '#fef3c7', { includeBottom: true, alpha: 0.5 })], () => (gadgetU(miroir) > 0.9 ? M4.mul(M4.T(X(3.85), Y(1.2), 0.72), M4.RZ(0.12), M4.RY(0.0)) : M4.T(0, 0, -9)));
  /* le coffre au trésor, le jeu de senet */
  L.box(0.2, 1.5, 0.7, 0.44, 0.3, '#a16207', { top: '#7c4a24' }); for (const a of [-0.25, 0, 0.25]) L.box(0.2 + a, 1.5, 0.05, 0.46, 0.3, OR, { z: 0.004, ghost: true });
  const coffre = L.gadget({ id: 'coffre', x: 0.2, y: 0.75, at: [0.2, 1.5, 0.85], r: 0.5, name: 'Le coffre du pharaon', verb: 'Ouvrir', icon: '💰', dur: 2.6, text: 'Le coffre du pharaon. Il contient 60 pièces d\'or, à partager entre 4 marins.', ask: { q: 'Combien de pièces pour chacun ?', answer: 15, hint: 'La moitié de 60, puis encore la moitié.' }, again: 'Il brille encore, après 4 600 ans.' });
  L.anim([makeBoxPart(-0.36, -0.45, 0, 0.72, 0.46, 0.09, '#a16207', '#ca8a04', { includeBottom: true })], () => { const u = Math.sin(Math.PI * gadgetU(coffre)); return M4.mul(M4.T(X(0.2), Y(1.725), 0.3), M4.RX(-1.1 * u)); }); fxSpray(L, coffre, 0.2, 1.5, 0.35, 12, ['#fde047', '#facc15', '#ffffff'], 0.5, 0.5, { size: 0.045 });
  L.box(3.9, -0.4, 0.8, 0.44, 0.28, '#7c4a24', { top: '#94622f' }); for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) P(makeBoxPart(X(3.9 - 0.37 + i * 0.074), Y(-0.4 - 0.115 + j * 0.077), 0.28, 0.066, 0.069, 0.008, (i + j) % 2 ? '#f3e2b4' : '#e2c08d', (i + j) % 2 ? '#f3e2b4' : '#e2c08d')); for (const [i, j, c] of [[1, 0, '#f8fafc'], [4, 2, NOIR], [6, 1, '#f8fafc'], [8, 0, NOIR]]) P(makeConePart(X(3.9 - 0.337 + i * 0.074), Y(-0.4 - 0.08 + j * 0.077), 0.288, 0.025, 0.07, 8, c));
  const senet = L.gadget({ id: 'senet', x: 3.2, y: -0.4, at: [3.9, -0.4, 0.8], r: 0.5, name: 'Le jeu de senet', verb: 'Jouer au', icon: '🎲', dur: 2, text: 'Le senet, un jeu de parcours vieux de 5 000 ans : 3 rangées de 10 cases.', ask: { q: 'Ton pion est sur la case 17. Combien de cases lui reste-t-il pour arriver à la dernière ?', answer: 13, hint: '3 × 10 = 30 cases. Puis 30 − 17.' }, again: 'Les règles exactes se sont perdues : personne ne sait plus tricher.' }); fxMove(L, senet, [makeConePart(0, 0, 0, 0.03, 0.09, 8, '#dc2626')], 3.6, -0.32, 0.29, u => M4.T(0.55 * u, 0, 0.09 * Math.abs(Math.sin(u * 5 * Math.PI))));
  torche(L, -4.7, 1.7); torche(L, 4.7, -2.7); torche(L, 4.7, 1.75); torche(L, -4.7, -2.7);
  L.cast(1.9, -0.9, 'Une restauratrice', 'peintre', '« Neuf dalles de granit au plafond : 400 tonnes en tout, soit environ 44 tonnes chacune. »');
  return C;
}

const PLANS = { '-1': souterrain, 0: plateauDeGizeh, 1: reine, 2: roi }, rien = () => [];
export default {
  id: 'kheops',
  label: 'La pyramide de Khéops', icon: '🐪', meta: 'Égypte • origine au milieu • sur le plateau, 1 carreau = 40 m', yaw: 0.7, pitch: 0.86, zoom: 1.75, showGrid: true, showAxes: true,
  floors: { min: -1, max: 2, H, cab: CAB, tries: 19, plein: [0, 1.15, 2.3], names: { 2: 'la chambre du Roi', 1: 'la chambre de la Reine', 0: 'le plateau de Gizeh', '-1': 'la chambre souterraine' }, facade: rien, ground: rien, base: rien },
  build(n = 0) { const C = PLANS[n](); C.npcs.forEach(q => { q.id += `-k${n}`; }); return C; },
  quest: {
    title: 'La malédiction de Chatânkhamon', piece: 'la charnière du Compas',
    intro: 'Un voleur a caché la charnière du Compas d\'Or dans la plus grande pyramide d\'Égypte. Entre si tu l\'oses !',
    steps: [
      { lvl: '5e', title: 'La chef des fouilles', floor: 0, at: [3, -5], who: { id: 'cheffouilles', name: 'La chef des fouilles', look: 'exploratrice', off: [0.4, 0.35] },
        clue: 'La chef des fouilles t\'attend au point (3 ; −5).',
        hint: 'L\'origine est au milieu. Ordonnée négative : c\'est de ton côté, loin de la pyramide.',
        found: '« Quelqu\'un est entré cette nuit. Lis la plaque : les Égyptiens mesuraient en coudées, en paumes et en doigts. »' },
      { lvl: '5e', title: 'Au pied de la pyramide', floor: 0, at: [-5, 4], see: 'plaque',
        clue: 'Abscisse : l\'opposé de 5. Ordonnée : combien de doigts dans une paume ?',
        hint: 'L\'opposé de 5 est aussi loin de 0, mais de l\'autre côté. Les doigts sont sur la plaque.',
        trace: 'patte', found: 'Une empreinte de chat, énorme ! Et un fil de lin, comme sur les momies.',
        proof: [['pt', [-5, 4], '(−5 ; 4)']],
        quiz: { q: 'La base est un carré de 440 coudées de côté. Quel est son périmètre ?', opts: ['880 coudées', '1 320 coudées', '1 760 coudées', '193 600 coudées'], ok: 2, why: 'Quatre côtés égaux : 4 × 440 = 1 760.' } },
      { lvl: '6e', title: 'Les nombres gravés', floor: 1, at: [4, 5], see: 'hiero', who: { id: 'scribek', name: 'Le scribe', look: 'scribe', off: [0.4, -0.3] },
        clue: 'Étage : celui de la Reine. Abscisse et ordonnée : lis-les sur le mur gravé.',
        hint: 'Un bâton vaut 1, une anse vaut 10. En rouge : 10 − 6. En bleu : 20 ÷ 4.',
        found: '« Tu lis comme un vrai scribe ! Le voleur portait des bandelettes. Il est descendu, tout en bas. »',
        proof: [['pt', [4, 5], '(4 ; 5)']] },
      { lvl: '5e', title: 'Sous la terre', floor: -1, at: [-4, 1], see: 'plaque', who: { id: 'porteurk', name: 'Le porteur de torche', look: 'explorateur', off: [-0.4, 0.35] },
        clue: 'Étage : celui qui est sous la terre. Abscisse : 3 − 7. Ordonnée : 28 doigts, combien de coudées ?',
        hint: 'De 3, descends de 7 : tu passes sous zéro. Une coudée, c\'est 7 paumes de 4 doigts.',
        found: '« Il a eu peur du noir, il est vite remonté ! Et son chat s\'est sauvé dehors, au soleil. »',
        quiz: { q: 'Tu es à l\'étage −1. La chambre du Roi est à l\'étage 2. De combien d\'étages faut-il monter ?', opts: ['1', '2', '3', '4'], ok: 2, why: 'De −1 à 0, un étage ; de 0 à 2, deux étages. 2 − (−1) = 3.' },
        proof: [['pt', [-4, 1], '(−4 ; 1)']] },
      { lvl: '5e', title: 'Le chat sacré', floor: 1, at: [-1, -1], who: { id: 'livr', name: 'La gardienne des chats', look: 'pretresse', off: [0.4, 0.4] },
        deliver: { floor: 0, item: { name: 'le chat sacré', kind: 'cat', col: '#1f2937', col2: '#eab308' }, spots: [[4, -2], [-4, 2], [-4, -2]],
          wrong: p => `« Ce n'est pas mon chat sacré ! Celui-là était en (${String(p[0]).replace('-', '−')} ; ${String(p[1]).replace('-', '−')}). Regarde bien les signes. »` },
        clue: 'Le chat. Étage : 0. Abscisse : −3 + 7. Ordonnée : 3 − 5. Ramène-le en (−1 ; −1), étage 1.',
        hint: 'De −3, monte de 7. De 3, descends de 5. Le premier nombre est positif, le deuxième est négatif.',
        found: '« Mon beau Râ ! Merci. Ton voleur se prend pour un pharaon : il s\'est installé dans la chambre du Roi. »',
        proof: [['pt', [-1, -1], '']] },
      { lvl: '5e', title: 'La chambre du Roi', floor: 2, at: [-4, 1], who: { id: 'chatankhamon', ...THIEF('Chatânkhamon', '#eab308', '#1d4ed8', false), off: [-0.3, 0.35] },
        clue: 'Étage : celui du Roi. 1 carreau = 2 coudées. Abscisse : 8 coudées à gauche de zéro. Ordonnée : 2 coudées au-dessus de zéro.',
        hint: '8 coudées, c\'est 4 carreaux. À gauche de zéro, l\'abscisse est négative.',
        found: 'Chatânkhamon ! « Je voulais juste un sarcophage à ma taille… Tiens, ta charnière. Miaou. »',
        proof: [['vec', [0, 0], [-4, 0]], ['vec', [-4, 0], [-4, 1]], ['pt', [-4, 1], '(−4 ; 1)']] }
    ]
  }
};
