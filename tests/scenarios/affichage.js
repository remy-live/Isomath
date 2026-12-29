/* Exécuté DANS la page, à la taille d'écran courante. Tout ce qui doit se lire se lit-il ? On joue chaque enquête étape par étape, indice ouvert puis fermé,
   dialogues compris, et l'on ouvre les manipulations, les panneaux et les autres modes. À chaque écran, chaque ligne de texte et chaque bouton doivent être
   dans la fenêtre, ni coupés, ni recouverts. On vérifie aussi que l'énoncé et l'indice changent bien à chaque étape. */
(async () => {
  const G = window.IsoMacro, out = [], $ = id => document.getElementById(id), only = window.AFFICHAGE_VILLES || G.CITY_ORDER;
  let issues = []; const seen = new Set();
  const add = (where, what) => { const k = what.replace(/«.*?»/g, '') + where.replace(/\d+/g, ''); if (seen.has(k)) return; seen.add(k); issues.push(`${where} : ${what}`); };
  const short = s => `« ${s.trim().replace(/\s+/g, ' ').slice(0, 46)} »`;
  const nameOf = e => (e.id ? '#' + e.id : e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : e.tagName);
  /* les textes visibles sous `root`, ligne par ligne */
  function check(where, root) {
    const W = innerWidth, H = innerHeight, tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (!n.data.trim()) continue; const el = n.parentElement;
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || el.closest('#zone, .toast, .g-muet, script, style, .splash')) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const r of rg.getClientRects()) {
        if (r.width < 2 || r.height < 2) continue;
        let scroll = false, cut = null;
        for (let a = el; a && a !== document.body; a = a.parentElement) {
          const st = getComputedStyle(a); if (st.overflowX === 'visible' && st.overflowY === 'visible') continue;
          const b = a.getBoundingClientRect(), dx = Math.max(b.left - r.left, r.right - b.right), dy = Math.max(b.top - r.top, r.bottom - b.bottom);
          if (dy > 2 && /auto|scroll/.test(st.overflowY)) { scroll = true; if (a.closest('.dlg')) cut = `à faire défiler dans ${nameOf(a)}`; break; }
          if (dx > 2 || dy > 2) { cut = `coupé par ${nameOf(a)}`; break; }
        }
        if (cut) { add(where, `${short(n.data)} ${cut}`); break; }
        if (scroll) continue;
        if (r.left < -1 || r.top < -1 || r.right > W + 1 || r.bottom > H + 1) { add(where, `${short(n.data)} sort de l'écran`); break; }
        for (const fx of [0.05, 0.5, 0.95]) {
          const top = document.elementFromPoint(r.left + r.width * fx, r.top + r.height / 2);
          if (top && top.closest('.dlg-foot') && el.closest('.dlg-body')) continue;   /* le dialogue défile sous sa dernière ligne */
          if (top && top !== el && !el.contains(top) && !top.contains(el) && !(top.closest('button') && top.closest('button') === el.closest('button'))) { add(where, `${short(n.data)} caché par ${nameOf(top)}`); break; }
        }
      }
    }
  }
  const HUD = ['btnMenu', 'guide', 'miniMap', 'guideZoom', 'floorChip'].map($);
  const hud = where => { for (const e of HUD) check(where, e); };
  const enigme = () => $('livresModal').classList.contains('show');
  const frame = () => new Promise(r => requestAnimationFrame(() => r()));
  /* parcourt un dialogue page après page : chaque page est contrôlée avant et après la réponse */
  const dialogs = async where => {
    for (let k = 0; k < 16 && G.S.dlg; k++) {
      const d = G.S.dlg, pg = d.pages[d.i]; check(`${where}, dialogue`, $('dlg'));
      if (pg.num && !d.solved) { document.querySelector('.num-in').value = String(pg.num.answer + 1).replace('.', ','); document.querySelector('.num-ok').click(); document.querySelector('.num-ok').click(); check(`${where}, réponse fausse`, $('dlg'));
        document.querySelector('.num-in').value = String(pg.num.answer).replace('.', ','); document.querySelector('.num-ok').click(); check(`${where}, réponse juste`, $('dlg')); }
      else if (pg.quiz && !d.solved) { [...document.querySelectorAll('#dlgOpts .dlg-opt')][pg.quiz.ok].click(); check(`${where}, réponse juste`, $('dlg')); }
      else { const bs = [...document.querySelectorAll('#dlgFoot .pbtn')]; bs[bs.length - 1].click(); if (d === G.S.dlg && d.pages[d.i] === pg) break; }
      if (k % 4 === 3) await frame();
    }
    if (G.S.dlg) G.closeDlgForTest();
    if ($('livresModal').classList.contains('show')) { await frame(); check(`${where}, livre ouvert`, $('livresModal')); $('livresModal').classList.remove('show'); }   /* un objet qui ouvre un livre d'énigmes */
    if (G.KART.on) { G.sortirGrandPrix(); await dialogs(where); }   /* le voleur s'enfuit en kart : la poursuite et ses écrans sont dans kart.js */
    if (G.TABLE.g) { await frame(); check(`${where}, casse-tête sur la table`, $('tableBar')); G.solveTable(); check(`${where}, casse-tête résolu`, $('tableBar')); G.closeTable(); await dialogs(where); }   /* la barre du casse-tête, puis la suite */
  };
  for (const id of only) {
    issues = []; seen.clear(); localStorage.clear(); G.setMode('story'); G.loadCity(id, { quiet: true, snap: true });
    const W = G.W, C = W.C, q = G.QUESTS[id]; let P = W.player;
    for (const g of C.gates) if (g.etape === undefined) g.open = true; G.NAV.build(C); G.step(1 / 30);
    G.openDlg([{ who: '📁 ' + q.title, text: q.intro }]); await dialogs('introduction');
    let clue0 = '', hint0 = '';
    for (let i = 0; i < q.steps.length; i++) {
      const st = q.steps[i]; G.step(1 / 30); G.goFloor((st.deliver ? G.spotsAt(st) : st).floor ?? 0, false); P = W.player; for (let k = 0; k < 14; k++) G.step(1 / 30); await frame();   /* le temps que la bulle voie qu'on est déjà au départ (« Pars de… ») */
      const g = G.goal(), clue = g.text, hint = g.hint;
      if (clue === clue0) add(`étape ${i + 1}`, 'l\'énoncé n\'a pas changé'); if (hint && hint === hint0) add(`étape ${i + 1}`, 'l\'indice n\'a pas changé');
      if (!g.title.startsWith(`${i + 1}/${q.steps.length}`) || $('guideDots').querySelectorAll('.done').length !== i) add(`étape ${i + 1}`, 'la bulle n\'annonce pas la bonne étape');
      clue0 = clue; hint0 = hint;
      hud(`étape ${i + 1}, énoncé`); $('btnGuideAlt').click(); G.step(1 / 30); await frame();
      if (!G.BULLE.help) add(`étape ${i + 1}`, '« Aide-moi » ne montre rien'); hud(`étape ${i + 1}, indice`);
      if (st.deliver) { const a = G.toWorld(st.deliver.spots[0]); P.x = a[0]; P.y = a[1]; P.path = null; G.doAction(); if (G.goFloor(st.floor ?? 0, false)) { P = W.player; G.step(1 / 30); } const n = W.npcs.find(k => k.id === st.who.id); P.x = n.x + 0.3; P.y = n.y; G.doAction(); }
      else { const t = G.toWorld(st.at), p = G.NAV.path(P.x, P.y, t[0], t[1]), e = p ? p[p.length - 1] : t; P.x = e[0]; P.y = e[1]; P.path = null; G.doAction(); for (let k = 0; k < 240 && !G.S.dlg && !enigme() && G.prog(id).step === i; k++) G.step(1 / 30); }
      if (enigme()) { await frame(); check(`étape ${i + 1}, énigme`, $('livresModal')); document.querySelector('[data-act="hint"]').click(); await frame(); check(`étape ${i + 1}, énigme et indice`, $('livresModal')); G.resoudreEnigme(); }   /* une énigme à manipuler (enigme, game/investigation.js) */
      if (!G.S.dlg && G.prog(id).step === i) { add(`étape ${i + 1}`, 'rien ne se passe à la bonne place'); break; }
      await dialogs(`étape ${i + 1}`);
      if (G.prog(id).step !== i + 1) { add(`étape ${i + 1}`, `l'enquête n'avance pas (${G.prog(id).step})`); break; }
    }
    if ($('passeportModal').classList.contains('show')) { await frame(); check('passeport, nouveau tampon', $('passeportModal')); $('btnClosePasseport').click(); }   /* un monument : la fin de son enquête ouvre le passeport */
    G.step(1 / 30); hud('enquête finie');
    for (const f of G.floorsOf(G.CITY_DEFS[id])) { G.goFloor(f, false); P = W.player; for (const g of W.C.gadgets.filter(k => !k.plate && (!k.item || k.first))) { P.x = g.x; P.y = g.y; G.S.dlg && G.closeDlgForTest(); G.doGadget(g); await dialogs(`manipulation ${g.id}`); if (W.frozen) W.frozen = false; G.GAD.ride = null; } }
    out.push({ city: id, issues });
  }
  /* les panneaux et les autres modes, une fois */
  issues = []; seen.clear(); localStorage.clear(); G.setMode('story'); G.loadCity('grid', { quiet: true, snap: true }); if (G.S.dlg) G.closeDlgForTest(); await frame();
  for (const [btn, panel, close] of [['btnMenu', 'menuPanel', 'btnMenu'], ['btnBook', 'bookModal', 'btnCloseBook'], ['btnHelp', 'helpModal', 'btnCloseHelp'], ['btnDesign', 'designPanel', 'btnCloseDesign'], ['btnCalc', 'calcPanel', 'btnCalcClose'], ['btnCoords', 'coordsPanel', 'btnCloseCoords'], ['btnDraft', 'draftModal', 'btnDraftClose'], ['btnHome', 'homeModal', 'btnCloseHome']]) {
    $(btn).click(); await frame(); if (!$(panel).checkVisibility()) { add(panel, 'ne s\'ouvre pas'); continue; } check(panel, $(panel)); $(close).click(); await frame();
  }
  out.push({ city: 'panneaux', issues });
  /* la maison : sa fiche, ses trois onglets, la barre où l'on écrit des coordonnées, la bibliothèque et une énigme de chaque livre, avec son indice */
  issues = []; seen.clear(); G.S.debug = true; G.maisonSave().intro = true; G.enterMaison(); if (G.S.dlg) G.closeDlgForTest(); G.step(1 / 30); await frame(); hud('maison');
  for (const t of ['meubles', 'animaux', 'trophees']) { G.openMaison(t); await frame(); check(`maison, ${t}`, $('maisonModal')); $('btnCloseMaison').click(); }
  G.startPlacing('fauteuil'); for (const k of '4;8') G.placingKey({ key: k, preventDefault() {} }); await frame(); check('maison, pose d\'un meuble', $('placeBar')); $('btnPlaceView').click(); await frame(); check('maison, pose vue de dessus', $('placeBar')); $('btnPlaceNo').click();
  G.openPasseport(); await frame(); check('passeport', $('passeportModal')); $('btnClosePasseport').click();
  G.openLivres(); await frame(); check('bibliothèque', $('livresModal'));
  for (const b of G.BOOKS) { document.querySelector(`[data-book="${b.id}"]`).click(); document.querySelector('[data-act="hint"]').click(); await frame(); check(`livre ${b.id}`, $('livresModal')); document.querySelector(`[data-go="${b.puzzles.length - 1}"]`).click(); await frame(); check(`livre ${b.id}, dernière énigme`, $('livresModal')); $('btnLivresBack').click(); }
  $('btnCloseLivres').click(); G.S.debug = false; G.setMode('story'); G.loadCity('grid', { quiet: true, snap: true }); if (G.S.dlg) G.closeDlgForTest();
  out.push({ city: 'maison', issues });
  issues = []; seen.clear(); G.setMode('express'); G.step(1 / 30); await frame(); hud('affaire express');
  if (G.S.dlg) G.closeDlgForTest(); for (let k = 0; k < 12; k++) { G.setMode('express'); G.step(1 / 30); await frame(); hud(`express ${G.EXPRESS.cur.id}`); $('btnGuideAlt').click(); G.step(1 / 30); hud(`express ${G.EXPRESS.cur.id}, indice`); }
  G.setMode('story'); out.push({ city: 'express', issues });
  return out;
})()
