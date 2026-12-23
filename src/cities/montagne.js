/* Col-des-Cimes — une vraie station de ski, sans rues : de la neige, trois chalets, le téléphérique jusqu'au Pic du Compas, la piste, la patinoire.
   Repère : origine dans le coin de la station, 1 carreau = 50 m, coordonnées de 0 à 16 (5e : températures et altitudes, nombres relatifs, vitesses).
   Neuf manipulations : téléphérique, descente à ski, patinoire (trois où l'on est emmené), bonhomme de neige, canon à neige, thermomètre, chocolat chaud,
   cor des Alpes, moufles à ramasser. Et aussi : la course d'orientation du pisteur, la poursuite de Flocon le chapardeur. */
import { M4 } from '../core/math3d.js';
import { fmtCoord, TAU } from '../core/util.js';
import { THIEF } from '../game/characters.js';
import { GAD } from '../game/gadgets.js';
import { makeBallPart, makeBoxPart, makeConePart, makeRodPart } from '../geom/primitives.js';
import { fxItem, fxRise, fxShow, fxSpray } from '../world/lieu-fx.js';
import { makeLieu } from '../world/lieu.js';

const NEIGE = '#f1f5f9', DAMEE = '#e2e8f0';
const PIC = { x: 12.5, y: 12.5, s: 1.8 }, RAYON = 0.86 * PIC.s, HAUT = 2.2 * PIC.s;   /* le Pic du Compas : son pied est un cercle, son sommet est à HAUT */
const picZ = (x, y) => Math.max(0, HAUT * (1 - Math.hypot(x - PIC.x, y - PIC.y) / RAYON) * 0.92);   /* la pente, à peu près un cône */
const GARE = [6.5, 8], PATIN = [11, 3.6];

export default {
  id: 'montagne',
  label: 'Col-des-Cimes', icon: '🏔️', meta: '1 carreau = 50 m • origine dans le coin de la station', yaw: 0.7, pitch: 0.84, showGrid: true, showAxes: true,
  build() {
    const { C, L } = makeLieu('montagne', { half: 8, origin: 'coin', ground: NEIGE, seed: 457, walkers: 9, dust: '#ffffff', crowd: ['skieuse', 'kid', 'guide', 'skieuse', 'berger', 'kid', 'tourist', 'skieuse', 'elder'] });
    const X = L.X, Y = L.Y;
    /* ---------- la neige damée : le front de neige, les chemins entre les chalets ---------- */
    L.rect(6.9, 0, 9.1, 9.2, DAMEE); L.rect(1.4, 3.8, 15, 5.0, DAMEE); L.path([[9, 9], [10.4, 10.6], [10.9, 12.4]], 1.1, DAMEE); L.path([[12.5, 10.4], [12.2, 8], [9.1, 6.6]], 1.2, '#e8eef6');
    /* ---------- le village : trois chalets, le sapin de la place ---------- */
    L.lm('chalet', 3, 2.6, 0, 'Le chalet du pisteur', { s: 1.3, at: [3, 3], text: 'Le chalet du pisteur : skis, pelles et traîneau de secours.' });
    L.lm('chalet', 5.4, 2.2, 0.2, '', { s: 1.1 }); L.lm('chalet', 2.6, 6.4, -0.3, 'Le refuge', { s: 1.25, at: [3, 6], text: 'Le refuge : soupe chaude, 24 couchettes, et un poêle qui ronfle.' });
    L.prop('tree', 5.6, 6.2, 'pine');
    /* ---------- le Pic du Compas, le téléphérique ---------- */
    L.lm('sommet', PIC.x, PIC.y, 0, 'Le Pic du Compas', { s: PIC.s, at: [12, 12], text: 'Le Pic du Compas : 2 200 m d\'altitude. Le village, lui, est à 1 200 m.' });
    L.lm('telepherique', GARE[0], GARE[1], 0, 'La gare du téléphérique', { s: 1.3, at: [6, 8], text: 'La gare du téléphérique : une cabine toutes les 6 minutes.' });
    const CABLE = [[GARE[0], GARE[1], 2.3], [PIC.x - 0.25, PIC.y - 0.25, HAUT + 0.35]];
    L.rod(CABLE[0], CABLE[1], 0.012, '#1f2937');
    const cabineAt = k => CABLE[0].map((v, i) => v + (CABLE[1][i] - v) * k);
    const monte = () => { if (GAD.ride !== cabine) return 0; const u = cabine.t / cabine.ride.dur; return Math.min(1, Math.max(0, (u - 0.1) / 0.3), Math.max(0, (0.9 - u) / 0.3)); };   /* 0 en gare, 1 au sommet */
    const cabine = L.gadget({ id: 'telepherique', x: GARE[0], y: GARE[1] - 1.05, at: [GARE[0], GARE[1], 2.9], r: 0.5, name: 'Le téléphérique', verb: 'Monter dans', icon: '🚡', dur: 13,
      text: "La cabine du téléphérique monte du village (1 200 m d'altitude) au Pic du Compas (2 200 m). Elle s'élève de 5 mètres chaque seconde.",
      ask: { q: 'Combien de secondes dure la montée ?', answer: 200, hint: 'Dénivelé : 2 200 − 1 200 = 1 000 m. Combien de fois 5 m dans 1 000 m ?' },
      ride: { dur: 13, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), p = cabineAt(monte()); return [X(p[0]), Y(p[1] - 1.05 * (1 - on)), (p[2] - 0.62) * on, 0.6]; } },
      sfx: [[150, 0.8, 'sine', 0.05, 1.2], [150, 0.8, 'sine', 0.05, 8]], landed: 'Aller et retour : 1 000 m de dénivelé à chaque trajet, 200 secondes de montée.' });
    L.anim([makeBoxPart(-0.2, -0.16, -0.66, 0.4, 0.32, 0.36, '#dc2626', '#f8fafc', { includeBottom: true }), makeBoxPart(-0.21, -0.17, -0.5, 0.42, 0.34, 0.12, '#bae6fd', '#bae6fd', { alpha: 0.6, includeBottom: true }), makeRodPart([0, 0, -0.3], [0, 0, 0], 0.012, '#475569')],
      () => { const p = cabineAt(monte()); return M4.mul(M4.T(X(p[0]), Y(p[1]), p[2]), M4.RZ(0.6)); });
    /* ---------- la descente à ski : le tire-fesses monte tout droit, on redescend en lacets de l'autre côté ---------- */
    const DEP = [PIC.x - RAYON - 0.35, PIC.y], ARR = [PIC.x, PIC.y - RAYON - 0.4];
    L.rod([DEP[0] + 0.15, DEP[1] + 0.3, 0.5], [PIC.x - 0.2, PIC.y + 0.3, HAUT + 0.1], 0.01, '#475569'); L.cyl(DEP[0] + 0.15, DEP[1] + 0.3, 0.03, 0.5, '#475569', { ghost: true });
    const skiAt = u => {
      if (u < 0.45) { const k = u / 0.45, x = DEP[0] + (PIC.x - DEP[0]) * k; return [x, PIC.y, picZ(x, PIC.y), 0]; }
      const k = (u - 0.45) / 0.55, y = PIC.y + (ARR[1] - PIC.y) * k, x = PIC.x + 0.55 * Math.sin(k * 3 * Math.PI) * Math.sin(k * Math.PI);   /* trois virages, plus serrés en haut et en bas */
      return [x, y, picZ(x, y), -1.57 + 0.9 * Math.cos(k * 3 * Math.PI)];
    };
    const ski = L.gadget({ id: 'ski', x: DEP[0], y: DEP[1], at: [DEP[0] + 0.5, DEP[1], 1.2], r: 0.5, name: 'La piste du Pic', verb: 'Chausser les skis pour', icon: '⛷️', dur: 10,
      text: "Le tire-fesses du Pic et sa piste rouge. La piste descend de 1 000 m de dénivelé sur 4 km de long, et un bon skieur la dévale à 10 mètres par seconde.",
      ask: { q: 'Combien de secondes ce skieur met-il pour descendre les 4 km ?', answer: 400, hint: '4 km = 4 000 m. À 10 m par seconde : 4 000 ÷ 10.' },
      ride: { dur: 10, ease: false, at: u => { const q = skiAt(u); return [X(q[0]), Y(q[1]), q[2], q[3]]; }, walk: u => (u < 0.45 ? 0 : 0.25) }, sfx: [[700, 0.5, 'sawtooth', 0.03, 4.6], [500, 0.5, 'sawtooth', 0.03, 6.5]],
      landed: 'Schuss ! 4 km en 400 secondes : un peu moins de 7 minutes de descente.' });
    fxSpray(L, ski, ARR[0], ARR[1] + 0.3, 0.05, 10, ['#ffffff', '#e2e8f0'], 0.5, 0.35, { rate: 1.3 });
    /* ---------- la patinoire : une boucle en huit sur la glace ---------- */
    L.lm('patinoire', PATIN[0], PATIN[1], 0, 'La patinoire', { s: 1.7, at: [11, 4], text: 'La patinoire : un rectangle de glace de 60 m sur 30 m.' });
    L.gadget({ id: 'patinoire', x: PATIN[0], y: PATIN[1] + 1.15, at: [PATIN[0], PATIN[1], 1.1], r: 0.5, name: 'La patinoire', verb: 'Patiner sur', icon: '⛸️', dur: 9,
      text: "La patinoire du Col : un rectangle de glace de 60 m sur 30 m. On la loue à l'heure, et la surfaceuse repasse toutes les 45 minutes.",
      ask: { q: 'Quelle est l\'aire de la glace, en mètres carrés ?', answer: 1800, hint: 'Aire d\'un rectangle : longueur × largeur, soit 60 × 30.' },
      ride: { dur: 9, ease: false, at: u => { const on = Math.min(1, u / 0.1, (1 - u) / 0.1), a = Math.min(1, Math.max(0, (u - 0.1) / 0.8)) * TAU; return [X(PATIN[0] + Math.sin(a) * 0.85 * on), Y(PATIN[1] + 1.15 * (1 - on) + Math.sin(2 * a) * 0.38 * on), 0.06 * on, Math.atan2(Math.cos(2 * a) * 0.76, Math.cos(a) * 0.85)]; }, walk: () => 0.3 },
      landed: 'Un beau huit sur la glace. 1 800 m² pour toi tout seul !' });
    /* ---------- le bonhomme de neige, le canon à neige ---------- */
    const bonhomme = L.gadget({ id: 'bonhomme', x: 5.2, y: 4.4, at: [5.2, 5.4, 1.1], r: 0.5, name: 'Le bonhomme de neige', verb: 'Bâtir', icon: '⛄', toggle: true, dur: 3,
      text: "Trois boules de neige à empiler : la plus grosse mesure 80 cm de diamètre, chacune des suivantes mesure la moitié de celle du dessous.",
      ask: { q: 'Quelle est la hauteur du bonhomme, en centimètres ?', answer: 140, hint: 'Les trois diamètres : 80 cm, 40 cm, 20 cm. Additionne-les.' }, again: 'Le bonhomme de neige se monte ou fond à vue d\'œil.' });
    [[0.3, 0], [0.16, 0.52], [0.09, 0.8]].forEach(([r, z], k) => fxShow(L, bonhomme, [makeBallPart(0, 0, r, r, 10, 6, '#ffffff'), ...(k === 2 ? [makeConePart(0, -r, r, 0.02, 0.1, 6, '#f97316')] : [])], 5.2, 5.4, z, u => M4.S(Math.min(1, Math.max(0.001, u * 3 - k)))));
    L.cyl(13.6, 7.4, 0.12, 0.5, '#f59e0b', { top: '#475569' }); L.rod([13.6, 7.4, 0.5], [13.2, 7.7, 0.85], 0.07, '#475569');
    const canon = L.gadget({ id: 'canonneige', x: 14.2, y: 6.9, at: [13.6, 7.4, 1.2], r: 0.5, name: 'Le canon à neige', verb: 'Mettre en route', icon: '❄️', toggle: true, dur: 1,
      text: "Un canon à neige. Avec 1 m³ d'eau, il fabrique 2 m³ de neige. Cette nuit, il a consommé 150 m³ d'eau.",
      ask: { q: 'Combien de mètres cubes de neige a-t-il fabriqués ?', answer: 300, hint: 'Deux fois plus de neige que d\'eau.' }, again: 'Le canon à neige souffle ou se tait.' });
    fxSpray(L, canon, 13.15, 7.75, 0.9, 14, ['#ffffff', '#e0f2fe'], 1.6, 0.9, { dir: 2.5, fan: 0.6, rate: 1.4, size: 0.04 });
    /* ---------- le thermomètre, le chocolat chaud, le cor des Alpes ---------- */
    L.cyl(8.0, 6.6, 0.03, 0.9, '#475569', { ghost: true }); L.box(8.0, 6.6, 0.16, 0.05, 0.5, '#f8fafc', { z: 0.5, top: '#dc2626', ghost: true });
    L.gadget({ id: 'thermometre', x: 8.0, y: 6.05, at: [8.0, 6.6, 1.3], r: 0.5, name: 'Le thermomètre de la station', verb: 'Lire', icon: '🌡️', dur: 1.5,
      text: "Le grand thermomètre du front de neige. Ce matin, il fait 3 °C au village. Au sommet du Pic, le panneau annonce −9 °C.",
      ask: { q: 'Quel est l\'écart de température entre le village et le sommet, en degrés ?', answer: 12, hint: 'De −9 à 0 il y a 9 degrés, puis de 0 à 3 encore 3 degrés.' }, again: 'Trois degrés ici, moins neuf là-haut : couvre-toi !' });
    L.box(3.9, 5.5, 0.7, 0.45, 0.42, '#7c2d12', { top: '#fde68a' });
    const choco = L.gadget({ id: 'chocolat', x: 4.2, y: 4.85, at: [3.9, 5.5, 1.0], r: 0.5, name: 'Le comptoir à chocolat chaud', verb: 'Commander au', icon: '☕', dur: 2,
      text: "Le comptoir du refuge. Chocolat chaud : 2,50 €. Avec de la chantilly : 0,60 € de plus.",
      ask: { q: 'Combien coûtent 2 chocolats chauds avec chantilly, en centimes ?', answer: 620, hint: 'Un chocolat avec chantilly : 2,50 + 0,60 = 3,10 €. Double, puis convertis en centimes.' }, again: 'Une tasse fumante de plus !' });
    fxRise(L, choco, 3.9, 5.5, 0.5, 4, ['#f8fafc', '#e2e8f0'], 0.5, { size: 0.05 });
    L.rod([1.5, 8.6, 0.06], [2.5, 8.9, 0.5], 0.04, '#a16207');
    L.gadget({ id: 'cor', x: 2.1, y: 8.1, at: [2.0, 8.75, 0.9], r: 0.5, name: 'Le cor des Alpes', verb: 'Souffler dans', icon: '📯', dur: 2.5,
      text: "Un cor des Alpes, long de 3,40 m. Dans la vallée, le son parcourt 340 mètres chaque seconde, et l'écho revient après avoir touché la falaise d'en face, à 680 m.",
      ask: { q: 'Au bout de combien de secondes entend-on l\'écho ?', answer: 4, hint: 'Le son fait l\'aller et le retour : 2 × 680 m = 1 360 m, à 340 m par seconde.' }, sfx: [[196, 0.9, 'sawtooth', 0.06, 0], [262, 1.0, 'sawtooth', 0.06, 0.9], [196, 0.5, 'sawtooth', 0.02, 2.2]], again: 'Pooooon… et l\'écho répond.' });
    /* ---------- cinq moufles perdues dans la neige ---------- */
    [[5.4, 9.2], [14.6, 2.2], [1.4, 10.6], [9.6, 13.6], [15.2, 9.8]].forEach(([x, y], i) => {
      const q = L.gadget({ id: 'moufle' + i, group: 'moufles', first: i === 0, item: true, x, y, r: 0.5, name: i === 0 ? 'Les moufles perdues' : 'Une moufle perdue', verb: 'Ramasser', icon: '🧤',
        done: 'Cinq moufles… Cela fait deux paires, et une moufle toute seule : 5 = 2 × 2 + 1.' });
      fxItem(L, q, [makeBoxPart(-0.05, -0.035, 0, 0.1, 0.07, 0.12, ['#dc2626', '#2563eb', '#2563eb', '#dc2626', '#f59e0b'][i], '#f8fafc', { includeBottom: true })]);
    });
    /* ---------- les sapins, les gens de la station ---------- */
    L.scatter(1.3, (x, y) => Math.hypot(x - PIC.x, y - PIC.y) > RAYON + 1.3 && (x < 1.2 || y > 9.8 || x > 14.8) && !(x > 5.2 && x < 11.6), (x, y) => L.prop('tree', x, y, 'pine'));
    L.cast(7.3, 3.0, 'Une skieuse', 'skieuse', "« Mon forfait coûte 32 € la journée, et 140 € les cinq jours : 28 € par jour au lieu de 32. Quatre euros gagnés chaque matin ! »");
    L.cast(10.2, 6.2, 'Un moniteur', 'guide', "« La neige tient quand il fait moins de 0 °C. Ce matin : −9 au sommet, 3 au village. Elle tient là-haut, elle fond en bas. »");
    L.cast(4.6, 7.4, 'Le gardien du refuge', 'berger', "« Le refuge est à 1 200 m, le Pic à 2 200 m. Quand on monte de 100 m, on perd ce matin 1,2 degré : 12 degrés de moins là-haut. »");
    L.cast(12.9, 4.8, 'Une patineuse', 'sportif', "« La surfaceuse passe toutes les 45 minutes. Premier passage à 9 h 45 : jusqu'à 12 h, elle passe donc… quatre fois, si l'on compte bien. »");
    L.spot(PIC.x, PIC.y, HAUT + 0.4, '🏔️', 'Le Pic du Compas', 'Au sommet : 2 200 m et −9 °C. Au village : 1 200 m et 3 °C. Mille mètres et douze degrés d\'écart.');
    L.course(9.6, 1.6, 'Le pisteur-secouriste', 'guide');
    L.chase(13, 2, 'Flocon le chapardeur', { col: '#f8fafc', col2: '#94a3b8', boast: 'J\'ai fait fondre le bonhomme de neige. Exprès.' });
    L.spawn(8, 0.9);
    L.dress({ mix: [['bonhomme', 2], ['rocher', 4, '#94a3b8', '#64748b'], ['souche', 1], ['tronc', 1]], n: 10 });   /* petit mobilier semé au milieu des carreaux nus, loin de tout ce qui sert à l'enquête */
    L.details({ step: 0.6, mix: [['caillou', 2, ['#94a3b8', '#cbd5e1']], ['touffe', 0.7, ['#6b8f71']], ['brindille', 0.5, ['#7c5a3a']], [null, 6, ['']]] });   /* le sol n'est pas nu : petits détails semés, sur lesquels on marche */
    return C;
  },
  quest: {
    title: 'Avalanche de calculs au Col-des-Cimes', piece: 'la molette dorée',
    intro: "Bienvenue au Col-des-Cimes ! Pas de rues ici : de la neige, trois chalets, un téléphérique et le Pic du Compas. L'origine du repère est dans le coin de la station, et 1 carreau = 50 m. La molette dorée du Compas d'Or a disparu pendant la tempête… Interroge les gens de la station, et essaie tout : téléphérique, skis, patinoire !",
    steps: [
      { lvl: '5e', title: 'Le pisteur', at: [8, 2], who: { id: 'pisteur', name: 'Le pisteur', look: 'guide', off: [-0.55, 0.3] },
        clue: "Le pisteur t'attend sur le front de neige, au point (8 ; 2).",
        hint: "Abscisse 8, ordonnée 2 : avance tout droit depuis l'entrée de la station.",
        found: "« Pendant la tempête, on a forcé mon chalet : la molette dorée a disparu. La monitrice a vu des traces. Son abscisse : l'écart, en degrés, entre −4 °C et 6 °C. Son ordonnée : 2 × 5. »" },
      { lvl: '5e', title: 'La monitrice de ski', at: [10, 10], who: { id: 'skieuse', name: 'La monitrice de ski', look: 'skieuse', off: [-0.5, -0.4] },
        clue: "La monitrice de ski. Son abscisse : l'écart, en degrés, entre −4 °C et 6 °C. Son ordonnée : 2 × 5.",
        hint: "De −4 à 0, il y a 4 degrés ; de 0 à 6, encore 6 : l'écart est 10. Et 2 × 5 = 10.",
        found: "« Des traces de sabots, pas de chaussures ! Elles filaient vers le refuge. Le berger y est. Son abscisse : la température finale, en degrés : il faisait −2 °C, puis elle a monté de 5 degrés. Son ordonnée : −1 + 9. »",
        quiz: { q: 'Il fait −7 °C à l\'aube et 2 °C à midi. De combien de degrés la température a-t-elle monté ?', opts: ['9', '5', '−5', '−9'], ok: 0, why: 'De −7 à 0 : 7 degrés. De 0 à 2 : 2 degrés. En tout, 9 degrés.' },
        proof: [['pt', [10, 10], '(10 ; 10)']] },
      { lvl: '5e', title: 'Le berger', at: [3, 8], who: { id: 'berger', name: 'Le berger', look: 'berger', off: [0.55, 0.3] },
        clue: "Le berger. Son abscisse : la température finale, en degrés : il faisait −2 °C, puis elle a monté de 5 degrés. Son ordonnée : −1 + 9.",
        hint: "−2 + 5 = 3. Et −1 + 9 = 8 : le point (3 ; 8), près du cor des Alpes.",
        found: "« −2 + 5 = 3 et −1 + 9 = 8 : te voilà. Mon troupeau a eu peur d'un bouquetin. La skieuse du front de neige a perdu son chien dans la panique : elle est au point (9 ; 5). »",
        proof: [['pt', [3, 8], '(3 ; 8)']] },
      { lvl: '5e', title: 'Le chien de la skieuse', at: [9, 5], who: { id: 'livr', name: 'La skieuse', look: 'skieuse', off: [0.55, -0.3] },
        deliver: { item: { name: 'le chien de la skieuse', kind: 'dog', col: '#92400e', col2: '#f5f5f4' }, spots: [[9, 7], [9, 3], [7, 5]],
          wrong: p => `« Ce n'est pas Tartiflette ! Ce chien-là était en (${fmtCoord(p[0])} ; ${fmtCoord(p[1])}). Le mien a la même abscisse que moi, 9, et son ordonnée vaut 5 − (−2). »` },
        clue: "La skieuse est au point (9 ; 5). Son chien a la même abscisse qu'elle, et son ordonnée vaut 5 − (−2). Trois chiens se ressemblent : prends le bon (Espace) et ramène-le.",
        hint: "Soustraire −2, c'est ajouter 2 : 5 − (−2) = 5 + 2 = 7. Le point (9 ; 7).",
        found: "« Tartiflette ! » Elle était en (9 ; 7) : soustraire −2, c'est ajouter 2. « Elle aboie vers la piste… La patronne du canon à neige a tout vu. Son abscisse : −6 + 20. Son ordonnée : −3 − (−11). »",
        proof: [['seg', [9, 5], [9, 7], 1], ['pt', [9, 5], ''], ['pt', [9, 7], 'le bon']] },
      { lvl: '5e', title: 'La nivocultrice', at: [14, 8], who: { id: 'nivo', name: 'La nivocultrice', look: 'ingenieure', off: [0.4, 0.5] },
        clue: "La nivocultrice, près de son canon à neige. Son abscisse : −6 + 20. Son ordonnée : −3 − (−11).",
        hint: "−6 + 20 = 14. Et −3 − (−11) = −3 + 11 = 8 : le point (14 ; 8).",
        found: "« 14 et 8, exact ! Un bouquetin à lunettes a traversé ma neige fraîche. Il se cache là où l'abscisse et l'ordonnée valent toutes les deux l'écart entre 3 °C et −12 °C. »",
        quiz: { q: 'Combien vaut −5 − (−8) ?', opts: ['3', '−13', '−3', '13'], ok: 0, why: 'Soustraire −8, c\'est ajouter 8 : −5 + 8 = 3.' },
        proof: [['pt', [14, 8], '(14 ; 8)']] },
      { lvl: '5e', title: 'Le voleur', at: [15, 15], who: { id: 'bouquetin', ...THIEF('Le Bouquetin Oméga', '#78716c', '#e7e5e4'), off: [-0.45, -0.45] },
        clue: "Le voleur se cache là où l'abscisse et l'ordonnée valent toutes les deux l'écart, en degrés, entre 3 °C et −12 °C.",
        hint: "De −12 à 0 : 12 degrés. De 0 à 3 : 3 degrés. L'écart est 15 : le point (15 ; 15), derrière le Pic.",
        found: "Le Bouquetin Oméga, tapi derrière le Pic ! « Bêêê… 3 − (−12) = 15. Je voulais régler la météo. Tiens, ta molette. »",
        proof: [['pt', [15, 15], '(15 ; 15)']] }
    ]
  }
};
