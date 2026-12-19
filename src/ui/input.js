/* Commandes : clavier, souris, tactile, manette virtuelle, caméra. */
import { CITY_DEFS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { angDiff, BASE_SCALE, clamp, GRID, TAU } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { CFG, viewLocked } from '../game/config.js';
import { toMath, toWorld } from '../game/coords.js';
import { EXPRESS, expressAnswer, expressHint, expressReveal, newCase, setMode, setTier } from '../game/express.js';
import { curStep, doAction, nearNpc, walkTo } from '../game/investigation.js';
import { loadCity } from '../game/loader.js';
import { enterPov, leavePov, POV, POV_PITCH_MAX, POV_PITCH_MIN, povCamera, povLook, povZoom } from '../game/pov.js';
import { prog, SAVE, saveGame } from '../game/save.js';
import { clearSketch, SKETCH, SKETCH_TOOLS, sketchTap } from '../game/sketch.js';
import { S } from '../game/state.js';
import { TUTO, tutoSkip } from '../game/tuto.js';
import { W } from '../game/world.js';
import { GLR, makeCamera } from '../render/gl.js';
import { renderWardrobe } from './design.js';
import { closeDlg } from './dialog.js';
import { foldCardOnSmall, renderBook, syncToggles, updateCard } from './hud.js';
import { toast } from './toast.js';

const keys = new Set(), joy = { x: 0, y: 0, id: null };

/* Commandes brutes : ix (gauche −1 … droite +1), iy (arrière −1 … avant +1), course */
export function inputRaw() {
  let ix = joy.x, iy = joy.y;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1; if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1; if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
  return { ix: clamp(ix, -1, 1), iy: clamp(iy, -1, 1), run: keys.has('ShiftLeft') || keys.has('ShiftRight') || Math.hypot(joy.x, joy.y) > 0.92 };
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
  return POV.on ? povCamera(w, h) : makeCamera(S.yaw, S.pitch, S.cx, S.cy, 0, BASE_SCALE * S.zoom, w / 2, h * 0.52, w, h);
};

/* Bascule entre la vue du dessus et la vue derrière le détective */
export function setPov(on) {
  if (on === POV.on) return;
  if (on) { if (S.is2D) S.is2D = false; S.ruler = false; enterPov(); toast('Vue derrière le détective : ↑ ↓ pour avancer, ← → pour tourner'); }
  else { leavePov(); S.follow = true; S.tPitch = CITY_DEFS[W.id].pitch; }
  syncToggles();
}

export function snapPt(w) { const m = toMath(w.x, w.y), rx = Math.round(m[0]), ry = Math.round(m[1]); if (Math.hypot(m[0] - rx, m[1] - ry) < 0.3) { const q = toWorld([rx, ry]); return { x: q[0], y: q[1] }; } return { x: Math.round(w.x * 10) / 10, y: Math.round(w.y * 10) / 10 }; }

export function onTap(sx, sy) {
  SFX.ensure();
  const cam = curCam(), C = W.C;
  for (let i = 0; i < C.spots.length; i++) {
    const ms = C.spots[i], q = cam.proj(ms.x, ms.y, ms.z + 0.42);
    if (Math.hypot(sx - q.x, sy - q.y) < 18) { const p = prog(W.id); if (!p.spots.includes(i)) { p.spots.push(i); saveGame(); } SFX.click(); toast(`${ms.icon} ${ms.title} — ${ms.desc}`); return; }
  }
  const w = cam.unproj(sx, sy, 0);
  if (SKETCH.on) { $('sketchText').textContent = sketchTap(w); SFX.click(); return; }
  if (S.ruler) { const pt = snapPt(w); if (!S.rulerA || S.rulerB) { S.rulerA = pt; S.rulerB = null; SFX.click(); } else { S.rulerB = pt; SFX.talk(); } return; }
  if (S.dlg) return;
  for (const n of W.npcs) { if (n.hidden) continue; const q = cam.proj(n.x, n.y, n.z + 0.25); if (Math.hypot(sx - q.x, sy - q.y) < 22) { walkTo(n.x, n.y, () => { if (nearNpc(1.0)) doAction(); }); return; } }
  walkTo(w.x, w.y);
}

export function set2D(on) {
  setPov(false);
  S.is2D = on;
  if (on) { S.tYaw = 0; S.tPitch = Math.PI / 2 - 0.001; toast('Plan vu de dessus : x vers la droite, y vers le haut'); }
  else { const d = CITY_DEFS[W.id]; S.tYaw = d.yaw; S.tPitch = d.pitch; }
  syncToggles();
}

/* Vue imposée par la page d'accueil (game/config.js) : rétablie à chaque image si l'élève tente d'en changer */
export function enforceView() {
  if (!viewLocked()) return;
  if (CFG.vue === '2d') { if (POV.on) setPov(false); if (!S.is2D || S.tYaw !== 0 || S.tPitch !== PITCH_MAX) { S.is2D = true; S.tYaw = 0; S.tPitch = PITCH_MAX; syncToggles(); } }
  else if (CFG.vue === 'iso') { if (POV.on) setPov(false); if (S.is2D) set2D(false); if (S.tPitch > 1.3) S.tPitch = 1.3; }
  else if (CFG.vue === 'derriere' && !POV.on) setPov(true);
}

export const PITCH_MIN = 0.26, PITCH_MAX = Math.PI / 2 - 0.001;

export function tilt(d) {
  if (POV.on) POV.tPitch = clamp(POV.tPitch - d * 0.6, POV_PITCH_MIN, POV_PITCH_MAX);
  else { S.tPitch = clamp(S.tPitch + d, PITCH_MIN, PITCH_MAX); S.is2D = false; syncToggles(); }
  SFX.click();
}
/* zoom : k > 1 rapproche */
export function zoomBy(k) { if (POV.on) povZoom(1 / k); else S.tZoom = clamp(S.tZoom * k, 0.4, 4.5); }
export function rotateBy(a) {
  if (POV.on) { POV.tHead -= a; POV.manualT = 0; return; }
  S.tYaw += a; S.is2D = false; if (S.tPitch > 1.5) S.tPitch = CITY_DEFS[W.id].pitch; syncToggles();
}

export function toggleMap() {
  if (POV.on) { setPov(false); S.follow = false; S.tZoom = Math.min(1.0, Math.min(GLR.size.W, GLR.size.H) / 760); S.tCx = 9; S.tCy = 9; return; }
  if (S.follow && S.tZoom > 1.3) { S.follow = false; S.tZoom = Math.min(1.0, Math.min(GLR.size.W, GLR.size.H) / 760); S.tCx = 9; S.tCy = 9; }
  else { S.follow = true; S.tZoom = 3.0; }
}

export function bindEvents() {
  const cv = $('gl');
  $('btnAxes').addEventListener('click', () => { S.showAxes = !S.showAxes; syncToggles(); SFX.click(); });
  $('btnGrid').addEventListener('click', () => { S.showGrid = !S.showGrid; syncToggles(); SFX.click(); });
  $('btnLabels').addEventListener('click', () => { S.showLabels = !S.showLabels; syncToggles(); SFX.click(); });
  $('btnGps').addEventListener('click', () => { S.gps = !S.gps; syncToggles(); SFX.click(); });
  $('btnRuler').addEventListener('click', () => { S.ruler = !S.ruler; if (S.ruler) SKETCH.on = false; S.rulerA = S.rulerB = null; $('rulerText').textContent = 'Règle : clique un premier point, puis un second'; syncToggles(); SFX.click(); });
  SKETCH_TOOLS.forEach(([k, label]) => { const b = document.createElement('button'); b.className = 'seg-btn'; b.dataset.tool = k; b.textContent = label; $('sketchTools').appendChild(b); });
  $('sketchTools').addEventListener('click', ev => { const b = ev.target.closest('[data-tool]'); if (!b) return; SKETCH.tool = b.dataset.tool; SKETCH.pending = null; syncToggles(); SFX.click(); });
  $('btnPencil').addEventListener('click', () => { SKETCH.on = !SKETCH.on; if (SKETCH.on) { S.ruler = false; $('sketchText').textContent = 'Clique le plan : les tracés s\'accrochent au quadrillage.'; } SKETCH.pending = null; syncToggles(); SFX.click(); });
  $('btnClearSketch').addEventListener('click', () => { clearSketch(); $('sketchText').textContent = 'Brouillon effacé.'; SFX.click(); });
  $('btnClearRuler').addEventListener('click', () => { S.rulerA = S.rulerB = null; $('rulerText').textContent = 'Règle : clique un premier point, puis un second'; });
  $('btnView2D').addEventListener('click', () => { SFX.click(); set2D(!S.is2D); });
  $('btnPov').addEventListener('click', () => { SFX.click(); setPov(!POV.on); });
  $('btnGrade').addEventListener('click', () => { $('btnBook').click(); });
  $('btnDesign').addEventListener('click', () => { renderWardrobe(); const pn = $('designPanel'); pn.classList.toggle('show'); $('btnDesign').classList.toggle('active', pn.classList.contains('show')); SFX.click(); });
  $('btnCloseDesign').addEventListener('click', () => { $('designPanel').classList.remove('show'); $('btnDesign').classList.remove('active'); });
  $('sldTilt').addEventListener('input', e => { setPov(false); S.tPitch = clamp(Number(e.target.value) * Math.PI / 180, PITCH_MIN, PITCH_MAX); S.is2D = false; syncToggles(); });
  $('sldYaw').addEventListener('input', e => { const v = Number(e.target.value) * Math.PI / 180; S.tYaw = S.yaw + angDiff(v, S.yaw); });
  $('btnTiltUp').addEventListener('click', () => tilt(0.18));
  $('btnTiltDown').addEventListener('click', () => tilt(-0.18));
  $('btnFoldCase').addEventListener('click', () => { const cc = $('caseCard'); cc.classList.toggle('collapsed'); $('btnFoldCase').textContent = cc.classList.contains('collapsed') ? '+' : '−'; });
  const hint = () => {
    if (EXPRESS.mode === 'tuto') return;
    if (EXPRESS.mode !== 'story') { expressHint(); SFX.click(); return; }
    if (!curStep()) { const p = prog(W.id); p.step = 0; p.fails = 0; p.stars = []; p.intro = false; saveGame(); loadCity(W.id); return; }
    $('caseHint').classList.toggle('show'); $('caseCard').classList.remove('collapsed'); SFX.click();
  };
  $('btnCaseHint').addEventListener('click', hint);
  $('btnValues').addEventListener('click', () => { S.tableShow = !S.tableShow; SAVE.design = { ...(SAVE.design || {}), tableShow: S.tableShow }; saveGame(); updateCard(); SFX.click(); });
  $('modeTabs').addEventListener('click', ev => { const b = ev.target.closest('[data-mode]'); if (!b) return; SFX.click(); closeDlg(true); setMode(b.dataset.mode); });
  $('expLvls').addEventListener('click', ev => { const b = ev.target.closest('[data-tier]'); if (!b) return; SFX.click(); setTier(b.dataset.tier === 'auto' ? 'auto' : Number(b.dataset.tier)); });
  $('btnAnswer').addEventListener('click', () => { SFX.click(); expressAnswer(); });
  $('btnReveal').addEventListener('click', () => { SFX.click(); expressReveal(); });
  $('btnNextCase').addEventListener('click', () => { SFX.click(); if (EXPRESS.mode === 'tuto') tutoSkip(); else newCase(); });
  $('btnClasse').addEventListener('click', () => { SFX.click(); S.classe = !S.classe; document.body.classList.toggle('classe', S.classe); $('btnClasse').classList.toggle('active', S.classe); updateCard(); });
  $('btnAudio').addEventListener('click', () => { S.muted = !S.muted; $('audioIcon').textContent = S.muted ? '🔇' : '🔊'; });
  $('btnHelp').addEventListener('click', () => { $('helpIntro').textContent = "Incarne le détective et résous les enquêtes mathématiques de chaque ville."; $('btnStart').textContent = 'Reprendre'; $('helpModal').classList.add('show'); });
  $('btnCloseHelp').addEventListener('click', () => $('btnStart').click());
  $('btnBook').addEventListener('click', () => { TUTO.ev.book = true; renderBook(); $('bookModal').classList.add('show'); SFX.click(); });
  $('btnCloseBook').addEventListener('click', () => $('bookModal').classList.remove('show'));
  $('btnAct').addEventListener('click', () => doAction());
  $('btnInspect').addEventListener('click', () => doAction(true));
  $('btnRotL').addEventListener('click', () => rotateBy(-Math.PI / 4));
  $('btnRotR').addEventListener('click', () => rotateBy(Math.PI / 4));
  $('btnZoomIn').addEventListener('click', () => zoomBy(1.25));
  $('btnZoomOut').addEventListener('click', () => zoomBy(1 / 1.25));
  $('btnMap').addEventListener('click', toggleMap);
  $('compassBox').addEventListener('click', () => { if (POV.on) return; S.tYaw = Math.round(S.yaw / TAU) * TAU; toast('Nord en haut'); });

  /* carte : glisser = déplacer, clic droit / Maj / deux doigts = pivoter, tap = marcher */
  const ptrs = new Map(); let moved = false, btn = 0, pinch = null;
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && !S.touch) { S.touch = true; $('joy').classList.add('show'); }
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* sans capture */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) { moved = false; btn = e.button; cv.classList.add('dragging'); }
    else if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = { d: Math.hypot(b.x - a.x, b.y - a.y), a: Math.atan2(b.y - a.y, b.x - a.x), zoom: S.tZoom, yaw: S.tYaw, pitch: S.tPitch, my: (a.y + b.y) / 2 }; moved = true; }
  });
  cv.addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') S.hover = snapPt(curCam().unproj(e.clientX, e.clientY, 0));
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2 && pinch) {
      const [a, b] = [...ptrs.values()], d = Math.hypot(b.x - a.x, b.y - a.y), an = Math.atan2(b.y - a.y, b.x - a.x);
      if (POV.on) { povZoom(pinch.d / Math.max(20, d)); pinch.d = d; povLook(0, ((a.y + b.y) / 2 - pinch.my) * 0.5); pinch.my = (a.y + b.y) / 2; return; }
      S.tZoom = clamp(pinch.zoom * d / Math.max(20, pinch.d), 0.4, 4.5); S.tYaw = pinch.yaw - angDiff(an, pinch.a);
      S.tPitch = clamp(pinch.pitch + ((a.y + b.y) / 2 - pinch.my) * 0.006, PITCH_MIN, PITCH_MAX); S.is2D = false; return;
    }
    if (!moved && Math.hypot(dx, dy) < 3) { p.x -= dx; p.y -= dy; return; }
    moved = true;
    if (POV.on) { povLook(dx, dy); return; }
    if (btn === 2 || e.shiftKey) { S.tYaw -= dx * 0.008; S.tPitch = clamp(S.tPitch - dy * 0.006, PITCH_MIN, PITCH_MAX); S.is2D = false; }
    else {
      const s = BASE_SCALE * S.zoom, cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), sp = Math.max(0.3, Math.sin(S.pitch)), rx = -dx / s, uy = dy / (s * sp);
      S.follow = false; S.tCx = clamp(S.tCx + rx * cy + uy * sy, -1, GRID + 1); S.tCy = clamp(S.tCy - rx * sy + uy * cy, -1, GRID + 1); S.cx = S.tCx; S.cy = S.tCy;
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
    foldCardOnSmall(); joy.x = x; joy.y = y; knob.style.transform = `translate(${x * R * 0.6}px, ${-y * R * 0.6}px)`; S.follow = true; };
  jz.addEventListener('pointerdown', e => { joy.id = e.pointerId; try { jz.setPointerCapture(e.pointerId); } catch (err) { /* */ } jset(e); e.preventDefault(); });
  jz.addEventListener('pointermove', e => { if (e.pointerId === joy.id) jset(e); });
  const jend = e => { if (e.pointerId !== joy.id) return; joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; };
  jz.addEventListener('pointerup', jend); jz.addEventListener('pointercancel', jend);

  window.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if ($('helpModal').classList.contains('show')) { if (e.code === 'Enter' || e.code === 'Space') $('btnStart').click(); return; }
    if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter') { if (!e.repeat) doAction(); return; }
    if (e.code === 'KeyF') { if (!e.repeat && !S.dlg) doAction(true); return; }
    if (e.code === 'PageUp') { tilt(0.18); return; } if (e.code === 'PageDown') { tilt(-0.18); return; }
    if (e.code === 'KeyV') { if (!e.repeat && !viewLocked()) setPov(!POV.on); return; }
    if (e.code === 'KeyC') { if (!e.repeat) $('btnPencil').click(); return; }
    if (e.code === 'KeyR') $('btnRuler').click(); else if (e.code === 'KeyM') toggleMap(); else if (e.code === 'KeyH') hint();
    else if (e.code === 'KeyN' && !S.dlg && EXPRESS.mode === 'express' && !EXPRESS.running) newCase();
    else if (e.code === 'Escape') { if (S.ruler) $('btnRuler').click(); if (SKETCH.on) $('btnPencil').click(); $('bookModal').classList.remove('show'); }
    keys.add(e.code);
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) S.follow = true;
  });
  window.addEventListener('keyup', e => keys.delete(e.code));
  window.addEventListener('blur', () => keys.clear());
}
