/* « Invente ton enquête » à l'écran (game/invente.js) : la liste des enquêtes, le choix du monde et de l'objet volé, puis, pour chaque indice caché, trois petites questions (qui, comment dire les deux nombres, que dit-il), et l'envoi à quelqu'un.
   On cache un indice en se promenant : la bulle du jeu montre où l'on est et porte le bouton « Cacher un indice ici » (inventeGoal, lu par game/objectif.js). */
import { CITY_DEFS } from '../cities/index.js';
import { $, escHtml } from '../core/dom.js';
import { qrSvg } from '../core/qr.js';
import { fmtCoord, typo } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { setMode } from '../game/express.js';
import { ATELIER, auteurDe, aVoleur, deCode, enFamille, entrerPerso, idees, lienDe, MAX_MOTS, MAX_PAS, mesEnquetes, MIN_PAS, MONDES_PERSO, nomHasard, nouvelle, OBJETS, phrases, pointIci, quitterPerso, ranger, recevoir, recues, refusPoint, retirer, supprimer, TEMOINS, titreDe, valeurDe, versQuete, VOLEURS } from '../game/invente.js';
import { prog, saveGame } from '../game/save.js';
import { openDlg } from './dialog.js';
import { openHome } from './hud.js';
import { paint, paintClue } from './paint.js';
import { toast } from './toast.js';
import { fillModels } from './vitrine.js';

/* vue : ce que montre le panneau ; p : l'indice en cours ; neuf : il vient d'être caché ; e : l'enquête regardée ; calc : les touches du calcul qu'on tape ; axe : 'dx' ou 'dy' ; props : ce que le jeu propose ; oter : l'enquête qu'on s'apprête à effacer */
const V = { vue: 'liste', e: null, p: null, neuf: false, voleur: false, calc: null, msg: '', props: {}, monde: null, oter: null };
export const inventeOpen = () => $('inventeModal').classList.contains('show');
const ouvrir = vue => { Object.assign(V, { vue, msg: '', calc: null }); render(); $('inventeModal').classList.add('show'); $('inventeBody').scrollTop = 0; };
const fermer = () => { $('inventeModal').classList.remove('show'); };
const s = n => (n > 1 ? 's' : ''), indices = e => { const n = e.pas.length - (aVoleur(e) ? 1 : 0); return `${n || 'aucun'} indice${s(n)}`; };

/* de l'accueil ou du menu */
export function openInvente() { V.oter = null; ouvrir(mesEnquetes().length || recues().length || enFamille().length ? 'liste' : 'mondes'); }
/* un lien ou un code reçu ; rend faux s'il n'est pas bon */
export function openRecue(code) { const e = deCode(code); if (!e) return false; V.e = recevoir(e); ouvrir('invitation'); return true; }

function jouer(e) { fermer(); for (const id of ['homeModal', 'profilModal']) $(id).classList.remove('show'); document.body.classList.add('started'); setMode('story'); entrerPerso('joue', e); }
function fabriquer(e) { fermer(); $('homeModal').classList.remove('show'); document.body.classList.add('started'); setMode('story'); entrerPerso('edit', e); }

/* ---------- la bulle ---------- */
/* pendant qu'on fabrique : une phrase, un gros bouton */
export function inventeGoal() {
  const e = ATELIER.e, n = e.pas.length, plein = n >= MAX_PAS - (aVoleur(e) ? 0 : 1), fini = e.fini, ici = pointIci(), non = refusPoint(ici), k = aVoleur(e) ? n : n + 1;
  const cacher = voleur => () => { SFX.click(); const r = refusPoint(pointIci()); if (r) { toast(r, 'warn'); return; } const [x, y] = pointIci(); Object.assign(V, { p: { x, y, dx: fmtCoord(x), dy: fmtCoord(y), qui: voleur ? { kind: VOLEURS[0][0], col: VOLEURS[0][1], nom: nomHasard() } : null, dit: '' }, neuf: true, voleur, props: {} }); ouvrir('qui'); };
  const point = `(${fmtCoord(ici[0])} ; ${fmtCoord(ici[1])})`, base = { key: 'invente' + e.id + n, title: titreDe(e), hint: '', free: true, me: true, sub: non || `Tu es au point ${point}.` };
  const actes = [{ label: 'Voir mes indices', fn: () => { SFX.click(); ouvrir('pas'); } }];
  if (fini) return { ...base, text: 'Ton enquête est prête !', btn: 'La faire jouer', fn: () => { SFX.click(); V.e = e; ouvrir('fin'); }, acts: [...(plein ? [] : [{ label: 'Ajouter un indice ici', fn: cacher(false) }]), ...actes] };
  if (n + 1 >= MIN_PAS && !aVoleur(e)) return { ...base, text: plein ? 'Il ne reste qu\'à cacher le voleur. Où est-il ?' : `Encore un indice, ou le voleur ? Va à un endroit, puis choisis.`, btn: 'Cacher le voleur ici', fn: cacher(true), acts: [...(plein ? [] : [{ label: `Cacher l'indice ${k} ici`, fn: cacher(false) }]), ...actes] };
  return { ...base, text: n ? `Et l'indice ${k} ? Va à un autre endroit.` : 'Promène-toi, et choisis où cacher ton premier indice.', btn: 'Cacher un indice ici', fn: cacher(false), acts: n ? actes : [] };
}
/* quand on a fini de jouer une enquête inventée */
export function persoFini() { const e = ATELIER.e; return { key: 'persofin' + e.id, title: titreDe(e), text: `Enquête résolue ! Tu as retrouvé ${e.objet}.`, hint: '', free: true, btn: 'Invente la tienne', fn: () => { SFX.click(); openInvente(); }, acts: [{ label: 'Rejouer', fn: () => { SFX.click(); jouer(e); } }, { label: 'Retour à l\'accueil', fn: () => { SFX.click(); quitterPerso(); openHome(); } }] }; }
/* le voleur est trouvé : ce que dit la dernière fenêtre */
export function finPerso(dernier) {
  const e = ATELIER.e, L = prog('perso').stars, n = L.reduce((a, b) => a + b, 0); e.jouee = (e.jouee || 0) + 1; saveGame(); SFX.ok();
  openDlg([{ who: `🏆 ${titreDe(e)}`, tale: dernier || '', text: `Bravo, détective ! Tu as retrouvé ${e.objet}.\n${n} étoile${s(n)} sur ${3 * L.length}. Enquête inventée par ${auteurDe(e)}.`, buttons: [{ label: 'Rejouer', cls: '', fn: () => jouer(e) }, { label: 'Continuer', cls: 'green', fn: () => ouvrir('liste') }] }]);
}

/* ---------- les vues ---------- */
const bouton = (a, t, o = '') => `<button class="pbtn ${o}" data-a="${a}">${t}</button>`, note = t => `<p class="inv-note">${typo(t)}</p>`;
const carte = (e, liste) => { const d = CITY_DEFS[e.monde], i = liste.indexOf(e), k = liste === mesEnquetes() ? 'm' : liste === recues() ? 'r' : 'f', ref = `data-l="${k}" data-i="${i}"`;
  return `<div class="inv-carte"><i>${d.icon}</i><div><b>${escHtml(typo(titreDe(e)))}</b><small>${escHtml(`${d.label} • ${indices(e)}${k === 'm' ? '' : ` • par ${auteurDe(e)}`}`)}</small></div>
    <span>${V.oter === e ? `<button class="pbtn" data-a="garder">Garder</button><button class="pbtn inv-non" data-a="effacer" ${ref}>Effacer</button>` : `${e.fini ? `<button class="pbtn green" data-a="jouer" ${ref}>Jouer</button>` : `<button class="pbtn green" data-a="fabriquer" ${ref}>Continuer</button>`}${e.fini && k !== 'r' ? `<button class="pbtn" data-a="partager" ${ref}>Envoyer</button>` : ''}${k === 'm' && e.fini ? `<button class="pbtn" data-a="fabriquer" ${ref}>Modifier</button>` : ''}${k === 'f' ? '' : `<button class="pbtn" data-a="oter" ${ref} aria-label="Effacer">🗑</button>`}`}</span></div>`; };
const VUES = {
  liste() {
    const M = mesEnquetes(), R = recues(), K = enFamille(), bloc = (t, L) => (L.length ? `<h3 class="inv-titre">${t}</h3>${L.map(e => carte(e, L)).join('')}` : ''); V.famille = K;
    return `<div class="inv-actes">${bouton('nouvelle', 'Nouvelle enquête', 'green')}${bouton('code', 'J\'ai reçu un code')}</div>${bloc('Mes enquêtes', M)}${bloc('Reçues', R)}${bloc('Dans la famille', K)}`;
  },
  mondes: () => note('Où se passe ton enquête ?') + `<div class="inv-grille">${MONDES_PERSO.map(id => `<button data-a="monde" data-v="${id}"><i>${CITY_DEFS[id].icon}</i><b>${CITY_DEFS[id].label}</b></button>`).join('')}</div>`,
  objet: () => note('Qu\'est-ce qui a été volé ?') + `<div class="inv-grille">${OBJETS.map(([ic, t], i) => `<button data-a="objet" data-v="${i}"><i>${ic}</i><b>${typo(t)}</b></button>`).join('')}</div>`,
  qui: () => (V.voleur ? note(`Qui est le voleur, au point ${pointDe()} ?`) + `<div class="inv-grille gens">${VOLEURS.map(([k, c], i) => `<button data-a="voleur" data-v="${i}"${V.p.qui.kind === k && V.p.qui.col === c ? ' class="on"' : ''}><canvas data-model="bete:${k}/${c}" data-size="76"></canvas></button>`).join('')}</div>
      <label class="inv-champ">Son nom<input id="invNom" maxlength="24" value="${escHtml(V.p.qui.nom)}"></label><div class="inv-actes">${bouton('nomOk', 'Continuer', 'green')}</div>`
    : note(`Qui attend le détective, au point ${pointDe()} ?`) + `<div class="inv-grille gens">${TEMOINS.map(([k, t]) => `<button data-a="temoin" data-v="${k}"${V.p.qui === k ? ' class="on"' : ''}><canvas data-model="gens:${k}" data-size="76"></canvas><b>${typo(t)}</b></button>`).join('')}</div>`),
  dx: () => nombre('dx'), dy: () => nombre('dy'),
  dit() {
    V.props.dit ||= phrases(V.voleur);
    return `<div class="inv-apercu">${paintClue(etape().clue)}</div>${note(V.voleur ? 'Que dit le voleur quand on le trouve ?' : 'Que raconte-t-il au détective ?')}<div class="inv-choix">${V.props.dit.map((t, i) => `<button data-a="dit" data-v="${i}"${V.p.dit === t ? ' class="on"' : ''}>« ${typo(t)} »</button>`).join('')}</div>
      <label class="inv-champ">Ou écris ta phrase<input id="invDit" maxlength="${MAX_MOTS}" value="${escHtml(V.props.dit.includes(V.p.dit) ? '' : V.p.dit)}"></label><div class="inv-actes">${bouton('ditOk', 'C\'est bon', 'green')}</div>`;
  },
  pas: () => { const e = ATELIER.e, Q = versQuete(e).steps; return note(Q.length ? 'Touche un indice pour le changer.' : 'Tu n\'as pas encore caché d\'indice.') + `<ol class="inv-pas">${Q.map((st, i) => `<li><button data-a="revoir" data-v="${i}">${paint(typo(st.clue))}<small>${escHtml(typo(st.found))}</small></button><button class="pbtn" data-a="retirer" data-v="${i}" aria-label="Retirer">🗑</button></li>`).join('')}</ol><div class="inv-actes">${bouton('retour', 'Continuer', 'green')}</div>`; },
  fin: () => `<div class="inv-bravo">🎉</div>${note(`« ${titreDe(V.e)} » est prête : ${indices(V.e)}, et un voleur bien caché.`)}<div class="inv-actes">${bouton('essayer', 'L\'essayer')}${bouton('envoyer', 'L\'envoyer', 'green')}</div>${note('Les autres joueurs de cet appareil la trouvent dans « Invente ton enquête ».')}`,
  partage: () => { const l = lienDe(V.e); return `<div class="inv-deux"><div class="inv-qr">${qrSvg(l)}</div><div>${note('On scanne ce dessin avec un téléphone, ou on ouvre le lien : l\'enquête démarre.')}<div class="inv-actes">${bouton('copier', 'Copier le lien')}${bouton('envoyerLien', 'Envoyer', 'green')}</div><textarea class="inv-lien" id="invLien" readonly rows="2">${escHtml(l)}</textarea></div></div>`; },
  code: () => note('Colle ici le lien ou le code que l\'on t\'a envoyé.') + `<textarea class="inv-lien" id="invCode" rows="3"></textarea><p class="inv-msg">${V.msg}</p><div class="inv-actes">${bouton('codeOk', 'Ouvrir', 'green')}</div>`,
  invitation: () => `<div class="inv-bravo">${CITY_DEFS[V.e.monde].icon}</div><p class="inv-note grand">${escHtml(typo(titreDe(V.e)))}</p>${note(`Une enquête inventée par ${escHtml(auteurDe(V.e))} : ${indices(V.e)} à suivre, et un voleur à trouver. Lieu : ${CITY_DEFS[V.e.monde].label}.`)}<div class="inv-actes">${bouton('jouerRecue', 'Jouer', 'green')}</div>`
};
const TITRES = { mondes: 'Nouvelle enquête', objet: 'Nouvelle enquête', pas: 'Mes indices', fin: 'Ton enquête', partage: 'L\'envoyer', code: 'Un code reçu', invitation: 'Une enquête pour toi' };
const pointDe = () => `<b>(<span class="g-x">${fmtCoord(V.p.x)}</span> ; <span class="g-y">${fmtCoord(V.p.y)}</span>)</b>`;
const etape = () => versQuete({ ...ATELIER.e, pas: [V.voleur ? V.p : { ...V.p, qui: V.p.qui || TEMOINS[0][0] }] }).steps[0];
/* comment dire l'abscisse, ou l'ordonnée : le nombre, une idée du jeu, ou un calcul à soi, vérifié */
/* les touches tapées, écrites comme en classe : un signe entre deux nombres a ses espaces ; devant un nombre, il s'y colle */
const ecrit = K => K.reduce((t, k) => t + (/[+−×÷]/.test(k) && /[\d)]$/.test(t) ? ` ${k} ` : k), '');
const TOUCHES = ['1', '2', '3', '+', '(', '4', '5', '6', '−', ')', '7', '8', '9', '×', '⌫', ',', '0', '÷', 'OK'];
function nombre(axe) {
  const n = axe === 'dx' ? V.p.x : V.p.y, mot = axe === 'dx' ? 'l\'abscisse' : 'l\'ordonnée', cls = axe === 'dx' ? 'g-x' : 'g-y', dit = V.p[axe]; V.props[axe] ||= idees(n);
  if (V.calc !== null) return `<div class="inv-deux"><div><p class="inv-note">Invente un calcul qui fait <b class="${cls}">${fmtCoord(n)}</b>.</p><div class="inv-ecran">${typo(ecrit(V.calc)) || '&nbsp;'}</div><p class="inv-msg">${typo(V.msg)}</p></div><div class="inv-touches">${TOUCHES.map(k => `<button class="num-key${k === 'OK' ? ' ok' : ''}" data-a="touche" data-v="${k}"${k === '⌫' ? ' aria-label="Effacer"' : ''}>${k}</button>`).join('')}</div></div>`;
  return `<p class="inv-note">Comment dire ${mot}, <b class="${cls}">${fmtCoord(n)}</b> ?</p><div class="inv-choix nombres">${[fmtCoord(n), ...V.props[axe]].map((t, i) => `<button data-a="dire" data-v="${i}"${dit === t ? ' class="on"' : ''}>${typo(t)}${i ? '' : '<small>le nombre, sans calcul</small>'}</button>`).join('')}${V.props[axe].includes(dit) || dit === fmtCoord(n) ? '' : `<button class="on" data-a="direMien">${typo(dit)}<small>ton calcul</small></button>`}</div>
    <div class="inv-actes">${bouton('autres', 'D\'autres idées')}${bouton('mien', 'J\'invente mon calcul', 'green')}</div>`;
}
const ARRIERE = { mondes: 'liste', objet: 'mondes', dx: 'qui', dy: 'dx', dit: 'dy', partage: 'liste', code: 'liste' };
function render() {
  $('inventeTitre').textContent = TITRES[V.vue] || (['qui', 'dx', 'dy', 'dit'].includes(V.vue) ? (V.voleur ? 'Le voleur' : `L'indice ${(i => (i < 0 ? ATELIER.e.pas.length + (aVoleur(ATELIER.e) ? 0 : 1) : i + 1))(ATELIER.e.pas.indexOf(V.p))}`) : 'Invente ton enquête');
  $('inventeBody').innerHTML = VUES[V.vue](); $('btnInventeBack').style.display = ARRIERE[V.vue] || V.calc !== null ? '' : 'none'; fillModels($('inventeBody'));
}

/* ---------- les gestes ---------- */
const trouve = t => ({ m: mesEnquetes(), r: recues(), f: V.famille })[t.dataset.l][+t.dataset.i];
const texte = id => $(id).value.replace(/[<>&"`\\]/g, '').replace(/\s+/g, ' ').trim();
function finirPas() { const p = V.p, neuf = V.neuf; ranger(ATELIER.e, p); fermer(); entrerPerso('edit', ATELIER.e, true); SFX.ok(); if (neuf) toast(V.voleur ? 'Le voleur est caché !' : 'L\'indice est caché !', 'ok'); }
function taper(k) {
  const n = V.vue === 'dx' ? V.p.x : V.p.y; V.msg = '';
  if (k === '⌫') V.calc.pop();
  else if (k === 'OK') {
    const t = ecrit(V.calc).trim(), v = valeurDe(t); if (!/[+−×÷]/.test(t.replace(/^−/, ''))) { V.msg = 'Il faut un calcul : avec +, −, × ou ÷.'; SFX.warn(); } else if (Number.isNaN(v)) { V.msg = 'Ce calcul n\'est pas fini, ou il est mal écrit.'; SFX.warn(); }
    else if (Math.abs(v - n) > 1e-9) { V.msg = `Ton calcul fait ${fmtCoord(Math.round(v * 1000) / 1000)}. Il faut ${fmtCoord(n)}.`; SFX.warn(); } else { V.p[V.vue] = t; V.calc = null; SFX.ok(); ouvrir(V.vue === 'dx' ? 'dy' : 'dit'); return; }
  } else if (ecrit(V.calc).length < 20) V.calc.push(k);
  render();
}
const suite = axe => { V.calc = null; ouvrir(axe === 'dx' ? 'dy' : 'dit'); };
async function envoyer(lien) {
  const texteLien = `Une enquête inventée par ${auteurDe(V.e)}, à jouer dans IsoMacro : ${lien}`; if (window.IsoApp && window.IsoApp.share) { window.IsoApp.share(texteLien); return; }
  if (navigator.share) { try { await navigator.share({ title: titreDe(V.e), text: texteLien }); return; } catch (e) { if (e.name === 'AbortError') return; } } copier();
}
async function copier() { const z = $('invLien'); try { await navigator.clipboard.writeText(z.value); toast('Lien copié : colle-le dans un message.', 'ok'); } catch (e) { z.focus(); z.select(); toast('Le lien est sélectionné : copie-le.', 'warn'); } }
const GESTES = {
  nouvelle: () => ouvrir('mondes'), code: () => ouvrir('code'), monde: t => { V.monde = t.dataset.v; ouvrir('objet'); }, objet: t => fabriquer(nouvelle(V.monde, OBJETS[+t.dataset.v][1])),
  jouer: t => jouer(trouve(t)), fabriquer: t => fabriquer(trouve(t)), partager: t => { V.e = trouve(t); ouvrir('partage'); }, oter: t => { V.oter = trouve(t); render(); }, garder: () => { V.oter = null; render(); }, effacer: t => { const e = trouve(t); V.oter = null; supprimer(e); if (ATELIER.e === e) quitterPerso(); render(); },
  temoin: t => { V.p.qui = t.dataset.v; ouvrir('dx'); }, voleur: t => { const [k, c] = VOLEURS[+t.dataset.v]; V.p.qui = { kind: k, col: c, nom: texte('invNom') || V.p.qui.nom }; render(); }, nomOk: () => { V.p.qui.nom = texte('invNom') || nomHasard(); ouvrir('dx'); },
  dire: t => { const n = V.vue === 'dx' ? V.p.x : V.p.y; V.p[V.vue] = [fmtCoord(n), ...V.props[V.vue]][+t.dataset.v]; suite(V.vue); }, direMien: () => suite(V.vue), autres: () => { V.props[V.vue] = null; render(); }, mien: () => { V.calc = []; V.msg = ''; render(); }, touche: t => taper(t.dataset.v),
  dit: t => { V.p.dit = V.props.dit[+t.dataset.v]; finirPas(); }, ditOk: () => { V.p.dit = texte('invDit') || V.p.dit || V.props.dit[0]; finirPas(); },
  revoir: t => { const p = ATELIER.e.pas[+t.dataset.v]; Object.assign(V, { p, neuf: false, voleur: typeof p.qui === 'object', props: {} }); ouvrir('qui'); }, retirer: t => { retirer(ATELIER.e, ATELIER.e.pas[+t.dataset.v]); entrerPerso('edit', ATELIER.e, true); render(); }, retour: fermer,
  essayer: () => jouer(V.e), envoyer: () => ouvrir('partage'), copier, envoyerLien: () => envoyer(lienDe(V.e)), codeOk: () => { if (!openRecue($('invCode').value)) { V.msg = 'Ce code n\'est pas complet. Copie-le en entier.'; SFX.warn(); render(); } }, jouerRecue: () => jouer(V.e)
};
export function bindInvente() {
  $('inventeBody').addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t) return; if (t.dataset.a !== 'touche' || t.dataset.v !== 'OK') SFX.click(); GESTES[t.dataset.a](t); });
  $('btnInventeBack').addEventListener('click', () => { SFX.click(); if (V.calc !== null) { V.calc = null; render(); } else ouvrir(ARRIERE[V.vue]); });
  $('btnCloseInvente').addEventListener('click', () => { SFX.click(); fermer(); });
  $('btnInventeMenu').addEventListener('click', () => { SFX.click(); openInvente(); });
}
export function inventeKey(e) {
  if (e.key === 'Escape') { fermer(); return; } if (V.calc === null || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const k = { '-': '−', '*': '×', '/': '÷', Backspace: '⌫', Enter: 'OK', '.': ',' }[e.key] || e.key; if (TOUCHES.includes(k)) { e.preventDefault(); taper(k); }
}
