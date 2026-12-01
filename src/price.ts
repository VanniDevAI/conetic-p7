export interface Money {
  cents: number;
  currency: string;
}

export function price(cents: number): string {
  return `${(cents / 100).toFixed(2)}`;
}

export function formatPrice(cents: number): string {
  return `$${price(cents)}`;
}
