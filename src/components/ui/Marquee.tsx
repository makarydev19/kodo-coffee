import { Fragment } from "react";
import { BeanGlyph } from "@/components/visuals/BeanGlyph";

interface MarqueeProps {
  items: string[];
  direction?: 1 | -1;
  /** seconds per loop (read by the animation agent) */
  speed?: number;
  outline?: boolean;
  separator?: "bean" | "dot";
  className?: string;
}

function Run({ items, outline, separator }: Pick<MarqueeProps, "items" | "outline" | "separator">) {
  return (
    <>
      {items.map((t) => (
        <Fragment key={t}>
          <span className={`whitespace-nowrap ${outline ? "text-outline" : ""}`}>{t}</span>
          {separator === "bean" ? (
            <BeanGlyph anim="marquee-bean" className="mx-[0.4em] h-[0.62em] w-[0.62em] shrink-0 [--bean-crease:var(--color-orange)]" />
          ) : (
            <span aria-hidden="true" className={`mx-[0.35em] ${outline ? "text-outline" : ""}`}>
              ·
            </span>
          )}
        </Fragment>
      ))}
    </>
  );
}

/** Seamless loop track: content ×2, the duplicate is aria-hidden. Static until animated. */
export function Marquee({ items, direction = 1, speed = 40, outline, separator = "bean", className = "" }: MarqueeProps) {
  return (
    <div className={`marquee-track ${className}`} data-anim="marquee-track" data-direction={direction} data-speed={speed}>
      <p className="flex shrink-0 items-center pr-[0.4em]">
        <Run items={items} outline={outline} separator={separator} />
      </p>
      <p className="flex shrink-0 items-center pr-[0.4em]" aria-hidden="true">
        <Run items={items} outline={outline} separator={separator} />
      </p>
    </div>
  );
}
