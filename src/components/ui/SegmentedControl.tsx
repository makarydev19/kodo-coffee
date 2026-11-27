"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { snappy } from "@/animations/springs";

interface SegmentedControlProps<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T | null;
  onChange(v: T): void;
  /** accessible group label */
  label: string;
  /** unique id for the shared-layout thumb (animation agent: Framer layoutId) */
  layoutId: string;
  size?: "sm" | "md";
  className?: string;
  labelledBy?: string;
  invalid?: boolean;
  describedBy?: string;
}

/** radiogroup of pill radios with roving tabindex + arrow keys (DESIGN §7.3). */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  layoutId,
  size = "md",
  className = "",
  labelledBy,
  invalid,
  describedBy,
}: SegmentedControlProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotionSafe();

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = Math.max(0, options.findIndex((o) => o.value === value));
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = options.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  const h = size === "sm" ? "h-11 text-small" : "h-12 text-[15px]";

  return (
    <div
      role="radiogroup"
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      aria-required={invalid !== undefined || undefined}
      onKeyDown={onKeyDown}
      data-layout-id={layoutId}
      className={`inline-flex rounded-pill border-[1.5px] border-current p-[3px] ${className}`}
    >
      {options.map((o, i) => {
        const checked = o.value === value;
        const focusable = checked || (value === null && i === 0);
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={focusable ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={`relative flex-1 whitespace-nowrap rounded-pill px-3.5 font-medium transition-colors duration-200 ${h} ${
              checked ? "text-cream" : "hover:bg-espresso/8"
            }`}
          >
            {checked && (
              <motion.span
                layoutId={layoutId}
                transition={reduced ? { duration: 0 } : snappy}
                data-anim="segment-thumb"
                className="absolute inset-0 -z-0 rounded-pill bg-espresso"
                aria-hidden="true"
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
