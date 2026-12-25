/* Exécuté DANS la page. Affaires express : pour chaque ville et chaque niveau, on génère beaucoup d'affaires et on vérifie
   que la réponse respecte l'énoncé (check), que la cachette est atteignable à pied, que les QCM sont bien formés,
   puis on en résout quelques-unes pour de vrai ; enfin, le défi du jour doit être identique d'une fois sur l'autre. */
(async () => {
  const G = window.IsoMacro, out = [];
  const click = sel => { const b = document.querySelector(sel); if (b) b.click(); return !!b; };
  for (const id of G.CITY_ORDER) {
    localStorage.clear(); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, X = G.caseContext(), issues = [], seen = new Set();
    const sp = (() => { let x = W.C.spawn.x, y = W.C.spawn.y; if (!G.NAV.free(x, y)) { const c = G.NAV.nearest(G.NAV.cell(x, y)); [x, y] = G.NAV.pos(c); } return [x, y]; })();
    let n = 0;
    for (const tier of [1, 2, 3]) for (let k = 0; k < 40; k++) {
      const c = G.makeCase(X, tier); n++; seen.add(c.id);
      if (!c.check()) issues.push(`${c.id} : réponse fausse (${c.clue})`);
      if (/\b(nord|sud|ouest)\b|\bà l'est\b|\bvers l'est\b/i.test(c.clue + c.hint + c.found + (c.quiz ? c.quiz.q : ''))) issues.push(`${c.id} : point cardinal`);
      if (c.at) {
        if (!X.has(...c.at)) issues.push(`${c.id} : cachette hors des points praticables`);
        const t = G.toWorld(c.at), p = G.NAV.path(sp[0], sp[1], t[0], t[1]);
        if (!p || Math.hypot(p[p.length - 1][0] - t[0], p[p.length - 1][1] - t[1]) > 0.3) issues.push(`${c.id} : cachette inaccessible ${c.at}`);
      } else if (c.deliver) {
        const pts = [...c.deliver.spots, c.deliver.to.at];
        if (!pts.every(g => X.has(...g))) issues.push(`${c.id} : livraison avec un point inaccessible`);
        if (new Set(pts.map(String)).size !== pts.length) issues.push(`${c.id} : deux points de livraison confondus`);
      } else if (c.cats) {
        if (c.goalCells.length !== c.cats.length || !c.goalCells.every(g => X.has(...g))) issues.push(`${c.id} : cases des chats incohérentes`);
        if (!c.judge(c.goalCells.map(([i, j]) => ({ i, j, v: i * j }))).done) issues.push(`${c.id} : la solution attendue est refusée`);
        if (!c.goalCells.every((g, k) => c.cats[k].accepts(g[0] * g[1]))) issues.push(`${c.id} : un chat refuse sa case`);
      } else if (c.targets) {
        if (!(c.need >= 1 && c.need <= c.targets.length)) issues.push(`${c.id} : nombre de cases à trouver incohérent`);
        for (const tg of c.targets) { if (!X.has(...tg)) issues.push(`${c.id} : case ${tg} inaccessible`); const t = G.toWorld(tg), p = G.NAV.path(sp[0], sp[1], t[0], t[1]); if (!p) issues.push(`${c.id} : case ${tg} sans chemin`); }
      } else if (!c.quiz || c.quiz.ok < 0 || c.quiz.ok >= c.quiz.opts.length || new Set(c.quiz.opts).size !== c.quiz.opts.length || c.quiz.opts.length < 3) issues.push(`${c.id} : QCM mal formé`);
    }
    /* trois affaires résolues pour de vrai */
    G.setMode('express'); let solved = 0;
    for (let k = 0; k < 3; k++) {
      const c = G.EXPRESS.cur;
      if (c.at) { const t = G.toWorld(c.at); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; G.doAction(); }
      else if (c.deliver) { const go = g => { const t = G.toWorld(g); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; }; G.step(1 / 30); go(c.deliver.spots[0]); G.doAction(); const n = W.npcs.find(k => k.deliv); W.player.x = n.x + 0.3; W.player.y = n.y; G.doAction(); }
      else if (c.cats) for (const g of c.goalCells) { const t = G.toWorld(g); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; G.doAction(); }
      else if (c.targets) for (const tg of c.targets.slice(0, c.need)) { const t = G.toWorld(tg); W.player.x = t[0]; W.player.y = t[1]; W.player.path = null; G.doAction(); }
      else { G.step(1 / 30); G.EXPRESS.running && document.getElementById('btnGuide').click(); [...document.querySelectorAll('#dlgOpts .dlg-opt')][c.quiz.ok].click(); click('#dlgFoot .pbtn.green'); }
      if (!G.EXPRESS.running && /Suspect attrapé/.test(document.getElementById('dlgWho').textContent)) solved++;
      else issues.push(`${c.id} : affaire non résolue`);
      for (let g = 0; g < 4 && G.S.dlg && !G.EXPRESS.running; g++) click('#dlgFoot .pbtn.green');   /* le résultat peut avoir plusieurs pages (première récompense) */
      G.step(1 / 30);
    }
    out.push({ city: id, cases: n, models: seen.size, solved, issues: issues.slice(0, 5), nIssues: issues.length });
  }
  /* une ville rechargée au milieu d'une livraison : les animaux de la ville sont là, ceux de la précédente ont disparu */
  { const id = G.CITY_ORDER.find(c => G.QUESTS[c].steps.some(s => s.deliver)), st = G.QUESTS[id].steps, k = st.findIndex(s => s.deliver), pets = () => G.W.pets.filter(p => p.deliv).length, issues = [];
    G.setMode('story'); G.loadCity(id, { quiet: true, snap: true }); G.prog(id).step = k; G.step(1 / 30); G.loadCity(id, { quiet: true, snap: true }); G.step(1 / 30);
    if (pets() !== st[k].deliver.spots.length) issues.push(`${id} rechargée : ${pets()} animaux au lieu de ${st[k].deliver.spots.length}`);
    const [x, y] = G.toWorld(st[k].deliver.spots[0]); G.loadCity('restaurant', { quiet: true, snap: true }); G.W.player.x = x; G.W.player.y = y;
    if (G.findInteract().kind === 'take') issues.push('animal d\'une autre ville encore à prendre');
    G.prog(id).step = 0; out.push({ city: 'livraison', cases: 1, models: 5, solved: 3, issues, nIssues: issues.length }); }
  /* défi du jour reproductible */
  G.setMode('story');
  const key = '2026-12-19', city = G.dailyCity(key); G.loadCity(city, { quiet: true, snap: true });
  const a = JSON.stringify(G.dailyCases(key).map(c => c.clue)); G.loadCity(G.CITY_ORDER.find(i => i !== city), { quiet: true }); G.loadCity(city, { quiet: true });
  const b = JSON.stringify(G.dailyCases(key).map(c => c.clue));
  out.push({ city: 'daily', cases: 5, models: 5, solved: 3, issues: a === b ? [] : ['défi du jour différent d\'une fois sur l\'autre'], nIssues: a === b ? 0 : 1 });
  G.setMode('story');
  return out;
})()
