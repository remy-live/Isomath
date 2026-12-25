/* Le livret des enquêtes, en PDF : les histoires et leurs énigmes, puis toutes les réponses en annexe. Tout vient du code des villes : à relancer après chaque retouche.
   Usage : npm run livret -- chemin/du/livret.pdf      (dist/isomacro.html doit être à jour : npm run build)
   Navigateur : celui de Playwright ou CHROME_PATH=/chemin/vers/chrome */
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CITIES, floorsOf } from '../src/cities/index.js';
import { typo } from '../src/core/util.js';
import { CODES, codeClear, codePlain } from '../src/game/codes.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), out = path.resolve(process.argv[2] || 'livret.pdf'), tmp = await mkdtemp(path.join(os.tmpdir(), 'livret-'));
const esc = t => typo(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
const P = p => `(${p.map(v => String(v).replace('-', '−').replace('.', ',')).join(' ; ')})`;
const num = v => String(v).replace('-', '−').replace('.', ',');
/* Dans l'histoire, ce qui donnerait la solution de l'étape est remplacé par des points : le point trouvé, et le résultat des calculs */
const cache = (t, st) => {
  for (const p of [st.at, ...(st.deliver ? [st.deliver.spots[0]] : [])]) t = t.split(P(p)).join('(… ; …)');
  return t.replace(/((?:[×÷+−²³)]|\d)\s?[\d\s,×÷+−²³√()]*) = −?\d[\d ,]*(?<!\s)/g, (m, a) => (/carreau/.test(m) ? m : `${a} = …`));
};

/* les calculs que le jeu donne une fois l'étape résolue, s'ils ne sont pas déjà dans l'indice */
const TERME = String.raw`[\d(√−](?:[\d\s×÷+−²³√()%]|,(?=\d))*`, EGALITES = new RegExp(`${TERME}(?:=\\s*${TERME})+`, 'g');
const valeur = t => { const js = t.replace(/\s/g, '').replace(/,/g, '.').replace(/√\(([^)]*)\)/g, 'Math.sqrt($1)').replace(/√([\d.]+)/g, 'Math.sqrt($1)').replace(/²/g, '**2').replace(/³/g, '**3').replace(/%/g, '/100').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); try { return Function(`return ${js}`)(); } catch { return NaN; } };
/* une égalité n'est reprise que complète (la chaîne entière) et juste */
const nette = m => { m = m.trim().replace(/\s*\($/, ''); return m.split(')').length > m.split('(').length ? m.replace(/\)$/, '') : m; };
const juste = m => m.split('=').map(valeur).every((v, _, l) => Math.abs(v - l[0]) < 1e-9);
const calculs = st => [...st.found.matchAll(EGALITES)].map(m => nette(m[0])).filter(m => /[×÷+−√²³]/.test(m.split('=')[0].slice(1)) && !st.hint.includes(m) && juste(m));

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
/* ---------- une vue de chaque ville, sans interface ---------- */
const shots = {};
{ const pg = await browser.newPage({ viewport: { width: 1500, height: 614 } }), url = process.env.LIVRET_JEU || pathToFileURL(path.join(root, 'dist/isomacro.html')).href;
  for (const c of CITIES) {
    await pg.goto(`${url}?intro=0&mode=enquete&fete=aucune&theme=jour&ville=${c.id}`); await pg.waitForFunction(() => window.IsoMacro?.W?.C, null, { timeout: 60000 });
    await pg.addStyleTag({ content: '#ov, .topbar, .case-card, .bottom-left, .view-wrap, .act-wrap, .dlg, .toast, .joy { display: none !important; }' });
    await pg.evaluate(() => { const G = window.IsoMacro, C = G.W.C, L = C.land || [0, 18], s = Math.max(6, L[1] - L[0]); G.PASS.instant = true; if (G.S.dlg) G.closeDlgForTest(); G.S.follow = false; G.S.tCx = G.S.cx = G.S.tCy = G.S.cy = (L[0] + L[1]) / 2; G.S.tZoom = G.S.zoom = Math.min(2.2, 17.5 / s); });
    await pg.waitForTimeout(700); shots[c.id] = path.join(tmp, c.id + '.jpg'); await pg.screenshot({ path: shots[c.id], type: 'jpeg', quality: 82 });
  }
  await pg.close(); }

/* ---------- le texte ---------- */
const lvls = c => [...new Set(c.quest.steps.map(s => s.lvl))].sort((a, b) => b.localeCompare(a));
const chips = c => lvls(c).map(l => `<span class="chip">${l}</span>`).join('');
const parts = CITIES.map((c, n) => {
  const q = c.quest, C = c.build(), gads = floorsOf(c).flatMap(f => (f ? c.build(f) : C).gadgets).filter(g => !g.plate && (!g.item || g.first)), k = n + 1;
  const setups = g => [0, 1, 2, 3].map(() => { g.choose.setup(); return { text: g.choose.text(), opts: g.choose.opts() }; });
  const story = `<section class="q" id="h-${c.id}"><header><div class="kick">Enquête ${k} ${chips(c)}</div><h2>${esc(q.title)}</h2><div class="where">${esc(c.label)} · ${esc(c.meta)} · <a class="see" href="#r-${c.id}">Réponses en annexe</a></div></header>
    <img src="${pathToFileURL(shots[c.id]).href}" alt="Vue d'ensemble : ${esc(c.label)}"><p class="intro">${esc(q.intro)}</p><p class="goal">À retrouver : <b>${esc(q.piece)}</b>.</p>
    ${q.steps.map((st, i) => `<article><h3><span class="n">${i + 1}</span>${esc(st.title)}</h3><p class="clue">${esc(st.clue)}</p>${st.code ? `<p class="code"><b>Le message (${esc(CODES[st.code.kind].label.toLowerCase())}).</b> ${esc(codePlain(st.code.kind, st.code.msg))}${st.code.paper ? ` <i>À trouver d'abord, en ${esc(P(st.code.paper.at))} : ${esc(st.code.paper.name || CODES[st.code.kind].paper)}.</i>` : ''}</p>` : ''}
      <div class="found">${st.who && st.found.startsWith('«') ? `<b>${esc(st.who.name)}.</b> ` : ''}${esc(cache(st.found, st))}</div>
      ${st.quiz ? `<div class="quiz"><b>Question.</b> ${esc(st.quiz.q)}<ul>${st.quiz.opts.map((o, j) => `<li><i>${'ABCDEF'[j]}</i>${esc(o)}</li>`).join('')}</ul></div>` : ''}</article>`).join('')}
    ${gads.length ? `<h4>À essayer sur place</h4><div class="gads">${gads.map((g, i) => `<div class="g"><b>${i + 1}. ${esc(g.name)}.</b> ${g.text ? esc(g.text) : ''}${[].concat(g.ask || []).map(a => ` <em>${esc(a.q)}</em>`).join('')}${g.item ? ` ${C.gadgets.filter(x => x.group === g.group).length} à retrouver dans le lieu.` : ''}${g.choose ? setups(g).map(s => `<div class="set">${esc(s.text)}</div>`).join('') : ''}</div>`).join('')}</div>` : ''}</section>`;
  const answers = `<section class="r" id="r-${c.id}"><h3><a href="#h-${c.id}">${k}. ${esc(q.title)}</a> <small>${esc(c.label)}</small></h3><table><thead><tr><th></th><th>Point</th><th>Comment le trouver</th></tr></thead><tbody>
    ${q.steps.map((st, i) => `<tr><td class="n">${i + 1}</td><td class="pt">${c.floors ? `étage ${String((st.deliver || st).floor).replace('-', '−')}, ` : ''}${P(st.deliver ? st.deliver.spots[0] : st.at)}</td><td>${st.deliver ? `C'est là que se trouve ${esc(st.deliver.item.name)} (leurres en ${st.deliver.spots.slice(1).map(P).map(esc).join(' et ')}) ; à rapporter en ${esc(P(st.at))}. ` : ''}${st.code ? `Message décodé : <b>${esc(codeClear(st.code.msg))}</b>. ` : ''}${esc(st.hint)}${calculs(st).length ? ` <b>${calculs(st).map(esc).join(' ; ')}.</b>` : ''}${st.quiz ? `<div class="qa">Question : <b>${'ABCDEF'[st.quiz.ok]}. ${esc(st.quiz.opts[st.quiz.ok])}</b> — ${esc(st.quiz.why)}</div>` : ''}</td></tr>`).join('')}</tbody></table>
    ${gads.some(g => g.ask || g.game || g.choose) ? `<div class="ga"><b>À essayer sur place.</b> ${gads.map((g, i) => {
      const a = [].concat(g.ask || []).map(x => `<b>${num(x.answer)}</b> <span>(${esc(x.hint)})</span>`).join(' puis ');
      const s = g.choose ? setups(g).map(x => `<b>${esc(x.opts.find(o => o.good).label)}</b>`).join(', ') + ' <span>(dans l\'ordre des quatre énoncés)</span>' : '';
      const j = g.game ? (g.game.kind === 'hanoi' ? `<b>${2 ** g.game.n - 1} coups</b> au moins <span>(une tour de Hanoï à ${g.game.n} étages)</span>` : `obtenir <b>${g.game.goal} ${(g.game.unit || ['', 'L'])[1]}</b> avec ${esc(g.game.names.join(' et '))}${g.again ? ` <span>(${esc(g.again)})</span>` : ''}`) : '';
      return a || s || j ? `<div>${i + 1}. ${esc(g.name)} : ${[a, s, j].filter(Boolean).join(' ')}</div>` : ''; }).join('')}</div>` : ''}</section>`;
  return { c, k, story, answers };
});
const css = `@page { size: A4; margin: 17mm 17mm 18mm; } * { box-sizing: border-box; } body { font: 10.6pt/1.5 Lora, Georgia, serif; color: #1d2733; margin: 0; }
h1, h2, h3, h4, .kick, .where, .chip, th, .toc, .see, .n, .goal { font-family: Inter, sans-serif; } a { color: inherit; text-decoration: none; }
.cover { height: 258mm; display: flex; flex-direction: column; justify-content: space-between; break-after: page; } .cover img { width: 100%; height: 72mm; object-fit: cover; border-radius: 3mm; } .cover h1 { font-size: 35pt; line-height: 1.08; margin: 0 0 5mm; letter-spacing: -0.02em; } .cover p { font-size: 13pt; margin: 0 0 2mm; } .cover small { font: 9.5pt Inter, sans-serif; color: #5a6675; }
.front { break-after: page; } .front h2, .annexe h2 { font-size: 21pt; margin: 0 0 5mm; } .toc { columns: 2; column-gap: 9mm; font-size: 8.7pt; line-height: 1.24; } .toc a { display: grid; grid-template-columns: 6mm 1fr auto; gap: 1.5mm; padding: 0.32mm 0; break-inside: avoid; } .toc span:first-child, .toc small { color: #5a6675; } .toc small { display: block; font-size: 7.6pt; }
.q { break-before: page; } .kick { font-size: 9pt; font-weight: 700; color: #0f766e; display: flex; align-items: center; gap: 2mm; } .chip { background: #e3f1ef; border-radius: 3mm; padding: 0.3mm 2.2mm; font-size: 8pt; } .q h2 { font-size: 21pt; line-height: 1.15; margin: 1.5mm 0 1mm; letter-spacing: -0.015em; } .where { font-size: 9pt; color: #5a6675; margin-bottom: 4mm; }
.q > img { width: 100%; height: 72mm; object-fit: cover; border-radius: 2.5mm; display: block; margin-bottom: 4mm; } .intro { font-size: 11.4pt; margin: 0 0 2mm; } .goal { font-size: 9.5pt; margin: 0 0 4mm; }
article { margin: 0 0 4.5mm; break-inside: avoid; } article h3 { font-size: 11.5pt; margin: 0 0 1.2mm; display: flex; align-items: center; gap: 2.2mm; } .n { font-weight: 700; } article h3 .n { background: #0f766e; color: #fff; width: 6mm; height: 6mm; border-radius: 3mm; font-size: 9pt; display: inline-flex; align-items: center; justify-content: center; flex: none; }
.clue { margin: 0 0 1.8mm; font-weight: 600; } .code { margin: 0 0 1.8mm; padding: 1.6mm 3mm; border: 0.3mm dashed #b8c0ca; border-radius: 2mm; font-size: 9.8pt; } .found { margin: 0 0 1.8mm; color: #33414f; } .quiz { background: #f3f5f7; border-radius: 2mm; padding: 2mm 3mm; font-size: 9.8pt; } .quiz ul { list-style: none; margin: 1mm 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 0.6mm 5mm; } .quiz i { font: 700 8.6pt Inter, sans-serif; color: #0f766e; margin-right: 1.6mm; }
h4 { font-size: 11.5pt; margin: 5mm 0 2mm; break-after: avoid; } .gads { columns: 2; column-gap: 7mm; font-size: 9.2pt; line-height: 1.42; } .g { break-inside: avoid; margin-bottom: 2.4mm; } .g em { font-style: italic; } .set { margin-top: 0.8mm; padding-left: 3mm; }
.see { color: #0f766e; } .annexe { break-before: page; } .annexe > p { margin: 0 0 6mm; } .r { margin-bottom: 8mm; } .r h3 { font-size: 12pt; margin: 0 0 1.5mm; break-after: avoid; } .r h3 small { font-weight: 400; color: #5a6675; font-size: 9pt; }
table { border-collapse: collapse; width: 100%; font-size: 9.3pt; line-height: 1.42; } th { text-align: left; font-size: 8pt; color: #5a6675; padding: 0.8mm 2mm; } td { border-top: 0.25mm solid #d5dbe1; padding: 1.3mm 2mm; vertical-align: top; } tr { break-inside: avoid; } td.n { width: 7mm; color: #0f766e; } .pt { white-space: nowrap; font: 700 9.3pt Inter, sans-serif; width: 24mm; } .qa { margin-top: 0.8mm; } .ga { font-size: 9pt; line-height: 1.42; margin-top: 2mm; padding: 2mm 3mm; background: #f3f5f7; border-radius: 2mm; } .ga div { margin-top: 0.7mm; } .ga span { color: #4b5866; }`;
const nSteps = CITIES.reduce((n, c) => n + c.quest.steps.length, 0);
const html = pages => `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>IsoMacro — Le livret des enquêtes</title><style>${css}</style></head><body>
<div class="cover"><div><small>IsoMacro — Enquêtes à Géomé-Ville</small></div><img src="${pathToFileURL(shots.foire).href}" alt=""><div><h1>Le livret des enquêtes</h1><p>${CITIES.length} lieux, ${nSteps} énigmes, de la 6e à la 3e.</p><p>Les histoires d'abord, les réponses en annexe.</p></div></div>
<div class="front"><h2>Les enquêtes</h2><div class="toc">${parts.map(p => `<a href="#h-${p.c.id}"><span>${p.k}</span><span>${esc(p.c.quest.title)}<small>${esc(p.c.label)} · ${lvls(p.c).join(', ')}</small></span><span>${pages[p.c.id] || '000'}</span></a>`).join('')}<a href="#annexe"><span></span><span><b>Annexe : les réponses</b></span><span>${pages.annexe || '000'}</span></a></div></div>
${parts.map(p => p.story).join('\n')}
<div class="annexe" id="annexe"><h2>Annexe : les réponses</h2><p>Pour chaque étape : le point à trouver, puis la démarche (c'est l'indice donné par le jeu). Dans les histoires, les points de suspension remplacent ce qui donnerait la solution.</p>${parts.map(p => p.answers).join('\n')}</div></body></html>`;

/* ---------- deux passes : la première donne les numéros de page du sommaire ---------- */
const pg = await browser.newPage(), file = path.join(tmp, 'livret.html');
const print = async pages => { await writeFile(file, html(pages)); await pg.goto(pathToFileURL(file).href); await pg.evaluate(() => document.fonts.ready);
  await pg.pdf({ path: out, format: 'A4', preferCSSPageSize: true, printBackground: true, outline: true, tagged: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="font:8px sans-serif;color:#5a6675;width:100%;text-align:center"><span class="pageNumber"></span></div>' }); };
await print({});
const txt = execFileSync('pdftotext', ['-layout', out, '-'], { maxBuffer: 1e8 }).toString().split('\f'), pages = {};
parts.forEach(p => { pages[p.c.id] = txt.findIndex(t => new RegExp(`^\\s*Enquête ${p.k}\\b`, 'm').test(t)) + 1; }); pages.annexe = txt.findIndex((t, i) => i > 3 && /^\s*Annexe : les réponses/m.test(t)) + 1;
await print(pages); await browser.close();
console.log(`${out} — ${txt.length - 1} pages, ${parts.length} enquêtes${Object.values(pages).some(v => !v) ? ' — PAGE INTROUVABLE' : ''}`);
