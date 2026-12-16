export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(dollarString) {
  return Math.round(Number(dollarString) * 100);
}
