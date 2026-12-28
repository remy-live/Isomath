/* Exécuté DANS la page. Un joueur qui ne comprend rien doit finir chaque enquête : il touche « Aide-moi » jusqu'à ce qu'on
   l'accompagne, valide n'importe quoi quand le jeu lui demande de chercher, regarde la réponse, va là où la bulle le montre, et presse le gros bouton. SIMPLE_VILLES (liste) limite l'essai. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); };
  const press = b => { if (!b.hidden) b.click(); }, reports = [];
  const talk = () => { for (let k = 0; k < 30 && S.dlg; k++) {   /* les dialogues : la bonne réponse, puis « Continuer » */
    const pg = S.dlg.pages[S.dlg.i]; if (pg.quiz && !S.dlg.solved) el('dlgOpts').children[pg.quiz.ok].click(); [...el('dlgFoot').children].filter(b => !/Ville suivante|chez moi|sacoche|Le rattraper/.test(b.textContent)).pop()?.click(); } };
  /* une action de ce joueur, d'après ce que montre la bulle ; hurry : bloqué depuis longtemps, on le pose sur le point */
  const act = hurry => {
    run(3); if (S.dlg) { talk(); run(2); return; }
    if (el('livresModal').classList.contains('show')) { G.resoudreEnigme(); run(5); return; }   /* une étape à énigme (enigme, game/investigation.js) */
    if (G.TABLE.g) { G.solveTable(); run(60); return; }
    const cue = document.querySelector('#liftPanel:not([hidden]) .cue'); if (cue) { cue.click(); run(170); return; }   /* l'ascenseur du Grand Hôtel : le bouton de l'étage clignote */
    const main = el('btnGuide'), alt = el('btnGuideAlt'), txt = el('guideText').textContent;
    if (/^(Nouvel|Des passants|Un habitant|C'est la fête)/.test(txt) || (!main.hidden && /^Oui$/.test(main.textContent))) { press(main); return; }
    if (/^On revoit/.test(txt)) { press(alt); return; }   /* une notion à revoir : « Non merci » */
    if (!el('guideStep').hidden && main.hidden) {   /* on cherche ensemble : il valide n'importe quoi, jusqu'à pouvoir demander la réponse */
      const voir = [...el('guideActs').children].find(b => /Voir la réponse/.test(b.textContent)); if (voir) voir.click(); else for (let k = 0; k < 3 && !el('guideStep').hidden; k++) { el('btnStepOk').click(); run(2); } return;
    }
    if (!alt.hidden && /moi|ensemble/.test(alt.textContent)) { press(alt); return; }
    const r = G.MARKS.ring, d = r ? G.toWorld(r) : null;
    if (d && Math.hypot(W.player.x - d[0], W.player.y - d[1]) > 0.35 && (main.hidden || hurry)) { G.walkTo(d[0], d[1]); for (let k = 0; k < 60 && W.player.path && !S.dlg; k++) run(15); run(3); if (hurry) { W.player.x = d[0]; W.player.y = d[1]; } return; }
    if (!main.hidden) { press(main); for (let k = 0; k < 14 && !S.dlg; k++) run(12); return; }
    run(20);
  };
  const stuck = () => `bloqué sur « ${el('guideText').textContent.slice(0, 70)} », bouton « ${el('btnGuide').hidden ? '' : el('btnGuide').textContent} » en (${W.player.x.toFixed(1)} ; ${W.player.y.toFixed(1)})`;
  G.SAVE.lecons = Object.keys(G.LECONS); G.setMode('story');
  for (const id of window.SIMPLE_VILLES || G.CITY_ORDER) {
    const q = G.QUESTS[id], p = G.prog(id), issues = []; Object.assign(p, { step: 0, fails: 0, stars: [], intro: true, bag: [] });
    G.loadCity(id, { quiet: true }); run(5); let last = -1, tries = 0;
    while (p.step < q.steps.length && issues.length < 3) {
      if (p.step !== last) { last = p.step; tries = 0; }
      if (++tries > 26) { issues.push(`étape ${p.step + 1} « ${q.steps[p.step].title} » : ${stuck()}`); p.step++; continue; }
      act(tries > 12);
    }
    for (let k = 0; k < 6 && !S.dlg; k++) run(5); talk(); run(150);
    if (p.step >= q.steps.length && !issues.length && !/Affaire résolue|toutes les enquêtes/.test(el('guideText').textContent)) issues.push(`fin : « ${el('guideText').textContent.slice(0, 60)} »`);
    reports.push({ city: id, issues });
  }
  /* les affaires express, chaque modèle deux fois */
  if (!window.SIMPLE_VILLES) for (const id of ['grid', 'pytha']) {
    const issues = [], done = {}; G.loadCity(id, { quiet: true }); G.setMode('express');
    for (let n = 0; n < 400 && issues.length < 4; n++) {
      const c = G.makeCase(G.caseContext(), 1 + n % 3); if ((done[c.id] = (done[c.id] || 0) + 1) > 2) continue;
      G.newCaseFrom(c); run(2); let tries = 0;
      while (G.EXPRESS.running && tries < 40) act(++tries > 25);
      if (G.EXPRESS.running) issues.push(`${c.id} : ${stuck()}`); else if (!/★☆☆|☆|★/.test(el('dlgText').textContent) && S.dlg) issues.push(`${c.id} : pas d'étoiles`);
      for (let k = 0; k < 4 && S.dlg; k++) el('dlgFoot').lastElementChild.click();
    }
    reports.push({ city: 'express ' + id, issues, models: Object.keys(done).length }); G.setMode('story');
  }
  return reports;
})()
