"use client";

import { useRef } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { EASE_EXPO } from "@/animations/springs";
import type { NavItem } from "@/content/types";
import { site } from "@/content/site";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose(): void;
  nav: NavItem[];
}

const panelV: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.7, ease: EASE_EXPO } },
  exit: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.4, ease: [0.65, 0, 0.35, 1] } },
};
const panelReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};
const listV: Variants = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } };
const linkV: Variants = {
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: EASE_EXPO } },
  exit: { y: 20, opacity: 0, transition: { duration: 0.2 } },
};

/** Full-screen espresso menu dialog (< lg) — clip-path reveal + staggered links (DESIGN §5.1). */
export function MobileMenu({ open, onClose, nav }: MobileMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotionSafe();
  useFocusTrap(open, ref, onClose, closeRef);

  return (
    <AnimatePresence>
      {open && (
    <motion.div
      key="mobile-menu"
      variants={reduced ? panelReduced : panelV}
      initial="hidden"
      animate="show"
      exit="exit"
      data-lenis-prevent
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-menu-title"
      data-anim="mobile-menu"
      data-theme="dark"
      className="fixed inset-0 z-[75] flex flex-col overflow-y-auto overscroll-contain bg-espresso text-cream lg:hidden"
    >
      <div className="container-k flex h-16 shrink-0 items-center justify-between">
        <h2 id="mobile-menu-title" className="t-mono text-label text-mute-dark">
          Menu
        </h2>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 items-center gap-2 rounded-pill border-[1.5px] border-current px-4 text-[15px] font-medium"
        >
          Close
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" focusable="false">
            <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile" className="container-k flex-1 pt-10">
        <motion.ul className="flex flex-col gap-6" variants={reduced ? undefined : listV}>
          {nav.map((n) => (
            <motion.li key={n.href} data-anim="mobile-menu-link" variants={reduced ? undefined : linkV}>
              <a href={n.href} onClick={onClose} className="t-display text-display-m">
                {n.label}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </nav>
      <div className="container-k flex flex-col gap-6 pt-10 pb-10">
        <Button href="#shop" onClick={onClose} className="w-full">
          Shop the roasts
        </Button>
        <address className="text-small not-italic text-mute-dark">
          {site.address.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </address>
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
}
