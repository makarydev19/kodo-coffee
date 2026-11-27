"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { BrewMethod, BrewMethodId, SectionIntro } from "@/content/types";
import { BrewDevice } from "@/components/visuals/BrewDevice";
import { TimerRing } from "@/components/visuals/TimerRing";
import { SpecGrid } from "@/components/ui/SpecGrid";
import { StepList } from "@/components/ui/StepList";
import { Tab, TabList, TabPanel, Tabs } from "@/components/ui/Tabs";
import { EASE_EXPO, snappy } from "@/animations/springs";
import { useBrewDraw } from "@/animations/useBrewDraw";
import { SectionHeading } from "./SectionHeading";

interface BrewGuideProps {
  intro: SectionIntro;
  methods: BrewMethod[];
  footnote: string;
}

function BrewPanel({ m }: { m: BrewMethod }) {
  const ref = useRef<HTMLDivElement>(null);
  useBrewDraw(ref, m.seconds, m.timeLabel);
  return (
    <TabPanel value={m.id} className="mt-10 lg:mt-16" forceVisible>
      <div ref={ref} className="flex flex-col gap-10 lg:grid lg:grid-cols-12 lg:gap-x-[var(--gutter)]">
        <div className="lg:col-span-5">
          <div className="mx-auto grid aspect-square w-full max-w-[350px] place-items-center rounded-lg bg-espresso-soft p-[5%] lg:max-w-[440px]">
            <TimerRing seconds={m.seconds} label={m.timeLabel} className="w-full">
              <BrewDevice method={m.id} title={`${m.label} line drawing`} className="h-auto w-[52%]" />
            </TimerRing>
          </div>
        </div>
        <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <SpecGrid specs={m.specs} />
          <StepList steps={m.steps} />
        </div>
      </div>
    </TabPanel>
  );
}

export function BrewGuide({ intro, methods, footnote }: BrewGuideProps) {
  const [active, setActive] = useState<BrewMethodId>(methods[0].id);
  const reduced = useReducedMotionSafe();
  const method = methods.find((m) => m.id === active) ?? methods[0];

  return (
    <section id="brew" data-theme="dark" aria-labelledby="brew-title" className="section-y" data-anim="brew">
      <div className="container-k relative z-[2]">
        <SectionHeading intro={intro} id="brew-title" eyebrowClass="text-orange" leadClass="text-cream" className="lg:cols-max-6" />

        <Tabs value={active} onValueChange={(v) => setActive(v as BrewMethodId)} className="mt-12 lg:mt-16">
          <TabList
            label="Brew methods"
            className="no-scrollbar -mx-[var(--margin)] flex gap-2 overflow-x-auto px-[var(--margin)] py-1 md:mx-0 md:px-0 lg:gap-3"
          >
            {methods.map((m) => (
              <Tab
                key={m.id}
                value={m.id}
                className={`relative isolate h-12 shrink-0 rounded-pill border-[1.5px] px-6 text-base font-medium whitespace-nowrap transition-colors duration-200 lg:flex-1 ${
                  active === m.id ? "border-orange text-espresso" : "border-line-dark text-cream hover:border-cream/50"
                }`}
              >
                {active === m.id && (
                  <motion.span
                    layoutId="brew-tab"
                    data-anim="brew-tab-indicator"
                    aria-hidden="true"
                    className="absolute -inset-[1.5px] -z-10 rounded-pill bg-orange"
                    transition={reduced ? { duration: 0 } : snappy}
                  />
                )}
                {m.label}
              </Tab>
            ))}
          </TabList>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={method.id}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.45, ease: EASE_EXPO } }}
              exit={reduced ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0, y: -16, transition: { duration: 0.2 } }}
            >
              <BrewPanel m={method} />
            </motion.div>
          </AnimatePresence>
        </Tabs>

        <p className="t-mono mt-14 border-t border-line-dark pt-6 text-label text-mute-dark">{footnote}</p>
      </div>
    </section>
  );
}
