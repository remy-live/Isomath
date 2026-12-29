/* Boîte à outils pour construire une ville : sols, obstacles, mobilier, objets à regarder. */
import { adjustHex, clamp, GRID, TAU, WATER_Z } from '../core/util.js';
import { currentFete } from '../game/fetes.js';
import { addGift } from '../game/fouille.js';
import { makeClassicHouse, makeShopBuilding } from '../geom/buildings.js';
import { makeEgg, makeFacadeDecor, makePumpkin, makeSnowman, makeXmasTree } from '../geom/fetes.js';
import { makeBoxPart, makeConePart, makeCylPart, makeDomePart, makeGroupPart } from '../geom/primitives.js';
import { makeBareTree, makeBarrels, makeBeachSetup, makeBenchProp, makeBikeRack, makeBillboard, makeBusStopProp, makeCafeTerrace, makeFountainProp, makeLamp, makeMailbox, makeMarketStall, makeMorrisColumn, makeNewsstandProp, makePalmTree, makeParkedCar, makePhoneBoothProp, makePlanter, makeSignpost, makeSlide, makeStreetClock, makeSwing, makeTrashTrioProp, makeTreeStd, makeWallPoster, makeWell } from '../geom/props.js';

export const PAL = {
  base: '#e4ece0', road: '#d5dce3', pave: '#efeadf', lot: '#e6e1d4', grass: '#d3e6c6', water: '#60a5fa', bed: '#475569',
  skirtA: '#7c8b9c', skirtB: '#64748b', mark: '#ffffff', sand: '#fde68a', prom: '#eadfc8', cobble: '#dfd6c5', quay: '#d6cfc2'
};

/* size : le côté du monde, en carreaux. 18 pour presque tous ; un très grand monde en demande plus (cities/neopolis.js) */
export function newCity(id, size = GRID) {
  return { id, size, ground: [], parts: [], col: [], looks: [], lamps: [], pois: [], npcs: [], spots: [], anim: [], traffic: [], boats: [], crosswalks: [], chimneys: [],
    wander: [], shops: [], labels: [], gadgets: [], passages: [], gates: [], hazards: [], checkpoints: [], glows: [], fords: [], dust: null, leaves: 0, math: { ox: 0, oy: 0 }, clip: [-0.02, -0.02, size + 0.02, size + 0.02], lane: 1, inside: () => true,
    /* land : les axes et leurs graduations vont de land[0] à land[1] ; landY : ceux des ordonnées, quand ils sont plus courts (un lieu tout en longueur, cities/traindenuit.js) ; view : [x0, y0, côté] du carré montré par la mini-carte (mini-villes, maison) */
    land: [0, size], landY: null, view: [0, 0, size] };
}

export const axeY = C => C.landY || C.land;
/* la hauteur du repère en (x ; y) : dans un lieu en terrasses, les axes et leurs nombres montent avec le sol ; au bout des axes, hors du terrain, ils gardent la hauteur du bord */
export const zAxe = (C, x, y) => { if (!C.terraced) return 0; const [a, b] = C.land, [c, d] = axeY(C); return Math.max(0, C.zAt(clamp(x, a + 0.01, b - 0.01), clamp(y, c + 0.01, d - 0.01))); };

/* --- sols --- */
export const G = {
  poly(C, pts, z, col, o = {}) { C.ground.push({ verts: pts.map(p => [p[0], p[1], z]), color: col, concave: true, n: [0, 0, 1], noEdge: !o.edge, alpha: o.alpha, water: z === WATER_Z || !!o.water }); },
  rect(C, x0, y0, x1, y1, z, col, o) { G.poly(C, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z, col, o); },
  quad(C, a, b, c, d, col, o = {}) { C.ground.push({ verts: [a, b, c, d], color: col, noEdge: !o.edge, alpha: o.alpha }); },
  strip(C, A, B, z, col, o = {}) {
    for (let i = 0; i < A.length - 1; i++) G.poly(C, [A[i], A[i + 1], B[i + 1], B[i]], z, col, o);
  },
  ring(C, cx, cy, r0, r1, z, col, n = 64, o) {
    const A = [], B = [];
    for (let i = 0; i <= n; i++) { const a = i / n * TAU; A.push([cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]); B.push([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]); }
    G.strip(C, A, B, z, col, o);
  },
  line(C, ax, ay, bx, by, z, col, w = 0.04) {
    const dx = bx - ax, dy = by - ay, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2;
    G.poly(C, [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], z, col);
  },
  dash(C, ax, ay, bx, by, z, col, w, on, off, keep) {
    const l = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / l, uy = (by - ay) / l;
    for (let s = 0; s < l; s += on + off) {
      const e = Math.min(l, s + on), mx = ax + ux * (s + e) / 2, my = ay + uy * (s + e) / 2;
      if (keep && !keep(mx, my)) continue;
      G.line(C, ax + ux * s, ay + uy * s, ax + ux * e, ay + uy * e, z, col, w);
    }
  },
  /* passage piéton : rectangle (cx,cy) de demi-tailles (ha le long de la traversée, hb en largeur), angle de la traversée */
  zebra(C, cx, cy, ha, hb, ang, z = 0.009) {
    const c = Math.cos(ang), s = Math.sin(ang), n = Math.max(3, Math.round(ha * 2 / 0.17));
    for (let k = 0; k < n; k++) {
      const u = -ha + (k + 0.5) * (ha * 2 / n), w = ha / n * 0.55;
      const P = (a, b) => [cx + a * c - b * s, cy + a * s + b * c];
      G.poly(C, [P(u - w, -hb), P(u + w, -hb), P(u + w, hb), P(u - w, hb)], z, PAL.mark);
    }
    C.crosswalks.push({ cx, cy, ha, hb, c, s });
  }
};

/* --- obstacles (plan) --- */
export const colRect = (C, cx, cy, w, d, ang = 0) => C.col.push({ cx, cy, hw: w / 2, hd: d / 2, c: Math.cos(ang), s: Math.sin(ang) });

export const colCirc = (C, x, y, r) => C.col.push({ x, y, r });

export function colDist(k, x, y) {
  if (k.r !== undefined) return Math.hypot(x - k.x, y - k.y) - k.r;
  const dx = x - k.cx, dy = y - k.cy, lx = Math.abs(dx * k.c + dy * k.s) - k.hw, ly = Math.abs(-dx * k.s + dy * k.c) - k.hd;
  return Math.hypot(Math.max(lx, 0), Math.max(ly, 0)) + Math.min(Math.max(lx, ly), 0);
}

/* repousse un disque (x,y,r) hors de l'obstacle ; renvoie le déplacement ou null */
export function colPush(k, x, y, r) {
  if (k.r !== undefined) {
    const dx = x - k.x, dy = y - k.y, d = Math.hypot(dx, dy), m = k.r + r;
    if (d >= m) return null;
    return d < 1e-6 ? [m, 0] : [dx / d * (m - d), dy / d * (m - d)];
  }
  const dx = x - k.cx, dy = y - k.cy, lx = dx * k.c + dy * k.s, ly = -dx * k.s + dy * k.c;
  const ex = Math.abs(lx) - k.hw, ey = Math.abs(ly) - k.hd;
  let px = 0, py = 0;
  if (ex < 0 && ey < 0) { if (ex > ey) px = (r - ex) * Math.sign(lx || 1); else py = (r - ey) * Math.sign(ly || 1); }
  else {
    const qx = Math.max(ex, 0), qy = Math.max(ey, 0), d = Math.hypot(qx, qy);
    if (d >= r) return null;
    px = qx / d * (r - d) * Math.sign(lx); py = qy / d * (r - d) * Math.sign(ly);
  }
  return [px * k.c - py * k.s, px * k.s + py * k.c];
}

/* --- mobilier (pièces + obstacle) --- */
export const TREE_COLS = ['#7ab370', '#5b9a68', '#68a66e', '#8bbf6a'];

/* arbres en fleurs (Pâques) */
export const BLOSSOM = ['#f9a8d4', '#fbcfe8', '#fdf2f8', '#f0abfc'];

/* Ce que le détective voit en regardant un objet (texte choisi selon la position) */
export const LOOK_TXT = {
  fountain: ['Une fontaine ronde : chaque point du bord est à la même distance du centre. C\'est exactement la définition d\'un cercle.', 'Le jet d\'eau retombe en dessinant une courbe : une parabole.', 'Quelqu\'un a jeté 7 pièces de 20 centimes dans le bassin : 1,40 € de vœux !'],
  statue: ['Statue de Thalès. Sur le socle : « Il mesura la hauteur d\'une pyramide grâce à son ombre. »', 'Statue d\'Euclide. Sur le socle : « Par deux points distincts passe une seule droite. »', 'Statue d\'Hypatie d\'Alexandrie, mathématicienne et astronome.'],
  bench: ['Un banc. Quelqu\'un a gravé dans le bois : 3² + 4² = 5².', 'Un banc. Une inscription : « 1 + 2 + 3 + … + 10 = 55 ».', 'Un banc. Un chewing-gum collé dessous… Rien d\'autre.', 'Un banc. Gravé au couteau : « π ≈ 3,14159 ».'],
  bus: ['Horaires : un bus toutes les 12 minutes à partir de 7 h 05. Le 4e passe donc à 7 h 41.', 'Ligne 9 : 14 arrêts en 35 minutes, soit 2 min 30 s par arrêt en moyenne.'],
  booth: ['Une cabine téléphonique. Sur la vitre, quelqu\'un a écrit au feutre : « 2 + 3 × 4 = 14, pas 20 ! »', 'Dans la cabine, un vieil annuaire. Les noms sont rangés par ordre alphabétique.'],
  news: ['À la une : « Record ! La moyenne du collège passe de 11 à 12,5 ».', 'À la une : « Le Compas d\'Or a disparu ! La police cherche un détective. »', 'Les mots croisés du jour : « Polygone à 8 côtés (7 lettres) ». Réponse : OCTOGONE.'],
  stall: ['Pommes : 2,40 € le kg. Pour 2,5 kg, on paie 6 €.', 'Fraises : 3 € la barquette de 250 g, soit 12 € le kilo.'],
  flowers: ['Bouquet de 12 tulipes : 9 €, soit 0,75 € la tulipe.', 'Roses : 2 € pièce, ou 10 roses pour 17 €. Économie : 3 €.'],
  cheese: ['Le fromage rond est coupé en 8 parts égales : chaque part forme un angle de 45°.'],
  terrace: ['Vu de dessus, un parasol est un disque… et une table ronde aussi.', 'Menu : café 1,80 €, croissant 1,20 €. Les deux : 3 €.'],
  beach: ['Le dossier du transat fait un angle d\'environ 120° avec l\'assise.', 'Un seau de sable en forme de cône… le château fort de quelqu\'un.'],
  mailbox: ['Une boîte aux lettres. Levée du courrier à 12 h et à 17 h : 5 heures entre les deux.', 'Une boîte aux lettres. Un timbre coûte 1,39 € : 10 timbres coûtent 13,90 €.'],
  tree: ['Un arbre. Son tronc est presque un cylindre, et son ombre tourne avec le soleil.', 'Un arbre. On dit qu\'un arbre de 20 ans a 20 cernes dans son tronc : un cercle de plus chaque année.', 'Un bel arbre de 8 m de haut. Sur le plan, 1 carreau vaut 100 m : plus de 12 arbres comme lui, bout à bout.'],
  pine: ['Un sapin : vu de côté, c\'est un triangle ; vu de dessus, un disque. En volume, c\'est un cône.', 'Un sapin. Ses trois étages sont trois cônes de plus en plus petits.'],
  bare: ['Un arbre sans feuilles. Chaque branche se divise en deux, puis encore en deux : 1, 2, 4, 8…'],
  bloom: ['Un arbre en fleurs. Chaque fleur a 5 pétales : 20 fleurs, cela fait 100 pétales.'],
  hydrant: ['Une borne à incendie rouge : un cylindre coiffé d\'une demi-sphère.'],
  hedge: ['Une haie bien taillée : un pavé droit, long et étroit.'],
  slide: ['Un toboggan. Sa glissière, le sol et l\'échelle forment un triangle rectangle.'],
  chalet: ['Un chalet du marché de Noël. Chocolat chaud : 2,50 €. Deux chocolats et une gaufre à 3 € : 8 €.'],
  garland: ['Une guirlande tendue entre deux mâts. Elle pend un peu au milieu : la ligne droite serait plus courte.'],
  kiosk: ['Le kiosque a 8 côtés : c\'est un octogone. Ses angles intérieurs mesurent 135°.'],
  buoy: ['Une bouée qui flotte. Son ancre la garde au même endroit.']
};

/* Objets qui posent une question : le texte décrit exactement ce que l'on voit (sans donner le résultat), la réponse se tape au pavé numérique.
   Une bonne réponse rapporte des XP, une fois par sorte d'objet et par ville (game/investigation.js). hint : coup de pouce après deux erreurs. */
export const ASKS = {
  xmas: { text: 'Un sapin décoré : 3 étages, et 12 boules à chaque étage.', q: 'Combien de boules porte ce sapin ?', answer: 36, hint: '3 étages de 12 boules : une multiplication.' },
  caisse: { text: 'Une caisse en bois, de 60 cm de côté. Vide, maintenant.' },
  gift: { text: 'Un cadeau en forme de cube, entouré d\'un ruban en croix.', q: 'Combien de faces a un cube ?', answer: 6, hint: 'Compte le dessus, le dessous et les côtés.' },
  egg: { text: 'Un œuf de Pâques à bandes : 3 bandes d\'une couleur, 2 de l\'autre.', q: 'Sur 10 œufs comme celui-ci, combien de bandes en tout ?', answer: 50, hint: 'Un œuf a 3 + 2 bandes.' },
  pumpkin: { text: 'Une citrouille : ses côtes la partagent en 10 quartiers égaux.', q: 'Un tour complet fait 360°. Quel angle occupe un quartier, en degrés ?', answer: 36, hint: 'Partage 360 en 10 parts égales.' },
  snowman: { text: 'Un bonhomme de neige : trois boules de plus en plus petites, une carotte en forme de cône, un chapeau cylindrique.' },
  palm: { text: 'Un palmier : 6 palmes régulièrement réparties autour du tronc.', q: 'Quel angle y a-t-il entre deux palmes voisines, en degrés ?', answer: 60, hint: 'Un tour complet fait 360° : partage-le en 6.' },
  clock: { text: 'Une horloge de rue. Elle indique 3 h pile : la petite aiguille sur le 3, la grande sur le 12.', q: 'Quel angle forment les deux aiguilles, en degrés ?', answer: 90, hint: 'Elles sont écartées d\'un quart de tour.' },
  barrels: { text: 'Deux tonneaux de 200 litres chacun, et deux caisses.', q: 'Combien de litres contiennent les deux tonneaux ensemble ?', answer: 400, hint: 'Deux fois 200 litres.' },
  swing: { text: 'Une balançoire à deux sièges. Elle fait un aller-retour en 2 secondes.', q: 'Combien d\'allers-retours fait-elle en une minute ?', answer: 30, hint: 'Une minute, c\'est 60 secondes.' },
  signpost: { text: 'Un panneau à trois flèches : « Gare 400 m », « Mairie 250 m », « Parc 150 m ».', q: 'Combien de mètres font les trois distances réunies ?', answer: 800, hint: '400 + 250 + 150.' },
  well: { text: 'Un vieux puits, profond de 12 m. Le seau descend de 2 m par seconde.', q: 'En combien de secondes le seau touche-t-il le fond ?', answer: 6, hint: '12 m à parcourir, 2 m chaque seconde.' },
  lamp: { text: 'Un lampadaire. Il s\'allume à 18 h et s\'éteint à 6 h du matin.', q: 'Combien d\'heures reste-t-il allumé ?', answer: 12, hint: 'De 18 h à minuit, puis de minuit à 6 h.' },
  trash: { text: 'Trois bacs de tri : un jaune, un vert, un bleu. Chaque bac contient 120 litres.', q: 'Combien de litres contiennent les trois bacs ensemble ?', answer: 360, hint: 'Trois fois 120 litres.' }
};

export const pickTxt = (k, x, y) => { const a = LOOK_TXT[k]; return a[Math.floor(Math.abs(Math.sin(x * 3.7 + y * 9.1)) * 997) % a.length]; };

export const NAMES = { fountain: 'Fontaine', statue: 'Statue', bench: 'Banc', bus: 'Arrêt de bus', booth: 'Cabine téléphonique', news: 'Kiosque à journaux', stall: 'Étal du marché',
  tree: 'Arbre', pine: 'Sapin', bare: 'Arbre sans feuilles', bloom: 'Arbre en fleurs', palm: 'Palmier', lamp: 'Lampadaire', hydrant: 'Borne à incendie', hedge: 'Haie', clock: 'Horloge', signpost: 'Panneau indicateur',
  well: 'Puits', swing: 'Balançoire', slide: 'Toboggan', barrels: 'Tonneaux et caisses', gift: 'Cadeau', caisse: 'Caisse', snowman: 'Bonhomme de neige', xmas: 'Sapin de Noël', pumpkin: 'Citrouille', egg: 'Œuf de Pâques', chalet: 'Chalet de Noël', garland: 'Guirlande',
  parking: 'Parking', flowers: 'Étal de fleurs', bikes: 'Vélos garés', planter: 'Bac à fleurs', mailbox: 'Boîte aux lettres', cheese: 'Étal de fromages', terrace: 'Terrasse de café', trash: 'Poubelles de tri', beach: 'Parasol et transat', kiosk: 'Kiosque', buoy: 'Bouée' };

/* o.text, o.ask : pour un objet dont le texte dépend de ce qui est posé (nombre de vélos…) */
export function addLook(C, k, x, y, r, o = {}) {
  const A = ASKS[k] || {}, ask = o.ask || (A.q ? { q: A.q, answer: A.answer, hint: A.hint } : null);
  C.looks.push({ k, x, y, r, name: o.name || NAMES[k], text: o.text || A.text || pickTxt(k, x, y), ask });
}

/* Point situé à la distance d devant un objet tourné de ang (son côté −y local) */
const front = (x, y, ang, d) => [x + Math.sin(ang) * d, y - Math.cos(ang) * d];

/* Une affiche à lire : elle est aussi notée dans C.posters, pour les énigmes qui s'en servent */
export function addPoster(C, P, x, y, r = 0.75) {
  const look = { k: 'poster', x, y, r, name: `Affiche : ${P.title}`, text: P.text, poster: P };
  C.looks.push(look); (C.posters || (C.posters = [])).push({ ...P, x, y, look });
}

export const PROP = {
  /* arbre de saison : à Halloween, un feuillu sur trois a perdu ses feuilles ; à Pâques, deux sur trois sont en fleurs */
  tree(C, x, y, kind = 'round', col, z = 0) {
    const f = currentFete(), u = Math.abs(Math.sin(x * 5.1 + y * 3.3));
    if (f && f.id === 'halloween' && kind !== 'pine' && u < 0.34) { C.parts.push(makeBareTree(x, y, z)); addLook(C, 'bare', x, y, 0.38); }
    else {
      const bloom = f && f.id === 'paques' && kind !== 'pine' && u < 0.66 ? BLOSSOM[Math.floor(u * 30) % BLOSSOM.length] : null;
      C.parts.push(makeTreeStd(x, y, z, kind, bloom || col || (kind === 'pine' ? '#3d7351' : TREE_COLS[Math.floor((x * 7 + y * 13) % 4)])));
      addLook(C, bloom ? 'bloom' : kind === 'pine' ? 'pine' : 'tree', x, y, 0.38);
    }
    colCirc(C, x, y, 0.07);
  },
  palm(C, x, y, z = 0) { C.parts.push(makePalmTree(x, y, z)); colCirc(C, x + 0.05, y, 0.08); addLook(C, 'palm', x, y, 0.38); },
  lamp(C, x, y, z = 0) { C.parts.push(makeLamp(x, y, z)); colCirc(C, x, y, 0.04); C.lamps.push({ x, y, z: z + 0.71 }); addLook(C, 'lamp', x, y, 0.34); },
  bench(C, x, y, ang = 0) { C.parts.push(makeBenchProp(x, y, 0, ang)); colRect(C, x, y, 0.62, 0.2, ang); addLook(C, 'bench', x, y, 0.5); },
  fountain(C, x, y, r = 0.5, z = 0) { C.parts.push(makeFountainProp(x, y, z, r)); colCirc(C, x, y, r); addLook(C, 'fountain', x, y, r + 0.45); },
  news(C, x, y, ang = 0) { C.parts.push(makeNewsstandProp(x, y, 0, ang)); colCirc(C, x, y, 0.42); addLook(C, 'news', x, y, 0.85); },
  bus(C, x, y, ang = 0) { C.parts.push(makeBusStopProp(x, y, 0, ang)); colRect(C, x, y, 1.12, 0.44, ang); addLook(C, 'bus', x, y, 0.75); },
  booth(C, x, y, ang = 0) { C.parts.push(makePhoneBoothProp(x, y, 0, ang)); colRect(C, x, y, 0.4, 0.4, ang); addLook(C, 'booth', x, y, 0.55); },
  trash(C, x, y, ang = 0) { C.parts.push(makeTrashTrioProp(x, y, 0, ang)); colRect(C, x, y, 0.56, 0.22, ang); addLook(C, 'trash', x, y, 0.5); },
  terrace(C, x, y, ang = 0, col = '#d13448') { C.parts.push(makeCafeTerrace(x, y, 0, ang, col)); colRect(C, x, y, 0.7, 0.4, ang); addLook(C, 'terrace', x, y, 0.6); },
  stall(C, x, y, ang = 0, a = '#d13448', b = '#fefce8', goods = 'fruits') { C.parts.push(makeMarketStall(x, y, 0, ang, a, b, goods)); colRect(C, x, y, 0.96, 0.5, ang); addLook(C, goods === 'fruits' ? 'stall' : goods, x, y, 0.7); },
  beach(C, x, y, z, ang, col) { C.parts.push(makeBeachSetup(x, y, z, ang, col)); colRect(C, x, y, 0.5, 0.5, ang); addLook(C, 'beach', x, y, 0.6); },
  morris(C, x, y, posters) {
    C.parts.push(makeMorrisColumn(x, y, 0, posters)); colCirc(C, x, y, 0.21);
    addPoster(C, posters[0], x, y, 0.8);   /* on lit l'affiche principale de la colonne */
  },
  board(C, x, y, ang, P) {
    C.parts.push(makeBillboard(x, y, 0, ang, P)); colRect(C, x, y, 0.7, 0.08, ang);
    addPoster(C, P, ...front(x, y, ang, 0.3), 0.75);
  },
  /* (x, y) : le mur ; l'affiche se lit depuis le trottoir, devant */
  wallPoster(C, x, y, z, ang, P) { C.parts.push(makeWallPoster(x, y, z, ang, P)); addPoster(C, P, ...front(x, y, ang, 0.45), 0.6); },
  bikes(C, x, y, ang, cols) {
    const n = cols.length;
    C.parts.push(makeBikeRack(x, y, 0, ang, cols)); colRect(C, x, y, 0.2 + n * 0.2, 0.44, ang);
    addLook(C, 'bikes', x, y, 0.6, { text: `${n === 2 ? 'Deux' : 'Trois'} vélos garés à un arceau.`, ask: { q: `Combien de roues ont ces ${n} vélos, en tout ?`, answer: 2 * n, hint: 'Chaque vélo a 2 roues.' } });
  },
  planter(C, x, y, ang, col) {
    C.parts.push(makePlanter(x, y, 0, ang, col)); colRect(C, x, y, 0.5, 0.22, ang);
    addLook(C, 'planter', x, y, 0.5, { text: 'Un bac à fleurs : 5 fleurs plantées en quinconce.', ask: { q: 'Avec 4 bacs comme celui-ci, combien de fleurs y aurait-il ?', answer: 20, hint: '4 bacs de 5 fleurs.' } });
  },
  clock(C, x, y, ang = 0) { C.parts.push(makeStreetClock(x, y, 0, ang)); colCirc(C, x, y, 0.06); addLook(C, 'clock', x, y, 0.45); },
  signpost(C, x, y, ang = 0) { C.parts.push(makeSignpost(x, y, 0, ang)); colCirc(C, x, y, 0.05); addLook(C, 'signpost', x, y, 0.45); },
  well(C, x, y, z = 0) { C.parts.push(makeWell(x, y, z)); colCirc(C, x, y, 0.24); addLook(C, 'well', x, y, 0.6); },
  swing(C, x, y, ang = 0) { C.parts.push(makeSwing(x, y, 0, ang)); colRect(C, x, y, 0.72, 0.2, ang); addLook(C, 'swing', x, y, 0.6); },
  slide(C, x, y, ang = 0) { C.parts.push(makeSlide(x, y, 0, ang)); colRect(C, x, y, 0.68, 0.22, ang); addLook(C, 'slide', x, y, 0.6); },
  barrels(C, x, y, ang = 0) { C.parts.push(makeBarrels(x, y, 0, ang)); colRect(C, x, y, 0.42, 0.44, ang); addLook(C, 'barrels', x, y, 0.55); },
  car(C, x, y, ang, col) { C.parts.push(makeParkedCar(x, y, 0, ang, col)); colRect(C, x, y, 0.24, 0.48, ang); },
  mailbox(C, x, y, ang) { C.parts.push(makeMailbox(x, y, 0, ang)); colCirc(C, x, y, 0.1); addLook(C, 'mailbox', x, y, 0.45); },
  hydrant(C, x, y) {
    C.parts.push(makeGroupPart([makeCylPart(x, y, 0, 0.055, 0.035, 8, '#64748b', '#94a3b8'), makeCylPart(x, y, 0.035, 0.042, 0.18, 8, '#dc2626', '#ef4444', { smooth: true }),
      makeDomePart(x, y, 0.215, 0.046, 0.046, 0.042, 8, 3, '#ef4444', { closeBottom: true })])); colCirc(C, x, y, 0.05); addLook(C, 'hydrant', x, y, 0.34);
  },
  statue(C, x, y) {
    C.parts.push(makeGroupPart([makeBoxPart(x - 0.2, y - 0.2, 0, 0.4, 0.4, 0.22, '#d6d3d1', '#e7e5e4'), makeBoxPart(x - 0.1, y - 0.1, 0.22, 0.2, 0.2, 0.62, '#a8a29e', '#d6d3d1'),
      makeDomePart(x, y, 0.84, 0.12, 0.12, 0.14, 8, 3, '#d4af37', { closeBottom: true })])); colRect(C, x, y, 0.4, 0.4); addLook(C, 'statue', x, y, 0.6);
  },
  buoy(C, x, y, col) {
    C.parts.push(makeGroupPart([makeCylPart(x, y, WATER_Z - 0.02, 0.13, 0.14, 8, col, adjustHex(col, 1.15)), makeConePart(x, y, WATER_Z + 0.12, 0.10, 0.22, 8, '#f8fafc', { closeBottom: true }),
      makeCylPart(x, y, WATER_Z + 0.30, 0.02, 0.10, 6, '#334155', '#fef08a')])); addLook(C, 'buoy', x, y, 0.01);
  }
};

/* Un petit objet de fête posé au sol, avec son emprise et son texte à lire ; k = 0, 1 ou 2 choisit la variante */
export function putFete(C, id, k, x, y) {
  const put = (part, r, look) => { C.parts.push(part); colCirc(C, x, y, r); addLook(C, look, x, y, r + 0.3); };
  if (id === 'noel') { if (k === 0) put(makeXmasTree(x, y, 0.6), 0.17, 'xmas'); else if (k === 1) put(makeSnowman(x, y), 0.15, 'snowman'); else addGift(C, x, y, 0.17, ['#dc2626', '#16a34a', '#2563eb'][Math.floor(x * 7) % 3], '#fde047'); }
  else if (id === 'halloween') put(makePumpkin(x, y, 0.1 + k * 0.03, k !== 1), 0.14, 'pumpkin');
  else put(makeEgg(x, y, 0.09 + k * 0.025, ['#fde047', '#93c5fd', '#86efac'][k], ['#f472b6', '#fef08a', '#c084fc'][k]), 0.12, 'egg');
}

/* Pendant une fête, chaque façade est décorée (guirlande, couronne, lanterne, fanions) : voir geom/fetes.js makeFacadeDecor.
   yf : distance du centre à la façade ; zStr : hauteur de la guirlande ; doorX : position de la porte le long de la façade (ou null) */
function dressFacade(C, cx, cy, ang, w, yf, zStr, doorX, z0 = 0) {
  const f = currentFete(); if (!f) return;
  C.parts.push(makeFacadeDecor(f.id, cx, cy, z0, ang, w, yf, zStr, doorX));
  if (doorX === null) {   /* boutique : un objet de fête au coin de la devanture, sur sa dalle (déjà dans l'emprise de la boutique) */
    const lx = -w * 0.4, ly = yf + 0.13, x = cx + lx * Math.cos(ang) - ly * Math.sin(ang), y = cy + lx * Math.sin(ang) + ly * Math.cos(ang);
    C.parts.push(f.id === 'noel' ? makeXmasTree(x, y, 0.42) : f.id === 'halloween' ? makePumpkin(x, y, 0.09, true) : makeEgg(x, y, 0.08, '#fde047', '#f472b6'));
    addLook(C, f.id === 'noel' ? 'xmas' : f.id === 'halloween' ? 'pumpkin' : 'egg', x, y, 0.4);
  }
}

/* Ajoute un bâtiment et ses cheminées (qui fument) */
export function addBuilding(C, g) { C.parts.push(g); if (g.chimneys) C.chimneys.push(...g.chimneys); }

export function placeShop(C, cx, cy, w, d, ang, theme, o = {}) {
  addBuilding(C, makeShopBuilding(cx, cy, o.z || 0, w, d, ang, theme, { roofKind: o.roof || 'gable', floors: o.floors ?? 2 }));
  dressFacade(C, cx, cy, ang, w, d / 2, (o.floors ?? 2) === 1 ? 0.76 : 1.26, null, o.z || 0);
  /* l'emprise va jusqu'au bord de l'auvent (0,35 devant la façade) : on ne s'encastre plus dessous */
  colRect(C, cx - Math.sin(ang) * 0.18, cy + Math.cos(ang) * 0.18, w + 0.08, d + 0.36, ang);
  /* devant la porte (à droite de la devanture), sur le trottoir : là où l'on se tient pour entrer */
  const lx = w * 0.28, ly = d / 2 + 0.62, shop = { x: cx, y: cy, theme, face: ang, door: [cx + lx * Math.cos(ang) - ly * Math.sin(ang), cy + lx * Math.sin(ang) + ly * Math.cos(ang)] };   /* face : l'orientation de la devanture */
  C.shops.push(shop);   /* toutes les boutiques de la ville, nommées ou non : on peut y entrer (game/visit.js) */
  return shop;
}

export const HOUSE_STYLES = [
  ['step', '#5c7388', '#f0ebe0', '#4d6478', 1.25], ['gable', '#b86852', '#f7efe0', '#5b8a5a', 1.04], ['step', '#667c8c', '#f3ede2', '#b86852', 1.34],
  ['gable', '#c07a5a', '#faf3e4', '#64748b', 1.10], ['step', '#5a8f85', '#f3ede2', '#4d6478', 1.18], ['gable', '#8a6f9e', '#f6f0f7', '#6d28d9', 1.06]
];

export function placeHouse(C, cx, cy, w, d, ang, style = 0) {
  const s = HOUSE_STYLES[style % HOUSE_STYLES.length];
  addBuilding(C, makeClassicHouse(cx, cy, w, d, s[4], s[0], s[1], s[2], s[3], ang));
  dressFacade(C, cx, cy, ang, w, d / 2, 0.6, w * 0.23);
  colRect(C, cx, cy, w + 0.06, d + 0.06, ang);
}
