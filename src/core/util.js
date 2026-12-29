/* Constantes de la carte et petites fonctions (nombres, couleurs, aléatoire). */
export const GRID = 18, WATER_Z = -0.52, BED_Z = -0.82, BASE_SCALE = 36;

/* une somme en centimes, écrite en euros : 375 → « 3,75 € » */
export const euros = c => `${(c / 100).toFixed(2).replace('.', ',')} €`;
/* une heure donnée en minutes depuis minuit, écrite à la française : 892 → « 14 h 52 » (sert aussi pour une durée : 95 → « 1 h 35 ») */
export const hm = m => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
export const TAU = Math.PI * 2;

/* Typographie à l'écran : ce qui ne doit pas être coupé en fin de ligne est tenu par des espaces insécables
   (avant ! ? : ; », après «, dans un couple de coordonnées, entre un nombre et son unité, entre les milliers et les centaines, autour du = d'une échelle) */
const NB = '\u00a0', UNITES = 'km\\/h|km|cm|mm|dm|m[²³]?|kg|g|t|L|mL|dL|cL|h|min|s|€|%|°C|carreaux?|litres?|minutes?|secondes?';
export const typo = t => String(t)
  .replace(/\(([^()]{1,16}) ; ([^()]{1,16})\)/g, `($1${NB};${NB}$2)`)
  .replace(/ ([!?:;»])/g, `${NB}$1`).replace(/« /g, `«${NB}`)
  .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NB}`).replace(new RegExp(`(\\d) (?=(?:${UNITES})(?![\\wÀ-ÿ]))`, 'g'), `$1${NB}`)
  .replace(/(^|[\s(])([a-zA-Z]|[a-z]\([a-z]\)) = /g, `$1$2${NB}=${NB}`)   /* « x = 2 », « f(x) = 2x + 1 » */
  .replace(/(\d) ([×÷]) (?=[\d(])/g, `$1${NB}$2${NB}`).replace(/ = (?=\d)/g, ` =${NB}`);

export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export const lerp = (a, b, t) => a + (b - a) * t;

export const fmtFr = (v, d = 1) => Number(v).toFixed(d).replace('.', ',').replace(/^-0(,0*)?$/, '0$1').replace('-', '−');

export const fmtCoord = v => (Math.abs(v - Math.round(v)) < 0.005 ? String(Math.round(v)) : Number(v).toFixed(1).replace('.', ',')).replace('-', '−');

/* un nombre entier tiré d'un texte, toujours le même pour le même texte (graine d'un tirage reproductible) */
export const hashStr = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

export function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

export const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

export const _rgbCache = new Map();

export function hexToRgb(hex) {
  if (!hex || typeof hex !== 'string') return [200, 200, 200];
  let c = _rgbCache.get(hex);
  if (c) return c;
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(ch => ch + ch).join('');
  const n = parseInt(h, 16);
  c = Number.isNaN(n) ? [200, 200, 200] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  _rgbCache.set(hex, c);
  return c;
}

export function rgbToHex(r, g, b) {
  const f = x => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0');
  return '#' + f(r) + f(g) + f(b);
}

/* la même couleur, tournée de deg degrés sur le cercle des teintes et éclaircie de clair (0 à 1) : le vert de l'herbe devient un violet, sans changer d'ombre */
export function tourneTeinte(hex, deg, clair = 0) {
  const a = deg * Math.PI / 180, c = Math.cos(a), k = (1 - c) / 3, q = Math.sqrt(1 / 3) * Math.sin(a), [r, g, b] = hexToRgb(hex), f = (x, y, z) => { const v = x * (c + k) + y * (k - q) + z * (k + q); return v + (255 - v) * clair; };
  return rgbToHex(f(r, g, b), f(g, b, r), f(b, r, g));
}
export function adjustHex(hex, mul) { const [r, g, b] = hexToRgb(hex); return rgbToHex(r * mul, g * mul, b * mul); }

export const tintOf = (hex, a = 1) => { const c = hexToRgb(hex); return [c[0] / 255, c[1] / 255, c[2] / 255, a]; };
