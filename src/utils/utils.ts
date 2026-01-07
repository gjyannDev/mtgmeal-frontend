export function formatCurrencyAmount(amount: number): string {
  // Assuming amount is in centavos
  const value = amount / 100;
  return value.toLocaleString("en-US");
}
export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return "";
  return str[0].toUpperCase() + str.slice(1);
};
