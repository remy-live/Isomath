/* Régénère les « import { … } » de chaque module d'après les exports des autres modules.
   On écrit donc le code sans se soucier des imports : une fonction exportée par un module est utilisable partout.
   Usage : npm run imports      (réécrit les imports de src/)
           npm run check        (vérifie seulement : noms inconnus, doublons, imports pas à jour) */
import fs from 'fs'; import path from 'path';
import * as espree from 'espree'; import * as escope from 'eslint-scope';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../src');
const CHECK = process.argv.includes('--check');
const files = []; (function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('.js')) files.push(p); } })(ROOT);
const BROWSER = new Set(['window', 'document', 'localStorage', 'performance', 'requestAnimationFrame', 'Math', 'Number', 'String', 'Object', 'Array', 'JSON', 'Set', 'Map', 'WeakMap', 'RegExp', 'Float32Array', 'Int32Array', 'Uint8Array', 'atob', 'btoa', 'TextEncoder', 'TextDecoder', 'CompressionStream', 'FileReader', 'Response', 'Infinity', 'NaN', 'Error', 'Promise', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'KeyboardEvent', 'Event', 'isFinite', 'parseInt', 'parseFloat', 'undefined', 'console', 'navigator', 'AudioContext', 'Boolean', 'Date', 'Blob', 'URL', 'URLSearchParams', 'encodeURIComponent']);
const parse = src => espree.parse(src, { ecmaVersion: 2022, sourceType: 'module', range: true });
const stripNamedImports = src => {
  const ast = parse(src); let out = src;
  for (const n of [...ast.body].reverse()) if (n.type === 'ImportDeclaration' && n.specifiers.length && n.specifiers.every(s => s.type === 'ImportSpecifier')) {
    let e = n.range[1]; while (out[e] === '\n') e++;
    out = out.slice(0, n.range[0]) + out.slice(e);
  }
  return out;
};
const exportsOf = new Map(), srcs = new Map();
let bad = 0, stale = 0;
for (const f of files) {
  const src = stripNamedImports(fs.readFileSync(f, 'utf8')); srcs.set(f, src);
  for (const n of parse(src).body) if (n.type === 'ExportNamedDeclaration' && n.declaration) {
    const d = n.declaration, names = d.type === 'VariableDeclaration' ? d.declarations.map(v => v.id.name) : [d.id.name];
    for (const e of names) { if (exportsOf.has(e)) { console.error(`DOUBLON : ${e} exporté par ${path.relative(ROOT, f)} et ${path.relative(ROOT, exportsOf.get(e))}`); bad++; } exportsOf.set(e, f); }
  }
}
for (const f of files) {
  const src = srcs.get(f), ast = parse(src);
  const sm = escope.analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
  const need = new Map();
  for (const name of new Set(sm.globalScope.through.map(r => r.identifier.name))) {
    if (BROWSER.has(name)) continue;
    const from = exportsOf.get(name);
    if (!from || from === f) { console.error(`INCONNU : « ${name} » dans ${path.relative(ROOT, f)} (exporté par aucun module)`); bad++; continue; }
    if (!need.has(from)) need.set(from, []); need.get(from).push(name);
  }
  let out = src;
  if (need.size) {
    const lines = [...need.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([from, names]) => {
      let rel = path.relative(path.dirname(f), from).split(path.sep).join('/'); if (!rel.startsWith('.')) rel = './' + rel;
      return `import { ${names.sort((a, b) => a.localeCompare(b)).join(', ')} } from '${rel}';`;
    });
    const lastDef = ast.body.filter(n => n.type === 'ImportDeclaration').pop();
    let at = 0;
    if (lastDef) at = lastDef.range[1] + 1; else { const m = src.match(/^\/\*[\s\S]*?\*\/\n/); if (m) at = m[0].length; }
    out = src.slice(0, at) + lines.join('\n') + '\n\n' + src.slice(at).replace(/^\n+/, '');
  }
  if (out !== fs.readFileSync(f, 'utf8')) { stale++; if (CHECK) console.error(`imports à mettre à jour : ${path.relative(ROOT, f)}`); else fs.writeFileSync(f, out); }
}
if (CHECK && (bad || stale)) { console.error(`${bad + stale} problème(s) — lancer « npm run imports »`); process.exit(1); }
console.log(bad ? `${bad} problème(s)` : (CHECK ? 'imports à jour' : `imports OK (${stale} fichier(s) mis à jour)`));
if (bad) process.exit(1);
