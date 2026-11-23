export function SkipLink({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="fixed top-3 left-3 z-[100] -translate-y-[200%] rounded-pill bg-espresso px-5 py-3 text-[15px] font-semibold text-cream [--focus-color:var(--color-espresso)] focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
