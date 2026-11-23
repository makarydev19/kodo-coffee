import type { OriginChapter as Chapter } from "@/content/types";
import { getProduct } from "@/content/products";
import { media } from "@/content/media";
import { withAlpha } from "@/lib/color";
import { CoffeeBag } from "@/components/visuals/CoffeeBag";
import { Media } from "@/components/visuals/Media";
import { FloatingChip } from "@/components/ui/FloatingChip";
import { StatList } from "@/components/ui/StatList";

/**
 * One chapter `<li>`. Mobile: kicker → bag → title → body → chips → stats.
 * Desktop (unpinned): text cols 1–5 · bag cols 6–9 · stats cols 10–12.
 * Pinned mode (`.is-pinned` on the wrapper): chapters stack absolutely, `.chapter-bag` hides
 * and the shared dual-face rotor in `.origins-stage` takes over.
 */
export function OriginChapter({ chapter }: { chapter: Chapter }) {
  const p = getProduct(chapter.productId);
  const slot = media.products[chapter.productId];
  return (
    <li
      data-anim="origin-chapter"
      data-index={chapter.index}
      aria-labelledby={`chapter-${chapter.index}`}
      className="origin-chapter flex flex-col border-b border-line py-16 last:border-0 lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-[var(--gutter)] lg:py-24"
    >
      <div className="contents lg:col-span-5 lg:block">
        <p data-anim="chapter-line" className="t-mono order-0 text-label text-ember">
          {chapter.kicker}
        </p>
        <h3 id={`chapter-${chapter.index}`} data-anim="chapter-line" className="t-display order-2 mt-5 max-w-[12ch] text-display-m">
          {chapter.title}
        </h3>
        <p data-anim="chapter-line" className="order-2 mt-5 max-w-[44ch] text-body text-espresso">
          {chapter.body}
        </p>
        <ul className="order-2 mt-6 flex flex-wrap gap-2" aria-label={`Tasting notes: ${chapter.chips.join(", ")}`}>
          {chapter.chips.map((c, i) => (
            <li key={c} data-anim="chapter-chip" data-index={i}>
              <FloatingChip label={c} tone={i === 0 ? "orange" : "cream"} index={i} />
            </li>
          ))}
        </ul>
      </div>

      <div className="chapter-bag relative order-1 my-10 grid h-[260px] place-items-center lg:order-none lg:col-span-4 lg:col-start-6 lg:my-0 lg:h-[420px]">
        <span
          data-anim="chapter-blob-static"
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[60px] lg:h-[340px] lg:w-[340px] lg:blur-[80px]"
          style={{ background: withAlpha(chapter.tint, 0.35) }}
        />
        <div data-anim="chapter-bag" className="relative h-full">
          <Media slot={slot} className="h-full w-full">
            <CoffeeBag product={p.id} title={slot.alt} />
          </Media>
        </div>
      </div>

      <div className="order-3 mt-10 lg:order-none lg:col-span-3 lg:col-start-10 lg:mt-0">
        <StatList stats={chapter.stats} align="right" />
      </div>
    </li>
  );
}
