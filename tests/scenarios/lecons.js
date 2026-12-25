/* Exécuté DANS la page, avec l'interface simple. Chaque leçon de la Clairière : on se trompe d'abord, le jeu l'explique et propose son aide ; puis on va au bon point, et la leçon se finit.
   Les réponses des essais sont recalculées ici à partir de la phrase.
   Puis la proposition dans une enquête, et la liste de l'accueil. */
(async () => {
  const G = window.IsoMacro, D = G.DEPART, S = G.S, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [];
  document.head.insertAdjacentHTML('beforeend', '<style>*{animation:none!important;transition:none!important}</style>');
  G.setSimple(true); G.setMode('story'); G.prog('village').intro = true; G.loadCity('village', { quiet: true, snap: true }); run(5); G.SAVE.lecons = [];
  const js = t => t.replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/10⁻¹/g, '0.1'), val = t => Function(`return ${js(t)}`)();
  const PARTS = { 'la moitié de': 1 / 2, 'le quart de': 1 / 4, 'les deux tiers de': 2 / 3 };
  /* ce que vaut un essai qui donne un nombre à calculer, ou null */
  const answer = t => { let m;
    if ((m = t.match(/abscisse : (.+ de) (\d+)\.$/)) && PARTS[m[1]]) return PARTS[m[1]] * m[2]; if ((m = t.match(/(\d+) % de (\d+)/))) return m[1] * m[2] / 100;
    if ((m = t.match(/opposé de ([−\d]+)/))) return -val(m[1]); if ((m = t.match(/x = (\d+)\. Va à l'abscisse ([^.]+)\./))) return val(m[2].replace(/(\d)x/g, `$1*${m[1]}`));
    if ((m = t.match(/f\(x\) = (\d+)x ([+−]) (\d+)\. Va à l'abscisse f\((\d+)\)/))) return m[1] * m[4] + (m[2] === '+' ? 1 : -1) * m[3]; if ((m = t.match(/f\(x\) = (\d+)x \+ (\d+)\. Quel nombre donne (\d+)/))) return (m[3] - m[2]) / m[1];
    if ((m = t.match(/solution de (\d*)x(?: ([+−]) (\d+))? = (\d+)/))) return (m[4] - (m[2] === '+' ? 1 : -1) * (m[3] || 0)) / (m[1] || 1);
    if ((m = t.match(/moyenne de ([\d ;]+)\./))) { const n = m[1].split(';').map(Number); return n.reduce((a, b) => a + b) / n.length; } if ((m = t.match(/médiane de ([\d ;]+)\./))) return m[1].split(';').map(Number).sort((a, b) => a - b)[1]; if ((m = t.match(/étendue de ([\d ;]+)\./))) { const n = m[1].split(';').map(Number); return Math.max(...n) - Math.min(...n); }
    return (m = t.match(/abscisse ([−\d][^a-z.]*)[.!]?$/)) || (m = t.match(/abscisse (√\d+[^a-z.]*|10⁻¹ × \d+)\.$/)) ? val(m[1].replace(/ !$/, '')) : null; };
  for (const [id, L] of Object.entries(G.LECONS)) {
    const issues = [], w0 = G.toWorld([4, 4]); Object.assign(G.W.player, { x: w0[0], y: w0[1] }); let essais = 0, checked = 0; G.startLesson(id); run(5);
    for (let k = 0; k < 40 && D.on; k++) {
      const sc = D.list[D.i], txt = el('guideText').textContent; if (txt.length > 125) issues.push(`phrase trop longue (${txt.length}) : « ${txt} »`);
      run(45); const b = el('guide').getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight + 1 || b.height > innerHeight * 0.6) issues.push(`« ${txt.slice(0, 30)} » : la bulle prend trop de place`);
      if (!sc.try || D.won) { if (el('btnGuide').hidden) { issues.push(`scène ${D.i + 1} : pas de bouton`); break; } el('btnGuide').click(); run(5); continue; }
      const P = G.W.player, goal = G.toWorld(sc.goal); if (Math.hypot(P.x - goal[0], P.y - goal[1]) < 0.7) issues.push(`« ${sc.text.slice(0, 40)} » : on part déjà du bon point`);
      essais++; if (sc.only === 0) { const v = answer(sc.text.replace(/\u00a0/g, ' ')); if (v !== null) { checked++; if (Math.abs(v - sc.goal[0]) > 1e-9) issues.push(`« ${sc.text} » : la réponse est ${v}, pas ${sc.goal[0]}`); } else issues.push(`« ${sc.text} » : réponse non vérifiée`); }
      /* au mauvais endroit, puis l'aide, puis au bon */
      const land = G.W.C.land.map(v => v - G.W.C.math.ox), bad = [sc.goal[0] === land[1] ? sc.goal[0] - 1 : sc.goal[0] + 1, sc.goal[1] === land[1] ? sc.goal[1] - 1 : sc.goal[1] + 1]; G.departTap(...G.toWorld(bad)); for (let n = 0; n < 40 && !D.errs && !D.won; n++) run(6); run(2);
      if (D.won) issues.push(`« ${sc.text.slice(0, 40)} » : réussi au mauvais endroit`); else if (el('guideMiss').hidden) issues.push(`« ${sc.text.slice(0, 40)} » : l'erreur n'est pas expliquée`);
      run(200); el('btnGuideAlt').click(); run(5); if (el('guideMiss').textContent.length < 5) issues.push(`« ${sc.text.slice(0, 40)} » : pas d'indice`);
      G.departTap(...G.toWorld(sc.goal)); run(200); if (!D.won) { issues.push(`« ${sc.text.slice(0, 40)} » : le bon point n'est pas reconnu`); break; }
    }
    if (D.on) { issues.push('la leçon ne se finit pas'); G.leaveDepart(); G.setMode('story'); G.loadCity('village', { quiet: true, snap: true }); }
    if (essais < 2 || essais > 5) issues.push(`${essais} essais`); if (!G.SAVE.lecons.includes(id)) issues.push('la leçon n\'est pas notée comme vue');
    if (G.W.id !== 'village' || G.EXPRESS.mode !== 'story') issues.push(`au retour : ${G.W.id}, ${G.EXPRESS.mode}`); out.push({ city: id, issues, essais, checked });
  }
  /* la proposition : au bon moment, une seule fois ; « Je sais déjà » la passe */
  const issues = [], p = G.prog('chemins'); G.SAVE.lecons = []; Object.assign(p, { intro: true, step: 2 }); G.loadCity('chemins', { quiet: true, snap: true }); run(5);
  if (!/se déplacer/.test(el('guideText').textContent) || el('btnGuide').textContent !== 'D\'accord') issues.push(`la leçon devrait être proposée : « ${el('guideText').textContent} »`);
  el('btnGuideAlt').click(); run(5); if (!/Pars du croisement/.test(el('guideText').textContent)) issues.push('« Je sais déjà » devrait mener à l\'énoncé');
  /* choisie depuis l'accueil : on y revient, la liste ouverte, la leçon cochée */
  G.openHome(); el('leconRow').querySelector('[data-lecon="racine"]').click(); run(5);
  if (!D.on || el('homeModal').classList.contains('show')) issues.push('la leçon ne se lance pas depuis l\'accueil'); el('btnGuideSkip').click(); run(5);
  if (D.on || !el('homeModal').classList.contains('show') || !el('homeLecons').open || !el('leconRow').querySelector('[data-lecon="racine"]').classList.contains('done')) issues.push('après la leçon, on devrait retrouver l\'accueil');
  out.push({ city: 'proposer', issues }); return out;
})()
