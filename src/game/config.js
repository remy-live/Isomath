/* Réglages imposés par la page qui accueille le jeu (AtoutMath, ENT…).
   Deux façons, combinables (l'objet l'emporte) :
     • paramètres d'adresse : isomacro.html?vue=2d&verrou=vue,ville&ville=zero&mode=express&niveau=5e
     • objet global défini AVANT le script du jeu : window.ISOMACRO_CONFIG = { vue: '2d', verrou: ['vue'], … }
   Clés :
     vue     '2d' (plan vu de dessus) | 'iso' (perspective isométrique) | 'derriere' (caméra dans le dos du détective ;
             sinon cette vue se gagne avec les affaires à 3 étoiles, voir game/reward.js)
     verrou  liste parmi 'vue', 'ville', 'mode', 'design', ou 'tout' : l'élève ne peut plus changer ces réglages
     mode    'enquete' | 'express' | 'defi' | 'depart' | 'aventure' | 'kart' (circuit : plage, montagne, ville, volcan, neopolis)         ville  identifiant de ville (grid, radial, coastal, medieval, zero, rives)
     niveau  '6e' | '5e' | '4e' | 'auto' (affaires express)    theme  identifiant d'ambiance (jour, pastel, encre, soir, nuit, hiver, automne, ancien)
     leger   1 : affichage léger                               classe 1 : mode classe (vidéoprojecteur)
     intro   0 : pas d'écran d'accueil (« Comment veux-tu jouer ? »), on joue tout de suite
     profils 0 : pas de profils de joueurs (une seule partie sur l'appareil, comme quand le jeu est intégré sans écran d'accueil)
     calculatrice 0 : pas de calculatrice pour l'élève
     debug   1 : ouvre la zone de debug (aussi : Ctrl+Maj+D)
     fete    'noel' | 'halloween' | 'paques' | 'aucune' : impose la fête (sinon : réglage de l'élève, par défaut selon la date)
     meteo   'beau' | 'pluie' | 'neige' | 'brouillard' | 'orage' | 'vent' | 'petales'
     calcul  'jamais' | 'parfois' | 'souvent' | 'toujours' : coordonnées à calculer (game/calc.js) ; calculs : les sortes permises (P1,P2,D1…)
     enquete le code d'une enquête inventée (game/invente.js) : elle est proposée dès l'ouverture
     valeurs 1 : valeurs des cases de Pythagoria affichées (par défaut, l'élève ne voit que le calcul sous ses pieds) */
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
  if (lock.has('tout')) ['vue', 'ville', 'mode', 'design'].forEach(k => lock.add(k));
  return {
    vue: ['2d', 'iso', 'derriere'].includes(vue) ? vue : null,
    lock,
    mode: { enquete: 'story', story: 'story', express: 'express', defi: 'daily', daily: 'daily', tuto: 'depart', depart: 'depart', aventure: 'aventure', kart: 'kart' }[mode] || null,
    ville: low(get('ville')) || null,
    niveau: { '6e': 1, '5e': 2, '4e': 3, auto: 'auto' }[niveau] || null,
    circuit: low(get('circuit')) || null,
    theme: low(get('theme')) || null,
    leger: yes(get('leger')),
    classe: yes(get('classe')),
    intro: low(get('intro')) !== '0',
    profils: low(get('profils')) !== '0',
    calculatrice: low(get('calculatrice')) !== '0',
    debug: yes(get('debug')),
    table: Number(get('table')) || null,   /* mode Aventure : table imposée pour les multiples (2, 3, 5, 6, 9 ou 10) */
    fete: ['noel', 'halloween', 'paques', 'aucune'].includes(low(get('fete'))) ? low(get('fete')) : null,
    meteo: ['beau', 'pluie', 'neige', 'brouillard', 'orage', 'vent', 'petales'].includes(low(get('meteo'))) ? low(get('meteo')) : null,
    calcul: ['jamais', 'parfois', 'souvent', 'toujours'].includes(low(get('calcul'))) ? low(get('calcul')) : null,
    calculs: get('calculs') ? (Array.isArray(g.calculs) ? g.calculs : String(get('calculs')).split(',')).map(v => String(v).trim().toUpperCase()).filter(Boolean) : null,
    enquete: get('enquete') || null,
    valeurs: get('valeurs') === null || get('valeurs') === undefined ? null : yes(get('valeurs'))
  };
}

export const viewLocked = () => !!CFG.vue && CFG.lock.has('vue');
