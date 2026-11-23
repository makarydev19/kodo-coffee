"use client";

import { useRef, useState } from "react";
import { useOriginsStory } from "@/animations/useOriginsStory";
import type { OriginChapter as Chapter, OriginPoint, ProductId, SectionIntro } from "@/content/types";
import { originsOutro } from "@/content/origins";
import { media } from "@/content/media";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { OriginMap } from "@/components/visuals/OriginMap";
import { ChapterCounter } from "@/components/ui/ChapterCounter";
import { ProgressSegments } from "@/components/ui/ProgressSegments";
import { OriginChapter } from "./OriginChapter";
import { SectionHeading } from "./SectionHeading";

interface OriginsProps {
  intro: SectionIntro;
  chapters: Chapter[];
  origins: OriginPoint[];
  hq: OriginPoint;
}

export function Origins({ intro, chapters, origins, hq }: OriginsProps) {
  // Front face of the dual-face rotor. The pin timeline swaps it to chapter 3's bag at ~270°
  // (DESIGN §5.4) by dispatching `kodo:origins-front` with `{ detail: productId }` on the pin element.
  const [front, setFront] = useState<ProductId>(chapters[0].productId);
  const back = chapters[1].productId;
  const ref = useRef<HTMLElement>(null);
  useOriginsStory(ref);

  return (
    <section ref={ref} id="origins" data-theme="light" aria-labelledby="origins-title" className="relative">
      <div className="container-k pt-[var(--section-y)] pb-6 lg:pb-12" data-anim="origins-intro">
        <SectionHeading intro={intro} id="origins-title" className="lg:cols-max-8" />
      </div>

      {/* Pinned-ready wrapper: animation agent adds `.is-pinned` (desktop) and pins it with ScrollTrigger. */}
      <div
        data-anim="origins-pin"
        className="origins-pin"
        data-front-product={front}
        ref={(el) => {
          if (!el) return;
          const handler = (e: Event) => setFront((e as CustomEvent<ProductId>).detail);
          el.addEventListener("kodo:origins-front", handler);
          return () => el.removeEventListener("kodo:origins-front", handler);
        }}
      >
        <div className="origins-topbar container-k relative z-[3] items-center justify-between">
          <div className="flex items-center gap-4">
            <p className="t-mono text-label">ORIGINS</p>
            <ChapterCounter current={1} total={chapters.length} />
          </div>
          <ProgressSegments count={chapters.length} />
        </div>

        <div className="origins-map-strip" data-anim="map-layer">
          <div className="container-k h-full py-2">
            <OriginMap origins={origins} hq={hq} label={media.origins.map.alt} className="h-full w-full" />
          </div>
        </div>

        <div className="origins-stage pointer-events-none absolute inset-0 z-[1] pt-[104px]" aria-hidden="true">
          <div className="container-k grid-k h-full">
            <div className="relative col-span-4 col-start-6 grid place-items-center">
              <span
                data-anim="chapter-blob"
                className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
                style={{ backgroundColor: chapters[0].tint, opacity: 0.35 }}
              />
              <div className="relative h-[min(50vh,480px)]">
              <CoffeeBag
                product={front}
                face="dual"
                frontProduct={front}
                backProduct={back}
                decorative
                anim="origins-bag"
              />
              </div>
            </div>
          </div>
        </div>

        <ol className="origins-chapters container-k" aria-label="Three origins">
          {chapters.map((c) => (
            <OriginChapter key={c.index} chapter={c} />
          ))}
        </ol>
      </div>

      <div className="container-k flex flex-col items-center gap-4 pt-12 pb-[var(--section-y)] text-center">
        <p className="measure text-body">{originsOutro.text}</p>
        <a href={originsOutro.link.href} className="link-u font-semibold text-ember">
          {originsOutro.link.label} <span className="arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
