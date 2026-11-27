"use client";

import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { Filter, FilterId } from "@/content/types";
import { snappy } from "@/animations/springs";

interface FilterPillsProps {
  filters: Filter[];
  active: FilterId;
  onChange(id: FilterId): void;
  className?: string;
}

export function FilterPills({ filters, active, onChange, className = "" }: FilterPillsProps) {
  const reduced = useReducedMotionSafe();
  return (
    <div
      role="group"
      aria-label="Filter coffees"
      className={`no-scrollbar -mx-[var(--margin)] flex snap-x snap-mandatory scroll-px-[var(--margin)] gap-2 overflow-x-auto px-[var(--margin)] py-1 md:mx-0 md:px-0 ${className}`}
    >
      {filters.map((f) => {
        const on = f.id === active;
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(f.id)}
            data-anim="filter-pill"
            className={`relative isolate h-11 shrink-0 snap-start whitespace-nowrap rounded-pill border-[1.5px] px-5 text-[15px] font-medium transition-colors duration-200 ${
              on ? "border-orange text-espresso" : "border-espresso/30 hover:border-espresso"
            }`}
          >
            {on && (
              <motion.span
                layoutId="filter-pill"
                aria-hidden="true"
                className="absolute -inset-[1.5px] -z-10 rounded-pill bg-orange"
                transition={reduced ? { duration: 0 } : snappy}
              />
            )}
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
