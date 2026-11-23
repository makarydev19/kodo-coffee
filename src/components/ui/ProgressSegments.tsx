/** 3-segment progress bar; first filled, others ready for scaleX 0→1 (origin left). */
export function ProgressSegments({ count, active = 1 }: { count: number; active?: number }) {
  return (
    <div className="flex gap-2" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="relative block h-[3px] w-16 overflow-hidden bg-line">
          <span
            data-anim="progress-seg"
            data-index={i + 1}
            className="absolute inset-0 origin-left bg-orange"
            style={{ transform: `scaleX(${i < active ? 1 : 0})` }}
          />
        </span>
      ))}
    </div>
  );
}
