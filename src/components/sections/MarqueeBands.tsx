"use client";

import { useRef } from "react";
import { Marquee } from "@/components/ui/Marquee";
import { useMarquee } from "@/animations/useMarquee";

export function MarqueeBands({ bandA, bandB }: { bandA: string[]; bandB: string[] }) {
  const ref = useRef<HTMLElement>(null);
  useMarquee(ref);
  return (
    <section ref={ref} aria-label="What we promise" data-anim="marquee" className="relative z-[2] -mt-12 h-[160px] overflow-clip lg:-mt-20 lg:h-[260px]">
      <div className="marquee-band top-1/2 z-0 h-[60px] -translate-y-1/2 rotate-2 bg-espresso-soft lg:h-24" aria-hidden="true">
        <Marquee items={bandB} direction={-1} speed={46} outline separator="dot" className="t-display text-[28px] tracking-[-0.02em] lg:text-display-m" />
      </div>
      <div className="marquee-band top-1/2 z-[1] h-[60px] -translate-y-1/2 -rotate-3 bg-orange text-espresso lg:h-24">
        <Marquee items={bandA} direction={1} speed={38} className="t-display text-[28px] tracking-[-0.02em] lg:text-display-m" />
      </div>
    </section>
  );
}
