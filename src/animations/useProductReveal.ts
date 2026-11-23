"use client";

import type { RefObject } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP, type MQConditions } from "./gsap";

const CARD = '[data-anim="product-card"]';
const BAG = '[data-anim="card-bag"]';

/**
 * Product cards (DESIGN §5.6): ScrollTrigger.batch reveal (card rises, its bag settles from
 * -10° to -3°). `transform` is cleared afterwards so the CSS hover lift keeps working.
 */
export function useProductReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        if ((ctx.conditions as MQConditions).reduce) return;
        const cards = gsap.utils.toArray<HTMLElement>(CARD, root);
        const bags = cards.map((c) => c.querySelector(BAG)).filter(Boolean);
        gsap.set(cards, { y: 80, opacity: 0 });
        // absolute: GSAP folds the CSS `rotate: -3deg` into its rotation
        gsap.set(bags, { rotation: -10, y: 30 });
        ScrollTrigger.batch(cards, {
          start: "top 85%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: "expo.out", stagger: 0.1, clearProps: "transform" });
            gsap.to(
              batch.map((c) => c.querySelector(BAG)),
              { rotation: -3, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 0.1 },
            );
          },
        });
      });
      return () => mm.revert();
    },
    { scope },
  );
}

/** After a filter change: show any card still waiting for its reveal, then re-measure triggers. */
export function revealAllCards(root: HTMLElement | null) {
  if (!root) return;
  const cards = root.querySelectorAll(CARD);
  gsap.to(cards, { y: 0, opacity: 1, duration: 0.4, overwrite: "auto", clearProps: "transform" });
  gsap.to(root.querySelectorAll(BAG), { rotation: -3, y: 0, duration: 0.4, overwrite: "auto" });
  window.setTimeout(() => ScrollTrigger.refresh(), 700);
}
