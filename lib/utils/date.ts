/**
 * Formats a date to a human-readable string
 * @param date - The date to format
 * @returns Formatted string (e.g., "Jan 15, 2024")
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
