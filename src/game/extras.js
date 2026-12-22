/* Les figurants : des habitants postés aux carrefours, pour que le témoin ne soit pas la seule personne de la ville à qui parler.
   Chaque carrefour où attend un témoin en reçoit un sur un autre coin ; quelques autres se répartissent ailleurs.
   Ils ne savent rien de l'enquête (ils ne révèlent donc aucune réponse) mais ont toujours un petit calcul à raconter. */
import { mulberry32 } from '../core/util.js';
import { randomLook } from './characters.js';
import { NAV } from './nav.js';

const NAMES = ['Une voisine', 'Un livreur', 'Une touriste', 'Un retraité', 'Une étudiante', 'Un facteur', 'Une promeneuse', 'Un musicien de rue', 'Une lycéenne', 'Un jardinier'];
export const EXTRA_LINES = [
  '« Ce n\'est pas moi qu\'il faut interroger, détective. Suis bien ta fiche d\'enquête ! »',
  '« Je compte les pavés pour passer le temps : 12 rangées de 12, cela fait 144. »',
  '« Mon bus passe toutes les 15 minutes : quatre fois par heure. Je viens de le rater… »',
  '« J\'habite à 300 m d\'ici : trois carreaux tout rond sur le plan. »',
  '« Un quart d\'heure de marche, c\'est 900 secondes. Je les ai comptées ! »',
  '« J\'ai acheté 3 baguettes à 1,10 € : 3,30 €, pas un centime de plus. »',
  '« Un voleur, ici ? Moi, je n\'ai vu que des pigeons. Sept, pour être précis. »',
  '« Du carrefour (3 ; 3) au carrefour (3 ; 9), il y a 6 carreaux : 600 m à pied. »'
];

/* steps : les étapes de l'enquête ; at : le carrefour d'une étape en coordonnées monde. À appeler une fois les témoins placés (C.npcs) et NAV construit. */
export function spawnExtras(C, steps, at) {
  if (C.mini || C.indoor || C.noExtras || C.wander.length < 48) return;   /* pas dans les petites villes : les coins de rue y sont comptés */
  const rnd = mulberry32(C.id.length * 53 + 11), free = (x, y) => NAV.free(x, y) && Math.hypot(C.spawn.x - x, C.spawn.y - y) > 1 && C.npcs.every(n => Math.hypot(n.x - x, n.y - y) > 1.1);
  const add = (x, y, cx, cy) => { const k = C.npcs.filter(n => n.extra).length, L = randomLook(k * 2 + 1, rnd);
    C.npcs.push({ id: 'extra' + k, name: NAMES[k % NAMES.length], look: L.look, sc: L.sc, x, y, yaw: Math.atan2(cy - y, cx - x), step: -1, extra: true, line: k % EXTRA_LINES.length }); };
  for (const st of steps) {
    if (!st.who || st.who.cat) continue;
    const t = at(st), spot = [[0.63, -0.63], [-0.63, 0.63], [0.63, 0.63], [-0.63, -0.63]].map(o => [t[0] + o[0], t[1] + o[1]]).find(p => free(p[0], p[1]));
    if (spot) add(spot[0], spot[1], t[0], t[1]);
  }
  for (let t = 0; t < 200 && C.npcs.filter(n => n.extra).length < (C.nExtras ?? 9); t++) {
    const w = C.wander[Math.floor(rnd() * C.wander.length)];
    if (free(w.x, w.y) && steps.every(st => { const p = at(st); return Math.hypot(p[0] - w.x, p[1] - w.y) > 1.2; })) add(w.x, w.y, Math.round(w.x), Math.round(w.y));
  }
}
