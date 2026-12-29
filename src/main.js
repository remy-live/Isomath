/* Point d'entrée : boucle de jeu et démarrage. */
import { CITY_DEFS, CITY_ORDER, floorsOf, QUESTS } from './cities/index.js';
import { evaluate } from './core/calcul.js';
import { $ } from './core/dom.js';
import { M4 } from './core/math3d.js';
import { qrModules } from './core/qr.js';
import { clamp, fmtCoord, typo } from './core/util.js';
import { fabriquerPdf } from './debug/enquete.js';
import { allerMonde, escales, mondes, mondeVoisin, ZONE } from './debug/outils.js';
import { chercher, indexer, indexFini } from './debug/recherche.js';
import { SEANCE } from './debug/seance.js';
import { toggleDebug, updateDebug } from './debug/zone.js';
import { CHAPTERS } from './game/adventure-chapters.js';
import { ADV, advAction, advGoto, advSave, advSkip, advTap, advUndo, tickAdv } from './game/adventure.js';
import { tickAmbiance } from './game/ambiance.js';
import { adoptPet, ANIMALS, leavePet, petMet, petSave, walkPet } from './game/animals.js';
import { BOOKS, bookSave } from './game/books.js';
import { askHint, BULLE, resetBulle, tickBulle } from './game/bulle.js';
import { calcable, CALCS, calcSetting, setCalc, stepCalc, stepClue, stepHint } from './game/calc.js';
import { LOOKS, OUTFITS } from './game/characters.js';
import { CHASE, chaseMoves, chaseTalk, tickChase } from './game/chase.js';
import { donnees, FIND, toFind } from './game/cherche.js';
import { chessCheck, chessMoves, parseFen } from './game/chess.js';
import { CHRONO, tickChrono } from './game/chrono.js';
import { codeClear, CODES } from './game/codes.js';
import { CFG, viewLocked } from './game/config.js';
import { onFloor, toMath, toWorld } from './game/coords.js';
import { coinsLeft, currentGrade, useItem } from './game/cosmetics.js';
import { COURSE, courseLine, courseTalk, startCourse, tickCourse } from './game/course.js';
import { DELIV, followDelivery, releaseDelivery, spotsAt, syncDelivery, tickHome } from './game/delivery.js';
import { startDepart } from './game/depart.js';
import { PASS, tickDoor } from './game/door.js';
import { ASC, floorHidden, goFloor, inLift, liftSpot, tickFloors } from './game/etages.js';
import { revisit } from './game/etapes.js';
import { makeCase, TEMPLATES } from './game/express-cases.js';
import { caseContext, dailyCases, dailyCity, explainMiss, EXPRESS, exSave, newCaseFrom, resultsCsv, setMode, setTier, spawnCats, startDaily, tickExpress } from './game/express.js';
import { updateFauna } from './game/fauna.js';
import { ficheDe, ficheTexte } from './game/fiche.js';
import { figProps } from './game/figprops.js';
import { trackSteps } from './game/footprints.js';
import { boxAction, boxes, canOpen, openBox } from './game/fouille.js';
import { FURNITURE } from './game/furniture.js';
import { doGadget, fireGadget, GAD, gadgetAction, gadgetAt, gadgetBeside, onTrack, passageAction, tickGadgets, useGadget } from './game/gadgets.js';
import { commencerGolf, commencerTrou, coupParfait, enRelatif, frapper, GOLF, golfSave, reglerAngle, reglerDistance, terrain, tickGolf, trouDe } from './game/golf.js';
import { HAZ, tickHazards } from './game/hazards.js';
import { HUNT, huntAction } from './game/hunt.js';
import { DEPART, departTap, leaveDepart, skipDepart, tickDepart } from './game/ile.js';
import { ATELIER, auHasard, deCode, enAtelier, enCode, enPerso, entrerPerso, idees, mesEnquetes, MONDES_PERSO, nouvelle, ranger, recues, refusPoint, TEMOINS, valeurDe } from './game/invente.js';
import { chapterDone, curStep, doAction, findInteract, hailWalker, knownNpc, tickAutoSteps, tickHail, tickMeet, walkTo } from './game/investigation.js';
import { LECONS, lessonFor, lessonToReview, notionsOf, startLesson } from './game/lecons.js';
import { LIFT } from './game/lift-core.js';
import { loadCity } from './game/loader.js';
import { goMaison, maisonSave, maisonTargets, putFurniture, roomOpen, solvedCount, tickMaison, whyNot } from './game/maison.js';
import { NAV } from './game/nav.js';
import { goal } from './game/objectif.js';
import { distanceKm, MONUMENTS, tampons } from './game/passeport.js';
import { axesShown, PLAN, setPlan, tickPlan } from './game/plan.js';
import { POV, povCamera, povInput, updatePov } from './game/pov.js';
import { curProfile, profiles, profilesOn, takePicked } from './game/profiles.js';
import { PUZZLES } from './game/puzzles.js';
import { finishRun, houseRecord, replay, runClock, tickRun } from './game/reprise.js';
import { REV, tickReveal } from './game/reveal.js';
import { earnPov, povReserve } from './game/reward.js';
import { bagItems, codeAction, codeFinds, doCodeAction, emptyBag, hasItem, SAC, usesBag } from './game/sacoche.js';
import { isDone, lastCity, prog, replaying, SAVE, saveGame, starSum } from './game/save.js';
import { tickPortes } from './game/serrures.js';
import { SHOP_COINS, SHOP_ROOM } from './game/shop-core.js';
import { SIDE, sideAction } from './game/sidequests.js';
import { clearView, inSight } from './game/sight.js';
import { recordSkill } from './game/skills.js';
import { SOKO_LEVELS, solveSoko } from './game/sokoban-core.js';
import { SOKO, sokoDone } from './game/sokoban.js';
import { baseZoom, S, TELE } from './game/state.js';
import { recordMiss, recordSolved, themeOf } from './game/suivi.js';
import { tickSurvol } from './game/survol.js';
import { closeTable, resetTable, solveTable, TABLE, tableTap, tableTargets } from './game/tabletop.js';
import { curTheme, cycleTheme, THEMES } from './game/themes.js';
import { pushTraces, traceKnown } from './game/traces.js';
import { doorAction, trialBest, TRIALS } from './game/trials.js';
import { TROPHIES, trophyParts } from './game/trophies.js';
import { variante } from './game/variantes.js';
import { VISIT, visitAction, visitShops } from './game/visit.js';
import { placeVehicle, SPEED, updateSim, vehicleBox, W } from './game/world.js';
import { NIVEAUX, tirerCalcul } from './kart/calculs.js';
import { CIRCUITS } from './kart/circuits.js';
import { choisirFile, KART, kartSave, partir, sortirGrandPrix, stepGrandPrix } from './kart/grand-prix.js';
import { renderGrandPrix } from './kart/scene.js';
import { lisible, signeConnu } from './pdf/pdf.js';
import { collectInstances, initMeshes } from './render/actors.js';
import { GLR } from './render/gl.js';
import { MARKS } from './render/guide-marks.js';
import { drawOverlay, resizeOverlay } from './render/overlay.js';
import { tickBag } from './ui/bag.js';
import { applyDesign, applyFete, buildDesignPanel, dressPlayer } from './ui/design.js';
import { closeDlg, openDlg } from './ui/dialog.js';
import { beacons, clearDraft, closeDraft, DRAFT, openDraft, placeBeacon, questionFigure, updateMiniMap } from './ui/draft.js';
import { arreterGolf, openGolf, tickGolfVue } from './ui/golf-panel.js';
import { guidePress, tickGuide } from './ui/guide.js';
import { cityClock, cityUnlocked, openHome, playMode, storyCity, syncPas, tickClock } from './ui/hud.js';
import { bindEvents, curCam, enforceView, inputRaw, inputVec, onTap, recenter, setPov, tickPas, togglePas } from './ui/input.js';
import { TROUSSE, trousseHit, trousseK } from './ui/instruments.js';
import { openInvente, openRecue } from './ui/invente-panel.js';
import { essayerGrandPrix, openGrandPrix, openPoursuite, tickGrandPrix } from './ui/kart-panel.js';
import { tickLiftPanel } from './ui/lift-panel.js';
import { openEnigme, openLivres, resoudreEnigme } from './ui/livres-panel.js';
import { doMaison, enterMaison, openMaison, PLACING, placingKey, startPlacing } from './ui/maison-panel.js';
import { openPasseport } from './ui/passeport-panel.js';
import { enterGame, openProfiles } from './ui/profiles-panel.js';
import { bilan, openSuivi } from './ui/suivi-panel.js';
import { toast } from './ui/toast.js';
import { tickVitrine, turntable } from './ui/vitrine.js';
import { colDist } from './world/kit.js';

let lastT = performance.now(), fpsT = lastT, fpsN = 0;

export function step(dt) {
  if (KART.on) { stepGrandPrix(dt); return; }   /* la course de karts remplace la ville (kart/grand-prix.js) */
  const e = Math.min(1, dt * 8.5), P = W.player;
  const raw = inputRaw();
  updateSim(dt, S.dlg || ASC.ride ? { mag: 0 } : (POV.on ? povInput(raw.ix, raw.iy, raw.run, dt, raw.stick) : inputVec()));
  if (POV.on) updatePov(dt);
  tickFloors(dt);
  trackSteps(); tickAdv(); tickDoor(); tickMeet(dt); tickChrono(); tickGadgets(dt); tickPortes(); tickGolf(dt); tickGolfVue(); tickHazards(dt); tickAmbiance(dt); tickCourse(dt); tickChase(dt); tickAutoSteps(); tickRun(dt); tickReveal(dt); tickPlan(); tickHail(); tickMaison(dt);
  tickExpress(dt); tickDepart(dt); tickBulle(dt); tickLiftPanel(); tickPas(dt); enforceView();
  syncDelivery(EXPRESS.mode === 'story' ? curStep() : EXPRESS.running ? EXPRESS.cur : null); followDelivery(dt); tickHome(dt);
  if (P.animT > 0) { P.animT -= dt; if (P.animT <= 0) P.anim = ''; }
  if (S.follow && !W.C.fixedView) { [S.tCx, S.tCy] = S.aim || [W.C.miroir ?? P.x, P.y]; }   /* fixedView (l'Entrepôt) : la caméra reste sur toute la salle ; miroir : elle vise la glace, entre le détective et son reflet */
  S.yaw += (S.tYaw - S.yaw) * e; S.pitch += (S.tPitch - S.pitch) * e; S.zoom += (S.tZoom - S.zoom) * e;
  S.cx += (S.tCx - S.cx) * Math.min(1, dt * 6); S.cy += (S.tCy - S.cy) * Math.min(1, dt * 6);
  tickSurvol(dt);
}

/* Un lieu peut imposer la couleur de ce qui l'entoure. Quand c'est un ciel clair, il suit l'heure : la nuit, c'est le ciel de la nuit. */
const cielDe = (C, T) => (!C.bg || (T.night && C.bg[2] > 0.6) ? {} : { bg: C.bg, sky: [C.bg, C.bg] });

export function render(dt) {
  if (KART.on) { tickVitrine(dt); renderGrandPrix(dt); tickGrandPrix(); updateDebug(); return; }
  const vis = GLR.resize(); tickVitrine(dt);
  resizeOverlay(vis);
  const cam = curCam(), inst = [];
  collectInstances(inst, cam, vis);
  const away = floorHidden(), statics = away ? [] : [{ mesh: W.mesh }]; if (!away && (S.showGrid || PLAN.on)) statics.push({ mesh: W.gridMesh });
  if (!away && axesShown()) W.axes.forEach(a => { if (a.k > 0) { const { ox, oy } = W.C.math; inst.push({ mesh: a.mesh, M: a.k === 1 ? M4.I() : M4.mul(M4.T(ox, oy, 0), a.i ? M4.S(1, a.k, 1) : M4.S(a.k, 1, 1), M4.T(-ox, -oy, 0)), air: true, noLine: true }); } });
  /* à l'intérieur d'une maison (C.indoor) : ni neige ni feuilles d'automne sur le sol et les meubles */
  const T0 = curTheme(), T = T0.cycle ? cycleTheme(W.time) : T0; S.T = T;   /* « Journée qui passe » : l'ambiance dépend de l'heure */
  /* W.C.bg : un lieu impose la couleur de ce qui l'entoure (le noir de l'espace, l'ombre d'une galerie souterraine) */
  GLR.frame(cam, { T: { ...T, ...(W.C.indoor ? { snow: 0, autumn: 0, spring: 0 } : W.C.noSnow ? { snow: 0 } : {}), ...cielDe(W.C, T) }, mode: S.plain ? 0 : S.mode, clip: W.C.clip, size: W.C.size, time: W.time, wind: W.C.indoor || W.C.fete ? 0 : S.weather === 'orage' ? 2.2 : 1 }, statics, inst, W.shadow);
  drawOverlay(cam, vis, dt); tickGuide(cam, dt);
  updateMiniMap(performance.now()); updateDebug(); tickClock(); tickBag(); syncPas();
  TELE.inst = inst.length;
  const tg = Math.round(S.pitch * 180 / Math.PI), yd = Math.round(((S.yaw * 180 / Math.PI) % 360 + 360) % 360);
  if (TELE.tilt !== tg) { TELE.tilt = tg; $('sldTilt').value = tg; $('valTilt').textContent = tg + '°'; }
  if (TELE.yawd !== yd) { TELE.yawd = yd; $('sldYaw').value = yd; $('valYaw').textContent = yd + '°'; }
  const tm = runClock(); if ($('guideTime').textContent !== tm) { $('guideTime').textContent = tm; $('guideTime').hidden = !tm; }
}

export function loop(now) {
  const dt = clamp((now - lastT) * 0.001, 0, 0.05); lastT = now;   /* l'horodatage de la première image peut précéder performance.now() */
  if (!S.photo) { step(dt); render(dt); }   /* pendant une séance photo (debug/seance.js), le jeu est arrêté : elle peint elle-même ses images */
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
  const first = CITY_ORDER.includes(CFG.ville) ? CFG.ville : lastCity();
  loadCity(first, { quiet: true, snap: true }); applyDesign();
  if (CFG.vue === '2d') setPlan(true); else if (CFG.vue === 'derriere') setPov(true);
  if (CFG.niveau) setTier(CFG.niveau);
  if (CFG.classe) $('btnClasse').click();
  /* avec des profils : « Qui joue ? » d'abord, sauf si l'on vient de le choisir (la page s'est rechargée avec sa partie) ou s'il n'y a qu'un joueur */
  if (profilesOn()) { const one = profiles().length === 1 && curProfile(); if (takePicked() || (one && one.seen)) enterGame(); else openProfiles(); }
  else if (CFG.intro) openHome(); else playMode(CFG.mode || 'story', CITY_ORDER.includes(CFG.ville) ? CFG.ville : undefined);
  if (CFG.enquete && !openRecue(CFG.enquete)) toast('Ce lien d\'enquête n\'est pas complet : demande qu\'on te le renvoie.', 'warn');   /* une enquête inventée, reçue par un lien : elle passe devant l'accueil */
  document.body.classList.remove('loading');   /* l'écran de chargement (index.html) s'efface : la bonne interface est en place */
  /* Accès console et tests automatiques (voir tests/) */
  window.IsoMacro = { GOLF, golfSave, openGolf, arreterGolf, frapper, reglerAngle, reglerDistance, coupParfait, commencerGolf, commencerTrou, terrain, trouDe, enRelatif, ATELIER, auHasard, enAtelier, enPerso, ranger, mesEnquetes, recues, nouvelle, entrerPerso, enCode, deCode, valeurDe, idees, refusPoint, MONDES_PERSO, openInvente, openRecue, qrModules, TEMOINS_PERSO: TEMOINS, LOOKS, typo, openEnigme, resoudreEnigme, openPasseport, MONUMENTS, distanceKm, tampons, chapterDone, GLR, collectInstances, ZONE, mondes, escales, allerMonde, mondeVoisin, chercher, indexer, indexFini, fabriquerPdf, ficheDe, ficheTexte, signeConnu, lisible, KART, kartSave, stepGrandPrix, essayerGrandPrix, openPoursuite, NIVEAUX_KART: NIVEAUX, openGrandPrix, CIRCUITS, tirerCalcul, partir, choisirFile, sortirGrandPrix, trousseHit, trousseK, revisit, replaying, baseZoom, openMaison, toggleDebug, knownNpc, resetBulle, BULLE, goal, askHint, courseLine, toMath, FIND, toFind, donnees, lessonToReview, floorsOf, goFloor, ASC, onFloor, spotsAt, inLift, liftSpot, leaveDepart, LECONS, notionsOf, lessonFor, startLesson, boxes, canOpen, bilan, openSuivi, recordMiss, recordSolved, themeOf, isDone, variante, stepHint, boxAction, openBox, setPlan, PLAN, vehicleBox, placeVehicle, replay, finishRun, houseRecord, starSum, turntable, DEPART, MARKS, startDepart, skipDepart, departTap, guidePress, inSight, clearView, parseFen, chessMoves, chessCheck, BOOKS, PUZZLES, bookSave, openLivres, enterMaison, goMaison, putFurniture, whyNot, maisonSave, petSave, petMet, adoptPet, leavePet, walkPet, startPlacing, PLACING, placingKey, maisonTargets, doMaison, solvedCount, roomOpen, TROPHIES, FURNITURE, ANIMALS, trophyParts, saveGame, profiles, figProps, REV, pushTraces, traceKnown, hailWalker, HAZ, onTrack, TABLE, solveTable, closeTable, tableTap, tableTargets, resetTable, CALCS, stepCalc, calcable, calcSetting, setCalc, stepClue, SAC, CODES, codeAction, doCodeAction, codeFinds, codeClear, hasItem, bagItems, usesBag, emptyBag, updateFauna, DELIV, releaseDelivery, SPEED, fireGadget, COURSE, startCourse, courseTalk, CHASE, chaseTalk, chaseMoves, placeBeacon, beacons, GAD, doGadget, gadgetAction, gadgetAt, gadgetBeside, useGadget, passageAction, visitShops, CHRONO, PASS, VISIT, visitAction, LIFT, cityClock, SHOP_ROOM, SHOP_COINS, advTap, curCam, openDlg, TROUSSE, tickAdv, THEMES, ADV, CHAPTERS, advGoto, advAction, advSave, advSkip, advUndo, SOKO, SOKO_LEVELS, solveSoko, sokoDone, findInteract, SAVE, LOOK_FOR_TEST: o => ({ kind: 'look', o }), HUNT, huntAction, doorAction, TRIALS, trialBest, SIDE, sideAction, fmtCoordForTest: fmtCoord, closeDlgForTest: () => closeDlg(true), povReserve, earnPov, togglePas, playMode, openHome, cityUnlocked, storyCity, recenter, evaluate, spawnCatsForTest: spawnCats, dressPlayer, DRAFT, clearDraft, questionFigure, openDraft, closeDraft, explainMiss, recordSkill, useItem, coinsLeft, currentGrade, onTap, CFG, setTier, EXPRESS, caseContext, makeCase, TEMPLATES, setMode, newCaseFrom, startDaily, dailyCases, dailyCity, exSave, resultsCsv, POV, povCamera, setPov, S, W, NAV, QUESTS, CITY_ORDER, CITY_DEFS, TELE, loadCity, doAction, walkTo, prog, toWorld, step, render, curStep, colDist };
  SEANCE.peindre = render; requestAnimationFrame(loop);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
