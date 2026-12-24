/* La bulle du guide : une seule phrase, en bas de l'écran, et un seul gros bouton. Elle remplace toute l'interface pendant le départ
   (game/depart.js) et dans l'interface simple (game/simple.js). Une main animée montre le geste à faire.
   Les nombres prennent la couleur de leur axe : « (3 ; 5) », « le 3 rouge », « le 5 bleu ». */
import { $, escHtml } from '../core/dom.js';
import { typo } from '../core/util.js';
import { S } from '../game/state.js';

const GUIDE = { fn: null, alt: null, hand: null, key: '', push: 0, side: 0 };

const paint = txt => escHtml(typo(txt)).replace(/-(le|la|les|y|moi|nous)(?![\wÀ-ÿ])/g, '\u2011$1')   /* « Rattrape-le » ne se coupe pas en bout de ligne */
  .replace(/\(([−-]?\d+)(\s*;\s*)([−-]?\d+)\)/g, '<span class="g-pt">(<b class="g-x">$1</b>$2<b class="g-y">$3</b>)</span>')
  .replace(/(\d+)(\s)(rouge)/g, '<b class="g-x">$1$2$3</b>').replace(/(\d+)(\s)(bleu)/g, '<b class="g-y">$1$2$3</b>');

/* text : la phrase ; btn / fn : le gros bouton ; alt / altFn : le bouton discret, à sa gauche ; ok : la bulle passe au vert (« Bravo ! ») */
export function guideSay({ text, btn = '', fn = null, alt = '', altFn = null, ok = false }) {
  const key = [text, btn, alt, ok].join('|'); GUIDE.fn = fn; GUIDE.alt = altFn;
  if (key === GUIDE.key) return;
  GUIDE.key = key;
  $('guideText').innerHTML = paint(text);
  $('btnGuide').textContent = btn; $('btnGuide').style.display = btn ? '' : 'none';
  $('btnGuideAlt').textContent = alt; $('btnGuideAlt').style.display = alt ? '' : 'none';
  const g = $('guide'); g.classList.toggle('ok', ok); g.classList.remove('pop'); void g.offsetWidth; g.classList.add('show', 'pop');   /* relire la largeur fait repartir l'animation */
}

export function guideHide() { GUIDE.key = ''; GUIDE.fn = GUIDE.alt = null; $('guide').classList.remove('show'); guideHand(null); }
export const guidePress = () => { if (GUIDE.fn) GUIDE.fn(); };

/* La main : 'tap' (elle touche le point at du monde), 'swipe' (elle glisse), 'pinch' (deux doigts qui s'écartent) ; null : cachée */
export function guideHand(kind, at = null) { GUIDE.hand = kind && { kind, at }; $('guideHand').className = 'guide-hand' + (kind ? ' show ' + kind : ''); }

/* La vue se centre dans la place que laisse la bulle : au-dessus d'elle, ou à sa gauche sur un téléphone couché. Rend { w, h } : cette place. */
export function guideRoom() {
  const w = window.innerWidth, h = window.innerHeight, on = $('guide').classList.contains('show') && !S.dlg, b = on ? $('guide').getBoundingClientRect() : null;
  if (b && h < 560 && w > h) { GUIDE.side = b.left / 2 - w / 2; GUIDE.push = h * 0.5 - h * 0.52; return { w: b.left, h }; }
  const low = b ? b.top : h; GUIDE.side = 0; GUIDE.push = 24 + (low - 24) / 2 - h * 0.52; return { w, h: low - 24 };
}

/* À chaque image : la main suit son point quand la vue bouge */
export function tickGuide(cam, dt) {
  const room = $('guide').classList.contains('show') || S.sidePush ? guideRoom() : null;
  S.sidePush = (S.sidePush || 0) + ((room ? GUIDE.side : 0) - (S.sidePush || 0)) * Math.min(1, dt * 6);
  const m = GUIDE.hand; if (!m) return;
  const q = m.at ? cam.proj(m.at[0], m.at[1], 0) : { x: cam.ox, y: cam.oy };
  $('guideHand').style.transform = `translate(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px)`;
}
export const guidePush = () => ($('guide').classList.contains('show') && !S.dlg ? GUIDE.push : 0);

export function bindGuide() {
  $('btnGuide').addEventListener('click', guidePress);
  $('btnGuideAlt').addEventListener('click', () => { if (GUIDE.alt) GUIDE.alt(); });
}
