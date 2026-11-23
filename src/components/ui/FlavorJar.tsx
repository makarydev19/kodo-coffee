"use client";

import { useMemo, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  type MotionValue,
} from "motion/react";
import { seededRandom } from "@/lib/seeded-random";
import { bouncy, floatSpring } from "@/animations/springs";
import { usePointerFine } from "@/animations/usePointerFine";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { FlavorChip } from "./FlavorChip";

interface FlavorJarProps {
  chips: string[];
  stopKey: number;
  /** accessible list label, e.g. "Tasting notes for Medium roast" */
  label: string;
  /** rendered in the jar's top-right corner (readouts on desktop) */
  corner?: ReactNode;
  className?: string;
}

// row 1 = three shortest chips, row 2 = two longest (most room). Percent of jar.
const DESKTOP_SLOTS: [number, number][] = [
  [19, 40],
  [50, 34],
  [81, 44],
  [30, 74],
  [70, 78],
];
// mobile: zig-zag column
const MOBILE_SLOTS: [number, number][] = [
  [36, 14],
  [64, 32],
  [36, 50],
  [64, 68],
  [38, 86],
];
const TONES = ["orange", "cream", "espresso", "cream", "cream"] as const;
const REPEL_RADIUS = 120;
const OFF = -99999;

interface Placed {
  label: string;
  slot: number;
  jx: number;
  jy: number;
  rot: number;
  dx: number;
  dy: number;
  dur: number;
  tone: (typeof TONES)[number];
}

function JarChip({
  p,
  i,
  jarRef,
  px,
  py,
  interactive,
}: {
  p: Placed;
  i: number;
  jarRef: RefObject<HTMLDivElement | null>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  interactive: boolean;
}) {
  const chipRef = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, floatSpring);
  const ry = useSpring(0, floatSpring);

  // cursor repel: within 120px push away by (120 - d) * 0.4 along the vector; relax otherwise
  const repel = () => {
    const el = chipRef.current;
    const x = px.get();
    const y = py.get();
    if (!el || x === OFF) {
      rx.set(0);
      ry.set(0);
      return;
    }
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2 - rx.get();
    const cy = r.top + r.height / 2 - ry.get();
    const vx = cx - x;
    const vy = cy - y;
    const d = Math.hypot(vx, vy) || 1;
    if (d > REPEL_RADIUS) {
      rx.set(0);
      ry.set(0);
      return;
    }
    const push = (REPEL_RADIUS - d) * 0.4;
    rx.set((vx / d) * push);
    ry.set((vy / d) * push);
  };
  useMotionValueEvent(px, "change", repel);
  useMotionValueEvent(py, "change", repel);

  const style = {
    "--x": `${DESKTOP_SLOTS[p.slot][0]}%`,
    "--y": `${DESKTOP_SLOTS[p.slot][1]}%`,
    "--xm": `${MOBILE_SLOTS[p.slot][0]}%`,
    "--ym": `${MOBILE_SLOTS[p.slot][1]}%`,
    "--jx": `${p.jx}px`,
    "--jy": `${p.jy}px`,
    "--rot": `${p.rot}deg`,
  } as CSSProperties;

  return (
    <motion.li
      data-anim="jar-chip"
      data-slot={p.slot}
      className="absolute top-[var(--ym)] left-[var(--xm)] md:top-[var(--y)] md:left-[var(--x)]"
      style={style}
      initial={{ y: 60, scale: 0.6, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1, transition: { ...bouncy, delay: i * 0.05 } }}
      exit={{ y: -20, scale: 0.6, opacity: 0, transition: { duration: 0.25 } }}
    >
      <motion.div style={{ x: rx, y: ry }}>
        <motion.div
          animate={{ x: [0, p.dx, 0], y: [0, p.dy, 0] }}
          transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            ref={chipRef}
            drag={interactive}
            dragConstraints={jarRef}
            dragElastic={0.6}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 14 }}
            whileDrag={{ scale: 1.08, rotate: -4 }}
            whileHover={interactive ? { scale: 1.05 } : undefined}
          >
            <span className="block translate-x-[calc(-50%+var(--jx))] translate-y-[calc(-50%+var(--jy))] rotate-[var(--rot)]">
              <FlavorChip label={p.label} tone={p.tone} size="lg" draggable={interactive} />
            </span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.li>
  );
}

/**
 * Rounded jar where the 5 tasting chips float (DESIGN §5.5): seeded layout, idle drift,
 * pointer-only drag inside the jar, cursor repel (fine pointers), presence transitions on
 * stop change. Reduced motion: a static wrapped row.
 */
export function FlavorJar({ chips, stopKey, label, corner, className = "" }: FlavorJarProps) {
  const jarRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();
  const fine = usePointerFine();
  const interactive = fine && !reduced;
  const px = useMotionValue(OFF);
  const py = useMotionValue(OFF);

  const placed = useMemo<Placed[]>(() => {
    const rnd = seededRandom(stopKey * 9973 + 17);
    const order = chips.map((c, i) => ({ c, i })).sort((a, b) => a.c.length - b.c.length || a.i - b.i);
    return order.map(({ c }, slot) => ({
      label: c,
      slot,
      jx: Math.round((rnd() * 2 - 1) * 12),
      jy: Math.round((rnd() * 2 - 1) * 10),
      rot: Math.round((rnd() * 2 - 1) * 5),
      dx: Math.round((rnd() * 2 - 1) * 12),
      dy: Math.round((rnd() * 2 - 1) * 12),
      dur: 4 + rnd() * 3,
      tone: TONES[chips.indexOf(c) % TONES.length],
    }));
  }, [chips, stopKey]);

  return (
    <div
      ref={jarRef}
      data-anim="flavor-jar"
      onPointerMove={
        interactive
          ? (e) => {
              px.set(e.clientX);
              py.set(e.clientY);
            }
          : undefined
      }
      onPointerLeave={
        interactive
          ? () => {
              px.set(OFF);
              py.set(OFF);
            }
          : undefined
      }
      className={`relative h-[300px] overflow-hidden rounded-lg border-[1.5px] border-espresso/14 bg-cream-light/40 lg:h-[420px] ${className}`}
    >
      {corner && <div className="absolute top-5 right-5 z-10 hidden lg:block">{corner}</div>}
      {reduced ? (
        <ul aria-label={label} className="absolute inset-0 flex flex-wrap content-center items-center justify-center gap-3 p-6 lg:pt-20">
          {placed.map((p) => (
            <li key={p.label}>
              <FlavorChip label={p.label} tone={p.tone} size="lg" />
            </li>
          ))}
        </ul>
      ) : (
        <ul aria-label={label} className="absolute inset-0">
          <AnimatePresence initial={false}>
            {placed.map((p, i) => (
              <JarChip key={`${stopKey}-${p.label}`} p={p} i={i} jarRef={jarRef} px={px} py={py} interactive={interactive} />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
