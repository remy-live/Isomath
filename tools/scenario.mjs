/* Génère SCENARIO.md : toutes les grandes enquêtes, étape par étape, avec les réponses (pour l'enseignant et le débogage),
   et la liste des modèles d'affaires express. Lancer : npm run scenario */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CITIES, floorsOf } from '../src/cities/index.js';
import { CODES, codeClear, codePlain } from '../src/game/codes.js';
import { TEMPLATES } from '../src/game/express-cases.js';
import { enonceDe, reponseDe } from '../src/game/puzzles.js';
import { SKILLS, skillOfModel } from '../src/game/skills.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = p => `(${String(p[0]).replace('-', '−')} ; ${String(p[1]).replace('-', '−')})`;
const place = (p, floor) => (floor === undefined ? '' : `étage ${String(floor).replace('-', '−')}, `) + P(p);
const L = [];
L.push('# IsoMacro — scénario complet', '', '_Fichier généré par `npm run scenario` à partir du code : ne pas le modifier à la main._', '');
L.push('Coordonnées dans le repère de chaque ville (abscisse ; ordonnée). L\'échelle de chaque ville est donnée avec elle.', '');
for (const c of CITIES) {
  const q = c.quest;
  L.push(`## ${c.icon} ${c.label} — « ${q.title} »`, '', `Identifiant : \`${c.id}\` • pièce à retrouver : ${q.piece} • ${c.meta}`, '', `> ${q.intro}`, '');
  q.steps.forEach((st, i) => {
    L.push(`### Étape ${i + 1} — ${st.title} (${st.lvl})`, '');
    L.push(`- **Énoncé** : ${st.clue}`);
    if (st.code) L.push(`- **Message codé** (${CODES[st.code.kind].label.toLowerCase()}, à lire en ${P(st.code.sign.at)}${st.code.paper ? `, papier en ${P(st.code.paper.at)}` : ''}) : ${codePlain(st.code.kind, st.code.msg)} → ${codeClear(st.code.msg)}`);
    if (st.deliver) {
      L.push(`- **Livraison** : ${st.deliver.item.name}. Bon animal en **${place(st.deliver.spots[0], st.deliver.floor)}** ; leurres en ${st.deliver.spots.slice(1).map(P).join(', ')}.`);
      L.push(`- **Destinataire** : ${st.who.name}, en ${place(st.at, st.floor)}.`);
    } else L.push(`- **Réponse** : aller en **${place(st.at, st.floor)}** et inspecter${st.who ? ` (témoin : ${st.who.name})` : ''}.`);
    L.push(`- **Indice** : ${st.hint}`);
    L.push(`- **Ce qu'on apprend** : ${st.found}`);
    if (st.quiz) L.push(`- **Question** : ${st.quiz.q} → **${st.quiz.opts[st.quiz.ok]}** (${st.quiz.why})`);
    if (st.enigme) L.push(`- **Énigme** : ${enonceDe(st.enigme.kind, st.enigme.q)} → **${reponseDe(st.enigme.kind, st.enigme.q)}**`);
    L.push('');
  });
  /* les manipulations d'un lieu (game/gadgets.js) : ce qu'on actionne, la question posée et sa réponse ; les dalles à énigmes */
  for (const n of floorsOf(c)) {
    const C = c.build(n); if (!C.gadgets.length) continue;
    L.push(c.floors ? `### Manipulations — étage ${String(n).replace('-', '−')} (${c.floors.names[n]})` : '### Manipulations', '');
    for (const g of C.gadgets.filter(q => !q.plate && (!q.item || q.first))) L.push(`- ${g.icon} **${g.name}** (${g.verb.toLowerCase()})${g.item ? ` : ${C.gadgets.filter(q => q.group === g.group).length} objets à ramasser. ${g.done}` : g.game ? ` : casse-tête (${g.game.kind === 'hanoi' ? `tours de Hanoï à ${g.game.n} disques, ${2 ** g.game.n - 1} coups au moins` : `obtenir ${g.game.goal} ${(g.game.unit || ['', 'L'])[1]} avec ${g.game.names[0]} et ${g.game.names[1]}`})` : g.ask ? [].concat(g.ask).map(q => ` : ${q.q} → **${q.answer}** (${q.hint})`).join('') : g.choose ? ` : un réglage à choisir, différent à chaque essai. ${[0, 1, 2, 3].map(() => { g.choose.setup(); return `${g.choose.text()} → **${g.choose.opts().find(o => o.good).label}**`; }).join(' ')}` : ''}`);
    for (const F of C.trapFloors || []) L.push(`- 🕳️ **Sol piégé** : les dalles qui tiennent portent ${F.cells.filter(q => F.ok(q[2])).map(q => q[2]).sort((x, y) => x - y).join(', ')}`);
    if (C.hazards.length) L.push(`- ⚠️ **Pièges** : ${C.hazards.length} (sol piégé, flèches, boule, passages gardés) ; ${C.checkpoints.length} points de reprise`);
    if (C.course) L.push(`- 🏃 **Course d'orientation** (${C.course.name}) : trois balises données par des calculs, tirées au hasard à chaque course`);
    for (const n of C.npcs.filter(q => q.home)) L.push(`- 🐾 **Poursuite** (${n.name}) : ${n.count} déplacements annoncés, une balise à poser au point d'arrivée`);
    for (const Z of C.puzzles || []) L.push(`- 🗿 **Dalles** : ${Z.rule} → dalle **${C.gadgets.filter(q => q.plate && Z.ok(q.value)).map(q => q.value).join(', ')}**`);
    L.push('');
  }
}
L.push('## ⚡ Affaires express : modèles', '', 'Chaque affaire est générée au hasard à partir d\'un modèle (src/game/express-cases.js). Le défi du jour utilise les mêmes modèles, tirés à partir de la date.', '');
L.push('| Modèle | Niveaux | Ville | Compétence |', '|---|---|---|---|');
const LV = ['', '6e', '5e', '4e'];
for (const t of TEMPLATES) { const sk = skillOfModel(t.id); L.push(`| \`${t.id}\` | ${t.tier.map(k => LV[k]).join(', ')} | ${t.table ? 'Pythagoria' : 'toutes sauf Pythagoria'} | ${sk ? sk.label : '—'} |`); }
L.push('', '## 🎖️ Compétences', '');
for (const s of SKILLS) L.push(`- **${s.label}** (${s.lvl}) : ${s.models.map(m => `\`${m}\``).join(', ')}`);
L.push('');
await writeFile(path.join(root, 'SCENARIO.md'), L.join('\n'));
console.log(`SCENARIO.md — ${CITIES.length} villes, ${CITIES.reduce((n, c) => n + c.quest.steps.length, 0)} étapes, ${TEMPLATES.length} modèles express`);
