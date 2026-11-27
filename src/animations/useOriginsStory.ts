"use client";

import type { RefObject } from "react";
import { gsap, MQ, ScrollTrigger, SplitText, fontsReady, playWhileVisible, useGSAP, type MQConditions } from "./gsap";
import { getLenis } from "./lenis-store";

const FRONT_EVENT = "kodo:origins-front";

/** "1,650–1,850 m" → animate both numbers from 0 (snapped to 50) inside `tl` at `at`. */
function countRange(tl: gsap.core.Timeline, el: Element, at: number, duration: number) {
  const text = el.textContent ?? "";
  const m = text.match(/^([\d,]+)–([\d,]+)(.*)$/);
  if (!m) return;
  const a = Number(m[1].replace(/,/g, ""));
  const b = Number(m[2].replace(/,/g, ""));
  const fmt = (n: number) => Math.round(n / 50) * 50;
  const proxy = { t: 0 };
  tl.fromTo(
    proxy,
    { t: 0 },
    {
      t: 1,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `${fmt(a * proxy.t).toLocaleString("en-US")}–${fmt(b * proxy.t).toLocaleString("en-US")}${m[3]}`;
      },
    },
    at,
  );
}

/**
 * Origins (DESIGN §5.4). Desktop: `.is-pinned` layout, pinned scrubbed master timeline
 * (chapter text swap, dual-face bag rotation with the front label swapped while hidden,
 * blob tint, counter, progress, stats roll, route drawing + traveller + pin pops, snapping).
 * Mobile: per-chapter scrubbed route segments under the sticky map and one-shot reveals.
 * Reduced motion: untouched static stacked layout (routes drawn, pins visible).
 */
export function useOriginsStory(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const pinEl = root.querySelector<HTMLElement>('[data-anim="origins-pin"]');
      if (!pinEl) return;
      const qa = <T extends Element = HTMLElement>(s: string, base: ParentNode = root) =>
        Array.from(base.querySelectorAll<T>(`[data-anim="${s}"]`));
      const q = <T extends Element = HTMLElement>(s: string, base: ParentNode = root) =>
        base.querySelector<T>(`[data-anim="${s}"]`);

      const chapters = qa("origin-chapter");
      const routes = [1, 2, 3].map((n) => root.querySelector<SVGPathElement>(`[data-route="${n}"]`));
      const head = q<SVGCircleElement>("route-head")?.querySelector("circle") ?? null;
      const pins = ["ethiopia", "colombia", "sumatra"].map((p) => root.querySelector<SVGGElement>(`[data-pin="${p}"]`));
      const ripples = qa<SVGCircleElement>("map-ripple");

      const ripple = () =>
        // endless: paused while the section is off screen (playWhileVisible)
        playWhileVisible(
          root,
          ripples.map((r, i) =>
            gsap.fromTo(
              r,
              { scale: 1, opacity: 0.6 },
              { scale: 3, opacity: 0, duration: 1.8, ease: "power1.out", repeat: -1, delay: i * 0.4, svgOrigin: `${r.getAttribute("cx")} ${r.getAttribute("cy")}` },
            ),
          ),
        );
      const pinPop = { scale: 1, duration: 0.6, ease: "back.out(2)", svgOrigin: "" };
      const popTarget = (p: SVGGElement) => {
        const c = p.querySelector("circle");
        return `${c?.getAttribute("cx")} ${c?.getAttribute("cy")}`;
      };

      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { desktop, mobile } = ctx.conditions as MQConditions;
        if (!desktop && !mobile) return; // reduced motion → static
        let dead = false;
        const cleanups: (() => void)[] = [];

        const build = () => {
          // ---------------------------------------------------------------- shared
          gsap.set(routes.filter(Boolean), { drawSVG: "0%" });
          pins.forEach((p) => p && gsap.set(p, { scale: 0, svgOrigin: popTarget(p) }));
          if (head) gsap.set(head, { opacity: 1 });
          ripple();

          if (desktop) {
            pinEl.classList.add("is-pinned");
            cleanups.push(() => {
              pinEl.classList.remove("is-pinned");
              pinEl.dispatchEvent(new CustomEvent(FRONT_EVENT, { detail: "yirga-bloom" }));
            });

            const lines = chapters.map((c) => {
              const s = SplitText.create(qa("chapter-line", c), { type: "lines", mask: "lines", aria: "auto" });
              return s.lines;
            });
            const chips = chapters.map((c) => qa("chapter-chip", c));
            const stats = chapters.map((c) => qa("stat-value", c));
            const rotor = q("bag-rotor");
            const bag = q("origins-bag");
            const blob = q("chapter-blob");
            const counter = q("chapter-counter");
            const segs = qa("progress-seg");
            const mapInner = q("map-layer")?.firstElementChild ?? null;
            const tints = ["#F4A949", "#B8323A", "#4E6A38"];

            // initial states (pinned layout only)
            chapters.forEach((c, i) => {
              if (i === 0) return;
              gsap.set(lines[i], { yPercent: 100, opacity: 0 });
              gsap.set(chips[i], { scale: 0.6, opacity: 0 });
              gsap.set(stats[i], { yPercent: 100 });
              // stat labels are identical across chapters: keep chapter 1's, mute the duplicates
              gsap.set(c.querySelectorAll("dt"), { opacity: 0 });
              gsap.set(c.querySelectorAll("dl > div"), { borderColor: "transparent" });
            });
            gsap.set(chapters, { opacity: 1 });
            if (rotor) gsap.set(rotor, { rotationY: 0 });
            if (counter) gsap.set(counter, { yPercent: 0 });

            // pre-pin: route 1 + traveller as the section approaches; Ethiopia pops at the end
            if (routes[0]) {
              const pre = gsap.timeline({
                scrollTrigger: { trigger: pinEl, start: "top 80%", end: "top top", scrub: 0.6, refreshPriority: 1 },
              });
              pre.fromTo(routes[0], { drawSVG: "0%" }, { drawSVG: "100%", ease: "power1.inOut", duration: 1 }, 0);
              if (head)
                pre.fromTo(
                  head,
                  { opacity: 1 },
                  { duration: 1, ease: "power1.inOut", motionPath: { path: routes[0], align: routes[0], alignOrigin: [0.5, 0.5] } },
                  0,
                );
              if (pins[0]) pre.to(pins[0], { ...pinPop, svgOrigin: popTarget(pins[0]), duration: 0.25 }, 0.9);
            }

            let front = "yirga-bloom";
            // Snapping: ScrollTrigger's own snap tweens the window and fights Lenis' smoothing,
            // so with Lenis we snap directionally through lenis.scrollTo once scrolling settles.
            const lenisSnap = !!getLenis();
            const LABELS = [0, 0.5, 1];
            let lastDir = 1;
            let idle = 0;
            const snapViaLenis = (st: ScrollTrigger) => {
              const l = getLenis();
              if (!l || !st.isActive) return;
              const p = st.progress;
              if (LABELS.some((x) => Math.abs(x - p) < 0.003)) return;
              const target = lastDir > 0 ? LABELS.find((x) => x > p) : [...LABELS].reverse().find((x) => x < p);
              if (target === undefined) return;
              const dist = Math.abs(target - p);
              l.scrollTo(st.start + (st.end - st.start) * target, {
                duration: gsap.utils.clamp(0.3, 0.8, dist * 1.6),
                easing: gsap.parseEase("power3.inOut"),
              });
            };
            cleanups.push(() => window.clearTimeout(idle));
            const tl = gsap.timeline({
              defaults: { ease: "power3.inOut" },
              scrollTrigger: {
                trigger: pinEl,
                start: "top top",
                end: "+=300%",
                pin: true,
                refreshPriority: 1,
                scrub: 0.8,
                invalidateOnRefresh: true,
                snap: lenisSnap
                  ? undefined
                  : { snapTo: "labelsDirectional", duration: { min: 0.3, max: 0.8 }, delay: 0.05, ease: "power3.inOut" },
                onUpdate: (self) => {
                  if (!lenisSnap) return;
                  if (self.direction) lastDir = self.direction;
                  window.clearTimeout(idle);
                  idle = window.setTimeout(() => snapViaLenis(self), 160);
                },
              },
              onUpdate: () => {
                // the front face is hidden between 90° and 270° of the second turn: swap there (idempotent)
                const want = tl.time() >= 6.6 ? "gayo-night-shift" : "yirga-bloom";
                if (want !== front) {
                  front = want;
                  pinEl.dispatchEvent(new CustomEvent(FRONT_EVENT, { detail: want }));
                }
              },
            });
            tl.addLabel("ch1", 0).addLabel("ch2", 5).addLabel("ch3", 10);

            const step = (from: number, to: number, s: number) => {
              tl.to(lines[from], { yPercent: -100, opacity: 0, duration: 1.5, stagger: 0.08 }, s);
              tl.to(chips[from], { scale: 0.6, opacity: 0, duration: 1, stagger: 0.05 }, s);
              tl.fromTo(
                lines[to],
                { yPercent: 100, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.08, ease: "expo.out", immediateRender: false },
                s + 1.1,
              );
              tl.fromTo(
                chips[to],
                { y: 30, scale: 0.6, opacity: 0 },
                { y: 0, scale: 1, opacity: 1, duration: 1, stagger: 0.1, ease: "back.out(1.6)", immediateRender: false },
                s + 1.4,
              );
              if (rotor) tl.to(rotor, { rotationY: 180 * to, duration: 2.5 }, s);
              if (bag) {
                tl.to(bag, { scale: 0.84, y: -24, duration: 1.25, ease: "power2.out" }, s);
                tl.to(bag, { scale: 1, y: 0, duration: 1.25, ease: "power2.in" }, s + 1.25);
              }
              if (blob) tl.to(blob, { backgroundColor: tints[to], duration: 2.5 }, s);
              if (counter) tl.to(counter, { yPercent: (-100 / 3) * to, duration: 1.2, ease: "expo.out" }, s + 0.5);
              if (segs[to]) tl.fromTo(segs[to], { scaleX: 0 }, { scaleX: 1, duration: 2.5, ease: "none", immediateRender: false }, s);
              tl.to(stats[from], { yPercent: -100, duration: 0.8, stagger: 0.06 }, s + 0.9);
              tl.fromTo(
                stats[to],
                { yPercent: 100 },
                { yPercent: 0, duration: 0.8, stagger: 0.06, ease: "expo.out", immediateRender: false },
                s + 1.2,
              );
              if (stats[to][0]) countRange(tl, stats[to][0], s + 1.2, 1);
              const r = routes[to];
              if (r) {
                tl.fromTo(r, { drawSVG: "0%" }, { drawSVG: "100%", duration: 3, ease: "power1.inOut", immediateRender: false }, s);
                if (head)
                  tl.to(head, { duration: 3, ease: "power1.inOut", motionPath: { path: r, align: r, alignOrigin: [0.5, 0.5] } }, s);
              }
              const p = pins[to];
              if (p) tl.to(p, { ...pinPop, svgOrigin: popTarget(p) }, s + 2.9);
            };
            step(0, 1, 1.5);
            step(1, 2, 6.5);
            if (mapInner) tl.fromTo(mapInner, { y: 40 }, { y: -40, ease: "none", duration: 10 }, 0);
            tl.set({}, {}, 10);
          }

          if (mobile) {
            chapters.forEach((c, i) => {
              const r = routes[i];
              const t = gsap.timeline({
                scrollTrigger: { trigger: c, start: "top 70%", end: "top 25%", scrub: 0.6 },
              });
              if (r) {
                t.fromTo(r, { drawSVG: "0%" }, { drawSVG: "100%", duration: 1, ease: "power1.inOut" }, 0);
                if (head) t.to(head, { duration: 1, ease: "power1.inOut", motionPath: { path: r, align: r, alignOrigin: [0.5, 0.5] } }, 0);
              }
              const p = pins[i];
              if (p) t.to(p, { ...pinPop, svgOrigin: popTarget(p), duration: 0.25 }, 0.95);

              const bag = q("chapter-bag", c);
              if (bag)
                gsap.fromTo(
                  bag,
                  { rotationY: -70, y: 40, opacity: 0, transformPerspective: 800 },
                  { rotationY: 0, y: 0, opacity: 1, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: bag, start: "top 80%", once: true } },
                );
              const rev = [...qa("chapter-line", c), ...qa("chapter-chip", c), ...Array.from(c.querySelectorAll("dl > div"))];
              gsap.fromTo(
                rev,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: c, start: "top 75%", once: true } },
              );
            });
          }
          ScrollTrigger.refresh();
        };

        fontsReady(800).then(() => {
          if (!dead) ctx.add(build);
        });
        return () => {
          dead = true;
          cleanups.forEach((c) => c());
        };
      });

      return () => mm.revert();
    },
    { scope },
  );
}
