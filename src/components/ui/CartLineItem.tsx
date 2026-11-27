"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { layoutSpring } from "@/animations/springs";
import type { CartItem } from "@/lib/cart-context";
import { unitPrice } from "@/lib/cart-context";
import { getProduct } from "@/content/products";
import { formatPrice, sizeLabel } from "@/lib/format";
import { withAlpha } from "@/lib/color";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { QtyStepper } from "./QtyStepper";

interface CartLineItemProps {
  item: CartItem;
  onQty(n: number): void;
  onRemove(): void;
}

export function CartLineItem({ item, onQty, onRemove }: CartLineItemProps) {
  const p = getProduct(item.productId);
  const reduced = useReducedMotionSafe();
  return (
    <motion.li
      data-anim="cart-item"
      data-cart-key={item.key}
      layout={reduced ? false : "position"}
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0, transition: { duration: reduced ? 0.15 : 0.4 } }}
      exit={reduced ? { opacity: 0, transition: { duration: 0.15 } } : { opacity: 0, x: 40, transition: { duration: 0.25 } }}
      transition={{ layout: layoutSpring }}
      className="flex gap-4 border-b border-line py-5 first:pt-2"
    >
      <div
        className="grid h-[88px] w-[72px] shrink-0 place-items-center rounded-md"
        style={{ background: withAlpha(p.label.fill, 0.2) }}
      >
        <CoffeeBag product={p.id} size={70} decorative />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="t-h3 text-[19px] leading-tight">{p.name}</h3>
          <p className="t-h3 text-[17px] tabular">{formatPrice(unitPrice(item) * item.qty)}</p>
        </div>
        <p className="t-mono text-label text-mute">{sizeLabel[item.size]} · Whole bean</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <QtyStepper value={item.qty} min={1} max={9} onChange={onQty} label={`${p.name}, ${sizeLabel[item.size]}`} size="sm" />
          <button type="button" onClick={onRemove} className="link-u link-u-static min-h-11 text-small font-medium" aria-label={`Remove ${p.name}, ${sizeLabel[item.size]}`}>
            Remove
          </button>
        </div>
      </div>
    </motion.li>
  );
}
