/** `01 / 03` with the current digits in an overflow-hidden roller (all values stacked). */
export function ChapterCounter({ current, total }: { current: number; total: number }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <p className="t-mono flex items-center gap-1 text-label tabular">
      <span className="sr-only">Chapter {current} of {total}</span>
      <span aria-hidden="true" className="inline-block h-[1.2em] overflow-hidden">
        <span data-anim="chapter-counter" className="flex flex-col" style={{ transform: `translateY(-${(current - 1) * 100 / total}%)` }}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className="block h-[1.2em] leading-[1.2em]">
              {pad(i + 1)}
            </span>
          ))}
        </span>
      </span>
      <span aria-hidden="true">/ {pad(total)}</span>
    </p>
  );
}
