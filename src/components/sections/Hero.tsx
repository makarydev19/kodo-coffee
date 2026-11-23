"use client";

import { useRef } from "react";
import { useHeroIntro } from "@/animations/useHeroIntro";
import type { HeroContent } from "@/content/types";
import { media } from "@/content/media";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { EcgLine } from "@/components/visuals/EcgLine";
import { Media } from "@/components/visuals/Media";
import { RotatingBadge } from "@/components/visuals/RotatingBadge";
import { Steam } from "@/components/visuals/Steam";
import { Button } from "@/components/ui/Button";

export function Hero({ content }: { content: HeroContent }) {
  const ref = useRef<HTMLElement>(null);
  useHeroIntro(ref);
  return (
    <section
      ref={ref}
      id="top"
      data-theme="dark"
      aria-labelledby="hero-title"
      data-anim="hero"
      className="relative flex min-h-svh flex-col overflow-hidden pt-24 pb-24 lg:pt-32 lg:pb-12"
    >
      <div
        data-anim="hero-glow"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div
          data-anim="hero-glow-core"
          className="absolute inset-0"
          style={{
            transformOrigin: "68% 52%",
            background:
              "radial-gradient(48% 56% at 68% 52%, rgb(255 91 26 / 0.22) 0%, rgb(255 91 26 / 0.06) 45%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-k relative z-[1] flex flex-1 flex-col lg:static">
        <p data-anim="hero-eyebrow" className="t-mono max-w-[30ch] text-label text-mute-dark lg:max-w-none">
          {content.eyebrow}
        </p>

        <h1
          id="hero-title"
          data-anim="hero-title"
          className="t-display hero-title-fit relative z-[1] mt-6 text-display-xl lg:mt-12"
          aria-label={`${content.titleLines[0]} ${content.titleLines[1]}.`}
        >
          <span aria-hidden="true" className="split-line whitespace-nowrap">
            {content.titleLines[0]}
          </span>
          <span aria-hidden="true" className="split-line whitespace-nowrap">
            {content.titleLines[1]}
            <span data-anim="hero-period" className="inline-block text-orange">
              .
            </span>
          </span>
        </h1>

        {/* Bag stage: in flow on mobile, absolutely placed on the grid (cols 8–11) on desktop */}
        <div className="hero-stage relative mt-24 mb-10 h-[320px] lg:m-0 lg:h-auto" data-anim="hero-stage">
          <EcgLine variant="hero" className="hero-ecg z-0" preserveAspectRatio="xMidYMid slice" />
          <div className="hero-bag-box relative z-[2] mx-auto h-full w-[233px] lg:mx-0">
            <Steam className="absolute bottom-[calc(100%-8%)] left-1/2 h-[100px] w-auto -translate-x-1/2 lg:h-[180px]" />
            <div data-anim="hero-bag" className="flex h-full -rotate-[4deg] justify-center">
              <div data-anim="hero-bag-float" className="flex h-full justify-center">
                <Media slot={media.hero.bag} className="h-full w-full">
                  <CoffeeBag product="heartbeat-espresso" title={media.hero.bag.alt} />
                </Media>
              </div>
            </div>
            <RotatingBadge
              text={content.badgeText}
              className="absolute bottom-2 -left-8 w-24 lg:bottom-10 lg:-left-10 lg:w-[132px]"
            />
          </div>
        </div>

        <p data-anim="hero-lead" className="relative z-[3] text-lead text-cream lg:mt-8 lg:cols-max-5">
          {content.lead}
        </p>

        <div data-anim="hero-cta" className="relative z-[3] mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-8">
          <Button href={content.primaryCta.href} variant="primary" size="md" magnetic>
            {content.primaryCta.label}
          </Button>
          <Button href={content.secondaryCta.href} variant="link" className="self-center text-cream sm:self-auto" icon={<span className="arrow" aria-hidden="true">↓</span>}>
            {content.secondaryCta.label}
          </Button>
        </div>

        <div className="relative z-[3] mt-auto flex items-end justify-between gap-8 pt-14 lg:pt-10">
          <dl data-anim="hero-stats" className="grid w-full grid-cols-3 gap-4 sm:w-auto sm:gap-12">
            {content.stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dt className="t-mono text-[11px] leading-tight text-mute-dark sm:text-label">{s.label}</dt>
                <dd className="t-h3 text-[20px] leading-none tabular lg:text-[32px]">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p data-anim="hero-scroll-cue" className="t-mono hidden flex-col items-center gap-3 text-label text-mute-dark lg:flex" aria-hidden="true">
            {content.scrollCue}
            <span className="block h-12 w-px bg-cream/40" />
          </p>
        </div>
      </div>
    </section>
  );
}
