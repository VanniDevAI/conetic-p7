export function discountCents(cents: number, percent: number): number {
  const p = Math.min(100, Math.max(0, percent));
  return Math.round((cents * p) / 100);
}
