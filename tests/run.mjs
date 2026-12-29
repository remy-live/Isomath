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
  depart: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  lecons: r => [[r.issues.length === 0, r.issues.slice(0, 4).join(' ; ')]],
  chercher: r => [[r.issues.length === 0, r.issues.slice(0, 4).join(' ; ')]],
  interface: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  etapes: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  departs: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  kart: r => [[r.issues.length === 0, r.issues.slice(0, 5).join(' ; ')]],
  zone: r => [[r.issues.length === 0, r.issues.slice(0, 5).join(' ; ')]],
  ascenseur: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  novice: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  bulle: r => [[r.issues.length === 0, r.issues.slice(0, 4).join(' ; ')]],
  progression: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  livraisons: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  services: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  magasins: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  sacoche: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  calc: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  trajets: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  vehicules: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  variantes: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  decor: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  lieux: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  miroir: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  passeport: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  invente: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
  golf: r => [[r.issues.length === 0, r.issues.join(' ; ')]],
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

/* un navigateur neuf par scénario : au bout d'une centaine de pages 3D, le même navigateur n'ouvre plus rien */
const ouvrir = () => chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
});
let failures = 0;
/* dans la page : on part de l'accueil */
const start = neuf => {
  const G = window.IsoMacro; localStorage.clear();
  if (!neuf) { G.SAVE.lecons = Object.keys(G.LECONS); G.SAVE.seen = ['regle', 'brouillon', 'calculatrice', 'etage', 'pas', 'passants', 'services', 'chasse']; G.prog('hameau').intro = true; }
  document.getElementById('btnStart').click(); document.querySelector('#dlgFoot button')?.click();
};
const CHOIX = process.argv.slice(2);   /* node tests/run.mjs kart zone : ces scénarios seulement, le temps d'une correction */
async function play(name, file, { width = 900, height = 600, url = '?profils=0&fete=aucune', title = file, neuf = false } = {}) {   /* neuf : un tout nouveau joueur ; sinon, il a déjà commencé, et connaît les notions et les outils */
  if (CHOIX.length && !CHOIX.includes(name)) return;
  const browser = await ouvrir(), page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 500 }), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME + url);
  await page.waitForFunction(() => window.IsoMacro);
  await page.evaluate(start, neuf);
  const reports = await page.evaluate(await readFile(path.join(root, 'tests/scenarios', file), 'utf8'));
  console.log(`\n▶ ${title}`);
  for (const r of reports) {
    const bad = LIMITS[name](r).filter(([ok]) => !ok).map(([, msg]) => msg);
    failures += bad.length;
    console.log(`  ${bad.length ? '✘' : '✔'} ${r.city.padEnd(9)} ${bad.join(' • ')}`);
  }
  for (const e of errors) { failures++; console.log(`  ✘ erreur JavaScript : ${e}`); }
  await browser.close();
}
/* Le départ, les leçons, l'aide, un joueur qui ne comprend rien, la place que prend la bulle */
await play('depart', 'depart.js', { width: 390, height: 780, url: '?profils=0', neuf: true });
for (const [width, height] of [[390, 780], [780, 360]]) await play('lecons', 'lecons.js', { width, height, url: '?profils=0', title: `lecons.js — ${width} × ${height}` });
for (const [width, height] of [[390, 780], [780, 360]]) await play('chercher', 'chercher.js', { width, height, url: '?profils=0&fete=aucune', title: `chercher.js — ${width} × ${height}` });
await play('novice', 'novice.js', { width: 390, height: 780, url: '?profils=0&fete=aucune' });
for (const [width, height, fete] of [[390, 780, 'noel'], [780, 360, 'aucune']]) await play('decor', 'decor.js', { width, height, url: `?profils=0&fete=${fete}`, title: `decor.js — ${width} × ${height}, fête : ${fete}` });
for (const [width, height] of [[360, 640], [780, 360], [820, 1180]]) await play('bulle', 'bulle.js', { width, height, url: '?profils=0&fete=aucune', title: `bulle.js — ${width} × ${height}` });
/* Une seule interface : chaque outil, chaque vue, chaque réglage et le debug s'y atteignent */
for (const [width, height] of [[390, 780], [780, 360], [1366, 768]]) await play('interface', 'interface.js', { width, height, title: `interface.js — ${width} × ${height}` });
/* Les étapes d'une enquête : voir celles qui sont validées, en refaire une */
for (const [width, height] of [[360, 640], [780, 360]]) await play('etapes', 'etapes.js', { width, height, title: `etapes.js — ${width} × ${height}` });
/* « Pars du point… » : d'abord aller au départ, puis recevoir le mouvement */
await play('departs', 'departs.js', { width: 390, height: 780, url: '?profils=0&fete=aucune' });
/* L'ascenseur d'un immeuble : on le touche, on entre, on choisit l'étage */
for (const [width, height] of [[360, 640], [780, 360]]) await play('ascenseur', 'ascenseur.js', { width, height, title: `ascenseur.js — ${width} × ${height}` });
/* Le Grand Prix : les calculs, chaque circuit couru en entier, les commandes, les écrans, le retour en ville */
for (const [width, height] of [[360, 640], [390, 780], [780, 360], [1366, 768]]) await play('kart', 'kart.js', { width, height, title: `kart.js — ${width} × ${height}` });
/* La zone de debug : sa place, la recherche, chaque onglet dans chaque monde, le PDF */
for (const [width, height] of [[390, 780], [780, 360], [1366, 768]]) await play('zone', 'zone.js', { width, height, title: `zone.js — ${width} × ${height}` });
/* Tout le reste du jeu */
for (const [name, file] of [['questsTraffic', 'quests-traffic.js'], ['detective', 'detective.js'], ['trajets', 'trajets.js'], ['vehicules', 'vehicules.js'], ['variantes', 'variantes.js'], ['sacoche', 'sacoche.js'], ['calc', 'calc.js'], ['pov', 'pov.js'], ['express', 'express.js'], ['progression', 'progression.js'], ['livraisons', 'livraisons.js'], ['services', 'services.js'], ['magasins', 'magasins.js'], ['maison', 'maison.js'], ['lieux', 'lieux.js'], ['miroir', 'miroir.js'], ['passeport', 'passeport.js'], ['aventure', 'aventure.js']]) await play(name, file);
for (const [width, height] of [[360, 640], [780, 360], [1366, 768]]) await play('golf', 'golf.js', { width, height, url: '?profils=0&fete=aucune', title: `golf.js — ${width} × ${height}` });
for (const [width, height] of [[360, 640], [780, 360], [1366, 768]]) await play('invente', 'invente.js', { width, height, url: '?profils=0&fete=aucune', title: `invente.js — ${width} × ${height}` });
await play('fetes', 'fetes.js', { url: '?profils=0' });   /* le scénario choisit ses fêtes : aucune n'est imposée */
/* Affichage : toutes les enquêtes sur un téléphone debout, un échantillon sur les autres écrans (AFFICHAGE=tout : toutes les villes partout) */
{ const some = 'grid,marche,totem,sousmarin,pytha,theatre,hotel,miroir,eiffel,newyork,kheops';
  for (const [width, height, cities] of CHOIX.length && !CHOIX.includes('affichage') ? [] : [[390, 844, ''], [360, 640, some], [844, 390, some], [820, 1180, some], [1366, 768, some]]) {
    const browser = await ouvrir(), page = await browser.newPage({ viewport: { width, height }, hasTouch: Math.min(width, height) < 700 }), errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(GAME + '?profils=0'); await page.waitForFunction(() => window.IsoMacro); await page.evaluate(start, false);
    await page.evaluate(v => { if (v) window.AFFICHAGE_VILLES = v.split(','); }, process.env.AFFICHAGE === 'tout' ? '' : cities);
    console.log(`\n▶ affichage.js — ${width} × ${height}`);
    for (const r of await page.evaluate(await readFile(path.join(root, 'tests/scenarios/affichage.js'), 'utf8'))) { const bad = LIMITS.affichage(r).filter(([ok]) => !ok).map(([, m]) => m); failures += bad.length; console.log(`  ${bad.length ? '✘' : '✔'} ${r.city.padEnd(9)} ${bad.join(' • ')}`); }
    for (const e of errors) { failures++; console.log(`  ✘ erreur JavaScript : ${e}`); }
    await browser.close();
  } }
const browser = await ouvrir();
/* Réglages imposés par la page d'accueil : vue 2D verrouillée, ville et mode imposés, pas d'écran d'accueil */
{ /* démarrage avec ?debug=1 : la zone s'ouvre avant la ville, le jeu doit quand même se lancer, et le tableau de test s'ouvrir */
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME + '?debug=1&profils=0');
  const started = await page.waitForFunction(() => window.IsoMacro && window.IsoMacro.W.C, null, { timeout: 8000 }).then(() => true, () => false);
  const bad = started ? [] : ['le jeu ne démarre pas avec ?debug=1'];
  if (started && !(await page.evaluate(() => window.IsoMacro.W.C.life === 99))) bad.push('la ville n\'est pas ouverte en entier dès le lancement');
  if (started) {
    const n = await page.evaluate(() => { document.getElementById('btnStart')?.click(); document.querySelector('#zOnglets [data-o="jouer"]').click(); [...document.querySelectorAll('#zCorps button')].find(b => b.textContent === 'Tableau de test').click(); return document.querySelectorAll('#testBody .tt-cell').length; });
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
    return { city: G.W.id, plan: G.PLAN.on, pov: G.POV.on, mode: G.EXPRESS.mode, lvl: G.EXPRESS.cur.lvl, modal: document.getElementById('homeModal').classList.contains('show'),
      hidden: ['btnPlan', 'btnPas', 'btnTop', 'btnRecenter'].every(id => !document.getElementById(id).checkVisibility() && getComputedStyle(document.getElementById(id).closest('.menu-turn') || document.getElementById(id)).display === 'none') };
  });
  const bad = [[r.city === 'zero', 'ville imposée'], [r.plan && !r.pov, 'vue 2D verrouillée'], [r.mode === 'express' && r.lvl === '5e', 'mode et niveau imposés'], [!r.modal, 'écran d\'accueil'], [r.hidden, 'boutons verrouillés masqués']].filter(([ok]) => !ok).map(([, m]) => m);
  for (const e of errors) bad.push('erreur JavaScript : ' + e);
  failures += bad.length;
  console.log(`\n▶ réglages imposés\n  ${bad.length ? '✘ ' + bad.join(' • ') : '✔ vue 2D, ville, mode, niveau, verrous'}`);
  await page.close();
}
{ /* pendant le chargement (ici, sans JavaScript), on ne voit que l'écran de chargement */
  const ctx = await browser.newContext({ viewport: { width: 900, height: 600 }, javaScriptEnabled: false }), page = await ctx.newPage(); await page.goto(GAME);
  const seen = []; for (const sel of ['.topbar', '.case-card', '.bottom-left', '#viewSeg', '#btnMenu', '#miniMap', '.guide']) if (await page.locator(sel).first().isVisible()) seen.push(sel);
  const bad = seen.length ? [`visible avant que le jeu soit prêt : ${seen.join(', ')}`] : []; if (!await page.locator('.splash').isVisible()) bad.push('pas d\'écran de chargement');
  failures += bad.length; console.log(`\n▶ chargement\n  ${bad.length ? '✘ ' + bad.join(' • ') : '✔ seul l\'écran de chargement se voit'}`); await ctx.close();
}
{ /* profils : « Qui joue ? » au lancement, le départ guidé pour un nouveau joueur, une partie par joueur */
  const ctx = await browser.newContext({ viewport: { width: 900, height: 600 } }), page = await ctx.newPage();
  const errors = [], bad = []; page.on('pageerror', e => errors.push(e.message));
  const shown = id => page.evaluate(i => document.getElementById(i).classList.contains('show'), id), inDepart = () => page.evaluate(() => window.IsoMacro.DEPART.on);
  await page.goto(GAME); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('profilModal') || await shown('homeModal')) bad.push('« Qui joue ? » devrait s\'ouvrir au premier lancement'); if (await page.locator('.splash').isVisible()) bad.push('l\'écran de chargement devrait s\'effacer');
  await page.fill('#profilName', 'Zoé'); await page.click('#profilForm button[type=submit]');
  if (!await inDepart()) bad.push('un nouveau joueur devrait commencer par le départ guidé');
  await page.click('#btnGuideSkip');
  if (await inDepart() || await page.evaluate(() => window.IsoMacro.EXPRESS.mode !== 'story')) bad.push('« Passer » devrait mener à la grande enquête');
  await page.evaluate(() => { const G = window.IsoMacro; G.prog('hameau').intro = true; G.prog('hameau').step = 1; G.saveGame(); G.openHome(); });
  await page.click('#btnProfil'); await page.click('#profilAdd'); await page.fill('#profilName', 'Tom');
  await Promise.all([page.waitForNavigation(), page.click('#profilForm button[type=submit]')]); await page.waitForFunction(() => window.IsoMacro);
  if (!await inDepart() || await page.evaluate(() => window.IsoMacro.prog('hameau').step !== 0)) bad.push('le deuxième joueur devrait avoir sa propre partie, et son départ');
  await page.reload(); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('profilModal') || await page.evaluate(() => document.querySelectorAll('.profil-go').length) !== 2) bad.push('à deux joueurs, « Qui joue ? » devrait proposer les deux au lancement');
  await Promise.all([page.waitForNavigation(), page.click('.profil-go')]); await page.waitForFunction(() => window.IsoMacro);
  if (!await shown('homeModal') || await page.evaluate(() => window.IsoMacro.prog('hameau').step !== 1)) bad.push('le premier joueur devrait retrouver sa partie et arriver au menu');
  for (const e of errors) bad.push('erreur JavaScript : ' + e);
  failures += bad.length;
  console.log(`\n▶ profils\n  ${bad.length ? '✘ ' + bad.join(' • ') : '✔ choix du joueur, départ guidé, une partie par joueur'}`);
  await ctx.close();
}
await browser.close();
console.log(failures ? `\n${failures} problème(s)` : '\nTout est vert.');
process.exit(failures ? 1 : 0);
