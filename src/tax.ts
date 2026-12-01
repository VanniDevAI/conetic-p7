export function addTax(cents: number, ratePercent: number): number {
  return cents + Math.round((cents * ratePercent) / 100);
}
