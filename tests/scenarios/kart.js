/* Exécuté DANS la page. Le Grand Prix : chaque calcul est refait à part et ses trois réponses comparées ; chaque circuit est couru en entier, en répondant juste, faux, puis avec les seules commandes d'un joueur ;
   les écrans tiennent dans la page et rien ne s'y recouvre ; les circuits s'ouvrent un par un ; en sortant, on retrouve la ville. */
(async () => {
  const G = window.IsoMacro, { KART } = G, $ = id => document.getElementById(id), out = [], rep = (city, issues) => out.push({ city, issues });
  const steps = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) G.step(dt); }, peindre = () => G.render(1 / 60), boite = e => e.getBoundingClientRect(), petit = innerWidth < 400;
  const vis = e => { const b = boite(e); return b.width > 0 && b.height > 0; }, dedans = e => { const b = boite(e); return b.left >= -1 && b.top >= -1 && b.right <= innerWidth + 1 && b.bottom <= innerHeight + 1; };
  const croise = (a, b) => { const p = boite(a), q = boite(b); return p.width && q.width && p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1; };

  /* ---------- les calculs, refaits d'une autre façon que dans le jeu ---------- */
  const SUP = { '¹': 1, '²': 2, '³': 3, '⁴': 4 }, nb = s => Number(s.replace('−', '-').replace(',', '.'));
  const calc = e => { const t = e.replace(/−/g, '-').replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/⁻([¹²])/g, (_, k) => `**(-${SUP[k]})`).replace(/([\d)])([²³⁴])/g, (_, d, k) => `${d}**${SUP[k]}`).replace(/([\d)])\(/g, '$1*('); if (!/^[-\d.+*/() Mathsqr]+$/.test(t)) throw new Error(e); return Function(`"use strict";return (${t})`)(); };
  const avecX = (e, x) => calc(e.replace(/(\d)x/g, `$1 × (${x})`).replace(/x/g, `(${x})`));
  const verifie = (t, v) => {
    let m; const pgcd = (a, b) => (b ? pgcd(b, a % b) : a), egal = (a, b) => Math.abs(a - b) < 1e-9;
    if ((m = t.match(/^(\d+) h (\d+) min = \? min$/))) return m[1] * 60 + +m[2] === v;
    if ((m = t.match(/^(.*) = \?$/)) && !/x/.test(t)) return egal(calc(m[1]), v);
    if (/^\d+ × \? = \d+$/.test(t)) { const [a, b] = t.match(/\d+/g); return a * v === +b; }
    if ((m = t.match(/^Le double de (\d+) \?$/))) return m[1] * 2 === v; if ((m = t.match(/^La moitié de (\d+) \?$/))) return m[1] / 2 === v; if ((m = t.match(/^Le quart de (\d+) \?$/))) return m[1] / 4 === v;
    if ((m = t.match(/^(\d+) % de (\d+) \?$/))) return egal(m[1] * m[2] / 100, v); if ((m = t.match(/^(\d+)\/(\d+) de (\d+) \?$/))) return egal(m[1] * m[3] / m[2], v);
    if ((m = t.match(/^(.*), avec x = (−?\d+) \?$/))) return egal(avecX(m[1], m[2]), v); if ((m = t.match(/^f\(x\) = (.*)\. f\((\d+)\) \?$/))) return egal(avecX(m[1], m[2]), v);
    if ((m = t.match(/^(.*) = 0, x positif\. x = \?$/))) return v > 0 && egal(avecX(m[1], String(v)), 0);
    if ((m = t.match(/^(.*) = (−?\d+)\. x = \?$/))) return egal(avecX(m[1], String(v).replace('-', '−')), nb(m[2]));
    if ((m = t.match(/^PGCD de (\d+) et (\d+) \?$/))) return pgcd(+m[1], +m[2]) === v; if ((m = t.match(/^(\d+) €, moins (\d+) %\. Prix en euros \?$/))) return egal(m[1] * (1 - m[2] / 100), v);
    return null;
  };
  if (!petit) for (const [niv] of G.NIVEAUX_KART) {
    const bad = new Set(); let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < 4000; i++) { const q = G.tirerCalcul(niv, rnd), r = verifie(q.t, q.v); if (r === null) bad.add(`énoncé non vérifié : ${q.t}`); else if (!r) bad.add(`${q.t} → ${q.v} est faux`); if (q.choix.length !== 3 || new Set(q.choix).size !== 3) bad.add(`${q.t} : réponses ${q.choix}`); if (nb(q.choix[q.ok]) !== Math.round(q.v * 1000) / 1000) bad.add(`${q.t} : la bonne réponse n'est pas à sa place`); q.choix.forEach((c, k) => { if (k !== q.ok && verifie(q.t, nb(c))) bad.add(`${q.t} : ${c} est juste aussi`); }); if (!q.dit.includes(q.choix[q.ok])) bad.add(`${q.dit} ne dit pas la réponse`); }
    rep(`calculs ${niv}`, [...bad]);
  }

  /* ---------- on ouvre depuis l'accueil : un seul circuit au départ ---------- */
  { const bad = [], v0 = G.W.id; G.openHome && G.openHome(); const b = $('btnKart'); if (!b) bad.push('pas de bouton « Courir » à l\'accueil'); else b.click(); peindre(); peindre();
    if (!KART.on || $('kart').hidden) bad.push('la course ne s\'ouvre pas');
    const cartes = [...document.querySelectorAll('#kCircuits button')]; if (cartes.length !== 5) bad.push(`${cartes.length} circuits`); if (cartes.filter(c => !c.disabled).length !== 1) bad.push('au départ, un seul circuit devrait être ouvert');
    for (const id of ['kPartir', 'kQuitter']) if (!vis($(id)) || !dedans($(id))) bad.push(`${id} hors de l'écran`);
    for (const e of document.querySelectorAll('body > *')) if (!['CANVAS', 'SCRIPT'].includes(e.tagName) && e.id !== 'kart' && vis(e)) bad.push(`encore visible : ${e.id || e.className}`);
    const c = $('kMenu').querySelector('.k-corps'); if (c.scrollWidth > c.clientWidth + 1) bad.push('le menu déborde en largeur');
    for (const [cle, val] of [['niveau', '6e'], ['vitesse', 'rapide'], ['style', 'requin'], ['couleur', '2']]) { document.querySelector(`#kReglages [data-cle="${cle}"] [data-v="${val}"]`).click(); if (String(G.kartSave()[cle]) !== val) bad.push(`réglage ${cle} perdu`); }
    rep('menu', bad);

    /* ---------- une course au doigt : appuyer, toucher une réponse, la pause ---------- */
    const jeu = []; $('kPartir').click(); steps(20); peindre(); for (const e of ['kPlace', 'kPause', 'kTexte', 'kChoix', 'kGauche', 'kDroite']) if (!vis($(e))) jeu.push(`${e} invisible`);
    const doigt = (el, type) => el.dispatchEvent(new PointerEvent(type, { pointerId: 5, bubbles: true, pointerType: 'touch' })); Element.prototype.setPointerCapture = () => {};
    steps(110); if (KART.phase !== 'course') jeu.push(`phase ${KART.phase} après le décompte`); KART.moi.vise = 0; steps(20); const d0 = KART.moi.d; doigt($('kGauche'), 'pointerdown'); steps(12); if (KART.dir !== -1) jeu.push('appuyer à gauche ne fait rien'); doigt($('kGauche'), 'pointerup'); steps(12); if (!(KART.moi.d > d0 + 0.2)) jeu.push('à gauche, le kart ne va pas à gauche'); if (KART.dir) jeu.push('la commande reste appuyée');
    doigt(document.querySelector('#kChoix [data-f="2"]'), 'pointerdown'); steps(25); if (!(KART.moi.vise < -0.5)) jeu.push('toucher la troisième réponse ne mène pas dans la file de droite');
    for (let i = 0; i < 4; i++) { peindre(); const C = $('kTexte'), pos = $('kPos'); for (const [a, b, n] of [[C, pos, 'le calcul et la place'], [C, $('kPause'), 'le calcul et la pause'], [C, $('kOr'), 'le calcul et les pièces'], [$('kChoix'), $('kMini'), 'les réponses et le plan'], [pos, $('kMini'), 'la place et le plan'], [$('kMini'), $('kGauche').firstElementChild, 'le plan et la flèche']]) if (croise(a, b)) jeu.push(`se recouvrent : ${n}`); for (const e of [C, $('kChoix'), $('kMini'), $('kPause'), $('kGauche').firstElementChild, $('kDroite').firstElementChild]) if (!dedans(e)) jeu.push(`${e.id || 'une flèche'} hors de l'écran`); steps(60); }
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', bubbles: true })); const s0 = KART.moi.s; steps(20); if (!KART.pause || KART.moi.s !== s0) jeu.push('Échap ne met pas en pause'); if (!vis($('kReprendre')) || !dedans($('kAutre'))) jeu.push('écran de pause incomplet'); $('kReprendre').click(); steps(10); if (KART.pause || KART.moi.s === s0) jeu.push('« Reprendre » ne reprend pas');
    /* on finit cette course en répondant juste : le bilan, les étoiles, et le circuit suivant s'ouvre */
    KART.auto = true; let n = 0; while (KART.phase !== 'podium' && n++ < 9000) steps(1); KART.auto = null; peindre(); peindre(); if (!vis($('kFin')) || !dedans($('kFin').firstElementChild)) jeu.push('le bilan ne tient pas à l\'écran'); for (const id of ['kFinAutre', 'kFinEncore', 'kFinSuivant']) if (!$(id) || !dedans($(id))) jeu.push(`${id} absent ou hors de l'écran`);
    const R = JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k => (localStorage.getItem(k) || '').includes('"kart"'))) || '{}'); if (!R.kart || !R.kart.circuits.plage || R.kart.courses !== 1) jeu.push('la course n\'est pas enregistrée');
    $('kFinAutre').click(); if ([...document.querySelectorAll('#kCircuits button')].filter(c => !c.disabled).length !== 2) jeu.push('le deuxième circuit ne s\'ouvre pas');
    rep('commandes', jeu);

    /* ---------- chaque circuit, en entier ---------- */
    if (!petit) for (const C of G.CIRCUITS) for (const [mode, vitesse] of [[true, 'tranquille'], [false, 'fusee'], ['aide', 'rapide'], ['libre', 'rapide']]) {
      const pb = []; G.openGrandPrix(C.id); Object.assign(G.kartSave(), { vitesse, aide: mode !== 'libre' }); $('kPartir').click(); KART.auto = typeof mode === 'boolean' ? mode : null; const { piste } = KART, max = piste.P.w + 0.78; let k = 0, bloque = 0, avant = null;
      for (; KART.phase !== 'podium' && k < 9000; k++) {
        if (typeof mode === 'string' && KART.phase === 'course') {   /* un joueur : il ne sait qu'appuyer à gauche ou à droite, trois fois par seconde */
          const m = KART.moi, e = ((KART.porte.s - m.s) % piste.P.len + piste.P.len) % piste.P.len, but = e < 9 ? [1, 0, -1][KART.porte.q.ok] * 2 * piste.P.w / 3 : 0;
          if (mode === 'aide') { if (k % 10 === 0) KART.dir = Math.abs(m.vise - but) < 0.3 ? 0 : m.vise < but ? -1 : 1; if (KART.dir && Math.sign(but - m.vise) !== -KART.dir) KART.dir = 0; }
          else if (k % 3 === 0) { const p = piste.P.pts[Math.round((m.s + 1.9) / piste.P.pas) % piste.P.pts.length], a = Math.atan2(p.y + p.tx * but - m.y, p.x - p.ty * but - m.x) - m.yaw, t = Math.atan2(Math.sin(a), Math.cos(a)); KART.dir = Math.abs(t) < 0.07 ? 0 : t > 0 ? -1 : 1; }
        }
        steps(1); for (const o of KART.karts) { if (!Number.isFinite(o.x + o.y + o.z + o.v)) { pb.push(`${o.nom} : position invalide`); k = 9000; break; } if (Math.abs(o.d) > max) pb.push(`${o.nom} traverse la barrière (${o.d.toFixed(2)})`); if (o.z < piste.surface(o.s) - 0.06) pb.push(`${o.nom} s'enfonce dans la piste`); }
        if (KART.phase === 'course' && k % 90 === 0) { const a = KART.karts.map(o => (o.tour * piste.P.len) + o.s); if (avant) a.forEach((v, i) => { if (v - avant[i] < 0.8) bloque++; }); avant = a; }
      }
      KART.dir = 0; KART.auto = null; const B = KART.bilan; if (!B) { rep(`${C.id} ${mode}`, [...pb, 'course jamais finie']); continue; }
      if (bloque) pb.push(`un kart n'avance plus (${bloque} fois)`); if (B.poses !== 3 * C.portes.length) pb.push(`${B.poses} calculs au lieu de ${3 * C.portes.length}`);
      if (mode === true && (B.place > 2 || B.justes < B.poses - 2)) pb.push(`tout juste, et pourtant ${B.place}e (${B.justes}/${B.poses})`); if (mode === false && B.place < 4) pb.push(`tout faux, et pourtant ${B.place}e`);
      if (typeof mode === 'string' && B.justes < B.poses * 0.7) pb.push(`les commandes ne suffisent pas pour choisir sa file (${B.justes}/${B.poses})`); const h = KART.karts.filter(o => (o.tour - 1) * piste.P.len + o.s < 1.6 * piste.P.len).length; if (h) pb.push(`${h} kart(s) à la traîne`);
      peindre(); rep(`${C.id} ${mode === true ? 'juste' : mode === false ? 'faux' : mode}`, [...new Set(pb)].slice(0, 4));
    }

    /* ---------- la sortie ---------- */
    const fin = []; G.openGrandPrix('plage'); $('kQuitter').click(); if (KART.on || !$('kart').hidden || document.body.classList.contains('kart-on')) fin.push('la course reste ouverte'); if (G.W.id !== v0) fin.push('la ville a changé'); if (!$('homeModal').classList.contains('show')) fin.push('on ne revient pas à l\'accueil'); steps(5); peindre(); rep('sortie', fin); }
  return out;
})();
