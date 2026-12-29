/* Exécuté DANS la page. Le golf (game/golf.js, ui/golf-panel.js) : chaque trou peut se jouer sous le par ; l'angle lu à l'écran est le bon ; la balle, le drapeau et le rapporteur tiennent dans la place que laisse la barre ;
   l'eau, le sable, les arbres et le bord du terrain font ce que la barre annonce ; une partie se joue du bouton de l'accueil au record. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), q = s => document.querySelector(s), out = [], run = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) { G.step(dt); if (i % 3 === 0) G.render(dt * 3); } };
  const cas = async (city, f) => { const issues = [], ok = (v, m) => { if (!v) issues.push(m); }; try { await f(ok); } catch (e) { issues.push(`${e.message} ${(e.stack || '').split('\n')[1] || ''}`); } out.push({ city, issues: issues.slice(0, 5) }); };
  const boite = e => e.getBoundingClientRect(), vise = () => { const c = G.coupParfait(); G.reglerAngle(c.angle); G.reglerDistance(c.dist); }, voler = () => { G.frapper(); for (let k = 0; k < 400 && G.GOLF.vol; k++) G.step(1 / 30); }, libre = () => { S.dlg = null; el('dlg').classList.remove('show'); };
  const lire = t => Number(t.replace('−', '-').replace('+', ''));
  localStorage.clear(); G.SAVE.lecons = Object.keys(G.LECONS);

  await cas('l\'accueil', ok => {
    G.openHome(); q('[data-mode=golf] button').click(); run(50); ok(W.id === 'golf' && G.GOLF.on && !el('golfBar').hidden && !el('homeModal').classList.contains('show'), 'la partie ne commence pas'); ok(!el('guide').classList.contains('show'), 'la bulle de l\'enquête reste affichée');
    for (const e of el('golfBar').querySelectorAll('button')) { const b = boite(e); ok(Math.min(b.width, b.height) >= 28, `bouton trop petit : ${e.textContent}`); }
  });
  await cas('les vues', ok => {
    W.C.golf.trous.forEach((t, i) => {
      G.commencerTrou(i); run(70); const cam = G.curCam(), px = p => { const w = G.toWorld(p); return cam.proj(w[0], w[1], 0); }, b = px(G.GOLF.b), f = px(t.a), a = (Math.atan2(b.y - f.y, f.x - b.x) * 180 / Math.PI + 360) % 360, vrai = G.coupParfait().angle, B = boite(el('golfBar')), R = Math.max(64, Math.min(118, Math.min(innerWidth, innerHeight) * 0.2));
      ok(Math.min(Math.abs(a - vrai), 360 - Math.abs(a - vrai)) < 1.2, `trou ${i + 1} : ${a.toFixed(1)}° à l'écran, ${vrai}° attendus`);
      ok(b.x - R > -2 && b.x + R < innerWidth + 2 && b.y - R > -2 && b.y + R < innerHeight + 2 && f.x > 8 && f.x < innerWidth - 8 && f.y > 40, `trou ${i + 1} : la balle ou le drapeau sort de l'écran`);
      for (const [n, p, r] of [['le rapporteur', b, R], ['le drapeau', f, 14]]) ok(p.x + r < B.left + 2 || p.x - r > B.right || p.y + r < B.top + 2, `trou ${i + 1} : ${n} passe sous la barre`);
      ok(B.left >= 0 && B.right <= innerWidth + 1 && B.bottom <= innerHeight + 1 && B.top >= 0, 'la barre sort de l\'écran'); ok(el('golfVent').textContent.replace(/\s/g, ' ') === (t.vent ? `Vent : ${G.enRelatif(t.vent)} m` : ''), 'le vent n\'est pas écrit');
    });
  });
  /* pour chaque trou : le meilleur premier coup, puis le meilleur deuxième… ; on y arrive toujours en un coup de moins que le par */
  await cas('sous le par', ok => {
    const coups = i => { const t = W.C.golf.trous[i]; let L = [t.de]; for (let n = 1; n < t.par; n++) { const N = []; for (const b of L) { const d = Math.hypot(t.a[0] - b[0], t.a[1] - b[1]) * 10 - t.vent; if (d <= 160) return n; for (let a = 0; a < 360; a += 5) for (const m of [100, 130, 160]) { const p = [b[0] + Math.cos(a * Math.PI / 180) * (m + t.vent) / 10, b[1] + Math.sin(a * Math.PI / 180) * (m + t.vent) / 10]; if (G.terrain(p, t) === 'herbe') N.push(p); } } L = N; } return 99; };
    W.C.golf.trous.forEach((t, i) => { ok(coups(i) < t.par, `trou ${i + 1} : injouable en ${t.par - 1} coups`); ok(G.terrain(t.de, t) === 'herbe', `trou ${i + 1} : on part de ${G.terrain(t.de, t)}`); });
  });
  await cas('les pièges', ok => {
    const tomber = (p, i = 0) => { G.commencerTrou(i); const t = G.trouDe(), b = G.GOLF.b, d = Math.hypot(p[0] - b[0], p[1] - b[1]) * 10; G.reglerAngle(Math.atan2(p[1] - b[1], p[0] - b[0]) * 180 / Math.PI); G.reglerDistance(d - t.vent); const dep = [...b]; voler(); return dep; }, C = W.C.golf;
    const pres = L => { let r = null; C.trous.forEach((t, i) => { for (const o of L) { const d = Math.hypot(o[0] - t.de[0], o[1] - t.de[1]) * 10 - t.vent; if (!r && d > 20 && d < 155) r = [[o[0], o[1]], i]; } }); return r; };
    { const dep = tomber(...pres(C.eau)); ok(G.GOLF.coups === 2 && G.GOLF.b[0] === dep[0] && /l'eau/.test(G.GOLF.mot) && /\+1/.test(G.GOLF.mot), `l'eau : ${G.GOLF.mot}`); }
    tomber(...pres(C.sable)); ok(G.GOLF.maxi === 60 && G.GOLF.dist <= 60 && /60 m/.test(G.GOLF.mot), `le sable : ${G.GOLF.mot}`); run(2); ok(+el('golfDist').max === 60 && +el('golfDist').value <= 60, 'la distance dépasse 60 m dans le sable');
    tomber(...pres(C.foret)); ok(G.GOLF.maxi === 80 && /80 m/.test(G.GOLF.mot), `les arbres : ${G.GOLF.mot}`);
    { G.commencerTrou(0); G.reglerAngle(180); G.reglerDistance(160); voler(); ok(G.GOLF.coups === 2 && /sortie/.test(G.GOLF.mot), `le bord : ${G.GOLF.mot}`); }
    { G.commencerGolf(); G.reglerAngle(180); G.reglerDistance(160); for (let k = 0; k < 6 && !S.dlg; k++) voler(); ok(S.dlg && G.GOLF.scores[0] === 4, `on reste coincé sur un trou (${G.GOLF.scores[0]})`); libre(); }
    ok([0, 3, -2].map(G.enRelatif).join() === '0,+3,−2', 'écriture des scores');
  });
  await cas('une partie', ok => {
    G.arreterGolf(); const cam0 = [S.follow, S.tZoom, S.tPitch]; G.openGolf(); run(5); const T = W.C.golf.trous;
    for (let i = 0; i < T.length; i++) {
      ok(G.GOLF.i === i, `trou ${i + 1} : on est au ${G.GOLF.i + 1}`); for (let k = 0; k < 9 && !S.dlg; k++) { vise(); if (i === 1 && !k) G.reglerDistance(60); if (i === 4 && !k) { G.reglerAngle(42); G.reglerDistance(150); } el('btnGolfFrapper').click(); ok(G.GOLF.vol, 'le bouton ne frappe pas'); for (let n = 0; n < 400 && G.GOLF.vol; n++) G.step(1 / 30); }
      const pg = S.dlg.pages[0], v = G.GOLF.scores[i], n = Number(pg.text.match(/^\d+/)[0]); ok(pg.quiz.opts.length === 3 && new Set(pg.quiz.opts).size === 3 && lire(pg.quiz.opts[pg.quiz.ok]) === v && n - T[i].par === v, `trou ${i + 1} : ${pg.text} ${pg.quiz.opts}`);
      ok(boite(el('golfBar')).height === 0, 'la barre reste sous la question'); [...document.querySelectorAll('.dlg-opt')][pg.quiz.ok].click(); q('#dlgFoot .green').click();
    }
    ok(S.dlg && S.dlg.pages[0].num, 'le total n\'est pas demandé'); const t = G.GOLF.scores.reduce((a, b) => a + b, 0), D = boite(el('dlg')); ok(D.left >= -1 && D.right <= innerWidth + 1 && D.top >= -1 && D.bottom <= innerHeight + 1, 'la carte de score sort de l\'écran'); ok(S.dlg.pages[0].num.answer === t && [...document.querySelectorAll('.carte-golf tr:last-child td')].reduce((a, e) => a + lire(e.textContent), 0) === t, 'la carte ne donne pas ce total');
    q('.num-in').value = String(t + 1); q('.num-ok').click(); ok(!S.dlg.solved, 'un mauvais total est accepté'); q('.num-in').value = String(t); q('.num-ok').click(); q('#dlgFoot .green').click();
    ok(G.golfSave().parties === 1 && G.golfSave().best === t && S.dlg.pages[0].text.includes(G.enRelatif(t)), `record : ${JSON.stringify(G.golfSave())}`); q('#dlgFoot .green').click(); run(60);
    ok(!G.GOLF.on && el('golfBar').hidden && !W.frozen && S.follow === cam0[0] && Math.abs(S.zoom - cam0[1]) < 0.05 && !document.body.classList.contains('au-golf'), 'on ne revient pas au jeu'); G.openHome(); ok(el('golfMeta').textContent.includes(G.enRelatif(t)), 'le record n\'est pas sur l\'accueil');
  });
  await cas('arrêter', ok => {
    q('[data-mode=golf] button').click(); run(10); el('btnGolfStop').click(); run(10); ok(!G.GOLF.on && !W.frozen && el('guide').classList.contains('show'), 'la croix n\'arrête pas');
    G.openGolf(); run(3); const T = W.C.golf.trous; for (let i = 0; i < T.length; i++) { for (let k = 0; k < 9 && !S.dlg; k++) { vise(); voler(); } libre(); if (i < T.length - 1) G.commencerTrou(i + 1); } run(3); ok(!G.GOLF.on, '« Plus tard » laisse la partie bloquée');
    G.openGolf(); run(3); G.loadCity('hameau', { quiet: true, snap: true }); run(3); ok(!G.GOLF.on && el('golfBar').hidden && !document.body.classList.contains('au-golf'), 'changer de monde n\'arrête pas la partie');
  });
  return out;
})()
