export function StepList({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-5">
      {steps.map((s, i) => (
        <li key={s} data-anim="brew-step" className="grid grid-cols-[3.25rem_1fr] items-baseline gap-3 lg:grid-cols-[4.5rem_1fr]">
          <span className="t-mono text-[26px] font-medium leading-none tracking-normal text-orange tabular lg:text-[36px]" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-body text-cream">
            <span className="sr-only">Step {i + 1}: </span>
            {s}
          </span>
        </li>
      ))}
    </ol>
  );
}
