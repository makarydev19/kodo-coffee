"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useSpring, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { EASE_EXPO, floatSpring, snappy } from "@/animations/springs";
import { usePointerFine } from "@/animations/usePointerFine";
import type { Product, Size } from "@/content/types";
import { sizes } from "@/content/products";
import { media } from "@/content/media";
import { formatPrice } from "@/lib/format";
import { withAlpha } from "@/lib/color";
import { useCart } from "@/lib/cart-context";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { Media } from "@/components/visuals/Media";
import { Badge } from "./Badge";
import { RoastMeter } from "./RoastMeter";
import { SegmentedControl } from "./SegmentedControl";
import { AddToBagButton } from "./AddToBagButton";

const bagHover: Variants = {
  rest: { rotate: 0, scale: 1, y: 0 },
  hover: { rotate: 5, scale: 1.04, y: -8 },
};
const shine: Variants = {
  rest: { x: "-150%", opacity: 0, transition: { duration: 0 } },
  hover: { x: "250%", opacity: 1, transition: { duration: 0.9, ease: EASE_EXPO } },
};

export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState<Size>("250g");
  const { add } = useCart();
  const slot = media.products[product.id];
  const reduced = useReducedMotionSafe();
  const fine = usePointerFine();
  const hoverable = fine && !reduced;
  const rotX = useSpring(0, floatSpring);
  const rotY = useSpring(0, floatSpring);
  const price = formatPrice(product.prices[size], { whole: true });

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    rotY.set(nx * 12);
    rotX.set(-ny * 12);
  };
  const untilt = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <article data-anim="product-card" className="card-k group flex h-full flex-col rounded-lg" aria-labelledby={`p-${product.id}`}>
      <motion.div
        data-anim="card-media"
        initial="rest"
        animate="rest"
        whileHover={hoverable ? "hover" : undefined}
        onPointerMove={hoverable ? tilt : undefined}
        onPointerLeave={hoverable ? untilt : undefined}
        style={{
          rotateX: rotX,
          rotateY: rotY,
          transformPerspective: 900,
          background: `linear-gradient(${withAlpha(product.label.fill, 0.16)}, ${withAlpha(product.label.fill, 0.16)}), var(--color-cream-light)`,
        }}
        className="relative isolate grid aspect-square place-items-center overflow-hidden rounded-lg border-[1.5px] border-line md:aspect-[4/5]"
      >
        <div className="h-[72%] -rotate-3" data-anim="card-bag">
          <motion.div className="h-full" variants={bagHover} transition={snappy}>
            <Media slot={slot} className="h-full w-full">
              <CoffeeBag product={product.id} title={slot.alt} />
            </Media>
          </motion.div>
        </div>
        <motion.span
          data-anim="card-shine"
          aria-hidden="true"
          variants={shine}
          className="pointer-events-none absolute inset-y-0 left-0 w-2/5 opacity-0"
          style={{ background: "linear-gradient(105deg, transparent 0%, rgb(255 255 255 / 0.45) 50%, transparent 100%)" }}
        />
        {product.badge && <Badge className="absolute top-4 left-4">{product.badge}</Badge>}
        <RoastMeter level={product.roast} className="absolute top-5 right-4" />
      </motion.div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id={`p-${product.id}`} className="t-h3 text-h3">
            {product.name}
          </h3>
          <p className="t-h3 relative shrink-0 overflow-hidden text-h3 tabular">
            <span className="sr-only">Price: </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={price}
                data-anim="price-value"
                className="block"
                initial={reduced ? { opacity: 0 } : { y: "100%" }}
                animate={{ y: 0, opacity: 1, transition: { duration: reduced ? 0 : 0.35, ease: EASE_EXPO } }}
                exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { y: "-100%", transition: { duration: 0.35, ease: EASE_EXPO } }}
              >
                {price}
              </motion.span>
            </AnimatePresence>
          </p>
        </div>
        <p className="t-mono mt-2 text-label text-mute">
          {product.origin} · {product.process}
        </p>
        <p className="mt-1.5 text-small text-mute">{product.notes}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <SegmentedControl<Size>
            options={sizes}
            value={size}
            onChange={setSize}
            label={`Bag size for ${product.name}`}
            layoutId={`size-${product.id}`}
            size="sm"
          />
          <AddToBagButton productId={product.id} size={size} onAdd={() => add(product.id, size)} />
        </div>
      </div>
    </article>
  );
}
