"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Dialog behaviour (DESIGN §7.2): moves focus to `initialFocus` on open, traps Tab,
 * closes on Esc, makes the rest of the page `inert`, locks page scroll and
 * returns focus to the trigger on close.
 */
export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  initialFocusRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    if (!container) return;
    const trigger = document.activeElement as HTMLElement | null;

    const inertTargets = Array.from(document.querySelectorAll<HTMLElement>("[data-inert-target]"));
    inertTargets.forEach((el) => el.setAttribute("inert", ""));
    document.documentElement.classList.add("is-locked");

    const first = initialFocusRef?.current ?? container.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null || n === document.activeElement,
      );
      if (nodes.length === 0) return;
      const firstEl = nodes[0];
      const lastEl = nodes[nodes.length - 1];
      if (e.shiftKey && (document.activeElement === firstEl || !container.contains(document.activeElement))) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && (document.activeElement === lastEl || !container.contains(document.activeElement))) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      inertTargets.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.classList.remove("is-locked");
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
    };
  }, [active, containerRef, onClose, initialFocusRef]);
}
