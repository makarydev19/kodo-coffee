import type { RoastStop, SectionIntro } from "./types";

export const roastIntro: SectionIntro = {
  eyebrow: "THE ROAST SCALE",
  title: ["Find your roast."],
  lead: "Drag the bean. Lighter roasts keep the fruit and flowers; darker roasts trade them for chocolate, caramel and smoke.",
};

export const roastLabels = {
  slider: "ROAST LEVEL",
  light: "LIGHT",
  dark: "DARK",
  dropTemp: "DROP TEMP",
  development: "DEVELOPMENT",
  match: "Roasted at this level:",
};

/** Bean body colours per stop (DESIGN §4.5). */
export const roastColors = ["#C9A06A", "#A87545", "#7B4A2A", "#55301B", "#2E1A10"] as const;
export const roastSheen = [0, 0.05, 0.12, 0.25, 0.4] as const;

export const roastStops: RoastStop[] = [
  {
    level: 1,
    name: "Light",
    descriptor: "Bright & floral",
    dropTemp: 196,
    development: "1:05",
    chips: ["Jasmine", "Bergamot", "White peach", "Lemongrass", "Honey"],
    color: roastColors[0],
    matches: ["yirga-bloom"],
  },
  {
    level: 2,
    name: "Light-medium",
    descriptor: "Juicy & sweet",
    dropTemp: 205,
    development: "1:30",
    chips: ["Blueberry", "Rose", "Red apple", "Nectarine", "Cane sugar"],
    color: roastColors[1],
    matches: ["guji-wildfire"],
  },
  {
    level: 3,
    name: "Medium",
    descriptor: "Round & chocolatey",
    dropTemp: 213,
    development: "1:55",
    chips: ["Milk chocolate", "Hazelnut", "Caramel", "Panela", "Orange zest"],
    color: roastColors[2],
    matches: ["huila-sunday", "slow-pulse-decaf"],
  },
  {
    level: 4,
    name: "Medium-dark",
    descriptor: "Rich & caramelised",
    dropTemp: 222,
    development: "2:20",
    chips: ["Dark chocolate", "Toffee", "Molasses", "Cedar", "Black cherry"],
    color: roastColors[3],
    matches: ["heartbeat-espresso", "gayo-night-shift"],
  },
  {
    level: 5,
    name: "Dark",
    descriptor: "Bold & smoky",
    dropTemp: 230,
    development: "2:45",
    chips: ["Smoke", "Bittersweet cocoa", "Black pepper", "Tobacco", "Burnt sugar"],
    color: roastColors[4],
    matches: [],
    fallback: { text: "Nothing yet — we think it hides the farm. Try", productId: "gayo-night-shift" },
  },
];
