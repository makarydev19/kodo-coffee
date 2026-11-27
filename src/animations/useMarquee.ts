"use client";

import type { RefObject } from "react";
import { gsap, MQ, ScrollTrigger, playWhileVisible, useGSAP, type MQConditions } from "./gsap";

/**
 * Crossed marquee bands (DESIGN §5.3): seamless xPercent loops (content ×2), timeScale coupled
 * to scroll velocity and direction, decaying back to ±1; entry reveal; spinning bean separators.
 * Reduced motion: static.
 */
export function useMarquee(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { reduce } = ctx.conditions as MQConditions;
        if (reduce) return;
        const tracks = Array.from(root.querySelectorAll<HTMLElement>('[data-anim="marquee-track"]'));
        const loops = tracks.map((t) => {
          const dir = Number(t.dataset.direction ?? 1);
          const speed = Number(t.dataset.speed ?? 40);
          const tw = gsap.fromTo(
            t,
            { xPercent: dir === 1 ? 0 : -50 },
            { xPercent: dir === 1 ? -50 : 0, duration: speed, ease: "none", repeat: -1 },
          );
          // park the playhead far from 0 so negative timeScale can run "backwards" forever
          tw.totalTime(speed * 1000);
          return tw;
        });

        // bean separators
        const beans = gsap.to(root.querySelectorAll('[data-anim="marquee-bean"]'), {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 6,
          ease: "none",
          repeat: -1,
        });
        // loops only run while the bands are on screen (see playWhileVisible)
        const visible = playWhileVisible(root, [...loops, beans]);

        let sign = 1;
        const settle = gsap.delayedCall(0.6, () => {
          gsap.to(loops, { timeScale: sign, duration: 0.8, ease: "power2.out", overwrite: true });
        }).pause();
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            if (!visible.isActive) return; // no tween churn for off-screen bands
            const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 1500);
            sign = self.direction;
            gsap.to(loops, { timeScale: (1 + Math.abs(v) * 3) * sign, duration: 0.4, overwrite: true });
            settle.restart(true);
          },
        });

        // entry
        const bands = root.querySelectorAll(".marquee-band");
        gsap.fromTo(
          bands,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: root, start: "top 85%", once: true } },
        );
      });
      return () => mm.revert();
    },
    { scope },
  );
}
