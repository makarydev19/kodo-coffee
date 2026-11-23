import type { CSSProperties } from "react";

interface FlavorChipProps {
  label: string;
  tone?: "cream" | "orange" | "espresso";
  /** pointer-only drag enhancement (FlavorJar); chips are never focusable controls */
  draggable?: boolean;
  size?: "sm" | "lg";
  className?: string;
  style?: CSSProperties;
  anim?: string;
}

const tones = {
  cream: "bg-cream-light text-espresso border-espresso/20",
  orange: "bg-orange text-espresso border-orange",
  espresso: "bg-espresso text-cream border-espresso",
};

export function FlavorChip({ label, tone = "cream", draggable, size = "sm", className = "", style, anim }: FlavorChipProps) {
  const sz = size === "lg" ? "h-11 px-5 text-[17px] lg:h-14 lg:px-6 lg:text-[22px] t-h3" : "h-9 px-4 text-small font-medium";
  return (
    <span
      className={`inline-flex select-none items-center whitespace-nowrap rounded-pill border-[1.5px] ${sz} ${tones[tone]} ${
        draggable ? "cursor-grab touch-none active:cursor-grabbing" : ""
      } ${className}`}
      style={style}
      data-anim={anim}
    >
      {label}
    </span>
  );
}
