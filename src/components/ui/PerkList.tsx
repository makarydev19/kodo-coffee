export function PerkList({ perks }: { perks: string[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {perks.map((p) => (
        <li key={p} className="flex items-center gap-3 text-body font-medium" data-anim="perk">
          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-espresso text-cream" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
              <path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}
