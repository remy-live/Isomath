/* Exécuté DANS la page, à la taille d'écran courante. La bulle doit toujours tenir dans l'écran et laisser voir la ville :
   on affiche chaque étape de chaque enquête (la phrase, l'indice, l'accompagnement), puis des affaires express et tous les chapitres de l'aventure. */
(async () => {
  const G = window.IsoMacro, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [];
  const W = innerWidth, H = innerHeight, side = H < 560 && W > H, MAX = side ? 0.96 : 0.56, AIDE = side ? 0.96 : 0.63;   /* couché, la bulle est sur le côté : elle peut prendre toute la hauteur ; avec l'indice, qu'on a demandé, elle montre deux textes : l'énoncé reste au-dessus */
  let issues = [], worst = 0;
  const look = where => {
    run(2); if (!el('guide').classList.contains('show')) { issues.push(`${where} : pas de bulle`); return; }
    const b = el('guide').getBoundingClientRect(), t = el('guideText'); worst = Math.max(worst, b.height / H);
    if (b.left < 0 || b.top < 0 || b.right > W + 1 || b.bottom > H + 1) issues.push(`${where} : la bulle sort de l'écran (${Math.round(b.height)} px)`);
    else if (b.height > (/indice/.test(where) ? AIDE : MAX) * H) issues.push(`${where} : la bulle prend ${Math.round(b.height / H * 100)} % de l'écran « ${t.textContent.slice(0, 40)} »`);
    if (side && b.width > W * 0.52) issues.push(`${where} : la bulle prend la moitié de la largeur`);
    for (const e of el('guide').querySelectorAll('button, #guideText, #guideSub')) if (!e.hidden && e.checkVisibility() && e.scrollWidth > e.clientWidth + 1) issues.push(`${where} : « ${e.textContent.slice(0, 40)} » est coupé`);
  };
  const help = where => { for (const w of ['indice', 'accompagnement']) if (!el('btnGuideAlt').hidden && /moi/.test(el('btnGuideAlt').textContent)) { el('btnGuideAlt').click(); look(`${where}, ${w}`); } };
  const close = () => { for (let k = 0; k < 6 && G.S.dlg; k++) G.closeDlgForTest(); };
  document.head.insertAdjacentHTML('beforeend', '<style>*{animation:none!important;transition:none!important}</style>');   /* on mesure la bulle posée, pas en train d'arriver */
  G.SAVE.seen = ['etage', 'regle', 'brouillon', 'calculatrice', 'pas', 'passants', 'services', 'chasse']; G.SAVE.lecons = Object.keys(G.LECONS); G.setMode('story');
  for (const id of G.CITY_ORDER) {
    issues = []; worst = 0; const p = G.prog(id); p.intro = true; G.loadCity(id, { quiet: true, snap: true }); close();
    for (let i = 0; i < G.QUESTS[id].steps.length; i++) { p.step = i; look(`étape ${i + 1}`); help(`étape ${i + 1}`); }
    out.push({ city: id, issues, worst });
  }
  for (const id of ['grid', 'pytha']) {
    issues = []; worst = 0; G.setMode('story'); G.loadCity(id, { quiet: true }); close(); G.setMode('express'); const X = G.caseContext(), seen = {};
    for (let n = 0; n < 240; n++) { const c = G.makeCase(X, 1 + n % 3); if ((seen[c.id] = (seen[c.id] || 0) + 1) > 4) continue; G.newCaseFrom(c); close(); look(`express ${c.id}`); help(`express ${c.id}`); }
    out.push({ city: 'express ' + id, issues, worst });
  }
  issues = []; worst = 0; G.setMode('story');
  for (let i = 1; i < G.CHAPTERS.length; i++) { G.setMode('aventure'); G.advGoto(i); run(3); if (G.PASS.cur) run(60); close(); look(`chapitre ${G.CHAPTERS[i].id}`); help(`chapitre ${G.CHAPTERS[i].id}`); }
  G.setMode('story'); close(); out.push({ city: 'aventure', issues, worst });
  return out;
})()
