/* Exécuté DANS la page. Le Grand Prix : chaque calcul est refait à part et ses réponses comparées ; les portes sont bien placées ; chaque circuit est couru en entier, en répondant juste, faux, puis avec les seules commandes d'un joueur ;
   les roues touchent la route, et l'on ne décolle qu'au bout d'un tremplin ; les écrans tiennent dans la page et rien ne s'y recouvre ; dans chaque coupe, les circuits s'ouvrent un par un ; au garage, seuls passent les calculs ratés, et l'on n'en sort que le kart réparé ; en sortant, on retrouve la ville. */
(async () => {
  const G = window.IsoMacro, { KART } = G, $ = id => document.getElementById(id), out = [], rep = (city, issues) => out.push({ city, issues });
  const steps = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) G.step(dt); }, peindre = () => G.render(1 / 60), boite = e => e.getBoundingClientRect(), petit = innerWidth < 400;
  const vis = e => { const b = boite(e); return b.width > 0 && b.height > 0; }, dedans = e => { const b = boite(e); return b.left >= -1 && b.top >= -1 && b.right <= innerWidth + 1 && b.bottom <= innerHeight + 1; };
  const croise = (a, b) => { const p = boite(a), q = boite(b); return p.width && q.width && p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1; };

  /* ---------- les calculs, refaits d'une autre façon que dans le jeu ---------- */
  const SUP = { '¹': 1, '²': 2, '³': 3, '⁴': 4 }, nb = s => Number(s.replace('−', '-').replace(',', '.'));
  const calc = e => { const t = e.replace(/−/g, '-').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/√\(/g, 'Math.sqrt(').replace(/(\d+)⁻([¹²])/g, (_, b, k) => `(${b}**(-${SUP[k]}))`).replace(/(\d+|\([^()]*\))([²³⁴])/g, (_, b, k) => `(${b}**${SUP[k]})`).replace(/([\d)])\(/g, '$1*('); if (!/^[-\d.+*/() Mathsqr]+$/.test(t)) throw new Error(e); return Function(`"use strict";return (${t})`)(); };
  const verifie = (t, v) => {
    let m; const egal = (a, b) => Math.abs(a - b) < 1e-9;
    if ((m = t.match(/^(\d+) h (\d+) = \? min$/))) return m[1] * 60 + +m[2] === v;
    if ((m = t.match(/^(.*) = \?$/))) return egal(calc(m[1]), v);
    if ((m = t.match(/^Le double de (\d+) \?$/))) return m[1] * 2 === v; if ((m = t.match(/^La moitié de (\d+) \?$/))) return m[1] / 2 === v; if ((m = t.match(/^Le quart de (\d+) \?$/))) return m[1] / 4 === v;
    if ((m = t.match(/^(\d+) % de (\d+) \?$/))) return egal(m[1] * m[2] / 100, v); if ((m = t.match(/^(\d+)\/(\d+) de (\d+) \?$/))) return egal(m[1] * m[3] / m[2], v);
    return null;
  };
  if (!petit) for (const [niv] of G.NIVEAUX_KART) {
    const bad = new Set(); let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 4000; i++) { const n = 3 + i % 3, q = G.tirerCalcul(niv, rnd, new Set(), [], n), r = verifie(q.t, q.v); if (r === null) bad.add(`énoncé non vérifié : ${q.t}`); else if (!r) bad.add(`${q.t} → ${q.v} est faux`); if (q.choix.length !== n || new Set(q.choix).size !== n) bad.add(`${q.t} : réponses ${q.choix}`); if (nb(q.choix[q.ok]) !== Math.round(q.v * 1000) / 1000) bad.add(`${q.t} : la bonne réponse n'est pas à sa place`); q.choix.forEach((c, k) => { if (k !== q.ok && verifie(q.t, nb(c))) bad.add(`${q.t} : ${c} est juste aussi`); }); if (!q.dit.includes(q.choix[q.ok])) bad.add(`${q.dit} ne dit pas la réponse`);
      if (q.t.length > 18 || /x/.test(q.t)) bad.add(`trop long pour une course : ${q.t}`); if (!q.aide || /undefined|NaN/.test(q.aide)) bad.add(`${q.t} : pas d'explication`);
      for (const e of q.aide.match(/[−(\d][^=:;,.a-zà-ÿ?]*[×÷+−][^=:;,.a-zà-ÿ?]*(?:,\d+)? = −?\d+(,\d+)?/g) || []) { const [g, d] = e.split(' = '); let val; try { val = calc(g); } catch (x) { continue; } if (Math.abs(val - nb(d)) > 1e-9) bad.add(`${q.t} : l'explication dit « ${e} »`); } }
    rep(`calculs ${niv}`, [...bad]);
  }

  /* ---------- on ouvre depuis l'accueil : un seul circuit au départ ---------- */
  { const bad = [], v0 = G.W.id; G.openHome && G.openHome(); const b = $('btnKart'); if (!b) bad.push('pas de bouton « Courir » à l\'accueil'); else b.click(); peindre(); peindre();
    if (!KART.on || $('kart').hidden) bad.push('la course ne s\'ouvre pas');
    const cartes = [...document.querySelectorAll('#kCircuits button')]; if (cartes.length !== 13) bad.push(`${cartes.length} circuits`); if (!/rien à réparer/.test(document.querySelector('.k-pannes').textContent)) bad.push('le garage devrait annoncer qu\'il n\'y a rien à réparer'); if (cartes.filter(c => !c.disabled).map(c => c.dataset.id).join() !== 'plage,jungle') bad.push('au départ, seul le premier circuit de chaque coupe devrait être ouvert');
    for (const id of ['kPartir', 'kQuitter']) if (!vis($(id)) || !dedans($(id))) bad.push(`${id} hors de l'écran`);
    for (const e of document.querySelectorAll('#jeu > *')) if (!['CANVAS', 'SCRIPT'].includes(e.tagName) && e.id !== 'kart' && vis(e)) bad.push(`encore visible : ${e.id || e.className}`);
    const c = $('kMenu').querySelector('.k-corps'); if (c.scrollWidth > c.clientWidth + 1) bad.push('le menu déborde en largeur');
    for (const [cle, val] of [['niveau', '6e'], ['vitesse', 'rapide'], ['style', 'requin'], ['couleur', '2']]) { document.querySelector(`#kReglages [data-cle="${cle}"] [data-v="${val}"]`).click(); if (String(G.kartSave()[cle]) !== val) bad.push(`réglage ${cle} perdu`); }
    rep('menu', bad);

    /* ---------- une course au doigt : glisser, appuyer d'un côté, toucher une réponse, la pause ---------- */
    const jeu = []; $('kPartir').click(); steps(20); peindre(); for (const e of ['kPlace', 'kPause', 'kTexte', 'kChoix', 'kDoigt']) if (!vis($(e))) jeu.push(`${e} invisible`);
    const L = boite($('kart')), doigt = (el, type, x = 0) => el.dispatchEvent(new PointerEvent(type, { pointerId: 5, bubbles: true, pointerType: 'touch', clientX: x, clientY: L.top + L.height * 0.7 })); Element.prototype.setPointerCapture = () => {};
    const Z = $('kDoigt'), mi = L.left + L.width / 2, moi = KART.moi, N = KART.piste.P.files, file = 2 * KART.piste.P.w / N, centre = f => ((N - 1) / 2 - f) * file, pas = Math.max(46, Math.min(120, L.width * 0.6 / N)); steps(110); if (KART.phase !== 'course') jeu.push(`phase ${KART.phase} après le décompte`); moi.vise = 0; steps(20);
    { const d0 = moi.d; doigt(Z, 'pointerdown', mi); doigt(Z, 'pointermove', mi - pas / 2); doigt(Z, 'pointermove', mi - pas * 1.1); if (!(moi.vise > file * 0.9)) jeu.push('glisser à gauche ne mène pas à gauche'); steps(14); if (!(moi.d > d0 + 0.2)) jeu.push('le kart ne suit pas le doigt');
      doigt(Z, 'pointermove', L.left - 400); const bord = moi.vise; doigt(Z, 'pointermove', L.left - 400 + pas / 2); if (!(moi.vise < bord - 0.2)) jeu.push('arrivé au bord, le doigt ne ramène pas le kart aussitôt'); if (Math.abs(bord) > KART.piste.P.w) jeu.push('le doigt sort le kart de la piste'); doigt(Z, 'pointerup', L.left); }
    moi.vise = centre(1); doigt(Z, 'pointerdown', mi + 60); doigt(Z, 'pointerup', mi + 60); if (Math.abs(moi.vise - centre(2)) > 0.01) jeu.push('un appui à droite ne mène pas dans la file de droite'); moi.vise = centre(1); doigt(Z, 'pointerdown', mi - 60); doigt(Z, 'pointerup', mi - 60); if (Math.abs(moi.vise - centre(0)) > 0.01) jeu.push('un appui à gauche ne mène pas dans la file de gauche');
    peindre(); if (!$('kChoix').children[0].classList.contains('on')) jeu.push('la réponse vers laquelle on roule n\'est pas marquée');
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'ArrowRight', bubbles: true })); steps(8); if (KART.dir !== 1 || !(moi.vise < centre(0) - 0.2)) jeu.push('la flèche → ne tourne pas à droite'); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'ArrowRight', bubbles: true })); if (KART.dir) jeu.push('la commande reste appuyée');
    if ($('kChoix').children.length !== N || N !== 4) jeu.push(`${$('kChoix').children.length} réponses à l'écran, ${N} files`); doigt($('kChoix').lastElementChild, 'pointerdown'); steps(25); if (Math.abs(moi.vise - centre(N - 1)) > 0.3) jeu.push('toucher la dernière réponse ne mène pas dans la file de droite');
    for (let i = 0; i < 4; i++) { peindre(); const C = $('kCalcul'); for (const [a, b, n] of [[C, $('kPos'), 'le calcul et la place'], [C, $('kPause'), 'le calcul et la pause'], [C, $('kOr'), 'le calcul et les pièces'], [C, $('kMini'), 'le calcul et le plan'], [C, $('kFlash'), 'le calcul et le message'], [$('kPos'), $('kMini'), 'la place et le plan']]) if (croise(a, b)) jeu.push(`se recouvrent : ${n}`); for (const e of [C, $('kChoix'), $('kMini'), $('kPause')]) if (!dedans(e)) jeu.push(`${e.id} hors de l'écran`); if ($('kTexte').scrollWidth > $('kTexte').clientWidth + 1) jeu.push(`le calcul déborde de sa carte : ${$('kTexte').textContent}`); const h = parseFloat(getComputedStyle($('kTexte')).fontSize); if (h < 24) jeu.push(`calcul écrit trop petit (${h.toFixed(0)} px)`); steps(60); }
    for (const t of ['La moitié de 98 ?', '3 h 50 = ? min', '(−9) × (−9) = ?', '√(36 + 64) = ?']) { KART.porte.q.t = t; KART.poses += 100; peindre(); KART.poses -= 100; if ($('kTexte').scrollWidth > $('kTexte').clientWidth + 1) jeu.push(`le calcul déborde de sa carte : ${t}`); }
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', bubbles: true })); const s0 = KART.moi.s; steps(20); if (!KART.pause || KART.moi.s !== s0) jeu.push('Échap ne met pas en pause'); if (!vis($('kReprendre')) || !dedans($('kAutre'))) jeu.push('écran de pause incomplet'); $('kReprendre').click(); steps(10); if (KART.pause || KART.moi.s === s0) jeu.push('« Reprendre » ne reprend pas');
    /* on finit cette course en répondant juste : le bilan, les étoiles, et le circuit suivant s'ouvre */
    KART.auto = true; let n = 0; while (KART.phase !== 'podium' && n++ < 9000) { KART.rates.length = 0; steps(1); }   /* une porte ratée au passage à la conduite automatique ne compte pas */
    KART.auto = null; peindre(); peindre(); if (!vis($('kFin')) || !dedans($('kFin').firstElementChild)) jeu.push('le bilan ne tient pas à l\'écran'); for (const id of ['kFinAutre', 'kFinEncore', 'kFinSuivant']) if (!$(id) || !dedans($(id))) jeu.push(`${id} absent ou hors de l'écran`);
    const R = JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => (localStorage.getItem(k) || '').includes('"kart"'))) || '{}'); if (!R.kart || !R.kart.circuits.plage || R.kart.courses !== 1) jeu.push('la course n\'est pas enregistrée');
    if ($('kFinRevoir')) jeu.push('sans erreur, on demande de réviser');
    G.kartSave().arevoir.length = 0; $('kFinAutre').click(); if ([...document.querySelectorAll('#kCircuits button')].filter(c => !c.disabled).map(c => c.dataset.id).join() !== 'plage,montagne,jungle') jeu.push('le deuxième circuit ne s\'ouvre pas');
    rep('commandes', jeu);

    /* ---------- la révision : on se trompe, on révise, et l'on ne repart qu'après ---------- */
    { const rv = []; G.kartSave().arevoir.length = 0; G.essayerGrandPrix('plage', 'erreurs'); peindre(); peindre(); const n = KART.bilan.rates.length; if (!n) rv.push('aucune erreur gardée'); if ($('kFinEncore') || $('kFinSuivant')) rv.push('on peut repartir sans réviser'); if (!$('kFinRevoir') || !dedans($('kFinRevoir'))) rv.push('pas de bouton « Réviser »'); else $('kFinRevoir').click();
      if (G.kartSave().arevoir.length !== n) rv.push(`${G.kartSave().arevoir.length} calculs gardés pour la prochaine course, au lieu de ${n}`);
      let tours = 0, faux = 0; while ($('kSuite') && tours++ < 40) { const t = document.querySelector('.k-question').textContent, B = [...document.querySelectorAll('.k-reponses button')], q = KART.bilan.rates.find(o => G.typo(o.t) === t); if (!q) { rv.push(`« ${t} » n'est pas un calcul raté`); break; } const bon = B.find(b => b.textContent === q.choix[q.ok]), clic = tours <= 2 ? B.find(b => b !== bon) : bon; if (clic !== bon) faux++; clic.click();
        if ($('kSuite').hidden || !dedans($('kSuite'))) rv.push('le bouton pour continuer ne se voit pas'); if (!$('kAide').textContent.includes(clic === bon ? 'Oui' : q.choix[q.ok])) rv.push('après une erreur, la bonne réponse n\'est pas dite'); const c = $('kBilan').querySelector('.k-corps'); if (c.scrollWidth > c.clientWidth + 1) rv.push('la révision déborde'); $('kSuite').click(); }
      if (tours !== n + faux) rv.push(`${tours} questions pour ${n} calculs et ${faux} erreurs`); if (!KART.bilan.revu || !$('kFinEncore') || !dedans($('kFinEncore'))) rv.push('après la révision, on ne peut pas repartir');
      if ($('kFinEncore')) { $('kFinEncore').click(); KART.auto = true; for (let k = 0; k < 9000 && KART.phase !== 'podium'; k++) steps(1); KART.auto = null; if (G.kartSave().arevoir.length >= n) rv.push('les calculs ratés ne reviennent pas à la course suivante'); } rep('révision', rv); }

    /* ---------- chaque circuit, en entier ---------- */
    /* les quatre roues d'un kart posé : à quelle distance de la route ? (le vibreur et le bas-côté ont des arêtes, qu'une roue peut enjamber d'un cheveu) */
    const roues = (k, piste) => { const c = Math.cos(k.yaw + k.glisse * 0.55), s = Math.sin(k.yaw + k.glisse * 0.55); let m = 0; for (const x of [0.25, -0.25]) for (const y of [0.23, -0.23]) { const X = k.x + x * c - y * s, Y = k.y + x * s + y * c; let b = null; for (let i = k.i - 6; i <= k.i + 6; i++) { const j = (i + piste.P.n) % piste.P.n, p = piste.P.pts[j], e = Math.hypot(p.x - X, p.y - Y); if (!b || e < b.e) b = { e, j, p }; } const p = b.p, u = (X - p.x) * p.tx + (Y - p.y) * p.ty, d = (X - p.x) * p.nx + (Y - p.y) * p.ny; m = Math.max(m, Math.abs(k.z + k.pente * x + k.roulis * y - piste.surface(b.j * piste.P.pas + u / Math.max(0.3, 1 - d * p.courbe) + piste.P.len, d))); } return m; };
    /* les portes : assez loin les unes des autres pour calculer, hors du départ et des sauts, sans pièces devant */
    const placees = (pb, vitesse, reponses) => { const { P, portes, sauts, pieces } = KART.piste, S = portes.map(q => q.s), v = { tranquille: 4.3, rapide: 5.5, fusee: 6.7 }[vitesse], T = S.map((s, i) => ((S[(i + 1) % S.length] - s + P.len) % P.len) / v), devant = (a, b) => ((b - a) % P.len + P.len) % P.len;   /* T : les secondes d'une porte à la suivante */
        if (P.files !== reponses) pb.push(`${P.files} files au lieu de ${reponses}`); if (Math.min(...T) < 2.9 || Math.max(...T) > 9) pb.push(`d'une porte à l'autre : de ${Math.min(...T).toFixed(1)} à ${Math.max(...T).toFixed(1)} s`); if (portes.length < 5) pb.push(`${portes.length} portes par tour`);
        if (S.some(s => s < 10 || s > P.len - 4)) pb.push('une porte sur la grille de départ'); if (S.some(s => sauts.some(t => devant(t.s, s) < t.vol))) pb.push('une porte sous un saut'); if (pieces.some(p => S.some(s => devant(p.s, s) < 3))) pb.push('des pièces devant une réponse'); };
    /* à chaque pas : personne ne traverse la barrière, les roues touchent la route, et l'on ne décolle qu'au bout d'un tremplin */
    const surveiller = (pb, vole) => { const { piste } = KART, max = piste.P.w + 0.78; for (const o of KART.karts) { if (!Number.isFinite(o.x + o.y + o.z + o.v)) { pb.push(`${o.nom} : position invalide`); return false; } if (Math.abs(o.d) > max) pb.push(`${o.nom} traverse la barrière (${o.d.toFixed(2)})`); if (!o.air) { const e = piste.sauts.some(t => Math.abs(((o.s - t.s) % piste.P.len + piste.P.len) % piste.P.len - 2.3) < 0.4) ? 0 : roues(o, piste); if (e > 0.05)   /* au bout de la rampe, les roues avant sont déjà dans le vide */
            pb.push(`les roues de ${o.nom} sont à ${e.toFixed(2)} de la route`); vole.delete(o); }
          else { const t = piste.sauts.find(t => ((o.s - t.s) % piste.P.len + piste.P.len) % piste.P.len < t.vol + 4); if (!t) pb.push(`${o.nom} vole sans tremplin`); vole.set(o, (vole.get(o) || 0) + 1); if (vole.get(o) > 36) pb.push(`${o.nom} reste en l'air`); if (o.pente < -0.25) pb.push(`${o.nom} pique du nez en sautant`); }
          for (const t of piste.sauts) { const e = ((o.s - t.s) % piste.P.len + piste.P.len) % piste.P.len; if (!o.air && e > 0.6 && e < 2.2 && Math.cos(o.yaw - Math.atan2(piste.P.pts[o.i].ty, piste.P.pts[o.i].tx)) > 0.9 && o.pente - piste.P.pts[o.i].pente < 0.05) pb.push(`${o.nom} ne se cabre pas sur le tremplin (${o.pente.toFixed(2)})`); } } return true; };
    /* un joueur : il ne sait qu'appuyer à gauche ou à droite, trois fois par seconde */
    const conduire = (mode, k) => {
      const { piste } = KART, m = KART.moi, e = ((KART.porte.s - m.s) % piste.P.len + piste.P.len) % piste.P.len, but = e < 11 ? ((piste.P.files - 1) / 2 - KART.porte.q.ok) * 2 * piste.P.w / piste.P.files : 0;
      if (mode === 'aide') { if (k % 10 === 0) KART.dir = Math.abs(m.vise - but) < 0.3 ? 0 : m.vise < but ? -1 : 1; if (KART.dir && Math.sign(but - m.vise) !== -KART.dir) KART.dir = 0; }
      else if (k % 3 === 0) { const p = piste.P.pts[Math.round((m.s + 1.9) / piste.P.pas) % piste.P.pts.length], a = Math.atan2(p.y + p.tx * but - m.y, p.x - p.ty * but - m.x) - m.yaw, t = Math.atan2(Math.sin(a), Math.cos(a)); KART.dir = Math.abs(t) < 0.07 ? 0 : t > 0 ? -1 : 1; }
    };
    if (!petit) for (const C of G.CIRCUITS.filter(c => !c.garage)) for (const [mode, vitesse, reponses] of innerWidth < 1000 ? [['aide', 'tranquille', 4]] : [[true, 'tranquille', 4], [false, 'fusee', 3], ['aide', 'rapide', 5], ['libre', 'rapide', 4]]) {
      const pb = []; G.openGrandPrix(C.id); Object.assign(G.kartSave(), { vitesse, reponses, aide: mode !== 'libre' }); $('kPartir').click();
      placees(pb, vitesse, reponses); KART.auto = typeof mode === 'boolean' ? mode : null; const { piste } = KART; let k = 0, bloque = 0, avant = null; const vole = new Map();
      for (; KART.phase !== 'podium' && k < 9000; k++) {
        if (typeof mode === 'string' && KART.phase === 'course') conduire(mode, k);
        steps(1); if (!surveiller(pb, vole)) break;
        if (KART.phase === 'course' && k % 90 === 0) { const a = KART.karts.map(o => (o.tour * piste.P.len) + o.s); if (avant) a.forEach((v, i) => { if (v - avant[i] < 0.8) bloque++; }); avant = a; }
      }
      KART.dir = 0; KART.auto = null; const B = KART.bilan; if (!B) { rep(`${C.id} ${mode}`, [...pb, 'course jamais finie']); continue; }
      if (bloque) pb.push(`un kart n'avance plus (${bloque} fois)`); if (B.poses !== 3 * piste.portes.length) pb.push(`${B.poses} calculs au lieu de ${3 * piste.portes.length}`);
      if (mode === true && (B.place > 2 || B.justes < B.poses - 2)) pb.push(`tout juste, et pourtant ${B.place}e (${B.justes}/${B.poses})`); if (mode === false && B.place < 4) pb.push(`tout faux, et pourtant ${B.place}e`);
      if (typeof mode === 'string' && B.justes < B.poses * 0.7) pb.push(`les commandes ne suffisent pas pour choisir sa file (${B.justes}/${B.poses})`); const h = KART.karts.filter(o => (o.tour - 1) * piste.P.len + o.s < 1.6 * piste.P.len).length; if (h) pb.push(`${h} kart(s) à la traîne`);
      peindre(); rep(`${C.id} ${mode === true ? 'juste' : mode === false ? 'faux' : mode}`, [...new Set(pb)].slice(0, 4));
    }

    /* ---------- le garage : rien que les calculs ratés, et l'on n'en sort que le kart réparé ---------- */
    { const R = G.kartSave(), rnd = () => Math.random(), rates = n => { const L = [], deja = new Set(), N = G.NIVEAUX_KART; for (let i = 0; i < n; i++) L.push(G.tirerCalcul(N[i % N.length][0], rnd, deja)); return L; };
      for (const [id, n, reponses] of [['atelier', 5, 4], ['casse', 10, 3], ['essai', 1, 5]]) {
        const gb = [], L = rates(n), dus = new Set(L.map(q => q.t)), vus = [], vole = new Map(), attendus = Math.min(8, n); R.arevoir = [...L]; Object.assign(R, { reponses, vitesse: 'fusee', aide: true }); G.openGrandPrix(id); peindre();
        const carte = document.querySelector(`#kCircuits [data-id="${id}"]`); if (carte.disabled) gb.push('le garage est fermé alors qu\'il y a des calculs à réparer'); if (!document.querySelector('.k-pannes').textContent.includes(n > 1 ? String(n) : 'un calcul')) gb.push('le nombre de calculs à réparer n\'est pas annoncé');
        $('kPartir').click(); placees(gb, 'tranquille', reponses); if (KART.karts.length !== 1) gb.push('des concurrents au garage'); if (KART.garage.total !== attendus) gb.push(`${KART.garage.total} calculs dans la séance`);
        let k = 0, erreurs = 0, porte = null, attente = null;
        for (; KART.phase !== 'podium' && k < 12000; k++) {
          if (KART.phase === 'course' && KART.porte && KART.porte !== porte) { porte = KART.porte; vus.push(porte.q.t); if (!dus.has(porte.q.t)) gb.push(`« ${porte.q.t} » n'est pas un calcul raté`); if (porte.q.choix.length !== reponses) gb.push(`${porte.q.choix.length} réponses`); if (KART.piste.portes.filter(q => q !== porte && q.q && KART.t - q.vu > 2).length) gb.push('une porte lointaine montre déjà des réponses'); }
          KART.auto = null; const faux = erreurs < 2 && vus.length === erreurs + 1; if (faux) KART.auto = false; else if (id === 'casse') KART.auto = true; else if (KART.phase === 'course') conduire('aide', k);
          const u = KART.moi.usure, f = KART.garage.faits; steps(1); if (KART.pause) { erreurs++; peindre(); peindre(); const q = KART.lecon.q; if (!vis($('kLecon')) || !dedans($('kLecon').firstElementChild) || !dedans($('kLeconOk'))) gb.push('l\'explication ne tient pas à l\'écran'); if (!$('kLecon').textContent.includes(q.choix[q.ok])) gb.push('l\'explication ne dit pas la réponse'); if (vis($('kCalcul')) && !$('kCalcul').classList.contains('vide')) gb.push('le calcul suivant se voit pendant l\'explication'); if (KART.garage.faits !== f) gb.push('une erreur compte comme une réparation'); attente = [q.t, vus.length]; const s0 = KART.moi.s; steps(10); if (KART.moi.s !== s0) gb.push('le kart roule pendant l\'explication'); $('kLeconOk').click(); steps(2); if (KART.pause || vis($('kLecon'))) gb.push('« J\'ai compris » ne ferme pas l\'explication'); KART.dir = 0; }
          if (KART.garage.faits > f && !(KART.moi.usure < u)) gb.push('une bonne réponse ne répare pas le kart'); if (attente && vus.length > attente[1] + 3) { if (!vus.slice(attente[1]).includes(attente[0]) && KART.garage.file.length > 2) gb.push(`« ${attente[0]} » ne revient pas après l'erreur`); attente = null; }
          if (!surveiller(gb, vole)) break; }
        KART.auto = null; KART.dir = 0; peindre(); peindre(); if (KART.phase !== 'podium') { rep(`garage ${id}`, [...new Set(gb), 'séance jamais finie']); continue; }
        if (erreurs !== 2) gb.push(`${erreurs} explications au lieu de 2`); if (KART.moi.usure !== 0) gb.push('le kart n\'est pas réparé'); if (R.arevoir.length !== n - attendus) gb.push(`${R.arevoir.length} calculs encore à réparer`); if (KART.bilan.repares.length !== attendus) gb.push(`${KART.bilan.repares.length} calculs réparés`);
        if (!vis($('kFin')) || !dedans($('kFin').firstElementChild)) gb.push('le bilan ne tient pas à l\'écran'); if (!!$('kFinGarage') !== n > attendus) gb.push('« Continuer » n\'apparaît que s\'il reste des calculs');
        $(n > attendus ? 'kFinGarage' : 'kFinAutre').click(); if (n > attendus) { if (KART.phase !== 'compte' || !KART.C.garage || KART.garage.total !== n - attendus) gb.push('« Continuer » ne lance pas la suite'); } else if (KART.C.garage || !document.querySelector(`#kCircuits [data-id="${id}"]`).disabled) gb.push('le garage reste ouvert sans rien à réparer');
        rep(`garage ${id}`, [...new Set(gb)].slice(0, 5)); }
      /* après une course, s'il reste des calculs à réparer, le bilan y mène */
      { const gb = []; Object.assign(R, { reponses: 4, vitesse: 'tranquille', niveau: 'tables', arevoir: rates(2).slice(1) });   /* un calcul d'un autre niveau : la course ne le repose pas */
        G.essayerGrandPrix('plage', 'podium'); peindre(); peindre(); if (R.arevoir.length && !$('kFinRevoir')) { if (!$('kFinGarage')) gb.push('pas de bouton « Au garage »'); else { $('kFinGarage').scrollIntoView(); if (!dedans($('kFinGarage'))) gb.push('le bouton « Au garage » sort de l\'écran'); $('kFinGarage').click(); if (!KART.garage || KART.phase !== 'compte') gb.push('« Au garage » n\'y mène pas'); } } R.arevoir.length = 0; rep('vers le garage', gb); } }

    /* ---------- la sortie ---------- */
    const fin = []; G.openGrandPrix('plage'); $('kQuitter').click(); if (KART.on || !$('kart').hidden || document.body.classList.contains('kart-on')) fin.push('la course reste ouverte'); if (G.W.id !== v0) fin.push('la ville a changé'); if (!$('homeModal').classList.contains('show')) fin.push('on ne revient pas à l\'accueil'); steps(5); peindre(); rep('sortie', fin); }
  return out;
})();
