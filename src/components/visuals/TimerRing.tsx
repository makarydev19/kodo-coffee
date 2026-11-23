import type { ReactNode } from "react";

interface TimerRingProps {
  seconds: number;
  label: string;
  children?: ReactNode;
  className?: string;
}

const R = 188;
const C = 2 * Math.PI * R;

/** Circular brew timer (DESIGN §6). Static: arc fully drawn, final time shown. */
export function TimerRing({ seconds, label, children, className }: TimerRingProps) {
  return (
    <div className={`relative aspect-square ${className ?? ""}`}>
      <svg viewBox="0 0 380 380" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true" focusable="false" fill="none">
        <circle cx="190" cy="190" r={R} stroke="var(--color-line-dark)" strokeWidth="3" />
        <circle
          data-anim="timer-arc"
          data-seconds={seconds}
          cx="190"
          cy="190"
          r={R}
          stroke="var(--color-orange)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset="0"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        {children}
        <p className="t-display text-[clamp(2rem,1.5rem+1.6vw,3.25rem)] leading-none tracking-[-0.03em] tabular" data-anim="timer-value">
          <span className="sr-only">Brew time: {label}</span>
          <span aria-hidden="true" data-anim="timer-count">
            {label}
          </span>
        </p>
      </div>
    </div>
  );
}
