export function formatCurrency(cents) {
  return "$" + (cents / 100).toFixed(2);
}

export function toCents(dollarString) {
  const amount = Number(dollarString);
  if ((typeof dollarString !== "string" && typeof dollarString !== "number") ||
      !Number.isFinite(amount) || amount <= 0) {
    throw new Error("Please enter an amount greater than zero.");
  }
  const cents = Math.round(amount * 100);
  if (!Number.isSafeInteger(cents) || cents < 1) {
    throw new Error("Please enter an amount of at least $0.01 within the supported range.");
  }
  return cents;
}
