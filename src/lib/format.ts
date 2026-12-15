function formatMonthYear(value: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;

  const date = new Date(Number(match[1]), Number(match[2]) - 1, 1);
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric" }).format(date);
}

export function formatDateRange(startDate: string, endDate: string): string {
  if (!endDate) return `${formatMonthYear(startDate)} — Present`;
  return `${formatMonthYear(startDate)} — ${formatMonthYear(endDate)}`;
}
