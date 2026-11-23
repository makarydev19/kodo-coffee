import { useId } from "react";
import { BeanGlyph } from "./BeanGlyph";

/** Circular text badge (DESIGN §4.7). Text is decorative duplication of the hero promise. */
export function RotatingBadge({ text, className }: { text: string; className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <div className={className} data-anim="hero-badge">
      <div className="relative aspect-square w-full">
      <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true" focusable="false">
        <defs>
          <path id={`bp-${uid}`} d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="var(--color-espresso)" />
        <circle cx="100" cy="100" r="97" fill="none" stroke="var(--color-cream)" strokeOpacity="0.2" strokeWidth="1.5" />
        <g data-anim="badge-text" style={{ transformOrigin: "100px 100px" }}>
          <text
            fill="var(--color-cream)"
            fontSize="13"
            letterSpacing="4"
            style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
          >
            <textPath href={`#bp-${uid}`} textLength="486" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>
      </svg>
      <span className="absolute inset-0 grid place-items-center text-orange">
        <BeanGlyph className="h-[20%] w-[20%]" />
      </span>
      </div>
    </div>
  );
}
