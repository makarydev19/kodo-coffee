const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usdWhole = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

/** `$41.00` (cents) or `$22` (whole, when the value is an integer and `whole` is set). */
export function formatPrice(value: number, opts: { whole?: boolean } = {}): string {
  if (opts.whole && Number.isInteger(value)) return usdWhole.format(value);
  return usd.format(value);
}

/** 180 → "3:00" */
export function formatTime(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = Math.round(totalSeconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export const sizeLabel = { "250g": "250 g", "1kg": "1 kg" } as const;
