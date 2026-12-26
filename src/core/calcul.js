/* Calculer une expression écrite comme en classe (× ÷ − , ² ³ √ % et parenthèses) : la calculatrice du détective, et la vérification des égalités des fiches. Pas d'eval : un petit analyseur. */
/* analyse descendante : somme → produit → puissance → facteur ; une expression mal écrite lève une erreur */
export function evaluate(src) {
  const s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3').replace(/%/g, '/100').replace(/\s+/g, '');
  let i = 0;
  const eat = ch => { if (s[i] === ch) { i++; return true; } return false; };
  const sum = () => { let v = prod(); for (;;) { if (eat('+')) v += prod(); else if (eat('-')) v -= prod(); else return v; } };
  const prod = () => { let v = pow(); for (;;) { if (eat('*')) v *= pow(); else if (eat('/')) { const d = pow(); if (d === 0) throw new Error('division par zéro'); v /= d; } else return v; } };
  const pow = () => { if (eat('-')) return -pow(); let v = fac(); while (eat('^')) v = Math.pow(v, fac()); return v; };   /* le carré d'abord, le signe ensuite : −3² = −9, et (−3)² = 9 */
  const fac = () => {
    if (eat('√')) { const v = fac(); if (v < 0) throw new Error('racine d\'un nombre négatif'); return Math.sqrt(v); }
    if (eat('(')) { const v = sum(); if (!eat(')')) throw new Error('parenthèse manquante'); return v; }
    const m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw new Error('expression incomplète');
    i += m[0].length; return Number(m[0]);
  };
  const v = sum(); if (i < s.length) throw new Error('expression incomplète');
  return v;
}
