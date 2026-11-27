"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { FlavorChip } from "./FlavorChip";

/** Flavour chip with an endless gentle float (DESIGN §5.4). Static with reduced motion. */
export function FloatingChip({ label, tone, index }: { label: string; tone: "cream" | "orange" | "espresso"; index: number }) {
  const reduced = useReducedMotionSafe();
  return (
    <motion.span
      className="inline-block"
      animate={reduced ? undefined : { y: [0, -8, 0, 6, 0], rotate: [0, -2, 0, 2, 0] }}
      transition={reduced ? undefined : { duration: 5 + index * 0.7, repeat: Infinity, ease: "easeInOut" }}
    >
      <FlavorChip label={label} tone={tone} />
    </motion.span>
  );
}
