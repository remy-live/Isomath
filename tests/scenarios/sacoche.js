/* Exécuté DANS la page. Messages codés et sacoche (game/sacoche.js), dans chaque enquête qui en a :
   le papier et le support sont accessibles dès l'arrivée, loin des autres points de l'enquête ; on ramasse, on relève, la sacoche se remplit ;
   le message décodé donne bien le point de l'étape ; la méthode s'ouvre ; rejouer l'enquête vide la sacoche. */
(async () => {
  const G = window.IsoMacro, out = [], $ = id => document.getElementById(id);
  /* la valeur d'une ligne décodée (« Abscisse : 27 ÷ 3 ») ; les jeux de lettres donnent leur réponse dans « answer » ci-dessous */
  const val = t => { const e = t.replace(/^[^:]*:\s*/, '').replace(/\s/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); try { return Function(`return ${e}`)(); } catch (x) { return NaN; } };
  const WORDS = { 'Abscisse : N + 🥚': 9, "Ordonnée : une demi-douzaine d'œufs": 6, 'Abscisse : ZONE': 11, 'Ordonnée : STEP': 7 };
  const bouton = t => [...$('guideActs').children].find(b => b.textContent === t);   /* un petit bouton de la bulle */
  localStorage.clear(); G.setMode('story'); let places = 0;
  for (const id of G.CITY_ORDER) {
    if (!G.usesBag(id)) { G.loadCity(id, { quiet: true, snap: true }); G.step(1 / 30); if (bouton('La sacoche')) out.push({ city: id, issues: ['bouton Sacoche visible sans raison'] }); continue; }
    places++; G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, C = W.C, P = W.player, q = G.QUESTS[id], issues = [], go = (x, y) => { P.x = x; P.y = y; P.path = null; G.step(1 / 30); };
    const busy = [...q.steps.flatMap(st => [st.at, ...(st.deliver ? st.deliver.spots : [])]).map(G.toWorld), ...C.gadgets.map(g => [g.x, g.y])];
    q.steps.forEach((st, i) => {
      const c = st.code; if (!c) return;
      const sign = G.SAC.finds.find(f => f.sign && f.step === i), paper = G.SAC.finds.find(f => f.paper && f.step === i), what = `étape ${i + 1}`;
      for (const f of [sign, paper].filter(Boolean)) {
        const way = G.NAV.path(C.spawn.x, C.spawn.y, f.sx, f.sy);
        if (!way) issues.push(`${what} : ${f.name} inaccessible`);
        if (Math.hypot(f.sx - f.x, f.sy - f.y) > 0.6) issues.push(`${what} : on ne peut pas se tenir près de ${f.name}`);
        if (busy.some(b => Math.hypot(b[0] - f.x, b[1] - f.y) < 0.9)) issues.push(`${what} : ${f.name} est collé à un autre point de l'enquête`);
      }
      if (!!c.paper !== !!paper) issues.push(`${what} : papier mal déclaré`);
      /* le message décodé donne le point */
      const lines = G.codeClear(c.msg).split(' / '), got = lines.map(l => l in WORDS ? WORDS[l] : val(l));
      if (got.length !== 2 || got[0] !== st.at[0] || got[1] !== st.at[1]) issues.push(`${what} : le message donne (${got.join(' ; ')}) et non (${st.at.join(' ; ')})`);
      /* sans la lampe, la feuille reste blanche */
      if (G.CODES[c.kind].blank) { go(sign.sx, sign.sy); G.doAction(); if (!G.S.dlg || $('dlgFig').textContent.trim()) issues.push(`${what} : la feuille se lit sans la lampe`); G.closeDlgForTest(); if (G.bagItems().length) issues.push(`${what} : message relevé sans la lampe`); }
      if (paper) {
        go(paper.x, paper.y); const a = G.findInteract(); if (a.kind !== 'code' || a.o !== paper) issues.push(`${what} : le papier ne se ramasse pas (${a.kind})`); else G.doAction();
        if (!G.hasItem(paper.key)) issues.push(`${what} : papier absent de la sacoche`);
        if (G.codeFinds().includes(paper)) issues.push(`${what} : le papier ramassé est encore par terre`);
      }
      go(sign.sx, sign.sy); const a = G.findInteract();
      if (a.kind !== 'code' || a.o !== sign) issues.push(`${what} : le message ne se lit pas (${a.kind})`);
      else { G.doAction(); if (!G.S.dlg || !$('dlgFig').querySelector('.code-msg')) issues.push(`${what} : le message ne s'affiche pas`); G.closeDlgForTest(); }
      if (G.bagItems().length !== (paper ? 2 : 1)) issues.push(`${what} : ${G.bagItems().length} objet(s) dans la sacoche`);
      /* l'étape en cours propose sa méthode */
      G.prog(id).step = i; G.step(1 / 30);
      if (!bouton('La méthode')) issues.push(`${what} : pas de bouton Méthode`);
      else { bouton('La méthode').click(); const d = $('met-' + c.kind); if (!d || !d.open || !$('bookModal').classList.contains('show')) issues.push(`${what} : la méthode ne s'ouvre pas`); $('bookModal').classList.remove('show'); }
      if (!bouton('La sacoche')) issues.push(`${what} : pas de bouton Sacoche`); else bouton('La sacoche').click(); if (!$('bagPanel').classList.contains('show') || $('bagBody').querySelectorAll('.bag-item').length !== (paper ? 2 : 1)) issues.push(`${what} : le panneau de la sacoche est incomplet`); $('btnCloseBag').click();
    });
    /* rejouer l'enquête : la sacoche se vide, le papier revient dans le lieu */
    G.prog(id).step = q.steps.length; G.step(1 / 30); bouton('Refaire l\'enquête').click(); [...document.querySelectorAll('#dlgFoot .pbtn')].find(b => /C'est parti/.test(b.textContent)).click(); G.closeDlgForTest();
    if (G.bagItems().length) issues.push('rejouer ne vide pas la sacoche');
    if (G.SAC.finds.some(f => f.paper) && !G.codeFinds().some(f => f.paper)) issues.push('rejouer ne remet pas le papier dans le lieu');
    G.prog(id).step = 0;
    out.push({ city: id, issues });
  }
  if (places < 9) out.push({ city: 'toutes', issues: [`seulement ${places} enquêtes à code`] });
  return out;
})()
