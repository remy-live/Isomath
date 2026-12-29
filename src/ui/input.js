/* Commandes : clavier, souris, tactile, manette virtuelle, caméra. */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp } from '../core/util.js';
import { bindDebug } from '../debug/zone.js';
import { advTap } from '../game/adventure.js';
import { SFX } from '../game/audio.js';
import { askHint } from '../game/bulle.js';
import { CFG, viewLocked } from '../game/config.js';
import { toMath, toWorld } from '../game/coords.js';
import { releaseDelivery } from '../game/delivery.js';
import { liftTap } from '../game/etages.js';
import { EXPRESS, newCase, setTier } from '../game/express.js';
import { tapBox } from '../game/fouille.js';
import { gadgetAt, useGadget } from '../game/gadgets.js';
import { GOLF } from '../game/golf.js';
import { DEPART, departPlan, departTap, skipDepart } from '../game/ile.js';
import { curStep, doAction, hailWalker, nearNpc, walkTo } from '../game/investigation.js';
import { atMaison, maisonTap } from '../game/maison.js';
import { PLAN, setPlan, zoomMin } from '../game/plan.js';
import { enterPov, leavePov, POV, POV_PITCH_MAX, POV_PITCH_MIN, povCamera, povLook, povZoom } from '../game/pov.js';
import { toggleRuler } from '../game/regle.js';
import { revealLift } from '../game/reveal.js';
import { POV_GAIN, povAvailable, tickPov } from '../game/reward.js';
import { codeAction, codeAt, doCodeAction } from '../game/sacoche.js';
import { prog, SAVE, saveGame } from '../game/save.js';
import { baseZoom, fingers, S } from '../game/state.js';
import { closeTable, resetTable, TABLE, tableAt, tableTap, tableTargets } from '../game/tabletop.js';
import { W } from '../game/world.js';
import { KART } from '../kart/grand-prix.js';
import { GLR, makeCamera } from '../render/gl.js';
import { toggleBag } from './bag.js';
import { renderCalcPanel } from './calc-panel.js';
import { bindCalc, toggleCalc } from './calc.js';
import { renderWardrobe } from './design.js';
import { bindDraft, closeDraft, DRAFT, openDraft } from './draft.js';
import { bindEtapes, closeEtapes, etapesOpen } from './etapes-panel.js';
import { bindGolf, golfKey } from './golf-panel.js';
import { bindGuide, guideNote, guidePress } from './guide.js';
import { openHome, playMode, renderBook, renderHome, renderIci, syncToggles } from './hud.js';
import { bindInvente, inventeKey, inventeOpen } from './invente-panel.js';
import { bindLiftPanel } from './lift-panel.js';
import { livresKey, livresOpen } from './livres-panel.js';
import { bindMaison, doMaison, maisonKey, maisonOpen, PLACING, placingKey, placingTap, sleeping } from './maison-panel.js';
import { bindPasseport, openPasseport, passeportKey, passeportOpen } from './passeport-panel.js';
import { openProfiles, profilesOpen } from './profiles-panel.js';
import { bindRemarks, closeRemarks, remarksOpen } from './remarks-panel.js';
import { bindSuivi } from './suivi-panel.js';
import { toast } from './toast.js';

const keys = new Set(), joy = { x: 0, y: 0, id: null };
/* manette poussée à fond : les trois quarts de la vitesse de marche (1,2 carreau par seconde) */
const JOY_MAX = 0.75;

/* Commandes brutes : ix (gauche −1 … droite +1), iy (arrière −1 … avant +1), course */
export function inputRaw() {
  let ix = joy.x, iy = joy.y;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1; if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  return { ix: clamp(ix, -1, 1), iy: clamp(iy, -1, 1), run: keys.has('ShiftLeft') || keys.has('ShiftRight'), stick: joy.id !== null };   /* la manette ne fait jamais courir : au doigt, on a besoin de s'arrêter pile sur un point ; stick : la manette tactile est tenue */
}

/* Vue du dessus : déplacement relatif à l'écran (haut de l'écran = avant) */
export function inputVec() {
  const { ix, iy, run } = inputRaw();
  const mag = Math.min(1, Math.hypot(ix, iy)); if (mag < 0.05) return { mag: 0, dx: 0, dy: 0, run: false };
  const cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), wx = ix * cy + iy * sy, wy = -ix * sy + iy * cy, l = Math.hypot(wx, wy);
  return { mag, dx: wx / l, dy: wy / l, run };
}

export const curCam = () => {
  const { W: w, H: h } = GLR.size;
  return POV.on ? povCamera(w, h) : makeCamera(S.yaw, S.pitch, S.cx, S.cy, S.cz || 0, BASE_SCALE * S.zoom, w / 2 + S.sidePush, h * 0.52 + S.push - revealLift(h), w, h);
};

/* Bascule entre la vue du dessus et la vue derrière le détective */
export function setPov(on) {
  if (on === POV.on) return;
  if (on) { setPlan(false); S.ruler = false; enterPov(); toast(fingers() ? 'Vue derrière le détective : la manette le fait avancer et tourner.' : 'Vue derrière le détective : ↑ ↓ pour avancer, ← → pour tourner'); }
  else { leavePov(); guideNote(''); S.follow = true; saveGame(); }
  syncToggles();
}

/* Le bouton « Dans ses pas » (et la touche V) : la vue se gagne, voir game/reward.js */
export function togglePas(on = !POV.on) {
  if (viewLocked()) return;
  if (on && !povAvailable()) { toast(`🔒 Résous une affaire avec 3 étoiles : chacune rapporte ${POV_GAIN / 60} minutes de vue « Dans ses pas ».`, 'warn'); SFX.click(); return; }
  SFX.click(); setPov(on);
}

/* Fin de la réserve pendant qu'on utilise la vue */
export function tickPas(dt) {
  const paused = DRAFT.open || remarksOpen() || profilesOpen() || !!PLACING.id || passeportOpen() || inventeOpen() || livresOpen() || maisonOpen() || etapesOpen() || $('homeModal').classList.contains('show') || $('bookModal').classList.contains('show') || $('helpModal').classList.contains('show');
  if (tickPov(dt, paused)) { setPov(false); toast('Ta réserve « Dans ses pas » est vide : gagne 3 étoiles pour la recharger.', 'warn'); }
}

/* Revenir à la vue normale, derrière le détective */
export function recenter() {
  setPov(false); setPlan(false);
  const d = CITY_DEFS[W.id];
  S.follow = true; S.tYaw = S.yaw + angDiff(d.yaw, S.yaw); S.tPitch = d.pitch; S.tZoom = baseZoom(d);
}

export function snapPt(w) { const m = toMath(w.x, w.y), rx = Math.round(m[0]), ry = Math.round(m[1]); if (Math.hypot(m[0] - rx, m[1] - ry) < 0.3) { const q = toWorld([rx, ry]); return { x: q[0], y: q[1] }; } return { x: Math.round(w.x * 10) / 10, y: Math.round(w.y * 10) / 10 }; }

export function onTap(sx, sy) {
  SFX.ensure();
  const cam = curCam(), C = W.C;
  if (DEPART.on) { const q = cam.unproj(sx, sy, 0); departTap(q.x, q.y); return; }
  for (let i = 0; i < C.spots.length; i++) {
    const ms = C.spots[i], q = cam.proj(ms.x, ms.y, ms.z + 0.42);
    if (Math.hypot(sx - q.x, sy - q.y) < 18) { const p = prog(W.id); if (!p.spots.includes(i)) { p.spots.push(i); saveGame(); } SFX.click(); toast(`${ms.icon} ${ms.title} — ${ms.desc}`); return; }
  }
  const w = cam.unproj(sx, sy, 0);
  if (S.ruler) { const pt = snapPt(w); if (!S.rulerA || S.rulerB) { S.rulerA = pt; S.rulerB = null; SFX.click(); } else { S.rulerB = pt; SFX.talk(); } return; }
  if (S.dlg) return;
  if (GOLF.on) return;
  if (PLACING.id) { placingTap(); return; }   /* on pose un meuble : c'est par ses coordonnées, pas au doigt (ui/maison-panel.js) */
  if (TABLE.g) { const t = tableAt(sx, sy, cam); if (t) tableTap(t.i); return; }   /* casse-tête sur la table : on touche d'où l'on prend, puis où l'on pose */
  if (S.debug && S.tapTeleport) { W.player.x = w.x; W.player.y = w.y; W.player.z = C.zAt(w.x, w.y); W.player.path = null; return; }   /* debug : on se pose où l'on clique, même hors des chemins */
  { const t = advTap(sx, sy, cam); if (t) { walkTo(t.x, t.y, doAction); return; } }   /* aventure : un clic sur un objet à utiliser (les pièces de la boulangerie) y mène et s'en sert */
  if (atMaison() && maisonTap(sx, sy, cam, doMaison)) return;
  for (const n of W.npcs) { if (n.hidden) continue; const q = cam.proj(n.x, n.y, n.z + 0.25); if (Math.hypot(sx - q.x, sy - q.y) < 22) { const st = curStep(), risky = !!(st && st.who); walkTo(n.x, n.y, () => { if (!risky && nearNpc(1.0)) doAction(); }); return; } }   /* quand l'étape cherche un témoin, se tromper coûte une étoile : on s'approche, et c'est le bouton d'action qui parle */
  W.hailed = null;   /* un clic ailleurs : le passant qu'on avait hélé repart */
  for (const k of W.walkers) { const q = cam.proj(k.x, k.y, k.z + 0.25); if (Math.hypot(sx - q.x, sy - q.y) < 22) { if (!k.quiz) break; hailWalker(k); return; } }   /* un passant qui a une question : il s'arrête et attend le détective */
  { const f = codeAt(sx, sy, cam); if (f) { walkTo(f.sx, f.sy, () => { const a = codeAction(); if (a && a.o === f) doCodeAction(f); }); return; } }   /* un message codé ou un papier : on y va et on s'en sert */
  if (liftTap(sx, sy, cam)) return;   /* l'ascenseur d'un immeuble : on y entre */
  if (tapBox(sx, sy, cam)) return;   /* un cadeau, une poubelle… : on y va et on l'ouvre */
  const g = gadgetAt(sx, sy, cam); if (g) { useGadget(g); return; }   /* un clic sur un objet qui s'actionne, ou sur sa pastille : on y va et on l'actionne */
  const q = snapPt(w), near = Math.hypot(q.x - w.x, q.y - w.y) < 0.35; walkTo(near ? q.x : w.x, near ? q.y : w.y);   /* près d'un croisement, on se pose pile dessus */
}

/* Vue imposée par la page d'accueil (game/config.js) : rétablie à chaque image si l'élève tente d'en changer */
export function enforceView() {
  if (!viewLocked()) return;
  if (CFG.vue === '2d') setPlan(true);
  else if (CFG.vue === 'iso') { setPov(false); setPlan(false); if (S.tPitch > 1.3) S.tPitch = 1.3; }
  else if (CFG.vue === 'derriere') setPov(true);
}

export const PITCH_MIN = 0.26, PITCH_MAX = Math.PI / 2 - 0.001;

export function tilt(d) {
  if (PLAN.on) return;   /* en plan, les axes restent droits */
  if (POV.on) POV.tPitch = clamp(POV.tPitch - d * 0.6, POV_PITCH_MIN, POV_PITCH_MAX);
  else S.tPitch = clamp(S.tPitch + d, PITCH_MIN, PITCH_MAX);
  SFX.click();
}
/* zoom : k > 1 rapproche */
export function zoomBy(k) { if (POV.on) povZoom(1 / k); else { S.tZoom = clamp(S.tZoom * k, zoomMin(), 4.5); PLAN.free = PLAN.on; } }

export function toggleMap() {
  if (PLAN.on) return;   /* le plan montre déjà la ville de haut */
  if (!POV.on && (!S.follow || S.tZoom <= 1.3)) { S.follow = true; S.tZoom = 3.0; return; }
  setPov(false); S.follow = false; S.tZoom = clamp(Math.min(GLR.size.W, GLR.size.H) / (42 * W.C.size), zoomMin(), 1); S.tCx = S.tCy = W.C.size / 2;
}

export function bindEvents() {
  const cv = $('gl');
  bindPopups();
  $('btnAxes').addEventListener('click', () => { S.showAxes = !S.showAxes; syncToggles(); SFX.click(); });
  $('btnGrid').addEventListener('click', () => { S.showGrid = !S.showGrid; syncToggles(); SFX.click(); });
  $('btnLabels').addEventListener('click', () => { S.showLabels = !S.showLabels; syncToggles(); SFX.click(); });
  $('btnGps').addEventListener('click', () => { S.gps = !S.gps; syncToggles(); SFX.click(); });
  $('btnRuler').addEventListener('click', () => { closePopups(); toggleRuler(); });
  bindGuide(); bindLiftPanel(); $('btnZoomIn').addEventListener('click', () => { SFX.click(); zoomBy(1.45); }); $('btnZoomOut').addEventListener('click', () => { SFX.click(); zoomBy(1 / 1.45); });
  $('btnManette').addEventListener('click', () => { SFX.click(); SAVE.manette = !SAVE.manette; saveGame(); syncToggles(); });
  $('btnChrono').addEventListener('click', () => { SFX.click(); SAVE.chrono = !SAVE.chrono; saveGame(); syncToggles(); });
  $('btnGuideSkip').addEventListener('click', skipDepart); $('btnTop').addEventListener('click', () => { if (viewLocked()) return; closePopups(); SFX.click(); setPlan(!PLAN.on); });
  $('btnPlan').addEventListener('click', () => { SFX.click(); if (DEPART.on) departPlan(); else setPlan(!PLAN.on); });
  bindDraft(); bindEtapes(closePopups);
  bindCalc(CFG.calculatrice);
  bindDebug();
  $('btnDraft').addEventListener('click', () => { closePopups(); openDraft(); });
  $('btnPas').addEventListener('click', () => togglePas());
  $('btnRecenter').addEventListener('click', () => { SFX.click(); recenter(); });
  /* tourner de 45° (dans la vue « Dans ses pas », la caméra suit le détective) */
  for (const [id, dir] of [['btnRotL', 1], ['btnRotR', -1]]) $(id).addEventListener('click', () => { SFX.click(); if (POV.on || PLAN.on) return; S.tYaw += dir * Math.PI / 4; });
  const book = () => { closePopups(); renderBook(); $('bookModal').classList.add('show'); SFX.click(); }; $('btnBook').addEventListener('click', book); $('btnPasseport').addEventListener('click', () => { closePopups(); SFX.click(); openPasseport(); }); $('btnGrade').addEventListener('click', book);
  $('btnHome').addEventListener('click', () => { closePopups(); SFX.click(); openHome(); });
  bindMaison(); bindPasseport(); bindInvente(); bindGolf(); bindSuivi(closePopups);
  $('btnCloseHome').addEventListener('click', () => $('homeModal').classList.remove('show'));
  $('btnProfil').addEventListener('click', () => { SFX.click(); openProfiles(); });
  $('btnExport').addEventListener('click', () => { book(); setTimeout(() => $('pupilName').scrollIntoView({ block: 'center' }), 0); });
  document.querySelectorAll('.mode-card').forEach(c => c.addEventListener('click', ev => { if (ev.target.closest('#expLvls')) return; SFX.click(); playMode(c.dataset.mode); }));
  $('btnDesign').addEventListener('click', () => { closePopups(); renderWardrobe(); $('designPanel').classList.toggle('show'); SFX.click(); });
  $('btnCloseDesign').addEventListener('click', () => { $('designPanel').classList.remove('show'); });
  $('btnTableReset').addEventListener('click', () => { resetTable(); SFX.click(); }); $('btnTableQuit').addEventListener('click', () => { closeTable(); SFX.click(); });
  $('btnCoords').addEventListener('click', () => { closePopups(); renderCalcPanel(); $('designPanel').classList.remove('show'); $('coordsPanel').classList.add('show'); SFX.click(); });
  $('btnCloseCoords').addEventListener('click', () => { $('coordsPanel').classList.remove('show'); });
  $('sldTilt').addEventListener('input', e => { setPov(false); setPlan(false); S.tPitch = clamp(Number(e.target.value) * Math.PI / 180, PITCH_MIN, PITCH_MAX); });
  $('sldYaw').addEventListener('input', e => { setPov(false); setPlan(false); const v = Number(e.target.value) * Math.PI / 180; S.tYaw = S.yaw + angDiff(v, S.yaw); });
  bindRemarks(); $('btnCloseBag').addEventListener('click', toggleBag);
  $('expLvls').addEventListener('click', ev => { const b = ev.target.closest('[data-tier]'); if (!b) return; SFX.click(); setTier(b.dataset.tier === 'auto' ? 'auto' : Number(b.dataset.tier)); renderHome(); });
  $('btnClasse').addEventListener('click', () => { SFX.click(); S.classe = !S.classe; document.body.classList.toggle('classe', S.classe); syncToggles(); });
  $('btnAudio').addEventListener('click', () => { S.muted = !S.muted; syncToggles(); });
  $('btnHelp').addEventListener('click', () => { closePopups(); $('helpModal').classList.add('show'); });
  $('btnCloseHelp').addEventListener('click', () => $('helpModal').classList.remove('show'));
  $('btnCloseBook').addEventListener('click', () => $('bookModal').classList.remove('show'));

  /* carte : glisser = tourner et incliner, clic droit / Maj = déplacer le plan, deux doigts = zoomer et tourner, tap = marcher */
  const ptrs = new Map(); let moved = false, btn = 0, pinch = null;
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && !S.touch) { S.touch = true; syncToggles(); }
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* sans capture */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) { moved = false; btn = e.button; cv.classList.add('dragging'); }
    else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), zoom: S.tZoom, yaw: S.tYaw, pitch: S.tPitch, my: (a.y + b.y) / 2 }; moved = true; }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') S.hover = snapPt(curCam().unproj(e.clientX, e.clientY, 0));
    if (e.pointerType !== 'touch' && !ptrs.size) cv.classList.toggle('usable', !S.dlg && !S.ruler && !!gadgetAt(e.clientX, e.clientY, curCam()));
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2 && pinch) {
      const [a, b] = [...ptrs.values()], d = Math.hypot(b.x - a.x, b.y - a.y), an = Math.atan2(b.y - a.y, b.x - a.x);
      if (POV.on) { povZoom(pinch.d / Math.max(20, d)); pinch.d = d; povLook(0, ((a.y + b.y) / 2 - pinch.my) * 0.5); pinch.my = (a.y + b.y) / 2; return; }
      S.tZoom = clamp(pinch.zoom * d / Math.max(20, pinch.d), zoomMin(), 4.5); if (PLAN.on) { PLAN.free = true; return; } S.tYaw = pinch.yaw - angDiff(an, pinch.a);
      S.tPitch = clamp(pinch.pitch + ((a.y + b.y) / 2 - pinch.my) * 0.006, PITCH_MIN, PITCH_MAX); return;
    }
    if (!moved && Math.hypot(dx, dy) < 3) { p.x -= dx; p.y -= dy; return; }
    moved = true;
    if (POV.on) { povLook(dx, dy); return; }
    if (btn !== 2 && !e.shiftKey && !PLAN.on) { S.tYaw -= dx * 0.008; S.tPitch = clamp(S.tPitch - dy * 0.006, PITCH_MIN, PITCH_MAX); }
    else {
      const s = BASE_SCALE * S.zoom, cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), sp = Math.max(0.3, Math.sin(S.pitch)), rx = -dx / s, uy = dy / (s * sp); PLAN.free = PLAN.on;
      S.follow = false; S.tCx = clamp(S.tCx + rx * cy + uy * sy, -1, W.C.size + 1); S.tCy = clamp(S.tCy - rx * sy + uy * cy, -1, W.C.size + 1); S.cx = S.tCx; S.cy = S.tCy;
    }
  });
  const up = e => {
    const had = ptrs.has(e.pointerId), n = ptrs.size; ptrs.delete(e.pointerId);
    if (ptrs.size < 2) pinch = null; if (!ptrs.size) cv.classList.remove('dragging');
    if (had && n === 1 && !moved && e.type === 'pointerup' && btn !== 2) onTap(e.clientX, e.clientY);
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); zoomBy(e.deltaY > 0 ? 0.9 : 1.11); }, { passive: false });

  const jz = $('joy'), knob = $('joyKnob');
  const jset = e => { const r = jz.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / (R * 0.75), y = -(e.clientY - r.top - R) / (R * 0.75); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    const k = JOY_MAX * Math.sqrt(Math.min(1, l));   /* progressif : à mi-course, un bon tiers de cette vitesse, pour se poser pile sur un point */
    joy.x = x * k; joy.y = y * k; knob.style.transform = `translate(${x * R * 0.6}px, ${-y * R * 0.6}px)`; S.follow = true; };
  jz.addEventListener('pointerdown', e => { joy.id = e.pointerId; try { jz.setPointerCapture(e.pointerId); } catch (err) { /* */ } jset(e); e.preventDefault(); });
  jz.addEventListener('pointermove', e => { if (e.pointerId === joy.id) jset(e); });
  const jend = e => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; };
  jz.addEventListener('pointerup', jend); jz.addEventListener('pointercancel', jend);

  window.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) || KART.on) return;   /* la course a ses propres touches (ui/kart-panel.js) */
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if ($('homeModal').classList.contains('show')) return;
    if (sleeping()) return;
    if (GOLF.on && golfKey(e)) return;
    if (inventeOpen()) { inventeKey(e); return; }
    if (passeportOpen()) { passeportKey(e); return; }
    if (livresOpen()) { livresKey(e); return; }
    if (maisonOpen()) { maisonKey(e); return; }
    if (PLACING.id) { placingKey(e); return; }
    if (TABLE.g && !S.dlg) { if (e.code === 'Escape') closeTable(); else if (/^(Digit|Numpad)[1-4]$/.test(e.code)) { const i = +e.code.slice(-1) - 1; if (i < tableTargets().length) tableTap(i); } return; }   /* à la table : 1, 2, 3 (4) pour les emplacements, Échap pour sortir */
    if ($('helpModal').classList.contains('show')) { if (['Enter', 'Space', 'Escape'].includes(e.code)) $('helpModal').classList.remove('show'); return; }
    if (['Enter', 'Space', 'KeyE'].includes(e.code)) { if (!e.repeat && !DRAFT.open) { if (S.dlg) doAction(); else guidePress(); } return; }   /* le gros bouton : celui du dialogue, ou celui de la bulle */
    if (e.code === 'KeyF') { if (!e.repeat && !S.dlg) doAction(true); return; }
    if (e.code === 'PageUp') { tilt(0.18); return; } if (e.code === 'PageDown') { tilt(-0.18); return; }
    if (e.code === 'KeyV') { if (!e.repeat) togglePas(); return; }
    if (e.code === 'KeyK' && CFG.calculatrice) { toggleCalc(); return; }
    if (e.code === 'KeyC') { if (!e.repeat) { if (DRAFT.open) closeDraft(); else openDraft(); } return; }
    if (e.code === 'KeyB') { toggleBag(); } else if (e.code === 'KeyL') releaseDelivery(); else if (e.code === 'KeyR') toggleRuler(); else if (e.code === 'KeyM') toggleMap(); else if (e.code === 'KeyH') askHint();
    else if (e.code === 'KeyN' && !S.dlg && EXPRESS.mode === 'express' && !EXPRESS.running) newCase();
    else if (e.code === 'Escape') { if (S.ruler) toggleRuler(); if (DRAFT.open) closeDraft(); $('bookModal').classList.remove('show'); closeEtapes(); closeRemarks(); closePopups(); }
    keys.add(e.code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) S.follow = true;
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
}

/* Le menu : fermé par un clic ailleurs */
function openMenu(on) { if (on) renderIci(); $('menuPanel').classList.toggle('show', on); $('btnMenu').classList.toggle('active', on); $('btnMenu').setAttribute('aria-expanded', String(on)); }
export const closePopups = () => openMenu(false);

function bindPopups() {
  $('btnMenu').addEventListener('click', ev => { ev.stopPropagation(); SFX.click(); openMenu(!$('menuPanel').classList.contains('show')); });
  $('menuPanel').addEventListener('click', ev => ev.stopPropagation());
  document.addEventListener('click', closePopups);
  $('gl').addEventListener('pointerdown', closePopups);
}
