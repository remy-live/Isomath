/* Exécuté DANS la page, à la taille d'écran courante. Les étapes d'une enquête (ui/etapes-panel.js, game/etapes.js) :
   les pastilles de la bulle cochent celles qui sont validées ; on les touche, la liste s'ouvre ; on relit une étape, on la refait, et l'enquête reprend où elle en était, sans rien perdre. */
(async () => {
  const G = window.IsoMacro, W = G.W, S = G.S, el = id => document.getElementById(id), out = [], run = async (n = 3) => { for (let i = 0; i < n; i++) G.step(1 / 30); await new Promise(r => requestAnimationFrame(() => r())); };
  let issues = []; const ok = (c, m) => c || issues.push(m), vu = e => !!e && e.checkVisibility(), fin = city => { out.push({ city, issues }); issues = []; };
  const touche = async (e, nom) => { if (!vu(e)) { ok(false, `${nom} ne se voit pas`); return; } e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); ok(t && (t === e || e.contains(t)), `${nom} est caché`); e.click(); await run(); };
  const etat = () => [...el('guideDots').children].map(i => (i.className === 'done' ? '✓' : i.className === 'cur' ? '•' : '-')).join(''), acte = t => [...el('guideActs').children].find(b => t.test(b.textContent)), lignes = q => [...el('etapesList').querySelectorAll(q)];
  /* résoudre l'étape en cours, comme un joueur qui a trouvé */
  const resoudre = async () => { const st = G.goal().st, t = G.toWorld(st.at); Object.assign(W.player, { x: t[0], y: t[1], path: null }); await run(); G.doAction(); for (let k = 0; k < 60 && S.dlg; k++) { const b = document.querySelector('#dlgFoot .pbtn') || [...document.querySelectorAll('#dlgOpts .dlg-opt:not(:disabled)')][0]; if (b) b.click(); await run(1); } await run(5); };
  const ouvre = async (id, step, stars) => { G.setMode('story'); G.SAVE.cities[id] = { step, fails: 0, stars, spots: [], intro: true, bag: [] }; G.loadCity(id, { quiet: true, snap: true }); await run(5); return G.prog(id); };
  el('homeModal').classList.remove('show');

  /* 1. en cours d'enquête : trois étapes validées sur six */
  let p = await ouvre('butte', 3, [3, 1, 3]); const total = G.QUESTS.butte.steps.length;
  ok(etat() === '✓✓✓•' + '-'.repeat(total - 4), `les pastilles : ${etat()}`); ok(el('guideDots').getBoundingClientRect().height >= 26, 'la ligne des étapes est trop fine pour le doigt');
  await touche(el('guideDots'), 'la ligne des étapes'); ok(vu(el('etapesModal')), 'la liste ne s\'ouvre pas'); const box = el('etapesModal').querySelector('.modal-box').getBoundingClientRect(); ok(box.top >= 0 && box.bottom <= innerHeight + 1 && box.right <= innerWidth + 1, 'la liste sort de l\'écran');
  ok(lignes('.etape').length === total && lignes('.etape.done').length === 3 && lignes('.etape.now').length === 1, 'la liste ne montre pas les bonnes étapes'); ok(/3 étapes validées sur 6/.test(el('etapesSum').textContent), `résumé : ${el('etapesSum').textContent}`);
  ok(!lignes('.etape.next').some(e => G.QUESTS.butte.steps.some(st => e.textContent.includes(st.title))), 'le titre d\'une étape à venir est dévoilé');
  const deux = lignes('.etape.done')[1]; await touche(deux.querySelector('summary'), 'l\'étape 2'); ok(deux.open && /symétrique/.test(deux.textContent), 'l\'étape 2 ne se relit pas');
  /* 2. on la refait : l'enquête attend, le reste demeure validé */
  await touche(deux.querySelector('button'), 'Refaire cette étape'); await run(5); ok(!vu(el('etapesModal')) && p.step === 1 && p.back === 3 && /^2\//.test(G.goal().title), 'l\'étape 2 ne se rejoue pas'); ok(etat() === '✓•✓' + '-'.repeat(total - 3), `les pastilles, pendant qu'on la refait : ${etat()}`);
  ok(!G.isDone('butte') && W.npcs.filter(n => n.step === 0 || n.step === 2).every(n => G.knownNpc(n)), 'on oublie des témoins déjà rencontrés');
  await touche(acte(/Revenir à l'étape 4/), 'Revenir à l\'étape 4'); ok(p.step === 3 && p.back === undefined && p.stars.join() === '3,1,3', 'on ne retrouve pas son étape'); fin('butte, relire et revenir');

  await touche(el('btnMenu'), 'le menu'); await touche(el('btnEtapes'), 'l\'étape en cours, dans le menu'); ok(vu(el('etapesModal')) && !vu(el('menuPanel')), 'le menu n\'ouvre pas la liste'); lignes('.etape.done')[1].open = true; await touche(lignes('.etape.done')[1].querySelector('button'), 'Refaire cette étape'); await run(5);
  await resoudre(); ok(p.step === 3 && p.back === undefined, `l'étape refaite ne ramène pas à l'enquête (étape ${p.step + 1})`); ok(p.stars[1] >= 1 && p.stars[0] === 3 && p.stars[2] === 3, `étoiles : ${p.stars}`); ok(etat().startsWith('✓✓✓•'), `les pastilles, ensuite : ${etat()}`);
  /* les étoiles ne baissent pas : on se trompe à la question d'une étape à trois étoiles */
  p = await ouvre('butte', 3, [3, 3, 3]); G.revisit(0); await run(5); G.BULLE.help = 2; await run(); await resoudre(); ok(p.stars[0] === 3 && p.step === 3, `une étape refaite fait perdre des étoiles (${p.stars})`); fin('butte, refaire');

  /* 3. l'enquête finie : elle le reste ; le voleur retourne se cacher, et l'on revient à la fin */
  const id = 'village', n = G.QUESTS[id].steps.length; p = await ouvre(id, n, Array(n).fill(2)); p.done = true; ok(etat() === '✓'.repeat(n), `enquête finie : ${etat()}`); const chat = W.npcs.find(q => q.step === n - 1);
  ok(chat && !chat.hidden, 'le voleur attrapé devrait se voir'); G.revisit(n - 1); await run(5); ok(G.isDone(id) && !G.replaying(id) && p.t === undefined, 'refaire une étape remet l\'enquête en cause'); ok(!chat.cat || W.npcs.find(q => q.step === n - 1).hidden, 'le voleur ne se recache pas'); ok(!!acte(/Arrêter/), 'pas de bouton pour arrêter');
  await resoudre(); ok(p.step === n && p.back === undefined && !S.dlg && /Affaire résolue|toutes les enquêtes/.test(el('guideText').textContent), `on ne revient pas à la fin (« ${el('guideText').textContent.slice(0, 60)} »)`); fin('village, enquête finie');

  /* 4. ailleurs, la ligne ne se touche pas : une leçon, une affaire express */
  G.setMode('express'); await run(60); ok(el('btnEtapes').disabled || !G.goal().dots, 'une affaire express n\'a pas d\'étapes à revoir'); G.setMode('story'); fin('ailleurs'); localStorage.clear(); return out;
})()
