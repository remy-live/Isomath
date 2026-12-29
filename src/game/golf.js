/* Le parcours de golf (cities/golf.js) : cinq trous, joués avec un angle et une distance. On lit l'angle du drapeau sur le rapporteur posé autour de la balle, on choisit la distance, on tient compte du vent.
   Le score d'un trou est un nombre relatif : les coups joués moins le par. À la fin, on les additionne.
   Le monde donne C.golf = { trous: [{ de, a, par, vent }], eau, sable, foret } dans le repère de l'énigme ; 1 carreau = 10 m ; l'angle se compte depuis la direction de l'axe des abscisses, comme sur un rapporteur.
   GOLF : on ; i, le trou ; b, la balle ; coups ; angle et dist, les réglages ; maxi, la plus longue frappe d'ici ; vol, la balle en l'air ; scores ; mot, ce que dit la barre. L'écran est dans ui/golf-panel.js, le rapporteur dans render/golf-marks.js. */
import { clamp } from '../core/util.js';
import { SFX } from './audio.js';
import { toWorld } from './coords.js';
import { SAVE, saveGame } from './save.js';
import { W } from './world.js';

export const METRES_GOLF = 10, MAXI = 160, DANS = 0.42, GREEN = 1.35;   /* la plus longue frappe ; à quelle distance du trou la balle y tombe ; le rayon du green, où un petit coup suffit (en carreaux) */
export const GOLF = { on: false, i: 0, b: [0, 0], coups: 0, angle: 0, dist: 100, maxi: MAXI, vol: null, scores: [], mot: '', ton: '', apres: null };
export const golfSave = () => SAVE.golf || (SAVE.golf = { parties: 0, best: null });
export const trouDe = (i = GOLF.i) => W.C.golf.trous[i];
const signe = v => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
export const enRelatif = signe;
/* le nom d'un score, comme au golf */
export const nomScore = v => ({ '-3': 'un albatros', '-2': 'un aigle', '-1': 'un birdie', 0: 'le par', 1: 'un bogey', 2: 'un double bogey' }[v] || (v < 0 ? 'un coup fabuleux' : `${v} au-dessus du par`));
export const metres = d => Math.round(d * METRES_GOLF), longueur = t => metres(Math.hypot(t.a[0] - t.de[0], t.a[1] - t.de[1]));

const dansOvale = ([x, y, rx, ry = rx], p) => ((p[0] - x) / rx) ** 2 + ((p[1] - y) / ry) ** 2 < 1;
/* où tombe la balle : 'trou', 'green', 'eau', 'dehors', 'sable', 'foret' ou 'herbe' */
export function terrain(p, t = trouDe()) {
  const G = W.C.golf, [A0, A1] = W.C.land, q = toWorld(p), d = Math.hypot(p[0] - t.a[0], p[1] - t.a[1]);
  if (d <= DANS) return 'trou'; if (q[0] < A0 || q[1] < A0 || q[0] > A1 || q[1] > A1) return 'dehors'; if (d <= GREEN) return 'green';
  return G.eau.some(o => dansOvale(o, p)) ? 'eau' : G.sable.some(o => dansOvale(o, p)) ? 'sable' : G.foret.some(o => dansOvale(o, p)) ? 'foret' : 'herbe';
}
/* le vent souffle dans le sens du coup : il ajoute ou retire ses mètres */
export const portee = (dist, t = trouDe()) => Math.max(0, dist + t.vent);
export function arrivee(b, angle, dist) { const a = angle * Math.PI / 180, r = portee(dist) / METRES_GOLF; return [b[0] + Math.cos(a) * r, b[1] + Math.sin(a) * r]; }

const dire = (mot, ton = '') => Object.assign(GOLF, { mot, ton });
export function commencerTrou(i) {
  const t = trouDe(i); Object.assign(GOLF, { on: true, i, b: [...t.de], coups: 0, angle: 0, dist: 100, maxi: MAXI, vol: null, vue: null });
  dire(t.vent ? `Le vent ${t.vent < 0 ? 'retire' : 'ajoute'} ${Math.abs(t.vent)} m à chaque coup. ${t.vent < 0 ? 'Frappe plus loin' : 'Frappe moins loin'} pour compenser !` : i ? 'Lis l\'angle du drapeau sur le rapporteur, puis choisis la distance.' : 'L\'aiguille vise déjà le drapeau. Choisis la distance, et frappe !'); placer();
}
export function commencerGolf() { GOLF.scores = []; commencerTrou(0); }
export function quitterGolf() { GOLF.on = false; GOLF.vol = null; }
/* le détective se tient à côté de sa balle, du côté où il ne gêne pas */
function placer() { const P = W.player, [x, y] = toWorld(GOLF.b); Object.assign(P, { x: x - 0.02, y: y - 0.42, path: null, yaw: Math.PI / 2 }); P.z = W.C.zAt(P.x, P.y); }

export const reglerAngle = v => { GOLF.angle = (Math.round(v) % 360 + 360) % 360; };
export const reglerDistance = v => { GOLF.dist = clamp(Math.round(v), 5, GOLF.maxi); };
export function frapper() {
  if (GOLF.vol) return; const a = arrivee(GOLF.b, GOLF.angle, GOLF.dist), d = Math.hypot(a[0] - GOLF.b[0], a[1] - GOLF.b[1]); GOLF.coups++;
  GOLF.vol = { de: [...GOLF.b], a, t: 0, dur: 0.9 + d * 0.11, h: 0.5 + d * 0.17 }; dire(''); SFX.tone(900, 0.05, 'triangle', 0.09, 0); SFX.tone(420, 0.12, 'sine', 0.05, 0.03); W.player.yaw = GOLF.angle * Math.PI / 180;
}
/* la balle en l'air : [x, y, hauteur] dans le repère de l'énigme */
export function balle() { const v = GOLF.vol; if (!v) return [...GOLF.b, 0]; const u = Math.min(1, v.t / v.dur); return [v.de[0] + (v.a[0] - v.de[0]) * u, v.de[1] + (v.a[1] - v.de[1]) * u, 4 * v.h * u * (1 - u)]; }

function atterrir() {
  const v = GOLF.vol, t = trouDe(), ou = terrain(v.a), reste = metres(Math.hypot(v.a[0] - t.a[0], v.a[1] - t.a[1])); GOLF.vol = null; GOLF.maxi = MAXI;
  if (ou === 'trou') { GOLF.b = [...t.a]; SFX.ok(); finir('Dans le trou !'); return; }
  if (ou === 'green') { GOLF.b = [...t.a]; GOLF.coups++; SFX.ok(); finir(`Sur le green, à ${reste} m du trou. Un petit coup de plus, et elle rentre.`); return; }
  if (ou === 'eau' || ou === 'dehors') { GOLF.coups++; SFX.warn(); dire(`${ou === 'eau' ? 'Plouf, dans l\'eau !' : 'La balle est sortie du parcours !'} Un coup de pénalité : +1. Rejoue du même endroit.`, 'non'); }
  else {
    GOLF.b = v.a; GOLF.maxi = ou === 'sable' ? 60 : ou === 'foret' ? 80 : MAXI; SFX.click(); placer();
    dire(ou === 'sable' ? `Dans le sable ! D'ici, tu ne peux pas dépasser 60 m. Le drapeau est à ${reste} m.` : ou === 'foret' ? `Dans les arbres ! D'ici, tu ne peux pas dépasser 80 m. Le drapeau est à ${reste} m.` : `Bien joué ! Le drapeau est à ${reste} m.`, ou === 'herbe' ? 'oui' : 'non');
  }
  if (GOLF.coups >= t.par + 4) finir('On ramasse la balle : le trou suivant t\'attend.'); else reglerDistance(GOLF.dist);
}
/* le trou est fini : GOLF.apres (ui/golf-panel.js) montre le score et passe au suivant */
function finir(mot) { const v = Math.min(GOLF.coups, trouDe().par + 4) - trouDe().par; GOLF.scores.push(v); dire(mot, 'oui'); if (GOLF.apres) GOLF.apres(mot, v); }
export const total = () => GOLF.scores.reduce((a, b) => a + b, 0);
/* la partie est finie : le record est le plus petit total ; rend vrai si c'est un nouveau record */
export function finirPartie() { const s = golfSave(), t = total(), neuf = s.best === null || t < s.best; s.parties++; if (neuf) s.best = t; SAVE.xp = (SAVE.xp || 0) + GOLF.scores.filter(v => v <= 0).length * 2 + 2; saveGame(); return neuf; }

export function tickGolf(dt) { if (!GOLF.on || !GOLF.vol) return; GOLF.vol.t += dt; if (GOLF.vol.t >= GOLF.vol.dur) atterrir(); }
/* le meilleur coup de l'endroit où est la balle, pour les essais : l'angle et la distance arrondis comme à l'écran */
export function coupParfait() { const t = trouDe(), dx = t.a[0] - GOLF.b[0], dy = t.a[1] - GOLF.b[1]; return { angle: (Math.round(Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360, dist: Math.round(Math.hypot(dx, dy) * METRES_GOLF - t.vent) }; }
