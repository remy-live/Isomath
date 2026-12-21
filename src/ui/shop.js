/* La caisse de la boulangerie (aventure, chapitre « monnaie ») : on est derrière le comptoir, face au client.
   Il annonce ce qu'il achète et pose son billet ; on compose sa monnaie en prenant pièces et billets dans le tiroir.
   Le total de ce qu'on a posé n'est pas affiché : compter, c'est l'exercice. Ce module ne fait que l'écran ;
   les règles (clients, vérification, étoiles) sont dans game/adventure.js, qui les passe à openShop :
     view.client()   → { txt, price, pay, n, total }   le client du moment
     view.give(tray) → { ok, msg, done }                tray : les valeurs rendues, en centimes
     view.leave()                                       appelé quand on quitte la boutique */
import { $ } from '../core/dom.js';
import { euros } from '../core/util.js';
import { SFX } from '../game/audio.js';
import { W } from '../game/world.js';

export const SHOP_COINS = [1000, 500, 200, 100, 50, 20, 10, 5];   /* le tiroir, en centimes : deux billets, six pièces */
export const SHOP = { open: false, view: null, tray: [] };

const coinLabel = v => (v >= 100 ? `${v / 100} €` : `${v} c`);
function money(v, tag = 'button') {
  const b = document.createElement(tag); b.className = (v >= 500 ? 'bill b' : 'coin c') + v; b.textContent = coinLabel(v);
  if (tag === 'button') { b.type = 'button'; b.dataset.v = v; b.setAttribute('aria-label', (v >= 500 ? 'Billet de ' : 'Pièce de ') + (v >= 100 ? `${v / 100} euros` : `${v} centimes`)); }
  return b;
}

/* le décor, vu depuis la caisse : la boutique, la vitrine sur la rue, les étagères de pains, le client, le comptoir au premier plan */
const SKINS = ['#f1c9a5', '#d9a57c', '#a8734a', '#f5d7bd'], COATS = ['#1d4ed8', '#b91c1c', '#15803d', '#7c3aed', '#b45309'], HAIRS = ['#3f2a14', '#111827', '#9a5b1e', '#6b7280'];
function scene(n) {
  const skin = SKINS[n % SKINS.length], coat = COATS[n % COATS.length], hair = HAIRS[n % HAIRS.length];
  const loaf = (x, y, w) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.42}" fill="#d99a4e" stroke="#8a5a22" stroke-width="2"/><path d="M${x - w * 0.5} ${y - 3}l8 -6M${x - 4} ${y - 4}l8 -6M${x + w * 0.4} ${y - 3}l8 -6" stroke="#8a5a22" stroke-width="2" stroke-linecap="round"/>`;
  const shelf = x => `<rect x="${x}" y="52" width="150" height="8" rx="2" fill="#8a5a33"/><rect x="${x}" y="112" width="150" height="8" rx="2" fill="#8a5a33"/>${loaf(x + 38, 40, 26)}${loaf(x + 106, 41, 30)}${loaf(x + 34, 100, 30)}${loaf(x + 108, 101, 24)}`;
  return `<svg viewBox="0 0 640 230" role="img" aria-label="La boulangerie vue depuis la caisse : un client attend devant le comptoir">
    <rect width="640" height="230" fill="#f6e7cf"/><rect y="150" width="640" height="80" fill="#e9d3b0"/>
    <rect x="232" y="18" width="176" height="150" rx="6" fill="#bfe3f2" stroke="#8a5a33" stroke-width="6"/><path d="M320 18v150M232 96h176" stroke="#8a5a33" stroke-width="4"/>
    <rect x="232" y="128" width="176" height="40" fill="#cbd5e1" opacity="0.7"/><path d="M250 128v-34h34v34M300 128v-52h44v52M356 128v-28h36v28" fill="#94a3b8" opacity="0.6"/>
    ${shelf(40)}${shelf(450)}
    <path d="M250 230c0-62 28-88 70-88s70 26 70 88z" fill="${coat}"/><path d="M304 146l16 22 16-22" fill="#f8fafc"/>
    <rect x="308" y="116" width="24" height="30" rx="8" fill="${skin}"/><ellipse cx="320" cy="92" rx="34" ry="38" fill="${skin}"/>
    <path d="M286 86c0-30 18-40 34-40s34 10 34 40c-10-16-22-20-34-20s-24 4-34 20z" fill="${hair}"/>
    <circle cx="308" cy="94" r="3.6" fill="#17202a"/><circle cx="332" cy="94" r="3.6" fill="#17202a"/><path d="M308 108q12 9 24 0" fill="none" stroke="#17202a" stroke-width="2.6" stroke-linecap="round"/>
    <rect y="196" width="640" height="34" fill="#a8703d"/><rect y="196" width="640" height="6" fill="#c98a4f"/>
  </svg>`;
}

function renderShop() {
  const c = SHOP.view.client();
  $('shopScene').innerHTML = scene(c.n);
  $('shopWho').textContent = `Client ${c.n} sur ${c.total}`;
  $('shopSay').textContent = `« Bonjour ! Je prends ${c.txt}. Cela fait ${euros(c.price)}, n'est-ce pas ? Voici ${coinLabel(c.pay)}. »`;
  $('shopGiven').replaceChildren(money(c.pay, 'span'));
  renderTray();
}
function renderTray() {
  const t = $('shopTray'); t.replaceChildren(...SHOP.tray.map((v, i) => { const b = money(v); b.dataset.i = i; b.title = 'Reprendre'; return b; }));
  if (!SHOP.tray.length) { const e = document.createElement('span'); e.className = 'draft-empty'; e.textContent = 'Prends des pièces dans le tiroir.'; t.appendChild(e); }
}
function say(msg, cls) { const m = $('shopMsg'); m.textContent = msg; m.className = 'shop-msg' + (msg ? ' show ' + cls : ''); }

export function openShop(view) {
  if (SHOP.open) return;
  SHOP.open = true; SHOP.view = view; SHOP.tray = []; W.frozen = true; W.player.path = null;
  $('shopModal').classList.add('show'); say('', ''); renderShop(); SFX.click();
}
export function closeShop() {
  if (!SHOP.open) return;
  const v = SHOP.view; SHOP.open = false; SHOP.view = null; W.frozen = false; $('shopModal').classList.remove('show'); v.leave();
}

export function bindShop() {
  $('shopTill').replaceChildren(...SHOP_COINS.map(v => money(v)));
  $('shopTill').addEventListener('click', ev => { const b = ev.target.closest('[data-v]'); if (!b || SHOP.tray.length >= 14) return; SHOP.tray.push(Number(b.dataset.v)); SFX.click(); say('', ''); renderTray(); });
  $('shopTray').addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (!b) return; SHOP.tray.splice(Number(b.dataset.i), 1); SFX.click(); renderTray(); });
  $('btnShopEmpty').addEventListener('click', () => { SHOP.tray = []; renderTray(); });
  $('btnShopLeave').addEventListener('click', closeShop);
  $('btnShopGive').addEventListener('click', () => {
    if (!SHOP.tray.length) { say('Le plateau est vide : prends d\'abord des pièces dans le tiroir.', 'warn'); return; }
    const r = SHOP.view.give(SHOP.tray);
    if (r.done) { closeShop(); return; }
    if (r.ok) { SHOP.tray = []; renderShop(); }
    say(r.msg, r.ok ? 'ok' : 'warn');
  });
}
