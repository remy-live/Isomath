/* Le Manoir — on se repère dans une maison : un jardin, puis six pièces vues sans toit (murs coupés à mi-hauteur).
   Jardin : ordonnées de 0 à 3. Maison : abscisses de 0 à 12, ordonnées de 3 à 12. 1 carreau = 2 m.
   Rangée du bas (ordonnées 3 à 7,5) : Entrée, Salon, Cuisine. Rangée du haut (7,5 à 12) : Chambre, Bureau, Salle de bain.
   Les cloisons sont entre deux graduations (abscisses 4,5 et 8,5 ; ordonnée 7,5) : aucun point entier n'est dans un mur.
   Les meubles sont de vrais obstacles ; ceux qu'on regarde disent ce qu'ils montrent et posent parfois une question.
   Thèmes (6e-5e) : repérage, déplacement, symétrie axiale, milieu, aire d'un rectangle, écart de nombres relatifs. */
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { W } from '../game/world.js';
import { makeBoxPart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { pushPane } from '../render/actors.js';
import { addLook, colCirc, colRect, G, newCity, PROP } from '../world/kit.js';

const W0 = 12, Y0 = 3, WALL_H = 0.4, WALL_T = 0.14;

/* les six pièces : nom, rectangle (x0, y0, x1, y1), couleur du sol, point entier qui sert de repère à la pièce */
const ROOMS = [
  ['Entrée', 0, 3, 4.5, 7.5, '#ead9b8', [3, 6]], ['Salon', 4.5, 3, 8.5, 7.5, '#dcc09a', [6, 6]], ['Cuisine', 8.5, 3, 12, 7.5, '#f1f5f9', [10, 4]],
  ['Chambre', 0, 7.5, 4.5, 12, '#d5dcf7', [3, 9]], ['Bureau', 4.5, 7.5, 8.5, 12, '#c9a57e', [7, 8]], ['Salle de bain', 8.5, 7.5, 12, 12, '#dff1f7', [10, 10]]
];
/* murs : [x0, y0, x1, y1], horizontaux ou verticaux ; les trous entre deux morceaux sont les portes (un carreau de large) */
const WALLS = [
  [0, 3, 1.5, 3], [2.5, 3, 12, 3], [0, 12, 12, 12], [0, 3, 0, 12], [12, 3, 12, 12],
  [4.5, 3, 4.5, 4.5], [4.5, 5.5, 4.5, 9.5], [4.5, 10.5, 4.5, 12], [8.5, 3, 8.5, 4.5], [8.5, 5.5, 8.5, 9.5], [8.5, 10.5, 8.5, 12],
  [0, 7.5, 1.5, 7.5], [2.5, 7.5, 6.5, 7.5], [7.5, 7.5, 12, 7.5]
];

export default {
  id: 'manoir',
  label: 'Le Manoir', icon: '🏠', meta: '1 carreau = 2 m • 6 pièces', yaw: 0.7, pitch: 0.9, showGrid: true, showAxes: true,
  build() {
    const C = newCity('manoir');
    C.indoor = true; C.noDecor = true;           /* pas de neige ni de mobilier de rue dans une maison */
    C.land = [0, W0]; C.view = [-0.5, -0.5, W0 + 1]; C.clip = [-0.6, -0.6, W0 + 0.6, W0 + 0.6];
    C.inside = (x, y) => x >= 0 && x <= W0 && y >= 0 && y <= W0;
    C.zAt = () => 0; C.roadAt = () => 0;
    C.blocked = (x, y) => x < 0.06 || y < 0.06 || x > W0 - 0.06 || y > W0 - 0.06;
    /* un meuble : boîte centrée en (x ; y) ; solid = true : on ne passe pas à travers */
    const box = (x, y, w, d, h, col, top = col, z = 0) => C.parts.push(makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, col, top));
    const solid = (x, y, w, d) => colRect(C, x, y, w, d);
    /* --- socle, jardin, sols des pièces --- */
    const side = (ax, ay, bx, by, col) => G.quad(C, [ax, ay, 0], [bx, by, 0], [bx, by, -0.88], [ax, ay, -0.88], col);
    side(0, 0, W0, 0, '#7c8b9c'); side(W0, W0, 0, W0, '#7c8b9c'); side(0, W0, 0, 0, '#64748b'); side(W0, 0, W0, W0, '#64748b');
    G.rect(C, 0, 0, W0, Y0, 0, '#cfe8c0'); G.rect(C, 1.5, 0, 2.5, Y0, 0.002, '#e7e2d6');
    for (const [, x0, y0, x1, y1, col] of ROOMS) G.rect(C, x0, y0, x1, y1, 0, col);
    /* carrelage en damier dans la cuisine et la salle de bain */
    for (const [x0, y0, x1, y1, col] of [[8.5, 3, 12, 7.5, '#cbd5e1'], [8.5, 7.5, 12, 12, '#b9dfea']])
      for (let x = x0; x < x1; x += 0.5) for (let y = y0; y < y1; y += 0.5) if ((Math.round(x * 2) + Math.round(y * 2)) % 2) G.rect(C, x, y, x + 0.5, y + 0.5, 0.002, col);
    /* tapis (à plat : on marche dessus) */
    for (const [x, y, w, d, col, edge] of [[2, 5, 1.4, 2.4, '#b91c1c', '#fecaca'], [6.5, 5.4, 2.2, 1.6, '#1d4ed8', '#bfdbfe'], [2.5, 9.3, 1.8, 1.3, '#7c3aed', '#ddd6fe'], [10.5, 10.4, 1.2, 0.7, '#0e7490', '#cffafe']]) {
      G.rect(C, x - w / 2, y - d / 2, x + w / 2, y + d / 2, 0.004, edge); G.rect(C, x - w / 2 + 0.1, y - d / 2 + 0.1, x + w / 2 - 0.1, y + d / 2 - 0.1, 0.005, col);
    }
    /* --- murs et cloisons --- */
    for (const [x0, y0, x1, y1] of WALLS) {
      const horiz = y0 === y1, w = horiz ? x1 - x0 + WALL_T : WALL_T, d = horiz ? WALL_T : y1 - y0 + WALL_T, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      box(cx, cy, w, d, WALL_H, '#f5efe2', '#b9ad98'); solid(cx, cy, w, d); C.col[C.col.length - 1].wall = true;   /* dessiné sur le plan (ui/draft.js) */
    }
    /* seuils des portes, et la porte d'entrée ouverte */
    for (const [x, y, horiz] of [[2, 3, 1], [2, 7.5, 1], [7, 7.5, 1], [4.5, 5, 0], [8.5, 5, 0], [4.5, 10, 0], [8.5, 10, 0]]) G.rect(C, x - (horiz ? 0.5 : 0.07), y - (horiz ? 0.07 : 0.5), x + (horiz ? 0.5 : 0.07), y + (horiz ? 0.07 : 0.5), 0.003, '#a8a29e');
    box(1.46, 3.42, 0.06, 0.84, 0.38, '#7c2d12', '#9a3412'); solid(1.46, 3.42, 0.06, 0.84);
    /* --- jardin --- */
    for (let x = 3.4; x < 11.8; x += 0.8) box(x, 0.3, 0.7, 0.3, 0.22, '#3f7d4a', '#56a05f');
    solid(7.4, 0.3, 8.7, 0.3); addLook(C, 'hedge', 7.4, 0.3, 0.6);
    PROP.tree(C, 5.4, 1.6, 'round'); PROP.tree(C, 10.2, 1.5, 'pine'); PROP.bench(C, 7.6, 2.4, 0); PROP.lamp(C, 3.1, 2.5); PROP.lamp(C, 0.9, 2.5);
    /* --- Entrée : portemanteau, console et miroir, horloge comtoise, plante --- */
    C.parts.push(makeCylPart(0.5, 3.6, 0, 0.12, 0.03, 10, '#44403c', '#57534e'), makeCylPart(0.5, 3.6, 0.03, 0.025, 0.5, 6, '#78350f', '#78350f'));
    box(0.5, 3.6, 0.3, 0.04, 0.03, '#78350f', '#92400e', 0.46); box(0.5, 3.6, 0.04, 0.3, 0.03, '#78350f', '#92400e', 0.46); box(0.62, 3.6, 0.1, 0.12, 0.2, '#1d4ed8', '#2563eb', 0.26); colCirc(C, 0.5, 3.6, 0.14);
    addLook(C, 'coatrack', 0.5, 3.6, 0.45, { name: 'Portemanteau', text: "Un portemanteau à 4 crochets. Un seul manteau y est accroché : il reste 3 crochets libres." });
    box(0.42, 6.2, 0.5, 1.2, 0.2, '#92400e', '#b45309'); box(0.2, 6.2, 0.05, 0.8, 0.26, '#d4af37', '#bae6fd', 0.24); box(0.45, 5.9, 0.16, 0.16, 0.1, '#f8fafc', '#fda4af', 0.2); solid(0.42, 6.2, 0.5, 1.2);
    box(3.5, 7.2, 0.4, 0.26, 0.62, '#78350f', '#92400e'); box(3.5, 7.06, 0.26, 0.03, 0.2, '#fef3c7', '#fef3c7', 0.38); box(3.5, 7.06, 0.05, 0.035, 0.22, '#d4af37', '#d4af37', 0.1); solid(3.5, 7.2, 0.4, 0.26);
    addLook(C, 'comtoise', 3.5, 7.2, 0.5, { name: 'Horloge comtoise', text: 'Une horloge comtoise. Elle sonne une fois à 1 h, deux fois à 2 h, trois fois à 3 h, et ainsi de suite.',
      ask: { q: 'Combien de coups sonne-t-elle en tout, de 1 h à 4 h ?', answer: 10, hint: 'Ajoute les coups de chaque heure : 1 + 2 + 3 + 4.' } });
    C.parts.push(makeCylPart(4.02, 3.5, 0, 0.13, 0.16, 10, '#b45309', '#78350f'), makeDomePart(4.02, 3.5, 0.16, 0.2, 0.2, 0.3, 8, 4, '#3f9b57', { closeBottom: true })); colCirc(C, 4.02, 3.5, 0.15);
    /* --- Salon : canapé 3 places, table basse, télévision, cheminée, fauteuil, petite bibliothèque --- */
    box(6.5, 3.55, 1.8, 0.56, 0.13, '#0f766e', '#14b8a6'); box(6.5, 3.3, 1.8, 0.14, 0.3, '#0f766e', '#0d9488');
    for (const s of [-1, 1]) box(6.5 + s * 0.83, 3.55, 0.14, 0.56, 0.22, '#0f766e', '#0d9488');
    for (const k of [-1, 0, 1]) box(6.5 + k * 0.5, 3.6, 0.46, 0.4, 0.05, '#14b8a6', '#2dd4bf', 0.13);
    for (const s of [-1, 1]) box(6.5 + s * 0.6, 3.45, 0.2, 0.08, 0.16, '#f59e0b', '#fbbf24', 0.18);
    solid(6.5, 3.5, 1.8, 0.66);
    addLook(C, 'sofa', 6.5, 3.5, 0.75, { name: 'Canapé', text: 'Un canapé à 3 places, avec 2 coussins jaunes.' });
    box(6.5, 4.5, 0.8, 0.44, 0.04, '#78350f', '#92400e', 0.12); for (const [dx, dy] of [[-0.34, -0.17], [0.34, -0.17], [-0.34, 0.17], [0.34, 0.17]]) box(6.5 + dx, 4.5 + dy, 0.05, 0.05, 0.12, '#44403c'); box(6.62, 4.5, 0.2, 0.14, 0.02, '#dc2626', '#ef4444', 0.16); solid(6.5, 4.5, 0.8, 0.44);
    box(5.4, 7.22, 1.0, 0.26, 0.16, '#44403c', '#57534e'); box(5.4, 7.24, 0.8, 0.05, 0.34, '#0f172a', '#1e293b', 0.16); solid(5.4, 7.22, 1.0, 0.26);
    addLook(C, 'tv', 5.4, 7.22, 0.55, { name: 'Télévision', text: "Une télévision éteinte, posée sur un meuble bas. L'écran est un rectangle : 4 angles droits." });
    box(8.26, 6.5, 0.3, 0.9, 0.36, '#9a3412', '#7c2d12'); box(8.14, 6.5, 0.08, 0.5, 0.2, '#1c1917', '#1c1917'); box(8.12, 6.5, 0.06, 0.3, 0.1, '#f97316', '#fbbf24', 0.02); box(8.26, 6.5, 0.14, 0.4, 0.3, '#9a3412', '#7c2d12', 0.36); solid(8.26, 6.5, 0.3, 0.9);
    addLook(C, 'fireplace', 8.26, 6.5, 0.6, { name: 'Cheminée', text: 'Une cheminée en briques. Un petit feu y brûle : il fait 20 °C dans le salon.' });
    box(5.4, 5.5, 0.56, 0.56, 0.12, '#be123c', '#e11d48'); box(5.16, 5.5, 0.1, 0.56, 0.28, '#be123c', '#9f1239'); for (const s of [-1, 1]) box(5.4, 5.5 + s * 0.25, 0.56, 0.08, 0.2, '#be123c', '#9f1239'); solid(5.4, 5.5, 0.56, 0.56);
    box(4.74, 6.55, 0.24, 0.8, 0.4, '#78350f', '#92400e'); for (let k = 0; k < 5; k++) box(4.88, 6.25 + k * 0.15, 0.06, 0.1, 0.12, ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed'][k], undefined, 0.2); solid(4.74, 6.55, 0.3, 0.8);
    /* --- Cuisine : plan de travail avec cuisinière et évier, réfrigérateur, table et 2 chaises --- */
    box(10.2, 3.4, 2.2, 0.56, 0.22, '#e2e8f0', '#94a3b8'); box(9.6, 3.4, 0.6, 0.5, 0.012, '#1f2937', '#111827', 0.22);
    for (const [dx, dy] of [[-0.14, -0.12], [0.14, -0.12], [-0.14, 0.12], [0.14, 0.12]]) C.parts.push(makeCylPart(9.6 + dx, 3.4 + dy, 0.232, 0.07, 0.01, 10, '#475569', '#64748b'));
    box(10.8, 3.4, 0.5, 0.36, 0.012, '#64748b', '#cbd5e1', 0.22); box(10.8, 3.2, 0.04, 0.04, 0.1, '#94a3b8', '#e2e8f0', 0.22); solid(10.2, 3.4, 2.2, 0.56);
    addLook(C, 'stove', 9.6, 3.4, 0.6, { name: 'Cuisinière', text: 'Une cuisinière à 4 feux, à côté de l\'évier.' });
    box(11.68, 5.6, 0.5, 2.6, 0.22, '#e2e8f0', '#94a3b8'); for (const y of [4.8, 5.4, 6.0]) C.parts.push(makeCylPart(11.68, y, 0.22, 0.09, 0.08, 10, ['#dc2626', '#f59e0b', '#16a34a'][Math.round((y - 4.8) / 0.6)], '#f8fafc')); solid(11.68, 5.6, 0.5, 2.6);
    box(9.3, 7.14, 0.6, 0.46, 0.52, '#f8fafc', '#e2e8f0'); box(9.5, 6.89, 0.03, 0.03, 0.3, '#94a3b8', '#94a3b8', 0.14); box(9.3, 6.905, 0.6, 0.012, 0.012, '#94a3b8', '#94a3b8', 0.34); solid(9.3, 7.14, 0.6, 0.46);
    addLook(C, 'fridge', 9.3, 7.14, 0.6, { name: 'Réfrigérateur', text: 'Un réfrigérateur : il fait 4 °C dedans, et −18 °C dans le congélateur du haut.',
      ask: { q: "Quel est l'écart de température entre les deux, en degrés ?", answer: 22, hint: 'De −18 à 0, puis de 0 à 4 : ajoute les deux écarts.' } });
    box(10, 6.1, 1.0, 0.8, 0.03, '#b45309', '#d97706', 0.17); for (const [dx, dy] of [[-0.43, -0.33], [0.43, -0.33], [-0.43, 0.33], [0.43, 0.33]]) box(10 + dx, 6.1 + dy, 0.06, 0.06, 0.17, '#78350f'); solid(10, 6.1, 1.0, 0.8);
    C.parts.push(makeCylPart(10, 6.1, 0.2, 0.14, 0.02, 12, '#f8fafc', '#fde68a'));
    for (const s of [-1, 1]) { box(10 + s * 0.72, 6.1, 0.26, 0.28, 0.12, '#92400e', '#b45309'); box(10 + s * 0.83, 6.1, 0.04, 0.28, 0.3, '#92400e', '#78350f'); solid(10 + s * 0.72, 6.1, 0.26, 0.28); }
    addLook(C, 'ktable', 10, 6.1, 0.75, { name: 'Table de la cuisine', text: 'Une table rectangulaire, 2 chaises, et une tarte au citron coupée en 8 parts égales.',
      ask: { q: 'On mange 3 parts de la tarte. Combien de parts reste-t-il ?', answer: 5, hint: 'La tarte a 8 parts : enlève celles qui sont mangées.' } });
    /* --- Chambre : lit, 2 tables de nuit, armoire, commode --- */
    box(2.5, 11.12, 1.0, 1.5, 0.12, '#92400e', '#b45309'); box(2.5, 11.1, 0.92, 1.42, 0.07, '#f8fafc', '#ffffff', 0.12); box(2.5, 10.85, 0.94, 0.9, 0.03, '#2563eb', '#3b82f6', 0.19);
    for (const s of [-1, 1]) box(2.5 + s * 0.22, 11.6, 0.36, 0.26, 0.05, '#fef3c7', '#fffbeb', 0.19);
    box(2.5, 11.88, 1.0, 0.08, 0.36, '#78350f', '#92400e'); solid(2.5, 11.14, 1.0, 1.52);
    addLook(C, 'bed', 2.5, 11.1, 0.95, { name: 'Lit', text: 'Un grand lit, 2 oreillers et une couverture bleue. Il mesure 2 m de large et 3 m de long.',
      ask: { q: "Quelle est l'aire du lit, en mètres carrés ?", answer: 6, hint: "Aire d'un rectangle : longueur × largeur." } });
    for (const s of [-1, 1]) { box(2.5 + s * 0.8, 11.68, 0.36, 0.36, 0.18, '#92400e', '#b45309'); box(2.5 + s * 0.8, 11.68, 0.12, 0.12, 0.12, '#fde68a', '#fef9c3', 0.18); solid(2.5 + s * 0.8, 11.68, 0.36, 0.36); }
    box(0.42, 9.5, 0.56, 1.6, 0.56, '#78350f', '#92400e'); box(0.71, 9.5, 0.02, 0.03, 0.4, '#1c1917', '#1c1917', 0.08); for (const s of [-1, 1]) box(0.72, 9.5 + s * 0.1, 0.03, 0.03, 0.08, '#d4af37', '#d4af37', 0.26); solid(0.42, 9.5, 0.56, 1.6);
    addLook(C, 'wardrobe', 0.42, 9.5, 0.75, { name: 'Armoire', text: 'Une armoire à 2 portes, plus haute que les murs coupés de la maquette.' });
    box(3.5, 7.84, 0.9, 0.3, 0.24, '#92400e', '#b45309'); for (const z of [0.05, 0.14]) box(3.5, 8.0, 0.7, 0.012, 0.012, '#d4af37', '#d4af37', z); solid(3.5, 7.84, 0.9, 0.3);
    /* --- Bureau : bibliothèque (3 étagères de 10 livres), bureau avec lampe et tiroir ouvert, chaise, globe --- */
    box(6.5, 11.76, 3.3, 0.24, 0.46, '#78350f', '#92400e'); solid(6.5, 11.72, 3.3, 0.34);
    for (let l = 0; l < 3; l++) { box(6.5, 11.59, 3.3, 0.12, 0.02, '#92400e', '#b45309', 0.02 + l * 0.14); for (let b = 0; b < 10; b++) box(5.06 + b * 0.32, 11.59, 0.2, 0.1, 0.1, ['#dc2626', '#2563eb', '#16a34a', '#f59e0b', '#7c3aed', '#0891b2'][(b + l * 2) % 6], undefined, 0.04 + l * 0.14); }
    addLook(C, 'shelves', 6.5, 11.7, 0.95, { name: 'Bibliothèque', text: 'Une bibliothèque : 3 étagères, et 10 livres sur chaque étagère.',
      ask: { q: 'Combien de livres y a-t-il en tout ?', answer: 30, hint: '3 étagères de 10 livres : une multiplication.' } });
    box(6.5, 9.5, 1.2, 0.56, 0.03, '#78350f', '#92400e', 0.18); for (const s of [-1, 1]) box(6.5 + s * 0.54, 9.5, 0.06, 0.5, 0.18, '#78350f'); box(6.9, 9.18, 0.3, 0.14, 0.06, '#92400e', '#fef3c7', 0.1);
    box(6.1, 9.6, 0.08, 0.08, 0.02, '#1f2937', '#1f2937', 0.21); box(6.1, 9.6, 0.02, 0.02, 0.12, '#1f2937', '#1f2937', 0.23); box(6.1, 9.56, 0.12, 0.14, 0.05, '#16a34a', '#22c55e', 0.35); box(6.6, 9.5, 0.26, 0.2, 0.012, '#f8fafc', '#ffffff', 0.21); solid(6.5, 9.5, 1.2, 0.56);
    addLook(C, 'desk', 6.5, 9.5, 0.8, { name: 'Bureau', text: 'Un bureau avec une lampe verte, une feuille blanche et un tiroir resté ouvert.' });
    box(6.5, 10.16, 0.26, 0.26, 0.12, '#44403c', '#57534e'); box(6.5, 10.27, 0.26, 0.04, 0.3, '#44403c', '#292524'); solid(6.5, 10.16, 0.26, 0.26);
    C.parts.push(makeCylPart(5.3, 8.3, 0, 0.1, 0.16, 10, '#78350f', '#92400e'), makeDomePart(5.3, 8.3, 0.2, 0.15, 0.15, 0.15, 10, 5, '#2563eb', { closeBottom: true }), makeDomePart(5.3, 8.3, 0.2, 0.152, 0.152, 0.07, 10, 3, '#22c55e')); colCirc(C, 5.3, 8.3, 0.16);
    addLook(C, 'globe', 5.3, 8.3, 0.5, { name: 'Globe', text: "Un globe terrestre. On y repère une ville avec deux nombres, comme sur le quadrillage : sa longitude et sa latitude." });
    /* --- Salle de bain : baignoire, lavabo et miroir, toilettes, panier à linge --- */
    box(10.5, 11.5, 1.8, 0.7, 0.2, '#f8fafc', '#e2e8f0'); box(10.5, 11.5, 1.6, 0.52, 0.012, '#7dd3fc', '#bae6fd', 0.2); box(11.3, 11.5, 0.06, 0.06, 0.12, '#94a3b8', '#cbd5e1', 0.2); solid(10.5, 11.5, 1.8, 0.7);
    addLook(C, 'bath', 10.5, 11.5, 0.95, { name: 'Baignoire', text: 'Une baignoire pleine : elle contient 150 litres d\'eau.',
      ask: { q: 'Le robinet verse 10 litres par minute. Combien de minutes a-t-il fallu pour la remplir ?', answer: 15, hint: 'Combien de fois 10 litres dans 150 litres ?' } });
    box(11.7, 9.5, 0.46, 0.7, 0.22, '#f8fafc', '#e2e8f0'); box(11.7, 9.5, 0.3, 0.4, 0.012, '#bae6fd', '#bae6fd', 0.22); box(11.9, 9.5, 0.04, 0.6, 0.22, '#d4af37', '#bae6fd', 0.26); solid(11.7, 9.5, 0.46, 0.7);
    box(11.62, 8.3, 0.36, 0.36, 0.14, '#f8fafc', '#e2e8f0'); box(11.84, 8.3, 0.14, 0.4, 0.28, '#f8fafc', '#e2e8f0'); solid(11.68, 8.3, 0.5, 0.4);
    C.parts.push(makeCylPart(9, 11.6, 0, 0.17, 0.26, 10, '#d6b88a', '#f8fafc')); colCirc(C, 9, 11.6, 0.18);
    /* --- repères des pièces, promeneurs, curiosités --- */
    for (const [name, x0, y0, x1, y1, , at] of ROOMS) C.pois.push({ name, x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: 0.75, ax: at[0], ay: at[1] });
    C.wander = [[2, 1.2], [6, 1.9], [3, 4], [3, 6.6], [6, 6.4], [7.6, 4.4], [9.4, 4.6], [10.8, 5], [1.6, 8.6], [3.6, 10], [5.4, 9], [7.8, 8.6], [9.4, 8.6], [10.4, 9.4]].map(([x, y]) => ({ x, y }));
    C.nWalkers = 3; C.pigeonGroups = 1;
    C.spots = [
      { x: 2, y: 3, z: 0.6, icon: '🚪', title: "La porte d'entrée", desc: 'Les portes font 1 carreau de large : 2 m. Les murs sont coupés à mi-hauteur pour voir les pièces.' },
      { x: 6.5, y: 5.4, z: 0.3, icon: '📐', title: 'Le salon', desc: 'Le salon est un rectangle de 4 carreaux sur 4,5 carreaux : 8 m sur 9 m.' }
    ];
    /* le toit : visible depuis le jardin, il s'efface en fondu dès que le détective entre */
    let roof = 1;
    C.draw = I => {
      const P = W.player, inside = P.y > Y0 + 0.05;
      roof += ((inside ? 0 : 1) - roof) * 0.09; if (roof < 0.02) return;
      pushPane(I, W0 / 2, (Y0 + W0) / 2, WALL_H + 0.08, W0 + 0.5, W0 - Y0 + 0.5, 0.12, [0.62, 0.22, 0.18, roof]);
      pushPane(I, W0 / 2, (Y0 + W0) / 2, WALL_H + 0.24, W0 + 0.5, (W0 - Y0) * 0.62, 0.2, [0.7, 0.27, 0.21, roof]);
      pushPane(I, W0 / 2, (Y0 + W0) / 2, WALL_H + 0.42, W0 + 0.5, (W0 - Y0) * 0.26, 0.16, [0.76, 0.32, 0.25, roof]);
      pushPane(I, 9.6, 9, WALL_H + 0.62, 0.5, 0.5, 0.5, [0.55, 0.2, 0.16, roof]);
    };
    C.spawn = { x: 2, y: 0.9, yaw: 1.57 };
    return C;
  },
  quest: {
    title: 'Le Collier du Manoir', piece: "l'anneau",
    intro: "Te voilà devant le Manoir. Ici, 1 carreau = 2 m, et le quadrillage continue à l'intérieur : chaque pièce a ses points. Le collier de Madame a disparu… Entre par la porte et mène l'enquête de pièce en pièce !",
    steps: [
      { lvl: '6e', title: 'Le majordome', at: [2, 5], who: { id: 'majordome', name: 'Le majordome', look: 'serveur', off: [0.6, 0.5] },
        clue: "Entre dans le manoir par la porte, puis rejoins le majordome dans l'entrée, au point (2 ; 5).",
        hint: "La porte est sur le chemin d'abscisse 2. Avance tout droit jusqu'à l'ordonnée 5.",
        found: "« Détective, enfin ! Le collier de Madame a disparu. La cuisinière a vu quelque chose : elle est dans la cuisine, à la même ordonnée que moi, mais à l'abscisse 10. »" },
      { lvl: '6e', title: 'La cuisinière', at: [10, 5], who: { id: 'cuisiniere', name: 'La cuisinière', look: 'boulangere', off: [0.5, -0.55] },
        clue: "La cuisinière est dans la cuisine : même ordonnée que le majordome (2 ; 5), mais son abscisse vaut 10.",
        hint: "Garde l'ordonnée 5 : traverse le salon tout droit, les deux portes sont sur ton chemin.",
        found: "« J'ai entendu un tiroir grincer dans le bureau ! » Tu es au point (10 ; 5).",
        quiz: { q: "De (2 ; 5) à (10 ; 5), tu as parcouru 8 carreaux. Rappel : 1 carreau = 2 m. Quelle distance, en mètres ?", opts: ['16 m', '8 m', '10 m', '4 m'], ok: 0, why: '8 × 2 m = 16 m.' },
        proof: [['vec', [2, 5], [10, 5]], ['pt', [2, 5], ''], ['pt', [10, 5], '(10 ; 5)']] },
      { lvl: '5e', title: 'Le tiroir du bureau', at: [6, 8],
        clue: "Le bruit venait du bureau. Depuis la cuisinière (10 ; 5), fais ce déplacement : abscisse −4, ordonnée +3.",
        hint: "Abscisse : 10 − 4. Ordonnée : 5 + 3. Pour entrer dans le bureau, passe par le salon.",
        trace: 'pattes', found: "Te voilà dans le bureau : 10 − 4 = 6 et 5 + 3 = 8, le point (6 ; 8). Un tiroir est ouvert… et il y a des traces de pattes !",
        proof: [['vec', [10, 5], [6, 5]], ['vec', [6, 5], [6, 8]], ['pt', [10, 5], 'départ'], ['pt', [6, 8], 'arrivée']] },
      { lvl: '5e', title: 'Le chat de Madame', at: [2, 9], who: { id: 'livr', name: 'Madame de Géomé', look: 'biblio', off: [0.55, 0] },
        deliver: { item: { name: 'le chat de Madame', kind: 'cat', col: '#f5f5f4', col2: '#d6d3d1' }, spots: [[10, 9], [8, 9], [11, 9]],
          wrong: p => `« Ce n'est pas Minette ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). La mienne est au symétrique de ma place, (2 ; 9), par rapport à la droite d'abscisse 6. »` },
        clue: "Madame est dans la chambre, au point (2 ; 9). Sa chatte Minette a tout vu, mais elle s'est cachée : elle est au symétrique du point (2 ; 9) par rapport à la droite d'abscisse 6. Trois chats blancs se promènent : prends le bon (Espace) et ramène-le à Madame.",
        hint: "(2 ; 9) est à 4 carreaux de la droite d'abscisse 6. Son symétrique est à 4 carreaux de l'autre côté, avec la même ordonnée.",
        found: "« Minette ! » Elle était bien dans la salle de bain, en (10 ; 9) : 6 + 4 = 10. « Regardez, elle fixe le salon… »",
        proof: [['axis', [6, 3], [6, 12]], ['seg', [2, 9], [10, 9], 1], ['pt', [2, 9], ''], ['pt', [10, 9], 'le bon']] },
      { lvl: '5e', title: 'Sous le tapis', at: [7, 6],
        clue: "Minette regarde un point du salon : le milieu du segment qui relie le tiroir du bureau (6 ; 8) et le point (8 ; 4).",
        hint: "Milieu : (6 + 8) ÷ 2 pour l'abscisse, (8 + 4) ÷ 2 pour l'ordonnée.",
        trace: 'mot', found: "Un mot est caché sous le tapis ! ((6 + 8) ÷ 2 ; (8 + 4) ÷ 2) = (7 ; 6).",
        quiz: { q: "Le salon est un rectangle de 8 m sur 9 m. Quelle est son aire ?", opts: ['72 m²', '34 m²', '17 m²', '98 m²'], ok: 0, why: "Aire d'un rectangle : 8 × 9 = 72 m². (34 m, c'est son périmètre.)" },
        proof: [['seg', [6, 8], [8, 4]], ['pt', [6, 8], ''], ['pt', [8, 4], ''], ['pt', [7, 6], 'milieu']] },
      { lvl: '5e', title: 'La cachette', at: [9, 11], who: { id: 'chatmanoir', ...THIEF('Le Chat Baignoire', '#334155', '#0f172a'), off: [0.3, -0.6] },
        clue: "Le mot dit : « Mon abscisse est le triple de 3. Mon ordonnée dépasse mon abscisse de 2. » Trouve la cachette.",
        hint: "Abscisse : 3 × 3. Ordonnée : cette abscisse + 2. Dans quelle pièce est ce point ?",
        found: "Le Chat Baignoire, caché derrière le panier à linge ! « Miaou… 3 × 3 = 9 et 9 + 2 = 11. Bien joué. Voilà le collier, et l'anneau du Compas d'Or. »",
        proof: [['pt', [9, 11], '(9 ; 11)']] }
    ]
  }
};
