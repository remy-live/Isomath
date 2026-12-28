/* Le monde miroir — un jardin coupé en deux par une immense glace, dressée sur la droite d'abscisse 7. À gauche, le vrai jardin ; à droite, son reflet, violet et bleu (L.miroir).
   Le détective a lui aussi son reflet, qui fait tout ce qu'il fait (C.miroir, render/actors.js) : ce qui n'existe que dans le miroir, c'est ce reflet qui l'atteint. On se place donc au point symétrique (6e : symétrie axiale).
   Une porte s'ouvre dans la glace : au dernier point, on passe de l'autre côté.
   Repère : origine dans le coin, 1 carreau = 1 m, coordonnées de 0 à 14.
   Manipulations : la porte du miroir (abscisse d'un reflet), l'horloge vue dans la glace, les axes de symétrie, le kaléidoscope, la balançoire, le billard et la moitié qui manque (deux livres de la bibliothèque), les étoiles à faire prendre par son reflet. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU, tourneTeinte } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { gadgetU } from '../game/gadgets.js';
import { curStep } from '../game/investigation.js';
import { finalizePart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizY, makeCylPart, makeDomePart, makeRodPart, makeRotZBox } from '../geom/primitives.js';
import { pushPet } from '../render/actors.js';
import { fxMove, fxRise, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const GLACE = 7, HERBE = '#8ecb74', HERBE2 = '#c6aef0', SABLE = '#f0e2bf', SABLE2 = '#b9d6f7', OR = '#e0b040', BOIS = '#8a5a33', VERRE = '#cfeafe', H = 1.3;
const autre = x => 2 * GLACE - x;   /* l'abscisse du reflet */
/* une étoile à cinq branches, debout : deux faces, et sa tranche */
const POINTES = Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5, r = k % 2 ? 0.095 : 0.22; return [Math.sin(a) * r, Math.cos(a) * r]; });
const ETOILE = finalizePart([1, -1].map(g => ({ verts: POINTES.map(([x, z]) => [x, g * 0.035, z]), color: '#fde047', concave: true })).concat(POINTES.map(([x, z], k) => { const [u, v] = POINTES[(k + 1) % 10]; return { verts: [[x, -0.035, z], [u, -0.035, v], [u, 0.035, v], [x, 0.035, z]], color: '#f59e0b' }; })), { center: [0, 0, 0] });
const VIOLET = c => tourneTeinte(c, 165, 0.12);
const VOLEUR = THIEF('Otto le Renard', '#ea580c', '#fff7ed');

export default {
  id: 'miroir',
  label: 'Le monde miroir', icon: '🦋', meta: 'une glace sur la droite d\'abscisse 7 • ton reflet te suit', yaw: 1.0, pitch: 0.86, zoom: 1.5, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('miroir', { half: 7, origin: 'coin', ground: HERBE, bg: '#dcd2f4', seed: 1213, walkers: 0 });
    const X = L.X, Y = L.Y, P = (...parts) => C.parts.push(...parts);
    /* ---------- le sol des deux jardins : l'herbe, les allées, le bassin ---------- */
    L.rect(GLACE, 0, 14, 14, HERBE2);
    const ALLEES = [[[[3, 0.3], [3, 12.9]], 0.62], [[[3, 7], [6.95, 7]], 0.62], [[[3, 2], [1.2, 1.2]], 0.42], [[[3, 11], [5.4, 11]], 0.42], [[[3, 4], [5.3, 3.5]], 0.42]];
    for (const [pts, w] of ALLEES) { L.path(pts, w, SABLE); L.path(pts.map(([x, y]) => [autre(x), y]), w, SABLE2); }
    L.pond(0.75, 5.6, 0.55, 0.75, '#6cc4ea'); L.pond(autre(0.75), 5.6, 0.55, 0.75, '#e58bd0');
    /* ---------- le vrai jardin (abscisses de 0 à 7) : tout ce qui suit aura son reflet ---------- */
    const arbre = (x, y, s, col) => { P(makeCylPart(X(x), Y(y), 0, 0.08 * s, 0.5 * s, 8, BOIS, BOIS, { smooth: true }), makeBallPart(X(x), Y(y), 0.82 * s, 0.4 * s, 11, 7, col), makeBallPart(X(x + 0.2 * s), Y(y - 0.16 * s), 0.64 * s, 0.25 * s, 9, 6, col)); L.solidCirc(x, y, 0.15 * s); };
    for (const [x, y, s, c] of [[0.6, 0.6, 1, '#4f9f4a'], [6.2, 0.8, 1.15, '#3f8f4d'], [0.5, 9.0, 0.9, '#5aa84f'], [4.0, 13.4, 1.1, '#4f9f4a'], [6.4, 9.3, 1, '#3f8f4d'], [4.1, 5.0, 0.8, '#5aa84f']]) arbre(x, y, s, c);
    const champi = (x, y, teinte = c => c) => { P(makeCylPart(X(x), Y(y), 0, 0.12, 0.42, 10, teinte('#fff7e6'), teinte('#fff7e6'), { smooth: true }), makeDomePart(X(x), Y(y), 0.36, 0.42, 0.42, 0.36, 14, 5, teinte('#dc2626'), { closeBottom: true, smooth: true }), ...[[0.22, 0, 0.58], [-0.18, 0.16, 0.6], [-0.06, -0.26, 0.56], [0.02, 0.02, 0.71]].map(([a, b, z]) => makeBlobPart(X(x + a), Y(y + b), z, 0.07, 0.07, 0.03, 7, 3, '#ffffff'))); L.solidCirc(x, y, 0.2); };
    champi(1, 8); champi(6, 5);
    /* des buis taillés en boules et en cônes le long de l'allée */
    for (const [x, y, k] of [[2.3, 0.7, 0], [3.7, 0.7, 0], [2.4, 6.2, 1], [3.7, 6.2, 1], [2.4, 7.8, 1], [3.7, 7.8, 1], [2.3, 12.4, 0], [3.7, 12.4, 0]]) { L.cyl(x, y, 0.17, 0.18, '#b45f3a', { n: 10, top: '#6b4a34' }); P(k ? makeConePart(X(x), Y(y), 0.18, 0.2, 0.62, 12, '#2f7d4f', { smooth: true, closeBottom: true }) : makeBallPart(X(x), Y(y), 0.38, 0.23, 12, 8, '#2f7d4f')); }
    /* la maison de la Dame de verre : des murs clairs, un toit à quatre pentes, une porte ronde, deux fenêtres */
    const [mx, my] = [5.35, 13.05];
    L.box(mx, my, 1.5, 1.1, 0.8, '#fdf3e1', { top: '#fdf3e1' }); P(makeConePart(X(mx), Y(my), 0.8, 1.12, 0.75, 4, '#c2410c', { closeBottom: true }), makeCylPart(X(mx + 0.4), Y(my + 0.2), 1.05, 0.09, 0.5, 8, '#a8a29e', '#57534e', { smooth: true }), makeBlobPart(X(mx), Y(my - 0.55), 0.3, 0.17, 0.05, 0.3, 12, 5, '#7c2d12'), ...[-0.48, 0.48].map(d => makeBlobPart(X(mx + d), Y(my - 0.55), 0.48, 0.13, 0.04, 0.13, 12, 5, '#fde68a')));
    /* la tour de l'horloge : le cadran regarde l'allée ; aiguilles à 4 h */
    const [hx, hy] = [0.95, 10.4];
    L.box(hx, hy, 0.62, 0.62, 1.5, '#e8dcc4', { top: '#c9a66b' }); L.box(hx, hy, 0.74, 0.74, 0.12, '#c9a66b', { z: 1.5, ghost: true }); P(makeConePart(X(hx), Y(hy), 1.62, 0.5, 0.55, 4, '#2563eb', { closeBottom: true }), makeBallPart(X(hx), Y(hy), 2.2, 0.06, 8, 5, OR));
    { const zc = 1.12, y = hy - 0.32; P(makeCylHorizY(X(hx), Y(y), zc, 0.26, 0.05, 24, OR, OR), makeCylHorizY(X(hx), Y(y - 0.02), zc, 0.22, 0.05, 24, '#fffdf5', '#fffdf5'), ...Array.from({ length: 12 }, (_, k) => makeBallPart(X(hx + Math.sin(k * TAU / 12) * 0.18), Y(y - 0.05), zc + Math.cos(k * TAU / 12) * 0.18, k % 3 ? 0.012 : 0.02, 5, 3, '#1f2937')));
      for (const [h, l, r] of [[4 / 12, 0.11, 0.016], [0, 0.17, 0.011]]) P(makeRodPart([X(hx), Y(y - 0.055), zc], [X(hx + Math.sin(h * TAU) * l), Y(y - 0.055), zc + Math.cos(h * TAU) * l], r, '#1f2937')); }
    /* le billard, dehors, sur quatre pieds tournés */
    const [bx, by] = [1.2, 2.55];
    L.box(bx, by, 1.5, 0.84, 0.1, '#7c4a24', { z: 0.36, ghost: true, top: '#7c4a24' }); L.box(bx, by, 1.32, 0.66, 0.012, '#1f8a5b', { z: 0.46, ghost: true }); L.solidRect(bx, by, 1.5, 0.84);
    for (const [a, b] of [[-0.66, -0.34], [0.66, -0.34], [-0.66, 0.34], [0.66, 0.34]]) P(makeCylPart(X(bx + a), Y(by + b), 0, 0.055, 0.37, 9, '#5b3a1e', '#5b3a1e', { smooth: true }));
    P(makeBallPart(X(bx - 0.35), Y(by - 0.12), 0.51, 0.045, 9, 6, '#ffffff'), makeBallPart(X(bx + 0.42), Y(by + 0.14), 0.51, 0.045, 9, 6, '#dc2626'), makeBallPart(X(bx + 0.08), Y(by + 0.2), 0.51, 0.045, 9, 6, '#1f2937'), makeRodPart([X(bx - 0.75), Y(by - 0.3), 0.56], [X(bx - 0.42), Y(by - 0.15), 0.52], 0.014, '#e6c48f'));
    /* le chevalet du peintre : la moitié d'un papillon */
    const [cx, cy] = [5.7, 2.3];
    for (const d of [-0.28, 0.28]) L.rod([cx + d, cy, 0], [cx + d * 0.5, cy + 0.12, 1.15], 0.02, BOIS); L.rod([cx, cy + 0.4, 0], [cx, cy + 0.12, 1.1], 0.02, BOIS); L.box(cx, cy + 0.03, 0.74, 0.04, 0.6, '#fffdf7', { z: 0.42, ghost: true }); L.solidRect(cx, cy + 0.1, 0.8, 0.4);
    P(makeBlobPart(X(cx - 0.15), Y(cy), 0.82, 0.13, 0.015, 0.12, 10, 4, '#9333ea'), makeBlobPart(X(cx - 0.12), Y(cy), 0.6, 0.09, 0.015, 0.08, 10, 4, '#f59e0b'), makeBoxPart(X(cx) - 0.006, Y(cy) - 0.01, 0.44, 0.012, 0.012, 0.56, '#dc2626', '#dc2626', { includeBottom: true }));
    /* le portique de la balançoire */
    const [sx, sy] = [5.0, 8.75], PIVOT = 1.45, CORDE = 1.12;
    for (const s of [-1, 1]) for (const d of [-0.3, 0.3]) L.rod([sx + d, sy + s * 0.5, 0], [sx, sy + s * 0.46, PIVOT], 0.028, BOIS); L.rod([sx, sy - 0.56, PIVOT], [sx, sy + 0.56, PIVOT], 0.03, BOIS); for (const s of [-1, 1]) L.solidRect(sx, sy + s * 0.5, 0.66, 0.08); L.solidCirc(sx, sy, 0.2);
    /* le kaléidoscope : une longue-vue dorée sur son trépied */
    const [kx, ky] = [5.85, 3.75];
    P(...[0, 1, 2].map(k => makeRodPart([X(kx), Y(ky), 0.5], [X(kx + Math.cos(k * 2.094) * 0.24), Y(ky + Math.sin(k * 2.094) * 0.24), 0], 0.018, BOIS)), makeRodPart([X(kx - 0.28), Y(ky), 0.5], [X(kx + 0.3), Y(ky), 0.72], 0.085, OR, { sides: 14 }), makeRodPart([X(kx + 0.28), Y(ky), 0.713], [X(kx + 0.36), Y(ky), 0.744], 0.1, '#7c3aed', { sides: 14 })); L.solidCirc(kx, ky, 0.24);
    /* la feuille pliée : un grand carré, un rectangle et un triangle de papier sur une table de pierre */
    const [tx, ty] = [1.1, 13.0];
    L.cyl(tx, ty, 0.46, 0.4, '#d6d3d1', { n: 16, top: '#f5f5f4' }); P(makeRotZBox(X(tx - 0.16), Y(ty + 0.1), 0.4, 0.24, 0.24, 0.012, 0.4, '#38bdf8', '#7dd3fc'), makeRotZBox(X(tx + 0.18), Y(ty + 0.12), 0.4, 0.3, 0.15, 0.012, -0.3, '#f472b6', '#f9a8d4'), makeCylPart(X(tx + 0.02), Y(ty - 0.2), 0.4, 0.15, 0.012, 3, '#facc15', '#fde047'));
    /* ---------- les manipulations ---------- */
    const horloge = L.gadget({ id: 'horloge', x: 1.95, y: 9.7, at: [hx, hy, 2.0], r: 0.5, name: 'L\'horloge du jardin', verb: 'Regarder', icon: '⏰', dur: 1.5,
      text: 'L\'horloge du jardin. Dans un miroir, la droite et la gauche sont échangées : les aiguilles aussi.',
      ask: [{ q: 'Il est 4 h. Dans le miroir, quelle heure l\'horloge semble-t-elle marquer ?', answer: 8, hint: 'Le 4 est à droite du 12, à 4 heures. Son reflet est à gauche du 12, à 4 heures aussi : 12 − 4.' }, { q: 'Dans le miroir, une horloge semble marquer 10 h. Quelle heure est-il vraiment ?', answer: 2, hint: '10 h est à gauche du 12, à 2 heures. Dans la réalité, c\'est à droite, à 2 heures du 12.' }], again: 'L\'heure et son reflet font toujours 12 à elles deux.' });
    fxSpray(L, horloge, hx, hy, 1.9, 10, ['#fde68a', '#ffffff'], 0.5, 0.35, { size: 0.035 });
    const papier = L.gadget({ id: 'axes', x: 1.75, y: 12.35, at: [tx, ty, 0.9], r: 0.5, name: 'Les feuilles pliées', verb: 'Plier', icon: '📄', dur: 1.6,
      text: 'Trois feuilles à plier. Un pli est un axe de symétrie quand les deux moitiés tombent exactement l\'une sur l\'autre.',
      ask: [{ q: 'Combien d\'axes de symétrie a un carré ?', answer: 4, hint: 'Deux plis passent par les milieux des côtés, deux autres par les coins.' }, { q: 'Et un rectangle qui n\'est pas un carré ?', answer: 2, hint: 'Les plis qui passent par les coins ne marchent pas : essaie avec une feuille de cahier.' }, { q: 'Et un triangle équilatéral ?', answer: 3, hint: 'Un pli par sommet.' }], again: 'Carré : 4 axes. Rectangle : 2. Triangle équilatéral : 3.' });
    fxRise(L, papier, tx, ty, 0.45, 8, ['#7dd3fc', '#f9a8d4', '#fde047'], 0.8, { size: 0.05, spread: 0.3, rate: 0.6 });
    const kaleido = L.gadget({ id: 'kaleidoscope', x: 5.0, y: 3.75, at: [kx, ky, 1.0], r: 0.5, name: 'Le kaléidoscope', verb: 'Regarder dans', icon: '🔭', dur: 3,
      text: 'Un kaléidoscope : deux miroirs qui se touchent, et une perle entre les deux. On voit la perle et ses reflets, tout autour, à égale distance les uns des autres.',
      ask: { q: 'Les deux miroirs font un angle de 60°. Un tour complet fait 360°. Combien de perles voit-on en tout ?', answer: 6, hint: 'Une perle par morceau de 60° : combien de fois 60 dans 360 ?' }, again: 'Un quart de tour, et tout le dessin change.' });
    for (let k = 0; k < 6; k++) L.anim([makeConePart(0, 0, 0, 0.07, 0.03, 4, ['#f472b6', '#38bdf8', '#facc15', '#4ade80', '#a78bfa', '#fb923c'][k], { closeBottom: true })], t => { const u = gadgetU(kaleido); return u <= 0 || u >= 1 ? M4.T(0, 0, -9) : M4.mul(M4.T(X(kx), Y(ky), 1.25), M4.RZ(k * TAU / 6 + t * 0.8), M4.T(0.34 * Math.sin(Math.PI * u), 0, 0), M4.S(1.4 * Math.sin(Math.PI * u) + 0.001)); });
    /* la balançoire : on s'approche du miroir, le reflet aussi */
    const angle = u => 0.75 * Math.sin(u * 6 * TAU) * Math.min(1, 8 * u, 8 * (1 - u)), siege = u => [sx + CORDE * Math.sin(angle(u)), PIVOT - CORDE * Math.cos(angle(u))];
    const bal = L.gadget({ id: 'balancoire', x: 4.0, y: 8.75, at: [sx, sy, 1.7], r: 0.5, name: 'La balançoire', verb: 'Se balancer sur', icon: '🎠', dur: 9,
      text: 'La balançoire du jardin. Quand tu t\'approches du miroir, ton reflet s\'approche aussi : vous êtes toujours à la même distance de la glace.', ask: { q: 'Tu es à 3 m du miroir. À combien de mètres de ton reflet es-tu ?', answer: 6, hint: '3 m jusqu\'au miroir, et encore 3 m de l\'autre côté.' },
      ride: { dur: 9, ease: false, pose: 'hang', at: u => { const k = Math.min(1, u / 0.12, (1 - u) / 0.12), v = Math.max(0, Math.min(1, (u - 0.12) / 0.76)), [x, z] = siege(v); return [X(4.0 + (x - 4.0) * k), Y(sy), (z + 0.03) * k, 0]; } }, landed: 'À chaque élan, ton reflet s\'est approché en même temps que toi !' });
    const assise = [makeBoxPart(-0.09, -0.22, 0, 0.18, 0.44, 0.03, '#b91c1c', '#dc2626', { includeBottom: true }), ...[-1, 1].map(s => makeRodPart([0, s * 0.2, 0.03], [0, s * 0.2, CORDE], 0.009, '#57534e'))], balance = () => { const u = gadgetU(bal), a = u <= 0.12 || u >= 0.88 ? 0 : angle((u - 0.12) / 0.76); return M4.mul(M4.T(X(sx), Y(sy), PIVOT), M4.RY(-a), M4.T(0, 0, -CORDE)); };
    L.anim(assise, balance);
    L.gadget({ id: 'billard', x: 2.35, y: 2.75, at: [bx, by, 0.9], r: 0.5, name: 'Le billard', verb: 'Jouer au', icon: '🎱', dur: 0.6, livre: 'billard',
      text: 'Un billard en plein air. Une bande renvoie la bille comme un miroir renvoie la lumière : la perpendiculaire à la bande est la bissectrice de l\'angle.' });
    L.gadget({ id: 'chevalet', x: 5.0, y: 1.6, at: [cx, cy, 1.4], r: 0.5, name: 'Le tableau à finir', verb: 'Compléter', icon: '🎨', dur: 0.6, livre: 'symetrie',
      text: 'Le peintre n\'a dessiné que la moitié de ses tableaux. À toi de peindre le reflet.' });
    /* ---------- les gens du jardin ---------- */
    L.cast(4.3, 6.6, 'Une jumelle', 'jumelle', '« Je suis droitière. Dans le miroir, la fille qui me ressemble écrit de la main gauche ! »');
    L.cast(3.8, 11.6, 'Un photographe', 'vacancier', '« Sur la photo de mon reflet, tout est à l\'envers, même le nom de ma boutique. »');
    L.spot(3, 1.4, 0.9, '🦋', 'Le monde miroir', 'Tout ce qui est à gauche a son reflet à droite. Ton reflet marche avec toi : place-toi bien, et il atteindra ce que toi, tu ne peux pas toucher.');
    L.spawn(3, 0.7); C.wander = C.wander.filter(q => q.x < X(GLACE - 0.6));   /* les habitants vivent du côté réel */
    L.dress({ mix: [['buisson', 3, '#4f9a4a', '#f472b6'], ['massif', 2], ['rocher', 1]], n: 5, keep: x => x < 6.2 });
    L.details({ step: 0.55, on: [HERBE2], keep: x => x < 6.6, mix: [['fleur', 3, ['#f472b6', '#facc15', '#ffffff']], ['touffe', 4, ['#6aa85a', '#7bb865']], ['caillou', 1, ['#cbd5c0']], [null, 4, ['']]] });
    /* ---------- le miroir ---------- */
    L.miroir(GLACE, VIOLET); champi(11, 10, VIOLET);   /* un champignon de trop, posé dans le miroir par le voleur */
    for (const [y0, y1] of [[0, 6.4], [7.6, 14]]) {
      L.box(GLACE, (y0 + y1) / 2, 0.05, y1 - y0, H, VERRE, { alpha: 0.3 }); L.box(GLACE, (y0 + y1) / 2, 0.12, y1 - y0, 0.08, OR, { ghost: true }); L.box(GLACE, (y0 + y1) / 2, 0.12, y1 - y0, 0.07, OR, { z: H, ghost: true });
      for (let k = 0; k <= 3; k++) { const y = y0 + (y1 - y0) * k / 3; L.box(GLACE, y, 0.13, 0.13, H + 0.16, OR, { ghost: true }); P(makeBallPart(X(GLACE), Y(y), H + 0.23, 0.1, 10, 7, '#f3d27a')); }
    }
    for (const y of [6.4, 7.6]) L.box(GLACE, y, 0.2, 0.2, 1.75, OR, { ghost: true }); L.box(GLACE, 7, 0.22, 1.4, 0.16, OR, { z: 1.75, ghost: true }); P(makeDomePart(X(GLACE), Y(7), 1.91, 0.16, 0.62, 0.34, 14, 5, '#f3d27a', { closeBottom: true }), makeBallPart(X(GLACE), Y(7), 2.3, 0.1, 10, 7, '#7c3aed'));
    for (let k = 0; k < 9; k++) L.anim([makeBallPart(0, 0, 0, 0.028, 6, 4, k % 2 ? '#ffffff' : '#fde68a')], t => { const u = (t * 0.07 + k * 0.618) % 1; return M4.mul(M4.T(X(GLACE), Y(14 * u), 0.7 + 0.5 * Math.sin(t * 1.1 + k * 2)), M4.S(0.4 + 0.6 * Math.abs(Math.sin(t * 2.3 + k)))); });   /* des éclats de lumière courent le long de la glace */
    L.poi('La maison de la Dame de verre', mx, my, 1.9, 'La maison de la Dame de verre. Dans le miroir, sa cheminée passe de l\'autre côté du toit.');
    L.poi('Le bassin', 0.75, 5.6, 0.5, 'Le bassin du jardin. L\'eau aussi est un miroir : penche-toi, et tu verras le ciel en bas.');
    L.poi('Le grand miroir', GLACE, 4, H + 0.3, 'Le grand miroir est dressé sur la droite d\'abscisse 7. Un point et son reflet sont à la même distance du miroir, chacun de son côté.');
    /* ---------- ce qui n'a pas de reflet : la porte, les étoiles, le portier ---------- */
    const passage = L.gate(GLACE, 7, 0.3, 1.1);
    const porte = L.gadget({ id: 'porte', x: 6.1, y: 7, at: [GLACE, 7, 1.5], r: 0.55, name: 'La porte du miroir', verb: 'Ouvrir', icon: '🚪', dur: 2, gate: passage,
      text: 'La porte du miroir. Elle s\'ouvre à qui sait trouver un reflet. Le miroir est sur la droite d\'abscisse 7.',
      ask: { q: 'Un point a pour abscisse 4. Quelle est l\'abscisse de son reflet ?', answer: 10, hint: 'De 4 à 7, il y a 3 carreaux. Le reflet est 3 carreaux plus loin, de l\'autre côté : 7 + 3.' }, again: 'La glace s\'ouvre comme de l\'eau : tu peux passer.' });
    fxMove(L, porte, [makeBoxPart(-0.03, -0.5, 0, 0.06, 1.0, 1.7, '#a5d8ff', '#a5d8ff', { alpha: 0.5 })], GLACE, 7, 0, u => M4.S(1, 1, passage.open ? 0.001 : 1 - 0.999 * u));
    /* les étoiles : elles n'existent que dans le miroir ; c'est le reflet du détective qui les prend */
    [[4, 1], [1, 4], [4, 10], [6, 11], [2, 12]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'etoile' + i, group: 'etoiles', first: i === 0, item: true, x, y, at: [autre(x), y, 0.95], r: 0.45, loin: 'Cette étoile n\'existe que dans le miroir. Place-toi pour que ton reflet la touche.', name: i === 0 ? 'Les étoiles du miroir' : 'Une étoile du miroir', verb: 'Faire prendre par ton reflet', icon: '⭐', done: 'Ton reflet a pris les cinq étoiles. Pour chacune, tu étais aussi loin du miroir que lui.' });
      L.anim([ETOILE], t => (q.taken ? M4.T(0, 0, -9) : M4.mul(M4.T(X(autre(x)), Y(y), 0.36 + 0.05 * Math.sin(t * 2.4 + x)), M4.RZ(t * 0.9 + x))));
      L.glow(autre(x), y, 0.3, 0.7, '255,220,90', () => (q.taken ? 0 : 0.7));
    });
    L.cast(10.4, 7.9, 'Le portier du miroir', 'liftier', '« Bienvenue de l\'autre côté ! Regarde bien : maintenant, c\'est à gauche que marche ton reflet. »');
    /* Otto se cache derrière le miroir. Tant qu'on ne l'a pas trouvé, on ne voit que son reflet, du côté du détective. */
    C.draw = (I, t) => { const st = curStep(); if (!st || !st.reflet) return; const n = I.length; pushPet(I, { ...VOLEUR, x: X(st.at[0]), y: Y(st.at[1]), z: 0, yaw: Math.PI / 2 - 0.6, seed: 2 }, t); for (let i = n; i < I.length; i++) I[i].reflet = 'seul'; };
    return C;
  },
  quest: {
    title: 'Le reflet volé', piece: 'le reflet du Compas',
    intro: 'Le Compas d\'Or n\'a plus de reflet ! Ici, tout ce qui est devant le miroir a son double derrière.',
    steps: [
      { lvl: '6e', title: 'La Dame de verre', at: [3, 2], who: { id: 'damedeverre', name: 'La Dame de verre', look: 'fee', off: [0.45, 0.3] },
        clue: 'La Dame de verre t\'attend dans l\'allée, au point (3 ; 2).',
        hint: 'Abscisse 3, ordonnée 2 : tout droit depuis l\'entrée.',
        found: '« Regarde de l\'autre côté : ton reflet fait tout comme toi. Il va t\'aider. »' },
      { lvl: '6e', title: 'Ton reflet', at: [2, 4], diagnose: p => (p[0] === 12 ? 'C\'est ton reflet qui doit être là, pas toi.' : p[1] === 4 && p[0] !== 2 ? 'Compte les carreaux entre le miroir et le point (12 ; 4). Tu dois être aussi loin du miroir.' : null),
        clue: 'Place-toi pour que ton reflet soit au point (12 ; 4).',
        hint: 'De 7 à 12, il y a 5 carreaux. Mets-toi à 5 carreaux du miroir, de ton côté : 7 − 5.',
        trace: 'mot', found: 'Ton reflet ramasse un papier : « Un champignon s\'est trompé de place. »',
        proof: [['pt', [2, 4], 'toi'], ['pt', [12, 4], 'ton reflet'], ['seg', [2, 4], [12, 4], 1], ['axis', [7, 0], [7, 14]]] },
      { lvl: '6e', title: 'Le champignon de trop', at: [3, 10], diagnose: p => ((p[0] === 1 && p[1] === 8) || (p[0] === 6 && p[1] === 5) ? 'Ce champignon-là a bien son reflet, en face. Cherche celui du miroir qui est tout seul.' : null),
        clue: 'Dans le miroir, un gros champignon n\'a pas de vrai champignon en face. Va au point où il manque.',
        hint: 'Dans le miroir, les champignons sont en (8 ; 5), (13 ; 8) et (11 ; 10). Lequel n\'a rien en face, de ton côté ?',
        trace: 'pattes:#ea580c', found: 'Des poils roux ! Le voleur a posé un faux reflet pour te tromper.',
        proof: [['pt', [3, 10], 'il manque ici'], ['pt', [11, 10], ''], ['seg', [3, 10], [11, 10], 1], ['axis', [7, 0], [7, 14]]] },
      { lvl: '6e', title: 'L\'horloger', at: [2, 11], who: { id: 'horloger', name: 'L\'horloger', look: 'grandpere', off: [-0.4, 0.35] },
        clue: 'L\'horloger est à 5 carreaux du miroir, du même côté que toi. Ordonnée : 11.',
        hint: 'Le miroir est sur la droite d\'abscisse 7. Recule de 5 carreaux : 7 − 5.',
        found: '« Un renard est passé. Dans le miroir, mon horloge semblait marquer 9 h. »',
        quiz: { q: 'Dans le miroir, l\'horloge semble marquer 9 h. Quelle heure est-il vraiment ?', opts: ['9 h', '3 h', '6 h', '12 h'], ok: 1, why: 'Le miroir échange la droite et la gauche : l\'aiguille qui semble pointer vers le 9 pointe en réalité vers le 3.' },
        proof: [['pt', [2, 11], '(2 ; 11)'], ['seg', [2, 11], [7, 11], 1], ['axis', [7, 0], [7, 14]]] },
      { lvl: '6e', title: 'Le chat de la jumelle', at: [5, 11], who: { id: 'livr', name: 'L\'autre jumelle', look: 'jumelle', off: [0.4, 0.4] },
        deliver: { item: { name: 'le chat de la jumelle', kind: 'cat', col: '#f8fafc', col2: '#94a3b8' }, spots: [[5, 6], [2, 6], [4, 4]],
          wrong: p => `« Ce n'est pas mon chat ! Celui-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}), et son reflet en (${fmtCoord(14 - p[0])} ; ${fmtCoord(p[1])}). »` },
        clue: 'Le reflet du bon chat est en (9 ; 6). Trouve le vrai chat, puis ramène-le en (5 ; 11).',
        hint: 'Le reflet est à 2 carreaux du miroir. Le vrai chat aussi, de ton côté : 7 − 2.',
        found: '« Merci ! Le renard a passé la porte du miroir. On ne voit plus que son reflet. »',
        proof: [['pt', [5, 6], 'le bon'], ['pt', [9, 6], 'son reflet'], ['seg', [5, 6], [9, 6], 1], ['axis', [7, 0], [7, 14]]] },
      { lvl: '6e', title: 'De l\'autre côté', at: [12, 9], reflet: true, who: { id: 'otto', ...VOLEUR, off: [0.35, 0.35] }, diagnose: p => (p[0] === 2 && p[1] === 9 ? 'Ici, il n\'y a que son reflet. Le vrai renard est derrière le miroir, juste en face.' : null),
        clue: 'Le reflet d\'Otto est en (2 ; 9). Lui se cache derrière le miroir : passe par la porte, et trouve-le.',
        hint: 'La porte est au point (7 ; 7). Le reflet est à 5 carreaux du miroir : Otto aussi, de l\'autre côté. 7 + 5.',
        found: 'Otto le Renard ! « Mon nom se lit pareil dans les deux sens, même dans un miroir. Tiens, ton reflet ! »',
        proof: [['pt', [12, 9], 'Otto'], ['pt', [2, 9], 'son reflet'], ['seg', [2, 9], [12, 9], 1], ['axis', [7, 0], [7, 14]]] }
    ]
  }
};
