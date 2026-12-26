/* Exécuté DANS la page. « On cherche ensemble » (game/cherche.js) : l'aide fait chercher, elle ne donne pas la réponse.
   1. Toutes les étapes : quand l'énoncé demande de raisonner, le jeu pose la question ; ce qu'il dessine et ce que dit l'indice ne donnent pas le point.
   2. Quelques étapes jouées : celui qui trouve garde ses étoiles ; celui qui demande la réponse en perd une, et le jeu proposera de revoir la notion.
   3. La petite carte où l'on dessine est là, à sa place, et s'ouvre. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, F = G.FIND, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [], f = v => String(v).replace('.', ',').replace('-', '−');
  el('homeModal').classList.remove('show'); G.setMode('story'); G.SAVE.lecons = Object.keys(G.LECONS); G.SAVE.revoir = {}; G.SAVE.seen = ['regle', 'brouillon', 'calculatrice', 'etage', 'pas', 'passants', 'services', 'chasse'];
  const over = (a, b) => a.width && b.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;

  let chercher = 0, lire = 0;
  for (const id of G.CITY_ORDER) {
    const issues = [], q = G.QUESTS[id], p = G.prog(id); Object.assign(p, { intro: true, step: 0, fails: 0, stars: [] }); G.loadCity(id, { quiet: true, snap: true }); if (W.C.coords === false) { out.push({ city: id, issues }); continue; }
    q.steps.forEach((st, i) => {
      const text = G.stepClue(id, i), at = st.deliver ? st.deliver.spots[0] : st.at, todo = G.toFind(text, at, W.floors && (st.floor ?? 0) !== W.floor ? st.floor : null), nom = `étape ${i + 1} « ${text.slice(0, 50)} »`; if (todo.length) chercher++; else lire++;
      if (!st.deliver && G.notionsOf(st).some(n => n !== 'relatifs') && !todo.length) issues.push(`${nom} : une notion, et rien à chercher`);
      const d = todo.length && G.donnees(text); for (const pr of d ? d.prims : []) for (const b of pr[0] === 'pt' ? [pr[1]] : [pr[1], pr[2]]) if (b[0] === at[0] && b[1] === at[1]) issues.push(`${nom} : le dessin donne le point`);
      if (todo.length && new RegExp(`\\(\\s*${f(at[0])}\\s*;\\s*${f(at[1])}\\s*\\)`).test(G.stepHint(id, i))) issues.push(`${nom} : l'indice donne le point`);
    });
    out.push({ city: id, issues });
  }

  const issues = [], regle = v => { for (let k = 0; k < 40 && F.v !== v; k++) { el(F.v < v ? 'btnStepMore' : 'btnStepLess').click(); run(1); } }, goal = a => F.at[a];
  const chercheAvecMoi = () => { for (let k = 0; k < 4 && el('guideStep').hidden; k++) { el(/ensemble/.test(el('guideText').textContent) ? 'btnGuide' : 'btnGuideAlt').click(); run(3); } };
  const resoudre = st => { const w = G.toWorld(st.at); Object.assign(W.player, { x: w[0], y: w[1], path: null }); run(4); el('btnGuide').click(); for (let k = 0; k < 12; k++) { run(15); if (S.dlg) { const pg = S.dlg.pages[S.dlg.i]; if (pg.quiz && !S.dlg.solved) el('dlgOpts').children[pg.quiz.ok].click(); [...el('dlgFoot').children].pop().click(); } } };
  for (const [id, n] of [['zoo', 2], ['grid', 2], ['tresor', 1], ['radial', 1], ['jungle', 2], ['hameau', 1]]) for (const sait of [true, false]) {
    const st = G.QUESTS[id].steps[n], p = G.prog(id), nom = `${id}, étape ${n + 1}, ${sait ? 'il sait' : 'il ne sait pas'}`, bad = m => issues.push(`${nom} : ${m}`); G.SAVE.revoir = {}; Object.assign(p, { intro: true, step: n, fails: 0, stars: [] }); G.loadCity(id, { quiet: true, snap: true }); run(5);
    { const d = st.clue.match(/Pars d[^(]*\(([−\d]+) ; ([−\d]+)\)/); if (d) { const w = G.toWorld(d.slice(1).map(t => Number(t.replace('−', '-')))); Object.assign(W.player, { x: w[0], y: w[1], path: null }); run(14); } }   /* d'abord au départ (game/mouvement.js) */
    const carte = el('miniMap').getBoundingClientRect(); if (!carte.width) bad('pas de petite carte'); for (const b of ['guide', 'btnMenu', 'btnPlan', 'btnZoomIn', 'btnZoomOut']) if (over(carte, el(b).getBoundingClientRect())) bad(`la petite carte est sur ${b}`);
    chercheAvecMoi(); if (el('guideStep').hidden) { bad('le jeu devrait faire chercher'); continue; }
    if (G.MARKS.ring || (F.todo.includes('x') && G.MARKS.red !== F.v)) bad('le point est montré d\'avance'); for (const b of ['btnPlan', 'btnZoomIn', 'btnZoomOut']) if (over(el('guide').getBoundingClientRect(), el(b).getBoundingClientRect())) bad(`la bulle est sur ${b}`);
    if (sait) for (let k = 0; k < 3 && !el('guideStep').hidden; k++) { regle(goal(F.todo[F.i])); el('btnStepOk').click(); run(3); }
    else {
      const a = F.todo[F.i]; regle(goal(a) + (goal(a) > 3 ? -2 : 2)); const wrong = F.v; for (let k = 0; k < 3; k++) { if ([...el('guideActs').children].some(b => /réponse/.test(b.textContent))) bad('la réponse est proposée trop tôt'); el('btnStepOk').click(); run(3); }
      if (!el('guideMiss').textContent.includes(f(wrong))) bad('l\'erreur n\'est pas dite'); const voir = [...el('guideActs').children].find(b => /Voir la réponse/.test(b.textContent)); if (!voir) { bad('après trois erreurs, on devrait pouvoir voir la réponse'); continue; }
      voir.click(); run(3); if (!G.MARKS.ring || !/compris/.test(el('btnGuide').textContent)) bad('la réponse n\'est pas montrée'); el('btnGuide').click(); run(3); if (G.notionsOf(st).length && !G.lessonToReview('ailleurs')) bad('la notion devrait être à revoir');
    }
    if (!el('guideStep').hidden || !F.done || !G.MARKS.ring && G.MARKS.red === null) bad('trouvé : le jeu devrait y mener'); resoudre(st); if (p.step !== n + 1) bad(`l'étape n'est pas résolue (« ${el('guideText').textContent.slice(0, 40)} »)`); else if (p.stars[n] !== (sait ? 3 : 2)) bad(`${p.stars[n]} étoile(s)`);
  }

  /* le brouillon, depuis une leçon : l'énoncé y est, le plan se dessine, on y trace, on ferme ; un nouvel essai l'efface */
  G.startLesson('miroir'); run(30); while (!G.DEPART.sc.faire) { el('btnGuide').click(); run(20); }
  el('miniMap').click(); run(5); if (!el('draftModal').classList.contains('show')) issues.push('la petite carte ne s\'ouvre pas dans une leçon'); if (!el('draftGoalClue').textContent.includes('symétrique')) issues.push('l\'énoncé n\'est pas sur le brouillon');
  const cv = el('draftCv'), r = cv.getBoundingClientRect(), box = document.querySelector('.draft-box').getBoundingClientRect(), at = (t, u, v) => cv.dispatchEvent(new PointerEvent(t, { pointerId: 7, clientX: r.left + r.width * u, clientY: r.top + r.height * v, bubbles: true })); cv.setPointerCapture = () => {};
  if (r.width < Math.min(innerWidth, innerHeight) * 0.7 || r.bottom > innerHeight + 1 || box.top < -1) issues.push(`le plan du brouillon fait ${Math.round(r.width)} px, en bas à ${Math.round(r.bottom)}`);
  at('pointerdown', 0.3, 0.3); for (let k = 1; k <= 8; k++) at('pointermove', 0.3 + k * 0.05, 0.3 + k * 0.04); at('pointerup', 0.7, 0.62); run(3); if (G.DRAFT.strokes.length !== 1) issues.push('on ne trace pas sur le brouillon');
  el('btnDraftClose').click(); run(3); if (el('draftModal').classList.contains('show')) issues.push('le brouillon ne se ferme pas'); const m = G.DEPART.sc; G.departTap(...G.toWorld(m.goal)); run(260); el('btnGuide').click(); run(10); if (G.DRAFT.strokes.length) issues.push('le brouillon devrait être vide à l\'essai suivant'); G.leaveDepart();
  out.push({ city: 'joué', issues, chercher, lire }); return out;
})()
