import { useId } from "react";

const PATHS = [
  "M40 170 C20 140 60 120 40 90 C20 60 60 40 40 10",
  "M60 175 C40 145 80 125 60 95 C40 65 80 45 60 15",
  "M80 170 C60 140 100 120 80 90 C60 60 100 40 80 10",
];

/** Three rising steam strands (DESIGN §4.2). Decorative. */
export function Steam({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 120 180" className={className} aria-hidden="true" focusable="false" fill="none">
      <defs>
        <linearGradient id={`sg-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`sm-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="180">
          <rect width="120" height="180" fill={`url(#sg-${uid})`} />
        </mask>
        <filter id={`sb-${uid}`} x="-20%" y="-10%" width="140%" height="120%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>
      <g mask={`url(#sm-${uid})`} filter={`url(#sb-${uid})`}>
        {PATHS.map((d) => (
          <path
            key={d}
            d={d}
            data-anim="steam-path"
            stroke="var(--color-cream)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.55"
          />
        ))}
      </g>
    </svg>
  );
}
