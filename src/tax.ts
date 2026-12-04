export function addTax(cents: number, ratePercent: number): number {
  return cents + Math.round((cents * ratePercent) / 100);
}
// Guard test 2026-12-05: this line came from GitHub.
