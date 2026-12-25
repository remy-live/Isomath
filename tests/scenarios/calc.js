/* Exécuté DANS la page. Coordonnées à calculer (game/calc.js) :
   chaque sorte de calcul donne bien le nombre voulu, pour toutes les coordonnées qu'elle accepte, et sert pour assez de nombres ;
   réglage sur « dès que possible », chaque étape qui donne son point en clair le donne par le calcul, la fiche l'affiche avec le bouton Méthode,
   la fiche Méthode existe dans le Carnet, et la fausse piste explique l'erreur ; réglage sur « jamais », rien ne change. */
(async () => {
  const G = window.IsoMacro, out = [], $ = id => document.getElementById(id);
  { const issues = []; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, k = (a, b) => a + Math.floor(r() * (b - a + 1));
    for (const [id, K] of Object.entries(G.CALCS)) {
      let ok = 0;
      if (K.one) for (let n = -7; n <= 16; n++) for (let t = 0; t < 40; t++) { const c = K.one(n, k); if (!c) continue; if (c.v !== n) issues.push(`${id} : « ${c.t} » donne ${c.v} et non ${n}`); else ok++; if (c.w === n) issues.push(`${id} : la fausse piste de « ${c.t} » tombe sur la bonne réponse`); if (/undefined|NaN/.test(c.t + (c.why || ''))) issues.push(`${id} : texte abîmé « ${c.t} »`); }
      if (K.both) for (let x = 0; x <= 16; x++) for (let y = 0; y <= 14; y++) for (let t = 0; t < 6; t++) { const c = K.both(x, y, k); if (!c) continue; if (c.v[0] !== x || c.v[1] !== y) issues.push(`${id} : « ${c.t} » donne (${c.v}) et non (${x} ; ${y})`); else ok++; }
      if (ok < 20) issues.push(`${id} : ne sert presque jamais (${ok})`);
      if (!K.method || K.method.length !== 3 || !K.label) issues.push(`${id} : fiche Méthode incomplète`);
    }
    out.push({ city: 'sortes', issues: [...new Set(issues)].slice(0, 12) }); }
  G.closeDlgForTest(); G.setMode('story');
  const classe = G.S.classe; G.S.classe = true;   /* le tirage de la classe : le même à chaque passage du test */
  const all = Object.keys(G.CALCS); let total = 0, made = 0, traps = 0; const used = new Set();
  for (const id of G.CITY_ORDER) {
    const issues = [], q = G.QUESTS[id];
    G.setCalc('jamais', all);
    q.steps.forEach((st, i) => { if (G.stepCalc(id, i) || G.stepClue(id, i) !== st.clue) issues.push(`étape ${i + 1} : calcul alors que le réglage est sur jamais`); });
    G.setCalc('toujours', all);
    q.steps.forEach((st, i) => {
      const c = G.stepCalc(id, i); if (!G.calcable(id, st)) { if (c) issues.push(`étape ${i + 1} : calcul sur une étape qui ne s'y prête pas`); return; }
      total++; if (!c) return; made++; c.kinds.forEach(t => used.add(t));
      if (c.clue.includes(`(${String(st.at[0]).replace('-', '−')} ; ${String(st.at[1]).replace('-', '−')})`)) issues.push(`étape ${i + 1} : le point reste écrit en clair`);
      if (!c.clue.includes('(? ; ?)') || /undefined|NaN/.test(c.clue)) issues.push(`étape ${i + 1} : énoncé abîmé`);
      if (c.kinds.some(t => ({ '6e': 0, '5e': 1, '4e': 2, '3e': 3 })[G.CALCS[t].lv] > ({ '6e': 0, '5e': 1, '4e': 2, '3e': 3 })[st.lvl])) issues.push(`étape ${i + 1} (${st.lvl}) : calcul d'un niveau au-dessus`);
      if (c !== G.stepCalc(id, i)) issues.push(`étape ${i + 1} : le calcul change d'une lecture à l'autre`);
      if (c.wrong) { traps++; if (!c.why) issues.push(`étape ${i + 1} : fausse piste sans explication`); }
    });
    /* à l'écran : la première étape à calculer de la ville */
    const i0 = q.steps.findIndex((st, i) => G.stepCalc(id, i));
    if (i0 >= 0 && made % 5 === 1) {
      G.loadCity(id, { quiet: true, snap: true }); G.prog(id).step = i0; G.prog(id).done = false; G.step(1 / 30);
      const c = G.stepCalc(id, i0);
      if (!G.goal().text.includes('(?') || !$('guideText').textContent.includes('(?')) issues.push(`étape ${i0 + 1} : la bulle n'affiche pas le calcul`);
      const met = [...$('guideActs').children].find(b => b.textContent === 'La méthode'); if (!met) issues.push(`étape ${i0 + 1} : pas de bouton Méthode`);
      else { met.click(); const d = $('met-calc-' + c.kinds[0]); if (!d || !d.open) issues.push(`étape ${i0 + 1} : la fiche Méthode ${c.kinds[0]} ne s'ouvre pas`); $('bookModal').classList.remove('show'); }
      G.prog(id).step = 0;
    }
    out.push({ city: id, issues });
  }
  const issues = [];
  if (total < 60) issues.push(`seulement ${total} étapes qui se prêtent au calcul`);
  if (made < total * 0.9) issues.push(`seulement ${made} étapes calculées sur ${total}`);
  if (traps < 5) issues.push(`seulement ${traps} fausses pistes`);
  /* chaque sorte, choisie seule, trouve des étapes où servir */
  for (const t of all) { G.setCalc('toujours', [t]); let n = 0; for (const id of G.CITY_ORDER) G.QUESTS[id].steps.forEach((st, i) => { const c = G.stepCalc(id, i); if (c && c.kinds.includes(t)) n++; }); if (n < 3) issues.push(`la sorte ${t}, choisie seule, ne sert que dans ${n} étape(s)`); }
  G.setCalc('jamais', all); G.S.classe = classe;
  out.push({ city: 'toutes', issues: [...issues, ...(traps < 5 ? [`(${traps} fausses pistes, ${made} étapes calculées sur ${total})`] : [])] });
  return out;
})()
