"use client";

import type { RefObject } from "react";
import { gsap, MQ, playWhileVisible, useGSAP, type MQConditions } from "./gsap";

const FAN_ROT = [-14, 0, 12];

/**
 * Subscription (DESIGN §5.8): the orange field opens from an inset rounded card to full bleed
 * (scrubbed clip-path), the bag fan rises and fans out, then floats. (H2 chars: useSplitReveal.)
 */
export function useSubscriptionReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        if ((ctx.conditions as MQConditions).reduce) return;
        const bg = root.querySelector('[data-anim="subscribe-bg"]');
        const bags = gsap.utils.toArray<HTMLElement>('[data-anim="subscribe-bag"]', root);

        if (bg) {
          root.classList.add("subscribe-clip");
          gsap.fromTo(
            bg,
            { clipPath: "inset(8% 4% 8% 4% round 28px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              ease: "none",
              scrollTrigger: { trigger: root, start: "top bottom", end: "top 30%", scrub: true },
            },
          );
        }

        // GSAP folds the CSS `rotate` into its rotation, so the fan angles are absolute
        gsap.set(bags, { y: 120, rotation: 0, opacity: 0 });
        gsap.to(bags, {
          y: 0,
          rotation: (i) => FAN_ROT[i % 3],
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: root, start: "top 60%", once: true },
          onComplete: () => {
            ctx.add(() =>
              playWhileVisible(
                root,
                bags.map((b, i) => gsap.to(b, { y: i % 2 ? 8 : -8, duration: 3 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 })),
              ),
            );
          },
        });
        return () => root.classList.remove("subscribe-clip");
      });
      return () => mm.revert();
    },
    { scope },
  );
}
