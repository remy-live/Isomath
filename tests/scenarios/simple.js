/* Exécuté DANS la page, avec l'interface simple. Un joueur qui ne comprend rien doit finir chaque enquête : il touche « Aide-moi » jusqu'à ce qu'on
   l'accompagne, va là où la bulle le montre, et presse le gros bouton. SIMPLE_VILLES (liste) limite l'essai. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); };
  const press = b => { if (!b.hidden) b.click(); }, reports = [];
  const talk = () => { for (let k = 0; k < 30 && S.dlg; k++) {   /* les dialogues : la bonne réponse, puis « Continuer » */
    const pg = S.dlg.pages[S.dlg.i]; if (pg.quiz && !S.dlg.solved) el('dlgOpts').children[pg.quiz.ok].click(); [...el('dlgFoot').children].filter(b => !/Ville suivante|chez moi|sacoche/.test(b.textContent)).pop()?.click(); } };
  G.setSimple(true); G.setMode('story');
  for (const id of window.SIMPLE_VILLES || G.CITY_ORDER) {
    const q = G.QUESTS[id], p = G.prog(id), issues = []; Object.assign(p, { step: 0, fails: 0, stars: [], intro: true, bag: [] });
    G.loadCity(id, { quiet: true }); run(5); let last = -1, tries = 0;
    while (p.step < q.steps.length && issues.length < 3) {
      if (p.step !== last) { last = p.step; tries = 0; }
      if (++tries > 26) { issues.push(`étape ${p.step + 1} « ${q.steps[p.step].title} » : bloqué sur « ${el('guideText').textContent.slice(0, 70)} », bouton « ${el('btnGuide').hidden ? '' : el('btnGuide').textContent} » en (${W.player.x.toFixed(1)} ; ${W.player.y.toFixed(1)})`); p.step++; continue; }
      run(3); if (S.dlg) { talk(); run(2); continue; }
      if (G.TABLE.g) { G.solveTable(); run(60); continue; }
      const main = el('btnGuide'), alt = el('btnGuideAlt'), txt = el('guideText').textContent;
      if (/^(Nouvel|Des passants|Un habitant|C'est la fête)/.test(txt) || (!main.hidden && /Oui, montre-moi/.test(main.textContent))) { press(main); continue; }
      if (!alt.hidden && /moi/.test(alt.textContent)) { press(alt); continue; }
      const st = q.steps[p.step], r = G.MARKS.ring, d = r ? G.toWorld(r) : null;
      if (d && Math.hypot(W.player.x - d[0], W.player.y - d[1]) > 0.5 && main.hidden) { G.walkTo(d[0], d[1]); for (let k = 0; k < 60 && W.player.path && !S.dlg; k++) run(15); run(3); if (tries > 12) { W.player.x = d[0]; W.player.y = d[1]; } continue; }
      if (!main.hidden) { press(main); for (let k = 0; k < 14 && !S.dlg; k++) run(12); continue; }
      run(20);
    }
    for (let k = 0; k < 6 && !S.dlg; k++) run(5); talk(); run(150);
    if (p.step >= q.steps.length && !issues.length && !/Affaire résolue|toutes les enquêtes/.test(el('guideText').textContent)) issues.push(`fin : « ${el('guideText').textContent.slice(0, 60)} »`);
    reports.push({ city: id, issues });
  }
  return reports;
})()
