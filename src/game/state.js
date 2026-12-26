/* État de l'interface et de la caméra. */
export const S = {
  yaw: 0.7, pitch: 0.62, zoom: 2, tYaw: 0.7, tPitch: 0.62, tZoom: 2, cx: 9, cy: 9, tCx: 9, tCy: 9, follow: true, aim: null, push: 0, sidePush: 0,   /* follow : la vue suit le détective, ou le point aim (monde) quand le jeu montre autre chose ; push, sidePush : la place que prend la bulle, en pixels */
  mode: 0, showAxes: true, showGrid: true, showLabels: true, gps: true, ruler: false, rulerA: null, rulerB: null, hover: null,
  muted: false, confetti: [], proof: null, wrong: null, dest: null, dlg: null, quizFails: 0, started: false, touch: false, photo: false   /* photo : une séance photo est en cours (debug/seance.js), le jeu attend */
};

export const TELE = { fps: 60, tris: 0, inst: 0 };

/* la zone de debug montre tout (noms, pastilles, de loin) — sauf si l'on a coché « vue de l'élève » : on voit alors exactement ce qu'il voit */
export const seeAll = () => !!S.debug && !S.vueEleve;

/* le zoom de départ d'un lieu : assez large pour garder les nombres des axes sous les yeux */
export const baseZoom = def => def.zoom || 2.3;

/* joue-t-on au doigt ? (dès le premier toucher, ou d'emblée sur un écran tactile) : les consignes ne parlent alors pas du clavier */
export const fingers = () => !!S.touch || window.matchMedia('(pointer: coarse)').matches;
