import type { HeroContent, NavItem } from "./types";

export const site = {
  name: "Kōdo Coffee Roasters",
  title: "Kōdo Coffee Roasters — Coffee with a pulse",
  description:
    "Small-batch single-origin coffee roasted every Tuesday, shipped every Wednesday, traceable to the farm.",
  wordmark: "Kōdo",
  kanji: "鼓動",
  address: ["Kōdo Roastery & Tasting Bar", "18 Foundry Lane, Portland, OR 97214", "Wed–Sun, 8am–3pm"],
};

export const nav: NavItem[] = [
  { href: "#origins", label: "Origins" },
  { href: "#roast", label: "Roast" },
  { href: "#shop", label: "Shop" },
  { href: "#brew", label: "Brew" },
  { href: "#subscribe", label: "Subscribe" },
];

export const hero: HeroContent = {
  eyebrow: "SMALL-BATCH ROASTERY — PORTLAND, OR — EST. 2019",
  titleLines: ["Coffee with", "a pulse"],
  lead: "Kōdo means heartbeat. We roast single-origin beans every Tuesday, ship them every Wednesday, and trace every cup back to the hands that grew it.",
  primaryCta: { href: "#shop", label: "Shop the roasts" },
  secondaryCta: { href: "#origins", label: "Follow the beans" },
  badgeText: "FRESH ROAST • SHIPS IN 24H • FRESH ROAST • SHIPS IN 24H • ",
  stats: [
    { label: "ROASTED", value: "Tuesday" },
    { label: "FARMS WE BUY FROM", value: "14" },
    { label: "DAYS FROM DRUM TO DOOR", value: "≤ 2" },
  ],
  scrollCue: "SCROLL TO ROAST",
};
