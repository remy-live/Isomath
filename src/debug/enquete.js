/* L'onglet « Enquête » : l'histoire du monde affiché, étape par étape, avec les réponses, les aides et les questions ; d'ici on joue une étape, on va voir son point, on l'emporte en PDF ou en texte. */
import { CITY_DEFS, CITY_ORDER, QUESTS } from '../cities/index.js';
import { donnerFichier, nomDeFichier } from '../core/fichiers.js';
import { typo } from '../core/util.js';
import { allerReponse, bouton, case_, elt, jouerEtape, liberer, rangee, ZONE } from './outils.js';
import { SEANCE, seancePhoto } from './seance.js';
import { EXPRESS } from '../game/express.js';
import { ficheDe, ficheTexte } from '../game/fiche.js';
import { solveStep } from '../game/investigation.js';
import { LECONS, notionsOf, startLesson } from '../game/lecons.js';
import { prog } from '../game/save.js';
import { W } from '../game/world.js';
import { livretPdf } from '../pdf/livret.js';
import { copyText } from '../ui/hud.js';
import { livresOpen, resoudreEnigme } from '../ui/livres-panel.js';
import { paint, paintClue } from '../ui/paint.js';
import { toast } from '../ui/toast.js';

const TRAVAIL = { on: false, texte: '' };   /* la fabrication d'un PDF en cours, et où elle en est */
const dire = t => { TRAVAIL.texte = t; const e = document.getElementById('zTravail'); if (e) e.textContent = t; };

/* ids : les mondes à mettre dans le PDF ; un seul : son enquête ; plusieurs : le livret */
export async function fabriquerPdf(ids) {
  const vues = await seancePhoto(ids, { large: ids.length > 1 ? 1000 : 1500, cotePlan: ids.length > 1 ? 600 : 1000, avance: (i, n, nom) => dire(n > 1 ? `${i + 1} / ${n} : ${nom}` : 'Photo du monde…') }); if (!vues) return null;
  dire('Mise en page…'); return livretPdf(ids.map(id => ficheDe(CITY_DEFS[id])), vues, ids.map(id => CITY_ORDER.indexOf(id) + 1));
}
async function emporter(ids) {
  if (TRAVAIL.on) return; TRAVAIL.on = true; liberer(); ZONE.rendre();
  try {
    const pdf = await fabriquerPdf(ids); if (!pdf) { toast('Le livret est arrêté.', 'warn'); return; }
    const nom = nomDeFichier(ids.length > 1 ? 'IsoMacro - Le livret des enquêtes' : `IsoMacro - ${CITY_DEFS[ids[0]].label}`) + '.pdf', ok = await donnerFichier(nom, pdf, 'application/pdf'); if (!window.IsoApp) toast(ok ? `${nom} est prêt.` : 'Téléchargement annulé.', ok ? 'ok' : 'warn');   /* l'appli le dit elle-même */
  } catch (e) { toast(`Le PDF n'a pas pu être fabriqué : ${e.message}`, 'warn'); } finally { TRAVAIL.on = false; ZONE.rendre(); }
}

const ligne = (nom, html, cl = '') => elt('p', { className: `z-l ${cl}`, innerHTML: `<b>${nom}</b> ${html}` }), p = t => paint(typo(t));
function carteEtape(e, st, courante, faite) {
  const D = elt('details', { className: `z-etape${courante ? ' ici' : ''}`, open: courante }), jouer = f => ev => { ev.stopPropagation(); f(); ZONE.montrerJeu(); };
  D.append(elt('summary', {}, elt('span', { className: 'z-num', textContent: faite ? '✓' : e.n }), elt('span', { className: 'z-nom' }, elt('b', { textContent: typo(e.titre) }), elt('small', { innerHTML: p(e.enonce) })), elt('span', { className: 'z-niv', textContent: e.niveau })));
  D.append(ligne('Énoncé', paintClue(e.enonce)));
  if (e.code) D.append(ligne('Message', `${p(e.code.texte)} <i>(${p(e.code.nom)}, en ${e.code.ou}${e.code.papier ? ` ; clé : ${p(e.code.papier.nom)}, en ${e.code.papier.ou}` : ''})</i>`), ligne('Décodé', p(e.code.clair), 'rep'));
  D.append(ligne('Réponse', `<strong>${e.point}</strong>${e.livre ? ` : ${p(e.livre.nom)}, à rapporter <strong>${e.livre.ou}</strong>. Leurres : ${e.livre.leurres.join(', ')}.` : e.qui ? ` : ${p(e.qui)}` : ''}`, 'rep'));
  D.append(ligne('Aide', `${p(e.aide)}${e.calculs.length ? ` <strong>${p(e.calculs.join(' ; '))}</strong>` : ''}`, 'rep'), ligne('Découverte', p(e.trouve), 'rep'));
  if (e.question) D.append(ligne('Question', p(e.question.texte)), elt('ul', { className: 'z-choix' }, ...e.question.choix.map((c, i) => elt('li', { className: i === e.question.bonne ? 'bon' : '', innerHTML: p(c) }))), ligne('Pourquoi', p(e.question.pourquoi), 'rep')); if (e.enigme) D.append(ligne('Énigme', p(e.enigme.texte)), ligne('Solution', p(e.enigme.reponse), 'rep'));
  const nots = notionsOf(st); if (nots.length) D.append(rangee(elt('b', { className: 'z-petit', textContent: 'Leçons' }), ...nots.map(n => bouton(LECONS[n].name, jouer(() => { liberer(); startLesson(n); })))));
  D.append(rangee(bouton('Jouer l\'étape', jouer(() => jouerEtape(W.id, e.n - 1)), { className: 'z-btn fort' }), bouton('Aller au point', jouer(() => allerReponse(st))), courante && bouton('Valider', jouer(() => { if (EXPRESS.mode === 'story') solveStep(); if (livresOpen()) resoudreEnigme(); }))));
  return D;
}

export function ongletEnquete(corps) {
  const c = CITY_DEFS[W.id], q = QUESTS[W.id]; if (!q.steps.length || !CITY_ORDER.includes(W.id)) { corps.append(elt('p', { className: 'z-note', textContent: 'Ce lieu n\'a pas d\'enquête à lui. Ses objets et son plan sont dans les autres onglets.' })); return; }
  const f = ficheDe(c), k = EXPRESS.mode === 'story' ? prog(W.id).step : -1; corps.classList.toggle('sans-reponses', !ZONE.reponses);
  corps.append(elt('h2', { textContent: typo(f.titre) }), elt('p', { className: 'z-meta', textContent: typo(`${f.niveaux.join(', ')} · ${f.meta}`) }), elt('p', { className: 'z-intro', innerHTML: p(f.intro) }), elt('p', { className: 'z-meta', innerHTML: `À retrouver : <b>${p(f.piece)}</b>` }));
  if (TRAVAIL.on) corps.append(rangee(elt('span', { className: 'z-travail', id: 'zTravail', textContent: TRAVAIL.texte }), bouton('Arrêter', () => { SEANCE.stop = true; })));
  else corps.append(rangee(bouton('PDF de cette enquête', () => emporter([W.id]), { className: 'z-btn fort' }), bouton('Livret PDF : tous les mondes', () => emporter(CITY_ORDER)), bouton('Copier le texte', () => copyText(ficheTexte(f), 'Enquête copiée, avec les réponses.'))));
  corps.append(rangee(case_('montrer les réponses', ZONE.reponses, v => { ZONE.reponses = v; ZONE.rendre(); }), bouton('Tout ouvrir', () => corps.querySelectorAll('.z-etape').forEach(d => { d.open = true; })), bouton('Tout fermer', () => corps.querySelectorAll('.z-etape').forEach(d => { d.open = false; }))));
  corps.append(elt('div', { className: 'z-etapes' }, ...f.etapes.map((e, i) => carteEtape(e, q.steps[i], i === k, i < k))));
}
