/* Tests automatiques : ouvre dist/isomacro.html dans Chromium et joue les scénarios de tests/scenarios/.
   Usage : npm test        (construit d'abord le jeu)
   Navigateur : celui de Playwright (npx playwright install chromium) ou CHROME_PATH=/chemin/vers/chrome */
import { chromium } from 'playwright';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAME = 'file://' + path.join(root, 'dist/isomacro.html');

const LIMITS = {
  questsTraffic: r => [
    [r.issues.length === 0, `enquête : ${r.issues.join(' ; ')}`],
    [r.done, 'enquête non terminée'],
    [r.walkerInObstacle === 0, `passants dans un obstacle : ${r.walkerInObstacle}`],
    [r.walkerInWater <= 3, `passants dans l'eau : ${r.walkerInWater}`],
    [r.carCarOverlap === 0, `véhicules qui se chevauchent : ${r.carCarOverlap}`],
    [r.vehMaxStop === '-' || Number(r.vehMaxStop) < 20, `véhicule bloqué ${r.vehMaxStop} s`],
    [Number(r.walkMin) > 10, `un passant ne bouge presque pas (${r.walkMin})`],
    [r.pedCarHits <= 30, `passants au contact des véhicules : ${r.pedCarHits}`]
  ],
  detective: r => [
    [r.inVehicle === 0, `détective dans un véhicule : ${r.inVehicle}`],
    [r.insideObstacle === 0, `détective dans un obstacle : ${r.insideObstacle}`],
    [r.inWater === 0, `détective dans l'eau : ${r.inWater}`],
    [Number(r.dist) > 40, `détective presque immobile (${r.dist})`]
  ],
  express: r => [
    [r.nIssues === 0, `${r.nIssues} problème(s) : ${r.issues.join(' ; ')}`],
    [r.solved === 3, `affaires résolues : ${r.solved}/3`],
    [r.models >= 5, `trop peu de modèles d'affaires utilisés : ${r.models}`]
  ],
  tuto: r => [
    [r.issues.length === 0, r.issues.join(' ; ')],
    [r.end, 'fin du tutoriel non atteinte']
  ],
  progression: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  livraisons: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  services: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  magasins: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  sacoche: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  calc: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  trajets: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  lieux: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  maison: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  fetes: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  affichage: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  aventure: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  pov: r => [
    [r.bad === 0, `caméra invalide : ${r.bad}`],
    [r.camInWall <= 15, `caméra dans un bâtiment : ${r.camInWall} images`],
    [r.offScreen === 0, `détective hors de l'écran : ${r.offScreen} images`],
    [Number(r.dist) > 25, `détective presque immobile (${r.dist})`]
  ]
};

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
let failures = 0;
for (const [name, file] of [['questsTraffic', 'quests-traffic.js'], ['detective', 'detective.js'], ['trajets', 'trajets.js'], ['sacoche', 'sacoche.js'], ['calc', 'calc.js'], ['pov', 'pov.js'], ['express', 'express.js'], ['tuto', 'tuto.js'], ['progression', 'progression.js'], ['livraisons', 'livraisons.js'], ['services', 'services.js'], ['magasins', 'magasins.js'], ['maison', 'maison.js'], ['lieux', 'lieux.js'], ['fetes', 'fetes.js'], ['aventure', 'aventure.js']]) {
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME + '?profils=0');
  await page.waitForFunction(() => window.IsoMacro);
  await page.evaluate(() => { localStorage.clear(); document.getElementById('btnStart').click(); document.querySelector('#dlgFoot button')?.click(); });
  const reports = await page.evaluate(await readFile(path.join(root, 'tests/scenarios', file), 'utf8'));
  console.log(`\n▶ ${file}`);
  for (const r of reports) {
    const bad = LIMITS[name](r).filter(([ok]) => !ok).map(([, msg]) => msg);
    failures += bad.length;
    console.log(`  ${bad.length ? '✘' : '✔'} ${r.city.padEnd(9)} ${bad.join(' • ')}`);
  }
  for (const e of errors) { failures++; console.log(`  ✘ erreur JavaScript : ${e}`); }
  await page.close();
}
/* Affichage : toutes les enquêtes sur un téléphone debout, un échantillon sur les autres écrans (AFFICHAGE=tout : toutes les villes partout) */
{ const some = 'grid,marche,totem,sousmarin,pytha,theatre';
  for (const [width, height, cities] of [[390, 844, ''], [360, 640, some], [844, 390, some], [820, 1180, some], [1366, 768, some]]) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: Math.min(width, height) < 700 }), errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(GAME + '?profils=0'); await page.waitForFunction(() => window.IsoMacro);
    await page.evaluate(v => { localStorage.clear(); document.getElementById('btnStart').click(); document.querySelector('#dlgFoot button')?.click(); if (v) window.AFFICHAGE_VILLES = v.split(','); }, process.env.AFFICHAGE === 'tout' ? '' : cities);
    console.log(`\n▶ affichage.js — ${width} × ${height}`);
    for (const r of await page.evaluate(await readFile(path.join(root, 'tests/scenarios/affichage.js'), 'utf8'))) { const bad = LIMITS.affichage(r).filter(([ok]) => !ok).map(([, m]) => m); failures += bad.length; console.log(`  ${bad.length ? '✘' : '✔'} ${r.city.padEnd(9)} ${bad.join(' • ')}`); }
    for (const e of errors) { failures++; console.log(`  ✘ erreur JavaScript : ${e}`); }
    await page.close();
  } }
/* Réglages imposés par la page d'accueil : vue 2D verrouillée, ville et mode imposés, pas d'écran d'accueil */
{ /* démarrage avec ?debug=1 : la barre s'ouvre avant la ville, le jeu doit quand même se lancer, et le tableau de test s'ouvrir */
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME + '?debug=1&profils=0');
  const started = await page.waitForFunction(() => window.IsoMacro && window.IsoMacro.W.C, null, { timeout: 8000 }).then(() => true, () => false);
  const bad = started ? [] : ['le jeu ne démarre pas avec ?debug=1'];
  if (started) {
    const n = await page.evaluate(() => { document.getElementById('btnStart')?.click(); const pb = t => [...document.querySelectorAll('#debugBar .pbtn')].find(b => b.textContent.includes(t)); pb('Divers').click(); pb('Tableau de test').click(); return document.querySelectorAll('#testBody .tt-cell').length; });
    if (n < 100) bad.push(`tableau de test : ${n} case(s) seulement`);
  }
  for (const e of errors) bad.push('erreur JavaScript : ' + e);
  failures += bad.length;
  console.log(`\n▶ démarrage en debug\n  ${bad.length ? '✘' : '✔'} ${bad.join(' • ')}`);
  await page.close();
}
{
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME + '?vue=2d&verrou=vue,ville&ville=zero&mode=express&niveau=5e&intro=0');
  await page.waitForFunction(() => window.IsoMacro && window.IsoMacro.EXPRESS.cur);
  const r = await page.evaluate(() => {
    const G = window.IsoMacro; G.setPov(true); for (let i = 0; i < 10; i++) G.step(1 / 30);
    return { city: G.W.id, is2D: G.S.is2D, pov: G.POV.on, mode: G.EXPRESS.mode, lvl: G.EXPRESS.cur.lvl, modal: document.getElementById('homeModal').classList.contains('show'),
      hidden: getComputedStyle(document.getElementById('viewSeg').parentNode).display === 'none' };
  });
  const bad = [[r.city === 'zero', 'ville imposée'], [r.is2D && !r.pov, 'vue 2D verrouillée'], [r.mode === 'express' && r.lvl === '5e', 'mode et niveau imposés'], [!r.modal, 'écran d\'accueil'], [r.hidden, 'boutons verrouillés masqués']].filter(([ok]) => !ok).map(([, m]) => m);
  for (const e of errors) bad.push('erreur JavaScript : ' + e);
  failures += bad.length;
  console.log(`\n▶ réglages imposés\n  ${bad.length ? '✘ ' + bad.join(' • ') : '✔ vue 2D, ville, mode, niveau, verrous'}`);
  await page.close();
}
{ /* profils : « Qui joue ? » au lancement, la présentation pour un nouveau joueur puis le menu, une partie par joueur */
  const ctx = await browser.newContext({ viewport: { width: 900, height: 600 } }), page = await ctx.newPage();
  const errors = [], bad = []; page.on('pageerror', e => errors.push(e.message));
  const shown = id => page.evaluate(i => document.getElementById(i).classList.contains('show'), id), who = () => page.evaluate(() => (window.IsoMacro.S.dlg ? window.IsoMacro.S.dlg.pages[0].who : ''));
  await page.goto(GAME); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('profilModal') || await shown('homeModal')) bad.push('« Qui joue ? » devrait s\'ouvrir au premier lancement');
  await page.fill('#profilName', 'Zoé'); await page.click('#profilForm button[type=submit]');
  if (!/Bienvenue, Zoé/.test(await who())) bad.push('un nouveau joueur devrait commencer par la présentation');
  await page.evaluate(() => { const G = window.IsoMacro; for (let i = 0; i < 3; i++) G.doAction(); document.querySelector('#dlgFoot button.green').click(); G.tutoSkip(); G.tutoSkip(); G.tutoSkip(); });
  if (await page.evaluate(() => !document.getElementById('btnAct').classList.contains('tuto-pulse'))) bad.push('tutoriel : le bouton d\'action devrait clignoter à l\'étape « Un point »');
  await page.evaluate(() => { const G = window.IsoMacro; for (let i = 0; i < 12 && !G.S.dlg; i++) G.tutoSkip(); document.querySelector('#dlgFoot button.green').click(); });
  if (!await shown('homeModal') || await page.evaluate(() => document.querySelectorAll('.tuto-pulse').length > 0)) bad.push('la présentation devrait finir au menu, sans rien qui clignote');
  await page.evaluate(() => { const G = window.IsoMacro; G.prog('hameau').intro = true; G.prog('hameau').step = 1; G.saveGame(); });
  await page.click('#btnProfil'); await page.click('#profilAdd'); await page.fill('#profilName', 'Tom');
  await Promise.all([page.waitForNavigation(), page.click('#profilForm button[type=submit]')]); await page.waitForFunction(() => window.IsoMacro);
  if (!/Bienvenue, Tom/.test(await who()) || await page.evaluate(() => window.IsoMacro.prog('hameau').step !== 0)) bad.push('le deuxième joueur devrait avoir sa propre partie, et sa présentation');
  await page.reload(); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('profilModal') || await page.evaluate(() => document.querySelectorAll('.profil-go').length) !== 2) bad.push('à deux joueurs, « Qui joue ? » devrait proposer les deux au lancement');
  await Promise.all([page.waitForNavigation(), page.click('.profil-go')]); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('homeModal') || await page.evaluate(() => window.IsoMacro.prog('hameau').step !== 1)) bad.push('le premier joueur devrait retrouver sa partie et arriver au menu');
  for (const e of errors) bad.push('erreur JavaScript : ' + e);
  failures += bad.length;
  console.log(`\n▶ profils\n  ${bad.length ? '✘ ' + bad.join(' • ') : '✔ choix du joueur, présentation, une partie par joueur'}`);
  await ctx.close();
}
await browser.close();
console.log(failures ? `\n${failures} problème(s)` : '\nTout est vert.');
process.exit(failures ? 1 : 0);
