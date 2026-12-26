/* Écrire un PDF, sans bibliothèque : des pages A4, du texte (police.js), des aplats, des photos, des liens et un sommaire.
   Les mesures sont en points (1 mm = MM points), l'origine en haut à gauche, y vers le bas. Tout se dessine sur la page en cours (page() en ouvre une).
   Le fichier n'est assemblé qu'à la fin (await fichier()) : un lien peut donc viser un endroit écrit plus tard. */
import { POLICE } from './police.js';

export const MM = 72 / 25.4, A4 = [210 * MM, 297 * MM];
const octets = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0)), latin = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255), n2 = v => String(Math.round(v * 100) / 100);
const FONTES = Object.fromEntries(Object.entries(POLICE).map(([k, p]) => [k, { ...p, idx: new Map([...p.car].map((c, i) => [c, i])) }]));

/* Le texte tel qu'on sait l'écrire : espaces insécables en espaces simples (la coupure des lignes est déjà faite), un signe inconnu en « ? » */
const NOMS = { '🥚': '[œuf]', '↦': '→', '\u2011': '-', '\u202f': ' ', '\u00a0': ' ', '\ufe0f': '' };
export const lisible = t => [...String(t)].map(c => NOMS[c] ?? c).join('');
const BRAILLE = c => c >= '\u2800' && c <= '\u28ff', BR_L = 620;   /* le braille n'est pas dans la police : ses points sont dessinés */
export const signeConnu = c => FONTES.r.idx.has(c) || BRAILLE(c);
/* largeur d'un texte, en points */
export const largeur = (t, f, taille) => { let w = 0; const F = FONTES[f]; for (const c of lisible(t)) w += BRAILLE(c) ? BR_L : F.larg[F.idx.get(c) ?? F.idx.get('?')]; return w * taille / 1000; };

const rvb = hex => { const n = parseInt(hex.slice(1), 16); return `${n2((n >> 16) / 255)} ${n2((n >> 8 & 255) / 255)} ${n2((n & 255) / 255)}`; };
const unicode = s => { let h = 'FEFF'; for (let i = 0; i < s.length; i++) h += s.charCodeAt(i).toString(16).padStart(4, '0'); return `<${h}>`; };

export function nouveauPdf(titre) {
  const [L, H] = A4, pages = [], images = [], ancres = new Map(), signets = []; let P = null;
  const put = s => { P.c.push(s); };
  /* un rectangle, arrondi si r > 0, en chemin */
  const chemin = (x, y, w, h, r = 0) => {
    const Y = H - y; if (!r) return `${n2(x)} ${n2(Y - h)} ${n2(w)} ${n2(h)} re`;
    r = Math.min(r, w / 2, h / 2); const k = r * 0.4477, p = (a, b) => `${n2(a)} ${n2(b)}`, B = Y - h, D = x + w;
    return `${p(x + r, Y)} m ${p(D - r, Y)} l ${p(D - k, Y)} ${p(D, Y - k)} ${p(D, Y - r)} c ${p(D, B + r)} l ${p(D, B + k)} ${p(D - k, B)} ${p(D - r, B)} c ${p(x + r, B)} l ${p(x + k, B)} ${p(x, B + k)} ${p(x, B + r)} c ${p(x, Y - r)} l ${p(x, Y - k)} ${p(x + k, Y)} ${p(x + r, Y)} c h`;
  };
  const peindre = (trace, { fond, trait, ep = 0.7 }) => put(`${fond ? `${rvb(fond)} rg ` : ''}${trait ? `${rvb(trait)} RG ${n2(ep)} w ` : ''}${trace} ${fond ? (trait ? 'B' : 'f') : 'S'}`);
  const doc = {
    L, H,
    page() { P = { c: [], liens: [] }; pages.push(P); return pages.length; },
    get n() { return pages.length; },
    /* revenir écrire sur une page déjà faite (les numéros du sommaire) */
    surPage(n, f) { const g = P; P = pages[n - 1]; f(); P = g; },
    /* y : la ligne de base ; f : 'r' normal, 'b' gras */
    texte(x, y, t, { f = 'r', taille = 10, col = '#1d2733' } = {}) {
      const F = FONTES[f]; let hex = '', X = x; const vide = () => { if (hex) put(`BT /${f} ${n2(taille)} Tf ${rvb(col)} rg ${n2(x)} ${n2(H - y)} Td <${hex}> Tj ET`); hex = ''; };
      for (const c of lisible(t)) {
        if (BRAILLE(c)) { vide(); const m = c.charCodeAt(0) - 0x2800, e = taille * 0.22; for (let k = 0; k < 6; k++) { const plein = m >> k & 1, r = taille * (plein ? 0.09 : 0.035); doc.disque(X + e * (k > 2 ? 2 : 1), y - taille * 0.66 + (k % 3) * e * 1.25, r, { fond: plein ? col : '#94a3b8' }); } X += BR_L * taille / 1000; x = X; continue; }
        const i = F.idx.get(c) ?? F.idx.get('?'); hex += F.gid[i].toString(16).padStart(4, '0'); X += F.larg[i] * taille / 1000;
      }
      vide(); return X;
    },
    rect(x, y, w, h, o) { peindre(chemin(x, y, w, h, o.r), o); },
    trait(x1, y1, x2, y2, { col = '#94a3b8', ep = 0.7, tirets = null } = {}) { put(`${rvb(col)} RG ${n2(ep)} w ${tirets ? `[${tirets.join(' ')}] 0 d ` : ''}${n2(x1)} ${n2(H - y1)} m ${n2(x2)} ${n2(H - y2)} l S${tirets ? ' [] 0 d' : ''}`); },
    disque(x, y, r, o) { peindre(chemin(x - r, y - r, 2 * r, 2 * r, r), o); },
    /* une photo : { jpg, l, h } (octets JPEG, taille en pixels) ; rend son numéro, à poser autant de fois qu'on veut */
    photo(im) { images.push(im); return images.length - 1; },
    poser(k, x, y, w, h, r = 0) { put(`q ${chemin(x, y, w, h, r)} W n ${n2(w)} 0 0 ${n2(h)} ${n2(x)} ${n2(H - y - h)} cm /I${k} Do Q`); },
    ancre(nom, y = 0) { ancres.set(nom, [pages.length - 1, H - y]); },
    pageDe(nom) { return ancres.has(nom) ? ancres.get(nom)[0] + 1 : 0; },
    lien(x, y, w, h, cible) { P.liens.push([x, H - y - h, x + w, H - y, cible]); },
    signet(texte, niveau = 0, y = 0) { signets.push({ texte, niveau, page: pages.length - 1, y: H - y }); },
    fichier: () => assembler(titre, pages, images, ancres, signets)
  };
  return doc;
}

/* « deflate » du navigateur quand il existe : le fichier est cinq fois plus petit ; sinon, tel quel */
async function serrer(o) {
  if (typeof CompressionStream === 'undefined') return [o, ''];
  const b = await new Response(new Blob([o]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer(); return [new Uint8Array(b), '/Filter /FlateDecode '];
}

async function assembler(titre, pages, images, ancres, signets) {
  const objs = [], add = o => { objs.push(o); return objs.length; }, flux = async (o, dict = '', brut = false) => { const [d, f] = brut ? [o, ''] : await serrer(o); return add([`<< ${dict}${f}/Length ${d.length} >>`, d]); };
  const racine = add(null), arbre = add(null), polices = [];
  for (const [k, F] of Object.entries(FONTES)) {
    const ttf = octets(F.ttf), fichier = await flux(ttf, `/Length1 ${ttf.length} `), nom = `ISOMAC+Inter${k === 'b' ? '-Bold' : ''}`;
    const desc = add(`<< /Type /FontDescriptor /FontName /${nom} /Flags 4 /FontBBox [${F.bbox.join(' ')}] /ItalicAngle 0 /Ascent ${F.asc} /Descent ${F.desc} /CapHeight ${F.cap} /StemV ${k === 'b' ? 140 : 80} /FontFile2 ${fichier} 0 R >>`);
    const cid = add(`<< /Type /Font /Subtype /CIDFontType2 /BaseFont /${nom} /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor ${desc} 0 R /CIDToGIDMap /Identity /DW 600 /W [${F.gid.map((g, i) => `${g} [${F.larg[i]}]`).join(' ')}] >>`);
    /* pour que l'on puisse chercher et copier le texte : de chaque glyphe à son signe */
    const paires = [...F.car].map((c, i) => `<${F.gid[i].toString(16).padStart(4, '0')}> <${c.charCodeAt(0).toString(16).padStart(4, '0')}>`), lots = []; while (paires.length) lots.push(paires.splice(0, 100));
    const uni = await flux(latin(`/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /U def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange\n${lots.map(l => `${l.length} beginbfchar\n${l.join('\n')}\nendbfchar`).join('\n')}\nendcmap end end`));
    polices.push(`/${k} ${add(`<< /Type /Font /Subtype /Type0 /BaseFont /${nom} /Encoding /Identity-H /DescendantFonts [${cid} 0 R] /ToUnicode ${uni} 0 R >>`)} 0 R`);
  }
  const photos = []; for (const im of images) photos.push(await flux(im.jpg, `/Type /XObject /Subtype /Image /Width ${im.l} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode `, true));
  const res = add(`<< /Font << ${polices.join(' ')} >> /XObject << ${photos.map((o, k) => `/I${k} ${o} 0 R`).join(' ')} >> >>`), ids = pages.map(() => add(null)), vers = ([p, y]) => `[${ids[p]} 0 R /XYZ 0 ${n2(y)} null]`;
  for (const [i, p] of pages.entries()) {
    const c = await flux(latin(p.c.join('\n'))), liens = p.liens.filter(l => ancres.has(l[4])).map(l => `<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${l.slice(0, 4).map(n2).join(' ')}] /Dest ${vers(ancres.get(l[4]))} >>`);
    objs[ids[i] - 1] = `<< /Type /Page /Parent ${arbre} 0 R /MediaBox [0 0 ${n2(A4[0])} ${n2(A4[1])}] /Resources ${res} 0 R /Contents ${c} 0 R${liens.length ? ` /Annots [${liens.join(' ')}]` : ''} >>`;
  }
  objs[arbre - 1] = `<< /Type /Pages /Count ${pages.length} /Kids [${ids.map(i => `${i} 0 R`).join(' ')}] >>`;
  /* le sommaire du lecteur de PDF : deux niveaux */
  let plan = '';
  if (signets.length) {
    const tete = add(null), nums = signets.map(() => add(null)), hauts = signets.map((s, i) => i).filter(i => !signets[i].niveau), sous = i => { const l = []; for (let j = i + 1; j < signets.length && signets[j].niveau; j++) l.push(j); return l; };
    const chaine = (l, parent) => l.forEach((i, k) => { const fils = signets[i].niveau ? [] : sous(i); objs[nums[i] - 1] = `<< /Title ${unicode(lisible(signets[i].texte))} /Parent ${parent} 0 R /Dest ${vers([signets[i].page, signets[i].y])}${k ? ` /Prev ${nums[l[k - 1]]} 0 R` : ''}${k < l.length - 1 ? ` /Next ${nums[l[k + 1]]} 0 R` : ''}${fils.length ? ` /First ${nums[fils[0]]} 0 R /Last ${nums[fils.at(-1)]} 0 R /Count -${fils.length}` : ''} >>`; if (fils.length) chaine(fils, nums[i]); });
    chaine(hauts, tete); objs[tete - 1] = `<< /Type /Outlines /First ${nums[hauts[0]]} 0 R /Last ${nums[hauts.at(-1)]} 0 R /Count ${hauts.length} >>`; plan = ` /Outlines ${tete} 0 R /PageMode /UseOutlines`;
  }
  objs[racine - 1] = `<< /Type /Catalog /Pages ${arbre} 0 R /Lang (fr-FR) /ViewerPreferences << /DisplayDocTitle true >>${plan} >>`;
  const info = add(`<< /Title ${unicode(lisible(titre))} /Creator (IsoMacro) >>`);
  /* le fichier : les objets à la suite, puis la table de leurs positions */
  const bouts = [latin('%PDF-1.7\n%\xe2\xe3\xcf\xd3\n')], pos = []; let ici = bouts[0].length; const ecrire = o => { const b = typeof o === 'string' ? latin(o) : o; bouts.push(b); ici += b.length; };
  objs.forEach((o, i) => { pos.push(ici); if (Array.isArray(o)) { ecrire(`${i + 1} 0 obj\n${o[0]}\nstream\n`); ecrire(o[1]); ecrire('\nendstream\nendobj\n'); } else ecrire(`${i + 1} 0 obj\n${o}\nendobj\n`); });
  const debut = ici; ecrire(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${pos.map(p => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objs.length + 1} /Root ${racine} 0 R /Info ${info} 0 R >>\nstartxref\n${debut}\n%%EOF\n`);
  return new Blob(bouts, { type: 'application/pdf' });
}
