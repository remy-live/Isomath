/* Le graphique d'une fonction, dessiné pour une page de dialogue (html) : quadrillage, axes gradués, courbe.
   graphSvg({ f, max, name }) : f sur [0 ; max], les deux axes de 0 à max, un carreau par unité. */
export function graphSvg({ f, max = 12, name = 'f', col = '#dc2626' }) {
  const S = 220, m = 24, u = (S - m - 12) / max, X = x => m + x * u, Y = y => S - m - y * u, out = [];
  for (let k = 0; k <= max; k++) {
    out.push(`<line x1="${X(k)}" y1="${Y(0)}" x2="${X(k)}" y2="${Y(max)}" stroke="#cbd5e1" stroke-width="${k % 2 ? 0.6 : 1}"/><line x1="${X(0)}" y1="${Y(k)}" x2="${X(max)}" y2="${Y(k)}" stroke="#cbd5e1" stroke-width="${k % 2 ? 0.6 : 1}"/>`);
    if (k % 2 === 0) out.push(`<text x="${X(k)}" y="${Y(0) + 13}" text-anchor="middle">${k}</text>${k ? `<text x="${X(0) - 5}" y="${Y(k) + 4}" text-anchor="end">${k}</text>` : ''}`);
  }
  const pts = []; for (let x = 0; x <= max + 1e-9; x += 0.25) { const y = f(x); if (y >= -1e-9 && y <= max + 1e-9) pts.push(`${X(x).toFixed(1)},${Y(y).toFixed(1)}`); }
  return `<svg class="graph" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-label="Graphique de la fonction ${name}" style="max-width:100%;height:auto;background:#fff;border-radius:10px;font:600 10px system-ui,sans-serif;fill:#334155">${out.join('')}
<line x1="${X(0)}" y1="${Y(0)}" x2="${X(max) + 8}" y2="${Y(0)}" stroke="#0f172a" stroke-width="1.8"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(max) - 8}" stroke="#0f172a" stroke-width="1.8"/>
<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/><text x="${X(max) - 2}" y="${Y(0) - 8}" text-anchor="end" font-style="italic">x</text><text x="${X(0) + 8}" y="${Y(max) - 2}" font-style="italic">${name}(x)</text></svg>`;
}
