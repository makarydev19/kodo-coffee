import type { Stat } from "@/content/types";

export function SpecGrid({ specs }: { specs: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 border-t border-l border-line-dark">
      {specs.map((s) => (
        <div key={s.label} data-anim="spec-cell" className="flex flex-col gap-2 border-r border-b border-line-dark p-4 lg:p-6">
          <dt className="t-mono text-label text-mute-dark">{s.label}</dt>
          <dd className="t-h3 text-[20px] leading-tight lg:text-h3">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
