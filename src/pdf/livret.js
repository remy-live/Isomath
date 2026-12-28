/* Le livret des enquêtes : la mise en page. D'abord l'histoire et les énigmes, puis les réponses, avec le plan du monde où chaque point porte le numéro de son étape.
   livretPdf(fiches, vues) : un seul monde, un document court ; plusieurs, un livre avec couverture, sommaire et réponses en annexe.
   fiches : game/fiche.js. vues : { id : { photo, plans } }, prises par debug/seance.js ; photo et plan : { jpg, l, h } ; un plan porte aussi son étage, son carré (vue) et son origine (math). */
import { typo } from '../core/util.js';
import { largeur, MM, nouveauPdf } from './pdf.js';

const ENCRE = '#1d2733', GRIS = '#5a6675', TEAL = '#0f766e', FILET = '#d5dbe1', FOND = '#f3f5f7', MARGE = 17 * MM, HAUT = 16 * MM, BAS = 19 * MM;
const LETTRES = 'ABCDEF';

/* ---------- le texte : des morceaux ['texte', { b, col }] mis en lignes dans une largeur ---------- */
function texteBloc(morceaux, w, { taille = 10, inter = 1.42, col = ENCRE, b = false } = {}) {
  const lignes = [[]]; let mot = [], lm = 0, x = 0; const esp = largeur(' ', 'r', taille);
  const finMot = () => { if (!mot.length) return; let l = lignes.at(-1); if (x > 0 && x + esp + lm > w) { l = []; lignes.push(l); x = 0; } if (x > 0) x += esp; for (const m of mot) { l.push({ ...m, x }); x += m.w; } mot = []; lm = 0; };
  for (const m of [].concat(morceaux)) {
    const [t, o] = typeof m === 'string' ? [m, {}] : m, f = o.b ?? b ? 'b' : 'r', c = o.col || col;
    typo(t).split(/( |\n)/).forEach(s => { if (s === ' ') finMot(); else if (s === '\n') { finMot(); lignes.push([]); x = 0; } else if (s) { const lg = largeur(s, f, taille); mot.push({ t: s, f, c, w: lg }); lm += lg; } });
  }
  finMot(); const pas = taille * inter;
  return { h: lignes.length * pas, poser(d, X, Y) { lignes.forEach((l, i) => { for (const m of l) d.texte(X + m.x, Y + i * pas + taille * (0.36 + inter / 2), m.t, { f: m.f, taille, col: m.c }); }); } };
}
/* des blocs l'un sous l'autre : [bloc, espace après, décalage à droite] */
const pile = l => { const h = l.reduce((a, [b, e]) => a + b.h + e, 0); return { h, poser(d, X, Y) { let y = Y; for (const [b, e, dx = 0] of l) { b.poser(d, X + dx, y); y += b.h + e; } } }; };
const encadre = (bloc, w, { px = 8, py = 6, fond = FOND, trait, r = 5 } = {}) => ({ h: bloc.h + 2 * py, poser(d, X, Y) { d.rect(X, Y, w, this.h, { fond, trait, r }); bloc.poser(d, X + px, Y + py); } });
const pastille = (d, x, y, t, { fond = '#e3f1ef', col = TEAL, taille = 8 } = {}) => { const w = largeur(t, 'b', taille) + taille * 1.3; d.rect(x, y, w, taille * 1.7, { fond, r: taille }); d.texte(x + taille * 0.65, y + taille * 1.2, t, { f: 'b', taille, col }); return w; };
const numero = (d, x, y, n, r, col = TEAL) => { d.disque(x, y, r, { fond: col, trait: '#ffffff', ep: r * 0.14 }); const t = String(n), s = r * 1.25; d.texte(x - largeur(t, 'b', s) / 2, y + s * 0.36, t, { f: 'b', taille: s, col: '#ffffff' }); };

/* ---------- la page qui se remplit ---------- */
const feuille = d => ({
  d, x: MARGE, w: d.L - 2 * MARGE, y: 0,
  neuve() { d.page(); this.y = HAUT; },
  place(h) { if (this.y + h > d.H - BAS) this.neuve(); },   /* s'il ne reste pas h, on tourne la page */
  bloc(b, apres = 0, dx = 0) { this.place(b.h); b.poser(d, this.x + dx, this.y); this.y += b.h + apres; }
});

/* ---------- l'histoire ---------- */
const etapeBloc = (e, w) => {
  const g = 24, l = w - g, B = [];
  B.push([texteBloc([[e.titre, { b: true }]], l - 40, { taille: 11.5, inter: 1.3 }), 3, g], [texteBloc([[e.enonce, {}]], l, { taille: 10.6, b: true }), 4, g]);
  if (e.code) B.push([encadre(texteBloc([[`Le message (${e.code.nom.toLowerCase()}). `, { b: true }], e.code.texte, ...(e.code.papier ? [[` À trouver d'abord, en ${e.code.papier.ou} : ${e.code.papier.nom}.`, { col: GRIS }]] : [])], l - 16, { taille: 9.6 }), l, { fond: '#ffffff', trait: '#b8c0ca' }), 4, g]);
  B.push([texteBloc([...(e.parle ? [[`${e.qui}. `, { b: true }]] : []), e.histoire], l, { taille: 9.8, col: '#33414f' }), 4, g]);
  if (e.question) {
    const q = texteBloc([['Question. ', { b: true }], e.question.texte], l - 16, { taille: 9.6 }), cw = (l - 16 - 10) / 2, opts = e.question.choix.map((o, i) => texteBloc([[`${LETTRES[i]}  `, { b: true, col: TEAL }], o], cw, { taille: 9.6 })), rang = []; for (let i = 0; i < opts.length; i += 2) rang.push(opts.slice(i, i + 2));
    const grille = { h: rang.reduce((a, r) => a + Math.max(...r.map(o => o.h)) + 1, 0), poser(d, X, Y) { let y = Y; for (const r of rang) { r.forEach((o, i) => o.poser(d, X + i * (cw + 10), y)); y += Math.max(...r.map(o => o.h)) + 1; } } };
    B.push([encadre(pile([[q, 3], [grille, 0]]), l), 2, g]);
  }
  if (e.enigme) B.push([encadre(texteBloc([['Énigme, à faire dans le jeu. ', { b: true }], e.enigme.texte], l - 16, { taille: 9.6 }), l), 2, g]);
  const P = pile(B); return { h: P.h, poser(d, X, Y) { P.poser(d, X, Y); numero(d, X + 8, Y + 8, e.n, 8); const t = e.niveau, tw = largeur(t, 'b', 8) + 10.4; pastille(d, X + w - tw, Y + 1, t); } };
};
const manipBloc = (m, i, w) => texteBloc([[`${i + 1}. ${m.nom}. `, { b: true }], m.texte, ...m.questions.map(q => [` ${q.texte}`, { col: TEAL }]), m.combien ? ` ${m.combien} à retrouver dans le lieu.` : '', ...m.choix.map(c => `\n• ${c.texte}`)], w, { taille: 8.8, inter: 1.38 });

/* des blocs sur deux colonnes : équilibrées quand tout tient sur la page ; sinon on la remplit, et la suite passe à la page d'après */
function deuxColonnes(F, blocs) {
  const cw = (F.w - 18) / 2, hs = blocs.map(f => f(cw).h + 6), total = hs.reduce((a, b) => a + b, 0);
  let k = 0, h = 0; while (k < hs.length && h + hs[k] / 2 < total / 2) h += hs[k++];
  const H1 = Math.max(h, total - h); if (F.y + H1 > F.d.H - BAS) {
    let col = 0, y = F.y; const i = blocs.findIndex(f => { const b = f(cw); if (y + b.h > F.d.H - BAS) { if (col) return true; col = 1; y = F.y; } b.poser(F.d, F.x + col * (cw + 18), y); y += b.h + 6; return false; });
    F.neuve(); if (i >= 0) deuxColonnes(F, blocs.slice(i)); return;
  }
  let y = F.y; blocs.forEach((f, i) => { if (i === k) y = F.y; f(cw).poser(F.d, F.x + (i >= k ? cw + 18 : 0), y); y += hs[i]; }); F.y += H1;
}

function histoire(F, f, k, vue, seul) {
  const { d } = F; F.neuve(); d.ancre(`h-${f.id}`); d.signet(seul ? 'L\'histoire' : `${k}. ${f.titre}`);
  let x = F.x + d.texte(F.x, F.y + 9, seul ? f.nom : `Enquête ${k}`, { f: 'b', taille: 9.5, col: TEAL }) - F.x + 8; for (const n of f.niveaux) x += pastille(d, x, F.y - 1, n) + 4;
  { const t = 'Aller aux réponses', w = largeur(t, 'b', 9); d.texte(F.x + F.w - w, F.y + 9, t, { f: 'b', taille: 9, col: TEAL }); d.lien(F.x + F.w - w, F.y - 2, w, 14, `r-${f.id}`); } F.y += 17;
  F.bloc(texteBloc([[f.titre, { b: true }]], F.w, { taille: 22, inter: 1.18 }), 3);
  F.bloc(texteBloc(seul ? f.meta : `${f.nom} · ${f.meta}`, F.w, { taille: 9.2, col: GRIS }), 9);
  if (vue) { const h = F.w * vue.photo.h / vue.photo.l; d.poser(d.photo(vue.photo), F.x, F.y, F.w, h, 7); F.y += h + 11; }
  F.bloc(texteBloc(f.intro, F.w, { taille: 11.4 }), 6); F.bloc(texteBloc(['À retrouver : ', [f.piece, { b: true }], '.'], F.w, { taille: 9.8 }), 14);
  for (const e of f.etapes) F.bloc(etapeBloc(e, F.w), 13);
  if (!f.manips.length) return;
  F.place(90); F.y += 4; F.bloc(texteBloc([['À essayer sur place', { b: true }]], F.w, { taille: 12.5 }), 5); deuxColonnes(F, f.manips.map((m, i) => w => manipBloc(m, i, w)));
}

/* ---------- les réponses ---------- */
/* le plan, et le numéro de chaque étape à son point ; deux étapes au même endroit : les pastilles se touchent au lieu de se cacher */
function planBloc(d, p, f, cote) {
  const k = d.photo(p.im), [x0, y0, s] = p.vue, titre = f.etages ? 14 : 0, r = Math.max(6, cote * 0.032);
  return { h: cote + titre, l: cote, poser(q, X, Y) {
    if (titre) q.texte(X, Y + 9, `Étage ${String(p.etage).replace('-', '−')}`, { f: 'b', taille: 9.5, col: GRIS });
    q.poser(k, X, Y + titre, cote, cote, 6); q.rect(X, Y + titre, cote, cote, { trait: FILET, ep: 0.8, r: 6 }); const mis = [];
    for (const e of f.etapes) { if (f.etages && (e.etage ?? 0) !== p.etage) continue; let px = X + (e.at[0] + p.math[0] - x0) / s * cote; const py = Y + titre + cote - (e.at[1] + p.math[1] - y0) / s * cote; while (mis.some(m => Math.hypot(m[0] - px, m[1] - py) < r * 1.7)) px += r * 1.8; mis.push([px, py]); numero(q, px, py, e.n, r, '#c2410c'); }
  } };
}
const reponseBloc = (e, w) => {
  const g = 22, pw = 82, lw = w - g - pw - 8, M = [];
  if (e.livre) M.push(`C'est là que se trouve ${e.livre.nom} (leurres en ${e.livre.leurres.join(' et ')}) ; à rapporter ${e.livre.ou}. `);
  if (e.code) M.push('Message décodé : ', [e.code.clair, { b: true }], '. ');
  M.push(e.aide); if (e.calculs.length) M.push([` ${e.calculs.join(' ; ')}.`, { b: true }]);
  const B = [[texteBloc(M, lw, { taille: 9.3 }), 2]]; if (e.enigme) B.push([texteBloc(['Énigme : ', [e.enigme.reponse, { b: true }]], lw, { taille: 9.3 }), 2]); if (e.question) B.push([texteBloc(['Question : ', [`${LETTRES[e.question.bonne]}. ${e.question.choix[e.question.bonne]}`, { b: true }], [`. ${e.question.pourquoi}`, { col: GRIS }]], lw, { taille: 9.3 }), 2]);
  const P = pile(B), pt = texteBloc([[e.point, { b: true }]], pw, { taille: 9.8 }), h = Math.max(P.h, pt.h, 18) + 9;
  return { h, poser(d, X, Y) { d.trait(X, Y, X + w, Y, { col: FILET }); numero(d, X + 8, Y + 13, e.n, 7, '#c2410c'); pt.poser(d, X + g, Y + 5); P.poser(d, X + g + pw + 8, Y + 5); } };
};
function reponses(F, f, k, vue, seul) {
  const { d } = F, manips = f.manips.map((m, i) => ({ m, i })).filter(({ m }) => m.questions.length || m.choix.length || m.jeu);
  if (seul) F.neuve(); else if (F.y > HAUT + 1) { F.y += 16; F.place(330); }
  d.ancre(`r-${f.id}`, F.y - 4); d.signet(seul ? 'Les réponses' : `${k}. ${f.titre}`, seul ? 0 : 1, F.y - 4);
  const t = seul ? 'Les réponses' : `${k}. ${f.titre}`, taille = seul ? 21 : 13.5; d.lien(F.x, F.y, largeur(t, 'b', taille), taille * 1.3, `h-${f.id}`); F.bloc(texteBloc([[t, { b: true }], [`   ${f.nom}`, { b: false, col: GRIS }]], F.w, { taille, inter: 1.25 }), 8);
  if (vue && vue.plans.length) {
    const n = vue.plans.length, par = n === 1 ? 1 : 3, cote = n === 1 ? (seul ? 108 * MM : 74 * MM) : (F.w - 2 * 12) / 3;
    for (let i = 0; i < n; i += par) { const L = vue.plans.slice(i, i + par).map(p => planBloc(d, p, f, cote)), h = L[0].h; F.place(h); const x0 = F.x + (F.w - L.length * cote - (L.length - 1) * 12) / 2; L.forEach((b, j) => b.poser(d, x0 + j * (cote + 12), F.y)); F.y += h + 11; }
  }
  for (const e of f.etapes) F.bloc(reponseBloc(e, F.w));
  if (!manips.length) return;
  F.y += 6; const M = [[texteBloc([['À essayer sur place', { b: true }]], F.w - 18, { taille: 9.6 }), 3]];
  for (const { m, i } of manips) { const R = [`${i + 1}. ${m.nom} : `]; m.questions.forEach((q, j) => R.push(j ? ' puis ' : '', [q.reponse, { b: true }], [` (${q.aide})`, { col: GRIS }])); if (m.choix.length) R.push([m.choix.map(c => c.bonne).join(', '), { b: true }], [' (dans l\'ordre des quatre énoncés)', { col: GRIS }]); if (m.jeu) R.push(m.jeu); M.push([texteBloc(R, F.w - 18, { taille: 9 }), 2.5]); }
  /* l'encadré se coupe entre deux lignes quand la page est finie */
  let lot = []; const poserLot = () => { if (lot.length) F.bloc(encadre(pile(lot), F.w, { px: 9, py: 7 }), 6); lot = []; };
  for (const b of M) { const h = lot.reduce((a, [q, e]) => a + q.h + e, 0) + b[0].h + b[1] + 14; if (lot.length && F.y + h > d.H - BAS) { poserLot(); F.neuve(); } lot.push(b); } poserLot();
}

/* ---------- le livre ---------- */
function couverture(F, fiches, vue) {
  const { d } = F, n = fiches.reduce((a, f) => a + f.etapes.length, 0); d.page(); d.signet('Couverture'); d.texte(MARGE, 24 * MM, 'IsoMacro', { f: 'b', taille: 13, col: TEAL }); d.texte(MARGE + largeur('IsoMacro', 'b', 13) + 8, 24 * MM, 'Enquêtes à Géomé-Ville', { taille: 13, col: GRIS });
  if (vue) { const h = F.w * vue.photo.h / vue.photo.l; d.poser(d.photo(vue.photo), MARGE, 96 * MM, F.w, h, 9); }
  d.texte(MARGE, 226 * MM, 'Le livret des enquêtes', { f: 'b', taille: 36 }); d.texte(MARGE, 238 * MM, `${fiches.length} mondes, ${n} énigmes, de la 6e à la 3e.`, { taille: 13.5 }); d.texte(MARGE, 246 * MM, 'Les histoires d\'abord, les réponses en annexe.', { taille: 13.5 });
}
function sommaire(F, fiches) {
  const { d } = F, cw = (F.w - 22) / 2, lignes = Math.ceil((fiches.length + 1) / 2), pas = Math.min(19.4, (d.H - HAUT - BAS - 34) / lignes); F.neuve(); const page = d.n; d.signet('Les enquêtes'); d.texte(F.x, F.y + 18, 'Les enquêtes', { f: 'b', taille: 21 });
  /* les numéros de page ne sont connus qu'à la fin : on revient les écrire */
  return () => d.surPage(page, () => [...fiches.map((f, i) => [`h-${f.id}`, String(i + 1), f.titre, `${f.nom} · ${f.niveaux.join(', ')}`]), ['annexe', '', 'Annexe : les réponses', '']].forEach(([cible, n, t, s], i) => {
    const X = F.x + (i >= lignes ? cw + 22 : 0), Y = HAUT + 34 + (i % lignes) * pas, p = String(d.pageDe(cible)); let titre = t; while (largeur(titre, 'b', 8.6) > cw - 44) titre = `${titre.replace(/…$/, '').slice(0, -1)}…`;
    d.texte(X, Y + 8, n, { taille: 8.6, col: GRIS }); d.texte(X + 17, Y + 8, titre, { f: 'b', taille: 8.6 }); d.texte(X + 17, Y + 16, s, { taille: 7, col: GRIS }); d.texte(X + cw - largeur(p, 'r', 8.6), Y + 8, p, { taille: 8.6 }); d.lien(X, Y, cw, pas, cible); }));
}

export async function livretPdf(fiches, vues, numeros) {
  const seul = fiches.length === 1, d = nouveauPdf(seul ? `${fiches[0].titre} — IsoMacro` : 'IsoMacro — Le livret des enquêtes'), F = feuille(d); let finir = () => {};
  if (!seul) { couverture(F, fiches, vues.neopolis || Object.values(vues)[0]); finir = sommaire(F, fiches); }
  fiches.forEach((f, i) => histoire(F, f, numeros ? numeros[i] : i + 1, vues[f.id], seul));
  if (!seul) { F.neuve(); d.ancre('annexe'); d.signet('Annexe : les réponses'); F.bloc(texteBloc([['Annexe : les réponses', { b: true }]], F.w, { taille: 21 }), 6); F.bloc(texteBloc('Pour chaque étape : le point à trouver, puis la démarche (c\'est l\'aide donnée par le jeu). Dans les histoires, les points de suspension remplacent ce qui donnerait la solution. Sur les plans, chaque point porte le numéro de son étape.', F.w, { taille: 10 }), 12); }
  fiches.forEach((f, i) => reponses(F, f, numeros ? numeros[i] : i + 1, vues[f.id], seul));
  finir(); for (let n = seul ? 1 : 2; n <= d.n; n++) d.surPage(n, () => { const t = `${n} / ${d.n}`; d.texte((d.L - largeur(t, 'r', 8)) / 2, d.H - 9 * MM, t, { taille: 8, col: GRIS }); if (seul) d.texte(MARGE, d.H - 9 * MM, 'IsoMacro', { f: 'b', taille: 8, col: TEAL }); });
  return d.fichier();
}
