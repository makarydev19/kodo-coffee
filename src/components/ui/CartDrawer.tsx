"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo, type Variants } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { drawer, EASE_EXPO, EASE_IN_OUT } from "@/animations/springs";
import { scrollToTarget } from "@/animations/lenis-store";
import { useCart, FREE_SHIPPING_THRESHOLD } from "@/lib/cart-context";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { formatPrice } from "@/lib/format";
import { CartLineItem } from "./CartLineItem";
import { ShippingMeter } from "./ShippingMeter";
import { Button } from "./Button";
import { Toast } from "./Toast";

const panelV: Variants = {
  hidden: { x: "100%" },
  show: { x: 0, transition: drawer },
  exit: { x: "100%", transition: { duration: 0.45, ease: EASE_IN_OUT } },
};
const panelReduced: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};
const contentV: Variants = { show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } };
const rowV: Variants = {
  hidden: { x: 24, opacity: 0 },
  show: { x: 0, opacity: 1, transition: { duration: 0.5, ease: EASE_EXPO } },
};

/**
 * Right-side cart dialog (DESIGN §3.9 / §5.10): AnimatePresence slide (opacity-only with
 * reduced motion), staggered contents, swipe-to-close on touch widths. Focus trap / inert /
 * Esc come from useFocusTrap and release the moment `isOpen` flips, while the exit plays.
 */
export function CartDrawer() {
  const { items, count, subtotal, isOpen, close, setQty, remove } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [toast, setToast] = useState(false);
  const hideToast = useCallback(() => setToast(false), []);

  const reduced = useReducedMotionSafe();
  const [swipe, setSwipe] = useState(false);

  useFocusTrap(isOpen, panelRef, close, closeRef);

  const shopNow = () => {
    close();
    scrollToTarget("#shop");
  };
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 120 || info.velocity.x > 500) close();
  };
  const row = reduced ? undefined : rowV;

  // Keep keyboard focus inside the dialog when a line item (and its focused Remove
  // button) unmounts: move it to the neighbouring item's Remove, or to Close when empty.
  const removeItem = (key: string) => {
    const i = items.findIndex((it) => it.key === key);
    const next = items[i + 1] ?? items[i - 1];
    remove(key);
    requestAnimationFrame(() => {
      const target = next
        ? panelRef.current?.querySelector<HTMLElement>(`[data-cart-key="${next.key}"] button[aria-label^="Remove"]`)
        : closeRef.current;
      target?.focus();
    });
  };

  return (
    <>
      <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart"
          className="fixed inset-0 z-[70]"
          data-anim="cart-root"
          initial="hidden"
          animate="show"
          exit="exit"
          onAnimationStart={() => setSwipe(window.matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)").matches)}
        >
          <motion.div
            data-anim="cart-backdrop"
            className="absolute inset-0 bg-espresso/40"
            onClick={close}
            aria-hidden="true"
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } }, exit: { opacity: 0, transition: { duration: 0.35 } } }}
          />
          <motion.div
            variants={reduced ? panelReduced : panelV}
            drag={swipe ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.8 }}
            onDragEnd={onDragEnd}
            data-lenis-prevent
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            data-anim="cart-panel"
            className="surface-light absolute inset-y-0 right-0 flex w-full flex-col bg-cream-light shadow-[var(--shadow-drawer)] md:w-[440px]"
          >
            <motion.div className="flex min-h-0 flex-1 flex-col" variants={contentV}>
            <motion.header variants={row} className="flex h-[72px] shrink-0 items-center justify-between border-b border-line px-5 md:px-6">
              <h2 id="cart-title" className="t-h3 text-[26px]">
                Your bag <span className="tabular text-mute">({count})</span>
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="-mr-2 grid h-11 w-11 place-items-center rounded-pill transition-colors hover:bg-espresso/8"
              >
                <span className="sr-only">Close bag</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" focusable="false">
                  <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </motion.header>

            {items.length === 0 ? (
              <motion.div variants={row} className="flex flex-1 flex-col items-start justify-center gap-4 px-5 md:px-6">
                <h3 className="t-display text-[44px] leading-[0.95] tracking-[-0.03em]">Your bag is empty.</h3>
                <p className="text-body text-mute">The roaster isn&apos;t. Pick something fresh.</p>
                <Button variant="primary" onClick={shopNow} className="mt-2">
                  Shop the roasts
                </Button>
              </motion.div>
            ) : (
              <>
                <motion.div variants={row} className="shrink-0 border-b border-line px-5 py-4 md:px-6">
                  <ShippingMeter subtotal={subtotal} threshold={FREE_SHIPPING_THRESHOLD} />
                </motion.div>
                <motion.ul variants={row} className="flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-5 md:px-6" aria-label="Items in your bag">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartLineItem key={item.key} item={item} onQty={(n) => setQty(item.key, n)} onRemove={() => removeItem(item.key)} />
                    ))}
                  </AnimatePresence>
                </motion.ul>
                <motion.footer variants={row} className="shrink-0 border-t border-line bg-cream-light px-5 pt-4 pb-6 md:px-6">
                  <div className="flex items-baseline justify-between">
                    <p className="font-medium">Subtotal</p>
                    <p className="t-h3 text-[24px] tabular">{formatPrice(subtotal)}</p>
                  </div>
                  <p className="mt-1 text-small text-mute">Shipping and taxes calculated at checkout.</p>
                  <Button variant="primary" size="lg" className="mt-4 w-full" onClick={() => setToast(true)}>
                    {`Check out — ${formatPrice(subtotal)}`}
                  </Button>
                </motion.footer>
              </>
            )}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
      <Toast message="This is a portfolio demo — no beans were harmed." open={toast} onClose={hideToast} />
    </>
  );
}
