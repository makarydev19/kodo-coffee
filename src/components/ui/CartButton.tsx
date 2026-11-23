"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/animations/gsap";
import { FLY_ARRIVE, FLY_START } from "@/animations/useFlyToCart";

interface CartButtonProps {
  count: number;
  onOpen(): void;
  className?: string;
}

/**
 * Header "Bag" pill with orange count badge (`data-anim="cart-target"` = fly-to-bag target).
 * While a fly-to-bag dot is in the air the visible number holds its old value; on arrival the
 * badge springs, the number rolls in and the pill wobbles (DESIGN §5.10).
 */
export const CartButton = forwardRef<HTMLButtonElement, CartButtonProps>(function CartButton({ count, onOpen, className = "" }, ref) {
  const [held, setHeld] = useState<number | null>(null);
  const countRef = useRef(count);
  const rootRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const onStart = () => setHeld((h) => h ?? countRef.current);
    const onArrive = () => {
      setHeld(null);
      const btn = rootRef.current;
      if (!btn || prefersReducedMotion()) return;
      const badge = btn.querySelector('[data-anim="cart-target"]');
      const num = btn.querySelector('[data-anim="cart-count"]');
      gsap
        .timeline()
        .to(badge, { scale: 1.35, duration: 0.14, ease: "power2.out" })
        .to(badge, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.35)" });
      gsap.fromTo(num, { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "expo.out" });
      gsap.to(btn, {
        keyframes: { rotation: [0, -6, 5, 0] },
        duration: 0.5,
        ease: "power1.inOut",
      });
    };
    window.addEventListener(FLY_START, onStart);
    window.addEventListener(FLY_ARRIVE, onArrive);
    return () => {
      window.removeEventListener(FLY_START, onStart);
      window.removeEventListener(FLY_ARRIVE, onArrive);
    };
  }, []);

  const shown = held ?? count;

  return (
    <button
      ref={(el) => {
        rootRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      data-anim="cart-button"
      className={`inline-flex h-11 items-center gap-2.5 rounded-pill border-[1.5px] border-current pr-1.5 pl-4 text-[15px] font-medium transition-colors duration-200 hover:bg-current/10 ${className}`}
    >
      <span aria-hidden="true">Bag</span>
      <span className="sr-only">
        Bag, {count} {count === 1 ? "item" : "items"}
      </span>
      <span
        data-anim="cart-target"
        aria-hidden="true"
        className="grid h-8 min-w-8 place-items-center overflow-hidden rounded-pill bg-orange px-1.5 text-small font-semibold text-espresso tabular"
      >
        <span data-anim="cart-count" className="block">
          {shown}
        </span>
      </span>
    </button>
  );
});
