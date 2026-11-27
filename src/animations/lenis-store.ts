"use client";

import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}
export function getLenis(): Lenis | null {
  return instance;
}

/**
 * Scroll to an element / y. Uses Lenis when present (waiting a frame for a dialog to
 * release the page lock first), otherwise native scrolling (touch devices, reduced motion).
 */
export function scrollToTarget(target: string | HTMLElement | number) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el === null) return;
  const go = () => {
    const l = instance;
    if (l) {
      l.start();
      // Lenis applies `html { scroll-padding-top: var(--header-h) }` itself (-80 desktop / -64 mobile)
      l.scrollTo(el, { duration: 1.4 });
      return;
    }
    // No Lenis: touch devices get a native eased scroll, reduced motion jumps
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (typeof el === "number") window.scrollTo({ top: el, behavior });
    else el.scrollIntoView({ block: "start", behavior });
  };
  // a dialog closing in the same click still holds html.is-locked for a frame
  if (document.documentElement.classList.contains("is-locked")) window.setTimeout(go, 80);
  else go();
}
