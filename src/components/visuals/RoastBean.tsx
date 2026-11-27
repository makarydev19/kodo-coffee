"use client";

import { useId } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { roastColors, roastSheen } from "@/content/roast";
import { darken, lerpStops } from "@/lib/color";
import { floatSpring } from "@/animations/springs";

interface RoastBeanProps {
  /** 1–5 (float ok): a MotionValue drives fill/sheen/wobble without re-rendering. */
  level: MotionValue<number> | number;
  /** true while the slider is being dragged (bean swells slightly) */
  active?: boolean;
  title?: string;
  className?: string;
}

const STOPS = [1, 2, 3, 4, 5];

/** Roast-level bean (DESIGN §4.5 / §5.5). */
export function RoastBean({ level, active = false, title, className }: RoastBeanProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const reduced = useReducedMotionSafe();
  const fallback = useMotionValue(typeof level === "number" ? level : 3);
  const lv = typeof level === "number" ? fallback : level;

  const body = useTransform(lv, (v) => lerpStops(roastColors, v));
  const crease = useTransform(lv, (v) => darken(lerpStops(roastColors, v), 0.35));
  const sheen = useTransform(lv, STOPS, [...roastSheen]);
  const velocity = useVelocity(lv);
  const tilt = useTransform(velocity, [-20, 0, 20], [-18, 0, 18], { clamp: true });
  const wobble = useSpring(tilt, floatSpring);

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-labelledby={`rbt-${uid}`}>
      <title id={`rbt-${uid}`}>{title ?? "Coffee bean"}</title>
      <defs>
        <radialGradient id={`rh-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="70%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`rr-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="65%" stopColor="#22130B" stopOpacity="0" />
          <stop offset="100%" stopColor="#22130B" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="188" rx="52" ry="7" fill="var(--color-espresso)" opacity="0.2" />
      <motion.g
        data-anim="roast-bean"
        style={{ rotate: reduced ? 0 : wobble, originX: "100px", originY: "100px" }}
        animate={{ scale: active && !reduced ? 1.04 : 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 30, mass: 0.8 }}
      >
        <g transform="rotate(-24 100 100)">
          <motion.ellipse data-anim="roast-bean-body" cx="100" cy="100" rx="62" ry="82" style={{ fill: body }} />
          <ellipse cx="100" cy="100" rx="62" ry="82" fill={`url(#rh-${uid})`} />
          <ellipse cx="100" cy="100" rx="62" ry="82" fill={`url(#rr-${uid})`} />
          <motion.path
            data-anim="roast-bean-crease"
            d="M100 26 C80 70 122 128 100 174"
            fill="none"
            style={{ stroke: crease }}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path d="M103 26 C83 70 125 128 103 174" fill="none" stroke="rgba(255,240,220,0.18)" strokeWidth="2" strokeLinecap="round" />
          <motion.ellipse data-anim="roast-bean-sheen" cx="78" cy="64" rx="16" ry="28" fill="#fff" style={{ opacity: sheen }} />
        </g>
      </motion.g>
    </svg>
  );
}
