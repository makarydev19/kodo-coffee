function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgbToHex([r, g, b]: [number, number, number]): string {
  return `#${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Linear RGB interpolation between two hex colours. */
export function lerpColor(a: string, b: string, t: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  return rgbToHex([lerp(ca[0], cb[0], t), lerp(ca[1], cb[1], t), lerp(ca[2], cb[2], t)]);
}

/** Interpolate across evenly spaced stops for a value in [1, stops.length]. */
export function lerpStops(stops: readonly string[], level: number): string {
  const v = Math.max(1, Math.min(stops.length, level)) - 1;
  const i = Math.min(stops.length - 2, Math.floor(v));
  return lerpColor(stops[i], stops[i + 1], v - i);
}

export function lerpNumberStops(stops: readonly number[], level: number): number {
  const v = Math.max(1, Math.min(stops.length, level)) - 1;
  const i = Math.min(stops.length - 2, Math.floor(v));
  return lerp(stops[i], stops[i + 1], v - i);
}

/** Darken a hex colour by `amount` (0–1). */
export function darken(hex: string, amount: number): string {
  const [r, g, b] = hexToRgb(hex);
  return rgbToHex([r * (1 - amount), g * (1 - amount), b * (1 - amount)]);
}

/** Hex + alpha → rgb() string */
export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${r} ${g} ${b} / ${alpha})`;
}
