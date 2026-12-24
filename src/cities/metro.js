/* Le Métro — une vraie station, vue sans plafond : le hall et ses portillons, deux quais de part et d'autre des voies, une passerelle, le local technique au fond.
   Repère : origine dans le coin de la station, 1 carreau = 5 m, coordonnées de 0 à 14 (6e : durées, horaires, proportionnalité).
   Huit manipulations : distributeur de tickets, portillons (ils s'ouvrent), plan de ligne, rame (on monte : un quai à l'autre), horloge, accordéon, consigne à code,
   tickets à ramasser. Et aussi : la poursuite de Strapontin le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { W } from '../game/world.js';
import { makeBoxPart, makeCylPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const MUR = { h: 0.55, col: '#e7e5e4', top: '#a8a29e' }, CARREAU = '#f1f5f9', QUAI = '#d6d3d1';
const V0 = 7.6, V1 = 9.4;   /* les voies : entre ces deux ordonnées, on ne marche pas (sauf sur la passerelle) */
const PASS = [11.2, 12.4];   /* la passerelle, entre ces deux abscisses */

export default {
  id: 'metro',
  label: 'Le Métro', icon: '🚇', meta: '1 carreau = 5 m • origine dans le coin de la station', yaw: 0.7, pitch: 0.86, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('metro', { half: 7, origin: 'coin', salle: true, bg: '#111827', seed: 467, walkers: 7, crowd: ['phone', 'shopper', 'kid', 'controleur', 'elder', 'phone', 'plain'],
      shape: (x, y) => !(y > V0 && y < V1) || (x > PASS[0] && x < PASS[1]) });
    const X = L.X, Y = L.Y;
    /* ---------- les sols : le hall, les deux quais et leur bande d'éveil, les voies, la passerelle, le local technique ---------- */
    L.rect(0, 0, 14, 5, CARREAU); L.rect(0, 5, 14, V0, QUAI); L.rect(0, V1, 14, 12, QUAI); L.rect(0, 12, 14, 14, '#cbd5e1');
    L.rect(0, V0 - 0.35, 14, V0 - 0.15, '#facc15'); L.rect(0, V1 + 0.15, 14, V1 + 0.35, '#facc15');
    L.rect(0, V0, 14, V1, '#1f2937'); for (const y of [8.15, 8.85]) L.line(0, y, 14, y, '#94a3b8', 0.06); for (let x = 0.3; x < 14; x += 0.6) L.line(x, 8.05, x, 8.95, '#57534e', 0.1);
    L.rect(PASS[0], V0, PASS[1], V1, '#b08968');
    /* ---------- les murs : l'enceinte (entrée en bas), la ligne des portillons, le local technique (porte à gauche) ---------- */
    for (const [x0, y0, x1, y1] of [[0, 0, 6.2, 0], [7.8, 0, 14, 0], [0, 14, 14, 14], [0, 0, 0, 14], [14, 0, 14, 14], [0, 5, 6.1, 5], [7.9, 5, 14, 5], [0, 12, 2.4, 12], [3.6, 12, 14, 12]]) L.wall(x0, y0, x1, y1, MUR);
    L.poi('Le hall', 7, 2.5, 0.8, 'Le hall de la station : guichet, distributeur, plan de ligne.'); L.poi('Le quai 1', 4, 6.3, 0.7, 'Le quai 1, direction Mairie.'); L.poi('Le quai 2', 4, 10.7, 0.7, 'Le quai 2, direction Gare.');
    L.poi('La passerelle', 11.8, 8.5, 0.7, 'La passerelle : le seul passage à pied d\'un quai à l\'autre.'); L.poi('Le local technique', 8, 13, 0.7, 'Le local technique : armoires électriques et balais.');
    /* ---------- le hall : le distributeur, les portillons, le plan, le guichet ---------- */
    L.box(10.4, 0.6, 0.7, 0.5, 0.85, '#1d4ed8', { top: '#1e3a8a' });
    const distrib = L.gadget({ id: 'distributeur', x: 10.4, y: 1.3, at: [10.4, 0.6, 1.3], r: 0.5, name: 'Le distributeur de tickets', verb: 'Acheter un ticket au', icon: '🎫', dur: 1.8,
      text: "Le distributeur. Un ticket : 1,90 €. Le carnet de 10 tickets : 16 €.",
      ask: { q: 'Avec un carnet, combien de centimes coûte chaque ticket ?', answer: 160, hint: '16 € = 1 600 centimes, à partager en 10.' }, again: 'Un ticket tombe dans le bac.' });
    fxShow(L, distrib, [makeBoxPart(-0.05, -0.004, 0, 0.1, 0.008, 0.06, '#f8fafc', '#fde68a', { includeBottom: true })], 10.4, 0.9, 0.4, u => M4.T(0, u * 0.2, Math.sin(u * Math.PI) * 0.2));
    const portillon = L.gate(7, 5, 1.8, 0.3);
    for (const d of [-0.9, -0.3, 0.3, 0.9]) L.box(7 + d, 5, 0.12, 0.5, 0.42, '#64748b', { top: '#94a3b8' });
    L.anim([-0.6, 0, 0.6].map(d => makeBoxPart(d - 0.22, -0.03, 0.22, 0.44, 0.06, 0.16, '#f59e0b', '#fde047', { includeBottom: true })), () => M4.mul(M4.T(X(7), Y(5), 0), M4.S(1, 1, portillon.open ? Math.max(0.02, 1 - (W.time - portillon.t0) / 0.6) : 1)));
    L.gadget({ id: 'portillon', x: 7, y: 4.3, at: [7, 5, 1.0], r: 0.55, name: 'Les portillons', verb: 'Valider son ticket aux', icon: '🚪', dur: 1.2, gate: portillon,
      text: "Les portillons automatiques. Aux heures de pointe, 30 voyageurs passent chaque minute par chacun des 3 portillons.",
      ask: { q: 'Combien de voyageurs passent en 10 minutes ?', answer: 900, hint: '3 portillons × 30 voyageurs = 90 par minute, pendant 10 minutes.' }, again: 'Bip ! Les portillons sont ouverts.' });
    L.box(3.2, 0.35, 1.6, 0.14, 0.9, '#f8fafc', { top: '#2563eb' });
    L.look(3.2, 0.95, 0.55, 'Le plan de la ligne', 'Le plan de la ligne 1 : 12 stations, de Mairie à Gare. Entre deux stations voisines, le trajet dure 90 secondes.',
      { q: 'Combien de secondes dure le trajet d\'un bout à l\'autre de la ligne (11 intervalles) ?', answer: 990, hint: '11 × 90 : calcule 10 × 90, puis ajoute 90. Cela fait 16 minutes et 30 secondes.' });
    L.box(1.2, 3.6, 1.2, 0.9, 0.7, '#fde68a', { top: '#b45309' });
    /* ---------- les quais : bancs, horloge, l'accordéoniste, la consigne ---------- */
    for (const [x, y] of [[2, 5.7], [9, 5.7], [2, 11.4], [9, 11.4]]) L.prop('bench', x, y, 0);
    L.cyl(6.6, 5.35, 0.03, 1.1, '#475569', { ghost: true }); L.cyl(6.6, 5.35, 0.2, 0.06, '#f8fafc', { z: 1.1, ghost: true, n: 14 });
    L.gadget({ id: 'horloge', x: 6.6, y: 6.0, at: [6.6, 5.35, 1.6], r: 0.5, name: "L'horloge du quai", verb: 'Lire', icon: '🕓', dur: 1.5,
      text: "L'horloge du quai indique 8 h 52. L'écran annonce : « Prochaine rame dans 4 minutes, la suivante 7 minutes après. »",
      ask: { q: 'La deuxième rame arrivera après 9 h. Combien de minutes après 9 h ?', answer: 3, hint: '8 h 52 + 4 min = 8 h 56. Puis 7 minutes de plus : 9 h 03.' }, again: 'Tic, tac : la prochaine rame approche.' });
    const accordeon = L.gadget({ id: 'accordeon', x: 12.6, y: 6.4, at: [13.2, 6.4, 0.9], r: 0.5, name: "L'accordéon du musicien", verb: 'Écouter', icon: '🎵', dur: 3,
      text: "L'accordéoniste du quai 1. Il joue une valse : 3 temps par mesure. Son morceau dure 2 minutes, à 90 temps par minute.",
      ask: { q: 'Combien de mesures compte le morceau ?', answer: 60, hint: '2 minutes × 90 temps = 180 temps, groupés par 3.' },
      sfx: [[392, 0.3, 'sawtooth', 0.05, 0], [494, 0.2, 'sawtooth', 0.04, 0.35], [494, 0.2, 'sawtooth', 0.04, 0.6], [440, 0.3, 'sawtooth', 0.05, 0.9], [523, 0.2, 'sawtooth', 0.04, 1.25], [523, 0.2, 'sawtooth', 0.04, 1.5]], again: 'Un, deux, trois… un, deux, trois…' });
    fxRise(L, accordeon, 13.2, 6.4, 0.7, 4, ['#1f2937', '#dc2626'], 0.8, { size: 0.05 });
    L.box(13.4, 10.8, 0.5, 1.4, 0.8, '#475569', { top: '#64748b' });
    L.gadget({ id: 'consigne', x: 12.7, y: 10.8, at: [13.4, 10.8, 1.2], r: 0.5, name: 'La consigne à bagages', verb: 'Ouvrir un casier de', icon: '💼', dur: 2,
      text: "La consigne automatique. Le code du casier 7 est écrit sur un ticket : « le nombre de secondes dans 7 minutes et demie ».",
      ask: { q: 'Quel est le code du casier ?', answer: 450, hint: '7 minutes = 420 secondes, et une demi-minute = 30 secondes.' }, again: 'Clac ! Le casier 7 s\'ouvre : une valise et un parapluie.' });
    /* ---------- la rame : elle attend au quai 1 ; on monte, elle avance, on descend sur le quai 2 ---------- */
    const roule = () => { if (GAD.ride !== rame) return 0; const u = rame.t / rame.ride.dur, k = Math.min(1, Math.max(0, (u - 0.15) / 0.7)); return k * k * (3 - 2 * k); };
    const rame = L.gadget({ id: 'rame', x: 3.2, y: 7.0, at: [3.2, 8.5, 1.2], r: 0.55, name: 'La rame', verb: 'Monter dans', icon: '🚇', dur: 10,
      text: "Une rame attend, portes ouvertes. Elle roule à 10 mètres par seconde, et la station suivante est à 900 m.",
      ask: { q: 'Combien de secondes dure le trajet jusqu\'à la station suivante ?', answer: 90, hint: 'Combien de fois 10 m dans 900 m ?' },
      ride: { dur: 10, ease: false, at: u => { const k = roule(), x = 3.2 + 5.0 * k; return [X(x), Y(u < 0.15 ? 7.0 + 1.5 * u / 0.15 : u > 0.85 ? 8.5 + 1.5 * (u - 0.85) / 0.15 : 8.5), 0.1 * Math.min(1, u / 0.15, (1 - u) / 0.15), u < 0.15 ? 1.57 : u > 0.85 ? 1.57 : 0]; } },
      sfx: [[660, 0.15, 'square', 0.05, 1.2], [110, 2.5, 'sawtooth', 0.04, 1.6]], landed: 'Terminus pour toi : te voilà sur le quai 2, sans passer par la passerelle.' });
    L.anim([[-1.7, '#2563eb'], [0, '#f8fafc'], [1.7, '#2563eb']].flatMap(([d, col]) => [makeBoxPart(d - 0.8, -0.42, 0.06, 1.6, 0.84, 0.05, '#334155', '#475569', { includeBottom: true }), makeBoxPart(d - 0.8, -0.42, 0.11, 1.6, 0.06, 0.5, col, '#e2e8f0'), makeBoxPart(d - 0.8, 0.36, 0.11, 1.6, 0.06, 0.5, col, '#e2e8f0')]),
      () => M4.T(X(3.2 + 5.0 * roule()), Y(8.5), 0));
    /* ---------- le local technique ---------- */
    for (const x of [5.5, 6.7, 11.4]) L.box(x, 13.6, 0.9, 0.4, 0.9, '#64748b', { top: '#94a3b8' });
    L.look(6.1, 13.0, 0.55, 'Les armoires électriques', 'Les armoires électriques de la station : 3 armoires de 24 disjoncteurs chacune.', { q: 'Combien de disjoncteurs y a-t-il en tout ?', answer: 72, hint: '3 × 24 : calcule 3 × 20, puis 3 × 4.' });
    /* ---------- cinq tickets tombés ---------- */
    [[1.2, 1.6], [12.6, 3.4], [0.8, 6.6], [6.4, 10.2], [12.8, 13.0]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'ticket' + i, group: 'tickets', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les tickets tombés' : 'Un ticket tombé', verb: 'Ramasser', icon: '🎫',
        done: 'Cinq tickets à 1,90 € : 9,50 € retrouvés par terre !' });
      fxItem(L, q, [makeBoxPart(-0.06, -0.004, 0, 0.12, 0.008, 0.07, '#f8fafc', '#fde68a', { includeBottom: true }), makeCylPart(0, 0, 0.02, 0.012, 0.01, 6, '#1f2937', '#1f2937')]);
    });
    /* ---------- les gens de la station ---------- */
    L.cast(2.6, 3.9, 'Un contrôleur', 'controleur', "« Une rame toutes les 4 minutes : 15 rames par heure. Aux heures de pointe, toutes les 2 minutes : le double ! »");
    L.cast(8.6, 6.6, 'Une voyageuse pressée', 'postiere', "« Mon train part à 9 h 15. Il est 8 h 52 : il me reste 23 minutes. Onze stations à 90 secondes… ça passe juste ! »");
    L.cast(6.2, 11.0, 'Un touriste', 'vacancier', "« Douze stations sur la ligne, donc onze trajets entre elles. J'ai failli en compter douze ! »");
    L.cast(10.2, 12.8, 'Une technicienne', 'ingenieure', "« Chaque rame a 3 voitures de 40 places assises : 120 places. Et 15 rames par heure : 1 800 places à l'heure. »");
    L.chase(2, 2, 'Strapontin le chapardeur', { col: '#374151', col2: '#9ca3af', boast: 'Je voyage sans ticket depuis toujours.' });
    L.spawn(7, 0.8);
    L.dress({ on: 'tout', gap: 1.8, mix: [['poubelle', 3, '#16a34a'], ['plante', 2], ['fauteuil', 2, '#f59e0b'], ['tabouret', 1], ['ficus', 1]], n: 10 });   /* la salle est meublée : petit mobilier rond posé loin de tout ce qui sert à l'enquête */
    return C;
  },
  quest: {
    title: 'Le fantôme du Métro', piece: 'la goupille',
    intro: "Te voilà dans la station de métro, vue sans plafond : un hall, des portillons, deux quais séparés par les voies, une passerelle. L'origine du repère est dans le coin de la station, et 1 carreau = 5 m. On raconte qu'un fantôme hante les quais… et la goupille du Compas d'Or a disparu. Valide ton ticket, et essaie tout : la rame t'emmène vraiment !",
    steps: [
      { lvl: '6e', title: 'Le chef de station', at: [7, 2], who: { id: 'chefstation', name: 'Le chef de station', look: 'controleur', off: [0.55, 0.3] },
        clue: "Le chef de station t'attend dans le hall, au point (7 ; 2).",
        hint: "Abscisse 7, ordonnée 2 : tout près de l'entrée.",
        found: "« Un fantôme, dans MA station ! Il a démonté la goupille dorée de l'horloge. La guichetière l'a entendu. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre de demi-heures dans 1 h 30. »" },
      { lvl: '6e', title: 'La guichetière', at: [3, 3], who: { id: 'guichetiere', name: 'La guichetière', look: 'guichetiere', off: [-0.5, -0.4] },
        clue: "La guichetière. Son abscisse : le nombre de quarts d'heure dans 45 minutes. Son ordonnée : le nombre de demi-heures dans 1 h 30.",
        hint: "45 ÷ 15 = 3 quarts d'heure. 1 h 30 = 90 minutes, soit 3 demi-heures. Le point (3 ; 3).",
        found: "« Des pas feutrés, puis un miaulement ! Il a sauté les portillons. Valide ton ticket et va voir le musicien du quai 1. Son abscisse : le nombre de minutes entre 8 h 52 et 9 h 03. Son ordonnée : le nombre de secondes dans un dixième de minute. »",
        proof: [['pt', [3, 3], '(3 ; 3)']] },
      { lvl: '6e', title: 'Le musicien', at: [11, 6], who: { id: 'musicienmetro', name: "L'accordéoniste", look: 'musicien', off: [0.5, 0.4] },
        clue: "L'accordéoniste du quai 1 (passe les portillons). Son abscisse : le nombre de minutes entre 8 h 52 et 9 h 03. Son ordonnée : le nombre de secondes dans un dixième de minute.",
        hint: "De 8 h 52 à 9 h : 8 minutes, puis 3 minutes : 11. Un dixième de 60 secondes : 6.",
        found: "« 11 minutes et 6 secondes, juste la durée de ma plus longue valse ! Le fantôme a pris la passerelle. Une voyageuse du quai 2 a perdu son chien quand il est passé : elle est au point (5 ; 11). »",
        quiz: { q: 'Une rame passe toutes les 4 minutes. Combien de rames passent en une heure ?', opts: ['15', '4', '240', '56'], ok: 0, why: '60 minutes ÷ 4 minutes = 15 rames.' },
        proof: [['pt', [11, 6], '(11 ; 6)']] },
      { lvl: '6e', title: 'Le chien de la voyageuse', at: [5, 11], who: { id: 'livr', name: 'La voyageuse', look: 'grandmere', off: [-0.5, 0.35] },
        deliver: { item: { name: 'le chien de la voyageuse', kind: 'dog', col: '#f5f5f4', col2: '#78716c' }, spots: [[10, 11], [10, 6], [5, 6]],
          wrong: p => `« Ce n'est pas Navigo ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même ordonnée que moi, 11, et une abscisse double de la mienne. »` },
        clue: "La voyageuse est au point (5 ; 11), sur le quai 2. Son chien a la même ordonnée qu'elle, et une abscisse double de la sienne. Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Même ordonnée : 11 (il est sur le même quai). Abscisse double : 2 × 5 = 10. Le point (10 ; 11).",
        found: "« Navigo ! » Il était en (10 ; 11). « Il grogne vers le fond du quai… Le fantôme se cache là où l'abscisse est le nombre de rames en un quart d'heure, s'il en passe une toutes les 5 minutes, et l'ordonnée le nombre de minutes dans 780 secondes. »",
        proof: [['seg', [5, 11], [10, 11], 1], ['pt', [5, 11], ''], ['pt', [10, 11], 'le bon']] },
      { lvl: '6e', title: 'Le fantôme', at: [3, 13], who: { id: 'chattunnel', ...THIEF('Le Chat Tunnel', '#374151', '#facc15'), off: [-0.5, 0.3] },
        clue: "Le fantôme. Son abscisse : le nombre de rames qui passent en un quart d'heure, à raison d'une toutes les 5 minutes. Son ordonnée : le nombre de minutes dans 780 secondes.",
        hint: "15 ÷ 5 = 3 rames. 780 ÷ 60 = 13 minutes. Le point (3 ; 13), dans le local technique.",
        found: "Le « fantôme » : le Chat Tunnel, sous un vieux drap, dans le local technique ! « Miaou… 3 rames, 13 minutes. Hou hou ? Non ? Bon. Tiens, ta goupille. »",
        proof: [['pt', [3, 13], '(3 ; 13)']] }
    ]
  }
};
