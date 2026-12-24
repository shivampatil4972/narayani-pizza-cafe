const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Formats a numeric amount into Indian Rupee (INR) currency using the en-IN locale.
 * Example: 1299 -> ₹1,299
 */
export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
