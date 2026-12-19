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
for (const [name, file] of [['questsTraffic', 'quests-traffic.js'], ['detective', 'detective.js'], ['pov', 'pov.js'], ['express', 'express.js']]) {
  const page = await browser.newPage({ viewport: { width: 900, height: 600 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(GAME);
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
await browser.close();
console.log(failures ? `\n${failures} problème(s)` : '\nTout est vert.');
process.exit(failures ? 1 : 0);
