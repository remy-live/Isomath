/* Point d'entrée : boucle de jeu et démarrage. */
import { CITY_DEFS, CITY_ORDER, floorsOf, QUESTS } from './cities/index.js';
import { $ } from './core/dom.js';
import { M4 } from './core/math3d.js';
import { clamp, fmtCoord, fmtFr } from './core/util.js';
import { CHAPTERS } from './game/adventure-chapters.js';
import { ADV, advAction, advGoto, advSave, advSkip, advTap, advUndo, tickAdv } from './game/adventure.js';
import { tickAmbiance } from './game/ambiance.js';
import { adoptPet, ANIMALS, leavePet, petMet, petSave, walkPet } from './game/animals.js';
import { BOOKS, bookSave } from './game/books.js';
import { calcable, CALCS, calcSetting, setCalc, stepCalc, stepClue, stepHint } from './game/calc.js';
import { OUTFITS } from './game/characters.js';
import { CHASE, chaseMoves, chaseTalk, tickChase } from './game/chase.js';
import { donnees, FIND, toFind } from './game/cherche.js';
import { chessCheck, chessMoves, parseFen } from './game/chess.js';
import { CHRONO, tickChrono } from './game/chrono.js';
import { codeClear, CODES } from './game/codes.js';
import { CFG, viewLocked } from './game/config.js';
import { onFloor, toMath, toWorld } from './game/coords.js';
import { coinsLeft, currentGrade, useItem } from './game/cosmetics.js';
import { COURSE, courseTalk, startCourse, tickCourse } from './game/course.js';
import { DELIV, followDelivery, releaseDelivery, spotsAt, syncDelivery, tickHome } from './game/delivery.js';
import { startDepart } from './game/depart.js';
import { PASS, tickDoor } from './game/door.js';
import { ASC, floorHidden, goFloor, inLift, liftSpot, tickFloors } from './game/etages.js';
import { makeCase, TEMPLATES } from './game/express-cases.js';
import { caseContext, dailyCases, dailyCity, explainMiss, EXPRESS, exSave, fmtT, newCaseFrom, resultsCsv, setMode, setTier, spawnCats, startDaily, tickExpress } from './game/express.js';
import { updateFauna } from './game/fauna.js';
import { figProps } from './game/figprops.js';
import { trackSteps } from './game/footprints.js';
import { boxAction, boxes, canOpen, openBox } from './game/fouille.js';
import { FURNITURE } from './game/furniture.js';
import { doGadget, fireGadget, GAD, gadgetAction, gadgetAt, gadgetBeside, onTrack, passageAction, tickGadgets, useGadget } from './game/gadgets.js';
import { HAZ, tickHazards } from './game/hazards.js';
import { HUNT, huntAction, updateHuntLine } from './game/hunt.js';
import { DEPART, departTap, leaveDepart, skipDepart, tickDepart } from './game/ile.js';
import { curStep, doAction, findInteract, hailWalker, tickAutoSteps, tickHail, tickMeet, walkTo } from './game/investigation.js';
import { LECONS, lessonFor, lessonToReview, notionsOf, startLesson } from './game/lecons.js';
import { LIFT } from './game/lift-core.js';
import { loadCity } from './game/loader.js';
import { goMaison, maisonSave, maisonTargets, putFurniture, roomOpen, solvedCount, tickMaison, whyNot } from './game/maison.js';
import { NAV } from './game/nav.js';
import { axesShown, PLAN, setPlan, tickPlan } from './game/plan.js';
import { POV, povCamera, povInput, updatePov } from './game/pov.js';
import { curProfile, profiles, profilesOn, takePicked } from './game/profiles.js';
import { PUZZLES } from './game/puzzles.js';
import { finishRun, houseRecord, replay, runClock, tickRun } from './game/reprise.js';
import { REV, tickReveal } from './game/reveal.js';
import { earnPov, povReserve } from './game/reward.js';
import { bagItems, codeAction, codeFinds, doCodeAction, emptyBag, hasItem, SAC, usesBag } from './game/sacoche.js';
import { isDone, lastCity, prog, SAVE, saveGame, starSum } from './game/save.js';
import { SHOP_COINS, SHOP_ROOM } from './game/shop-core.js';
import { SIDE, sideAction } from './game/sidequests.js';
import { clearView, inSight } from './game/sight.js';
import { chooseSimple, setSimple, SIMPLE, tickSimple, wantsSimple } from './game/simple.js';
import { recordSkill } from './game/skills.js';
import { SOKO_LEVELS, solveSoko } from './game/sokoban-core.js';
import { SOKO, sokoDone } from './game/sokoban.js';
import { S, TELE } from './game/state.js';
import { recordMiss, recordSolved, themeOf } from './game/suivi.js';
import { closeTable, resetTable, solveTable, TABLE, tableTap, tableTargets } from './game/tabletop.js';
import { curTheme, cycleTheme, THEMES } from './game/themes.js';
import { pushTraces, traceKnown } from './game/traces.js';
import { doorAction, trialBest, TRIALS } from './game/trials.js';
import { TROPHIES, trophyParts } from './game/trophies.js';
import { variante } from './game/variantes.js';
import { VISIT, visitAction, visitShops } from './game/visit.js';
import { placeVehicle, SPEED, updateSim, vehicleBox, W } from './game/world.js';
import { collectInstances, initMeshes } from './render/actors.js';
import { GLR } from './render/gl.js';
import { MARKS } from './render/guide-marks.js';
import { drawOverlay, resizeOverlay } from './render/overlay.js';
import { evaluate } from './ui/calc.js';
import { updateDebug } from './ui/debug.js';
import { applyDesign, applyFete, buildDesignPanel, dressPlayer } from './ui/design.js';
import { closeDlg, openDlg } from './ui/dialog.js';
import { beacons, clearDraft, closeDraft, DRAFT, openDraft, placeBeacon, questionFigure, updateMiniMap } from './ui/draft.js';
import { guidePress, tickGuide } from './ui/guide.js';
import { cityClock, cityUnlocked, openHome, playMode, storyCity, syncPas, tickCard, tickClock, updateCard } from './ui/hud.js';
import { bindEvents, cameraMoved, curCam, enforceView, inputRaw, inputVec, onTap, recenter, set2D, setPov, tickPas, togglePas } from './ui/input.js';
import { TROUSSE } from './ui/instruments.js';
import { tickLiftPanel } from './ui/lift-panel.js';
import { openLivres } from './ui/livres-panel.js';
import { doMaison, enterMaison, PLACING, placingKey, startPlacing } from './ui/maison-panel.js';
import { enterGame, openProfiles } from './ui/profiles-panel.js';
import { bilan, openSuivi } from './ui/suivi-panel.js';
import { tickVitrine, turntable } from './ui/vitrine.js';
import { colDist } from './world/kit.js';

let lastT = performance.now(), fpsT = lastT, fpsN = 0;

export function step(dt) {
  const e = Math.min(1, dt * 8.5), P = W.player;
  const raw = inputRaw();
  updateSim(dt, S.dlg || ASC.ride ? { mag: 0 } : (POV.on ? povInput(raw.ix, raw.iy, raw.run, dt, raw.stick) : inputVec()));
  if (POV.on) updatePov(dt);
  tickFloors(dt);
  trackSteps(); tickAdv(); tickDoor(); tickMeet(dt); tickChrono(); tickGadgets(dt); tickHazards(dt); tickAmbiance(dt); tickCourse(dt); tickChase(dt); tickAutoSteps(); tickRun(dt); tickReveal(dt); tickPlan(); tickHail(); tickMaison(dt);
  tickExpress(dt); tickDepart(dt); tickSimple(dt); tickLiftPanel(); tickPas(dt); enforceView();
  syncDelivery(EXPRESS.mode === 'story' ? curStep() : EXPRESS.running ? EXPRESS.cur : null); followDelivery(dt); tickHome(dt);
  if (P.animT > 0) { P.animT -= dt; if (P.animT <= 0) P.anim = ''; }
  if (S.follow && !W.C.fixedView) { [S.tCx, S.tCy] = S.aim || [P.x, P.y]; }   /* fixedView (l'Entrepôt) : la caméra reste sur toute la salle */
  S.yaw += (S.tYaw - S.yaw) * e; S.pitch += (S.tPitch - S.pitch) * e; S.zoom += (S.tZoom - S.zoom) * e;
  S.cx += (S.tCx - S.cx) * Math.min(1, dt * 6); S.cy += (S.tCy - S.cy) * Math.min(1, dt * 6);
}

export function render(dt) {
  const vis = GLR.resize(); tickVitrine(dt);
  resizeOverlay(vis);
  const cam = curCam(), inst = [];
  collectInstances(inst, cam, vis);
  const away = floorHidden(), statics = away ? [] : [{ mesh: W.mesh }]; if (!away && (S.showGrid || PLAN.on)) statics.push({ mesh: W.gridMesh });
  if (!away && axesShown()) W.axes.forEach(a => { if (a.k > 0) { const { ox, oy } = W.C.math; inst.push({ mesh: a.mesh, M: a.k === 1 ? M4.I() : M4.mul(M4.T(ox, oy, 0), a.i ? M4.S(1, a.k, 1) : M4.S(a.k, 1, 1), M4.T(-ox, -oy, 0)), air: true, noLine: true }); } });
  /* à l'intérieur d'une maison (C.indoor) : ni neige ni feuilles d'automne sur le sol et les meubles */
  const T0 = curTheme(), T = T0.cycle ? cycleTheme(W.time) : T0; S.T = T;   /* « Journée qui passe » : l'ambiance dépend de l'heure */
  /* W.C.bg : un lieu impose la couleur de ce qui l'entoure (le noir de l'espace, l'ombre d'une galerie souterraine) */
  GLR.frame(cam, { T: { ...T, ...(W.C.indoor ? { snow: 0, autumn: 0, spring: 0 } : W.C.noSnow ? { snow: 0 } : {}), ...(W.C.bg ? { bg: W.C.bg, sky: [W.C.bg, W.C.bg] } : {}) }, mode: S.plain ? 0 : S.mode, clip: W.C.clip, time: W.time, wind: W.C.indoor || W.C.fete ? 0 : S.weather === 'orage' ? 2.2 : 1 }, statics, inst, W.shadow);
  drawOverlay(cam, vis, dt); tickGuide(cam, dt);
  updateMiniMap(performance.now()); updateDebug(); tickClock(); tickCard();
  TELE.inst = inst.length;
  if (POV.on || TELE.pasT !== Math.ceil(povReserve().sec)) { TELE.pasT = Math.ceil(povReserve().sec); syncPas(); }
  $('btnRecenter').classList.toggle('show', cameraMoved());
  if ((TELE.huntT = (TELE.huntT || 0) + 1) % 20 === 0) updateHuntLine();
  const P = W.player, it = S.dlg ? null : findInteract(), lbl = S.dlg ? '➜ Continuer' : (it.label || '🔍 Inspecter ici');
  if ($('actLbl').textContent !== lbl) { $('actLbl').textContent = lbl; $('btnAct').classList.toggle('talk', !!it && (it.kind === 'npc' || it.kind === 'walker' || it.kind === 'look')); }
  $('btnFree').classList.toggle('show', !!DELIV.carried && !S.dlg);
  const tg = Math.round(S.pitch * 180 / Math.PI), yd = Math.round(((S.yaw * 180 / Math.PI) % 360 + 360) % 360);
  if (TELE.tilt !== tg) { TELE.tilt = tg; $('sldTilt').value = tg; $('valTilt').textContent = tg + '°'; }
  if (TELE.yawd !== yd) { TELE.yawd = yd; $('sldYaw').value = yd; $('valYaw').textContent = yd + '°'; }
  const tm = EXPRESS.mode === 'express' || EXPRESS.mode === 'daily' ? `⏱ ${fmtT(EXPRESS.t)}` : runClock(); if ($('caseTimer').textContent !== tm) $('caseTimer').textContent = tm;
  const gt = EXPRESS.mode === 'story' ? tm : ''; if ($('guideTime').textContent !== gt) { $('guideTime').textContent = gt; $('guideTime').hidden = !gt; }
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
  if (!GLR.init($('gl'))) { document.querySelector('.splash span').textContent = 'Ce jeu a besoin de WebGL. Active l\'accélération graphique du navigateur ou essaie un autre navigateur.'; return; }   /* l'écran de chargement reste, et le dit */
  S.theme = clamp(Number((SAVE.design || {}).theme) || 0, 0, THEMES.length - 1);
  S.outfit = clamp(Number((SAVE.design || {}).outfit) || 0, 0, OUTFITS.length - 1);
  S.lite = !!(SAVE.design || {}).lite || CFG.leger;
  S.fete = (SAVE.design || {}).fete || 'auto';
  S.weather = CFG.meteo || (SAVE.design || {}).weather || 'beau';
  S.feteApplied = (SAVE.design || {}).feteApplied || 'aucune';
  S.tableShow = !!CFG.valeurs;   /* valeurs des cases de Pythagoria : seulement si l'enseignant les impose */
  if (CFG.theme) { const k = THEMES.findIndex(t => t.id === CFG.theme); if (k >= 0) S.theme = k; }
  applyFete();   /* la fête du jour apporte son ambiance et sa météo */
  for (const k of ['ville', 'mode', 'design']) document.body.classList.toggle('lock-' + k, CFG.lock.has(k));
  document.body.classList.toggle('lock-vue', viewLocked()); document.body.classList.toggle('lock-2d', viewLocked() && CFG.vue === '2d');
  GLR.resize(); initMeshes(); buildDesignPanel(); bindEvents();
  setSimple(wantsSimple());
  const first = CITY_ORDER.includes(CFG.ville) ? CFG.ville : lastCity();
  loadCity(first, { quiet: true, snap: true }); applyDesign();
  if (CFG.vue === '2d') set2D(true); else if (CFG.vue === 'derriere') setPov(true);
  if (CFG.niveau) setTier(CFG.niveau);
  if (CFG.classe) $('btnClasse').click();
  /* avec des profils : « Qui joue ? » d'abord, sauf si l'on vient de le choisir (la page s'est rechargée avec sa partie) ou s'il n'y a qu'un joueur */
  if (profilesOn()) { const one = profiles().length === 1 && curProfile(); if (takePicked() || (one && one.seen)) enterGame(); else openProfiles(); }
  else if (CFG.intro) openHome(); else playMode(CFG.mode || 'story', CITY_ORDER.includes(CFG.ville) ? CFG.ville : undefined);
  document.body.classList.remove('loading');   /* l'écran de chargement (index.html) s'efface : la bonne interface est en place */
  /* Accès console et tests automatiques (voir tests/) */
  window.IsoMacro = { toMath, FIND, toFind, donnees, lessonToReview, floorsOf, goFloor, ASC, onFloor, spotsAt, inLift, liftSpot, leaveDepart, LECONS, notionsOf, lessonFor, startLesson, boxes, canOpen, bilan, openSuivi, recordMiss, recordSolved, themeOf, isDone, variante, stepHint, boxAction, openBox, setPlan, PLAN, vehicleBox, placeVehicle, replay, finishRun, houseRecord, starSum, turntable, DEPART, SIMPLE, MARKS, startDepart, skipDepart, setSimple, chooseSimple, departTap, guidePress, inSight, clearView, parseFen, chessMoves, chessCheck, BOOKS, PUZZLES, bookSave, openLivres, enterMaison, goMaison, putFurniture, whyNot, maisonSave, petSave, petMet, adoptPet, leavePet, walkPet, startPlacing, PLACING, placingKey, maisonTargets, doMaison, solvedCount, roomOpen, TROPHIES, FURNITURE, ANIMALS, trophyParts, saveGame, profiles, figProps, REV, pushTraces, traceKnown, hailWalker, HAZ, onTrack, TABLE, solveTable, closeTable, tableTap, tableTargets, resetTable, CALCS, stepCalc, calcable, calcSetting, setCalc, stepClue, updateCard, SAC, CODES, codeAction, doCodeAction, codeFinds, codeClear, hasItem, bagItems, usesBag, emptyBag, updateFauna, DELIV, releaseDelivery, SPEED, fireGadget, COURSE, startCourse, courseTalk, CHASE, chaseTalk, chaseMoves, placeBeacon, beacons, GAD, doGadget, gadgetAction, gadgetAt, gadgetBeside, useGadget, passageAction, visitShops, CHRONO, PASS, VISIT, visitAction, LIFT, cityClock, SHOP_ROOM, SHOP_COINS, advTap, curCam, openDlg, TROUSSE, tickAdv, THEMES, ADV, CHAPTERS, advGoto, advAction, advSave, advSkip, advUndo, SOKO, SOKO_LEVELS, solveSoko, sokoDone, findInteract, SAVE, LOOK_FOR_TEST: o => ({ kind: 'look', o }), HUNT, huntAction, doorAction, TRIALS, trialBest, SIDE, sideAction, fmtCoordForTest: fmtCoord, closeDlgForTest: () => closeDlg(true), povReserve, earnPov, togglePas, playMode, openHome, cityUnlocked, storyCity, recenter, evaluate, spawnCatsForTest: spawnCats, dressPlayer, DRAFT, clearDraft, questionFigure, openDraft, closeDraft, explainMiss, recordSkill, useItem, coinsLeft, currentGrade, onTap, CFG, setTier, EXPRESS, caseContext, makeCase, TEMPLATES, setMode, newCaseFrom, startDaily, dailyCases, dailyCity, exSave, resultsCsv, POV, povCamera, setPov, S, W, NAV, QUESTS, CITY_ORDER, CITY_DEFS, TELE, loadCity, doAction, walkTo, prog, toWorld, step, render, curStep, colDist };
  requestAnimationFrame(loop);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
