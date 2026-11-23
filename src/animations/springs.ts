import type { Transition } from "motion/react";

/** Framer Motion springs (DESIGN §2.6). */
export const snappy: Transition = { type: "spring", stiffness: 520, damping: 30, mass: 0.8 };
export const bouncy: Transition = { type: "spring", stiffness: 300, damping: 14, mass: 1 };
export const float: Transition = { type: "spring", stiffness: 120, damping: 12, mass: 1 };
export const drawer: Transition = { type: "tween", duration: 0.6, ease: [0.16, 1, 0.3, 1] };
export const layoutSpring: Transition = { type: "spring", stiffness: 380, damping: 34 };

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** spring configs for useSpring() (no `type` key) */
export const floatSpring = { stiffness: 120, damping: 12, mass: 1 };
export const snappySpring = { stiffness: 520, damping: 30, mass: 0.8 };
