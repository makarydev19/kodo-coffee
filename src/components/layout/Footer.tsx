"use client";

import { useRef } from "react";
import { useFooterWordmark } from "@/animations/useFooterWordmark";
import type { FooterColumn, FooterContent } from "@/content/types";
import { site } from "@/content/site";
import { EcgLine } from "@/components/visuals/EcgLine";
import { NewsletterForm } from "@/components/ui/NewsletterForm";

function Col({ col, className = "" }: { col: FooterColumn; className?: string }) {
  return (
    <nav aria-label={col.title} className={className}>
      <h2 className="t-mono text-label text-mute-dark">{col.title}</h2>
      <ul className="mt-4 flex flex-col gap-1">
        {col.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="link-u inline-flex min-h-9 items-center">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer({ content }: { content: FooterContent }) {
  const [shop, kodo, help] = content.columns;
  const ref = useRef<HTMLElement>(null);
  useFooterWordmark(ref);
  return (
    <footer
      ref={ref} data-theme="dark" data-inert-target className="overflow-hidden pt-24 lg:pt-32">
      <div className="container-k grid-k gap-y-12">
        <div className="col-span-full lg:col-span-5">
          <NewsletterForm />
        </div>
        <div className="col-span-full grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:col-span-6 lg:col-start-7 lg:gap-x-[var(--gutter)]">
          <Col col={shop} />
          <div className="flex flex-col gap-10">
            <Col col={kodo} />
          </div>
          <Col col={help} />
          <div className="col-span-2 flex flex-col gap-8 sm:flex-row md:col-span-3 md:col-start-1 lg:col-span-2 lg:col-start-2">
            <div>
              <h2 className="t-mono text-label text-mute-dark">Visit</h2>
              <address className="mt-4 text-small not-italic leading-relaxed">
                {content.visit.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <ul className="flex gap-5 text-small sm:mt-8 lg:hidden" aria-label="Social">
              {content.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="link-u inline-flex min-h-11 items-center">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-k relative mt-16 lg:mt-24">
        <EcgLine variant="thin" className="pointer-events-none absolute inset-x-0 top-1/2 h-[120px] w-full -translate-y-1/2 lg:h-[160px]" />
        <div className="relative flex items-end justify-center">
          <p
            data-anim="footer-wordmark"
            className="t-display relative pb-2 text-giant leading-[0.8] tracking-[-0.06em] text-cream"
          >
            <span className="split-line">{site.wordmark}</span>
            <span
              aria-hidden="true"
              data-anim="footer-kanji"
              className="font-jp absolute top-[0.08em] -right-[0.32em] text-[clamp(1.5rem,3.3vw,3rem)] leading-none font-black text-orange [writing-mode:vertical-rl]"
            >
              {site.kanji}
            </span>
          </p>
        </div>
      </div>

      <div className="container-k">
        <div className="flex flex-col gap-3 border-t border-line-dark py-6 text-small text-mute-dark md:flex-row md:items-center md:justify-between">
          <p>{content.legal[0]}</p>
          <ul className="hidden gap-6 lg:flex" aria-label="Social">
            {content.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-u text-cream">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p>{content.legal[1]}</p>
        </div>
      </div>
    </footer>
  );
}
