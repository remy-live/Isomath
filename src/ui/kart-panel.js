/* Les écrans du Grand Prix : le choix du circuit, la course (le calcul et ses réponses, la place, le tour, les commandes au doigt), la pause et l'arrivée. La course elle-même : kart/grand-prix.js.
   Au doigt : on glisse, et le kart suit ; toucher l'écran d'un côté, ou une réponse, change de file. Sans l'aide à la conduite, glisser tourne le volant. Au clavier : les flèches, ou Q et D ; Échap : pause ; 1, 2, 3… : une réponse. */
import { CITY_DEFS } from '../cities/index.js';
import { $, ecranL, escHtml } from '../core/dom.js';
import { typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { CFG } from '../game/config.js';
import { SAVE, saveGame } from '../game/save.js';
import { fingers } from '../game/state.js';
import { COULEURS, STYLES } from '../kart/bolides.js';
import { NIVEAUX } from '../kart/calculs.js';
import { circuitDe, CIRCUITS, COUPES } from '../kart/circuits.js';
import { enPanne } from '../kart/garage.js';
import { chargerCircuit, choisirFile, circuitApres, circuitAvant, circuitOuvert, entrerGrandPrix, ETOILES, finLecon, KART, kartSave, mener, partir, presquePris, retourMenu, sortirGrandPrix, stepGrandPrix, TOURS, VITESSES } from '../kart/grand-prix.js';
import { tracer } from '../kart/piste.js';
import { fileDe, FILES, largeurFile, REPONSES } from '../kart/portes.js';
import { METRES } from '../kart/poursuite.js';
import { BRUITS, couperMoteur, pauseMusique } from '../kart/sons.js';
import { openHome, renderProgress } from './hud.js';
import { aReviser, reviser } from './kart-revision.js';
import { hail, paint } from './paint.js';
import { fillModels } from './vitrine.js';

const fmtTemps = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0').replace('.', ',')}`, rang = n => (n === 1 ? '1er' : `${n}e`);
let pret = false, dernier = null, suite = null;   /* suite : ce qui vient après une poursuite lancée par une enquête */

/* le dessin d'un circuit, vu de haut */
const dessins = new Map();
export function dessinCircuit(C) {
  if (!dessins.has(C.id)) { const P = tracer(C.points, C.w), d = P.pts.filter((_, i) => i % 3 === 0).map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${(64 - p.y).toFixed(1)}`).join('') + 'Z', p = P.pts[0]; dessins.set(C.id, { P, svg: `<svg viewBox="2 2 60 60" aria-hidden="true"><path d="${d}" class="k-t1"/><path d="${d}" class="k-t2"/><circle cx="${p.x}" cy="${64 - p.y}" r="2.6" class="k-t3"/></svg>` }); }
  return dessins.get(C.id);
}

function bati() {
  if (pret) return; pret = true;
  $('kart').innerHTML = `
  <div class="k-course" id="kCourse">
    <div class="k-doigt" id="kDoigt"><span class="k-geste" id="kGeste" aria-hidden="true"><i></i></span></div>
    <div class="k-pos" id="kPos"><b id="kPlace"></b><span id="kTour"></span></div>
    <div class="k-droite"><span class="k-or" id="kOr"></span><button class="k-rond" id="kPause" aria-label="Pause"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" fill="currentColor"/></svg></button></div>
    <div class="k-calcul" id="kCalcul"><p id="kTexte"></p><div class="k-choix" id="kChoix"></div></div><p class="k-flash" id="kFlash"></p>
    <canvas class="k-mini" id="kMini" width="240" height="240"></canvas><div class="k-compte" id="kCompte"></div>
  </div>
  <div class="k-ecran" id="kMenu"><div class="k-boite"><header><h2>Le Grand Prix des nombres</h2><button class="pbtn" id="kQuitter">Quitter</button></header><div class="k-corps"><p class="k-mot">Passe par la bonne réponse : ton kart prend un turbo !</p><div class="k-circuits" id="kCircuits"></div><div class="k-reglages" id="kReglages"></div></div><footer><button class="pbtn green k-go" id="kPartir">Partir</button></footer></div></div>
  <div class="k-ecran" id="kArret"><div class="k-boite petite"><h2>Pause</h2><button class="pbtn green k-go" id="kReprendre">Reprendre</button><button class="pbtn" id="kRecommencer">Recommencer</button><button class="pbtn" id="kAutre">Changer de circuit</button></div></div>
  <div class="k-ecran" id="kLecon"><div class="k-boite petite"><h2 id="kLeconT"></h2><p class="k-aide non" id="kLeconA"></p><button class="pbtn green k-go" id="kLeconOk">J'ai compris</button></div></div>
  <div class="k-ecran bas" id="kFin"><div class="k-boite" id="kBilan"></div></div>`;
  const clic = (id, f) => $(id).addEventListener('click', () => { SFX.ensure(); SFX.click(); f(); });
  clic('kQuitter', sortirGrandPrix); clic('kPartir', depart); clic('kReprendre', () => pause(false)); clic('kRecommencer', depart); clic('kAutre', () => (suite ? sortirGrandPrix() : menu())); clic('kPause', () => pause(true)); clic('kLeconOk', () => { SFX.click(); $('kLecon').classList.remove('show'); finLecon(); pauseMusique(); });
  $('kChoix').addEventListener('pointerdown', e => { const b = e.target.closest('[data-f]'); if (b) { e.stopPropagation(); choisirFile(Number(b.dataset.f)); } });
  /* au clavier : on garde la touche appuyée ; deux touches opposées s'annulent */
  const tenus = new Map(), maj = () => { KART.dir = Math.max(-1, Math.min(1, [...tenus.values()].reduce((a, b) => a + b, 0))); };
  /* au doigt : le kart suit, d'autant de files que le doigt a glissé ; arrivé au bord, le doigt peut repartir aussitôt dans l'autre sens. Un appui bref : une file du côté touché. */
  const Z = $('kDoigt'); let D = null; const pas = () => Math.max(46, Math.min(120, ecranL() * 0.6 / KART.piste.P.files)), file = () => largeurFile(KART.piste.P);
  Z.addEventListener('pointerdown', e => { SFX.ensure(); if (D || !KART.moi) return; Z.setPointerCapture(e.pointerId); D = { id: e.pointerId, x: e.clientX, x0: e.clientX, vise: KART.moi.vise, t: performance.now(), glisse: false }; });
  Z.addEventListener('pointermove', e => {
    if (!D || e.pointerId !== D.id || KART.pause) return; if (Math.abs(e.clientX - D.x0) > 9) D.glisse = true; if (!D.glisse) return; const k = (e.clientX - D.x) / pas(); $('kGeste').classList.add('vu');
    if (!kartSave().aide) { KART.dir = Math.max(-1, Math.min(1, k * 1.3)); return; }
    const veut = D.vise - k * file(), va = mener(veut); if (Math.abs(va - veut) > 1e-6) Object.assign(D, { x: e.clientX, vise: va });
  });
  const lache = e => { if (!D || e.pointerId !== D.id) return; if (e.type === 'pointerup' && !D.glisse && performance.now() - D.t < 350) { const r = Z.getBoundingClientRect(); choisirFile(Math.max(0, Math.min(KART.piste.P.files - 1, fileDe(KART.piste.P, KART.moi.vise) + (e.clientX < r.left + r.width / 2 ? -1 : 1)))); } D = null; maj(); };
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) Z.addEventListener(ev, lache); Z.addEventListener('contextmenu', e => e.preventDefault());
  const T = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 };
  window.addEventListener('keydown', e => { if (!KART.on) return; if (KART.lecon && KART.pause) { if ((e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') && !e.repeat) { e.preventDefault(); $('kLeconOk').click(); } return; } if (T[e.code]) { e.preventDefault(); tenus.set(e.code, T[e.code]); maj(); } else if (e.code === 'Escape' && !e.repeat) { if (KART.phase === 'course' || KART.phase === 'compte') pause(!KART.pause); } else if (/^(Digit|Numpad)[1-5]$/.test(e.code)) { const f = Number(e.code.slice(-1)) - 1; if (KART.piste && f < KART.piste.P.files) choisirFile(f); } else if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat && e.target.tagName !== 'BUTTON') { e.preventDefault(); if (KART.pause) pause(false); else if (KART.phase === 'menu') depart(); } });
  window.addEventListener('keyup', e => { if (tenus.delete(e.code)) maj(); }); window.addEventListener('blur', () => { tenus.clear(); maj(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && KART.on && (KART.phase === 'course' || KART.phase === 'compte')) pause(true); });
}

/* ---------- le choix ---------- */
const chip = (cle, v, t, actif) => { const on = String(v) === String(actif) ? ' class="on"' : ''; if (cle === 'couleur') return `<button data-v="${v}"${on} style="--c:${COULEURS[v][0]};--d:${COULEURS[v][1]}" aria-label="Couleur ${v + 1}"></button>`; return `<button data-v="${v}"${on}>${cle === 'style' ? `<canvas data-model="bolide:${v}/${kartSave().couleur}" data-size="76"></canvas>` : ''}${t}</button>`; };
const regle = (titre, cle, liste, actif) => `<div class="k-regle" data-cle="${cle}"><b>${titre}</b><span class="k-chips">${liste.map(([v, t]) => chip(cle, v, t, actif)).join('')}</span></div>`;
/* sous le nom d'un circuit : ce qu'il faut finir pour l'ouvrir, ou ce qu'on y a déjà fait. c : ses records ; o : il est ouvert */
function legende(C, c, o) {
  if (!o && !C.garage) return typo(`Finis d'abord ${C.poursuite ? `l'enquête « ${escHtml(CITY_DEFS[C.poursuite].label)} »` : `« ${escHtml(circuitDe(circuitAvant(C.id)).nom)} »`}`);
  if (!c || C.garage) return typo(escHtml(C.mot));
  const t = c.temps[kartSave().vitesse]; return `<span class="k-et">${'★'.repeat(c.etoiles)}${'☆'.repeat(3 - c.etoiles)}</span> ${[C.poursuite ? '' : rang(c.place), t && fmtTemps(t)].filter(Boolean).join(' • ')}`;
}
function dessinerMenu() {
  const R = kartSave(), pannes = enPanne().length; $('kCircuits').innerHTML = COUPES.map(U => `<section${U.garage ? ' class="garage"' : ''}><h3>${escHtml(U.nom)}${U.garage ? ` <span class="k-pannes${pannes ? '' : ' rien'}">${pannes ? combien(pannes) : 'rien à réparer'}</span>` : ''}</h3>${U.garage ? '<p>Répare ton kart : ici, seuls reviennent les calculs que tu as ratés.</p>' : ''}<div class="k-rangee">${U.circuits.map(circuitDe).map(C => { const c = R.circuits[C.id], o = circuitOuvert(C.id); return `<button class="k-carte${KART.C.id === C.id ? ' on' : ''}" data-id="${C.id}"${o ? '' : ' disabled'}>${dessinCircuit(C).svg}<b>${escHtml(C.nom)}</b><small>${legende(C, c, o)}</small></button>`; }).join('')}</div></section>`).join('');
  $('kReglages').innerHTML = regle('Calculs', 'niveau', NIVEAUX, R.niveau) + regle('Réponses à chaque porte', 'reponses', REPONSES.map(n => [n, n]), R.reponses) + regle('Vitesse', 'vitesse', VITESSES, R.vitesse) + regle('Aide à la conduite', 'aide', [[true, 'Oui'], [false, 'Non']], R.aide) + regle('Couleur', 'couleur', COULEURS.map((_, i) => [i, '']), R.couleur) + regle('Bolide', 'style', Object.entries(STYLES).map(([k, s]) => [k, s.nom.replace(/^L[ea] /, '').replace(/^./, m => m.toUpperCase())]), R.style);
  $('kCircuits').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { SFX.click(); chargerCircuit(b.dataset.id); dessinerMenu(); }));
  $('kReglages').querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { const q = b.closest('[data-cle]').dataset.cle, v = b.dataset.v; R[q] = q === 'aide' ? v === 'true' : q === 'couleur' || q === 'reponses' ? Number(v) : v; SFX.click(); saveGame(); dessinerMenu(); }));
  fillModels($('kReglages')); { const o = $('kCircuits').querySelector('.on'), L = o.parentElement; L.scrollLeft = o.offsetLeft - (L.clientWidth - o.clientWidth) / 2; }
}
/* d'office, le prochain circuit à découvrir */
const prochain = () => { const { circuits } = kartSave(); return (CIRCUITS.find(c => !c.garage && !c.poursuite && !circuits[c.id] && circuitOuvert(c.id)) || CIRCUITS[0]).id; };
function menu() { retourMenu(); $('kArret').classList.remove('show'); $('kFin').classList.remove('show'); $('kCourse').classList.remove('show'); $('kMenu').classList.add('show'); dessinerMenu(); $('kCircuits').querySelector('.on').scrollIntoView({ block: 'nearest' }); }
function depart() { $('kAutre').textContent = suite ? 'Arrêter la poursuite' : 'Changer de circuit'; for (const id of ['kMenu', 'kArret', 'kFin', 'kLecon']) $(id).classList.remove('show'); dernier = null; $('kCourse').classList.add('show'); partir(); }
function pause(on) { if (KART.phase !== 'course' && KART.phase !== 'compte') return; KART.pause = on; if (on) { couperMoteur(); KART.dir = 0; } else pauseMusique(); $('kArret').classList.toggle('show', on); }

/* on l'ouvre de l'accueil, du menu, du tableau de test ou de l'adresse (?mode=kart) ; id : un circuit, d'office */
export function openGrandPrix(id = null) {
  bati(); SFX.ensure(); $('homeModal').classList.remove('show'); document.body.classList.add('started'); 
  entrerGrandPrix(id || prochain(), () => { $('kart').hidden = true; renderProgress(); if (CFG.intro) openHome(); }); $('kart').hidden = false; $('kQuitter').hidden = CFG.mode === 'kart' && !CFG.intro; menu();   /* imposé par la page qui ouvre le jeu : on y reste */
}

/* Le voleur d'une enquête s'enfuit en kart (game/investigation.js). voleur : { nom, animal, col, col2 } ; fin : ce qui suit, quand il est pris ou qu'on abandonne */
export function openPoursuite(id, voleur, fin) {
  bati(); SFX.ensure(); document.body.classList.add('started'); suite = fin; KART.voleur = voleur;
  entrerGrandPrix(id, () => { const f = suite; suite = KART.voleur = null; $('kart').hidden = true; renderProgress(); f(); }); $('kart').hidden = false; depart();
}

/* pour les essais (debug/tableau.js) ; quoi : 'depart' ; 'tour', le dernier tour, ou le voleur tout près ; 'podium', une course déjà finie, sans une erreur ; 'erreurs', pareil, avec des calculs à réviser ; 'lecon', au garage, l'explication après une erreur */
export function essayerGrandPrix(id, quoi) {
  openGrandPrix(id); depart(); if (quoi === 'tour') { KART.compte = 0.1; if (KART.fuite) presquePris(); else for (const k of KART.karts) k.tour = TOURS - 1; }
  if (quoi === 'podium' || quoi === 'erreurs') { for (let n = 0; n < 9000 && KART.phase !== 'podium'; n++) { KART.auto = quoi === 'podium' || KART.rates.length > 2; stepGrandPrix(1 / 30); } KART.auto = null; }
  if (quoi === 'lecon') { KART.auto = false; for (let n = 0; n < 3000 && !KART.pause; n++) stepGrandPrix(1 / 30); KART.auto = null; }
}

/* ---------- pendant la course : ce qui change à l'écran ---------- */
const mettre = (id, txt) => { const e = $(id); if (e.textContent !== txt) e.textContent = txt; };
export function tickGrandPrix() {
  if (KART.phase === 'podium' && KART.bilan) { if (!$('kFin').classList.contains('show')) fin(); return; }
  const k = KART.moi, C = $('kCompte'); if (!k || KART.phase === 'menu') return; const n = Math.ceil(KART.compte), txt = KART.phase === 'compte' ? (n > 3 ? '' : String(n)) : KART.phase === 'course' && KART.t < 1 ? 'Partez !' : KART.phase === 'arrivee' ? (KART.garage ? 'Réparé !' : KART.fuite ? 'Attrapé !' : `${rang(k.place)} !`) : ''; if (C.textContent !== txt) { C.textContent = txt; C.classList.remove('pop'); void C.offsetWidth; if (txt) C.classList.add('pop'); }
  const G = KART.garage, F = KART.fuite; if (KART.lecon && KART.pause) montrerLecon(KART.lecon.q);
  mettre('kPlace', F ? `${Math.max(0, Math.round(F.ecart * METRES))} m` : G ? `${G.faits}/${G.total}` : rang(k.place)); mettre('kTour', F ? (F.ecart < 5 ? 'Tu y es presque !' : 'à rattraper') : G ? (G.faits > 1 ? 'réparés' : 'réparé') : k.tour >= TOURS ? 'Dernier tour !' : `Tour ${Math.max(1, k.tour)}/${TOURS}`); mettre('kOr', `${k.pieces}`);
  const q = KART.porte && KART.phase !== 'arrivee' && !KART.lecon ? KART.porte.q : null, cle = q && q.t + KART.poses; $('kCalcul').classList.toggle('vide', !q);
  if (q && cle !== dernier) { dernier = cle; $('kTexte').innerHTML = paint(typo(q.t)); $('kCalcul').style.setProperty('--n', Math.max(9, q.t.length)); $('kChoix').style.setProperty('--m', q.choix.length); $('kChoix').innerHTML = q.choix.map((c, i) => `<button data-f="${i}" style="--c:${FILES[i]}">${c}</button>`).join(''); $('kCalcul').classList.remove('pop'); void $('kCalcul').offsetWidth; $('kCalcul').classList.add('pop'); }
  const ici = kartSave().aide ? fileDe(KART.piste.P, k.vise) : fileDe(KART.piste.P, k.d); [...$('kChoix').children].forEach((b, i) => b.classList.toggle('on', ici === i));   /* la réponse vers laquelle on roule */
  $('kGeste').hidden = !fingers() || KART.phase !== 'course' || KART.t > 7 || !!KART.lecon;
  const f = KART.flash, e = $('kFlash'), t = f ? typo(f.txt) : KART.phase === 'course' && !KART.lecon && F && KART.t < 4 ? `Rattrape ${F.voleur.nom} !` : !Object.keys(kartSave().circuits).length && KART.t < 9 ? (fingers() ? 'Glisse ton doigt : le kart te suit !' : 'Les flèches ← et → changent de file.') : ''; if (e.textContent !== t) e.textContent = t; e.className = `k-flash${f ? (f.ok ? ' ok' : ' non') : t ? ' mot' : ''}`;
  mini();
}
function mini() {
  const cv = $('kMini'); if (!cv.checkVisibility()) return; const c = cv.getContext('2d'), { P } = dessinCircuit(KART.C), k = 240 / 66, X = p => (p.x - (-1)) * k, Y = p => (65 - p.y) * k; c.clearRect(0, 0, 240, 240); c.lineJoin = 'round';
  for (const [w, col] of [[15, 'rgba(15,23,42,0.75)'], [8, '#ffffff']]) { c.beginPath(); P.pts.forEach((p, i) => { if (i % 3 === 0) { if (i) c.lineTo(X(p), Y(p)); else c.moveTo(X(p), Y(p)); } }); c.closePath(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  for (const o of [...KART.karts].reverse()) { c.beginPath(); c.arc(X(o), Y(o), o.moi ? 13 : 8.5, 0, Math.PI * 2); c.fillStyle = o.col; c.fill(); c.strokeStyle = o.moi ? '#0f172a' : '#fff'; c.lineWidth = o.moi ? 5 : 2.5; c.stroke(); }
}

/* ---------- le garage ---------- */
/* une erreur : la course s'arrête, le temps de lire l'explication */
function montrerLecon(q) { if ($('kLecon').classList.contains('show')) return; couperMoteur(); KART.dir = 0; $('kLeconT').innerHTML = paint(typo(q.dit)); $('kLeconA').innerHTML = paint(typo(q.aide)); $('kLecon').classList.add('show'); }
const combien = n => (n > 1 ? `${n} calculs à réparer` : 'un calcul à réparer');
const auGarage = () => { const L = COUPES.find(U => U.garage).circuits; chargerCircuit(L[kartSave().garage.n % L.length]); depart(); };   /* un circuit différent à chaque visite */
function finGarage() {
  const B = KART.bilan, n = enPanne().length;
  $('kBilan').innerHTML = `<header><h2>${hail('Kart réparé ! Bravo, détective !')}</h2></header><div class="k-corps"><div class="k-revoir bien"><b>${B.repares.length > 1 ? `${B.repares.length} calculs réparés` : 'Un calcul réparé'} • +${B.xp} XP</b>${B.repares.map(q => `<span>${paint(typo(q.dit))}</span>`).join('')}</div>${n ? `<p class="k-temps">Il reste ${combien(n)}.</p>` : '<p class="k-temps">Plus rien à réparer !</p>'}</div>
    <footer><button class="pbtn${n ? '' : ' green'}" id="kFinAutre">Les circuits</button>${n ? '<button class="pbtn green" id="kFinGarage">Continuer</button>' : ''}</footer>`;
  const sortir = () => { if (!n) chargerCircuit(prochain()); menu(); };   /* tout est réparé : le garage ferme, on repart sur le Grand Prix */
  for (const [id, f] of [['kFinAutre', sortir], ['kFinGarage', auGarage]]) { const b = $(id); if (b) b.addEventListener('click', () => { SFX.click(); f(); }); } $('kCourse').classList.remove('show'); $('kFin').classList.add('show');
}

/* ---------- la fin d'une poursuite ---------- */
function finPoursuite() {
  const B = KART.bilan, F = KART.fuite, n = aReviser(B.rates).length, reste = n && !B.revu;
  $('kBilan').innerHTML = `<header><h2>${typo(hail(`${escHtml(F.voleur.nom)} est attrapé ! Bravo, détective !`))}</h2></header><div class="k-corps"><div class="k-et grand" aria-label="${B.etoiles} étoiles sur 3">${'★'.repeat(B.etoiles)}${'☆'.repeat(3 - B.etoiles)}</div>
    <p class="k-temps">${fmtTemps(B.temps)}${B.record ? (B.vieux ? ' : ton record est battu !' : '') : ` • ton record : ${fmtTemps(B.vieux)}`} • ${B.justes} ${B.justes > 1 ? 'calculs justes' : 'calcul juste'} sur ${B.poses} • +${B.xp} XP</p>
    ${!n ? '<div class="k-revoir bien"><b>Aucune erreur !</b></div>' : reste ? `<div class="k-revoir"><b>${n > 1 ? `${n} calculs à revoir` : 'Un calcul à revoir'}, puis tu repars !</b></div>` : `<div class="k-revoir bien"><b>Tu sais maintenant</b>${aReviser(B.rates).map(q => `<span>${paint(typo(q.dit))}</span>`).join('')}</div>`}</div>
    <footer>${reste ? '<button class="pbtn green k-go" id="kFinRevoir">Réviser</button>' : suite ? '<button class="pbtn green k-go" id="kFinSuite">Continuer l\'enquête</button>' : '<button class="pbtn" id="kFinAutre">Les circuits</button><button class="pbtn green" id="kFinEncore">Rejouer</button>'}</footer>`;
  const clic = (id, f) => { const b = $(id); if (b) b.addEventListener('click', () => { SFX.click(); f(); }); };
  clic('kFinRevoir', () => reviser($('kBilan'), B.rates, k => { Object.assign(B, { revu: true, xp: B.xp + k }); SAVE.xp = (SAVE.xp || 0) + k; saveGame(); BRUITS.partez(); fin(); }));
  clic('kFinSuite', sortirGrandPrix); clic('kFinAutre', menu); clic('kFinEncore', depart); $('kCourse').classList.remove('show'); $('kFin').classList.add('show');
}

/* ---------- l'arrivée ---------- */
/* le bilan ; s'il y a eu des erreurs, on les révise (ui/kart-revision.js) avant de repartir */
function fin() {
  if (KART.garage) { finGarage(); return; } if (KART.fuite) { finPoursuite(); return; } const B = KART.bilan, pannes = enPanne().length, apres = circuitApres(KART.C.id), suivant = apres && circuitOuvert(apres) ? circuitDe(apres) : null, n = aReviser(B.rates).length, reste = n && !B.revu;
  $('kBilan').innerHTML = `<header><h2>${hail(B.revu ? 'Révision réussie ! Bravo, détective !' : B.place === 1 ? 'Premier ! Bravo, détective !' : B.place <= 3 ? `${rang(B.place)}, sur le podium ! Bravo, détective !` : `${rang(B.place)} sur ${KART.karts.length}. Belle course !`)}</h2></header><div class="k-corps">
    <div class="k-et grand" aria-label="${B.etoiles.filter(Boolean).length} étoiles sur 3">${B.etoiles.map(e => (e ? '★' : '☆')).join('')}</div>
    ${B.revu ? '' : `<ul class="k-buts">${ETOILES.map((t, k) => `<li class="${B.etoiles[k] ? 'ok' : ''}">${t}${k === 2 ? ` : ${B.justes} sur ${B.poses}` : ''}</li>`).join('')}</ul>`}
    <p class="k-temps">${fmtTemps(B.temps)}${B.record ? (B.vieux ? ' : ton record est battu !' : '') : ` • ton record : ${fmtTemps(B.vieux)}`} • +${B.xp} XP</p>
    ${!n ? (pannes ? '' : '<div class="k-revoir bien"><b>Aucune erreur !</b></div>') : reste ? `<div class="k-revoir"><b>${n > 1 ? `${n} calculs à revoir` : 'Un calcul à revoir'}, puis tu repars !</b></div>` : `<div class="k-revoir bien"><b>Tu sais maintenant</b>${aReviser(B.rates).map(q => `<span>${paint(typo(q.dit))}</span>`).join('')}</div>`}
    ${pannes && !reste ? `<button class="pbtn k-versgarage" id="kFinGarage">Au garage : ${combien(pannes)}</button>` : ''}
    ${B.ouvre ? `<p class="k-ouvre">Nouveau circuit : ${escHtml(B.ouvre.nom)} !</p>` : ''}</div>
    <footer>${reste ? '<button class="pbtn green k-go" id="kFinRevoir">Réviser</button>' : `<button class="pbtn" id="kFinAutre">Les circuits</button><button class="pbtn${suivant ? '' : ' green'}" id="kFinEncore">Rejouer</button>${suivant ? '<button class="pbtn green" id="kFinSuivant">Circuit suivant</button>' : ''}`}</footer>`;
  const clic = (id, f) => { const b = $(id); if (b) b.addEventListener('click', () => { SFX.click(); f(); }); };
  clic('kFinRevoir', () => reviser($('kBilan'), B.rates, k => { Object.assign(B, { revu: true, xp: B.xp + k }); SAVE.xp = (SAVE.xp || 0) + k; saveGame(); BRUITS.partez(); fin(); }));
  clic('kFinAutre', menu); clic('kFinGarage', auGarage); clic('kFinEncore', depart); clic('kFinSuivant', () => { chargerCircuit(suivant.id); depart(); }); $('kCourse').classList.remove('show'); $('kFin').classList.add('show');
}
