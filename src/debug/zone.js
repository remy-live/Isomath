/* La zone de debug : un panneau posé à côté du jeu (en bas sur un petit écran), jamais dessus. Pour l'enseignant et les essais ; un élève ne la voit pas.
   Ouverture : ?debug=1 dans l'adresse, Ctrl+Maj+D, ou cinq appuis sur le numéro de version (en bas de « Aide et touches »), pour l'appli Android.
   En haut, le monde : précédent, suivant, recherche. Dessous, cinq onglets : l'enquête (et son PDF), les objets, le plan, jouer, les réglages. */
import { CITY_DEFS, QUESTS } from '../cities/index.js';
import { $ } from '../core/dom.js';
import { ongletEnquete } from './enquete.js';
import { ongletJouer, ongletReglages } from './jouer.js';
import { ongletObjets } from './objets.js';
import { allerMonde, bouton, elt, mondeVoisin, numeroDe, ZONE } from './outils.js';
import { ongletPlan, tickPlanZone } from './plan.js';
import { arreterIndex, chercher, indexer, indexFini, ligneMonde } from './recherche.js';
import { bindTestTable } from './tableau.js';
import { ADV } from '../game/adventure.js';
import { CFG } from '../game/config.js';
import { fmtPt } from '../game/coords.js';
import { refreshLife } from '../game/etages.js';
import { EXPRESS } from '../game/express.js';
import { VERSION } from '../game/remarks.js';
import { prog } from '../game/save.js';
import { S, TELE } from '../game/state.js';
import { W } from '../game/world.js';
import { renderProgress } from '../ui/hud.js';

const ONGLETS = { enquete: ['Enquête', ongletEnquete], objets: ['Objets', ongletObjets], plan: ['Plan', ongletPlan], jouer: ['Jouer', ongletJouer], reglages: ['Réglages', ongletReglages] };
const CLE = 'isomacro.zone', LARGE = 900, VU = { cle: '', monde: '', cherche: false, demande: '', ouverte: false, t: 0 };   /* LARGE : au-dessous, le panneau passe en bas de l'écran */
try { const g = JSON.parse(localStorage.getItem(CLE)) || {}; for (const k of ['onglet', 'reponses', 'repliee', 'large']) if (g[k] !== undefined) ZONE[k] = g[k]; } catch (e) { /* stockage indisponible : la zone comme au premier jour */ }
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify({ onglet: ZONE.onglet, reponses: ZONE.reponses, repliee: ZONE.repliee, large: ZONE.large })); } catch (e) { /* idem */ } };

/* à côté du jeu, ou réduite à une barre sous lui ; dans ce cas, le contenu se déplie par-dessus (ouverte) */
const cote = () => window.innerWidth >= LARGE && !ZONE.repliee;
function placer() {
  const c = ZONE.on && cote(), b = ZONE.on && !c; if (c) VU.ouverte = false; document.body.classList.toggle('zone-cote', c); document.body.classList.toggle('zone-barre', b);
  ZONE.large = Math.round(Math.max(340, Math.min(window.innerWidth * 0.62, ZONE.large))); document.body.style.setProperty('--zone', `${ZONE.large}px`); $('zone').classList.toggle('ouverte', c || VU.ouverte); $('zone').hidden = !ZONE.on;
}

const cleDe = () => [W.id, W.floor, EXPRESS.mode, EXPRESS.mode === 'story' ? prog(W.id).step : ADV.i].join('/');
function rendre() {
  if (!ZONE.on || !W.C) return;   /* ouverte par l'adresse, la zone attend que le premier monde soit chargé */
  VU.cle = cleDe(); garder(); const c = CITY_DEFS[W.id], corps = $('zCorps'), haut = VU.monde === `${W.id}/${ZONE.onglet}` ? corps.scrollTop : 0, ouverts = haut ? [...corps.querySelectorAll('details')].map(d => d.open) : []; VU.monde = `${W.id}/${ZONE.onglet}`;
  $('zNom').textContent = c.label; $('zNumero').textContent = numeroDe(W.id); $('zTitre').textContent = QUESTS[W.id].title || c.meta || '';
  document.querySelectorAll('#zOnglets button').forEach(b => { const o = b.dataset.o === ZONE.onglet; b.classList.toggle('on', o); b.setAttribute('aria-selected', o); });
  $('zRecherche').hidden = !VU.cherche; $('zOnglets').hidden = corps.hidden = VU.cherche; $('zMonde').setAttribute('aria-expanded', VU.cherche); $('zReplier').textContent = cote() ? 'Replier' : VU.ouverte ? 'Le jeu' : 'Ouvrir';
  corps.className = 'z-corps'; corps.replaceChildren(); ONGLETS[ZONE.onglet][1](corps);
  if (haut) { const D = [...corps.querySelectorAll('details')]; if (D.length === ouverts.length) D.forEach((d, i) => { d.open = d.open || ouverts[i]; }); } corps.scrollTop = haut;
}
ZONE.rendre = rendre;
ZONE.montrerJeu = () => { if (!cote() && VU.ouverte) { VU.ouverte = false; placer(); rendre(); } };

/* ---------- la recherche ---------- */
function resultats() {
  const L = $('zListe'), l = chercher(VU.demande), haut = L.scrollTop; L.replaceChildren(...l.map(r => ligneMonde(r, W.id, id => { chercherMonde(false); allerMonde(id); ZONE.montrerJeu(); })));
  $('zCombien').textContent = VU.demande.trim() ? `${l.length} monde${l.length > 1 ? 's' : ''}${indexFini() < 1 ? ', recherche dans les objets…' : ''}` : 'Un nom, un niveau, une notion ou un objet : « 4e », « milieu », « piano »…'; L.scrollTop = haut;
}
function chercherMonde(on) {
  VU.cherche = on; if (on && !cote()) { if (window.innerWidth >= LARGE) ZONE.repliee = false; else VU.ouverte = true; } placer(); rendre(); if (!on) { arreterIndex(); return; }
  VU.demande = ''; $('zDemande').value = ''; resultats(); $('zListe').querySelector('.ici')?.scrollIntoView({ block: 'center' }); if (window.matchMedia('(pointer: fine)').matches) $('zDemande').focus(); indexer(() => { if (VU.demande.trim() || indexFini() === 1) resultats(); });
}

/* sur un grand écran : à côté du jeu, ou réduite à sa barre ; sur un petit : dépliée par-dessus, ou réduite */
function basculer() { if (window.innerWidth >= LARGE) ZONE.repliee = !ZONE.repliee; else VU.ouverte = !VU.ouverte; if (!cote() && !VU.ouverte) VU.cherche = false; placer(); rendre(); }

function batir() {
  const Z = $('zone'); if (Z.firstChild) return;
  const tirette = elt('div', { className: 'z-tirette', title: 'Tirer pour élargir' });
  Z.append(tirette, elt('header', { className: 'z-tete' }, bouton('◀', () => mondeVoisin(-1), { className: 'z-btn z-va', ariaLabel: 'Monde précédent', title: 'Monde précédent (Page préc.)' }),
    elt('button', { type: 'button', id: 'zMonde', className: 'z-choix-monde', title: 'Chercher un monde', onclick: () => chercherMonde(!VU.cherche) }, elt('small', { id: 'zNumero' }), elt('b', { id: 'zNom' }), elt('small', { id: 'zTitre' })), bouton('▶', () => mondeVoisin(1), { className: 'z-btn z-va', ariaLabel: 'Monde suivant', title: 'Monde suivant (Page suiv.)' }), bouton('', basculer, { id: 'zReplier' })),
  elt('div', { className: 'z-recherche', id: 'zRecherche', hidden: true }, elt('input', { type: 'search', id: 'zDemande', className: 'z-champ', placeholder: 'Chercher un monde', autocomplete: 'off', oninput: e => { VU.demande = e.target.value; resultats(); }, onkeydown: e => { e.stopPropagation(); if (e.key === 'Enter') $('zListe').querySelector('button')?.click(); else if (e.key === 'Escape') chercherMonde(false); } }), elt('p', { className: 'z-meta', id: 'zCombien' }), elt('div', { className: 'z-liste-mondes', id: 'zListe' })),
  elt('nav', { className: 'z-onglets', id: 'zOnglets', role: 'tablist' }, ...Object.entries(ONGLETS).map(([k, [t]]) => { const b = bouton(t, () => { ZONE.onglet = k; rendre(); $('zCorps').scrollTop = 0; }, { className: '' }); b.dataset.o = k; b.setAttribute('role', 'tab'); return b; })),
  elt('div', { className: 'z-corps', id: 'zCorps' }),
  elt('footer', { className: 'z-pied' }, elt('span', { id: 'zOu' }), bouton('Fermer la zone', () => toggleDebug(false))));
  Z.addEventListener('click', e => { if (e.detail) e.target.closest('button')?.blur(); });   /* cliqué à la souris, un bouton rend le clavier au jeu */
  let tire = false; tirette.addEventListener('pointerdown', e => { tire = true; tirette.setPointerCapture(e.pointerId); e.preventDefault(); }); tirette.addEventListener('pointermove', e => { if (tire) { ZONE.large = window.innerWidth - e.clientX; placer(); } }); for (const t of ['pointerup', 'pointercancel']) tirette.addEventListener(t, () => { tire = false; garder(); });
}

export function toggleDebug(force) {
  ZONE.on = force ?? !ZONE.on; S.debug = ZONE.on; batir(); placer(); renderProgress(); refreshLife();   /* ouverte, le debug passe avant les règles du jeu (vue « Dans ses pas » libre, toute la vie de la ville) */
  if (ZONE.on) rendre(); else { arreterIndex(); VU.cherche = VU.ouverte = false; }
}

/* appelé à chaque image : les panneaux suivent le jeu (monde, étage, étape), et le pied dit où l'on est */
export function updateDebug() {
  if (!ZONE.on) return;
  if (VU.cle !== cleDe()) rendre();
  const t = performance.now(); if (t - VU.t < 100) return; VU.t = t; const ou = `${fmtPt(W.player.x, W.player.y)}${W.floors ? ` étage ${String(W.floor).replace('-', '−')}` : ''} · ${TELE.fps} img/s`; if ($('zOu').textContent !== ou) $('zOu').textContent = ou; if (ZONE.onglet === 'plan') tickPlanZone();
}

export function bindDebug() {
  window.addEventListener('keydown', e => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyD') { e.preventDefault(); toggleDebug(); return; }
    if (ZONE.on && (e.code === 'PageUp' || e.code === 'PageDown')) { e.preventDefault(); e.stopImmediatePropagation(); mondeVoisin(e.code === 'PageDown' ? 1 : -1); }   /* dans le jeu seul, ces touches inclinent la vue */
  });
  window.addEventListener('resize', () => { if (ZONE.on) { placer(); rendre(); } }); bindTestTable();
  let n = 0, t = 0; $('numVersion').textContent = `IsoMacro ${VERSION}`; $('numVersion').addEventListener('click', () => { const m = performance.now(); n = m - t < 900 ? n + 1 : 1; t = m; if (n >= 5) { n = 0; $('helpModal').classList.remove('show'); toggleDebug(true); } });
  if (CFG.debug) toggleDebug(true);
}
