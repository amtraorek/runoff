// Resumen de un listado ficticio. No es una ruta de administración pública.
export function summarizeDays(days, { from = '', to = '9999-12-31' } = {}) {
  const counts = new Map();
  for (const day of days) {
    if (day >= from && day <= to) counts.set(day, (counts.get(day) ?? 0) + 1);
  }
  const byDay = Object.fromEntries([...counts].sort(([a], [b]) => a.localeCompare(b)));
  return { total: [...counts.values()].reduce((a, b) => a + b, 0), byDay };
}
