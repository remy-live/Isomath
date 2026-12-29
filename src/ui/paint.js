/* Les phrases du jeu, dans la bulle (ui/guide.js) et dans les dialogues (ui/dialog.js) :
   - les nombres et les mots prennent la couleur de leur axe : « (3 ; 5) », « le 3 rouge », « l'abscisse », « l'axe des ordonnées » ;
   - un énoncé se lit ligne par ligne, partout où il s'écrit (la bulle, un dialogue, la petite carte, la liste des étapes) : une information par ligne ; l'abscisse, l'ordonnée et l'étage ont chacun leur carte, à la couleur de leur axe ; le reste de l'histoire est en petit ;
   - le jeu appelle le joueur par son prénom. */
import { escHtml } from '../core/dom.js';
import { typo } from '../core/util.js';
import { playerName } from '../game/profiles.js';
import { W } from '../game/world.js';

/* « Bravo, détective ! » : « Bravo, Zoé ! » quand on connaît le prénom du joueur */
export const hail = txt => { const n = playerName(); return n ? String(txt).replace(/, détective(?=\s*[!?.,:»…]|$)/g, () => `, ${n}`) : String(txt); };

const word = list => new RegExp(`(^|[^\\wÀ-ÿ])(${list})(?![\\wÀ-ÿ])`, 'gi'), NUM = '[−-]?\\d+(?:,\\d+)?';
const RED = word('axes? des abscisses|axes? rouges?|abscisses?'), BLUE = word('axes? des ordonnées|axes? bleus?|ordonnées?'), GREEN = word('étages?');

/* une phrase, en HTML */
export const paint = txt => escHtml(typo(hail(txt))).replace(/-(le|la|les|y|moi|nous)(?![\wÀ-ÿ])/g, '\u2011$1')   /* « Rattrape-le » ne se coupe pas en bout de ligne */
  .replace(new RegExp(`\\((${NUM})(\\s*;\\s*)(${NUM})\\)`, 'g'), '<span class="g-pt">(<b class="g-x">$1</b>$2<b class="g-y">$3</b>)</span>')
  .replace(new RegExp(`(${NUM})(\\s)(rouge)`, 'g'), '<b class="g-x">$1$2$3</b>').replace(new RegExp(`(${NUM})(\\s)(bleu)`, 'g'), '<b class="g-y">$1$2$3</b>')
  .replace(RED, '$1<b class="g-x">$2</b>').replace(BLUE, '$1<b class="g-y">$2</b>').replace(GREEN, (m, a, b) => (W.floors ? `${a}<b class="g-z">${b}</b>` : m))   /* dans un immeuble (game/etages.js), l'étage est le troisième nombre */
  .replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');

/* Une phrase sans nombre, sans coordonnée et qui ne demande rien n'est que l'histoire : elle s'écrit en petit */
const ORDER = /^(?:Attention|Va|Vas-y|Entre|Lis|Monte|Passe|Pars|Prends|Presse|Ramasse|Ramène|Rapporte|Regarde|Rends|Suis|Tire|Touche|Traverse|Trouve|Ouvre)(?![\wÀ-ÿ])/;
const story = s => !/\d|abscisse|ordonnée|symétrique|milieu|distance|centre|carreau|moitié|double|étage|triple|quart|tiers/i.test(s) && !ORDER.test(s.replace(/^«\s*/, ''));

/* Les phrases d'un énoncé. « Abscisse : … » et « Ordonnée : … » sont des lignes à part. */
export const sentences = txt => String(txt).replace(/([.!?…](?: »)?) +(?=[A-ZÀ-ÖØ-Þ«])/g, '$1\n').split(/\n+/).map(s => s.trim()).filter(Boolean);

/* « Abscisse : total de Léa. » : une carte, avec le nom de l'axe sur sa couleur, et ce qu'il faut trouver à côté. La ponctuation reste dans le texte, pour qui l'écoute, mais ne se voit pas (.g-muet) ; seule sur sa carte, l'expression se lit avec une majuscule (.g-maj : des mots, jamais une lettre de calcul). */
const CARTE = /^(Abscisse|Ordonnée|Étage) : (.+)$/s, AXE = { Abscisse: 'g-lx', Ordonnée: 'g-ly', Étage: 'g-lz' };
const carte = ([, axe, dit]) => `<span class="${AXE[axe]}"><b class="g-nom">${axe}<i class="g-muet"> : </i></b><span class="g-dit${/^\p{Ll}[\p{Ll}'’]/u.test(dit) ? ' g-maj' : ''}">${paint(dit.replace(/([^.])\.$/, '$1'))}${/[^.]\.$/.test(dit) ? '<i class="g-muet">.</i>' : ''}</span></span>`;

/* Un énoncé, ligne par ligne, en HTML */
export function paintClue(txt) {
  const list = sentences(txt), all = list.every(story); if (list.length < 2 && !CARTE.test(list[0] || '')) return paint(txt);
  return list.map(s => { const m = CARTE.exec(s); return m ? carte(m) : `<span class="${!all && story(s) ? 'g-tale' : 'g-line'}">${paint(s)}</span>`; }).join('');
}

/* Ce que dit un dialogue. Un énoncé (« Abscisse : … ») s'y lit ligne par ligne, comme dans la bulle ; sinon, la question qui termine le texte a sa ligne à elle, sous ce qu'il faut savoir pour y répondre. */
export function paintTalk(txt) {
  const list = sentences(txt); if (list.some(s => CARTE.test(s))) return paintClue(txt);
  let k = list.length; while (k && /\?(?: »)?$/.test(list[k - 1])) k--;
  if (!k || k === list.length) return paint(txt);
  const q = list.slice(k).join(' '), i = String(txt).replace(/\n/g, ' ').lastIndexOf(list[k]);
  return `<span class="g-line">${paint(String(txt).slice(0, i).trim())}</span><span class="g-ask">${paint(q)}</span>`;
}
