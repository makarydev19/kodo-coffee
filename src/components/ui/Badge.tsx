import type { ReactNode } from "react";

export function Badge({ children, tone = "orange", className = "" }: { children: ReactNode; tone?: "orange" | "espresso"; className?: string }) {
  const t = tone === "orange" ? "bg-orange text-espresso" : "bg-espresso text-cream";
  return <span className={`t-mono inline-flex h-7 items-center rounded-pill px-3 text-label ${t} ${className}`}>{children}</span>;
}
