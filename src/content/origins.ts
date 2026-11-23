import type { OriginChapter, OriginPoint, SectionIntro } from "./types";

export const originsIntro: SectionIntro = {
  eyebrow: "ORIGINS — 03 FARMS, 01 BAG",
  title: ["One bag. Three hearts."],
  lead: "Every Kōdo coffee starts with a name, not a region. Scroll to follow the route from our roastery to the farms that set the rhythm.",
};

export const originsOutro = {
  text: "Every bag carries its farm's name and harvest date. Look for it on the label.",
  link: { href: "#shop", label: "See all coffees" },
};

export const chapters: OriginChapter[] = [
  {
    index: 1,
    pin: "ethiopia",
    kicker: "01 / ETHIOPIA — YIRGACHEFFE, GEDEO ZONE",
    title: "Where coffee first woke up.",
    body: "Tigist Alemu's washing station sits at 2,050 metres, where cherries ripen slowly in cool mountain air. Washed and dried on raised beds for 14 days, it tastes like a garden after rain.",
    stats: [
      { label: "ALTITUDE", value: "1,900–2,200\u00a0m" },
      { label: "PROCESS", value: "Washed" },
      { label: "HARVEST", value: "Nov–Jan" },
      { label: "FARM TO ROASTER", value: "41 days" },
    ],
    chips: ["Jasmine", "Bergamot", "White peach"],
    productId: "yirga-bloom",
    tint: "#F4A949",
  },
  {
    index: 2,
    pin: "colombia",
    kicker: "02 / COLOMBIA — HUILA, SAN AGUSTÍN",
    title: "Sunday-best sweetness.",
    body: "The Muñoz family farms eight hectares of Caturra and Pink Bourbon on Finca La Ceiba. Three generations, one rule: only pick what's fully red.",
    stats: [
      { label: "ALTITUDE", value: "1,650–1,850\u00a0m" },
      { label: "PROCESS", value: "Washed" },
      { label: "HARVEST", value: "Apr–Jun" },
      { label: "FARM TO ROASTER", value: "33 days" },
    ],
    chips: ["Red apple", "Panela", "Cocoa nib"],
    productId: "huila-sunday",
    tint: "#B8323A",
  },
  {
    index: 3,
    pin: "sumatra",
    kicker: "03 / SUMATRA — ACEH, GAYO HIGHLANDS",
    title: "Earth, cedar and monsoon.",
    body: "Around Lake Lut Tawar, 300 smallholders wet-hull their harvest the traditional Gayo way. The result is heavy, syrupy and quietly spicy — our late-night favourite.",
    stats: [
      { label: "ALTITUDE", value: "1,400–1,600\u00a0m" },
      { label: "PROCESS", value: "Wet-hulled" },
      { label: "HARVEST", value: "Oct–Dec" },
      { label: "FARM TO ROASTER", value: "52 days" },
    ],
    chips: ["Cedar", "Dark chocolate", "Black pepper"],
    productId: "gayo-night-shift",
    tint: "#4E6A38",
  },
];

export const hq: OriginPoint = { id: "hq", label: "KŌDO HQ", x: 159, y: 138 };

export const originPoints: OriginPoint[] = [
  { id: "ethiopia", label: "ETHIOPIA", x: 606, y: 261 },
  { id: "colombia", label: "COLOMBIA", x: 289, y: 274 },
  { id: "sumatra", label: "SUMATRA", x: 769, y: 266 },
];

export const routes = [
  "M159 138 C300 40 480 70 606 261",
  "M606 261 C540 360 380 360 289 274",
  "M289 274 C380 420 640 420 769 266",
] as const;
