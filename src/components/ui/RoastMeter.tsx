import type { RoastLevel } from "@/content/types";
import { BeanGlyph } from "@/components/visuals/BeanGlyph";

export function RoastMeter({ level, className = "" }: { level: RoastLevel; className?: string }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
      <span className="sr-only">Roast level {level} of 5</span>
      {[1, 2, 3, 4, 5].map((i) =>
        i <= level ? (
          <BeanGlyph key={i} className="h-4 w-4 text-espresso [--bean-crease:rgb(244_235_220/0.5)]" />
        ) : (
          <svg key={i} viewBox="0 0 16 16" className="h-4 w-4 text-espresso" aria-hidden="true" focusable="false">
            <ellipse cx="8" cy="8" rx="4.4" ry="6.4" transform="rotate(-24 8 8)" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        ),
      )}
    </div>
  );
}
