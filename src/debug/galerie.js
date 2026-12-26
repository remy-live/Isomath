/* L'onglet « Objets 3D » : chaque chose et chaque personnage, seul, en 3D. En haut (à gauche si la zone est large), ce que l'on regarde : on le tourne au doigt, on lit ses textes, ses questions et leurs réponses.
   Dessous, tout le reste en vignettes, rangé par sorte : ce qui est dans le monde affiché (debug/objets.js), ou tout ce que contient le jeu (debug/catalogue.js).
   Dans un monde, choisir une vignette y mène aussi le détective : on voit l'objet seul dans la zone, et à sa place dans le jeu. */
import { typo } from '../core/util.js';
import { catalogue } from './catalogue.js';
import { inventaire } from './objets.js';
import { allerVoir, bouton, case_, elt, liberer, rangee, ZONE } from './outils.js';
import { fmtPt } from '../game/coords.js';
import { W } from '../game/world.js';
import { paint } from '../ui/paint.js';
import { turntable, vignette } from '../ui/vitrine.js';

/* tout : le catalogue, et non le monde ; i : le choix ; ouverts : les sortes dépliées, d'un monde à l'autre ; marche : ce qui sait marcher ou rouler le fait */
const VUE = { tout: false, cle: '', i: 0, cherche: '', marche: false, ouverts: { Manipulations: true, Personnages: true }, haut: 0 };
const plat = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/* le côté du plateau tournant : à gauche quand la zone est large (la même limite que dans les styles), au-dessus des vignettes sinon */
const coteDuPlateau = z => Math.round(z.clientWidth >= 640 ? Math.max(130, Math.min(420, z.clientWidth * 0.4, z.clientHeight - 210)) : Math.min(190, z.clientWidth * 0.44));

export function ongletObjets(corps) {
  const cle = VUE.tout ? 'tout' : `${W.id}/${W.floor}`; if (VUE.cle !== cle) Object.assign(VUE, { cle, i: 0, haut: 0 });
  const groupes = VUE.tout ? catalogue() : inventaire(), tous = groupes.flatMap(([titre, l]) => l.map(o => ({ ...o, titre }))), cartes = [];
  const scene = elt('div', { className: 'z-scene' }), rayons = elt('div', { className: 'z-rayons', onscroll: () => { VUE.haut = rayons.scrollTop; } });

  /* ---------- ce que l'on regarde ---------- */
  const montrer = () => {
    const o = tous[VUE.i], m = o.modele(), marche = !!m && 'marche' in m; if (marche) m.marche = VUE.marche;
    const vue = m ? turntable(m, coteDuPlateau(corps)) : elt('p', { className: 'z-note', textContent: 'Rien à montrer seul : c\'est un endroit du sol.' });
    scene.replaceChildren(elt('div', { className: 'z-socle' }, vue, marche ? case_('En marche', VUE.marche, v => { VUE.marche = m.marche = v; }) : null),
      elt('div', { className: 'z-legendes' }, rangee(bouton('◀', () => choisir(VUE.i - 1), { ariaLabel: 'Objet précédent' }), elt('small', { textContent: `${VUE.i + 1} / ${tous.length}` }), bouton('▶', () => choisir(VUE.i + 1), { ariaLabel: 'Objet suivant' })),
        elt('b', { className: 'z-titre', textContent: typo(o.nom) }), elt('small', { textContent: VUE.tout ? o.titre : `${o.titre}, en ${fmtPt((o.o || o).x, (o.o || o).y)}` }),
        VUE.tout ? null : rangee(bouton('Aller voir', () => { aller(); ZONE.montrerJeu(); }, { className: 'z-btn fort' }), ...(o.faire || []).map(([t, f]) => bouton(t, () => { liberer(); aller(); f(); ZONE.montrerJeu(); })))),
      elt('div', { className: 'z-textes' }, o.detail ? elt('p', { innerHTML: paint(typo(o.detail)) }) : null, ...(o.questions || []).map(q => elt('p', { innerHTML: `${paint(typo(q.q))} <strong class="rep">${paint(typo(q.r))}</strong>` }))));
    cartes.forEach((c, i) => c.classList.toggle('ici', i === VUE.i));
  };
  const aller = () => { const o = tous[VUE.i], q = o.o || o; allerVoir(q.x, q.y, { nom: typo(o.nom), vise: o.vise }); };
  const choisir = (i, voir = true) => { VUE.i = (i + tous.length) % tous.length; montrer(); if (voir && !VUE.tout) aller(); const c = cartes[VUE.i]; c.closest('details').open = true; c.scrollIntoView({ block: 'nearest' }); };

  /* ---------- tout le reste ---------- */
  const champ = elt('input', { type: 'search', className: 'z-champ', placeholder: 'Chercher', value: VUE.cherche });
  rayons.append(elt('div', { className: 'z-colle' }, rangee(...[[false, 'Ce monde'], [true, 'Tout le jeu']].map(([t, nom]) => bouton(nom, () => { if (VUE.tout !== t) { VUE.tout = t; ZONE.rendre(); } }, { className: `z-btn${VUE.tout === t ? ' on' : ''}` })), champ)));
  for (const [nom, l] of groupes) {
    const grille = elt('div', { className: 'z-cartes' }), D = elt('details', { className: 'z-sorte' }, elt('summary', { textContent: `${nom} (${l.length})` }), grille), attente = [];
    for (const o of l) {
      const i = cartes.length, v = vignette(76, o.modele), c = elt('button', { type: 'button', className: 'z-carte', onclick: () => choisir(i) }, v.cv, elt('span', { textContent: typo(o.nom) }));
      c.dataset.mots = plat([o.nom, o.detail, ...(o.questions || []).map(q => q.q)].join(' ')); attente.push(v); cartes.push(c); grille.append(c);
    }
    D.addEventListener('toggle', () => { if (!VUE.cherche) VUE.ouverts[nom] = D.open; if (D.open) for (const v of attente.splice(0)) v.dessiner(); });
    D.open = VUE.ouverts[nom] ?? l.length <= 6; rayons.append(D);
  }
  const filtrer = () => { VUE.cherche = champ.value.trim(); const m = plat(VUE.cherche); for (const c of cartes) c.hidden = !!m && !c.dataset.mots.includes(m); rayons.querySelectorAll('.z-sorte').forEach(D => { D.hidden = !D.querySelector('.z-carte:not([hidden])'); if (m) D.open = true; }); };
  champ.addEventListener('input', filtrer);

  corps.classList.add('z-galerie'); if (tous.length) corps.append(scene); else rayons.append(elt('p', { className: 'z-note', textContent: 'Rien à regarder ici : ce lieu est fait pour une seule épreuve.' })); corps.append(rayons);
  if (tous.length) { VUE.i = Math.min(VUE.i, tous.length - 1); montrer(); } if (VUE.cherche) filtrer(); rayons.scrollTop = VUE.haut;
}
