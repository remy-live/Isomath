/* La maison du détective : pas une ville, pas d'enquête (game/maison.js dit ce qu'on y fait). Le salon est toujours là ; le jardin, le bureau et le grenier
   se bâtissent quand ils sont gagnés. Tout ce qui y est posé (meubles, trophées, morceaux du Compas) est lu dans la sauvegarde du joueur.
   Terrain de 14 carreaux, origine dans le coin : le jardin devant (petites ordonnées), la maison derrière, sans toit. */
import { CITY_ORDER } from './index.js';
import { TAU } from '../core/util.js';
import { furnitureOf } from '../game/furniture.js';
import { areaAt, COMPAS_AT, maisonSave, roomOpen, SHELF, STAIRS_AT } from '../game/maison.js';
import { isDone } from '../game/save.js';
import { trophyParts } from '../game/trophies.js';
import { makeCylPart, makeRodPart } from '../geom/primitives.js';
import { makeLieu } from '../world/lieu.js';

const MUR = '#f3e7d3', MUR2 = '#dcc6a4', BOIS = '#8a5a33', BOIS2 = '#a8703d', PARQUET = '#e3c79b', PARQUET2 = '#d9b985', HERBE = '#a8cf8e', DALLE = '#dcd6c8', ETAGE = 0.5;
const COLS = 18, LEVELS = [[1.32, 9.93], [1.02, 9.84], [0.72, 9.75], [0.42, 9.66], [0.12, 9.57]], CLAIR = '#fdf1da';   /* l'étagère, en gradins : cinq planches de dix-huit places, soit 90 trophées au plus (tests/scenarios/maison.js y veille) [hauteur, ordonnée], de plus en plus avancées pour qu'aucune ne cache la suivante */

export default {
  id: 'maison', place: true, mini: true,
  label: 'Ma maison', icon: '🏡', meta: '1 carreau = 1 m • origine dans le coin du terrain', yaw: 0.7, pitch: 0.86, zoom: 2.1, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('maison', { half: 7, origin: 'coin', ground: HERBE, seed: 41, walkers: 0, coords: false });
    C.indoor = true; C.home = true; C.napCats = 0; C.pigeonGroups = 0; C.sparkles = [];   /* sparkles : les trophées tout neufs, qui scintillent (render/overlay.js) */   /* indoor : ni neige ni pluie, même au jardin (la maison n'a pas de toit) ; home : pas d'objets parasites par terre */
    const fresh = maisonSave().fresh, jardin = roomOpen('jardin'), bureau = roomOpen('bureau'), grenier = roomOpen('grenier');
    const parquet = (x0, y0, x1, y1) => { for (let i = x0; i < x1; i++) L.rect(i, y0, i + 1, y1, i % 2 ? PARQUET : PARQUET2); };
    const chantier = (x0, y0, x1, y1, icon, name) => {   /* une pièce à venir : quatre piquets, un cordeau, un panneau */
      const P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      P.forEach(([x, y], i) => { L.cyl(x, y, 0.03, 0.3, '#f97316', { ghost: true }); const q = P[(i + 1) % 4]; L.rod([x, y, 0.26], [q[0], q[1], 0.26], 0.007, '#f8fafc'); });
      L.spot((x0 + x1) / 2, (y0 + y1) / 2, 0.35, icon, name, 'Pas encore ouvert : résous des enquêtes, la maison grandira.');
    };
    /* --- devant : l'allée, et le jardin quand il est gagné --- */
    L.path([[4.5, 0.3], [4.5, 4.6]], 0.7, DALLE); L.rect(4.15, 4.6, 4.85, 5, DALLE);   /* elle s'arrête au seuil : un tapis de l'entrée n'a que le parquet dessous */
    if (jardin) {
      L.fence([[1, 4.8], [1, 1], [4, 1]], { col: '#f8fafc' }); L.fence([[5, 1], [13.6, 1], [13.6, 4.8]], { col: '#f8fafc' });   /* sur la première ligne du quadrillage : les nombres des axes restent dégagés */
      L.box(3.55, 1.35, 0.05, 0.05, 0.34, BOIS); L.box(3.55, 1.35, 0.2, 0.13, 0.12, '#dc2626', { z: 0.34, ghost: true });
      L.look(3.55, 1.35, 0.5, 'La boîte aux lettres', 'Dedans, une carte postale : « Bravo, détective ! » Signé : la mairie de Géomé-Ville.');
    } else chantier(1, 1, 3.8, 4.4, '🌳', 'Le futur jardin');
    /* --- le salon --- */
    parquet(1, 5, 8, 10);
    L.box(4.5, 5.36, 0.86, 0.44, 0.014, '#9a4a22', { ghost: true });   /* le paillasson : une épaisseur, qui se pose aussi sur un tapis */
    const W1 = { col: MUR, top: MUR2 }, HAUT = { col: MUR, top: MUR2, h: 1.42 };
    L.wall(1, 5, 4, 5, W1); L.wall(5, 5, 8, 5, W1); L.wall(1, 5, 1, 10, W1); L.wall(1, 10, 8, 10, HAUT);
    for (const x of [4, 5]) L.box(x, 5, 0.12, 0.2, 0.62, BOIS);
    if (bureau) { L.wall(8, 5, 8, 7, W1); L.wall(8, 8, 8, 10, W1); } else L.wall(8, 5, 8, 10, W1);
    /* --- le bureau --- */
    if (bureau) { parquet(8, 5, 13, 10); L.wall(8, 5, 13, 5, W1); L.wall(13, 5, 13, 10, W1); if (!grenier) { L.wall(8, 10, 13, 10, W1); chantier(8.4, 10.5, 12.8, 12.8, '📦', 'Le futur grenier'); } }
    else chantier(8.6, 5.2, 12.8, 9.8, '🖋️', 'Le futur bureau');
    /* --- l'étagère des trophées, contre le mur du fond --- */
    const sx = (SHELF.x0 + SHELF.x1) / 2, sw = SHELF.x1 - SHELF.x0, STEP = (sw - 0.24) / (COLS - 1);
    for (const [z, y] of LEVELS) L.box(sx, y, sw, 0.27, 0.03, CLAIR, { z: z - 0.03, ghost: true });
    for (const x of [SHELF.x0 - 0.02, SHELF.x1 + 0.02]) for (const [z, y] of LEVELS) L.box(x, y, 0.04, 0.29, z + 0.03, BOIS2, { ghost: true });
    L.solidRect(sx, 9.7, sw, 0.58);
    CITY_ORDER.forEach((id, i) => {
      const x = SHELF.x0 + 0.12 + (i % COLS) * STEP, [z, y] = LEVELS[Math.floor(i / COLS)];
      if (isDone(id)) { L.put(trophyParts(id), x, y, 0, 1.2, z); if (fresh.includes(id)) C.sparkles.push({ x: L.X(x), y: L.Y(y), z: z + 0.2 }); }
      else L.cyl(x, y, 0.04, 0.006, '#d6bf9a', { z, ghost: true, n: 10 });   /* une place vide */
    });
    /* --- la vitrine : le Compas d'Or, un morceau par enquête résolue ; ce qui manque n'est qu'un fil gris --- */
    const [cx, cy] = COMPAS_AT, N = CITY_ORDER.length, arm = Math.floor((N - 5) / 2), dir = [0.765, -0.644], TOP = 1.16, FOOT = 0.32, W0 = 0.24;   /* dir : ses branches s'ouvrent face à la caméra */
    L.cyl(cx, cy, 0.34, 0.22, BOIS, { n: 18, top: BOIS2 }); L.cyl(cx, cy, 0.29, 0.02, '#1e3a8a', { z: 0.22, ghost: true, n: 18 });
    const at = u => { const k = (u - 0.5) * 2, a = Math.abs(k); return [dir[0] * W0 * k, dir[1] * W0 * k, FOOT + (TOP - FOOT) * (1 - a)]; }, bits = [];
    CITY_ORDER.forEach((id, i) => {
      const got = isDone(id);
      if (i >= 2 * arm) { const j = i - 2 * arm, n = N - 2 * arm; bits.push(got ? makeRodPart([0, 0, TOP - 0.02 + j / n * 0.16], [0, 0, TOP - 0.02 + (j + 1) / n * 0.16], 0.05 - j * 0.004, '#eab308') : makeRodPart([0, 0, TOP - 0.02 + j / n * 0.16], [0, 0, TOP - 0.02 + (j + 1) / n * 0.16], 0.01, '#94a3b8')); return; }
      const u0 = i / (2 * arm), u1 = (i + 1) / (2 * arm); bits.push(makeRodPart(at(u0), at(u1), got ? 0.032 : 0.008, got ? '#facc15' : '#94a3b8'));
    });
    L.put(bits, cx, cy);
    L.put([makeCylPart(0, 0, 0.24, 0.3, 1.14, 18, '#e2f1fb', '#e2f1fb', { smooth: true, alpha: 0.16 })], cx, cy);
    if (N === CITY_ORDER.filter(isDone).length) L.glow(cx, cy, 0.9, 0.9, '255,220,90', () => 0.7);
    /* --- ce que le joueur a posé : les tapis d'abord, puis les meubles --- */
    const put = maisonSave().put.filter(p => roomOpen(areaAt(p.x, p.y)));
    for (const p of put) { const f = furnitureOf(p.id); if (f && f.rug) { L.disc(p.x, p.y, 0.74, f.rug[0]); L.disc(p.x, p.y, 0.5, f.rug[1]); L.disc(p.x, p.y, 0.24, f.rug[0]); } }
    for (const p of put) { const f = furnitureOf(p.id); if (f && f.make) { L.put(f.make(), p.x, p.y, (p.r || 0) * TAU / 4, 1, p.y > 10 ? ETAGE : 0); if (f.r) L.solidCirc(p.x, p.y, f.r); } }
    L.spawn(5.5, 8.3);   /* devant ses trophées : on les voit en arrivant */
    /* --- le grenier : un étage au-dessus, au fond du bureau --- */
    if (grenier) {
      L.wall(8, 10.1, 8, 13, W1); L.wall(13, 10.1, 13, 13, W1); L.wall(8, 13, 13, 13, W1);
      L.relief({ terrasses: [[8, 10, 13, 13, 1]], stairs: [{ x: STAIRS_AT[0], y: STAIRS_AT[1] + 0.5, L: 0, up: [0, 1], name: 'Escalier du grenier' }], H: ETAGE, col: PARQUET2, wall: BOIS2 })();
    }
    return C;
  },
  quest: { title: 'Ma maison', piece: '', intro: '', steps: [] }
};
