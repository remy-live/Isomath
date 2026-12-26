/* La séance photo : passer dans un ou plusieurs mondes, prendre chacun en photo et relever son plan, puis revenir exactement où l'on était. Pour les PDF (pdf/livret.js).
   Chaque monde est montré de jour, par beau temps, sans décor de fête : la même image toute l'année. */
import { CITY_DEFS, floorsOf } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { BASE_SCALE } from '../core/util.js';
import { EXPRESS, setMode } from '../game/express.js';
import { ficheDe } from '../game/fiche.js';
import { hereNow, loadCity, returnTo } from '../game/loader.js';
import { setPlan } from '../game/plan.js';
import { S } from '../game/state.js';
import { W } from '../game/world.js';
import { GLR } from '../render/gl.js';
import { planImage } from '../ui/draft.js';
import { setPov } from '../ui/input.js';

export const SEANCE = { stop: false, peindre: null };   /* peindre : render() de main.js, donné au démarrage */
const FORMAT = 2.1, attendre = () => new Promise(r => setTimeout(r, 0));

const jpeg = (cv, q) => new Promise((ok, non) => cv.toBlob(b => (b ? b.arrayBuffer().then(a => ok({ jpg: new Uint8Array(a), l: cv.width, h: cv.height }), non) : non(new Error('image refusée par le navigateur'))), 'image/jpeg', q));

/* le monde affiché, vu en entier sous son angle de départ : ce que le moteur vient de peindre, et par-dessus le calque 2D (le nom des axes) */
function photo(def, large) {
  const { W: w, H: h, dpr } = GLR.size, l = Math.min(w, h * FORMAT), ht = l / FORMAT, [a, b] = W.C.land || [0, W.C.size], s = b - a + 1.6, d = Math.abs(Math.cos(def.yaw)) + Math.abs(Math.sin(def.yaw)), m = (a + b) / 2;
  const k = Math.min(l * 0.97 / (d * s), ht * 1.06 / (d * s * Math.sin(def.pitch) + 1.6 * Math.cos(def.pitch)));
  Object.assign(S, { yaw: def.yaw, tYaw: def.yaw, pitch: def.pitch, tPitch: def.pitch, zoom: k / BASE_SCALE, tZoom: k / BASE_SCALE, cx: m, cy: m, tCx: m, tCy: m, cz: 0, push: -0.02 * h, sidePush: 0, follow: false });
  SEANCE.peindre(0);
  const cv = document.createElement('canvas'), x0 = (w - l) / 2 * dpr, y0 = (h - ht) / 2 * dpr; cv.width = Math.round(Math.min(large, l * dpr)); cv.height = Math.round(cv.width / FORMAT);
  const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; for (const src of [GLR.canvas, $('ov')]) c.drawImage(src, x0, y0, l * dpr, ht * dpr, 0, 0, cv.width, cv.height); return cv;
}

/* ids : les mondes ; avance(i, n, nom) : pour dire où l'on en est. Rend { id : { photo, plans } } ; un monde à étages a un plan par étage où il se passe quelque chose. */
export async function seancePhoto(ids, { large = 1100, cotePlan = 640, avance = () => {} } = {}) {
  const vues = {}, retour = hereNow(), avant = { theme: S.theme, fete: S.fete, weather: S.weather, mode: S.mode }; SEANCE.stop = false;
  setPov(false); setPlan(false); if (EXPRESS.mode !== 'story') setMode('story');
  try {
    Object.assign(S, { theme: 0, fete: 'aucune', weather: 'beau', mode: 0, photo: true });
    for (const [i, id] of ids.entries()) {
      if (SEANCE.stop) break; const def = CITY_DEFS[id], f = ficheDe(def); avance(i, ids.length, def.label); await attendre();
      const etages = def.floors ? floorsOf(def).filter(n => f.etapes.some(e => (e.etage ?? 0) === n)) : [0], v = vues[id] = { photo: null, plans: [] };
      for (const n of etages) { loadCity(id, { quiet: true, snap: true, floor: n }); if (n === 0) v.photo = await jpeg(photo(def, large), 0.82); v.plans.push({ etage: n, im: await jpeg(planImage(cotePlan, etages.length > 1 ? 2.2 : 1.35), 0.85), vue: [...W.C.view], math: [W.C.math.ox, W.C.math.oy] }); await attendre(); }
    }
  } finally { Object.assign(S, avant, { photo: false, push: 0 }); returnTo(retour); }
  return SEANCE.stop ? null : vues;
}
