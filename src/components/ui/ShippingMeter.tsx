"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { formatPrice } from "@/lib/format";
import { snappy } from "@/animations/springs";

const BURST = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2;
  return { x: Math.cos(a) * 18, y: Math.sin(a) * 18 };
});

/** Free-shipping meter: fill springs to the new ratio; unlocking crossfades the label and bursts 6 dots once. */
export function ShippingMeter({ subtotal, threshold }: { subtotal: number; threshold: number }) {
  const remaining = Math.max(0, threshold - subtotal);
  const ratio = Math.min(1, subtotal / threshold);
  const unlocked = remaining <= 0;
  const reduced = useReducedMotionSafe();
  const was = useRef(unlocked);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (unlocked && !was.current && !reduced) {
      setBurst((b) => b + 1);
    }
    was.current = unlocked;
  }, [unlocked, reduced]);

  const text = unlocked ? "Free shipping unlocked." : `${formatPrice(remaining)} away from free shipping`;

  return (
    <div className="flex flex-col gap-2.5">
      <p className="t-mono relative text-label" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={unlocked ? "on" : "off"}
            className="inline-block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
        {burst > 0 && (
          <span key={burst} className="pointer-events-none absolute top-1/2 right-0" aria-hidden="true">
            {BURST.map((b, i) => (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-orange"
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{ x: b.x, y: b.y, scale: [0, 1, 0] }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
            ))}
          </span>
        )}
      </p>
      <div
        className="h-1.5 overflow-hidden rounded-pill bg-line"
        role="progressbar"
        aria-label="Progress to free shipping"
        aria-valuemin={0}
        aria-valuemax={threshold}
        aria-valuenow={Math.min(threshold, Math.round(subtotal * 100) / 100)}
      >
        <motion.div
          data-anim="shipping-fill"
          className="h-full origin-left rounded-pill bg-orange"
          initial={false}
          animate={{ scaleX: ratio }}
          transition={reduced ? { duration: 0 } : snappy}
        />
      </div>
    </div>
  );
}
