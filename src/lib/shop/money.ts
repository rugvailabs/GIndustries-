/** All shop prices are stored and transacted in paise (smallest INR unit) — matches the Razorpay amount format. */

export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * 100);
}

export function paiseToRupees(paise: number): number {
  return paise / 100;
}

export function formatPaise(paise: number, currency: string = 'INR'): string {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(paiseToRupees(paise));
}

export type BulkDiscountTier = { minQty: number; maxQty: number | null; percentOff: number };

/** Best (highest) percent-off tier whose range contains the given quantity, or null if none applies. */
export function applicableBulkDiscount(quantity: number, tiers: BulkDiscountTier[]): BulkDiscountTier | null {
  const matching = tiers.filter((t) => quantity >= t.minQty && (t.maxQty === null || quantity <= t.maxQty));
  if (matching.length === 0) return null;
  return matching.reduce((best, t) => (t.percentOff > best.percentOff ? t : best), matching[0]);
}

/** Per-unit price in paise after applying the best bulk-discount tier for this quantity, rounded to the nearest paise. */
export function effectiveUnitPricePaise(basePricePaise: number, quantity: number, tiers: BulkDiscountTier[]): number {
  const tier = applicableBulkDiscount(quantity, tiers);
  if (!tier) return basePricePaise;
  return Math.round(basePricePaise * (1 - tier.percentOff / 100));
}

/** Human-readable summary like "Buy 5-15, Get 5% off · Buy 16+, Get 10% off", sorted by minQty. */
export function describeBulkDiscounts(tiers: BulkDiscountTier[]): string[] {
  return [...tiers]
    .sort((a, b) => a.minQty - b.minQty)
    .map((t) => `Buy ${t.minQty}${t.maxQty !== null ? `-${t.maxQty}` : '+'}, Get ${t.percentOff}% off`);
}
