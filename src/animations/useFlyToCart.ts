"use client";

import { gsap, prefersReducedMotion } from "./gsap";

let pending = 0;
export const isFlyPending = () => pending > 0;

export const FLY_START = "kodo:fly-start";
export const FLY_ARRIVE = "kodo:cart-arrive";

/**
 * Fly-to-bag (DESIGN §5.10): a 14px orange dot (fixed, appended to body) leaves the button
 * centre and arcs to the header badge along a quadratic curve whose control point sits 160px
 * above the midpoint (0.7s power2.in, scale 1 → .5). The header is asked to show itself first
 * and the target is re-read every frame, so it lands even while the header slides in.
 * Dispatches FLY_START before and FLY_ARRIVE on landing. Returns false when skipped.
 */
export function flyToCart(from: HTMLElement): boolean {
  if (prefersReducedMotion()) return false;
  const target = document.querySelector<HTMLElement>('[data-anim="cart-target"]');
  if (!target) return false;
  window.dispatchEvent(new Event("kodo:header-show"));
  window.dispatchEvent(new Event(FLY_START));

  const r = from.getBoundingClientRect();
  const sx = r.left + r.width / 2 - 7;
  const sy = r.top + r.height / 2 - 7;
  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  Object.assign(dot.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    background: "var(--color-orange)",
    boxShadow: "0 0 0 2px var(--color-espresso)",
    zIndex: "90",
    pointerEvents: "none",
  });
  document.body.appendChild(dot);
  gsap.set(dot, { x: sx, y: sy });
  pending++;

  const p = { t: 0 };
  gsap.to(p, {
    t: 1,
    duration: 0.7,
    ease: "power2.in",
    onUpdate: () => {
      const tr = target.getBoundingClientRect();
      const ex = tr.left + tr.width / 2 - 7;
      const ey = tr.top + tr.height / 2 - 7;
      const cx = (sx + ex) / 2;
      const cy = (sy + ey) / 2 - 160;
      const t = p.t;
      const u = 1 - t;
      gsap.set(dot, {
        x: u * u * sx + 2 * u * t * cx + t * t * ex,
        y: u * u * sy + 2 * u * t * cy + t * t * ey,
        scale: 1 - 0.5 * t,
      });
    },
    onComplete: () => {
      dot.remove();
      pending = Math.max(0, pending - 1);
      window.dispatchEvent(new Event(FLY_ARRIVE));
    },
  });
  return true;
}
