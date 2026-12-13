export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(amount) {
  const number = Number(amount);
  if ((typeof amount !== "string" && typeof amount !== "number") || !Number.isFinite(number) || number <= 0) {
    throw new Error("Please enter an amount greater than zero.");
  }
  const cents = Math.round(number * 100);
  if (!Number.isSafeInteger(cents) || cents < 1) {
    throw new Error("Please enter an amount from $0.01 within the safe number range.");
  }
  return cents;
}
