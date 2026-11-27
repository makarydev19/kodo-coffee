"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { RoastStop, SectionIntro } from "@/content/types";
import { roastLabels } from "@/content/roast";
import { getProduct } from "@/content/products";
import { RoastBean } from "@/components/visuals/RoastBean";
import { RoastSlider } from "@/components/ui/RoastSlider";
import { FlavorJar } from "@/components/ui/FlavorJar";
import { EASE_EXPO } from "@/animations/springs";
import { SectionHeading } from "./SectionHeading";

const toSec = (mmss: string) => {
  const [m, s] = mmss.split(":").map(Number);
  return m * 60 + s;
};
const fmtSec = (n: number) => {
  const r = Math.round(n);
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
};

/** Drop temp / development readouts interpolated live from the level MotionValue. */
function Readouts({ level, stops, className = "" }: { level: MotionValue<number>; stops: RoastStop[]; className?: string }) {
  const input = stops.map((s) => s.level);
  const temp = useTransform(level, input, stops.map((s) => s.dropTemp));
  const dev = useTransform(level, input, stops.map((s) => toSec(s.development)));
  const tempText = useTransform(temp, (v) => `${Math.round(v)}°C`);
  const devText = useTransform(dev, fmtSec);
  return (
    <dl className={`grid grid-cols-2 gap-4 lg:flex lg:gap-8 lg:text-right ${className}`} data-anim="roast-readouts">
      <div className="flex flex-col gap-1">
        <dt className="t-mono text-label text-espresso-soft">{roastLabels.dropTemp}</dt>
        <motion.dd className="t-mono text-[20px] tabular" data-anim="readout-temp">
          {tempText}
        </motion.dd>
      </div>
      <div className="flex flex-col gap-1">
        <dt className="t-mono text-label text-espresso-soft">{roastLabels.development}</dt>
        <motion.dd className="t-mono text-[20px] tabular" data-anim="readout-dev">
          {devText}
        </motion.dd>
      </div>
    </dl>
  );
}

export function RoastScale({ intro, stops }: { intro: SectionIntro; stops: RoastStop[] }) {
  const level = useMotionValue(3);
  const [stopNo, setStopNo] = useState(3);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotionSafe();
  useMotionValueEvent(level, "change", (v) => {
    const r = Math.min(stops.length, Math.max(1, Math.round(v)));
    if (r !== stopNo) setStopNo(r);
  });
  const stop = stops[stopNo - 1];

  const labelMotion = reduced
    ? { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 0.15 } }, exit: { opacity: 0, transition: { duration: 0.15 } } }
    : {
        initial: { y: 24, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: { duration: 0.45, ease: EASE_EXPO } },
        exit: { y: -24, opacity: 0, transition: { duration: 0.25 } },
      };

  return (
    <section id="roast" data-theme="crema" aria-labelledby="roast-title" className="section-y" data-anim="roast">
      <div className="container-k">
        <SectionHeading intro={intro} id="roast-title" eyebrowClass="text-espresso-soft" className="lg:cols-max-6" />

        <div className="mt-12 flex flex-col gap-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-[var(--gutter)] lg:gap-y-12">
          {/* bean + name */}
          <div className="order-1 flex flex-col items-center text-center lg:order-none lg:col-span-5 lg:row-start-1">
            <RoastBean level={level} active={dragging} title={`Coffee bean at ${stop.name.toLowerCase()} roast`} className="h-60 w-60 lg:h-[420px] lg:w-[420px]" />
            <div className="relative mt-4 w-full overflow-hidden" aria-live="polite" data-anim="roast-stop-label">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={stop.level} {...labelMotion}>
                  <p className="t-display text-display-m">{stop.name}</p>
                  <p className="t-h3 mt-2 text-h3 text-espresso-soft">{stop.descriptor}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* jar + match line */}
          <div className="order-4 flex flex-col gap-5 lg:order-none lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-center">
            <FlavorJar
              chips={stop.chips}
              stopKey={stop.level}
              label={`Tasting notes for ${stop.name} roast`}
              corner={<Readouts level={level} stops={stops} />}
            />
            <p className="text-body" data-anim="roast-match">
              {stop.matches.length > 0 ? (
                <>
                  {roastLabels.match}{" "}
                  {stop.matches.map((id, i) => (
                    <span key={id}>
                      {i > 0 && ", "}
                      <a href="#shop" className="link-u link-u-static font-semibold">
                        {getProduct(id).name}
                      </a>
                    </span>
                  ))}
                </>
              ) : (
                stop.fallback && (
                  <>
                    {stop.fallback.text}{" "}
                    <a href="#shop" className="link-u link-u-static font-semibold">
                      {getProduct(stop.fallback.productId).name}
                    </a>
                    .
                  </>
                )
              )}
            </p>
          </div>

          {/* slider */}
          <div className="order-2 lg:order-none lg:col-span-12 lg:row-start-2">
            <RoastSlider level={level} stop={stopNo} stops={stops} onDragChange={setDragging} />
          </div>

          <Readouts level={level} stops={stops} className="order-3 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
