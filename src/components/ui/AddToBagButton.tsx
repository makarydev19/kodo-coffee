"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { ProductId, Size } from "@/content/types";
import { getProduct } from "@/content/products";
import { sizeLabel } from "@/lib/format";
import { BeanGlyph } from "@/components/visuals/BeanGlyph";
import { bouncy } from "@/animations/springs";
import { flyToCart } from "@/animations/useFlyToCart";

interface AddToBagButtonProps {
  productId: ProductId;
  size: Size;
  onAdd(): void;
  className?: string;
}

type Phase = "idle" | "adding" | "added";

/**
 * idle → adding (220ms, spinning bean) → added (1.6s, drawn check, bouncy pop) → idle.
 * On add, a dot flies to the header bag (DESIGN §5.10). Reduced motion: instant swaps, no dot.
 */
export function AddToBagButton({ productId, size, onAdd, className = "" }: AddToBagButtonProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);
  const btnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotionSafe();
  const p = getProduct(productId);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const click = () => {
    if (phase !== "idle") return;
    setPhase("adding");
    timers.current.push(
      window.setTimeout(() => {
        if (btnRef.current) flyToCart(btnRef.current);
        onAdd();
        setPhase("added");
        if (btnRef.current && !reduced) animate(btnRef.current, { scale: [0.92, 1] }, bouncy);
        timers.current.push(window.setTimeout(() => setPhase("idle"), 1600));
      }, 220),
    );
  };

  const label = phase === "added" ? "Added" : phase === "adding" ? "Adding" : "Add to bag";
  const fade = reduced
    ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 0, transition: { duration: 0 } } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.18 } },
        exit: { opacity: 0, y: -8, transition: { duration: 0.1 } },
      };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={click}
      data-anim="add-to-bag"
      data-state={phase}
      aria-label={`Add ${p.name}, ${sizeLabel[size]}, to bag`}
      className={`inline-flex h-11 min-w-[8.5rem] items-center justify-center overflow-hidden rounded-pill px-5 text-[15px] font-semibold transition-colors duration-300 active:scale-[0.97] ${
        phase === "added" ? "bg-espresso text-cream" : "bg-orange text-espresso hover:bg-espresso hover:text-cream"
      } ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={phase} className="inline-flex items-center gap-2" {...fade}>
          {phase === "adding" && <BeanGlyph anim="add-spinner" className="h-4 w-4 animate-spin [animation-duration:600ms]" />}
          {phase === "added" && (
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" focusable="false">
              <motion.path
                data-anim="add-check"
                d="M3 8.5 L6.5 12 L13 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </svg>
          )}
          <span>{label}</span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
