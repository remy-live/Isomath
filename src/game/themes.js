/* Ambiances (« designs ») : couleurs, lumière, eau, ombres.
   glow : les vitres et les lumières s'allument (0 à 1) sans passer l'interface en mode nuit ; spring : végétation plus vive.
   Les trois dernières sont les ambiances des fêtes (game/fetes.js) : elles portent l'identifiant de leur fête. */
import { hexToRgb } from '../core/util.js';
import { S } from './state.js';

export const THEMES = [
  { id: 'jour', label: '☀️ Jour', mode: 0, bg: [0.875, 0.918, 0.957], light: [0.46, 0.46, 0.72], tint: [1, 1, 1], sun: [0.3, -0.18], shadow: 0.15, shadowCol: [0.08, 0.1, 0.2], waterA: '#2f7fd0', waterB: '#62b4ef', glint: 1, glintCol: [1, 1, 1], lineCol: [0.06, 0.09, 0.16, 0.26] },
  { id: 'pastel', label: '🌸 Pastel', mode: 1, bg: [0.937, 0.918, 0.878], light: [0.46, 0.46, 0.72], tint: [1, 1, 1], sun: [0.3, -0.18], shadow: 0.11, shadowCol: [0.3, 0.2, 0.25], waterA: '#8fc1e3', waterB: '#bfdcef', glint: 0.8, glintCol: [1, 1, 1], lineCol: [0.25, 0.2, 0.2, 0.22] },
  { id: 'encre', label: '✒️ Encre', mode: 2, bg: [0.965, 0.961, 0.945], light: [0.46, 0.46, 0.72], tint: [1, 1, 1], sun: [0.3, -0.18], shadow: 0.1, shadowCol: [0.1, 0.1, 0.1], waterA: '#ccd3da', waterB: '#dde2e7', glint: 0, glintCol: [1, 1, 1], lineCol: [0.11, 0.13, 0.15, 0.95] },
  { id: 'soir', label: '🌇 Coucher de soleil', mode: 0, bg: [0.98, 0.82, 0.66], light: [-0.66, 0.28, 0.5], tint: [1.08, 0.86, 0.72], sun: [0.8, -0.3], shadow: 0.2, shadowCol: [0.25, 0.1, 0.2], glow: 0.7, waterA: '#3b5b9a', waterB: '#d98c6a', glint: 1.2, glintCol: [1, 0.78, 0.45], lineCol: [0.2, 0.08, 0.1, 0.3] },
  { id: 'nuit', label: '🌙 Nuit', mode: 0, bg: [0.05, 0.07, 0.14], light: [0.3, 0.5, 0.8], tint: [0.34, 0.4, 0.64], night: 1, sun: [-0.2, -0.3], shadow: 0, shadowCol: [0, 0, 0], waterA: '#0a1733', waterB: '#1b3463', glint: 0.7, glintCol: [0.85, 0.9, 1], lineCol: [0, 0, 0, 0.4], lamps: true },
  { id: 'hiver', label: '❄️ Hiver', mode: 0, bg: [0.86, 0.9, 0.95], light: [0.46, 0.46, 0.72], tint: [0.97, 1, 1.05], snow: 1, sun: [0.3, -0.18], shadow: 0.12, shadowCol: [0.2, 0.3, 0.5], waterA: '#6d9cc4', waterB: '#a8cbe6', glint: 0.8, glintCol: [1, 1, 1], lineCol: [0.1, 0.15, 0.25, 0.24] },
  { id: 'automne', label: '🍂 Automne', mode: 0, bg: [0.95, 0.9, 0.82], light: [0.46, 0.46, 0.72], tint: [1.03, 0.98, 0.9], autumn: 1, sun: [0.36, -0.22], shadow: 0.16, shadowCol: [0.2, 0.1, 0.05], waterA: '#3a76ab', waterB: '#7aa8c6', glint: 0.9, glintCol: [1, 0.92, 0.8], lineCol: [0.15, 0.08, 0.05, 0.26] },
  { id: 'ancien', label: '🗺️ Plan ancien', mode: 0, bg: [0.93, 0.88, 0.76], light: [0.46, 0.46, 0.72], tint: [1, 0.98, 0.94], sat: 0, sepia: 1, sun: [0.3, -0.18], shadow: 0.13, shadowCol: [0.3, 0.2, 0.1], waterA: '#a89877', waterB: '#c6b68f', glint: 0.25, glintCol: [1, 0.95, 0.85], lineCol: [0.28, 0.18, 0.08, 0.45] },
  { id: 'noel', label: '🎄 Soir de Noël', mode: 0, bg: [0.55, 0.66, 0.86], sky: [[0.16, 0.22, 0.46], [0.72, 0.78, 0.92]], light: [0.4, 0.4, 0.78], tint: [0.84, 0.9, 1.1], snow: 1, glow: 0.95, lamps: true, sun: [0.4, -0.24], shadow: 0.16, shadowCol: [0.1, 0.2, 0.5], waterA: '#4a6fa5', waterB: '#9dbbe0', glint: 0.9, glintCol: [1, 0.95, 0.8], lineCol: [0.08, 0.12, 0.3, 0.3] },
  { id: 'halloween', label: '🎃 Nuit d\'Halloween', mode: 0, bg: [0.3, 0.2, 0.38], sky: [[0.12, 0.07, 0.22], [0.95, 0.5, 0.2]], light: [-0.6, 0.3, 0.6], tint: [0.92, 0.66, 0.74], autumn: 1, glow: 1, lamps: true, sun: [0.7, -0.35], shadow: 0.24, shadowCol: [0.15, 0.05, 0.25], waterA: '#2b1f4d', waterB: '#7a3f6b', glint: 1.1, glintCol: [1, 0.6, 0.25], lineCol: [0.1, 0.03, 0.15, 0.4] },
  { id: 'paques', label: '🐣 Matin de Pâques', mode: 0, bg: [0.86, 0.94, 0.98], sky: [[0.45, 0.72, 0.98], [0.98, 0.93, 0.95]], light: [0.46, 0.46, 0.72], tint: [1.05, 1.04, 0.98], spring: 1, sun: [0.26, -0.16], shadow: 0.12, shadowCol: [0.2, 0.25, 0.4], waterA: '#3d9be0', waterB: '#8fd3f4', glint: 1.2, glintCol: [1, 1, 1], lineCol: [0.1, 0.2, 0.2, 0.22] }
];

export const rgbf = h => hexToRgb(h).map(v => v / 255);
THEMES.forEach(t => { t.waterA = rgbf(t.waterA); t.waterB = rgbf(t.waterB); });

/* L'ambiance choisie ; le jour, tout simplement, pendant le départ guidé (S.plain) */
export const curTheme = () => THEMES[S.plain ? 0 : S.theme];

/* « Journée qui passe » : l'ambiance glisse du jour au coucher de soleil, puis à la nuit, et revient, en cinq minutes.
   cycleTheme(t) fabrique l'ambiance du moment en mélangeant deux ambiances ci-dessus, champ par champ. */
THEMES.push({ ...THEMES[0], id: 'cycle', label: '🌗 Journée qui passe', cycle: true });
const byId = id => THEMES.find(t => t.id === id);
function mix(A, B, k) {
  const out = { ...A };
  for (const f of ['bg', 'light', 'tint', 'sun', 'shadowCol', 'glintCol', 'lineCol', 'waterA', 'waterB']) out[f] = A[f].map((v, i) => v + (B[f][i] - v) * k);
  for (const f of ['shadow', 'glint', 'glow', 'night']) out[f] = (A[f] || 0) + ((B[f] || 0) - (A[f] || 0)) * k;
  out.lamps = out.night > 0.35;   /* les halos des lampadaires s'allument à la tombée de la nuit */
  return out;
}
const DAY = [[0, 'jour'], [0.4, 'jour'], [0.55, 'soir'], [0.65, 'nuit'], [0.88, 'nuit'], [0.95, 'soir'], [1, 'jour']];   /* moments de la journée (0 à 1) */
export function cycleTheme(t, period = 300) {
  const u = (t / period) % 1, i = DAY.findIndex(d => d[0] > u), a = DAY[i - 1], b = DAY[i], k = (u - a[0]) / (b[0] - a[0]);
  return mix(byId(a[1]), byId(b[1]), k * k * (3 - 2 * k));
}
