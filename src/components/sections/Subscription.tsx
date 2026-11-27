"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { animate } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import { gsap, prefersReducedMotion } from "@/animations/gsap";
import { useSubscriptionReveal } from "@/animations/useSubscriptionReveal";
import type { RoastProfile, Rhythm, SubscriptionContent } from "@/content/types";
import { formatPrice } from "@/lib/format";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { Button } from "@/components/ui/Button";
import { PerkList } from "@/components/ui/PerkList";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { SectionHeading } from "./SectionHeading";

const FAN = [
  { rot: -14, cls: "left-0 top-6" },
  { rot: 0, cls: "left-1/2 -translate-x-1/2 top-0 z-[1]" },
  { rot: 12, cls: "right-0 top-6" },
];

/** Tabular price that tweens to new values (0.5s expo) instead of jumping. */
function AnimatedPrice({ value, className, anim }: { value: number; className?: string; anim: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(value);
  const reduced = useReducedMotionSafe();
  useEffect(() => {
    const el = ref.current;
    if (!el || from.current === value) return;
    if (reduced) {
      el.textContent = formatPrice(value);
      from.current = value;
      return;
    }
    const controls = animate(from.current, value, {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = formatPrice(v);
        from.current = v;
      },
    });
    return () => controls.stop();
  }, [value, reduced]);
  return (
    <span ref={ref} className={className} data-anim={anim}>
      {formatPrice(value)}
    </span>
  );
}

function SubscriptionConfigurator({ content }: { content: SubscriptionContent }) {
  const id = useId();
  const [profile, setProfile] = useState<RoastProfile | null>(null);
  const [rhythm, setRhythm] = useState<Rhythm>("2w");
  const [bags, setBags] = useState(2);
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  // bag count change → the matching mini bag in the fan hops
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    const bag = document.querySelector(`[data-anim="subscribe-bag"][data-index="${(bags - 1) % 3}"] > *`);
    if (bag) gsap.fromTo(bag, { y: 0 }, { keyframes: { y: [0, -14, 0] }, duration: 0.55, ease: "power2.out", overwrite: true });
  }, [bags]);

  const perBag = Math.round(content.basePrice * (1 - content.discount) * 100) / 100;
  const total = Math.round(perBag * bags * 100) / 100;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!profile || bags < 1 || bags > 4) {
      setError(true);
      document.getElementById(`${id}-profile`)?.querySelector<HTMLElement>('[role="radio"]')?.focus();
      return;
    }
    setDone(true);
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      data-anim="subscribe-card"
      data-bags={bags}
      className="surface-light relative z-[2] rounded-lg border-[1.5px] border-espresso bg-cream-light p-5 sm:p-8"
      aria-labelledby={`${id}-heading`}
    >
      <h3 id={`${id}-heading`} className="sr-only">
        Build your subscription
      </h3>
      <div className="flex flex-col gap-3 border-b border-line pb-6">
        <p id={`${id}-profile-label`} className="t-mono text-label">
          {content.profileLabel}
        </p>
        <div id={`${id}-profile`}>
          <SegmentedControl<RoastProfile>
            options={content.profiles}
            value={profile}
            onChange={(v) => {
              setProfile(v);
              setError(false);
            }}
            label={content.profileLabel}
            labelledBy={`${id}-profile-label`}
            layoutId="sub-profile"
            invalid={error && !profile}
            describedBy={error && !profile ? `${id}-err` : undefined}
            className={`flex w-full ${error && !profile ? "text-ember" : ""}`}
          />
        </div>
        {error && !profile && (
          <p id={`${id}-err`} className="text-small font-medium text-ember">
            Pick a roast profile to continue — Fruity, Balanced or Chocolatey.
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 border-b border-line py-6">
        <p id={`${id}-rhythm-label`} className="t-mono text-label">
          {content.rhythmLabel}
        </p>
        <SegmentedControl<Rhythm>
          options={content.rhythms}
          value={rhythm}
          onChange={setRhythm}
          label={content.rhythmLabel}
          labelledBy={`${id}-rhythm-label`}
          layoutId="sub-rhythm"
          className="flex w-full"
        />
      </div>
      <div className="flex items-center justify-between gap-4 border-b border-line py-6">
        <p className="t-mono text-label">{content.bagsLabel}</p>
        <QtyStepper value={bags} min={1} max={4} onChange={setBags} label="bags per delivery" />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 py-6">
        <div>
          <p className="t-display text-[40px] leading-none tracking-[-0.03em] tabular lg:text-[48px]" data-anim="sub-price">
            {formatPrice(perBag)} <span className="t-h3 text-[20px] tracking-normal">/ bag</span>
          </p>
          <p className="mt-2 text-small text-mute">
            15% off <s>{formatPrice(content.basePrice, { whole: true })}</s> · {content.saveNote}
          </p>
        </div>
        <p className="text-right text-small text-mute">
          <AnimatedPrice value={total} anim="sub-total" className="t-h3 block text-[22px] text-espresso tabular" />
          per delivery
        </p>
      </div>

      <Button type="submit" variant="dark" size="lg" className="w-full" magnetic>
        {content.cta}
      </Button>
      <p className="mt-4 text-center text-small text-mute" aria-live="polite">
        {done ? "Nice pick. This is a portfolio demo — no beans were harmed." : content.finePrint}
      </p>
    </form>
  );
}

export function Subscription({ content }: { content: SubscriptionContent }) {
  const ref = useRef<HTMLElement>(null);
  useSubscriptionReveal(ref);
  return (
    <section
      ref={ref} id="subscribe" data-theme="orange" aria-labelledby="subscribe-title" className="relative overflow-hidden" data-anim="subscribe">
      <div data-anim="subscribe-bg" aria-hidden="true" className="absolute inset-0 -z-0 bg-orange" />
      <div className="container-k section-y relative grid-k gap-y-12">
        <div className="col-span-full flex flex-col gap-10 lg:col-span-6">
          <SectionHeading intro={content} id="subscribe-title" eyebrowClass="text-espresso" />
          <PerkList perks={content.perks} />
        </div>
        <div className="relative col-span-full pt-[120px] md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-8 lg:pt-0">
          {/* decorative bag fan, behind the card's top-right corner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-[1] h-[140px] w-[260px] -translate-x-1/2 lg:-top-[120px] lg:right-[-60px] lg:left-auto lg:h-[180px] lg:w-[330px] lg:translate-x-0"
          >
            {content.fanProducts.map((pid, i) => (
              <div
                key={pid}
                data-anim="subscribe-bag"
                data-index={i}
                className={`absolute h-full ${FAN[i].cls}`}
                style={{ rotate: `${FAN[i].rot}deg` }}
              >
                <CoffeeBag product={pid} decorative className="h-full" />
              </div>
            ))}
          </div>
          <SubscriptionConfigurator content={content} />
        </div>
      </div>
    </section>
  );
}
