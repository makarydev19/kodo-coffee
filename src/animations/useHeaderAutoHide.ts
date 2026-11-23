"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "./gsap";

/**
 * Header auto-hide (DESIGN §5.1): after 200px, scrolling down slides the header up,
 * scrolling up brings it back. Never hides while a dialog locks the page, when it holds
 * focus, or right after an add-to-bag (`kodo:header-show`, so the fly-to-bag target is visible).
 */
export function useHeaderAutoHide(ref: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      let hidden = false;
      let holdUntil = 0;
      const show = () => {
        if (!hidden) return;
        hidden = false;
        gsap.to(el, { yPercent: 0, duration: 0.4, ease: "power3.out", overwrite: true });
      };
      const hide = () => {
        if (hidden) return;
        if (document.documentElement.classList.contains("is-locked")) return;
        if (el.contains(document.activeElement)) return;
        if (performance.now() < holdUntil) return;
        hidden = true;
        gsap.to(el, { yPercent: -100, duration: 0.4, ease: "power3.out", overwrite: true });
      };
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (self.scroll() < 200) return show();
          if (self.direction === 1) hide();
          else show();
        },
      });
      const forceShow = () => {
        holdUntil = performance.now() + 1500;
        show();
      };
      el.addEventListener("focusin", show);
      window.addEventListener("kodo:header-show", forceShow);
      return () => {
        el.removeEventListener("focusin", show);
        window.removeEventListener("kodo:header-show", forceShow);
      };
    },
    { scope: ref },
  );
}
