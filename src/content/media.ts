import type { ProductId } from "./types";
import { products } from "./products";

/**
 * Swappable media slots (DESIGN §4). Every visual is generated SVG today.
 * To replace one with a photo, set `kind: "image"` and a local `src`
 * (e.g. "/media/hero-bag.jpg" in /public) — the `Media` component renders
 * `next/image` instead of the SVG children.
 */
export interface MediaSlot {
  kind: "svg" | "image";
  src?: string;
  alt: string;
  width?: number;
  height?: number;
}

const productSlots = Object.fromEntries(
  products.map((p) => [p.id, { kind: "svg", alt: `${p.name} coffee bag with ${p.label.colorName} label` } satisfies MediaSlot]),
) as Record<ProductId, MediaSlot>;

export const media = {
  hero: {
    bag: { kind: "svg", alt: "Kōdo Heartbeat Espresso coffee bag" } as MediaSlot,
  },
  origins: {
    map: {
      kind: "svg",
      alt: "Map showing the route from the Kōdo roastery in Portland to farms in Ethiopia, Colombia and Sumatra.",
    } as MediaSlot,
  },
  roast: {
    bean: { kind: "svg", alt: "Coffee bean at the selected roast level" } as MediaSlot,
  },
  products: productSlots,
};
