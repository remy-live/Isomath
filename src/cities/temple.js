/* Le temple perdu — l'intérieur du temple de la jungle, vu sans plafond : une grande salle à colonnes, un dallage de 25 dalles numérotées,
   deux alcôves et le sanctuaire, fermés par des portes de pierre qui ne s'ouvrent que si l'on marche sur la bonne dalle.
   Repère : l'origine O est dans le coin de la salle ; 1 carreau = 2 m ; coordonnées de 0 à 12. Les dalles sont aux points entiers (4 à 8 ; 2 à 6).
   Manipulations : la stèle (la règle en cours), les dalles (trois énigmes : multiple de 7, suite doublée, plus petit multiple commun à 4 et à 6),
   le gong, les torches, le calendrier de pierre, le bassin sacré, le levier de la boule, le trésor, cinq pierres de jade à ramasser.
   Thèmes (6e-5e) : tables, multiples, suites, repérage sur un dallage, symétrie centrale. */
import { M4 } from '../core/math3d.js';
import { fmtCoord } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { curPuzzle, gadgetU } from '../game/gadgets.js';
import { W } from '../game/world.js';
import { makeBallPart, makeBoxPart, makeCylPart, makeDomePart } from '../geom/primitives.js';
import { toast } from '../ui/toast.js';
import { fxFlames, fxItem, fxMove, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

/* les nombres des dalles, rangée par rangée : ordonnée 6 en premier, abscisses de 4 à 8 */
const DALLES = [[33, 12, 40, 9, 16], [44, 20, 28, 45, 38], [10, 36, 50, 24, 26], [18, 25, 32, 15, 48], [22, 34, 27, 46, 30]];
const PIERRE = '#b9a98a', MUR = { h: 0.55, t: 0.2, col: '#a8977a', top: '#8f8168' };

export default {
  id: 'temple',
  label: 'Le temple perdu', icon: '🏛️', meta: '1 carreau = 2 m • dalles aux points entiers', yaw: 0.7, pitch: 0.88, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('temple', { crowd: ['archeologue', 'exploratrice', 'tourist', 'guide'], half: 6, origin: 'coin', salle: true, bg: '#191c16', seed: 331, walkers: 3 });
    const X = L.X, Y = L.Y;
    /* ---------- le sol de pierre, l'allée centrale, le dallage numéroté ---------- */
    L.rect(0, 0, 12, 12, PIERRE); L.rect(5.3, 0, 6.7, 1.5, '#a8977a'); L.rect(0, 8, 12, 12, '#c9b57f'); L.rect(0, 3, 2, 7, '#9fb3a0'); L.rect(10, 3, 12, 7, '#9fb3a0');
    C.floorText = [];
    DALLES.forEach((row, j) => row.forEach((n, i) => {
      const x = 4 + i, y = 6 - j;
      L.rect(x - 0.45, y - 0.45, x + 0.45, y + 0.45, (i + j) % 2 ? '#cfc09a' : '#a89572');
      C.floorText.push({ x: X(x), y: Y(y) - 0.2, txt: String(n), col: '#5b4a2e' });
      L.gadget({ id: 'dalle' + n, group: 'dalles', first: n === 33, plate: true, value: n, x, y, r: 0.4, name: `la dalle ${n}`, verb: 'Appuyer sur', icon: '🗿', dur: 0.6 });
    }));
    /* ---------- les murs : l'enceinte (porte en bas), le sanctuaire au fond, les deux alcôves ---------- */
    for (const [x0, y0, x1, y1] of [[0, 0, 5.3, 0], [6.7, 0, 12, 0], [0, 12, 12, 12], [0, 0, 0, 12], [12, 0, 12, 12], [0, 8, 5.35, 8], [6.65, 8, 12, 8],
      [0, 3, 2, 3], [0, 7, 2, 7], [2, 3, 2, 4.35], [2, 5.65, 2, 7], [10, 3, 12, 3], [10, 7, 12, 7], [10, 3, 10, 4.35], [10, 5.65, 10, 7]]) L.wall(x0, y0, x1, y1, MUR);
    /* les trois portes de pierre : chacune descend dans le sol quand son énigme est résolue */
    const door = (x, y, ang) => {
      const g = L.gate(x, y, 1.3, 0.3, ang);
      L.anim([makeBoxPart(-0.54, -0.08, 0, 1.08, 0.16, 0.5, '#78716c', '#57534e'), makeBoxPart(-0.2, -0.1, 0.18, 0.4, 0.2, 0.2, '#facc15', '#eab308')], () => M4.mul(M4.T(X(x), Y(y), g.open ? -0.49 * Math.min(1, (W.time - g.t0) / 1.2) : 0), M4.RZ(ang)));   /* un peu plus étroite et plus basse que le mur : aucune face en commun avec lui */
      return g;
    };
    const gA = door(2, 5, Math.PI / 2), gB = door(10, 5, Math.PI / 2), gS = door(6, 8, 0);
    C.puzzles = [
      { gate: gA, rule: 'marche sur le seul multiple de 7', ok: v => v % 7 === 0, why: v => `${v} n'est pas dans la table de 7.`,
        yes: "28 = 4 × 7 : c'est le seul multiple de 7 du dallage. Un grondement… la porte de l'alcôve du calendrier descend dans le sol !" },
      { gate: gB, rule: 'marche sur le nombre qui continue la suite 3, 6, 12, 24, …', ok: v => v === 48, why: v => (v === 12 || v === 24 ? `${v} est déjà dans la suite : il faut le nombre d'après.` : `Dans la suite, chaque nombre est le double du précédent : ${v} ne convient pas.`),
        yes: "3, 6, 12, 24, 48 : chaque nombre est le double du précédent. La porte de l'alcôve du bassin s'ouvre !" },
      { gate: gS, rule: 'marche sur le plus petit nombre qui est à la fois multiple de 4 et multiple de 6', ok: v => v === 12, why: v => (v % 12 === 0 ? `${v} est bien multiple de 4 et de 6, mais il y en a un plus petit.` : v % 4 === 0 ? `${v} est multiple de 4, mais pas de 6.` : v % 6 === 0 ? `${v} est multiple de 6, mais pas de 4.` : `${v} n'est multiple ni de 4 ni de 6.`),
        yes: "12 = 3 × 4 = 2 × 6 : c'est le plus petit multiple commun à 4 et à 6. La grande porte du sanctuaire s'enfonce dans le sol !" }
    ];
    L.poi('Le dallage', 6, 4, 0.5, 'Le dallage : 5 rangées de 5 dalles, chacune gravée d\'un nombre.'); L.poi('Le sanctuaire', 6, 10, 1.6, 'Le sanctuaire, au fond du temple, derrière la grande porte de pierre.');
    L.poi("L'alcôve du calendrier", 1, 5, 0.8, "L'alcôve du calendrier, fermée par une porte de pierre."); L.poi("L'alcôve du bassin", 11, 5, 0.8, "L'alcôve du bassin sacré, fermée par une porte de pierre.");
    /* la stèle : elle donne la règle en cours */
    L.box(3.1, 1.2, 0.5, 0.2, 0.6, '#78716c', { top: '#a8a29e' });
    L.gadget({ id: 'stele', x: 3.1, y: 1.75, at: [3.1, 1.2, 0.95], r: 0.5, name: 'La stèle', verb: 'Lire', icon: '📜', dur: 0.5,
      text: "Une stèle gravée : « Trois portes de pierre gardent ce temple. Pour chacune, une seule dalle du dallage est la bonne. Tiens-toi dessus et appuie. La première : marche sur le seul multiple de 7. La deuxième : le nombre qui continue la suite 3, 6, 12, 24… La troisième : le plus petit nombre à la fois multiple de 4 et multiple de 6. »",
      fire: () => { const Z = curPuzzle(); if (Z) toast(`📜 Règle en cours : ${Z.rule}.`); } });
    /* ---------- colonnes, statues, torches, gong ---------- */
    for (const [x, y] of [[3, 2.4], [9, 2.4], [3, 6.4], [9, 6.4]]) { L.cyl(x, y, 0.28, 1.5, '#d6c9ad', { top: '#b9a98a' }); L.box(x, y, 0.7, 0.7, 0.1, '#8f8168', { ghost: true }); }
    L.look(3.6, 2.4, 0.4, 'Une colonne', 'Une colonne de pierre : un cylindre de 3 m de haut. Il y en a quatre dans la salle, placées aux quatre sommets d\'un rectangle.',
      { q: 'Ce rectangle mesure 12 m sur 8 m. Quel est son périmètre, en mètres ?', answer: 40, hint: 'Périmètre : 2 × (12 + 8).' });
    const torches = L.gadget({ id: 'torches', x: 1.2, y: 1.6, at: [1, 1, 0.95], r: 0.55, name: 'Les torches', verb: 'Allumer', icon: '🔥', toggle: true, dur: 0.8,
      text: "Quatre torches sont plantées dans la grande salle. Une torche brûle 45 minutes. On les allume l'une après l'autre, chacune quand la précédente s'éteint.",
      ask: { q: 'Pendant combien d\'heures a-t-on de la lumière ?', answer: 3, hint: '4 × 45 minutes = 180 minutes. Combien d\'heures ?' }, again: 'Les quatre torches s\'allument ou s\'éteignent.' });
    for (const [x, y] of [[1, 1], [11, 1], [1.2, 7.5], [10.8, 7.5]]) { L.cyl(x, y, 0.06, 0.55, '#57534e'); L.cone(x, y, 0.11, 0.12, '#44403c', { z: 0.55, ghost: true }); fxFlames(L, torches, x, y, 0.62, 3, 0.03, 0.22); }
    L.cyl(8.6, 1.0, 0.04, 0.9, '#78350f'); L.cyl(9.6, 1.0, 0.04, 0.9, '#78350f'); L.rod([8.6, 1.0, 0.88], [9.6, 1.0, 0.88], 0.025, '#78350f');
    const gong = L.gadget({ id: 'gong', x: 9.1, y: 1.6, at: [9.1, 1.0, 1.2], r: 0.5, name: 'Le gong', verb: 'Frapper', icon: '🔔', dur: 2.5,
      text: 'Un grand gong de bronze, suspendu à son portique. Chaque coup résonne pendant 12 secondes.',
      ask: { q: 'On frappe 5 coups, chacun quand le précédent s\'est tu. Pendant combien de secondes le gong résonne-t-il ?', answer: 60, hint: '5 coups de 12 secondes.' }, again: 'Dooong… 12 secondes de résonance.',
      sfx: [[98, 2.2, 'sine', 0.12, 0], [147, 1.8, 'sine', 0.06, 0], [196, 1.4, 'triangle', 0.04, 0]] });
    fxMove(L, gong, [makeCylPart(0, 0, -0.02, 0.3, 0.04, 14, '#b45309', '#f59e0b', { closeBottom: true })], 9.1, 1.0, 0.56, u => M4.mul(M4.RX(Math.PI / 2), M4.RZ(u > 0 ? Math.sin(u * 40) * 0.12 * (1 - u) : 0)));
    /* ---------- l'alcôve du calendrier (première porte) ---------- */
    const cal = L.gadget({ id: 'calendrier', x: 1.0, y: 4.2, at: [1.0, 5.4, 0.9], r: 0.6, name: 'Le calendrier de pierre', verb: 'Faire tourner', icon: '🌞', dur: 4,
      text: "Un grand disque de pierre gravé : le calendrier du temple. Son année compte 18 mois de 20 jours.",
      ask: { q: 'Combien de jours compte cette année ?', answer: 360, hint: '18 × 20 : calcule 18 × 2, puis multiplie par 10.' }, again: 'Le disque tourne lentement, puis s\'arrête.' });
    L.solidCirc(1.0, 5.4, 0.62);
    fxMove(L, cal, [makeCylPart(0, 0, 0, 0.6, 0.12, 18, '#a8a29e', '#d6d3d1'), makeCylPart(0, 0, 0.12, 0.2, 0.05, 12, '#facc15', '#fde047'), ...Array.from({ length: 18 }, (_, k) => makeBoxPart(Math.cos(k / 18 * 6.283) * 0.45 - 0.03, Math.sin(k / 18 * 6.283) * 0.45 - 0.03, 0.12, 0.06, 0.06, 0.03, '#78716c', '#57534e'))],
      1.0, 5.4, 0, u => M4.RZ(u * u * (3 - 2 * u) * 6.283));
    /* ---------- l'alcôve du bassin (deuxième porte) ---------- */
    L.box(11, 5.4, 1.2, 1.2, 0.2, '#8f8168', { top: '#6b7280' });
    const bassin = L.gadget({ id: 'bassin', x: 11, y: 4.25, at: [11, 5.4, 0.9], r: 0.6, name: 'Le bassin sacré', verb: 'Verser les jarres', icon: '🏺', dur: 4,
      text: "Le bassin sacré, à sec. À côté, 3 jarres pleines : chacune contient 15 litres d'eau.",
      ask: { q: 'Combien de litres d\'eau y aura-t-il dans le bassin quand les 3 jarres seront versées ?', answer: 45, hint: '3 jarres de 15 litres.' }, again: 'L\'eau monte dans le bassin, puis s\'écoule par une rigole.' });
    fxShow(L, bassin, [makeBoxPart(-0.5, -0.5, 0, 1.0, 1.0, 0.03, '#38bdf8', '#7dd3fc', { includeBottom: true })], 11, 5.4, 0.2, u => M4.S(1, 1, 0.3 + Math.sin(u * Math.PI) * 2));
    for (let k = 0; k < 3; k++) { L.cyl(10.45 + k * 0.4, 6.55, 0.13, 0.26, '#b45309', { top: '#38bdf8' }); }
    /* ---------- le sanctuaire (troisième porte) : la statue, le trésor, la boule de pierre et son levier ---------- */
    L.box(6, 11.2, 1.6, 0.9, 0.3, '#8f8168', { top: '#a8977a' }); L.box(6, 11.2, 0.6, 0.5, 0.9, '#a8a29e', { z: 0.3, ghost: true }); L.dome(6, 11.2, 0.3, 0.34, '#d6d3d1', { z: 1.2, ghost: true });
    L.box(5.86, 10.92, 0.08, 0.04, 0.06, '#dc2626', { z: 1.3, ghost: true }); L.box(6.14, 10.92, 0.08, 0.04, 0.06, '#dc2626', { z: 1.3, ghost: true });
    L.look(6, 10.5, 0.5, 'La statue du jaguar', 'Une statue de jaguar assise sur son socle, haute de 3 m. Ses deux yeux sont des rubis.',
      { q: 'Chaque rubis pèse 25 grammes. Combien pèsent les deux yeux ensemble, en grammes ?', answer: 50, hint: 'Deux fois 25 g.' });
    L.box(2.2, 10.6, 0.7, 0.45, 0.32, '#78350f', { top: '#92400e' });
    const tresor = L.gadget({ id: 'tresor', x: 2.2, y: 9.95, at: [2.2, 10.6, 0.85], r: 0.55, name: 'Le coffre du trésor', verb: 'Ouvrir', icon: '💎', dur: 3.5,
      text: "Le coffre du trésor ! Une inscription : « 12 colliers de 25 perles d'or dorment ici. »",
      ask: { q: 'Combien de perles d\'or y a-t-il dans le coffre ?', answer: 300, hint: '12 × 25 : 4 fois 25 font 100.' }, again: 'Les perles d\'or brillent, puis le couvercle se referme.' });
    fxSpray(L, tresor, 2.2, 10.6, 0.34, 14, ['#facc15', '#fde047', '#fef3c7'], 0.6, 0.5, { rate: 1.3, size: 0.03 });
    L.box(9.9, 10.9, 0.16, 0.16, 0.12, '#57534e', {});
    const BX = 6, B0 = 9.4, B1 = 1.4;   /* 8 carreaux : 16 m */
    const boule = L.gadget({ id: 'boule', x: 9.9, y: 10.3, at: [9.9, 10.9, 0.8], r: 0.5, name: 'Le levier', verb: 'Tirer', icon: '🗿', dur: 7,
      text: "Un levier de bronze. Il libère une énorme boule de pierre, qui dévale l'allée centrale jusqu'à la porte du temple : 16 m, à 4 mètres par seconde. Mieux vaut ne pas être sur son chemin !",
      ask: { q: 'En combien de secondes la boule atteint-elle la porte ?', answer: 4, hint: 'Combien de fois 4 m dans 16 m ?' }, again: 'La boule dévale l\'allée, rebondit contre la porte et revient à sa place.' });
    fxMove(L, boule, [makeBoxPart(-0.03, -0.03, 0, 0.06, 0.06, 0.4, '#b45309', '#facc15')], 9.9, 10.9, 0.12, u => M4.RX(u > 0 ? -0.7 * Math.sin(Math.min(1, u * 6) * Math.PI / 2) : 0));
    L.anim([makeBallPart(0, 0, 0, 0.42, 12, 8, '#8a8578', { band: '#6b665b' })], () => {
      const u = gadgetU(boule), k = u <= 0 ? 0 : u < 0.5 ? u / 0.5 : 1 - (u - 0.5) / 0.5, y = B0 + (B1 - B0) * k * k * (3 - 2 * k);
      return M4.mul(M4.T(X(BX), Y(y), 0.42), M4.RX((y - B0) / 0.42));
    });
    /* ---------- cinq pierres de jade ---------- */
    [[10.6, 2.0], [1.4, 2.6], [0.7, 3.6], [11.2, 3.8], [10.4, 9.2]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'jade' + i, group: 'jade', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les pierres de jade' : 'Une pierre de jade', verb: 'Ramasser', icon: '💚',
        done: 'Les cinq pierres de jade ! Chacune pèse 120 g : cela fait 600 g de jade dans ton sac.' });
      fxItem(L, q, [makeDomePart(0, 0, 0.02, 0.06, 0.05, 0.05, 6, 3, '#22c55e', { closeBottom: true })]);
    });
    L.cast(7.6, 1.2, 'Le guide du temple', 'guide', "« Le dallage a 5 rangées de 5 dalles : 25 dalles, chacune avec son nombre. Lis la stèle avant de marcher dessus ! »");
    L.cast(3.2, 7.2, 'Une étudiante', 'exploratrice', "« Je recopie les nombres des dalles. Le plus grand est 50, le plus petit est 9. L'écart entre les deux : 41. »");
    /* ---------- dans le sanctuaire : les disques du soleil, des tours de Hanoï en pierre ---------- */
    L.box(8.4, 9.3, 1.3, 0.44, 0.16, '#8f8168', { top: '#a8977a' }); for (const d of [-0.42, 0, 0.42]) L.cyl(8.4 + d, 9.3, 0.02, 0.4, '#57534e', { z: 0.16, ghost: true });
    const soleil = { fait: false };
    const jeuHanoi = L.gadget({ id: 'hanoi', x: 8.4, y: 8.62, at: [8.4, 9.3, 1.0], r: 0.5, name: 'Les disques du soleil', verb: 'Déplacer', icon: '🗼', dur: 1.5,
      text: "Trois tiges de pierre sur un autel, et trois disques empilés sur la première, du plus grand au plus petit. Gravé dessous : « Porte le soleil d'une tige à l'autre. Un seul disque à la fois, et jamais un grand sur un petit. »",
      game: { kind: 'hanoi', n: 3, skin: { cols: ['#facc15', '#f59e0b', '#dc2626'] }, rule: 'Amène les trois disques sur la tige de droite. Touche une tige pour prendre son disque du dessus, puis une autre pour le poser. Un grand disque ne se pose jamais sur un plus petit.' },
      fire: () => { soleil.fait = true; }, again: 'Avec 3 disques, il faut au moins 7 coups : 2 × 2 × 2 − 1. Avec 4 disques, il en faudrait 15.' });
    [['#dc2626', 0.17], ['#f59e0b', 0.13], ['#facc15', 0.09]].forEach(([col, r], k) => L.anim([makeCylPart(0, 0, 0, r, 0.06, 14, col, col, { closeBottom: true })], () => (L.atTable(jeuHanoi) ? M4.T(0, 0, -50) : M4.T(X(8.4 + (soleil.fait ? 0.42 : -0.42)), Y(9.3), 0.17 + k * 0.065))));
    L.passage(6, 0.4, 'La jungle', 'jungle');
    L.passage(11.3, 8.7, 'Le passage secret', 'totem', "Derrière une tenture de lianes, un passage descend dans le noir… Une dalle le ferme encore : retrouve d'abord la clé de serrage, l'archéologue saura l'ouvrir.");
    L.spot(6, 4, 0.5, '🎯', 'Le centre du dallage', 'La dalle 50 est au centre du dallage, au point (6 ; 4) : deux rangées de chaque côté, deux rangées devant et derrière.');
    L.spawn(6, 0.9);
    return C;
  },
  quest: {
    title: 'Les dalles du temple perdu', piece: 'la clé de serrage',
    intro: "La porte du temple s'est refermée derrière toi. La salle est carrée ; l'origine du repère est dans son coin, et 1 carreau = 2 m. Au sol, 25 dalles portent chacune un nombre : elles ouvrent les portes de pierre… et elles vont te servir à suivre la piste du Chat des Ruines, qui a filé avec la clé de serrage du Compas d'Or.",
    steps: [
      { lvl: '6e', title: "L'archéologue", at: [6, 1], who: { id: 'archeotemple', name: "L'archéologue", look: 'archeologue', off: [-0.6, 0.2] },
        clue: "L'archéologue t'attend juste après la porte, au point (6 ; 1).",
        hint: "Abscisse 6, ordonnée 1 : tout près de l'entrée, dans l'allée centrale.",
        found: "« Regarde ce dallage : chaque dalle porte un nombre. Le Chat des Ruines a sauté de dalle en dalle… Mon assistant est debout sur la dalle qui porte le nombre 5 × 5. »" },
      { lvl: '6e', title: "L'assistant", at: [5, 3], who: { id: 'assistant', name: "L'assistant", look: 'ouvrier', off: [-0.5, -0.5] },
        clue: "L'assistant est debout sur la dalle qui porte le nombre 5 × 5. Trouve cette dalle sur le dallage.",
        hint: "5 × 5 = 25. Cherche la dalle 25, puis lis ses coordonnées sur les deux axes.",
        found: "« 5 × 5 = 25, et la dalle 25 est au point (5 ; 3). Le chat a ensuite bondi au symétrique de la dalle (4 ; 2) par rapport au centre du dallage, la dalle (6 ; 4). »",
        quiz: { q: 'La dalle 25 est au point (5 ; 3). Quel nombre porte la dalle du point (7 ; 3) ?', opts: ['15', '32', '24', '46'], ok: 0, why: 'On garde l\'ordonnée 3 et on avance de deux dalles : 25, 32, 15. La dalle (7 ; 3) porte le nombre 15.' },
        proof: [['pt', [5, 3], 'dalle 25']] },
      { lvl: '5e', title: "À l'autre bout du dallage", at: [8, 6],
        clue: "Le chat a bondi au symétrique de la dalle (4 ; 2) par rapport au centre du dallage, la dalle (6 ; 4).",
        hint: "De (4 ; 2) à (6 ; 4), on avance de 2 en abscisse et de 2 en ordonnée. Refais le même déplacement à partir de (6 ; 4).",
        trace: 'pattes', found: "6 + 2 = 8 et 4 + 2 = 6 : la dalle (8 ; 6), qui porte le nombre 16. Des traces de pattes mènent vers le sanctuaire…",
        proof: [['seg', [4, 2], [8, 6], 1], ['pt', [4, 2], ''], ['pt', [6, 4], 'centre'], ['pt', [8, 6], 'symétrique']] },
      { lvl: '6e', title: 'La chatte de la gardienne', at: [6, 7], who: { id: 'livr', name: 'La gardienne du temple', look: 'chaman', off: [0.6, 0.3] },
        deliver: { item: { name: 'la chatte de la gardienne', kind: 'cat', col: '#d6d3d1', col2: '#78716c' }, spots: [[7, 5], [4, 5], [7, 2]],
          wrong: p => `« Ce n'est pas Pyramide ! Ce chat-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). La mienne dort sur la dalle dont le nombre est le triple de 15. »` },
        clue: "La gardienne attend devant la porte du sanctuaire, au point (6 ; 7). Sa chatte Pyramide dort sur la dalle dont le nombre est le triple de 15. Trois chats gris se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Le triple de 15 : 3 × 15 = 45. Cherche la dalle 45.",
        found: "« Pyramide ! » Elle dormait sur la dalle 45, au point (7 ; 5). « Elle a vu le voleur gratter la pierre sculptée, au point (9 ; 4), puis filer… »",
        proof: [['pt', [7, 5], 'dalle 45'], ['pt', [6, 7], '']] },
      { lvl: '6e', title: 'La pierre sculptée', at: [4, 7],
        code: { kind: 'mayas', msg: [['Abscisse : ', 12, ' − ', 8], ['Ordonnée : ', 14, ' ÷ ', 2]], sign: { at: [9, 4], name: 'la pierre sculptée' }, paper: { at: [4, 1] } },
        clue: "Le voleur a gratté un message sur la pierre sculptée, au point (9 ; 4) : deux calculs écrits avec des points et des barres, comme les Mayas. Le carnet de l'explorateur explique ces signes : il est tombé au point (4 ; 1). Ramasse-le, lis la pierre, puis va au point que donnent les calculs.",
        hint: "Ouvre ta sacoche : dans le carnet, un point vaut 1 et une barre vaut 5. Deux barres et deux points, c'est 5 + 5 + 2. Traduis chaque nombre, puis calcule.",
        trace: 'griffure', found: "12 − 8 = 4 et 14 ÷ 2 = 7 : le point (4 ; 7). Sur cette dalle, une griffure toute fraîche…",
        quiz: { q: 'Chez les Mayas, que vaut un nombre écrit avec 3 barres et 4 points ?', opts: ['19', '34', '7', '15'], ok: 0, why: '3 barres valent 3 × 5 = 15, et 4 points valent 4 : 15 + 4 = 19.' },
        proof: [['pt', [4, 7], '(4 ; 7)']] },
      { lvl: '6e', title: 'Le voleur', at: [9, 7], who: { id: 'chatruines', ...THIEF('Le Chat des Ruines', '#78716c', '#44403c'), off: [0.45, 0.4] },
        clue: "Une griffure sur une dalle : « Mon abscisse : 81 ÷ 9. Mon ordonnée : 56 ÷ 8. » Trouve la cachette.",
        hint: "81 ÷ 9 = 9, car 9 × 9 = 81. Et 56 ÷ 8 = 7, car 7 × 8 = 56.",
        found: "Le Chat des Ruines, derrière la colonne ! « Miaou… 81 ÷ 9 = 9 et 56 ÷ 8 = 7 : le point (9 ; 7). Voilà la clé de serrage. » Il te reste les trois portes de pierre à ouvrir : lis la stèle !",
        proof: [['pt', [9, 7], '(9 ; 7)']] }
    ]
  }
};
