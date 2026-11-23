"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

/**
 * Single registration point for every GSAP plugin (DESIGN §5). Import gsap & plugins
 * from here so registration always happens exactly once.
 */
let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

/** gsap.matchMedia conditions shared by every hook (DESIGN §5). */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;

export type MQConditions = { desktop: boolean; mobile: boolean; reduce: boolean };

/** Resolves when web fonts are ready, or after `timeout` ms — whichever comes first. */
export function fontsReady(timeout = 600): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  return Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((r) => window.setTimeout(r, timeout)),
  ]);
}

/**
 * SplitText masks clip ascenders/descenders at tight display line-heights;
 * pad the mask and pull the margin back so layout is untouched.
 */
export function padMasks(masks: Element[], em = 0.14, inlineEm = 0) {
  gsap.set(masks, { paddingBottom: `${em}em`, marginBottom: `-${em}em`, paddingTop: `${em}em`, marginTop: `-${em}em` });
  if (inlineEm)
    gsap.set(masks, { paddingLeft: `${inlineEm}em`, marginLeft: `-${inlineEm}em`, paddingRight: `${inlineEm}em`, marginRight: `-${inlineEm}em` });
}

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText, MotionPathPlugin, DrawSVGPlugin, useGSAP };
