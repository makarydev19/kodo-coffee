"use client";

import type { RefObject } from "react";
import { gsap, MQ, SplitText, fontsReady, padMasks, playWhileVisible, useGSAP, isFinePointer, type MQConditions } from "./gsap";

/** Lengths along the ECG path where each R-wave peaks (y ≈ 22), as 0–1 progress. */
function peakProgress(path: SVGPathElement): number[] {
  const len = path.getTotalLength();
  const out: number[] = [];
  let inPeak = false;
  for (let l = 0; l <= len; l += 2) {
    const { y } = path.getPointAtLength(l);
    if (y < 30 && !inPeak) {
      inPeak = true;
      out.push(l / len);
    } else if (y >= 30) inPeak = false;
  }
  return out.length >= 2 ? out.slice(0, 2) : [0.64, 0.7];
}

const releaseGate = () => document.documentElement.classList.remove("kodo-anim");

/**
 * Hero (DESIGN §5.2): load timeline, then idle loops (bag float, heartbeat dot + lub-dub,
 * steam, badge spin) and the scroll parallax. Reduced motion = final state, static.
 */
export function useHeroIntro(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const q = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(`[data-anim="${s}"]`);
      const qa = (s: string) => Array.from(root.querySelectorAll<Element>(`[data-anim="${s}"]`));

      const mm = gsap.matchMedia();
      mm.add(MQ, (ctx) => {
        const { reduce } = ctx.conditions as MQConditions;
        window.__kodoAnim = true;
        if (reduce) {
          releaseGate();
          gsap.set(qa("steam-path"), { opacity: 0.4 });
          return;
        }

        const glow = q("hero-glow");
        const glowCore = q("hero-glow-core");
        const eyebrow = q("hero-eyebrow");
        const title = q("hero-title");
        const period = q("hero-period");
        const bag = q("hero-bag");
        const bagFloat = q("hero-bag-float");
        const ecgPath = q<SVGPathElement>("ecg-path");
        const ecgGlow = q<SVGPathElement>("ecg-glow");
        const ecgDot = q<SVGCircleElement>("ecg-dot");
        const ecgSvg = ecgPath?.ownerSVGElement ?? null;
        const steam = qa("steam-path");
        const lead = q("hero-lead");
        const cta = q("hero-cta");
        const stats = q("hero-stats");
        const badge = q("hero-badge");
        const badgeText = q("badge-text");
        const cue = q("hero-scroll-cue");
        if (!title || !bag || !bagFloat || !ecgPath || !ecgGlow) {
          releaseGate();
          return;
        }

        let dead = false;
        const cleanups: (() => void)[] = [];

        const startLoops = () => {
          const loops: gsap.core.Animation[] = [];
          // bag float
          loops.push(gsap.to(bagFloat, { y: -10, rotation: -2, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 }));

          // heartbeat: dot rides the trace; bag + glow thump twice at each complex
          const [p1, p2] = peakProgress(ecgPath);
          const lubDub = () => {
            const t = gsap.timeline();
            [0, 0.18].forEach((at) => {
              t.to(bagFloat, { scale: 1.03, duration: 0.12, ease: "power2.out" }, at).to(
                bagFloat,
                { scale: 1, duration: 0.2, ease: "power2.in" },
                at + 0.12,
              );
              if (glowCore)
                t.to(glowCore, { scale: 1.06, duration: 0.12, ease: "power2.out" }, at).to(
                  glowCore,
                  { scale: 1, duration: 0.2, ease: "power2.in" },
                  at + 0.12,
                );
            });
          };
          if (ecgDot) {
            const beat = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
            beat
              .set(ecgDot, { opacity: 1 }, 0)
              .to(
                ecgDot,
                {
                  duration: 2.4,
                  ease: "none",
                  motionPath: { path: ecgPath, align: ecgPath, alignOrigin: [0.5, 0.5] },
                },
                0,
              )
              .call(lubDub, [], 2.4 * p1)
              .call(lubDub, [], 2.4 * p2)
              .set(ecgDot, { opacity: 0 }, 2.4);
            loops.push(beat);
          }

          // steam: rise, fade, trim from the bottom; staggered strands
          steam.forEach((s, i) => {
            loops.push(
              gsap.fromTo(
                s,
                { y: 0, opacity: 0.55, drawSVG: "0% 100%" },
                { y: -24, opacity: 0, drawSVG: "40% 100%", duration: 2.8, ease: "sine.inOut", repeat: -1, delay: i * 0.9 },
              ),
            );
          });

          // badge spin (+ speed-up on hover, fine pointers)
          if (badgeText) {
            const spin = gsap.to(badgeText, { rotation: 360, svgOrigin: "100 100", duration: 18, ease: "none", repeat: -1 });
            loops.push(spin);
            if (badge && isFinePointer()) {
              const fast = () => gsap.to(spin, { timeScale: 4, duration: 0.4, overwrite: true });
              const slow = () => gsap.to(spin, { timeScale: 1, duration: 0.6, overwrite: true });
              badge.addEventListener("pointerenter", fast);
              badge.addEventListener("pointerleave", slow);
              cleanups.push(() => {
                badge.removeEventListener("pointerenter", fast);
                badge.removeEventListener("pointerleave", slow);
              });
            }
          }

          // no hidden per-frame work once the hero has scrolled away
          playWhileVisible(root, loops);

          // scroll parallax (created after the intro so the scrub never fights it)
          const st = { trigger: root, start: "top top", end: "bottom top", scrub: true };
          gsap.fromTo(title, { y: 0, opacity: 1 }, { y: -120, opacity: 0.2, ease: "none", scrollTrigger: st });
          gsap.fromTo(bag, { y: 0, scale: 1 }, { y: 80, scale: 0.92, ease: "none", scrollTrigger: { ...st } });
          if (ecgSvg) gsap.fromTo(ecgSvg, { opacity: 1 }, { opacity: 0, ease: "none", scrollTrigger: { ...st } });
          if (glow) gsap.fromTo(glow, { scale: 1 }, { scale: 1.3, ease: "none", scrollTrigger: { ...st } });
        };

        const build = () => {
          const lines = Array.from(title.querySelectorAll<HTMLElement>(".split-line"));
          const split = SplitText.create(lines, { type: "lines,chars", mask: "lines", aria: "none" });
          padMasks(split.masks, 0.12);
          const chars = split.chars.filter((c) => !period?.contains(c));

          gsap.set(title, { opacity: 1 });
          gsap.set(chars, { yPercent: 110, rotate: 8 });
          if (period) gsap.set(period, { scale: 0, transformOrigin: "50% 80%" });

          const charsEnd = 0.1 + 0.025 * (chars.length - 1) + 0.55;
          const tl = gsap.timeline({
            defaults: { ease: "expo.out" },
            onComplete: () => {
              if (dead) return;
              split.revert();
              releaseGate();
              ctx.add(startLoops);
            },
          });
          if (glow) tl.fromTo(glow, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4 }, 0);
          if (eyebrow) tl.fromTo(eyebrow, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.05);
          tl.to(chars, { yPercent: 0, rotate: 0, duration: 1, stagger: 0.025 }, 0.1);
          if (period) tl.to(period, { scale: 1, duration: 0.5, ease: "back.out(1.6)" }, charsEnd);
          tl.fromTo(
            bag,
            // GSAP folds the CSS `rotate: -4deg` into its rotation, so values are absolute
            { y: 120, rotation: -12, scale: 0.85, opacity: 0 },
            { y: 0, rotation: -4, scale: 1, opacity: 1, duration: 1.3 },
            0.3,
          );
          tl.fromTo(ecgPath, { drawSVG: "0%", opacity: 1 }, { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, 0.6);
          tl.fromTo(ecgGlow, { drawSVG: "0%", opacity: 0.25 }, { drawSVG: "100%", duration: 1.6, ease: "power2.inOut" }, 0.6);
          tl.fromTo(steam, { opacity: 0 }, { opacity: 0.55, duration: 0.8, ease: "power2.out" }, 0.8);
          tl.fromTo(
            [lead, cta, stats].filter(Boolean),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: "power3.out" },
            0.9,
          );
          if (badge)
            tl.fromTo(
              badge,
              { scale: 0, rotation: -90, opacity: 1 },
              { scale: 1, rotation: 0, duration: 0.9, ease: "back.out(1.6)" },
              1.1,
            );
          if (cue) tl.fromTo(cue, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, 1.25);
        };

        fontsReady(600).then(() => {
          if (!dead) ctx.add(build);
        });

        return () => {
          dead = true;
          cleanups.forEach((c) => c());
          releaseGate();
        };
      });
      return () => mm.revert();
    },
    { scope },
  );
}
