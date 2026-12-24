/* ★ Fêtes : Noël, Halloween, Pâques. Une fête décore toutes les villes (world/fetes-decor.js) : une zone à thème sur une place,
   des objets disséminés, des façades décorées, des arbres de saison, des passants costumés et une affaire express « chasse ».
   Elle a aussi son ambiance (game/themes.js, même identifiant) et sa météo, appliquées quand la fête commence (ui/design.js applyFete) ;
   l'élève peut ensuite en changer.
   Réglage : Menu → Ambiance → Fête. « Selon la date » choisit tout seul ; l'enseignant peut imposer `fete=noel` dans l'adresse. */
import { CFG } from './config.js';
import { S } from './state.js';

export const FETES = [
  { id: 'auto', label: '📅 Selon la date' },
  { id: 'aucune', label: 'Aucune' },
  { id: 'noel', label: '🎄 Noël', weather: 'neige', hat: 'santa', item: { many: 'cadeaux', the: 'les cadeaux', icon: '🎁' } },
  { id: 'halloween', label: '🎃 Halloween', weather: 'vent', hat: 'witch', item: { many: 'citrouilles', the: 'les citrouilles', icon: '🎃' } },
  { id: 'paques', label: '🐣 Pâques', weather: 'petales', hat: 'ears', item: { many: 'œufs', the: 'les œufs', icon: '🥚' } }
];

/* Dimanche de Pâques (calendrier grégorien, algorithme de Meeus) */
export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, month - 1, day);
}

/* Fête d'une date : Noël du 1er décembre au 6 janvier, Halloween du 15 octobre au 2 novembre, Pâques de 10 jours avant à 8 jours après */
export function feteOfDate(d) {
  const m = d.getMonth() + 1, j = d.getDate();
  if (m === 12 || (m === 1 && j <= 6)) return 'noel';
  if ((m === 10 && j >= 15) || (m === 11 && j <= 2)) return 'halloween';
  const days = (d - easter(d.getFullYear())) / 864e5;
  return days >= -10 && days <= 8 ? 'paques' : null;
}

/* La fête en cours (objet de FETES), ou null. S.plain : le départ guidé, sans fête ni neige, pour ne montrer que ce dont on parle */
export function currentFete() {
  if (S.plain) return null;
  const id = CFG.fete || S.fete || 'auto', real = id === 'auto' ? feteOfDate(new Date()) : id;
  return FETES.find(f => f.id === real && f.item) || null;
}
