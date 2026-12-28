/* Exécuté DANS la page. Le passeport (game/passeport.js, ui/passeport-panel.js) : on l'ouvre de l'accueil et du menu, on choisit une ville sur la carte ou sur sa page, l'avion y mène ;
   finir l'enquête d'un monument donne son tampon, une seule fois ; les coordonnées sont celles du globe ; un monument s'ouvre dès qu'on a commencé à jouer. */
(async () => {
  const G = window.IsoMacro, $ = id => document.getElementById(id), out = [], open = () => $('passeportModal').classList.contains('show'), M = G.MONUMENTS, prets = M.filter(p => p.pret);
  const cas = (city, f) => { const issues = [], ok = (v, m) => { if (!v) issues.push(m); }; return Promise.resolve(f(ok)).then(() => out.push({ city, issues })); };
  const clore = () => { for (let k = 0; k < 6 && G.S.dlg; k++) G.closeDlgForTest(); };
  localStorage.clear(); G.setMode('story'); G.PASS.instant = true; G.prog('hameau').intro = true;
  await cas('la carte', ok => {
    ok(M.length === 8 && new Set(M.map(p => p.id)).size === 8, 'il faut huit lieux différents');
    for (const p of M) ok(Math.abs(p.at[0]) <= 180 && p.at[1] > -57 && p.at[1] < 80 && p.at.every(Number.isInteger), `${p.ville} : coordonnées hors de la carte`);
    const km = (a, b) => G.distanceKm(M.find(p => p.id === a).at, M.find(p => p.id === b).at);
    ok(Math.abs(km('eiffel', 'newyork') - 5800) <= 150, `Paris – New York : ${km('eiffel', 'newyork')} km`); ok(Math.abs(km('eiffel', 'kheops') - 3200) <= 150, `Paris – Le Caire : ${km('eiffel', 'kheops')} km`); ok(km('eiffel', 'eiffel') === 0, 'une ville est à 0 km d\'elle-même');
    G.openPasseport(); ok(open(), 'il ne s\'ouvre pas'); ok(document.querySelectorAll('.carte .pin').length === prets.length, 'il manque des villes sur la carte'); ok(document.querySelectorAll('.pages .page').length === 8, 'il manque des pages');
    for (const p of prets) { document.querySelector(`.pages [data-ville="${p.id}"]`).click(); const c = document.querySelector('.carte .choisi .point'); ok(c && +c.getAttribute('cx') === p.at[0] + 180 && +c.getAttribute('cy') === 80 - p.at[1], `${p.ville} : mal placée`); ok($('passeportBody').textContent.includes(p.pays), `${p.ville} : pas de pays`); }
    $('btnClosePasseport').click(); ok(!open(), 'il ne se ferme pas');
  });
  await cas('ses portes', ok => { $('btnPasseport').click(); ok(open(), 'le menu ne l\'ouvre pas'); $('btnClosePasseport').click(); $('btnHome').click(); $('btnMonde').click(); ok(open() && !$('homeModal').classList.contains('show'), 'l\'accueil ne l\'ouvre pas'); $('btnClosePasseport').click(); });
  for (const p of prets) await cas(p.ville, ok => {
    G.openPasseport(); document.querySelector(`.pages [data-ville="${p.id}"]`).click(); $('btnPartir').click(); clore(); ok(G.W.id === p.id, `l'avion mène à ${G.W.id}`); ok(!open(), 'le passeport reste ouvert');
    const n = G.tampons().length, q = G.prog(p.id); q.step = G.QUESTS[p.id].steps.length; G.chapterDone(null); const texte = G.S.dlg ? G.S.dlg.pages.map(g => g.text).join(' ') : ''; ok(/tampon/.test(texte), 'la fin de l\'enquête n\'annonce pas le tampon');
    ok(G.tampons().length === n + 1 && /^\d{4}-\d\d-\d\d$/.test(G.SAVE.passeport.jours[p.id]), 'pas de tampon daté'); const b = [...document.querySelectorAll('#dlgFoot .pbtn')].find(e => /passeport/.test(e.textContent)); ok(b, 'pas de bouton « Mon passeport »'); if (b) b.click(); ok(open() && document.querySelector(`.page.neuf[data-ville="${p.id}"] .tampon`), 'le tampon ne se montre pas'); $('btnClosePasseport').click(); clore();
    G.chapterDone(null); ok(!/nouveau tampon/i.test(G.S.dlg ? G.S.dlg.pages.map(g => g.text).join(' ') : ''), 'le même tampon est donné deux fois'); clore();
  });
  return out;
})()
