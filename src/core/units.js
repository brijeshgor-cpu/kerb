// Distances are stored and simulated in rows (one hop forward = one row). Players see metres:
// one row is taken as 3 m, about the width of a road lane (an assumption, chosen so the numbers feel real).
export const M_PER_ROW = 3;
const fmt = (n, d) => n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
// "672 m", "1.58 km", "12.4 km".
export function dist(rows) {
  const m = Math.round(rows * M_PER_ROW);
  if (m < 1000) return `${m} m`;
  return `${fmt(m / 1000, m < 10000 ? 2 : 1)} km`;
}
// Number only, for stat tiles whose label gives the unit.
export function distNum(rows) { return dist(rows).split(' ')[0]; }
export function distUnit(rows) { return dist(rows).split(' ')[1]; }
