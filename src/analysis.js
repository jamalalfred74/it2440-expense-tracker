export function total(items) {
  return items.reduce((sum, item) => sum + item.cents, 0);
}

export function totalsByCategory(items) {
  return items.reduce((groups, item) => {
    groups[item.category] = (groups[item.category] || 0) + item.cents;
    return groups;
  }, {});
}

export function largest(items) {
  return items.reduce((best, item) => !best || item.cents > best.cents ? item : best, null);
}
