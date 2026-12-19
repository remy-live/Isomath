/* Construit dist/isomacro.html : un seul fichier autonome (HTML + CSS + JS), à déposer tel quel dans AtoutMath.
   Usage : npm run build        (ajouter -- --minify pour un fichier plus léger) */
import { build } from 'esbuild';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const minify = process.argv.includes('--minify');

const result = await build({
  entryPoints: [path.join(root, 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify,
  legalComments: 'none',
  write: false,
  logLevel: 'warning'
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = await readFile(path.join(root, 'src/styles.css'), 'utf8');
let html = await readFile(path.join(root, 'index.html'), 'utf8');

const LINK = '<link rel="stylesheet" href="src/styles.css">', SCRIPT = '<script type="module" src="src/main.js"></script>';
if (!html.includes(LINK) || !html.includes(SCRIPT)) throw new Error('index.html : balise <link> ou <script> de src/ introuvable');
html = html.replace(LINK, () => `<style>\n${css}</style>`).replace(SCRIPT, () => `<script>\n${js}</script>`);

await mkdir(path.join(root, 'dist'), { recursive: true });
const out = path.join(root, 'dist/isomacro.html');
await writeFile(out, html);
console.log(`dist/isomacro.html — ${(html.length / 1024).toFixed(0)} Ko`);
