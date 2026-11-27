"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useHeaderAutoHide } from "@/animations/useHeaderAutoHide";
import type { NavItem } from "@/content/types";
import { site } from "@/content/site";
import { useCart } from "@/lib/cart-context";
import { CartButton } from "@/components/ui/CartButton";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

type Theme = "dark" | "light" | "crema" | "orange";

const BG: Record<Theme, string> = {
  dark: "bg-espresso",
  light: "bg-cream",
  crema: "bg-crema",
  orange: "bg-orange",
};

/**
 * Fixed header. `data-header-theme` follows the section under the header (IntersectionObserver
 * probe line, see below).
 * Wrapper `data-anim="header"` is the auto-hide target.
 */
export function Header({ nav }: { nav: NavItem[] }) {
  const { count, open } = useCart();
  const [theme, setTheme] = useState<Theme>("dark");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const headerRef = useRef<HTMLElement>(null);
  useHeaderAutoHide(headerRef);

  useEffect(() => {
    // Theme = the first section (document order) under a 1px probe line 40px from the top.
    // Perf: an IntersectionObserver instead of reading every section's getBoundingClientRect on
    // each scroll frame (with animations dirtying styles, each read forced a full layout; it was
    // the top script cost while flick-scrolling on phones).
    const PROBE = 40;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]")).filter(
      (s) => !s.closest("[role=dialog]"),
    );
    const under = new Set<HTMLElement>();
    const pick = () => {
      const s = sections.find((el) => under.has(el));
      if (s) setTheme(s.dataset.theme as Theme);
    };
    let io: IntersectionObserver | null = null;
    const observe = () => {
      io?.disconnect();
      under.clear();
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? under.add(e.target as HTMLElement) : under.delete(e.target as HTMLElement)));
          pick();
        },
        { rootMargin: `-${PROBE}px 0px -${Math.max(0, window.innerHeight - PROBE - 1)}px 0px` },
      );
      sections.forEach((s) => io!.observe(s));
    };
    observe();

    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          setScrolled(window.scrollY > 8);
        });
    };
    let lastH = window.innerHeight;
    const onResize = () => {
      onScroll();
      if (window.innerHeight !== lastH) {
        lastH = window.innerHeight;
        observe();
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  const fg = theme === "dark" ? "text-cream [--focus-color:var(--color-cream)]" : "text-espresso [--focus-color:var(--color-espresso)]";

  return (
    <>
      <header
        ref={headerRef}
        data-anim="header"
        data-inert-target
        data-header-theme={theme}
        className={`fixed inset-x-0 top-0 z-50 transition-[color,background-color] duration-200 ease-out-quart ${fg} ${
          scrolled ? BG[theme] : "bg-transparent"
        }`}
      >
        <div className="container-k grid-k h-16 items-center lg:h-20">
          <a href="#top" className="col-span-2 flex items-start gap-1 justify-self-start" aria-label={`${site.wordmark} — back to top`}>
            <span className="t-display text-[28px] leading-none tracking-[-0.04em]">{site.wordmark}</span>
            <span aria-hidden="true" className="font-jp text-[11px] leading-none font-black">
              {site.kanji}
            </span>
          </a>
          <nav aria-label="Primary" className="hidden lg:col-span-6 lg:col-start-4 lg:block">
            <ul className="flex justify-center gap-8 text-base font-medium">
              {nav.map((n) => (
                <li key={n.href}>
                  <NavLink href={n.href} label={n.label} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 col-start-3 flex items-center justify-end gap-2 md:col-start-7 lg:col-span-2 lg:col-start-11">
            <CartButton count={count} onOpen={open} />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-11 min-w-11 items-center gap-2 rounded-pill px-2 text-[15px] font-medium lg:hidden"
            >
              <span>Menu</span>
              <svg viewBox="0 0 20 12" className="h-3 w-5 shrink-0" aria-hidden="true" focusable="false">
                <path d="M0 1 H20 M0 11 H20" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} nav={nav} />
    </>
  );
}
