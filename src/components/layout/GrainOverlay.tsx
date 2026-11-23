/** Static global film grain (DESIGN §2.7). */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.07] mix-blend-multiply"
      style={{ backgroundImage: "var(--grain)", backgroundSize: "160px 160px" }}
    />
  );
}
