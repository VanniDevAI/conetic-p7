export function shippingCents(totalCents: number): number {
  return totalCents >= 5000 ? 0 : 499;
}
