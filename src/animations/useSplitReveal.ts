"use client";

import { gsap, MQ, SplitText, fontsReady, padMasks, useGSAP, type MQConditions } from "./gsap";

/**
 * Generic section-heading reveal (DESIGN §5.4/5.5/5.6/5.8): every `[data-anim="split-heading"]`
 * H2 reveals by masked lines (the subscription H2 by chars), every `[data-anim="fade-up"]`
 * eyebrow/lead fades up, shop filter pills fade up with a stagger. Splits are reverted once
 * played so the text reflows naturally afterwards. Reduced motion: nothing hidden.
 */
export function useSplitReveal() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ, (ctx) => {
      const { reduce } = ctx.conditions as MQConditions;
      if (reduce) return;
      let dead = false;
      const main = document.getElementById("main");
      if (!main) return;

      const headings = Array.from(main.querySelectorAll<HTMLElement>('[data-anim="split-heading"]'));
      const fades = Array.from(main.querySelectorAll<HTMLElement>('[data-anim="fade-up"]'));
      // hide immediately (below the fold at this point) so nothing pops before fonts settle
      gsap.set(headings, { opacity: 0 });

      fades.forEach((el) =>
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15, scrollTrigger: { trigger: el, start: "top 88%", once: true } },
        ),
      );

      const pills = Array.from(main.querySelectorAll<HTMLElement>('[data-anim="filter-pill"]'));
      if (pills.length)
        gsap.fromTo(
          pills,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: "power3.out", scrollTrigger: { trigger: pills[0], start: "top 90%", once: true } },
        );

      fontsReady(800).then(() => {
        if (dead) return;
        ctx.add(() => {
          headings.forEach((h) => {
            const chars = !!h.closest("#subscribe");
            const split = SplitText.create(h, { type: chars ? "lines,chars" : "lines", mask: "lines", aria: "auto" });
            padMasks(split.masks, 0.12);
            gsap.set(h, { opacity: 1 });
            gsap.fromTo(
              chars ? split.chars : split.lines,
              { yPercent: chars ? 110 : 100 },
              {
                yPercent: 0,
                duration: chars ? 1 : 0.9,
                stagger: chars ? 0.02 : 0.1,
                ease: "expo.out",
                scrollTrigger: { trigger: h, start: chars ? "top 60%" : "top 75%", once: true },
                onComplete: () => split.revert(),
              },
            );
          });
        });
      });
      return () => {
        dead = true;
      };
    });
    return () => mm.revert();
  });
}
