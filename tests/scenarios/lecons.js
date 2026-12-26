/* Exécuté DANS la page. Les leçons de la Clairière (game/lecons.js, game/ile.js).
   1. Les tirages : chaque sorte d'essai, tirée beaucoup de fois. La réponse est recalculée ici à partir de la phrase ; ni l'indice ni les tracés de l'aide ne la donnent.
   2. L'élève qui sait : la leçon se finit, sans rien refaire.
   3. L'élève qui ne sait pas : l'indice, un exemple avec d'autres nombres, la réponse ; puis l'essai recommence avec d'autres nombres, et trouver au hasard ne suffit pas.
   4. La leçon ratée se propose de nouveau à l'étape suivante ; la proposition dans une enquête, et la liste de l'accueil. */
(async () => {
  const G = window.IsoMacro, D = G.DEPART, S = G.S, el = id => document.getElementById(id), run = n => { for (let i = 0; i < n; i++) G.step(1 / 30); }, out = [], txt = id => (el(id).hidden ? '' : el(id).textContent.replace(/[\u00a0\u202f]/g, ' '));   /* sans les espaces insécables */
  document.head.insertAdjacentHTML('beforeend', '<style>*{animation:none!important;transition:none!important}</style>');
  el('homeModal').classList.remove('show'); G.setMode('story'); G.prog('village').intro = true; G.loadCity('village', { quiet: true, snap: true }); run(5); G.SAVE.lecons = []; G.SAVE.revoir = {};

  /* ---------- la réponse, recalculée à partir de la phrase ---------- */
  const js = t => t.replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2').replace(/³/g, '**3').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/10⁻¹/g, '0.1'), val = t => Function(`return ${js(t)}`)(), num = t => Number(t.replace('−', '-'));
  const PARTS = { 'la moitié de': 1 / 2, 'le tiers de': 1 / 3, 'le quart de': 1 / 4, 'les deux tiers de': 2 / 3, 'les trois quarts de': 3 / 4 }, serie = t => t.split(';').map(num);
  const nombre = t => { let m;
    if ((m = t.match(/abscisse : (.+ de) (\d+)\.$/)) && PARTS[m[1]]) return PARTS[m[1]] * m[2]; if ((m = t.match(/(\d+) % de (\d+)/))) return m[1] * m[2] / 100;
    if ((m = t.match(/opposé de ([−\d]+)/))) return -num(m[1]); if ((m = t.match(/x = (\d+)\. Va à l'abscisse ([^.]+)\./))) return val(m[2].replace(/(\d)x/g, `$1*${m[1]}`));
    if ((m = t.match(/f\(x\) = (\d+)x(?: ([+−]) (\d+))?\. Va à l'abscisse f\((\d+)\)/))) return m[1] * m[4] + (m[2] === '+' ? 1 : -1) * (m[3] || 0); if ((m = t.match(/f\(x\) = (\d+)x ([+−]) (\d+)\. Quel nombre donne (\d+)/))) return (m[4] - (m[2] === '+' ? 1 : -1) * m[3]) / m[1];
    if ((m = t.match(/solution de (\d*)x(?: ([+−]) (\d+))? = (\d+)/))) return (m[4] - (m[2] === '+' ? 1 : -1) * (m[3] || 0)) / (m[1] || 1);
    if ((m = t.match(/moyenne de ([\d ;]+)\./))) { const n = serie(m[1]); return n.reduce((a, b) => a + b) / n.length; } if ((m = t.match(/à la médiane de ([\d ;]+)\./))) return serie(m[1]).sort((a, b) => a - b)[1]; if ((m = t.match(/l'étendue de ([\d ;]+)\./))) { const n = serie(m[1]); return Math.max(...n) - Math.min(...n); }
    if ((m = t.match(/carré d'un petit côté : (\d)\. Le carré de l'autre : (\d)/))) return Number(m[1]) + Number(m[2]); if ((m = t.match(/Grand côté : (\d+)\. Un petit côté : (\d+)/))) return Math.sqrt(m[1] ** 2 - m[2] ** 2);
    if ((m = t.match(/somme est (\d+), leur différence est (\d+)\. Va à l'abscisse : le plus (grand|petit)/))) return (Number(m[1]) + (m[3] === 'grand' ? 1 : -1) * m[2]) / 2;
    return (m = t.match(/(?:abscisse|ordonnée) ([−\d√][^a-z.]*?)[.!\s]*$/)) ? val(m[1]) : null; };
  const pts = t => [...t.matchAll(/\(([−\d]+) ; ([−\d]+)\)/g)].map(m => [num(m[1]), num(m[2])]), grille = (a, b) => { const l = []; for (let x = a; x <= b; x++) for (let y = a; y <= b; y++) l.push([x, y]); return l; };
  const point = t => { const p = pts(t), [A, B, E] = p; let m;
    if ((m = t.match(/symétrique .*droite d'(abscisse|ordonnée) (\d+)/))) return m[1] === 'abscisse' ? [2 * m[2] - A[0], A[1]] : [A[0], 2 * m[2] - A[1]]; if (/symétrique/.test(t)) return [2 * B[0] - A[0], 2 * B[1] - A[1]];
    if (/milieu/.test(t)) return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (/translation/.test(t)) return [E[0] + B[0] - A[0], E[1] + B[1] - A[1]]; if (/parallélogramme/.test(t)) return [A[0] + E[0] - B[0], A[1] + E[1] - B[1]];
    if (/demi-tour/.test(t)) return [2 * B[0] - A[0], 2 * B[1] - A[1]]; if (/quart de tour/.test(t)) { const k = /inverse/.test(t) ? 1 : -1, x = A[0] - B[0], y = A[1] - B[1]; return [B[0] - k * y, B[1] + k * x]; }
    if ((m = t.match(/tout (en haut|en bas|à droite|à gauche) du cercle/))) return { 'en haut': [A[0], A[1] + 2], 'en bas': [A[0], A[1] - 2], 'à droite': [A[0] + 2, A[1]], 'à gauche': [A[0] - 2, A[1]] }[m[1]];
    if (/ à (\d) carreaux de .* ET /.test(' ' + t.replace('À', 'à'))) { const r = Number(t.match(/À (\d)/)[1]); m = t.match(/Ordonnée : plus (grande|petite) que (\d+)/); const l = grille(0, 6).filter(q => p.every(c => Math.abs(Math.hypot(q[0] - c[0], q[1] - c[1]) - r) < 1e-9) && (m[1] === 'grande' ? q[1] > m[2] : q[1] < m[2])); return l.length === 1 ? l[0] : null; }
    if ((m = t.match(/Va à (\d) carreaux de .*(Abscisse|Ordonnée) : plus (grande|petite) que/))) { const k = m[2] === 'Abscisse' ? 0 : 1, q = [...A]; q[k] += (m[3] === 'grande' ? 1 : -1) * m[1]; return q; }
    if (/Pars du point/.test(t)) return ['Abscisse', 'Ordonnée'].map((w, k) => { const d = t.match(new RegExp(`${w} : (?:la même|(\\d) de (plus|moins))`)); return A[k] + (d[1] ? (d[2] === 'plus' ? 1 : -1) * d[1] : 0); });
    if ((m = t.match(/agrandit (\d) fois/))) return p[1].map(c => c * m[1]); if (/réduit de moitié/.test(t)) return p[1].map(c => c / 2); if ((m = t.match(/somme est (\d+), leur différence est (\d+)\. Abscisse/))) return [(+m[1] + +m[2]) / 2, (m[1] - m[2]) / 2];
    if ((m = t.match(/Abscisse : ([−\d]+)\. Ordonnée : ([−\d]+)/))) return [num(m[1]), num(m[2])]; return p.length === 1 ? A : null; };
  /* ce qui donnerait la réponse : un tracé qui s'arrête sur elle, ou son nombre dans l'indice (s'il n'est pas déjà dans l'énoncé) */
  const bouts = pr => (pr[0] === 'pt' ? [pr[1]] : pr[0] === 'seg' || pr[0] === 'vec' ? [pr[1], pr[2]] : pr[0] === 'poly' ? pr[1] : []);

  for (const [id, L] of Object.entries(G.LECONS)) {
    const issues = [], bad = m => { if (issues.length < 6) issues.push(m); }, max = L.place === 'clairiere0' ? 3 : 6, min = max - 6, seen = new Set();
    if (L.essais.length < 2 || L.essais.length > 4) bad(`${L.essais.length} essais`); if (!L.rappel || L.rappel.length > 95) bad('rappel absent ou trop long');
    L.essais.forEach((faire, k) => { for (let n = 0; n < 150; n++) {
      const e = faire(), un = e.v !== undefined, only = un ? 0 : e.only, goal = un ? [e.v, 0] : e.goal, at = `essai ${k + 1} « ${e.text} »`; seen.add(e.text);
      if (!goal.every(c => Number.isInteger(c) && c >= min && c <= max)) bad(`${at} : le point ${goal} n'est pas sur l'île`); if (e.text.length > 125 || e.hint.length > 125 || e.why.length > 100) bad(`${at} : trop long`);
      const r = only === undefined ? point(e.text) : nombre(e.text); if (r === null || (only === undefined ? r[0] !== goal[0] || r[1] !== goal[1] : Math.abs(r - goal[only]) > 1e-9)) bad(`${at} : la réponse est ${r}, pas ${only === undefined ? goal : goal[only]}`);
      for (const pr of [...(e.data || []), ...(e.aide || [])]) for (const b of bouts(pr)) if (only === undefined ? b[0] === goal[0] && b[1] === goal[1] : b[only] === goal[only] && b[only] !== 0) bad(`${at} : l'aide montre la réponse`);
      if (only !== undefined && new RegExp(`(?:=|est|donne|fait) ${String(goal[only]).replace('-', '−')}(?![\\d ]*[×+−÷\\d])`).test(e.hint) && !new RegExp(`(?:=|est|donne|fait) ${goal[only]} \\?`).test(e.hint)) bad(`${at} : l'indice dit « ${e.hint} »`); if (only === undefined && pts(e.hint).some(q => q[0] === goal[0] && q[1] === goal[1])) bad(`${at} : l'indice donne le point`);
    } });

    /* l'élève qui sait */
    /* « Pars du point… » : on y va d'abord, et le mouvement n'est donné qu'à l'arrivée (game/mouvement.js) */
    const partir = () => { const m = D.on && D.sc.faire && !D.won && !D.show && !D.parti && D.sc.text.match(/^Pars d[^(]*\(([−\d]+) ; ([−\d]+)\)\. (.*)/); if (!m) return; const suite = m[3].slice(0, 12); run(1); if (!D.parti) { if (!/^Va d'abord/.test(txt('guideText')) || txt('guideText').includes(suite)) bad(`au départ : « ${txt('guideText')} »`); vas([num(m[1]), num(m[2])]); for (let n = 0; n < 60 && D.move; n++) run(1); run(1); /* la caméra se place d'abord */ } if (!D.parti) bad(`« ${D.sc.text} » : le départ n'est pas reconnu`); else if (!txt('guideText').includes(suite)) bad(`arrivé au départ, le mouvement n'est pas donné : « ${txt('guideText')} »`); };
    const click = b => { el(b).click(); run(3); partir(); }, vas = p => { G.departTap(...G.toWorld(p)); for (let n = 0; n < 60; n++) { run(6); if (!G.W.player.path) break; } run(3); };   /* il marche jusqu'à ce point */
    const but = () => { const sc = D.sc; return sc.only === undefined ? sc.goal : sc.only === 0 ? [sc.goal[0], G.toMath(G.W.player.x, G.W.player.y)[1]] : [G.toMath(G.W.player.x, G.W.player.y)[0], sc.goal[1]]; };
    const place = () => {   /* debout, elle laisse un tiers de l'écran à l'île ; couché, elle est à côté : il suffit qu'on la lise sans la faire défiler */
      run(45); const b = el('guide').getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight + 1 || (innerHeight > innerWidth ? b.height > innerHeight * 0.64 : el('guide').scrollHeight > el('guide').clientHeight + 1)) bad(`« ${txt('guideText').slice(0, 30)} » : la bulle prend trop de place`); };
    const w0 = G.toWorld([4, 4]); Object.assign(G.W.player, { x: w0[0], y: w0[1] }); G.startLesson(id); run(5); partir(); let essais = 0;
    for (let k = 0; k < 40 && D.on; k++) {
      place(); if (!D.sc.faire || D.won) { if (el('btnGuide').hidden) { bad(`scène ${D.i + 1} : pas de bouton`); break; } click('btnGuide'); continue; }
      essais++; if (el('miniMap').hidden) bad('la petite carte n\'est pas là'); if (G.MARKS.ring) bad(`« ${D.sc.text} » : le point est montré`); vas(but()); if (!D.won) { bad(`« ${D.sc.text} » : le bon point n'est pas reconnu`); break; }
      if (!txt('guideText').includes(D.sc.why.slice(0, 12))) bad(`« ${D.sc.text} » : la réussite n'est pas expliquée`);
    }
    if (D.on) { bad('la leçon ne se finit pas'); G.leaveDepart(); G.setMode('story'); G.loadCity('village', { quiet: true, snap: true }); }
    if (essais !== L.essais.length) bad(`celui qui sait fait ${essais} essais au lieu de ${L.essais.length}`); if (!G.SAVE.lecons.includes(id)) bad('la leçon n\'est pas notée comme vue'); if (G.lessonToReview('ailleurs')) bad('réussie, elle ne devrait pas être à revoir');
    if (G.W.id !== 'village' || G.EXPRESS.mode !== 'story') bad(`au retour : ${G.W.id}, ${G.EXPRESS.mode}`);

    /* celui qui ne sait pas : il demande tout, puis se trompe, puis demande encore la réponse */
    const faux = () => { const g = D.sc.goal, m = G.toMath(G.W.player.x, G.W.player.y), l = grille(min, max).filter(q => q[0] !== g[0] && q[1] !== g[1] && Math.hypot(q[0] - m[0], q[1] - m[1]) > 1); return l[Math.floor(l.length / 2) - 1]; };
    G.startLesson(id, { key: 'village1' }); run(5); partir(); while (D.on && !D.sc.faire) click('btnGuide'); const t1 = D.sc.text;
    click('btnGuideAlt'); if (txt('guideMiss').length < 10 || G.MARKS.ring || D.sc.text !== t1) bad('« Aide-moi » : un indice, sans montrer le point'); place();
    click('btnGuideAlt'); if (D.show !== 'exemple' || txt('guideText').includes(t1.slice(0, 60)) || !G.MARKS.ring) bad('« Un exemple » : résolu, avec d\'autres nombres'); place(); vas(faux()); if (D.errs) bad('pendant l\'exemple, on ne joue pas');
    click('btnGuide'); if (D.show || D.sc.text !== t1 || G.MARKS.ring) bad('« À moi ! » : retour au même essai, sans le point');
    click('btnGuideAlt'); if (D.show !== 'solution' || !G.MARKS.ring) bad('« Voir la réponse »'); place(); click('btnGuide'); if (D.sc.text === t1 || D.i !== L.montre.length || !D.redo || !/Encore|au départ/.test(txt('guideTale'))) bad('après la réponse, l\'essai se refait avec d\'autres nombres');
    const t2 = D.sc.text; for (let k = 0; k < 3; k++) { if (D.show) break; vas(faux()); if (k === 0 && !txt('guideMiss')) bad('l\'erreur n\'est pas expliquée'); run(3); } if (D.errs && D.show !== 'exemple') bad(`trois erreurs : un exemple (${D.errs} erreurs, « ${D.show} »)`);
    if (D.show) click('btnGuide'); vas(but()); if (!D.won) bad('après l\'exemple, le bon point n\'est pas reconnu'); click('btnGuide'); if (D.sc.text === t2 || D.i !== L.montre.length) bad('trouvé en tâtonnant : l\'essai devrait se refaire');
    for (let k = 0; k < 3; k++) click('btnGuideAlt'); if (D.show === 'exemple') { click('btnGuide'); click('btnGuideAlt'); } click('btnGuide'); if (!D.missed || !/Pas encore|pas encore/.test(txt('guideText'))) bad(`trois fois sans y arriver : la leçon s'arrête (« ${txt('guideText')} »)`);
    click('btnGuide'); if (D.on) { bad('la leçon ratée ne se finit pas'); G.leaveDepart(); G.setMode('story'); G.loadCity('village', { quiet: true, snap: true }); } if (G.lessonToReview('village1') !== null || G.lessonToReview('village2') !== id) bad('la leçon ratée devrait être à revoir à l\'étape suivante'); G.SAVE.revoir = {};
    out.push({ city: id, issues, tirages: seen.size });
  }

  /* la proposition : au bon moment, une seule fois ; « Je sais déjà » la passe ; une leçon ratée revient */
  const issues = [], p = G.prog('chemins'); G.SAVE.lecons = []; Object.assign(p, { intro: true, step: 2 }); G.loadCity('chemins', { quiet: true, snap: true }); run(5);
  if (!/se déplacer/.test(el('guideText').textContent) || el('btnGuide').textContent !== 'D\'accord') issues.push(`la leçon devrait être proposée : « ${el('guideText').textContent} »`);
  el('btnGuideAlt').click(); run(5); if (/Nouvel outil/.test(el('guideText').textContent)) { el('btnGuide').click(); run(5); } if (!/^Va d'abord au croisement/.test(el('guideText').textContent)) issues.push(`« Je sais déjà » devrait mener à l'énoncé : « ${el('guideText').textContent} »`);
  G.SAVE.revoir = { milieu: 'village3' }; run(5); if (!/On revoit.*milieu/.test(el('guideText').textContent)) issues.push(`une leçon ratée devrait être proposée de nouveau : « ${el('guideText').textContent} »`); el('btnGuideAlt').click(); run(5); if (G.lessonToReview('x') || /On revoit/.test(el('guideText').textContent)) issues.push('« Non merci » devrait suffire');
  /* choisie depuis l'accueil : on y revient, la liste ouverte, la leçon cochée */
  G.openHome(); el('leconRow').querySelector('[data-lecon="racine"]').click(); run(5);
  if (!D.on || el('homeModal').classList.contains('show')) issues.push('la leçon ne se lance pas depuis l\'accueil'); el('btnGuideSkip').click(); run(5);
  if (D.on || !el('homeModal').classList.contains('show') || !el('homeLecons').open || !el('leconRow').querySelector('[data-lecon="racine"]').classList.contains('done')) issues.push('après la leçon, on devrait retrouver l\'accueil');
  out.push({ city: 'proposer', issues }); return out;
})()
