/* L'onglet « Plan » : le monde vu de dessus. Les étapes y portent leur numéro, les objets un point ; on clique, le détective y est. Dessous, la caméra, les étages et les lieux. */
import { CITY_ORDER, QUESTS } from '../cities/index.js';
import { fmtCoord, TAU } from '../core/util.js';
import { allerVoir, bouton, case_, elt, etageDe, groupe, liste, rangee, ZONE } from './outils.js';
import { fmtPt, onFloor, toWorld } from '../game/coords.js';
import { floorName, goFloor } from '../game/etages.js';
import { manipsDe } from '../game/fiche.js';
import { setPlan } from '../game/plan.js';
import { S } from '../game/state.js';
import { debugVisit, visitKinds } from '../game/visit.js';
import { W } from '../game/world.js';
import { planImage } from '../ui/draft.js';
import { PITCH_MAX, recenter, setPov } from '../ui/input.js';

const N = 900, FOND = { cle: '', cv: null }, VU = { p: null };
const fond = () => { const cle = `${W.id}/${W.floor}`; if (FOND.cle !== cle) Object.assign(FOND, { cle, cv: planImage(N, 1.5) }); return FOND.cv; };

function dessiner(cv) {
  const c = cv.getContext('2d'), [x0, y0, s] = W.C.view, k = N / s, X = x => (x - x0) * k, Y = y => N - (y - y0) * k; c.drawImage(fond(), 0, 0);
  const rond = (x, y, r, col, bord = '#ffffff') => { c.beginPath(); c.arc(X(x), Y(y), r, 0, TAU); c.fillStyle = col; c.fill(); c.lineWidth = r * 0.22; c.strokeStyle = bord; c.stroke(); };
  for (const g of manipsDe(W.C)) rond(g.x, g.y, 9, '#f59e0b'); for (const p of W.C.pois) rond(p.x, p.y, 7, '#6d28d9'); for (const n of W.npcs) if (!n.hidden) rond(n.x, n.y, 7, '#0f766e');
  if (ZONE.reponses) { const mis = []; (QUESTS[W.id].steps || []).forEach((st, i) => { const q = { at: st.deliver ? st.deliver.spots[0] : st.at, floor: etageDe(st) }; if (!q.at || !onFloor(q)) return; const w = toWorld(q.at); let dx = 0; while (mis.some(m => Math.hypot(m[0] - w[0] - dx, m[1] - w[1]) * k < 30)) dx += 34 / k; mis.push([w[0] + dx, w[1]]); rond(w[0] + dx, w[1], 18, '#c2410c'); c.fillStyle = '#fff'; c.font = '800 22px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(i + 1), X(w[0] + dx), Y(w[1]) + 1); }); }
  const P = W.player; c.save(); c.translate(X(P.x), Y(P.y)); c.rotate(-P.yaw); c.beginPath(); c.arc(0, 0, 17, 0, TAU); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#17202a'; c.stroke(); c.fillStyle = '#17202a'; c.beginPath(); c.moveTo(13, 0); c.lineTo(-8, 9); c.lineTo(-4, 0); c.lineTo(-8, -9); c.fill(); c.restore();
}

export function ongletPlan(corps) {
  const cv = elt('canvas', { width: N, height: N, className: 'z-plan', id: 'zPlan' }), dit = elt('p', { className: 'z-meta', id: 'zPoint', textContent: 'Clique sur le plan : le détective s\'y pose.' });
  const point = e => { const r = cv.getBoundingClientRect(), [x0, y0, s] = W.C.view; return [x0 + (e.clientX - r.left) / r.width * s, y0 + (1 - (e.clientY - r.top) / r.height) * s]; };
  const pile = ([x, y]) => { const { ox, oy } = W.C.math, rx = Math.round(x - ox) + ox, ry = Math.round(y - oy) + oy; return Math.hypot(rx - x, ry - y) < 0.3 ? [rx, ry] : [x, y]; };   /* près d'un point entier du quadrillage, on s'y pose pile */
  cv.addEventListener('pointermove', e => { VU.p = pile(point(e)); dit.textContent = `Ici : ${fmtPt(...VU.p)}`; }); cv.addEventListener('pointerleave', () => { VU.p = null; });
  cv.addEventListener('click', e => { allerVoir(...pile(point(e)), { pres: false, pile: S.noclip }); ZONE.montrerJeu(); });
  corps.append(cv, dit, elt('p', { className: 'z-legende', innerHTML: '<i style="background:#c2410c"></i> étape <i style="background:#f59e0b"></i> manipulation <i style="background:#6d28d9"></i> lieu <i style="background:#0f766e"></i> personnage' }));
  if (W.floors) corps.append(groupe('Étages', rangee(...Array.from({ length: W.floors.max - W.floors.min + 1 }, (_, i) => W.floors.max - i).map(n => bouton(fmtCoord(n), () => goFloor(n, false), { className: `z-btn${n === W.floor ? ' on' : ''}`, title: `${floorName(n)} : ${W.floors.names[n]}` })))));
  const vue = (yaw, pitch) => { setPov(false); setPlan(false); S.tYaw = yaw; S.tPitch = pitch; };
  corps.append(groupe('Caméra', rangee(bouton('Départ', recenter), bouton('Iso', () => vue(0.7, 0.62)), bouton('Plan', () => setPlan(true)), bouton('Dans ses pas', () => setPov(true)), bouton('Dessus', () => vue(S.tYaw, PITCH_MAX - 0.02)), bouton('Rasante', () => vue(S.tYaw, 0.3))),
    rangee(bouton('⟲ 45°', () => { S.tYaw += Math.PI / 4; }), bouton('⟳ 45°', () => { S.tYaw -= Math.PI / 4; }), bouton('Zoom −', () => { S.tZoom = Math.max(0.5, S.tZoom * 0.7); }), bouton('Zoom +', () => { S.tZoom = Math.min(6, S.tZoom * 1.4); }), bouton('Tout le monde', () => { setPov(false); setPlan(false); S.follow = false; const [a, b] = W.C.land || [0, W.C.size]; S.tCx = S.tCy = (a + b) / 2; S.tZoom = Math.min(2.2, 15 / (b - a)); }))));
  corps.append(groupe('Se déplacer', rangee(case_('traverser les murs', !!S.noclip, v => { S.noclip = v; }), case_('clic dans le jeu = s\'y poser', !!S.tapTeleport, v => { S.tapTeleport = v; })),
    rangee(liste([['', 'Entrer dans un magasin, par type…'], ...visitKinds()], '', k => { if (k) { debugVisit(null, k); ZONE.montrerJeu(); } }))));
  dessiner(cv); if (!CITY_ORDER.includes(W.id)) corps.append(elt('p', { className: 'z-note', textContent: 'Un lieu à part : il n\'a pas d\'étapes à montrer.' }));
}
/* le plan vit : le détective et les personnages y bougent */
export function tickPlanZone() { const cv = document.getElementById('zPlan'); if (cv && cv.checkVisibility()) dessiner(cv); }
