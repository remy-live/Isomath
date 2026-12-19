/* Point d'entrée : boucle de jeu et démarrage. */
import { CITY_DEFS, CITY_ORDER, NB_TXT, QUESTS } from './cities/index.js';
import { $ } from './core/dom.js';
import { clamp, fmtFr } from './core/util.js';
import { SFX } from './game/audio.js';
import { OUTFITS } from './game/characters.js';
import { CFG, viewLocked } from './game/config.js';
import { toMath, toWorld } from './game/coords.js';
import { coinsLeft, currentGrade, useItem } from './game/cosmetics.js';
import { makeCase, TEMPLATES } from './game/express-cases.js';
import { caseContext, dailyCases, dailyCity, explainMiss, EXPRESS, exSave, fmtT, resultsCsv, setMode, setTier, startDaily, tickExpress } from './game/express.js';
import { curStep, doAction, findInteract, walkTo } from './game/investigation.js';
import { loadCity } from './game/loader.js';
import { NAV } from './game/nav.js';
import { POV, povCamera, povInput, updatePov } from './game/pov.js';
import { isDone, prog, SAVE, saveGame } from './game/save.js';
import { SKETCH, sketchTap } from './game/sketch.js';
import { recordSkill } from './game/skills.js';
import { S, TELE } from './game/state.js';
import { THEMES } from './game/themes.js';
import { tickTuto, TUTO, TUTO_STEPS } from './game/tuto.js';
import { updateSim, W } from './game/world.js';
import { collectInstances, initMeshes } from './render/actors.js';
import { GLR } from './render/gl.js';
import { drawOverlay, resizeOverlay } from './render/overlay.js';
import { applyDesign, buildDesignPanel, dressPlayer } from './ui/design.js';
import { openDlg } from './ui/dialog.js';
import { bindEvents, curCam, enforceView, inputRaw, inputVec, onTap, set2D, setPov } from './ui/input.js';
import { colDist } from './world/kit.js';

let lastT = performance.now(), fpsT = lastT, fpsN = 0;

export function step(dt) {
  const e = Math.min(1, dt * 8.5), P = W.player;
  const raw = inputRaw();
  updateSim(dt, S.dlg ? { mag: 0 } : (POV.on ? povInput(raw.ix, raw.iy, raw.run, dt) : inputVec()));
  if (POV.on) updatePov(dt);
  tickExpress(dt); tickTuto(dt); enforceView();
  /* Pythagoria : la case où se tient le détective révèle sa valeur (si les valeurs sont cachées) ; on recache tout à chaque nouvel objectif */
  if (W.C.table) {
    const goal = EXPRESS.mode === 'story' ? 's' + prog(W.id).step : EXPRESS.cur;
    if (S.seenGoal !== goal) { S.seenGoal = goal; S.seen = new Set(); }
    const m = toMath(P.x, P.y), i = Math.round(m[0]), j = Math.round(m[1]);
    if (Math.hypot(m[0] - i, m[1] - j) < 0.32 && i >= 1 && j >= 1 && i <= W.C.table.n && j <= W.C.table.n) S.seen.add(i + ',' + j);
    const tr = EXPRESS.running && EXPRESS.cur && EXPRESS.cur.trails;   /* traces de pattes : elles apparaissent quand on passe près d'elles */
    if (tr) for (const col of tr) for (let jj = 1; jj <= W.C.table.n; jj++) if (Math.hypot(m[0] - col, m[1] - jj) < 1.6) S.seen.add(col + ',' + jj);
  }
  if (P.animT > 0) { P.animT -= dt; if (P.animT <= 0) P.anim = ''; }
  if (S.follow) { S.tCx = P.x; S.tCy = P.y; }
  S.yaw += (S.tYaw - S.yaw) * e; S.pitch += (S.tPitch - S.pitch) * e; S.zoom += (S.tZoom - S.zoom) * e;
  S.cx += (S.tCx - S.cx) * Math.min(1, dt * 6); S.cy += (S.tCy - S.cy) * Math.min(1, dt * 6);
}

export function render(dt) {
  const vis = GLR.resize();
  resizeOverlay(vis);
  const cam = curCam(), inst = [];
  collectInstances(inst, cam, vis);
  const statics = [{ mesh: W.mesh }]; if (S.showGrid) statics.push({ mesh: W.gridMesh }); if (S.showAxes) statics.push({ mesh: W.axesMesh });
  GLR.frame(cam, { T: THEMES[S.theme], mode: S.mode, clip: W.C.clip, time: W.time }, statics, inst, W.shadow);
  drawOverlay(cam, vis, dt);
  TELE.inst = inst.length;
  $('compassNeedle').setAttribute('transform', `rotate(${(-S.yaw * 180 / Math.PI).toFixed(1)})`);
  const P = W.player, it = S.dlg ? null : findInteract(), lbl = S.dlg ? '➜ Continuer' : (it.label || '🔍 Inspecter ici');
  if ($('actLbl').textContent !== lbl) { $('actLbl').textContent = lbl; $('btnAct').classList.toggle('talk', !!it && (it.kind === 'npc' || it.kind === 'walker' || it.kind === 'look')); $('btnInspect').classList.toggle('show', !!it && it.kind !== 'inspect' && it.kind !== 'solve'); }
  const tg = Math.round(S.pitch * 180 / Math.PI), yd = Math.round(((S.yaw * 180 / Math.PI) % 360 + 360) % 360);
  if (TELE.tilt !== tg) { TELE.tilt = tg; $('sldTilt').value = tg; $('valTilt').textContent = tg + '°'; }
  if (TELE.yawd !== yd) { TELE.yawd = yd; $('sldYaw').value = yd; $('valYaw').textContent = yd + '°'; }
  const tm = EXPRESS.mode !== 'express' && EXPRESS.mode !== 'daily' ? '' : `⏱ ${fmtT(EXPRESS.t)}`; if ($('caseTimer').textContent !== tm) $('caseTimer').textContent = tm;
  if (S.gps) { const txt = `📍 Détective : ${(() => { const m = toMath(P.x, P.y); return `(${fmtFr(m[0], 1)} ; ${fmtFr(m[1], 1)})`; })()}`; if ($('coordText').textContent !== txt) $('coordText').textContent = txt; }
  else if ($('coordText').textContent !== '📏') $('coordText').textContent = '📏';
}

export function loop(now) {
  const dt = clamp((now - lastT) * 0.001, 0, 0.05); lastT = now;   /* l'horodatage de la première image peut précéder performance.now() */
  step(dt); render(dt);
  fpsN++; if (now - fpsT > 500) { TELE.fps = Math.round(fpsN * 1000 / (now - fpsT)); fpsN = 0; fpsT = now; }
  requestAnimationFrame(loop);
}

export function boot() {
  if (!GLR.init($('gl'))) { document.body.insertAdjacentHTML('beforeend', '<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-weight:700">Ce jeu a besoin de WebGL. Active l\'accélération graphique du navigateur ou essaie un autre navigateur.</div>'); return; }
  S.theme = clamp(Number((SAVE.design || {}).theme) || 0, 0, THEMES.length - 1);
  S.outfit = clamp(Number((SAVE.design || {}).outfit) || 0, 0, OUTFITS.length - 1);
  S.lite = !!(SAVE.design || {}).lite || CFG.leger;
  S.tableShow = CFG.valeurs !== null ? CFG.valeurs : !!(SAVE.design || {}).tableShow;
  if (CFG.theme) { const k = THEMES.findIndex(t => t.id === CFG.theme); if (k >= 0) S.theme = k; }
  for (const k of ['ville', 'mode', 'design']) document.body.classList.toggle('lock-' + k, CFG.lock.has(k));
  document.body.classList.toggle('lock-vue', viewLocked()); document.body.classList.toggle('lock-2d', viewLocked() && CFG.vue === '2d');
  GLR.resize(); initMeshes(); buildDesignPanel(); bindEvents();
  const first = CITY_ORDER.includes(CFG.ville) ? CFG.ville : CITY_ORDER.includes(SAVE.last) ? SAVE.last : 'grid';
  loadCity(first, { quiet: true, snap: true }); applyDesign();
  if (CFG.vue === '2d') set2D(true); else if (CFG.vue === 'derriere') setPov(true);
  if (CFG.niveau) setTier(CFG.niveau);
  if (CFG.classe) $('btnClasse').click();
  const fresh = !Object.values(SAVE.cities).some(c => c.step > 0 || c.intro);
  $('helpIntro').textContent = `Le Compas d'Or a été volé au Musée des Sciences et démonté en ${NB_TXT} morceaux, cachés dans ${NB_TXT} villes. Incarne le détective : chaque indice est un petit problème de géométrie.`;
  $('btnStart').textContent = fresh ? "Commencer l'enquête →" : "Reprendre l'enquête →";
  $('helpModal').classList.add('show');
  const start = mode => {
    SFX.ensure(); $('helpModal').classList.remove('show');
    if (S.started) return;
    S.started = true;
    if (mode && mode !== 'story') { setMode(mode); return; }
    const p = prog(W.id), q = QUESTS[W.id]; if (!p.intro && !isDone(W.id)) { p.intro = true; saveGame(); openDlg([{ who: '📁 ' + q.title, text: q.intro }]); }
  };
  $('btnStart').addEventListener('click', () => start(CFG.mode));
  $('btnTuto').addEventListener('click', () => start('tuto'));
  if (CFG.lock.has('mode')) $('btnTuto').style.display = 'none';
  if (!CFG.intro) { $('helpModal').classList.remove('show'); start(CFG.mode); }
  /* Accès console et tests automatiques (voir tests/) */
  window.IsoMacro = { dressPlayer, SKETCH, sketchTap, explainMiss, recordSkill, useItem, coinsLeft, currentGrade, onTap, TUTO, TUTO_STEPS, CFG, setTier, EXPRESS, caseContext, makeCase, TEMPLATES, setMode, startDaily, dailyCases, dailyCity, exSave, resultsCsv, POV, povCamera, setPov, S, W, NAV, QUESTS, CITY_ORDER, CITY_DEFS, TELE, loadCity, doAction, walkTo, prog, toWorld, step, render, curStep, colDist };
  requestAnimationFrame(loop);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
