/* Aucun emoji récent dans le jeu : une tablette ne reçoit ses emojis qu'avec son système, et un emoji inconnu s'affiche comme un carré vide.
   On s'en tient à ceux d'Android 8 (2017) : rien de ce qu'Unicode a ajouté depuis (versions 11 et suivantes), ni assemblage de plusieurs emojis.
   Usage : `node tools/emojis.mjs` (lancé par `npm test`). */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), files = [join(root, 'index.html')];
const walk = d => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(js|css)$/.test(f)) files.push(p); } };
walk(join(root, 'src'));
/* les plages ajoutées depuis Unicode 11, le pion d'échecs (emoji depuis la même version) et tout assemblage par U+200D */
const RECENT = /[\u{1F6D5}-\u{1F6DF}\u{1F6FA}-\u{1F6FF}\u{1F7E0}-\u{1F7FF}\u{1F90C}-\u{1F90F}\u{1F93F}\u{1F94D}-\u{1F94F}\u{1F96C}-\u{1F97F}\u{1F998}-\u{1F9BF}\u{1F9C1}-\u{1F9CF}\u{1F9E7}-\u{1F9FF}\u{1FA00}-\u{1FAFF}\u{265F}]|\u200D/gu;
let bad = 0;
for (const f of files) readFileSync(f, 'utf8').split('\n').forEach((line, i) => { for (const m of line.matchAll(RECENT)) { bad++; console.error(`${relative(root, f)}:${i + 1} : emoji trop récent « ${m[0] === '\u200D' ? line.slice(Math.max(0, m.index - 2), m.index + 3) : m[0]} »`); } });
if (bad) { console.error(`${bad} emoji(s) à remplacer par un plus ancien.`); process.exit(1); }
console.log('emojis : tous connus d\'Android 8');
