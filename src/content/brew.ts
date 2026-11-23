import type { BrewMethod, SectionIntro } from "./types";

export const brewIntro: SectionIntro = {
  eyebrow: "BREW GUIDE",
  title: ["Brew it like we do."],
  lead: "Four methods, dialled in on our own bar. Start here, then make it yours.",
};

export const brewFootnote = "Using Heartbeat Espresso? Go 1:2.1 and taste at 27 seconds.";

export const brewMethods: BrewMethod[] = [
  {
    id: "pourover",
    label: "Pour-over",
    specs: [
      { label: "DOSE", value: "15 g" },
      { label: "WATER", value: "250 g at 94°C" },
      { label: "GRIND", value: "Medium-fine, like sea salt" },
      { label: "TIME", value: "3:00" },
    ],
    seconds: 180,
    timeLabel: "3:00",
    steps: [
      "Rinse the filter, add coffee, level the bed.",
      "Bloom with 45 g of water. Wait 45 seconds.",
      "Pour in slow spirals to 150 g by 1:15.",
      "Top up to 250 g by 1:45. Let it draw down by 3:00.",
    ],
  },
  {
    id: "aeropress",
    label: "AeroPress",
    specs: [
      { label: "DOSE", value: "17 g" },
      { label: "WATER", value: "220 g at 88°C" },
      { label: "GRIND", value: "Fine-medium, like table salt" },
      { label: "TIME", value: "2:00" },
    ],
    seconds: 120,
    timeLabel: "2:00",
    steps: [
      "Set up inverted, add coffee.",
      "Pour all 220 g, stir three times.",
      "Cap, steep until 1:30.",
      "Flip and press gently for 30 seconds.",
    ],
  },
  {
    id: "frenchpress",
    label: "French press",
    specs: [
      { label: "DOSE", value: "30 g" },
      { label: "WATER", value: "500 g at 95°C" },
      { label: "GRIND", value: "Coarse, like breadcrumbs" },
      { label: "TIME", value: "4:00" },
    ],
    seconds: 240,
    timeLabel: "4:00",
    steps: [
      "Add coffee, pour all the water.",
      "Steep 4 minutes. Don't touch it.",
      "Break the crust, skim the foam.",
      "Press halfway, pour, enjoy.",
    ],
  },
  {
    id: "espresso",
    label: "Espresso",
    specs: [
      { label: "DOSE", value: "18 g in" },
      { label: "WATER", value: "38 g out at 93°C" },
      { label: "GRIND", value: "Fine, like flour-meets-sand" },
      { label: "TIME", value: "28 s" },
    ],
    seconds: 28,
    timeLabel: "28 s",
    steps: [
      "Dose 18 g, distribute, tamp level.",
      "Lock in and start the shot.",
      "Aim for first drops at 6–8 seconds.",
      "Stop at 38 g, around 28 seconds.",
    ],
  },
];
