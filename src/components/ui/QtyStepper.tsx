"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { EASE_EXPO } from "@/animations/springs";

interface QtyStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange(n: number): void;
  /** what is being counted, e.g. "Huila Sunday" or "bags per delivery" */
  label: string;
  size?: "sm" | "md";
  className?: string;
}

/** Stepper with press feedback and a direction-aware number roll (DESIGN §5.8 / §5.10). */
export function QtyStepper({ value, min = 1, max = 9, onChange, label, size = "md", className = "" }: QtyStepperProps) {
  const btn = size === "sm" ? "h-11 w-11" : "h-12 w-12";
  const reduced = useReducedMotionSafe();
  // direction of the last change (adjusting state during render — React's "previous value" pattern)
  const [prev, setPrev] = useState(value);
  const [dir, setDir] = useState(1);
  if (value !== prev) {
    setDir(value > prev ? 1 : -1);
    setPrev(value);
  }
  const tap = reduced ? undefined : { scale: 0.9 };

  return (
    <div role="group" aria-label={`Quantity, ${label}`} className={`inline-flex items-center rounded-pill border-[1.5px] border-current ${className}`}>
      <motion.button
        type="button"
        whileTap={tap}
        className={`grid place-items-center rounded-pill text-xl transition-colors hover:bg-espresso/8 disabled:opacity-35 ${btn}`}
        aria-label="Decrease quantity"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
      >
        <span aria-hidden="true">−</span>
      </motion.button>
      <span className="relative min-w-8 overflow-hidden text-center font-semibold tabular" aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.span
            key={value}
            custom={dir}
            data-anim="qty-value"
            className="block"
            variants={{
              enter: (d: number) => (reduced ? { opacity: 0 } : { y: `${d * 100}%` }),
              center: { y: 0, opacity: 1, transition: { duration: reduced ? 0 : 0.3, ease: EASE_EXPO } },
              exit: (d: number) => (reduced ? { opacity: 0, transition: { duration: 0 } } : { y: `${-d * 100}%`, transition: { duration: 0.3, ease: EASE_EXPO } }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.button
        type="button"
        whileTap={tap}
        className={`grid place-items-center rounded-pill text-xl transition-colors hover:bg-espresso/8 disabled:opacity-35 ${btn}`}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        <span aria-hidden="true">+</span>
      </motion.button>
    </div>
  );
}
