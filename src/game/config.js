/* Réglages imposés par la page qui accueille le jeu (AtoutMath, ENT…).
   Deux façons, combinables (l'objet l'emporte) :
     • paramètres d'adresse : isomacro.html?vue=2d&verrou=vue,ville&ville=zero&mode=express&niveau=5e
     • objet global défini AVANT le script du jeu : window.ISOMACRO_CONFIG = { vue: '2d', verrou: ['vue'], … }
   Clés :
     vue     '2d' (plan vu de dessus) | 'iso' (perspective isométrique) | 'derriere' (caméra dans le dos du détective)
     verrou  liste parmi 'vue', 'ville', 'mode', 'design', 'valeurs', ou 'tout' : l'élève ne peut plus changer ces réglages
     mode    'enquete' | 'express' | 'defi' | 'tuto'          ville  identifiant de ville (grid, radial, coastal, medieval, zero, rives)
     niveau  '6e' | '5e' | '4e' | 'auto' (affaires express)    theme  identifiant d'ambiance (jour, pastel, encre, soir, nuit, hiver, automne, ancien)
     leger   1 : affichage léger                               classe 1 : mode classe (vidéoprojecteur)
     intro   0 : pas d'écran d'accueil, on joue tout de suite
     meteo   'beau' | 'pluie' | 'neige' | 'brouillard' | 'orage' | 'vent'
     valeurs 1 : valeurs des cases de Pythagoria affichées ; 0 : cachées (révélées quand le détective passe dessus)
     (verrou 'valeurs' : l'élève ne peut pas changer ce choix) */
export const CFG = readConfig();

function readConfig() {
  let q; try { q = new URLSearchParams(window.location.search); } catch (e) { q = new URLSearchParams(''); }
  const g = (typeof window !== 'undefined' && window.ISOMACRO_CONFIG) || {};
  const get = k => (g[k] !== undefined && g[k] !== null ? String(g[k]) : q.get(k));
  const low = v => (v || '').trim().toLowerCase();
  const list = v => (Array.isArray(v) ? v : String(v || '').split(',')).map(low).filter(Boolean);
  const yes = v => ['1', 'true', 'oui'].includes(low(v));
  const vue = low(get('vue')), mode = low(get('mode')), niveau = low(get('niveau'));
  const lock = new Set(list(g.verrou !== undefined ? g.verrou : q.get('verrou')));
  if (lock.has('tout')) ['vue', 'ville', 'mode', 'design', 'valeurs'].forEach(k => lock.add(k));
  return {
    vue: ['2d', 'iso', 'derriere'].includes(vue) ? vue : null,
    lock,
    mode: { enquete: 'story', story: 'story', express: 'express', defi: 'daily', daily: 'daily', tuto: 'tuto' }[mode] || null,
    ville: low(get('ville')) || null,
    niveau: { '6e': 1, '5e': 2, '4e': 3, auto: 'auto' }[niveau] || null,
    theme: low(get('theme')) || null,
    leger: yes(get('leger')),
    classe: yes(get('classe')),
    intro: low(get('intro')) !== '0',
    meteo: ['beau', 'pluie', 'neige', 'brouillard', 'orage', 'vent'].includes(low(get('meteo'))) ? low(get('meteo')) : null,
    valeurs: get('valeurs') === null || get('valeurs') === undefined ? null : yes(get('valeurs'))
  };
}

export const viewLocked = () => !!CFG.vue && CFG.lock.has('vue');
