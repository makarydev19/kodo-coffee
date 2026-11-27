"use client";

import { useEffect, useId, useRef, type CSSProperties, type KeyboardEvent } from "react";
import { animate, motion, useTransform, type MotionValue } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { RoastStop } from "@/content/types";
import { roastLabels } from "@/content/roast";
import { BeanGlyph } from "@/components/visuals/BeanGlyph";
import { snappy } from "@/animations/springs";

interface RoastSliderProps {
  /** continuous 1–5 level (MotionValue) — springs to the nearest stop on release */
  level: MotionValue<number>;
  /** committed (rounded) stop, 1–5 */
  stop: number;
  stops: RoastStop[];
  onDragChange?(dragging: boolean): void;
}

/**
 * Native range (`step="any"` while dragging) carries semantics, keyboard and the hit area;
 * the visible track/ticks/thumb are drawn underneath and follow the MotionValue (DESIGN §5.5).
 * Release springs to the nearest stop; arrows / Home / End / PageUp / PageDown step by one stop.
 */
export function RoastSlider({ level, stop, stops, onDragChange }: RoastSliderProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotionSafe();
  const active = stops[stop - 1];
  const max = stops.length;
  const t = useTransform(level, (v) => (Math.min(max, Math.max(1, v)) - 1) / (max - 1));

  const commit = (target: number) => {
    const v = Math.min(max, Math.max(1, Math.round(target)));
    if (inputRef.current) inputRef.current.value = String(v);
    if (reduced) level.set(v);
    else animate(level, v, snappy);
    onDragChange?.(false);
  };

  // native `change` fires once on release (React's onChange fires on every input)
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const onCommit = () => commit(Number(el.value));
    el.addEventListener("change", onCommit);
    return () => el.removeEventListener("change", onCommit);
  });

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "PageUp") next = stop + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "PageDown") next = stop - 1;
    else if (e.key === "Home") next = 1;
    else if (e.key === "End") next = max;
    if (next < 0) return;
    e.preventDefault();
    commit(next);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="t-mono text-label">
          {roastLabels.slider}
        </label>
        <p className="t-mono text-label text-espresso-soft lg:hidden" aria-hidden="true">
          {active.name}
        </p>
      </div>
      <div className="flex items-start gap-3 lg:gap-5">
        <span className="t-mono mt-[15px] hidden text-label text-espresso-soft sm:block" aria-hidden="true">
          {roastLabels.light}
        </span>
        <div className="flex-1">
          <motion.div className="relative h-11 [container-type:inline-size]" style={{ "--t": t } as unknown as CSSProperties}>
            {/* visual track (inset by half the thumb so ticks align with native thumb centres) */}
            <div className="pointer-events-none absolute inset-x-[22px] top-[18px] h-2 rounded-pill bg-espresso/14" aria-hidden="true">
              <motion.div
                data-anim="roast-fill"
                className="absolute inset-y-0 left-0 w-full origin-left rounded-pill"
                style={{ scaleX: t, background: `linear-gradient(90deg, #C9A06A, ${active.color})` }}
              />
              {stops.map((s, i) => {
                const on = stop === s.level;
                return (
                  <span key={s.level} className="absolute top-1/2" style={{ left: `${(i / (stops.length - 1)) * 100}%` }}>
                    <span
                      className={`absolute -top-[18px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-orange transition-[opacity,scale] duration-200 ${
                        on ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                    <span className="absolute top-1/2 left-1/2 h-3.5 w-[2px] -translate-x-1/2 -translate-y-1/2 bg-espresso/40" />
                  </span>
                );
              })}
            </div>
            <input
              ref={inputRef}
              id={id}
              type="range"
              min={1}
              max={max}
              step="any"
              defaultValue={stop}
              onInput={(e) => level.set(Number((e.target as HTMLInputElement).value))}
              onPointerDown={() => onDragChange?.(true)}
              onPointerUp={(e) => commit(Number((e.target as HTMLInputElement).value))}
              onKeyDown={onKeyDown}
              aria-valuetext={`${active.name} — ${active.descriptor}`}
              className="roast-range relative z-10"
            />
            <span
              data-anim="roast-thumb"
              aria-hidden="true"
              className="roast-thumb pointer-events-none absolute top-0 left-0 grid h-11 w-11 place-items-center rounded-full bg-espresso text-crema ring-2 ring-cream"
              style={{ transform: "translateX(calc(var(--t) * (100cqw - 44px)))" }}
            >
              <BeanGlyph className="h-4 w-4" />
            </span>
          </motion.div>
          {/* tick labels */}
          <div className="pointer-events-none relative mx-[22px] mt-3 h-5" aria-hidden="true">
            {stops.map((s, i) => {
              const on = stop === s.level;
              return (
                <span
                  key={s.level}
                  className={`t-mono absolute top-0 -translate-x-1/2 text-label whitespace-nowrap transition-colors duration-200 ${
                    on ? "text-espresso" : "text-espresso-soft/80"
                  }`}
                  style={{ left: `${(i / (stops.length - 1)) * 100}%` }}
                >
                  <span className="lg:hidden">{s.level}</span>
                  <span className="hidden lg:inline">{s.name}</span>
                </span>
              );
            })}
          </div>
        </div>
        <span className="t-mono mt-[15px] hidden text-label text-espresso-soft sm:block" aria-hidden="true">
          {roastLabels.dark}
        </span>
      </div>
    </div>
  );
}
