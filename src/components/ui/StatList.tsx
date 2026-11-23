import type { Stat } from "@/content/types";

interface StatListProps {
  stats: Stat[];
  align?: "left" | "right";
  className?: string;
}

/** Mono label + display value list; values are wrapped for the roll animation. */
export function StatList({ stats, align = "left", className = "" }: StatListProps) {
  return (
    <dl className={`grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-1 lg:gap-0 ${className}`}>
      {stats.map((s) => (
        <div
          key={s.label}
          className={`flex flex-col gap-1.5 lg:border-b lg:border-line lg:py-3 lg:first:pt-0 lg:last:border-0 ${
            align === "right" ? "lg:items-end lg:text-right" : ""
          }`}
        >
          <dt className="t-mono text-label text-mute">{s.label}</dt>
          <dd className="overflow-hidden">
            <span data-anim="stat-value" className="t-h3 block text-[22px] leading-tight tabular lg:text-[clamp(24px,2.2vw,32px)]">
              {s.value}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
