/* La fiche d'une enquête : tout ce qu'un enseignant veut savoir d'un monde, en données (énoncés, réponses, aides, questions, manipulations).
   Une seule source pour la zone de debug (debug/enquete.js) et pour les PDF (pdf/livret.js). Rien ici ne dépend de la ville chargée. */
import { floorsOf } from '../cities/index.js';
import { evaluate } from '../core/calcul.js';
import { fmtCoord, typo } from '../core/util.js';
import { codeClear, codePlain, CODES } from './codes.js';
import { placeOf } from './coords.js';
import { enonceDe, reponseDe } from './puzzles.js';

const point = p => placeOf(p);

/* Dans l'histoire, ce qui donnerait la solution de l'étape est remplacé par des points : le point trouvé, et le résultat des calculs */
const cache = (t, st) => {
  for (const p of [st.at, ...(st.deliver ? [st.deliver.spots[0]] : [])]) t = t.split(point(p)).join('(… ; …)');
  return t.replace(/((?:[×÷+−²³)]|\d)\s?[\d\s,×÷+−²³√()]*) = −?\d[\d ,]*(?<!\s)/g, (m, a) => (/carreau/.test(m) ? m : `${a} = …`));
};

/* les calculs que le jeu donne une fois l'étape résolue, s'ils ne sont pas déjà dans l'aide ; une égalité n'est reprise que complète (la chaîne entière) et juste */
const TERME = String.raw`[\d(√−](?:[\d\s×÷+−²³√()%]|,(?=\d))*`, EGALITES = new RegExp(`${TERME}(?:=\\s*${TERME})+`, 'g');
const valeur = t => { try { return evaluate(t); } catch (e) { return NaN; } };
const nette = m => { m = m.trim().replace(/\s*\($/, ''); return m.split(')').length > m.split('(').length ? m.replace(/\)$/, '') : m; };
const juste = m => m.split('=').map(valeur).every((v, _, l) => Math.abs(v - l[0]) < 1e-9);
const calculs = st => [...st.found.matchAll(EGALITES)].map(m => nette(m[0])).filter(m => /[×÷+−√²³]/.test(m.split('=')[0].slice(1)) && !st.hint.includes(m) && juste(m));

function etape(st, i) {
  const bon = st.deliver ? st.deliver.spots[0] : st.at, etage = (st.deliver || st).floor;
  return {
    n: i + 1, titre: st.title, niveau: st.lvl, enonce: st.clue, qui: st.who ? st.who.name : '', parle: !!st.who && st.found.startsWith('«'),
    at: bon, etage, point: placeOf(bon, etage),   /* le point à trouver, dans le repère du monde */
    code: st.code ? { nom: CODES[st.code.kind].label, texte: codePlain(st.code.kind, st.code.msg), clair: codeClear(st.code.msg), ou: st.code.sign ? point(st.code.sign.at) : '', papier: st.code.paper ? { nom: st.code.paper.name || CODES[st.code.kind].paper, ou: point(st.code.paper.at) } : null } : null,
    livre: st.deliver ? { nom: st.deliver.item.name, leurres: st.deliver.spots.slice(1).map(point), ou: st.floor === undefined ? `en ${point(st.at)}` : `à l'étage ${fmtCoord(st.floor)}, en ${point(st.at)}` } : null,
    aide: st.hint, calculs: calculs(st), trouve: st.found, histoire: cache(st.found, st),
    question: st.quiz ? { texte: st.quiz.q, choix: st.quiz.opts, bonne: st.quiz.ok, pourquoi: st.quiz.why } : null,
    enigme: st.enigme ? { texte: enonceDe(st.enigme.kind, st.enigme.q), reponse: reponseDe(st.enigme.kind, st.enigme.q) } : null
  };
}

/* une manipulation du lieu : ce qu'on y fait, ce qu'on demande, et la réponse */
function manip(g, C) {
  const choix = g.choose ? [0, 1, 2, 3].map(() => { g.choose.setup(); return { texte: g.choose.text(), bonne: g.choose.opts().find(o => o.good).label }; }) : [], J = g.game;
  return {
    nom: g.name, icone: g.icon, verbe: g.verb, texte: g.text || '', combien: g.item ? C.gadgets.filter(x => x.group === g.group).length : 0,
    questions: [].concat(g.ask || []).map(a => ({ texte: a.q, reponse: String(a.answer).replace('-', '−').replace('.', ','), aide: a.hint })), choix,
    jeu: !J ? '' : J.kind === 'hanoi' ? `${2 ** J.n - 1} coups au moins (une tour de Hanoï à ${J.n} étages)` : `obtenir ${J.goal} ${(J.unit || ['', 'L'])[1]} avec ${J.names.join(' et ')}${g.again ? ` (${g.again})` : ''}`
  };
}
/* les manipulations d'un monde construit, une fois chacune */
export const manipsDe = C => C.gadgets.filter(g => !g.plate && (!g.item || g.first));

const FICHES = new Map();
export function ficheDe(c) {
  if (FICHES.has(c.id)) return FICHES.get(c.id);
  const q = c.quest, lieux = floorsOf(c).map(n => ({ n, C: c.build(n) }));
  const f = {
    id: c.id, icone: c.icon, nom: c.label, meta: c.meta || '', titre: q.title, intro: q.intro || '', piece: q.piece || '', etages: !!c.floors,
    niveaux: [...new Set(q.steps.map(s => s.lvl))].sort((a, b) => b.localeCompare(a)), etapes: q.steps.map(etape),
    manips: lieux.flatMap(({ n, C }) => manipsDe(C).map(g => ({ ...manip(g, C), etage: c.floors ? n : undefined })))
  };
  FICHES.set(c.id, f); return f;
}

/* La même fiche en texte simple, à coller dans un courriel ou un document */
export function ficheTexte(f) {
  const L = [`${f.titre} (${f.nom}, ${f.niveaux.join(', ')})`, '', f.intro, '', `À retrouver : ${f.piece}.`, ''];
  for (const e of f.etapes) {
    L.push(`${e.n}. ${e.titre} (${e.niveau})`, `Énoncé : ${e.enonce}`); if (e.code) L.push(`Message (${e.code.nom.toLowerCase()}) : ${e.code.texte} → ${e.code.clair}`);
    L.push(`Réponse : ${e.point}${e.livre ? `, où se trouve ${e.livre.nom}, à rapporter ${e.livre.ou}` : ''}`, `Aide : ${e.aide}`); if (e.question) L.push(`Question : ${e.question.texte} → ${e.question.choix[e.question.bonne]} (${e.question.pourquoi})`); if (e.enigme) L.push(`Énigme : ${e.enigme.texte} → ${e.enigme.reponse}`); L.push('');
  }
  return typo(L.join('\n'));
}
