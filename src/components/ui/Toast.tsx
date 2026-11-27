"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { snappy } from "@/animations/springs";

interface ToastProps {
  message: string;
  open: boolean;
  onClose(): void;
  duration?: number;
}

/** Bottom-centre status toast; auto-dismisses after 3.2s. */
export function Toast({ message, open, onClose, duration = 3200 }: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(onClose, duration);
    return () => window.clearTimeout(t);
  }, [open, onClose, duration]);

  const reduced = useReducedMotionSafe();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[80] flex justify-center px-5">
      <AnimatePresence>
      {open && (
        <motion.p
          data-anim="toast"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0.15 } : snappy }}
          exit={{ opacity: 0, y: reduced ? 0 : 12, transition: { duration: 0.2 } }} className="pointer-events-auto max-w-md rounded-pill bg-espresso px-6 py-3.5 text-center text-small font-medium text-cream shadow-[var(--shadow-raised)]">
          {message}
        </motion.p>
      )}
      </AnimatePresence>
    </div>
  );
}
