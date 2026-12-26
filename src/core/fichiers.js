/* Donner un fichier au joueur, là où le jeu tourne : l'appli Android demande où l'enregistrer (IsoApp.save), un artefact Claude passe par la plateforme, une page ordinaire par un lien.
   donnees : un texte ou un Blob. Rend vrai si le fichier est parti (dans l'appli, c'est elle qui dit s'il est enregistré). */
const enBase64 = b => new Promise((ok, non) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = non; r.readAsDataURL(b); });
export const nomDeFichier = t => t.normalize('NFC').replace(/[’']/g, ' ').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/ +/g, ' ').trim();

export async function donnerFichier(nom, donnees, type) {
  const blob = donnees instanceof Blob ? donnees : new Blob([donnees], { type });
  if (window.IsoApp && window.IsoApp.save) { window.IsoApp.save(nom, type, await enBase64(blob)); return true; }
  const api = window.claude && window.claude.use ? await window.claude.use('downloads').catch(() => null) : null;
  if (api) { try { await api.save({ filename: nom, data: blob }); return true; } catch (e) { return false; } }
  const a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = nom; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000); return true;
}
