"use client";

import { createContext, useContext, useId, useRef, type KeyboardEvent, type ReactNode } from "react";

interface TabsCtx {
  value: string;
  onValueChange(v: string): void;
  baseId: string;
}
const Ctx = createContext<TabsCtx | null>(null);
function useTabs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("Tabs components must be inside <Tabs>");
  return c;
}

const safe = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, "");

export function Tabs({ value, onValueChange, children, className }: { value: string; onValueChange(v: string): void; children: ReactNode; className?: string }) {
  const baseId = safe(useId());
  return (
    <Ctx.Provider value={{ value, onValueChange, baseId }}>
      <div className={className}>{children}</div>
    </Ctx.Provider>
  );
}

/** WAI-ARIA tablist: roving tabindex, arrows + Home/End, automatic activation. */
export function TabList({ children, label, className }: { children: ReactNode; label: string; className?: string }) {
  const { onValueChange } = useTabs();
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []);
    const idx = tabs.findIndex((t) => t === document.activeElement);
    if (idx < 0) return;
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    tabs[next].focus();
    tabs[next].scrollIntoView({ block: "nearest", inline: "nearest" });
    const v = tabs[next].dataset.value;
    if (v) onValueChange(v);
  };
  return (
    <div ref={ref} role="tablist" aria-label={label} onKeyDown={onKeyDown} className={className}>
      {children}
    </div>
  );
}

export function Tab({ value, children, className = "" }: { value: string; children: ReactNode; className?: string }) {
  const ctx = useTabs();
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      id={`${ctx.baseId}-tab-${value}`}
      aria-controls={`${ctx.baseId}-panel-${value}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      data-value={value}
      onClick={() => ctx.onValueChange(value)}
      className={className}
    >
      {children}
    </button>
  );
}

export function TabPanel({
  value,
  children,
  className,
  forceVisible,
}: {
  value: string;
  children: ReactNode;
  className?: string;
  /** keep the panel visible while it plays an exit transition */
  forceVisible?: boolean;
}) {
  const ctx = useTabs();
  const selected = forceVisible || ctx.value === value;
  return (
    <div
      role="tabpanel"
      id={`${ctx.baseId}-panel-${value}`}
      aria-labelledby={`${ctx.baseId}-tab-${value}`}
      hidden={!selected}
      tabIndex={0}
      data-anim="brew-panel"
      className={className}
    >
      {children}
    </div>
  );
}
