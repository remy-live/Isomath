/* Le livret des enquêtes, en PDF : les histoires et leurs énigmes, puis toutes les réponses. C'est le jeu lui-même qui le fabrique (src/pdf/, bouton « Livret PDF » de la zone de debug) :
   cet outil ouvre le jeu dans un navigateur sans écran, le lui demande et range le fichier.
   Usage : npm run livret -- chemin/du/livret.pdf [monde…]      (dist/isomacro.html doit être à jour : npm run build ; sans nom de monde : tous)
   Navigateur : celui de Playwright ou CHROME_PATH=/chemin/vers/chrome */
import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), [sortie = 'livret.pdf', ...mondes] = process.argv.slice(2), out = path.resolve(sortie);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1200, height: 640 } }); page.setDefaultTimeout(0); page.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
await page.goto(`${pathToFileURL(path.join(root, 'dist/isomacro.html')).href}?intro=0&mode=enquete&profils=0`); await page.waitForFunction(() => window.IsoMacro?.W?.C);
const b64 = await page.evaluate(async ids => {
  const G = window.IsoMacro, pdf = await G.fabriquerPdf(ids.length ? ids : G.CITY_ORDER);
  return new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.readAsDataURL(pdf); });
}, mondes);
await browser.close(); const pdf = Buffer.from(b64, 'base64'); await writeFile(out, pdf); console.log(`${out} — ${(pdf.length / 1048576).toFixed(1)} Mo`);
