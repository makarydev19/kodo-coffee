"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, isFinePointer, isTouchDevice, prefersReducedMotion } from "@/animations/gsap";
import { setLenis, scrollToTarget } from "@/animations/lenis-store";
import { useMagnetic } from "@/animations/useMagnetic";

interface LenisCtx {
  lenis: Lenis | null;
  stop(): void;
  start(): void;
  scrollTo(target: string | HTMLElement | number): void;
}

const Ctx = createContext<LenisCtx>({ lenis: null, stop() {}, start() {}, scrollTo: scrollToTarget });

export const useLenis = () => useContext(Ctx);

/**
 * Lenis smooth scroll driven by the GSAP ticker (DESIGN §5.0). Not instantiated with
 * prefers-reduced-motion, nor on touch-first devices: with `syncTouch: false` Lenis never smooths
 * touch, it only added non-passive window touch listeners (every touch scroll waited on the main
 * thread) and an <html> class rewrite (full style recalc) at each scroll start/stop. Those devices
 * scroll natively; `html.is-locked` (overflow hidden) still locks the page under dialogs. Stops while any dialog locks the page (`html.is-locked`, set by
 * useFocusTrap), routes in-page anchor links through `lenis.scrollTo`, and refreshes
 * ScrollTrigger once fonts are in.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenisState] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const l = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      autoRaf: false,
    });
    const raf = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    l.on("scroll", ScrollTrigger.update);
    setLenis(l);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- expose the instance to context consumers once created
    setLenisState(l);

    // stop / start with dialogs (cart drawer + mobile menu toggle html.is-locked)
    const html = document.documentElement;
    const sync = () => (html.classList.contains("is-locked") ? l.stop() : l.start());
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      mo.disconnect();
      gsap.ticker.remove(raf);
      l.destroy();
      setLenis(null);
      setLenisState(null);
    };
  }, []);

  // in-page anchors → smooth scroll with header offset
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      e.preventDefault();
      scrollToTarget(hash === "#top" ? 0 : el);
      if (hash !== "#top") history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // ScrollTrigger positions depend on font metrics
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => {
      cancelled = true;
      window.removeEventListener("load", onLoad);
    };
  }, []);

  useMagnetic(isFinePointer);

  const value = useMemo<LenisCtx>(
    () => ({
      lenis,
      stop: () => lenis?.stop(),
      start: () => lenis?.start(),
      scrollTo: scrollToTarget,
    }),
    [lenis],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
