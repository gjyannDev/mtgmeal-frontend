export function formatCurrencyAmount(amount: number): string {
  // Assuming amount is in centavos
  const value = amount / 100;
  return value.toLocaleString("en-US");
}
