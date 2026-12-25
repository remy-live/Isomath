/* Exécuté DANS la page, à la taille d'écran courante. Une seule interface, et rien ne manque : chaque outil, chaque vue, chaque réglage s'atteint au doigt et fait ce qu'il dit.
   1. le menu ; 2. la règle ; 3. « Dans ses pas » et le plan ; 4. la manette et le chrono, à la demande ; 5. le mode classe ; 6. l'enquête finie ; 7. le debug : tout est ouvert, et la vue de l'élève. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), run = async (n = 3) => { for (let i = 0; i < n; i++) G.step(1 / 30); await new Promise(r => requestAnimationFrame(() => r())); }, out = [];
  let issues = []; const ok = (c, m) => c || issues.push(m), end = city => { out.push({ city, issues }); issues = []; };
  const seen = e => !!e && e.checkVisibility({ visibilityProperty: true }), on = id => el(id).getAttribute('aria-checked') === 'true', bouton = t => [...el('guideActs').children].find(b => b.textContent === t);
  /* toucher : le bouton doit être à l'écran, sous le doigt */
  const touche = async (e, nom) => {
    if (!seen(e)) { ok(false, `${nom} ne se voit pas`); return; } e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!t || !(t === e || e.contains(t))) ok(false, `${nom} est caché par ${t ? t.id || t.className : 'le bord de l\'écran'}`); e.click(); await run();
  };
  /* une ligne du menu : on ouvre le menu, on déplie sa partie, on touche */
  const menu = async id => { if (!seen(el('menuPanel'))) await touche(el('btnMenu'), 'le bouton du menu'); const f = el(id).closest('details'); if (f && !f.open) { f.querySelector('summary').click(); } await touche(el(id), `menu, ${el(id).textContent.trim()}`); };
  const ferme = async () => { if (seen(el('menuPanel'))) el('btnMenu').click(); await run(); };
  const ville = async (id, step = 0) => { G.setMode('story'); Object.assign(G.prog(id), { intro: true, step, fails: 0 }); G.loadCity(id, { quiet: true, snap: true }); if (S.dlg) G.closeDlgForTest(); await run(5); };
  el('homeModal').classList.remove('show'); await ville('grid', 1);

  /* 1. le menu : chaque ligne ouvre son panneau, chaque réglage bascule et se remet */
  for (const [id, box, close] of [['btnBook', 'bookModal', 'btnCloseBook'], ['btnGrade', 'bookModal', 'btnCloseBook'], ['btnDesign', 'designPanel', 'btnCloseDesign'], ['btnHelp', 'helpModal', 'btnCloseHelp'], ['btnCalc', 'calcPanel', 'btnCalcClose'], ['btnDraft', 'draftModal', 'btnDraftClose'],
    ['btnCoords', 'coordsPanel', 'btnCloseCoords'], ['btnHome', 'homeModal', 'btnCloseHome'], ['btnSuivi', 'suiviModal', 'btnCloseSuivi'], ['btnNote', 'noteModal', 'btnCloseNote'], ['btnExport', 'bookModal', 'btnCloseBook']]) { await menu(id); ok(seen(el(box)), `${id} n'ouvre pas ${box}`); el(close).click(); await run(); }
  for (const id of ['btnAxes', 'btnGrid', 'btnLabels', 'btnGps', 'btnAudio']) { const was = on(id); await menu(id); ok(on(id) !== was, `${id} ne bascule pas`); await menu(id); ok(on(id) === was, `${id} ne revient pas`); }
  await ferme(); const yaw = S.tYaw; await menu('btnRotL'); await menu('btnRotL'); await menu('btnRotR'); ok(Math.abs(S.tYaw - yaw - Math.PI / 4) < 1e-6, 'la ville ne tourne pas de 45°'); await menu('btnRecenter'); ok(Math.abs(Math.sin(S.tYaw - yaw)) < 1e-6 && S.follow, 'Recentrer ne rend pas la vue de départ');
  ok(/étoile|★/.test(el('starCount').textContent) && /\d+ h/.test(el('hudClock').textContent), 'le menu ne montre ni les étoiles ni l\'heure'); await menu('btnRotR'); ok(/^2\/\d+ • .+ \(\de\)$/.test(el('iciObjectif').textContent.replace(/[\u00a0\u202f]/g, ' ')) && el('iciVille').textContent.includes('carreau'), `le menu ne dit pas où l'on en est : ${el('iciObjectif').textContent}`); await ferme(); ok(!seen(el('menuPanel')), 'le menu ne se ferme pas'); end('menu');

  /* la petite carte : on y voit tout de suite le détective, là où il est, et elle s'agrandit */
  { const mini = el('miniCv'), c = mini.getContext('2d'), k = mini.width / mini.clientWidth, jeton = () => { const [x0, y0, size] = W.C.view, x = (W.player.x - x0) / size * mini.width, y = (1 - (W.player.y - y0) / size) * mini.width, px = (dx, dy) => c.getImageData(Math.round(x + dx * k), Math.round(y + dy * k), 1, 1).data;
      let n = 0; for (let i = 0; i < 24; i++) { const d = px(9.5 * Math.cos(i * Math.PI / 12), 9.5 * Math.sin(i * Math.PI / 12)); if (d[0] < 70 && d[1] < 80 && d[2] < 90) n++; } return n; };
    ok(mini.clientWidth >= 120, `la petite carte est trop petite (${mini.clientWidth} px)`);
    for (const p of [[1, 1], [6, 5]]) { const [x, y] = G.toWorld(p); Object.assign(W.player, { x, y, path: null }); await run(12); await new Promise(r => setTimeout(r, 250)); G.render(1 / 60); ok(jeton() >= 20, `on ne voit pas le détective sur la petite carte, en (${p.join(' ; ')})`); }
    await touche(el('miniMap'), 'la petite carte'); ok(seen(el('draftModal')) && el('draftCv').clientWidth > 1.4 * mini.clientWidth, 'la petite carte ne s\'agrandit pas');
    /* la règle s'allonge et se raccourcit en tirant son bout : son zéro ne bouge pas ; et quand le bout sort du plan, on peut encore la saisir */
    const cv = el('draftCv'), r = cv.getBoundingClientRect(), V = W.C.view, px = r.width / V[2], ev = (type, x, y) => cv.dispatchEvent(new PointerEvent(type, { clientX: r.left + (x - V[0]) * px, clientY: r.bottom - (y - V[1]) * px, pointerId: 1, bubbles: true }));
    await touche(document.querySelector('[data-kit="ruler"]'), 'la règle du plan'); const T = G.TROUSSE.ruler, zero = [T.x, T.y], len = T.len, y = T.y - 29 / G.trousseK(V);
    const prise = () => { const xs = []; for (let x = V[0]; x <= V[0] + V[2]; x += 0.02) if (G.trousseHit('ruler', [x, y], V) === 'resize') xs.push(x); return xs; }, tire = d => { const xs = prise(), x = (xs[0] + xs[xs.length - 1]) / 2; ev('pointerdown', x, y); for (let i = 1; i <= 6; i++) ev('pointermove', x + d * i / 6, y); ev('pointerup', x + d, y); };
    const large = (prise().length * 0.02 * px); ok(large >= 32, `la prise de la règle est trop petite (${large.toFixed(0)} px)`);
    tire(2.9); ok(T.len === len + 3, `la règle ne s'allonge pas : ${len} puis ${T.len} carreaux`); tire(-2); ok(T.len === len + 1 && T.x === zero[0] && T.y === zero[1], 'la règle ne se raccourcit pas, ou son zéro bouge');
    tire(2 * V[2]); ok(T.len > V[2], 'la règle ne dépasse pas la largeur du plan'); ok(prise().length > 0, 'la règle sort du plan : on ne peut plus la saisir'); tire(-3); ok(T.len > 2 && Number.isInteger(T.len), 'la règle trop longue ne se raccourcit pas');
    document.querySelector('[data-kit="ruler"]').click();
    /* l'équerre s'agrandit en tirant le milieu de son grand côté : l'angle droit ne bouge pas, chaque côté suit le doigt */
    document.querySelector('[data-kit="square"]').click(); const Q = G.TROUSSE.square, coin = [Q.x, Q.y], a0 = Q.a1, b0 = Q.b1, prises = zone => { const l = []; for (let u = V[0]; u <= V[0] + V[2]; u += 0.1) for (let w = V[1]; w <= V[1] + V[2]; w += 0.1) if (G.trousseHit('square', [u, w], V) === zone) l.push([u, w]); return l; };
    const tireQ = (dx, dy) => { const l = prises('resize'), m = [0, 1].map(i => l.reduce((s, q) => s + q[i], 0) / l.length); ev('pointerdown', ...m); for (let i = 1; i <= 6; i++) ev('pointermove', m[0] + dx * i / 6, m[1] + dy * i / 6); ev('pointerup', m[0] + dx, m[1] + dy); };
    tireQ(1.05, 0.55); ok(Q.a1 === a0 + 2 && Q.b1 === b0 + 1 && Q.x === coin[0] && Q.y === coin[1], `l'équerre ne s'agrandit pas : ${a0} × ${b0} puis ${Q.a1} × ${Q.b1} carreaux`); tireQ(-V[2], -V[2]); ok(Q.a1 >= 2 && Q.a1 < a0 && Number.isInteger(Q.a1) && prises('flip').length > 0, 'l\'équerre ne se rétrécit pas, ou ses prises se cachent');
    tireQ(V[2], V[2]); ok(Q.a1 === V[2] && prises('rotate').length > 0, 'la grande équerre ne se tourne plus : ses prises sont hors du plan');
    document.querySelector('[data-kit="square"]').click(); el('btnDraftClose').click(); await run(); }

  /* 2. la règle */
  await menu('btnRuler'); ok(S.ruler && !seen(el('menuPanel')), 'la règle ne se prend pas'); const [a, b] = [[1, 1], [4, 5]].map(p => { const w = G.toWorld(p); return { x: w[0], y: w[1] }; }); S.rulerA = a; S.rulerB = b; await run();
  ok(/500 m, soit 5 carreaux/.test(el('guide').textContent.replace(/[\u00a0\u202f]/g, ' ')), `la mesure ne se lit pas : ${el('guide').textContent.slice(0, 120)}`); await touche(bouton('Effacer'), 'Effacer'); ok(!S.rulerA && S.ruler, 'Effacer ne vide pas la règle'); await touche(bouton('Ranger la règle'), 'Ranger la règle'); ok(!S.ruler, 'la règle ne se range pas'); end('règle');

  /* 3. « Dans ses pas » : l'œil n'existe qu'une fois gagné, une phrase l'annonce ; il se compte ; on retrouve ensuite sa vue. Avec le plan, l'un ferme l'autre */
  G.SAVE.seen = G.SAVE.seen.filter(k => k !== 'pas'); G.povReserve().sec = 0; await ville('zoo', 1); ok(!seen(el('btnPas')), 'l\'œil est là avant d\'être gagné'); G.earnPov(3); G.resetBulle(); await run(); ok(/Touche l'œil/.test(el('guideText').textContent), 'la nouvelle vue n\'est pas annoncée'); el('btnGuide').click(); await run();
  ok(seen(el('btnPas')) && el('pasTime').textContent === '2:00', `l'œil ne montre pas le temps gagné (${el('pasTime').textContent})`); S.tYaw += 0.5; const avant = [S.tYaw, S.tPitch]; S.touch = true;
  await touche(el('btnPas'), 'l\'œil'); ok(G.POV.on && seen(el('joy')), 'pas de manette dans « Dans ses pas »'); await run(60); ok(G.povReserve().sec < 119, 'la réserve ne se compte pas'); await touche(el('btnPlan'), 'Plan'); ok(G.PLAN.on && !G.POV.on, 'le plan ne remplace pas la vue de dos');
  await touche(el('btnPas'), 'l\'œil'); ok(G.POV.on && !G.PLAN.on, 'la vue de dos ne remplace pas le plan'); await touche(el('btnPas'), 'l\'œil'); ok(!G.POV.on && Math.abs(S.tYaw - avant[0]) < 1e-6 && Math.abs(S.tPitch - avant[1]) < 1e-6, 'on ne retrouve pas sa vue'); ok(!seen(el('joy')), 'la manette reste');
  G.setPov(true); G.povReserve().sec = 0.01; await run(4); ok(!G.POV.on, 'la vue ne s\'arrête pas quand la réserve est vide'); end('vues');

  /* l'arrivée dans un très grand monde : on le voit en entier derrière l'introduction, puis la vue descend jusqu'au détective (game/survol.js) */
  { G.setMode('story'); Object.assign(G.prog('neopolis'), { intro: false, step: 0 }); G.loadCity('neopolis'); await run(20); const cam = G.curCam(), bords = [0, 1, 2, 3].map(i => cam.proj(20 + 15 * Math.cos(i * Math.PI / 2), 20 + 15 * Math.sin(i * Math.PI / 2), 0));
    ok(!!S.dlg && bords.every(q => q.x > 0 && q.x < innerWidth && q.y > 0 && q.y < innerHeight), 'le grand monde ne se voit pas en entier à l\'arrivée'); G.closeDlgForTest(); await run(130);
    ok(!S.dlg && Math.abs(S.zoom - S.tZoom) < 0.02 && Math.hypot(S.cx - W.player.x, S.cy - W.player.y) < 0.2 && Math.abs(S.yaw - S.tYaw) < 0.02, 'la vue ne descend pas jusqu\'au détective'); end('arrivée'); }

  /* 4. la manette et le chrono */
  await menu('btnManette'); ok(on('btnManette') && seen(el('joy')) && G.SAVE.manette, 'la manette ne vient pas'); await ferme(); const j = el('joy').getBoundingClientRect(), g = el('guide').getBoundingClientRect(); ok(j.bottom <= g.top + 1 || j.right <= g.left + 1 || j.left >= g.right - 1, 'la manette est sur la bulle'); await menu('btnManette'); ok(!seen(el('joy')), 'la manette ne part pas');
  G.setMode('express'); await run(300); ok(!/⏱/.test(el('guide').textContent), 'le chrono est là sans être demandé'); await menu('btnChrono'); await ferme(); await run(); ok(/⏱ \d+:\d\d/.test(el('guide').textContent), 'le chrono ne s\'affiche pas'); await menu('btnChrono'); await ferme(); await run(); ok(!/⏱/.test(el('guide').textContent), 'le chrono ne s\'enlève pas'); end('manette et chrono');

  /* 5. le mode classe : la bulle grandit (sauf sur un téléphone couché, où elle cacherait la ville), et la solution se révèle */
  const police = () => parseFloat(getComputedStyle(el('guideText')).fontSize), petit = police(); await menu('btnClasse'); await ferme(); await run(); ok(innerHeight < 560 ? police() === petit : police() > petit, 'la bulle ne grandit pas'); await touche(bouton('Révéler'), 'Révéler'); ok(S.dlg || S.proof, 'Révéler ne montre rien'); for (let i = 0; i < 60 && !S.dlg; i++) await run(30); ok(S.dlg && !G.EXPRESS.running, 'après « Révéler », le détective ne va pas jusqu\'à la solution'); G.closeDlgForTest(); await menu('btnClasse'); await ferme(); end('classe');

  /* 6. l'enquête finie : la refaire, relire le bilan */
  await ville('hameau', G.QUESTS.hameau.steps.length); await touche(bouton('Le bilan'), 'Le bilan'); ok(seen(el('etapesModal')) && el('etapesList').querySelectorAll('.etape.done').length === G.QUESTS.hameau.steps.length, 'pas de bilan'); await touche(el('btnCloseEtapes'), 'fermer le bilan'); await run(); await touche(bouton('Refaire l\'enquête'), 'Refaire l\'enquête'); ok(!!S.dlg, 'Refaire l\'enquête ne demande rien'); G.closeDlgForTest(); end('enquête finie');

  /* 7. le debug : tout est ouvert, sans rien annoncer ; la vue de l'élève rend ce qu'il voit ; fermé, rien ne reste, et le détective n'a pas bougé */
  localStorage.clear(); G.setMode('story'); G.SAVE.lecons = []; G.SAVE.seen = []; await ville('village', 0); const libre = async () => { el('btnMenu').click(); el('btnHome').click(); const n = document.querySelectorAll('#cityRow .city-chip:not(:disabled)').length; el('btnCloseHome').click(); await run(); return n; };
  const pos = G.toWorld([2, 1]), P = () => W.player; Object.assign(P(), { x: pos[0], y: pos[1], path: null }); const la = () => Math.hypot(P().x - pos[0], P().y - pos[1]) < 1e-6, vie = W.C.life, fermees = await libre();
  G.toggleDebug(true); await run(); ok(la(), 'ouvrir le debug déplace le détective'); ok(W.C.life === 99 && W.walkers.some(w => w.quiz) && await libre() === G.CITY_ORDER.length, 'le debug n\'ouvre pas tout'); ok(seen(el('btnPas')) && el('pasTime').textContent === '', '« Dans ses pas » n\'est pas libre en debug');
  ok(W.npcs.every(n => G.knownNpc(n)), 'des noms manquent en debug'); ok(!/À savoir d'abord|Nouvel/.test(el('guideText').textContent), 'une annonce gêne le debug');
  const onglet = t => [...document.querySelectorAll('#debugBar .pbtn')].find(q => q.textContent.includes(t)); for (const t of ['Aller', 'Enquête', 'Aventure', 'Vue', 'Divers']) { ok(onglet(t), `onglet ${t} absent`); onglet(t).click(); await run(2); ok(document.querySelectorAll('#debugBar .dbg-row').length >= 2, `onglet ${t} vide`); }
  ok(/🎯 Étape 1/.test(el('dbgAnswer').textContent), 'la réponse ne s\'affiche pas'); ok(document.querySelectorAll('#debugBar .dbg-where option').length > G.CITY_ORDER.length + 5, 'la liste des lieux est vide');
  onglet('Enquête').click(); onglet('▶').click(); await run(); ok(G.prog('village').step === 1 && /🎯 Étape 2/.test(el('dbgAnswer').textContent), 'le saut d\'étape ne marche pas'); onglet('◀').click(); await run();
  onglet('Vue').click(); onglet('Plan').click(); await run(); ok(G.PLAN.on, 'la vue Plan du debug'); onglet('Iso').click(); await run(); ok(!G.PLAN.on && Math.abs(S.tYaw - 0.7) < 1e-6, 'la vue Iso du debug'); onglet('Derrière').click(); await run(); ok(G.POV.on, 'la vue Derrière du debug'); onglet('Iso').click(); await run();
  const eleve = [...document.querySelectorAll('#debugBar label')].find(l => /vue de l'élève/.test(l.textContent)).querySelector('input'); eleve.click(); G.resetBulle(); await run(); ok(W.C.life === vie && la(), 'la vue de l\'élève garde la vie du debug'); ok(!W.npcs.every(n => G.knownNpc(n)), 'la vue de l\'élève montre les noms'); eleve.click(); await run(); ok(W.C.life === 99, 'sans la vue de l\'élève, tout doit revenir');
  G.toggleDebug(false); await run(); ok(W.C.life === vie && la() && await libre() === fermees && !seen(el('debugBar')), 'le debug fermé laisse des traces'); end('debug');
  localStorage.clear(); return out;
})()
