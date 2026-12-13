export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(amount) {
  return Math.round(Number(amount) * 100);
}
