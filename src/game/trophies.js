/* Les trophées de la maison (game/maison.js) : un petit objet par enquête résolue, posé sur l'étagère du salon.
   TROPHIES : identifiant de ville → [nom, forme, couleur, seconde couleur]. Les formes sont de petits modèles d'environ 0,2 carreau, posés sur z = 0.
   Pour une nouvelle ville : une ligne ici (tests/scenarios/maison.js le vérifie), et une forme de plus dans SHAPES si besoin. */
import { TAU } from '../core/util.js';
import { makeArcBlockPart, makeBallPart, makeBlobPart, makeBoxPart, makeConePart, makeCylHorizX, makeCylHorizY, makeCylPart, makeDomePart, makeLathePart, makePyramid, makeRodPart } from '../geom/primitives.js';

const box = (x, y, z, w, d, h, c, top = c) => makeBoxPart(x - w / 2, y - d / 2, z, w, d, h, c, top, { includeBottom: z > 0 });
const cyl = (x, y, z, r, h, c, top = c, n = 10) => makeCylPart(x, y, z, r, h, n, c, top, { smooth: true, closeBottom: z > 0 });
const cone = (x, y, z, r, h, c, n = 10) => makeConePart(x, y, z, r, h, n, c, { smooth: true, closeBottom: true });
const ball = (x, y, z, r, c) => makeBallPart(x, y, z, r, 8, 5, c);
const dome = (x, y, z, rx, ry, rz, c) => makeDomePart(x, y, z, rx, ry, rz, 9, 3, c, { closeBottom: true });
const blob = (x, y, z, rx, ry, rz, c) => makeBlobPart(x, y, z, rx, ry, rz, 8, 5, c);
const rod = (a, b, r, c) => makeRodPart(a, b, r, c);
const socle = (c = '#6b4a34') => cyl(0, 0, 0, 0.08, 0.025, c, '#8a5a33');
/* un anneau debout, de rayon r, fait de n petits bâtons (roue, collier, bouée) ; cols : ses couleurs, l'une après l'autre */
const hoop = (r, z, e, cols, n = 12) => Array.from({ length: n }, (_, i) => { const p = k => [Math.cos(k / n * TAU) * r, 0, z + Math.sin(k / n * TAU) * r]; return rod(p(i), p(i + 1), e, cols[i % cols.length]); });
const wheels = (xs, d, r) => xs.flatMap(x => [-d, d].map(y => ball(x, y, r, r, '#1f2937')));

const SHAPES = {
  sac: c => [blob(0, 0, 0.07, 0.085, 0.07, 0.075, c), cyl(0, 0, 0.13, 0.03, 0.03, '#92400e'), cone(0, 0, 0.16, 0.05, 0.03, c)],
  fleurs: (c, d) => [cone(0, 0, 0, 0.03, 0.02, '#f8fafc'), ...[[-0.04, 0], [0.04, 0.01], [0, -0.03], [0, 0.04]].flatMap(([x, y], i) => [rod([0, 0, 0], [x, y, 0.15], 0.007, '#4d8a45'), ball(x * 1.2, y * 1.2, 0.17, 0.032, i % 2 ? d : c)])],
  cloche: c => [dome(0, 0, 0.03, 0.075, 0.075, 0.11, c), cyl(0, 0, 0.02, 0.088, 0.015, c), ball(0, 0, 0.02, 0.02, '#78350f'), cyl(0, 0, 0.135, 0.018, 0.04, '#78350f')],
  tableau: (c, d) => [box(0, 0, 0.01, 0.2, 0.025, 0.16, '#92400e'), box(0, -0.014, 0.025, 0.17, 0.004, 0.13, c), box(-0.03, -0.018, 0.05, 0.05, 0.004, 0.05, d), box(0.04, -0.018, 0.08, 0.04, 0.004, 0.06, d)],
  etoile: c => [socle(), ...[0, 1, 2, 3, 4].map(k => { const a = Math.PI / 2 + k * TAU / 5; return rod([0, 0, 0.12], [Math.cos(a) * 0.09, 0, 0.12 + Math.sin(a) * 0.09], 0.02, c); }), ball(0, 0, 0.12, 0.04, c)],
  tour: (c, d) => [cyl(0, 0, 0, 0.055, 0.06, c), cyl(0, 0, 0.06, 0.048, 0.05, d), cyl(0, 0, 0.11, 0.04, 0.04, c), cone(0, 0, 0.15, 0.06, 0.07, d)],
  donjon: (c, d) => [cyl(0, 0, 0, 0.065, 0.14, c), cyl(0, 0, 0.14, 0.078, 0.02, c), ...[0, 1, 2, 3, 4, 5].map(k => box(Math.cos(k * TAU / 6) * 0.062, Math.sin(k * TAU / 6) * 0.062, 0.16, 0.03, 0.03, 0.03, c)), rod([0, 0, 0.15], [0, 0, 0.25], 0.005, '#475569'), box(0.03, 0, 0.215, 0.06, 0.006, 0.035, d)],
  cadran: (c, d) => [socle(), ...hoop(0.075, 0.115, 0.013, [c]), rod([0, 0, 0.115], [0, 0, 0.18], 0.01, d), rod([0, 0, 0.115], [0, 0, 0.055], 0.008, '#e2e8f0'), ball(0, 0, 0.115, 0.014, c)],
  pont: (c, d) => [box(0, 0, 0.07, 0.24, 0.07, 0.02, c), ...[-0.08, 0, 0.08].map(x => box(x, 0, 0, 0.025, 0.06, 0.07, d)), ...[-0.03, 0.03].map(y => rod([-0.12, y, 0.12], [0.12, y, 0.12], 0.006, d))],
  de: (c, d) => [box(0, 0, 0, 0.13, 0.13, 0.13, c), ...[[-0.035, -0.035], [0, 0], [0.035, 0.035]].map(([x, y]) => cyl(x, y, 0.13, 0.013, 0.004, d)), ...[-0.03, 0.03].map(x => box(x, -0.066, 0.055, 0.022, 0.004, 0.022, d))],
  collier: (c, d) => [socle('#334155'), ...hoop(0.07, 0.11, 0.012, [c]), ball(0, -0.012, 0.035, 0.026, d)],
  tortue: (c, d) => [dome(0, 0, 0.025, 0.09, 0.075, 0.075, c), ball(0.1, 0, 0.05, 0.03, d), ...[[0.05, 0.06], [0.05, -0.06], [-0.05, 0.06], [-0.05, -0.06]].map(([x, y]) => ball(x, y, 0.02, 0.022, d))],
  marches: (c, d) => [0, 1, 2].map(k => box(-0.06 + k * 0.06, 0, 0, 0.06, 0.12, 0.045 * (k + 1), c, d)),
  pyramide: (c, d) => [box(0, 0, 0, 0.17, 0.17, 0.035, c, d), box(0, 0, 0.035, 0.12, 0.12, 0.035, c, d), makePyramid(0, 0, 0.07, 0.04, 0.04, 0.08, d)],
  immeuble: (c, d) => [box(0, 0, 0, 0.1, 0.1, 0.16, c), box(0, 0, 0.16, 0.06, 0.06, 0.05, c, d), rod([0, 0, 0.2], [0, 0, 0.26], 0.005, '#475569'), ...[0.03, 0.07, 0.11].flatMap(z => [-0.025, 0.025].map(x => box(x, -0.051, z, 0.02, 0.004, 0.02, d)))],
  granderoue: (c, d) => [rod([-0.05, 0.03, 0], [0, 0.02, 0.12], 0.009, '#475569'), rod([0.05, 0.03, 0], [0, 0.02, 0.12], 0.009, '#475569'), ...hoop(0.09, 0.13, 0.009, [c, d], 10), ...[0, 1, 2].map(k => { const a = k * Math.PI / 3; return rod([-Math.cos(a) * 0.085, 0, 0.13 - Math.sin(a) * 0.085], [Math.cos(a) * 0.085, 0, 0.13 + Math.sin(a) * 0.085], 0.005, '#cbd5e1'); })],
  livre: (c, d) => [box(0, 0, 0, 0.17, 0.12, 0.04, '#f8fafc'), box(0, 0, 0.04, 0.18, 0.13, 0.01, c), box(-0.085, 0, 0, 0.012, 0.13, 0.05, c), box(0.01, 0, 0.05, 0.08, 0.05, 0.005, d)],
  parasol: (c, d) => [socle('#e9d49a'), cyl(0, 0, 0.02, 0.008, 0.16, '#f8fafc'), cone(0, 0, 0.16, 0.11, 0.06, c, 8), ball(0, 0, 0.225, 0.014, d)],
  montagne: (c, d) => [cone(0, 0, 0, 0.1, 0.17, c, 7), cone(0, 0, 0.115, 0.036, 0.065, d, 7), cone(0.07, 0.03, 0, 0.055, 0.09, c, 6)],
  blason: (c, d) => [socle(), box(0, 0, 0.07, 0.13, 0.025, 0.11, c), cone(0, 0, 0.025, 0.001, 0.001, c, 4), box(0, 0, 0.035, 0.08, 0.025, 0.035, c), box(0, -0.015, 0.035, 0.024, 0.004, 0.145, d), box(0, -0.015, 0.11, 0.13, 0.004, 0.024, d)],
  voiture: (c, d) => [box(0, 0, 0.025, 0.2, 0.09, 0.045, c), box(-0.01, 0, 0.07, 0.1, 0.08, 0.04, d, c), ...wheels([-0.06, 0.06], 0.045, 0.025)],
  bus: (c, d) => [box(0, 0, 0.025, 0.22, 0.08, 0.1, c, '#f8fafc'), box(0, 0, 0.075, 0.2, 0.084, 0.032, d), ...wheels([-0.07, 0.07], 0.04, 0.024)],
  bigben: (c, d) => [box(0, 0, 0, 0.1, 0.1, 0.02, d), box(0, 0, 0.02, 0.06, 0.06, 0.13, c), box(0, 0, 0.15, 0.076, 0.076, 0.06, c), ...[-1, 1].flatMap(s => [makeCylHorizY(0, s * 0.039, 0.18, 0.026, 0.004, 14, d, '#fdfbf3', { smooth: true }), makeCylHorizX(s * 0.039, 0, 0.18, 0.026, 0.004, 14, d, '#fdfbf3', { smooth: true })]), makePyramid(0, 0, 0.21, 0.042, 0.042, 0.07, '#66727f')],
  guet: (c, d) => [...[-0.1, 0.1].map(x => box(x, 0, 0, 0.1, 0.09, 0.07, c)), box(0, 0, 0, 0.12, 0.12, 0.14, c), ...[-0.045, 0, 0.045].flatMap(x => [-0.05, 0.05].map(y => box(x, y, 0.14, 0.025, 0.02, 0.025, c))), cyl(0, 0, 0.14, 0.006, 0.08, '#78350f'), box(0.03, 0, 0.18, 0.05, 0.006, 0.035, d)],
  gondole: (c, d) => [blob(0, 0, 0.035, 0.13, 0.035, 0.028, c), box(-0.02, 0, 0.05, 0.1, 0.04, 0.008, '#b91c1c'), makeRodPart([0.11, 0, 0.04], [0.15, 0, 0.12], 0.008, d), makeRodPart([-0.11, 0, 0.04], [-0.145, 0, 0.09], 0.007, c), makeRodPart([-0.07, 0.02, 0.05], [-0.13, 0.07, 0.01], 0.005, '#b08968'), box(-0.08, 0, 0.055, 0.02, 0.025, 0.05, '#f8fafc'), ball(-0.08, 0, 0.12, 0.014, '#e0ac69')],
  lama: (c, d) => [blob(0, 0, 0.1, 0.075, 0.045, 0.045, c), ...[[-0.045, -0.02], [0.045, -0.02], [-0.045, 0.02], [0.045, 0.02]].map(q => cyl(q[0], q[1], 0, 0.011, 0.08, c, c, 6)), makeRodPart([0.055, 0, 0.12], [0.08, 0, 0.2], 0.02, c), blob(0.098, 0, 0.21, 0.032, 0.018, 0.018, c), ...[-1, 1].map(s => cone(0.075, s * 0.012, 0.22, 0.007, 0.03, c, 5)), box(0, 0, 0.128, 0.07, 0.094, 0.022, d), ball(-0.075, 0, 0.12, 0.016, c)],
  tajm: (c, d) => [box(0, 0, 0, 0.24, 0.2, 0.02, c), box(0, 0, 0.02, 0.12, 0.1, 0.08, c), makeBlobPart(0, 0, 0.14, 0.055, 0.055, 0.055, 12, 8, c), makeConePart(0, 0, 0.18, 0.02, 0.05, 6, d), ...[[-0.1, -0.08], [0.1, -0.08], [-0.1, 0.08], [0.1, 0.08]].flatMap(q => [cyl(q[0], q[1], 0.02, 0.011, 0.13, c), makeBallPart(q[0], q[1], 0.158, 0.015, 7, 5, d)])],
  green: (c, d) => [cyl(0, 0, 0, 0.1, 0.02, c, c, 18), cyl(0.02, 0, 0.02, 0.006, 0.19, '#f8fafc'), box(0.055, 0, 0.15, 0.07, 0.006, 0.05, d), makeBallPart(-0.045, -0.03, 0.035, 0.016, 8, 5, '#ffffff')],
  verrou: (c, d) => [makeBoxPart(-0.07, -0.035, 0.02, 0.14, 0.07, 0.11, c, c, { includeBottom: true }), makeRodPart([-0.045, 0, 0.13], [-0.045, 0, 0.19], 0.014, d), makeRodPart([0.045, 0, 0.13], [0.045, 0, 0.19], 0.014, d), makeRodPart([-0.045, 0, 0.19], [0.045, 0, 0.19], 0.014, d), makeCylHorizY(0, -0.037, 0.085, 0.018, 0.01, 8, '#1f2937', '#1f2937')],
  loco: (c, d) => [makeCylHorizX(0.03, 0, 0.075, 0.04, 0.13, 10, c, '#1f2937', { smooth: true }), box(-0.06, 0, 0.03, 0.07, 0.09, 0.12, d, '#1f2937'), cyl(0.07, 0, 0.11, 0.013, 0.05, '#1f2937'), ...wheels([-0.06, 0, 0.06], 0.04, 0.024)],
  cadeau: (c, d) => [box(0, 0, 0, 0.13, 0.13, 0.11, c), box(0, 0, 0, 0.134, 0.028, 0.112, d), box(0, 0, 0, 0.028, 0.134, 0.112, d), ball(-0.025, 0, 0.125, 0.022, d), ball(0.025, 0, 0.125, 0.022, d)],
  lion: (c, d) => [socle(), blob(-0.02, 0, 0.09, 0.07, 0.035, 0.035, c), ball(0.05, 0, 0.12, 0.045, d), ball(0.07, 0, 0.12, 0.028, c), ...[[0.03, 0.02], [0.03, -0.02], [-0.06, 0.02], [-0.06, -0.02]].map(([x, y]) => cyl(x, y, 0.025, 0.012, 0.05, c)), rod([-0.08, 0, 0.1], [-0.12, 0, 0.14], 0.006, d)],
  ballon: (c, d) => [cyl(0, 0, 0, 0.05, 0.02, '#475569'), makeBallPart(0, 0, 0.1, 0.085, 10, 6, c, { band: d })],
  tente: (c, d) => [cyl(0, 0, 0, 0.1, 0.07, c), cone(0, 0, 0.07, 0.115, 0.09, d, 8), rod([0, 0, 0.15], [0, 0, 0.21], 0.005, '#475569'), box(0.025, 0, 0.18, 0.05, 0.005, 0.028, c)],
  lanterne: (c, d) => [cyl(0, 0, 0, 0.05, 0.025, c), cyl(0, 0, 0.025, 0.035, 0.09, d), cone(0, 0, 0.115, 0.055, 0.035, c), ...hoop(0.03, 0.165, 0.005, [c], 8)],
  coupe: c => [cyl(0, 0, 0, 0.05, 0.02, '#1f2937'), cyl(0, 0, 0.02, 0.014, 0.06, c), cyl(0, 0, 0.12, 0.062, 0.05, c, '#a16207'), dome(0, 0, 0.12, 0.062, 0.062, 0.001, c), cone(0, 0, 0.079, 0.02, 0.05, c), ...[-1, 1].flatMap(s => [rod([s * 0.06, 0, 0.155], [s * 0.09, 0, 0.14], 0.007, c), rod([s * 0.09, 0, 0.14], [s * 0.05, 0, 0.115], 0.007, c)])],
  avion: (c, d) => [socle('#334155'), rod([0, 0, 0.02], [0, 0, 0.11], 0.006, '#94a3b8'), makeCylHorizX(0, 0, 0.125, 0.026, 0.19, 9, c, d, { smooth: true }), box(0.01, 0, 0.118, 0.05, 0.22, 0.008, d), box(-0.085, 0, 0.13, 0.03, 0.08, 0.007, d), box(-0.085, 0, 0.14, 0.03, 0.007, 0.05, d)],
  coffre: (c, d) => [box(0, 0, 0, 0.17, 0.11, 0.075, c), makeCylHorizX(0, 0, 0.075, 0.055, 0.17, 10, c, c, { smooth: true }), box(-0.055, 0, 0, 0.014, 0.114, 0.08, d), box(0.055, 0, 0, 0.014, 0.114, 0.08, d), box(0, -0.056, 0.05, 0.03, 0.008, 0.035, d)],
  palmier: (c, d) => [dome(0, 0, 0, 0.09, 0.09, 0.025, d), rod([0, 0, 0.01], [0.02, 0, 0.17], 0.013, '#92400e'), ...[0, 1, 2, 3, 4, 5].map(k => rod([0.02, 0, 0.17], [0.02 + Math.cos(k * TAU / 6) * 0.08, Math.sin(k * TAU / 6) * 0.08, 0.145], 0.012, c))],
  fusee: (c, d) => [cyl(0, 0, 0.03, 0.04, 0.12, c), cone(0, 0, 0.15, 0.04, 0.07, d), ...[0, 1, 2].map(k => { const a = k * TAU / 3 + 0.5; return rod([Math.cos(a) * 0.03, Math.sin(a) * 0.03, 0.06], [Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0.01], 0.012, d); }), ball(0, -0.037, 0.11, 0.015, '#38bdf8')],
  panier: (c, d) => [cyl(0, 0, 0, 0.075, 0.06, '#b08968', '#7c5a3a'), ...[[-0.03, -0.02], [0.03, -0.02], [0, 0.03], [0, 0, 0.03]].map(([x, y, z = 0]) => ball(x, y, 0.075 + z, 0.032, z ? d : c)), ...hoop(0.07, 0.07, 0.007, ['#7c5a3a'], 12).slice(0, 6)],
  topiaire: (c, d) => [cyl(0, 0, 0, 0.05, 0.05, d), cyl(0, 0, 0.05, 0.01, 0.05, '#7c5a3a'), ball(0, 0, 0.12, 0.05, c), ball(0, 0, 0.19, 0.033, c)],
  colonne: c => [box(0, 0, 0, 0.12, 0.12, 0.02, c), cyl(0, 0, 0.02, 0.036, 0.15, c, c, 12), box(0, 0, 0.17, 0.1, 0.1, 0.02, c), ...[-1, 1].map(s => makeCylHorizX(s * 0.045, 0, 0.165, 0.016, 0.02, 8, c, c, { smooth: true }))],
  chapeau: (c, d) => [cyl(0, 0, 0, 0.11, 0.012, c), cyl(0, 0, 0.012, 0.058, 0.02, d), dome(0, 0, 0.03, 0.057, 0.05, 0.06, c)],
  grappe: (c, d) => [socle(), ...[[-0.035, 0, 0.14], [0, 0.02, 0.145], [0.035, 0, 0.14], [-0.02, -0.01, 0.1], [0.02, -0.01, 0.1], [0, 0, 0.06]].map(([x, y, z]) => ball(x, y, z, 0.028, c)), rod([0, 0, 0.15], [0.01, 0, 0.2], 0.007, d), ball(0.035, 0, 0.19, 0.022, d)],
  drapeau: (c, d) => [dome(0, 0, 0, 0.09, 0.09, 0.03, d), rod([0, 0, 0.02], [0, 0, 0.23], 0.007, '#f8fafc'), box(0.045, 0, 0.165, 0.09, 0.006, 0.055, c)],
  bocal: (c, d) => [cyl(0, 0, 0, 0.055, 0.13, c, '#cbd5e1'), cyl(0, 0, 0.035, 0.057, 0.06, d), cyl(0, 0, 0.13, 0.05, 0.008, '#94a3b8')],
  trousse: (c, d) => [box(0, 0, 0, 0.17, 0.07, 0.11, c), box(0, -0.036, 0.03, 0.02, 0.004, 0.055, d), box(0, -0.036, 0.047, 0.055, 0.004, 0.02, d), ...hoop(0.03, 0.11, 0.006, ['#334155'], 10).slice(0, 5)],
  bouee: (c, d) => [...hoop(0.075, 0.095, 0.024, [c, c, d], 12)],
  masque: (c, d) => [socle(), blob(0, 0, 0.11, 0.06, 0.025, 0.08, c), ...[-0.022, 0.022].map(x => ball(x, -0.022, 0.13, 0.011, d)), rod([-0.022, -0.026, 0.08], [0, -0.026, 0.07], 0.006, d), rod([0.022, -0.026, 0.08], [0, -0.026, 0.07], 0.006, d)],
  couvreplat: c => [cyl(0, 0, 0, 0.11, 0.012, '#e2e8f0'), dome(0, 0, 0.012, 0.09, 0.09, 0.08, c), ball(0, 0, 0.1, 0.014, '#facc15')],
  bateau: (c, d) => [blob(0, 0, 0.04, 0.1, 0.04, 0.035, c), box(0, 0, 0.06, 0.14, 0.05, 0.012, c), rod([0, 0, 0.06], [0, 0, 0.23], 0.007, '#5b3a1e'), box(0.005, 0, 0.11, 0.1, 0.006, 0.08, d)],
  sousmarin: (c, d) => [socle('#334155'), blob(0, 0, 0.1, 0.11, 0.045, 0.045, c), cyl(0, 0, 0.135, 0.022, 0.035, c), rod([0.005, 0, 0.16], [0.005, 0, 0.2], 0.005, d), ...[-0.04, 0.01, 0.06].map(x => ball(x, -0.042, 0.105, 0.012, d))],
  poisson: (c, d) => [socle('#0e7490'), rod([0, 0, 0.02], [0, 0, 0.08], 0.006, '#94a3b8'), blob(0.01, 0, 0.115, 0.065, 0.025, 0.045, c), cone(-0.075, 0, 0.08, 0.03, 0.07, d, 4), ball(0.045, -0.02, 0.125, 0.009, '#0f172a')],
  fiole: (c, d) => [cone(0, 0, 0, 0.075, 0.15, c, 12), cyl(0, 0, 0.1, 0.02, 0.07, d), cyl(0, 0, 0.165, 0.027, 0.012, d)],
  vase: (c, d) => [cyl(0, 0, 0, 0.035, 0.015, d), blob(0, 0, 0.075, 0.062, 0.062, 0.065, c), cyl(0, 0, 0.13, 0.028, 0.05, c), cyl(0, 0, 0.175, 0.042, 0.012, d), cyl(0, 0, 0.07, 0.064, 0.012, d)],
  oiseau: (c, d) => [socle(), rod([0, 0, 0.02], [0, 0, 0.07], 0.007, '#7c5a3a'), blob(0, 0, 0.11, 0.045, 0.032, 0.045, c), ball(0.025, 0, 0.165, 0.028, c), cone(0.055, 0, 0.158, 0.01, 0.012, '#facc15', 5), rod([-0.03, 0, 0.09], [-0.09, 0, 0.05], 0.012, d)],
  temple: (c, d) => [box(0, 0, 0, 0.2, 0.13, 0.02, c), ...[-0.075, -0.025, 0.025, 0.075].flatMap(x => [-0.045, 0.045].map(y => cyl(x, y, 0.02, 0.01, 0.08, c, c, 6))), box(0, 0, 0.1, 0.2, 0.13, 0.015, d), makePyramid(0, 0, 0.115, 0.1, 0.065, 0.05, d)],
  totem: (c, d) => [box(0, 0, 0, 0.09, 0.08, 0.075, c), box(0, 0, 0.075, 0.1, 0.09, 0.07, d), box(0, 0, 0.145, 0.08, 0.07, 0.06, c), ...[0.045, 0.115, 0.18].flatMap(z => [-0.02, 0.02].map(x => box(x, -0.046, z, 0.016, 0.006, 0.016, '#fde047'))), box(0, 0, 0.16, 0.17, 0.02, 0.025, d)],
  engrenage: (c, d) => [socle('#334155'), ...hoop(0.06, 0.115, 0.018, [c], 10), ...Array.from({ length: 8 }, (_, k) => { const a = k * TAU / 8; return rod([Math.cos(a) * 0.065, 0, 0.115 + Math.sin(a) * 0.065], [Math.cos(a) * 0.092, 0, 0.115 + Math.sin(a) * 0.092], 0.014, c); }), ball(0, 0, 0.115, 0.022, d), rod([-0.05, 0, 0.115], [0.05, 0, 0.115], 0.01, c), rod([0, 0, 0.065], [0, 0, 0.165], 0.01, c)],
  satellite: (c, d) => [socle('#334155'), rod([0, 0, 0.02], [0, 0, 0.1], 0.006, '#94a3b8'), box(0, 0, 0.095, 0.05, 0.05, 0.05, c), ...[-1, 1].map(s => box(s * 0.075, 0, 0.115, 0.08, 0.045, 0.006, d)), cone(0, 0, 0.145, 0.03, 0.03, '#e2e8f0')],
  champignon: (c, d) => [cyl(0, 0, 0, 0.03, 0.09, '#f5f0e1'), dome(0, 0, 0.08, 0.09, 0.09, 0.075, c), ...[[0, -0.055, 0.125], [0.05, 0, 0.125], [-0.045, -0.01, 0.13], [0.01, 0, 0.154]].map(([x, y, z]) => ball(x, y, z, 0.013, d))],
  nuage: (c, d) => [socle('#93c5fd'), rod([0, 0, 0.02], [0, 0, 0.09], 0.006, '#cbd5e1'), blob(0, 0, 0.12, 0.06, 0.04, 0.045, c), blob(-0.055, 0, 0.11, 0.04, 0.035, 0.03, c), blob(0.055, 0, 0.11, 0.045, 0.035, 0.033, d)],
  sucette: (c, d) => [socle('#f9a8d4'), rod([0, 0, 0.02], [0, 0, 0.12], 0.007, '#f8fafc'), ...hoop(0.05, 0.16, 0.016, [c, d], 10), ...hoop(0.02, 0.16, 0.015, [d, c], 6)],
  coquillage: (c, d) => [socle('#e9d49a'), ...[-2, -1, 0, 1, 2].map(k => rod([0, 0, 0.04], [Math.sin(k * 0.42) * 0.1, 0, 0.04 + Math.cos(k * 0.42) * 0.11], 0.022, k % 2 ? c : d)), ball(0, -0.02, 0.05, 0.018, '#f8fafc')],
  cristal: (c, d) => [socle('#334155'), ...[0, 1, 2].map(k => { const a = k * Math.PI / 3 + Math.PI / 6; return rod([-Math.cos(a) * 0.085, 0, 0.12 - Math.sin(a) * 0.085], [Math.cos(a) * 0.085, 0, 0.12 + Math.sin(a) * 0.085], 0.01, c); }), ...Array.from({ length: 6 }, (_, k) => { const a = k * Math.PI / 3 + Math.PI / 6; return ball(Math.cos(a) * 0.085, 0, 0.12 + Math.sin(a) * 0.085, 0.017, d); })],
  robot: (c, d) => [...[-0.025, 0.025].map(x => box(x, 0, 0, 0.03, 0.035, 0.04, '#475569')), box(0, 0, 0.04, 0.1, 0.07, 0.08, c), box(0, 0, 0.125, 0.07, 0.06, 0.055, c), ...[-0.017, 0.017].map(x => ball(x, -0.031, 0.155, 0.01, d)), rod([0, 0, 0.18], [0, 0, 0.21], 0.004, '#475569'), ball(0, 0, 0.215, 0.011, d), ...[-1, 1].map(s => rod([s * 0.055, 0, 0.11], [s * 0.075, 0, 0.055], 0.01, '#475569'))],
  cle: (c, d) => [socle('#7f1d1d'), ...hoop(0.035, 0.19, 0.011, [c], 10), rod([0, 0, 0.155], [0, 0, 0.03], 0.011, c), box(0.022, 0, 0.035, 0.04, 0.014, 0.016, c), box(0.018, 0, 0.065, 0.03, 0.014, 0.016, c), box(-0.055, 0, 0.09, 0.05, 0.012, 0.075, d), rod([-0.03, 0, 0.18], [-0.055, 0, 0.165], 0.005, c)],
  eiffel: (c, d) => [...[[1, 1], [1, -1], [-1, 1], [-1, -1]].flatMap(([a, b]) => [rod([a * 0.075, b * 0.075, 0], [a * 0.036, b * 0.036, 0.075], 0.013, c), rod([a * 0.036, b * 0.036, 0.075], [a * 0.014, b * 0.014, 0.14], 0.009, c)]), box(0, 0, 0.066, 0.1, 0.1, 0.012, d), box(0, 0, 0.13, 0.05, 0.05, 0.01, d), cone(0, 0, 0.14, 0.02, 0.15, c, 4), box(0, 0, 0.262, 0.024, 0.024, 0.01, d), rod([0, 0, 0.27], [0, 0, 0.32], 0.003, d)],
  assises: (c, d) => [...Array.from({ length: 7 }, (_, k) => box(0, 0, k * 0.022, 0.17 - k * 0.024, 0.17 - k * 0.024, 0.022, k % 2 ? c : '#e3c994')), cone(0, 0, 0.154, 0.018, 0.03, d, 4)],
  liberte: (c, d) => [box(0, 0, 0, 0.13, 0.13, 0.02, '#a89f8b'), box(0, 0, 0.02, 0.085, 0.085, 0.06, '#cfc7b5'), makeLathePart(0, 0, 0.08, [[0.034, 0], [0.028, 0.07], [0.03, 0.11], [0.012, 0.135]], 14, c, { plis: 0.12 }), ball(0, 0, 0.228, 0.016, c), ...[-2, -1, 0, 1, 2].map(k => rod([0, 0, 0.236], [Math.sin(k * 0.5) * 0.036, 0, 0.236 + Math.cos(k * 0.5) * 0.034], 0.003, c)), rod([-0.026, 0, 0.19], [-0.045, 0, 0.26], 0.009, c), ball(-0.045, 0, 0.274, 0.014, d), box(0.034, -0.02, 0.13, 0.03, 0.01, 0.045, c)],
  miroir: (c, d) => [socle('#7c3aed'), rod([0, 0, 0.02], [0, 0, 0.09], 0.009, c), blob(0, 0, 0.18, 0.075, 0.014, 0.1, c), blob(0, -0.008, 0.18, 0.06, 0.012, 0.085, d), ball(0, 0, 0.285, 0.014, c)],
  fleche: (c, d) => [cyl(0, 0, 0, 0.09, 0.02, '#f3f6fb'), cone(0, 0, 0.02, 0.05, 0.24, '#f3f6fb', 12), ...hoop(0.075, 0.09, 0.012, [c], 14), ...hoop(0.055, 0.15, 0.01, [d], 14), ball(0, 0, 0.27, 0.018, c)],
  oeuf: (c, d) => [makeArcBlockPart(0, 0, 0.03, 0.065, 0, TAU, 0, 0.03, '#a16207', '#ca8a04'), blob(0, 0, 0.1, 0.06, 0.06, 0.08, c), ...[[0.03, -0.045, 0.12], [-0.035, -0.04, 0.09], [0, -0.045, 0.15]].map(([x, y, z]) => ball(x, y, z, 0.013, d))]
};

export const TROPHIES = {
  hameau: ['Le sac de farine', 'sac', '#f5efe2'], chemins: ['Le bouquet retrouvé', 'fleurs', '#f472b6', '#facc15'], village: ['La clochette du maire', 'cloche', '#facc15'],
  grid: ['Le plan de Géomé-Ville', 'tableau', '#bae6fd', '#64748b'], radial: ['L\'étoile de la place', 'etoile', '#facc15'], coastal: ['Le phare de Port-Courbe', 'tour', '#f8fafc', '#dc2626'],
  medieval: ['La tour des remparts', 'donjon', '#a8a29e', '#b91c1c'], zero: ['La boussole de l\'île', 'cadran', '#ca8a04', '#dc2626'], hotel: ['La clé de la suite', 'cle', '#facc15', '#b91c1c'], rives: ['Le pont miniature', 'pont', '#b08968', '#7c5a3a'],
  pytha: ['Le dé des tables', 'de', '#f8fafc', '#1f2937'], manoir: ['Le collier du Manoir', 'collier', '#facc15', '#dc2626'], tortue: ['La tortue porte-bonheur', 'tortue', '#4d7c0f', '#a3e635'],
  gradin: ['Les trois marches', 'marches', '#a8a29e', '#e7e5e4'], butte: ['La butte aux trois carrés', 'pyramide', '#c2703d', '#fdba74'], mega: ['Le gratte-ciel', 'immeuble', '#3b82f6', '#fef08a'],
  foire: ['La grande roue', 'granderoue', '#dc2626', '#facc15'], college: ['Le dictionnaire du collège', 'livre', '#1d4ed8', '#facc15'], plage: ['Le parasol de Sable-d\'Or', 'parasol', '#f97316', '#fde047'],
  montagne: ['Le sommet enneigé', 'montagne', '#64748b', '#f8fafc'], chateau: ['Le blason du château', 'blason', '#1d4ed8', '#facc15'], garage: ['La voiture de collection', 'voiture', '#dc2626', '#bae6fd'],
  galeries: ['Le paquet cadeau', 'cadeau', '#ec4899', '#fde047'], zoo: ['Le lion de bronze', 'lion', '#d97706', '#92400e'], cirque: ['Le ballon de l\'acrobate', 'ballon', '#2563eb', '#facc15'],
  chapiteau: ['Le petit chapiteau', 'tente', '#fef3c7', '#dc2626'], parc: ['Le wagon de Géoland', 'voiture', '#facc15', '#2563eb'], camping: ['La lanterne du camping', 'lanterne', '#15803d', '#fef08a'],
  stade: ['La coupe des Records', 'coupe', '#facc15'], gare: ['La locomotive', 'loco', '#15803d', '#b91c1c'], aeroport: ['L\'avion de Géomé', 'avion', '#f8fafc', '#2563eb'],
  tresor: ['Le coffre de l\'île', 'coffre', '#92400e', '#facc15'], desert: ['Le palmier de l\'oasis', 'palmier', '#16a34a', '#e8c98a'], lune: ['La fusée lunaire', 'fusee', '#f8fafc', '#dc2626'],
  marche: ['Le panier de pommes', 'panier', '#dc2626', '#65a30d'], jardin: ['Le buis taillé', 'topiaire', '#15803d', '#c2703d'], ruines: ['La colonne romaine', 'colonne', '#e7e5e4'],
  farwest: ['Le chapeau du shérif', 'chapeau', '#92400e', '#1f2937'], volcan: ['Le volcan endormi', 'montagne', '#57534e', '#f97316'], vignoble: ['La grappe de raisin', 'grappe', '#7c3aed', '#4d7c0f'],
  minigolf: ['Le drapeau du trou 9', 'drapeau', '#dc2626', '#16a34a'], chantier: ['Le casque du chantier', 'chapeau', '#facc15', '#f97316'], depot: ['Le bus miniature', 'bus', '#16a34a', '#bae6fd'],
  biblio: ['Le grand livre des nombres', 'livre', '#7f1d1d', '#fde68a'], supermarche: ['La conserve collector', 'bocal', '#94a3b8', '#dc2626'], hopital: ['La trousse de secours', 'trousse', '#f8fafc', '#dc2626'],
  piscine: ['La bouée de sauvetage', 'bouee', '#dc2626', '#f8fafc'], gymnase: ['Le ballon de basket', 'ballon', '#f97316', '#1f2937'], theatre: ['Le masque de comédie', 'masque', '#fde68a', '#1f2937'],
  restaurant: ['La cloche de la cheffe', 'couvreplat', '#cbd5e1'], pirate: ['Le bateau pirate', 'bateau', '#7c2d12', '#1f2937'], sousmarin: ['Le petit sous-marin', 'sousmarin', '#facc15', '#38bdf8'],
  aquarium: ['Le poisson rouge', 'poisson', '#f97316', '#fdba74'], labo: ['La fiole du laboratoire', 'fiole', '#a3e635', '#e2e8f0'], metro: ['La rame de métro', 'bus', '#7c3aed', '#e9d5ff'],
  musee: ['Le vase antique', 'vase', '#c2410c', '#1f2937'], jungle: ['Le perroquet de bois', 'oiseau', '#16a34a', '#dc2626'], temple: ['Le temple miniature', 'temple', '#d6c7a1', '#a8875a'],
  totem: ['Le petit Totem', 'totem', '#b45309', '#15803d'], usine: ['L\'engrenage de l\'usine', 'engrenage', '#94a3b8', '#f97316'], station: ['Le satellite Kepler', 'satellite', '#facc15', '#1d4ed8'],
  foret: ['Le champignon enchanté', 'champignon', '#dc2626', '#f8fafc'], nuages: ['Le nuage en coton', 'nuage', '#f8fafc', '#e0f2fe'], bonbons: ['La sucette royale', 'sucette', '#ec4899', '#fef9c3'],
  abysses: ['Le coquillage nacré', 'coquillage', '#f9a8d4', '#fdf2f8'], glaces: ['Le flocon de cristal', 'cristal', '#7dd3fc', '#e0f2fe'], robots: ['Le robot miniature', 'robot', '#94a3b8', '#22d3ee'],
  dinos: ['L\'œuf de dinosaure', 'oeuf', '#fde68a', '#84cc16'], neopolis: ['La Flèche de Néopolis', 'fleche', '#22d3ee', '#e879f9'],
  miroir: ['Le petit miroir doré', 'miroir', '#e0b040', '#cfeafe'], eiffel: ['La petite Tour Eiffel', 'eiffel', '#a47b53', '#c49a6c'], newyork: ['La petite statue de la Liberté', 'liberte', '#86c0ab', '#facc15'], kheops: ['La pyramide à pointe d\'or', 'assises', '#d6b87f', '#facc15'], traindenuit: ['La locomotive de minuit', 'loco', '#1f2937', '#e0b040'], evasion: ['Le cadenas d\'or', 'verrou', '#e0b040', '#cbd5e1'], golf: ['Le petit drapeau d\'or', 'green', '#8fdc6f', '#e0b040'], taj: ['La rose de marbre', 'tajm', '#f4f1ea', '#e0b040'], londres: ['La petite tour de Big Ben', 'bigben', '#dcc391', '#e0b040'], muraille: ['La petite tour de guet', 'guet', '#a79a86', '#c8102e'], venise: ['La petite gondole', 'gondole', '#1f2937', '#e0b040'], machu: ['Le petit lama', 'lama', '#f4ead6', '#c8102e']
};

/* les morceaux d'un trophée, posés autour de (0 ; 0) */
export const trophyParts = id => { const [, shape, c, d] = TROPHIES[id]; return SHAPES[shape](c, d || c); };
