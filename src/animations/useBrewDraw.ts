"use client";

import type { RefObject } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP, type MQConditions } from "./gsap";

const fmt = (s: number, label: string) => {
  if (/\ds$/.test(label.trim()) || / s$/.test(label)) return `${Math.round(s)} s`;
  const r = Math.round(s);
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
};

/**
 * Brew panel (DESIGN §5.7): on mount (tab switch) or first scroll into view, device strokes
 * draw, the liquid rises, spec cells + steps stagger in. The timer ring then loops every 6s
 * (arc draws over 2.4s while the time counts up) — playing only while the panel is in view.
 */
export function useBrewDraw(scope: RefObject<HTMLElement | null>, seconds: number, label: string) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        if ((ctx.conditions as MQConditions).reduce) return;
        const qa = (s: string) => Array.from(root.querySelectorAll(`[data-anim="${s}"]`));
        const strokes = qa("brew-device-stroke");
        const liquid = qa("brew-liquid");
        const arc = root.querySelector('[data-anim="timer-arc"]');
        const count = root.querySelector('[data-anim="timer-count"]');
        const cells = qa("spec-cell");
        const steps = qa("brew-step");

        gsap.set(strokes, { drawSVG: "0%" });
        gsap.set(liquid, { scaleY: 0, transformOrigin: "50% 100%" });
        gsap.set([...cells, ...steps], { y: 16, opacity: 0 });
        if (arc) gsap.set(arc, { drawSVG: "0%" });

        const draw = gsap.timeline({ paused: true });
        draw
          .to(strokes, { drawSVG: "100%", duration: 1.2, ease: "power2.inOut", stagger: 0.08 }, 0)
          .to(liquid, { scaleY: 1, duration: 0.9, ease: "expo.out" }, 0.8)
          .to(cells, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out", stagger: 0.05 }, 0.05)
          .to(steps, { y: 0, opacity: 1, duration: 0.45, ease: "expo.out", stagger: 0.07 }, 0.15);
        ScrollTrigger.create({ trigger: root, start: "top 70%", once: true, onEnter: () => draw.play() });

        if (arc) {
          const proxy = { s: 0 };
          const timer = gsap.timeline({ repeat: -1, repeatDelay: 3.6, paused: true });
          timer
            .fromTo(arc, { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.4, ease: "power1.inOut" }, 0)
            .fromTo(
              proxy,
              { s: 0 },
              {
                s: seconds,
                duration: 2.4,
                ease: "power1.inOut",
                onUpdate: () => {
                  if (count) count.textContent = fmt(proxy.s, label);
                },
              },
              0,
            );
          ScrollTrigger.create({
            trigger: root,
            start: "top 80%",
            end: "bottom top",
            onToggle: (self) => (self.isActive ? timer.play() : timer.pause()),
          });
          return () => {
            if (count) count.textContent = label;
          };
        }
      });
      return () => mm.revert();
    },
    { scope, dependencies: [seconds, label] },
  );
}
