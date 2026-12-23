/* La forêt enchantée — un monde de conte, tout en rondeurs : la mare aux nénuphars, le village des lutins (trois maisons-champignons), le grand chêne habité,
   la machine à nombres du lutin meunier, le panneau où est tracée une fonction, le cercle des fées, des champignons géants et des lucioles.
   Repère : origine dans le coin de la clairière, 1 carreau = 2 m, coordonnées de 0 à 14 (4e-3e : fonctions — image, antécédent, lecture graphique, équations).
   Manipulations : la machine à nombres (on y verse un nombre, elle rend son image), le grand graphique, le grimoire et son tableau de valeurs, le puits aux vœux,
   la harpe des lucioles, les fioles de rosée (à transvaser), les chapeaux de champignon (tours de Hanoï) ; et les pierres de lune à ramasser. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, mulberry32, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { graphSvg } from '../game/graph.js';
import { makeBallPart, makeBlobPart, makeConePart, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxItem } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MOUSSE = '#a7d39a', SENTIER = '#e6d7a8', EAU = '#5cc3d6', TRONC = '#8a5a34', TRONC2 = '#6f4526', PIED = '#f5ead6', FEUILLE = '#3f9a52', FEUILLE2 = '#57b168';
const F = x => 2 * x + 1, G = x => 12 - x;   /* la machine du meunier : f(x) = 2x + 1 ; le panneau : g(x) = 12 − x */
const fr = v => String(v).replace('.', ',').replace('-', '−');

export default {
  id: 'foret',
  label: 'La forêt enchantée', icon: '🍄', meta: '1 carreau = 2 m • origine dans le coin de la clairière', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('foret', { half: 7, origin: 'coin', ground: MOUSSE, seed: 733, leaves: true, walkers: 7, crowd: ['lutin', 'fee', 'kid', 'lutin', 'botaniste', 'fee', 'lutin'] });
    const X = L.X, Y = L.Y, rnd = mulberry32(733), P = (...parts) => C.parts.push(...parts);
    /* ---------- les sentiers, la mare et ses nénuphars ---------- */
    L.path([[7, 0.4], [7, 3.2], [5.2, 5.6], [5.6, 8.2], [8.4, 9.6], [10.4, 9.9]], 0.6, SENTIER); L.path([[5.2, 5.6], [2.8, 4.2]], 0.5, SENTIER); L.path([[7, 3.2], [9.6, 4.2], [12.2, 6.2]], 0.5, SENTIER);
    L.pond(3.4, 10.6, 1.7, 1.25, EAU);
    for (const [x, y, fl] of [[2.8, 10.3, '#f9a8d4'], [3.9, 11.1, '#fef08a'], [3.3, 11.3, null], [4.2, 10.2, '#f9a8d4'], [2.5, 11.0, null]]) { P(makeCylPart(X(x), Y(y), 0.012, 0.16, 0.012, 9, '#3f9a52', '#57b168', { smooth: true })); if (fl) P(makeBallPart(X(x + 0.03), Y(y), 0.05, 0.05, 6, 4, fl), makeBallPart(X(x + 0.03), Y(y), 0.085, 0.025, 5, 3, '#fde047')); }
    for (const [x, y] of [[1.5, 9.6], [5.3, 11.0], [4.9, 9.5], [1.9, 11.8]]) { for (let k = 0; k < 4; k++) L.rod([x + (rnd() - 0.5) * 0.14, y + (rnd() - 0.5) * 0.14, 0], [x + (rnd() - 0.5) * 0.2, y + (rnd() - 0.5) * 0.2, 0.42 + rnd() * 0.18], 0.012, '#5aa04f'); P(makeBlobPart(X(x), Y(y), 0.5, 0.03, 0.03, 0.08, 6, 3, '#7c4a1e')); }   /* les roseaux */
    /* ---------- les champignons : pied bombé, chapeau en dôme à pois ---------- */
    const champi = (x, y, r, h, col, solid = true) => {
      P(makeCylPart(X(x), Y(y), 0, r * 0.3, h - 0.015, 9, PIED, PIED, { smooth: true }), makeBlobPart(X(x), Y(y), h * 0.12, r * 0.36, r * 0.36, h * 0.14, 8, 3, PIED), makeCylPart(X(x), Y(y), h - 0.03, r * 0.9, 0.03, 12, '#f1e3c4', '#f1e3c4', { smooth: true, closeBottom: true }),
        makeDomePart(X(x), Y(y), h, r, r, r * 0.62, 12, 4, col, { closeBottom: true }));
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + r * 3, d = k % 2 ? 0.72 : 0.38, z = h + r * 0.62 * Math.sqrt(1 - d * d); P(makeBlobPart(X(x + Math.cos(a) * r * d), Y(y + Math.sin(a) * r * d), z, r * 0.13, r * 0.13, r * 0.05, 6, 3, '#fff7ed')); }
      if (solid) L.solidCirc(x, y, r * 0.34);
    };
    champi(12.4, 2.6, 0.95, 1.5, '#dc2626'); champi(13.2, 3.7, 0.5, 0.8, '#f97316'); champi(0.9, 13.0, 0.8, 1.2, '#a855f7'); champi(8.9, 13.3, 0.6, 0.95, '#dc2626'); champi(13.3, 9.0, 0.7, 1.1, '#ec4899'); champi(5.6, 0.9, 0.45, 0.7, '#f97316'); champi(0.8, 7.4, 0.55, 0.9, '#dc2626');
    L.poi('Le roi des champignons', 12.4, 2.6, 2.1, 'Le plus grand champignon de la forêt : 3 m de haut, un chapeau de presque 4 m de large.');
    /* ---------- le village des lutins : trois maisons-champignons, porte ronde, fenêtre, cheminée qui fume ---------- */
    const maison = (x, y, col, name) => {
      const r = 0.5, h = 0.98, R = 0.72;   /* un pied haut : la porte et la fenêtre se voient sous le chapeau */
      P(makeCylPart(X(x), Y(y), 0, r, h, 12, PIED, PIED, { smooth: true }), makeDomePart(X(x), Y(y), h - 0.02, R, R, 0.66, 14, 4, col, { closeBottom: true }), makeCylPart(X(x), Y(y), h - 0.05, R - 0.05, 0.035, 14, '#f1e3c4', '#f1e3c4', { smooth: true, closeBottom: true }));
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + x, d = k % 2 ? 0.74 : 0.4, z = h + 0.66 * Math.sqrt(1 - d * d); P(makeBlobPart(X(x + Math.cos(a) * R * d), Y(y + Math.sin(a) * R * d), z, 0.11, 0.11, 0.045, 6, 3, '#fff7ed')); }
      const q = Math.SQRT1_2;   /* la porte regarde la caméra (en biais), une fenêtre ronde de chaque côté */
      P(makeBlobPart(X(x - (r - 0.07) * q), Y(y - (r - 0.07) * q), 0.28, 0.14, 0.14, 0.28, 8, 4, '#92400e'), makeBallPart(X(x - (r + 0.06) * q + 0.05), Y(y - (r + 0.06) * q - 0.05), 0.3, 0.022, 5, 3, '#facc15'),
        makeBlobPart(X(x + (r - 0.04) * q), Y(y - (r - 0.04) * q), 0.44, 0.1, 0.1, 0.11, 8, 4, '#fde68a'), makeBlobPart(X(x - (r - 0.04) * q), Y(y + (r - 0.04) * q), 0.44, 0.1, 0.1, 0.11, 8, 4, '#fde68a'),
        makeCylPart(X(x - 0.3), Y(y + 0.2), h + 0.4, 0.06, 0.34, 7, '#b45309', '#44403c', { smooth: true }));
      L.anim([makeBallPart(0, 0, 0, 0.07, 6, 4, '#f8fafc'), makeBallPart(0.05, 0.02, 0.14, 0.055, 6, 4, '#f1f5f9'), makeBallPart(-0.02, 0, 0.27, 0.04, 6, 4, '#f8fafc')], t => M4.mul(M4.T(X(x - 0.3), Y(y + 0.2), h + 0.8 + 0.06 * Math.sin(t * 1.3 + x)), M4.RZ(t * 0.5)));
      L.solidCirc(x, y, r + 0.02); L.poi(name, x, y, 1.75, `${name} : une maison creusée dans un champignon, au toit de 3 m de large.`);
    };
    maison(2.3, 3.0, '#dc2626', 'La maison du meunier'); maison(4.4, 1.9, '#f97316', 'La maison de la brodeuse'); maison(2.1, 5.6, '#a855f7', 'La maison du conteur');
    /* ---------- le grand chêne habité : tronc renflé, porte, fenêtres rondes, feuillage en boules, lanternes ---------- */
    const [ox, oy] = [10.6, 11.6];
    P(makeCylPart(X(ox), Y(oy), 0, 0.82, 2.3, 14, TRONC, TRONC2, { smooth: true }), makeBlobPart(X(ox), Y(oy), 0.12, 1.0, 1.0, 0.22, 12, 3, TRONC2),
      makeBlobPart(X(ox), Y(oy - 0.8), 0.3, 0.2, 0.04, 0.3, 8, 4, '#5b3a1e'), makeBallPart(X(ox + 0.1), Y(oy - 0.84), 0.3, 0.022, 5, 3, '#facc15'),
      ...[[0.55, -0.62, 0.95], [-0.5, -0.66, 1.3], [0.2, -0.8, 1.7]].map(([dx, dy, z]) => makeBlobPart(X(ox + dx), Y(oy + dy), z, 0.12, 0.05, 0.12, 8, 4, '#fde68a')),
      ...[[0, 0, 2.9, 1.5], [1.0, 0.3, 2.6, 1.0], [-1.0, 0.2, 2.7, 1.05], [0.2, -0.9, 2.5, 0.95], [0.1, 0.95, 2.6, 0.9]].map(([dx, dy, z, r], k) => makeBallPart(X(ox + dx), Y(oy + dy), z, r, 10, 6, k % 2 ? FEUILLE2 : FEUILLE)));
    for (const [dx, dy, z] of [[1.25, -0.7, 1.55], [-1.2, -0.75, 1.7]]) { L.rod([ox + dx, oy + dy, z + 0.4], [ox + dx, oy + dy, z + 0.06], 0.006, '#44403c'); P(makeBallPart(X(ox + dx), Y(oy + dy), z, 0.07, 7, 4, '#fde047')); }
    L.solidCirc(ox, oy, 0.92); L.poi('Le grand chêne', ox, oy, 2.4, 'Le grand chêne : on y habite depuis trois cents ans. Son tronc fait 10 m de tour.');
    /* ---------- les arbres de la lisière : un tronc, des boules de feuillage ---------- */
    for (const [x, y, s] of [[0.7, 0.8, 1], [13.4, 0.7, 0.9], [9.4, 0.8, 0.8], [13.5, 6.2, 1], [13.3, 12.9, 1.1], [6.4, 13.4, 0.9], [0.6, 4.4, 0.85], [3.4, 13.5, 0.8]]) {
      P(makeCylPart(X(x), Y(y), 0, 0.11 * s, 0.7 * s, 8, TRONC, TRONC2, { smooth: true }), makeBallPart(X(x), Y(y), 1.0 * s, 0.5 * s, 9, 5, FEUILLE), makeBallPart(X(x + 0.3 * s), Y(y + 0.12 * s), 0.85 * s, 0.34 * s, 8, 5, FEUILLE2), makeBallPart(X(x - 0.26 * s), Y(y - 0.1 * s), 0.9 * s, 0.32 * s, 8, 5, FEUILLE2));
      L.solidCirc(x, y, 0.16 * s);
    }
    /* ---------- le cercle des fées, les cristaux, les lucioles ---------- */
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, x = 11.5 + Math.cos(a) * 0.72, y = 7.6 + Math.sin(a) * 0.72; P(makeCylPart(X(x), Y(y), 0, 0.02, 0.07, 6, PIED, PIED), makeDomePart(X(x), Y(y), 0.06, 0.06, 0.06, 0.045, 7, 3, k % 2 ? '#f472b6' : '#c084fc', { closeBottom: true })); }
    L.poi('Le cercle des fées', 11.5, 7.6, 0.4, 'Un cercle de dix petits champignons : on dit que les fées y dansent les nuits de pleine lune.');
    for (const [x, y] of [[7.9, 6.9], [1.3, 1.6], [12.9, 11.0]]) { P(makeConePart(X(x), Y(y), 0, 0.09, 0.4, 5, '#a78bfa'), makeConePart(X(x + 0.12), Y(y + 0.05), 0, 0.06, 0.26, 5, '#c4b5fd'), makeConePart(X(x - 0.1), Y(y + 0.07), 0, 0.05, 0.2, 5, '#8b5cf6')); L.solidCirc(x, y, 0.16); }
    L.anim(Array.from({ length: 16 }, (_, k) => makeBallPart(X(1 + (k * 5.3) % 12), Y(1 + (k * 3.7) % 12), 0.5 + (k % 5) * 0.14, 0.028, 5, 3, '#fef08a')), t => M4.T(Math.sin(t * 0.6) * 0.25, Math.cos(t * 0.45) * 0.25, Math.sin(t * 1.1) * 0.1));

    /* ---------- la machine à nombres du meunier : on y verse un nombre, elle rend son image par f(x) = 2x + 1 ---------- */
    const [mx, my] = [8.6, 3.0], mach = { k: -1, x: 0 }, VOEUX = [[3, [1, 3, 7, 2]], [5, [4, 5, 23, 6]], [8, [8, 35, 9, 7.5]], [1, [3, 0, 1, 7]], [4.5, [5, 21, 4, 4.5]], [-2, [-1, -7, 2, -2]]];   /* [le bon nombre, les nombres proposés] */
    P(makeCylPart(X(mx), Y(my), 0, 0.42, 0.62, 12, '#b45309', '#92400e', { smooth: true }), ...[0.12, 0.34, 0.54].map(z => makeCylPart(X(mx), Y(my), z, 0.435, 0.03, 12, '#44403c', '#44403c', { smooth: true })),
      makeCylPart(X(mx), Y(my), 0.62, 0.12, 0.12, 9, '#ca8a04', '#ca8a04', { smooth: true }), makeCylPart(X(mx), Y(my), 0.74, 0.22, 0.1, 10, '#eab308', '#eab308', { smooth: true, closeBottom: true }), makeCylPart(X(mx), Y(my), 0.84, 0.33, 0.16, 12, '#facc15', '#fde047', { smooth: true, closeBottom: true }), makeCylPart(X(mx), Y(my), 1.0, 0.25, 0.006, 12, '#713f12', '#713f12'),   /* l'entonnoir, en trois étages */
      makeRodPart([X(mx + 0.4), Y(my), 0.3], [X(mx + 0.72), Y(my), 0.3], 0.07, '#94a3b8', { sides: 8, smooth: true }), makeRodPart([X(mx + 0.72), Y(my), 0.33], [X(mx + 0.72), Y(my), 0.14], 0.07, '#94a3b8', { sides: 8, smooth: true }),   /* le tuyau de sortie */
      makeCylPart(X(mx + 0.72), Y(my), 0, 0.16, 0.1, 9, '#7c5a3a', '#5b3a1e', { smooth: true }), makeBallPart(X(mx - 0.2), Y(my + 0.3), 0.82, 0.07, 7, 4, '#a78bfa'));
    L.solidCirc(mx, my, 0.46); L.solidCirc(mx + 0.72, my, 0.17);
    const machine = L.gadget({ id: 'machine', x: mx + 0.1, y: my - 1.0, at: [mx, my, 1.2], r: 0.55, name: 'La machine à nombres', verb: 'Verser un nombre dans', icon: '⚙️', dur: 2.4,
      text: "La machine à nombres du lutin meunier. On verse un nombre dans l'entonnoir : elle le multiplie par 2, puis ajoute 1. C'est la fonction f(x) = 2x + 1. Le meunier te lance un défi : faire sortir le nombre qu'il demande.",
      choose: { setup() { mach.k = (mach.k + 1) % VOEUX.length; },
        text: () => `« Je veux qu'il sorte ${fr(F(VOEUX[mach.k][0]))}. » Quel nombre verses-tu dans l'entonnoir ?`,
        opts: () => VOEUX[mach.k][1].map(v => ({ label: fr(v), value: v, good: v === VOEUX[mach.k][0] })), pick(v) { mach.x = v; } },
      fire() { const x = mach.x, but = F(VOEUX[mach.k][0]), calc = `f(${fr(x)}) = 2 × ${x < 0 ? `(${fr(x)})` : fr(x)} + 1 = ${fr(F(x))}`;
        toast(F(x) === but ? `⚙️ ${fr(x)} entre… et il sort ${fr(but)} ! ${calc} : ${fr(x)} est l'antécédent de ${fr(but)}.` : `⚙️ ${fr(x)} entre… et il sort ${fr(F(x))}, pas ${fr(but)} : ${calc}. Pour remonter la machine : enlève 1, puis divise par 2.`, F(x) === but ? 'ok' : 'warn'); },
      sfx: [[220, 0.12, 'square', 0.04, 0], [330, 0.12, 'square', 0.04, 0.5], [660, 0.2, 'triangle', 0.06, 1.6]] });
    /* ses rouages tournent sans arrêt, plus vite quand elle travaille ; la bille entre par l'entonnoir et ressort par le tuyau */
    const roue = (dx, dz, r, col, sens) => L.anim([makeCylHorizY(0, 0, 0, r, 0.06, 10, col, '#fef3c7'), ...Array.from({ length: 8 }, (_, k) => makeBallPart(Math.cos(k * TAU / 8) * r, 0, Math.sin(k * TAU / 8) * r, r * 0.22, 5, 3, col))], t => M4.mul(M4.T(X(mx + dx), Y(my - 0.45), dz), M4.RY(sens * (t * 0.8 + gadgetU(machine) * 14))));
    roue(-0.12, 0.42, 0.16, '#facc15', 1); roue(0.16, 0.3, 0.11, '#f97316', -1.45);
    L.anim([makeBallPart(0, 0, 0, 0.07, 7, 4, '#38bdf8')], () => { const u = gadgetU(machine); return u <= 0 || u >= 1 ? M4.T(0, 0, -5) : u < 0.4 ? M4.T(X(mx), Y(my), 1.6 - u / 0.4 * 0.6) : u < 0.7 ? M4.T(0, 0, -5) : M4.T(X(mx + 0.72), Y(my), 0.14 + 0.02); });
    L.poi('La machine à nombres', mx, my, 1.5, 'La machine du meunier : f(x) = 2x + 1. Pour chaque nombre versé, un seul nombre ressort.');
    /* ---------- le panneau du graphique : la droite de g(x) = 12 − x, tracée sur une planche ---------- */
    const [gx, gy] = [6.9, 8.1], gu = v => gy + 0.5 - v / 12, gz = v => 0.38 + v / 12 * 0.7;   /* la planche regarde vers les abscisses décroissantes : face au sentier de la mare, la droite descend bien de gauche à droite */
    for (const d of [-0.62, 0.62]) L.cyl(gx, gy + d, 0.04, 1.15, TRONC2, { n: 7 });
    L.box(gx, gy, 0.06, 1.36, 0.9, '#fdf6e3', { z: 0.28, top: TRONC, ghost: true }); L.box(gx, gy, 0.08, 1.44, 0.05, TRONC, { z: 1.18, ghost: true }); L.solidRect(gx, gy, 0.14, 1.36);
    for (let k = 0; k <= 12; k += 2) { L.box(gx - 0.036, gu(k), 0.006, 0.008, 0.7, '#cbd5e1', { z: 0.38, ghost: true }); L.box(gx - 0.036, gy, 0.006, 1.0, 0.008, '#cbd5e1', { z: gz(k), ghost: true }); }
    L.rod([gx - 0.048, gu(0), gz(G(0))], [gx - 0.048, gu(12), gz(G(12))], 0.016, '#dc2626'); L.rod([gx - 0.044, gu(0), gz(0)], [gx - 0.044, gu(12.6), gz(0)], 0.009, '#0f172a'); L.rod([gx - 0.044, gu(0), gz(0)], [gx - 0.044, gu(0), gz(12.6)], 0.009, '#0f172a');
    L.gadget({ id: 'graphique', x: gx - 0.95, y: gy, at: [gx, gy, 1.3], r: 0.55, name: 'Le grand graphique', verb: 'Lire', icon: '📈', dur: 1.2,
      text: "Sur le panneau, les fées ont tracé la fonction g. Pour lire l'image d'un nombre, on part de ce nombre sur l'axe horizontal, on monte jusqu'à la droite, puis on lit la hauteur. Pour un antécédent, on fait le chemin à l'envers.",
      ask: [{ q: 'Sur le graphique, quelle est l\'image de 2 par g ?', answer: G(2), hint: 'Pars de 2 sur l\'axe horizontal, monte jusqu\'à la droite rouge, et lis la hauteur sur l\'axe vertical.', html: graphSvg({ f: G, name: 'g' }) },
        { q: 'Et quel nombre a pour image 4 ? (C\'est l\'antécédent de 4.)', answer: 8, hint: 'Pars de 4 sur l\'axe vertical, va jusqu\'à la droite rouge, et descends lire le nombre sur l\'axe horizontal.', html: graphSvg({ f: G, name: 'g' }) }],
      again: 'Image : on monte. Antécédent : on part de la hauteur et on redescend.' });
    /* ---------- le grimoire sur son lutrin : un tableau de valeurs ---------- */
    const [bx, by] = [4.6, 7.0];
    L.cyl(bx, by, 0.05, 0.5, TRONC2, { n: 7 }); L.cyl(bx, by, 0.16, 0.03, TRONC2, { n: 9, ghost: true }); L.box(bx, by, 0.4, 0.3, 0.04, '#7c2d12', { z: 0.5, top: '#fef3c7', ghost: true }); L.box(bx, by, 0.01, 0.3, 0.012, '#92400e', { z: 0.54, ghost: true });
    L.gadget({ id: 'grimoire', x: bx, y: by - 0.85, at: [bx, by, 0.9], r: 0.5, name: 'Le grimoire', verb: 'Lire', icon: '📖', dur: 1.2,
      text: "Le grimoire du conteur est ouvert à la page d'un tableau de valeurs. Une case est effacée.",
      ask: { q: 'Quel nombre manque dans le tableau ?', answer: 14, hint: 'D\'une colonne à la suivante, x augmente de 1 et h(x) augmente de 3 : h(x) = 3x + 2.',
        html: '<table class="timetable" style="margin:0 auto"><tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>h(x)</th><td>5</td><td>8</td><td>11</td><td>?</td></tr></table>' },
      again: 'h(x) = 3x + 2 : on multiplie par 3, puis on ajoute 2.' });
    /* ---------- le puits aux vœux, la harpe des lucioles ---------- */
    L.prop('well', 9.6, 6.2);
    L.gadget({ id: 'puits', x: 9.6, y: 5.3, at: [9.6, 6.2, 1.2], r: 0.5, name: 'Le puits aux vœux', verb: 'Jeter une pièce dans', icon: '🪙', dur: 1.5,
      text: "Le puits aux vœux rend toujours le carré du nombre de pièces qu'on y jette : c'est la fonction c(x) = x².",
      ask: [{ q: 'On y jette 7 pièces. Combien en rend-il ?', answer: 49, hint: '7² = 7 × 7.' }, { q: 'Il a rendu 81 pièces. Combien en avait-on jeté ?', answer: 9, hint: 'Quel nombre positif, multiplié par lui-même, donne 81 ?' }], again: 'Plouf ! Le carré d\'un nombre, c\'est ce nombre multiplié par lui-même.' });
    const [hx, hy] = [12.3, 9.9];
    L.rod([hx - 0.3, hy, 0], [hx - 0.3, hy, 0.9], 0.03, '#eab308'); L.rod([hx - 0.3, hy, 0.9], [hx + 0.34, hy, 0.5], 0.03, '#eab308'); L.rod([hx - 0.3, hy, 0.06], [hx + 0.34, hy, 0.06], 0.035, '#ca8a04'); L.rod([hx + 0.34, hy, 0.06], [hx + 0.34, hy, 0.5], 0.02, '#eab308');
    for (let k = 0; k < 5; k++) { const x = hx - 0.2 + k * 0.11; L.rod([x, hy, 0.08], [x, hy, 0.84 - k * 0.07], 0.004, '#fef9c3'); P(makeBallPart(X(x), Y(hy), 0.9 - k * 0.07, 0.022, 5, 3, '#fef08a')); }
    L.solidRect(hx, hy, 0.7, 0.14);
    L.gadget({ id: 'harpe', x: hx, y: hy - 0.9, at: [hx, hy, 1.0], r: 0.5, name: 'La harpe des lucioles', verb: 'Pincer', icon: '🎶', dur: 2,
      text: "Sur chaque corde de la harpe se posent des lucioles : 3 sur la première, 7 sur la deuxième, 11 sur la troisième, 15 sur la quatrième. Le nombre de lucioles sur la corde numéro n est 4n − 1.",
      ask: { q: 'Combien de lucioles sur la corde numéro 10 ?', answer: 39, hint: '4 × 10 − 1.' }, again: 'Une note pour chaque corde : 3, 7, 11, 15… on ajoute 4 à chaque fois.',
      sfx: [[523, 0.2, 'sine', 0.06, 0], [659, 0.2, 'sine', 0.06, 0.25], [784, 0.2, 'sine', 0.06, 0.5], [1047, 0.4, 'sine', 0.06, 0.75]] });
    /* ---------- deux casse-tête : les fioles de rosée, les chapeaux de champignon ---------- */
    for (const [dx, h, col] of [[-0.14, 0.34, '#7dd3fc'], [0.14, 0.22, '#a5f3fc']]) { L.cyl(7.6 + dx, 11.9, 0.09, h, col, { n: 9, top: '#e0f2fe' }); L.cyl(7.6 + dx, 11.9, 0.05, 0.06, '#e0f2fe', { z: h, n: 7, ghost: true }); }
    L.gadget({ id: 'fioles', x: 7.6, y: 11.05, at: [7.6, 11.9, 0.8], r: 0.5, name: 'Les fioles de rosée', verb: 'Transvaser', icon: '🧪', dur: 2,
      text: "La fée a besoin d'exactement 4 gouttes de rosée pour son philtre. Elle n'a que deux fioles sans graduation : une de 5 gouttes et une de 3 gouttes.",
      game: { kind: 'jugs', a: 5, b: 3, goal: 4, unit: ['gouttes', 'gt'], names: ['la fiole de 5 gouttes', 'la fiole de 3 gouttes'] },
      done: 'Quatre gouttes tout rond : le philtre est prêt.' });
    for (let k = 0; k < 3; k++) { P(makeCylPart(X(2.2), Y(8.0), k * 0.09, 0.03, 0.06, 6, PIED, PIED), makeDomePart(X(2.2), Y(8.0), 0.03 + k * 0.09, 0.3 - k * 0.08, 0.3 - k * 0.08, 0.1, 10, 3, ['#dc2626', '#f97316', '#eab308'][k], { closeBottom: true })); }
    L.solidCirc(2.2, 8.0, 0.3);
    L.gadget({ id: 'chapeaux', x: 3.1, y: 8.0, at: [2.2, 8.0, 0.8], r: 0.5, name: 'Les chapeaux de champignon', verb: 'Empiler', icon: '🍄', dur: 2,
      text: "Trois chapeaux de champignon, du plus grand au plus petit, à porter jusqu'à la souche de droite. Un lutin ne porte qu'un chapeau à la fois, et jamais un grand sur un petit !",
      game: { kind: 'hanoi', n: 3 }, done: 'Sept voyages, pas un de plus : les lutins applaudissent.' });
    /* ---------- cinq pierres de lune à ramasser ---------- */
    [[1.2, 2.0], [6.0, 4.2], [11.0, 4.8], [9.2, 12.4], [4.4, 12.6]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'pierre' + i, group: 'pierres', first: i === 0, item: true, x, y, r: 0.45, name: i === 0 ? 'Les pierres de lune' : 'Une pierre de lune', verb: 'Ramasser', icon: '🌙',
        done: 'Cinq pierres de lune. Chacune vaut le double de la précédente : 1, 2, 4, 8, 16 écus… 31 écus en tout.' });
      fxItem(L, q, [makeBlobPart(0, 0, 0.09, 0.07, 0.06, 0.08, 7, 4, '#e0e7ff'), makeBallPart(0.02, 0, 0.13, 0.025, 5, 3, '#ffffff')]);
    });
    /* ---------- les gens de la forêt ---------- */
    L.cast(6.2, 6.0, 'Une lutine', 'lutin', "« Une fonction, c'est une machine : pour chaque nombre qui entre, un seul nombre sort. On l'appelle son image. »");
    L.cast(10.6, 9.0, 'Un vieux lutin', 'magicien', "« L'antécédent de 9 par f, c'est le nombre qu'il faut verser dans la machine pour qu'il en sorte 9. »");
    L.cast(3.9, 4.4, 'Un petit lutin', 'lutin', "« Sur un graphique, l'image se lit en hauteur. Moi, je monte sur un champignon pour mieux voir ! »");
    L.spot(7, 3.4, 0.9, '🍄', 'La forêt enchantée', 'La clairière fait 28 m de côté. Ici, tout fonctionne avec des fonctions : la machine du meunier, le puits, la harpe.');
    L.course(6.2, 1.9, 'La fée messagère', 'fee');
    L.chase(1, 9, 'Farfadet le chapardeur', { col: '#16a34a', col2: '#fde047', boast: 'J\'ai versé un nombre dans la machine. Il est ressorti plus gros. Injuste !' });
    L.spawn(7, 1.0);
    L.dress({ mix: [['fougere', 4], ['buisson', 2, '#3f9a52', '#f472b6'], ['souche', 2], ['rocher', 1, '#a8b0a0', '#8d9a8a'], ['tronc', 1], ['massif', 1, '#c084fc', '#fde047']], n: 12 });
    L.details({ step: 0.55, mix: [['champignon', 1, ['#ef4444', '#fb923c']], ['fleur', 4, ['#f472b6', '#facc15', '#c084fc', '#f8fafc']], ['touffe', 4, ['#7fc27a', '#6cb36a', '#93d08a']], ['herbier', 1, ['#5aa04f']], ['caillou', 1, ['#b8c0b0']], [null, 2, ['']]] });
    return C;
  },
  quest: {
    title: 'La baguette de la fée Ondine', piece: 'la baguette',
    intro: "Bienvenue dans la forêt enchantée ! Ici, pas de rues : des sentiers de mousse, des maisons-champignons, un grand chêne habité. L'origine du repère est dans le coin de la clairière, et 1 carreau = 2 m. Tout y marche avec des fonctions : essaie la machine à nombres du meunier !",
    steps: [
      { lvl: '4e', title: 'La fée Ondine', at: [5, 9], who: { id: 'ondine', name: 'La fée Ondine', look: 'fee', off: [-0.4, 0.3] },
        clue: "La fée Ondine t'attend près de la mare, tout près du point (5 ; 9).",
        hint: "Abscisse 5, ordonnée 9 : à droite de la mare aux nénuphars.",
        found: "« Ma baguette a disparu ! Va voir le lutin meunier : sa machine applique la fonction f(x) = 2x + 1. Son abscisse est f(3), son ordonnée est f(1). »" },
      { lvl: '3e', title: 'Le lutin meunier', at: [7, 3], who: { id: 'meunier', name: 'Le lutin meunier', look: 'lutin', off: [-0.45, 0.2] },
        clue: "Le lutin meunier. Sa machine applique f(x) = 2x + 1 : son abscisse est f(3), son ordonnée est f(1).",
        hint: "f(3) = 2 × 3 + 1 = 7 et f(1) = 2 × 1 + 1 = 3. Les défis du meunier, à la machine, t'entraînent à ce calcul.",
        found: "« Quelqu'un a utilisé ma machine cette nuit ! Il y a versé un nombre, et il en est sorti 11. Ce nombre-là est l'abscisse de sa prochaine trace. Son ordonnée est l'image de 4,5. »",
        quiz: { q: 'Par f(x) = 2x + 1, quel est l\'antécédent de 11 ?', opts: ['5', '23', '6', '4,5'], ok: 0, why: '2x + 1 = 11 donne 2x = 10, donc x = 5. (23, c\'est l\'image de 11.)' } },
      { lvl: '3e', title: 'Des paillettes dans la mousse', at: [5, 10],
        clue: "Une trace à inspecter. Son abscisse : l'antécédent de 11 par f(x) = 2x + 1. Son ordonnée : l'image de 4,5 par f.",
        hint: "2x + 1 = 11 donne x = 5. Et f(4,5) = 2 × 4,5 + 1 = 10. Les défis de la machine à nombres font retrouver ces deux résultats.",
        found: "Des paillettes d'or dans la mousse, et un mot : « Lis le grand graphique des fées : l'image de 2 par g est mon abscisse, l'antécédent de 4 est mon ordonnée. — Maître Hibou »",
        proof: [['pt', [5, 10], '(5 ; 10)']] },
      { lvl: '3e', title: 'Maître Hibou', at: [10, 8], who: { id: 'hibou', name: 'Maître Hibou', look: 'magicien', off: [0.4, -0.3] },
        clue: "Maître Hibou. Sur le grand graphique des fées : l'image de 2 par g est son abscisse, l'antécédent de 4 par g est son ordonnée.",
        hint: "Va lire le grand graphique. Image de 2 : on part de 2 en bas, on monte jusqu'à la droite, on lit 10. Antécédent de 4 : on part de la hauteur 4, on rejoint la droite, on descend lire 8.",
        found: "« Hou, hou ! J'ai vu filer un farfadet, la baguette sous le bras. La brodeuse sait où il se cache. Son abscisse à elle : la solution de 2x + 1 = 17. Son ordonnée : l'image de 2 par f(x) = 2x + 1. »",
        quiz: { q: 'Sur un graphique, comment lit-on l\'image de 2 ?', opts: ['On part de 2 sur l\'axe horizontal, on rejoint la courbe, on lit la hauteur', 'On part de 2 sur l\'axe vertical, on rejoint la courbe, on lit en bas', 'On lit le point le plus haut de la courbe', 'On compte 2 carreaux en diagonale'], ok: 0, why: 'L\'image se lit sur l\'axe vertical : on part du nombre sur l\'axe horizontal. Partir de l\'axe vertical, c\'est chercher un antécédent.' } },
      { lvl: '3e', title: 'Le chat de la brodeuse', at: [8, 5], who: { id: 'livr', name: 'La brodeuse', look: 'lutin', off: [-0.45, 0.2] },
        deliver: { item: { name: 'le chat de la brodeuse', kind: 'cat', col: '#f97316', col2: '#fff7ed' }, spots: [[13, 7], [13, 8], [13, 5]],
          wrong: p => `« Ce n'est pas Pelote ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien : son abscisse est l'image de 6 par f(x) = 2x + 1, son ordonnée est l'antécédent de 15. »` },
        clue: "La brodeuse : son abscisse est la solution de 2x + 1 = 17, son ordonnée est l'image de 2 par f(x) = 2x + 1. Elle a perdu son chat : il est au point dont l'abscisse est l'image de 6 par f, et l'ordonnée l'antécédent de 15 par f. Trois chats se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "La brodeuse : 2x = 16, donc x = 8 ; f(2) = 5. Elle est en (8 ; 5). Son chat : f(6) = 2 × 6 + 1 = 13 ; et 2x + 1 = 15 donne 2x = 14, x = 7. Il est en (13 ; 7).",
        found: "« Pelote ! » Il était en (13 ; 7). « Merci ! Le farfadet se cache là où 3x − 4 = 2x + 8 pour l'abscisse ; son ordonnée est l'image de 6 par la fonction k(x) = x² − 30. »",
        proof: [['pt', [8, 5], ''], ['pt', [13, 7], 'le bon']] },
      { lvl: '3e', title: 'Le voleur', at: [12, 6], who: { id: 'farfadetfilou', ...THIEF('Le Farfadet Filou', '#16a34a', '#fde047'), off: [0.4, 0.4] },
        clue: "Le voleur. Son abscisse : la solution de 3x − 4 = 2x + 8. Son ordonnée : l'image de 6 par k(x) = x² − 30.",
        hint: "3x − 4 = 2x + 8 : on enlève 2x des deux côtés, x − 4 = 8, donc x = 12. Et k(6) = 6² − 30 = 36 − 30 = 6.",
        found: "Le Farfadet Filou, la baguette à la main ! « Je voulais juste transformer mes 3 noisettes en 7, comme la machine… Mais la baguette ne sait faire que des étincelles. Tiens, reprends-la. »",
        proof: [['pt', [12, 6], '(12 ; 6)']] }
    ]
  }
};
