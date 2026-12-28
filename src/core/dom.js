/* Raccourci DOM. */
export const $ = id => document.getElementById(id);

/* La taille du jeu à l'écran : toute la fenêtre, ou ce qu'en laisse la zone de debug (debug/zone.js). Son coin est toujours celui de la fenêtre. */
export const ecranL = () => $('jeu').clientWidth, ecranH = () => $('jeu').clientHeight;

/* la personne a demandé à son appareil de réduire les animations */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* un texte venu du joueur, prêt à entrer dans du HTML */
export const escHtml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
