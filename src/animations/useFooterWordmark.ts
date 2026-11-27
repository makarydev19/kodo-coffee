"use client";

import type { RefObject } from "react";
import { gsap, MQ, SplitText, fontsReady, padMasks, useGSAP, type MQConditions } from "./gsap";

/**
 * Footer (DESIGN §5.9): giant wordmark chars rise through a line mask, scrubbed to the footer
 * entering; the thin ECG draws on the same scrub; the kanji fades up at the end.
 */
export function useFooterWordmark(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { reduce, mobile } = ctx.conditions as MQConditions;
        if (reduce) return;
        const mark = root.querySelector<HTMLElement>('[data-anim="footer-wordmark"]');
        const line = mark?.querySelector<HTMLElement>(".split-line");
        const kanji = root.querySelector('[data-anim="footer-kanji"]');
        const ecg = root.querySelector('[data-anim="footer-ecg"]');
        if (!mark || !line) return;
        let dead = false;
        gsap.set(line, { opacity: 0 });
        if (kanji) gsap.set(kanji, { opacity: 0, y: 40 });
        if (ecg) gsap.set(ecg, { drawSVG: "0%" });

        fontsReady(800).then(() => {
          if (dead) return;
          ctx.add(() => {
            const split = SplitText.create(line, { type: "lines,chars", mask: "lines", aria: "auto" });
            padMasks(split.masks, 0.16, 0.12);
            gsap.set(line, { opacity: 1 });
            const tl = gsap.timeline({
              // Phones: the wordmark is only ~100px tall, so "bottom bottom" gave a ~100px scrub that one
              // flick crossed in two frames (the chars just popped in). Run it to the end of the page
              // there (~2x the range) with a softer catch-up.
              scrollTrigger: mobile
                ? { trigger: mark, start: "top bottom", end: "max", scrub: 1 }
                : { trigger: mark, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
            });
            tl.fromTo(split.chars, { yPercent: 100 }, { yPercent: 0, stagger: 0.06, ease: "none", duration: 0.5 }, 0);
            if (ecg) tl.fromTo(ecg, { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", duration: 0.7 }, 0);
            if (kanji) tl.to(kanji, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, ">-0.1");
          });
        });
        return () => {
          dead = true;
        };
      });
      return () => mm.revert();
    },
    { scope },
  );
}
