"use client";

import { useSplitReveal } from "./useSplitReveal";

/** Page-wide reveals that are not tied to one section. Renders nothing. */
export function PageMotion() {
  useSplitReveal();
  return null;
}
