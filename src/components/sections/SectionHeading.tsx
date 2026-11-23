import type { SectionIntro } from "@/content/types";

interface SectionHeadingProps {
  intro: SectionIntro;
  id: string;
  eyebrowClass?: string;
  leadClass?: string;
  className?: string;
}

/** Eyebrow + split-ready H2 (`data-anim="split-heading"`, one `.split-line` per line) + lead (`fade-up`). */
export function SectionHeading({ intro, id, eyebrowClass = "text-ember", leadClass = "", className = "" }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p data-anim="fade-up" className={`t-mono text-label ${eyebrowClass}`}>
        {intro.eyebrow}
      </p>
      <h2 id={id} data-anim="split-heading" className="t-display mt-5 text-display-l">
        {intro.title.map((l) => (
          <span key={l} className="split-line">
            {l}
          </span>
        ))}
      </h2>
      <p data-anim="fade-up" className={`measure mt-6 text-lead ${leadClass}`}>
        {intro.lead}
      </p>
    </div>
  );
}
