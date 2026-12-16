export function total(list) {
  return list.reduce((sum, e) => sum + e.cents, 0);
}

export function totalsByCategory(list) {
  const out = {};
  for (const e of list) {
    out[e.category] = (out[e.category] || 0) + e.cents;
  }
  return out;
}

export function largest(list) {
  if (list.length === 0) return null;
  return list.reduce((max, e) => (e.cents > max.cents ? e : max));
}
