/**
 * Formats a number as SAR currency
 * @param amount - The amount to format
 * @returns Formatted string (e.g., "8,500.00 SAR")
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount) + ' SAR';
}

/**
 * Formats a percentage
 * @param value - The percentage value
 * @returns Formatted string (e.g., "12%")
 */
export function formatPercentage(value: number): string {
  return `${value}%`;
}
