"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { footer } from "@/content/footer";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Blur-first validation, error clears on input, success replaces the form (DESIGN §7.3). */
export function NewsletterForm() {
  const c = footer.newsletter;
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  const reduced = useReducedMotionSafe();
  const validate = (v: string) => EMAIL.test(v.trim());

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate(value)) {
      setError(true);
      document.getElementById(`${id}-email`)?.focus();
      return;
    }
    setDone(true);
  };

  return (
    <div data-anim="newsletter">
      <h2 className="t-h3 text-h3">{c.heading}</h2>
      <p className="mt-3 max-w-[42ch] text-body text-mute-dark">{c.text}</p>
      <div aria-live="polite">
        <AnimatePresence>
          {done ? (
            <motion.p
              className="mt-6 flex items-center gap-3 text-lead font-medium outline-none"
              data-anim="newsletter-success"
              tabIndex={-1}
              // the form (and its focused button) unmounts on success: hand focus to the message
              ref={(el) => el?.focus({ preventScroll: true })}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0.15 : 0.5, ease: [0.16, 1, 0.3, 1] } }}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-orange" aria-hidden="true" focusable="false">
                <motion.path
                  d="M4 12.5 L9.5 18 L20 6.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                />
              </svg>
              {c.success}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
      {!done && (
        <form onSubmit={submit} noValidate className="mt-6">
          <label htmlFor={`${id}-email`} className="t-mono block text-label text-mute-dark">
            {c.label}
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id={`${id}-email`}
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@example.com"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(false);
              }}
              onBlur={() => {
                if (value.trim() !== "") setError(!validate(value));
              }}
              aria-invalid={error}
              aria-describedby={error ? `${id}-err` : undefined}
              className={`h-[52px] w-full min-w-0 shrink-0 rounded-pill sm:w-auto sm:flex-1 border-[1.5px] bg-espresso-soft px-5 text-cream placeholder:text-mute-dark/70 ${
                error ? "border-orange" : "border-cream/40 hover:border-cream/70"
              }`}
            />
            <button
              type="submit"
              className="btn btn-primary h-[52px] px-7 text-base"
            >
              <span className="btn-fill" aria-hidden="true" />
              <span className="btn-label">
                <span>{c.button}</span>
                <span aria-hidden="true">{c.button}</span>
              </span>
            </button>
          </div>
          {error && (
            <p id={`${id}-err`} className="mt-3 text-small text-orange">
              {c.error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
