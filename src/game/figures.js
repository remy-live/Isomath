/* Les figures qui accompagnent un énoncé à calculer (game/calc.js) : un objet à regarder au lieu d'un texte à lire.
   Chaque figure est une petite description, { kind, … }, dessinée ici pour une page de dialogue (au plus 220 px de haut : elle tient sur un téléphone). */
import { graphSvg } from './graph.js';

const SVG = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" style="max-width:100%;height:auto;font:700 14px system-ui,sans-serif">${body}</svg>`;
const PIPS = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8], [0, 2, 3, 4, 5, 6, 8], [0, 1, 2, 3, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8]];   /* les points d'une moitié de domino, de 0 à 9, sur une grille 3 × 3 */
const half = (n, x0) => PIPS[n].map(k => `<circle cx="${x0 + 22 + (k % 3) * 28}" cy="${22 + Math.floor(k / 3) * 28}" r="8.5" fill="#0f172a"/>`).join('');
const affiche = (x, nom, expr) => `<g transform="translate(${x} 8) rotate(${x ? 2 : -2} 70 80)"><rect width="140" height="150" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><circle cx="70" cy="12" r="4" fill="#dc2626"/><text x="70" y="42" text-anchor="middle" fill="#92400e" font-size="12">AFFICHE ${nom}</text><text x="70" y="92" text-anchor="middle" fill="#0f172a" font-size="${expr.length > 11 ? 16 : 19}">${expr}</text><text x="70" y="128" text-anchor="middle" fill="#92400e" font-size="11">Rendez-vous ici</text></g>`;

/* chaque sorte de figure : son icône (sur le bouton de la fiche), son titre, la phrase qui dit comment la regarder, son dessin */
const FIGS = {
  droite: { icon: '📈', title: 'Le graphique de la fonction g', how: 'Image : on part de l\'axe horizontal, on rejoint la droite, on lit la hauteur. Antécédent : on part de la hauteur, on rejoint la droite, on descend.',
    html: f => graphSvg({ f: x => f.m * x + f.p, name: 'g' }) },
  horloge: { icon: '🕰️', title: 'L\'horloge arrêtée', how: 'La petite aiguille donne l\'heure. La grande pointe un nombre du cadran.',
    html: f => { const a = (f.h % 12 + f.min / 60) * Math.PI / 6, b = f.min * Math.PI / 30, P = (t, r) => `${(110 + Math.sin(t) * r).toFixed(1)}" y2="${(110 - Math.cos(t) * r).toFixed(1)}`;
      return SVG(220, 220, `<circle cx="110" cy="110" r="104" fill="#fff" stroke="#334155" stroke-width="6"/>${Array.from({ length: 12 }, (_, k) => `<text x="${(110 + Math.sin((k + 1) * Math.PI / 6) * 84).toFixed(1)}" y="${(115 - Math.cos((k + 1) * Math.PI / 6) * 84).toFixed(1)}" text-anchor="middle" fill="#0f172a" font-size="17">${k + 1}</text>`).join('')}
<line x1="110" y1="110" x2="${P(a, 48)}" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/><line x1="110" y1="110" x2="${P(b, 70)}" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="110" r="6" fill="#0f172a"/>`); } },
  domino: { icon: '🎲', title: 'Le domino oublié', how: 'On compte les points de chaque moitié.',
    html: f => SVG(220, 110, `<rect x="6" y="6" width="208" height="98" rx="12" fill="#fffbeb" stroke="#0f172a" stroke-width="4"/><line x1="110" y1="12" x2="110" y2="98" stroke="#0f172a" stroke-width="3"/><g transform="translate(8 5)">${half(f.a, 0)}</g><g transform="translate(112 5)">${half(f.b, 0)}</g>`) },
  score: { icon: '🏟️', title: 'Le tableau d\'affichage', how: 'Les locaux sont à gauche, les visiteurs à droite.',
    html: f => SVG(220, 120, `<rect x="3" y="3" width="214" height="114" rx="8" fill="#0f172a" stroke="#475569" stroke-width="4"/><text x="60" y="30" text-anchor="middle" fill="#93c5fd" font-size="13">LOCAUX</text><text x="160" y="30" text-anchor="middle" fill="#fca5a5" font-size="13">VISITEURS</text><text x="60" y="92" text-anchor="middle" fill="#fde047" font-size="52">${f.a}</text><text x="110" y="86" text-anchor="middle" fill="#fde047" font-size="34">–</text><text x="160" y="92" text-anchor="middle" fill="#fde047" font-size="52">${f.b}</text>`) },
  affiches: { icon: '📜', title: 'Les deux affiches', how: 'Elles se ressemblent, mais l\'une a des parenthèses : on calcule chacune à part.',
    html: f => SVG(300, 170, affiche(0, 'A', f.A) + affiche(156, 'B', f.B)) },
  cadenas: { icon: '🔒', title: 'Le cadenas', how: 'L\'égalité gravée est fausse telle quelle : il manque des parenthèses.',
    html: f => SVG(240, 190, `<path d="M70 90 V60 a50 50 0 0 1 100 0 V90" fill="none" stroke="#64748b" stroke-width="16"/><rect x="20" y="86" width="200" height="98" rx="14" fill="#facc15" stroke="#a16207" stroke-width="4"/><text x="120" y="143" text-anchor="middle" fill="#0f172a" font-size="${f.expr.length > 14 ? 17 : 20}">${f.expr}</text>`) },
  table: { icon: '🧽', title: 'La table effacée', how: 'Chaque case est le produit du nombre de sa ligne par celui de sa colonne.',
    html: f => `<table class="dlg-table"><tr><th>×</th>${f.cols.map(c => `<th>${c ?? '?'}</th>`).join('')}</tr><tr><th>?</th>${f.cells.map(c => `<td>${c}</td>`).join('')}</tr></table>` }
};
export const figIcon = f => FIGS[f.kind].icon;
export const figTitle = f => FIGS[f.kind].title;
/* la page de dialogue d'une figure */
export const figPage = f => ({ who: `${FIGS[f.kind].icon} ${FIGS[f.kind].title}`, text: FIGS[f.kind].how, html: FIGS[f.kind].html(f) });
