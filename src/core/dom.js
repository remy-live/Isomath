/* Raccourci DOM. */
export const $ = id => document.getElementById(id);

/* un texte venu du joueur, prêt à entrer dans du HTML */
export const escHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
