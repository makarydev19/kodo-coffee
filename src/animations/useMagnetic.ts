"use client";

import { useEffect } from "react";
import { gsap, prefersReducedMotion } from "./gsap";

/**
 * Magnetic CTAs (DESIGN §5.10): `[data-magnetic]` buttons drift up to 8px toward the pointer,
 * their label up to 4px. Fine pointers only, never with reduced motion. Uses CSS custom
 * properties (`--mx/--my` → `translate`) so the CSS `:active` scale on `transform` keeps working.
 */
export function useMagnetic(enabled: () => boolean) {
  useEffect(() => {
    if (!enabled() || prefersReducedMotion()) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const cleanups = els.map((el) => {
      const label = el.querySelector<HTMLElement>(".btn-label");
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        gsap.to(el, { "--mx": `${dx * 8}px`, "--my": `${dy * 8}px`, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        if (label) gsap.to(label, { x: dx * 4, y: dy * 4, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      };
      const leave = () => {
        gsap.to(el, { "--mx": "0px", "--my": "0px", duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
        if (label) gsap.to(label, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.killTweensOf([el, label]);
        gsap.set(el, { clearProps: "--mx,--my" });
        if (label) gsap.set(label, { clearProps: "transform" });
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [enabled]);
}
