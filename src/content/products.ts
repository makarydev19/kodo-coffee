import type { Filter, Product, ProductId, SectionIntro } from "./types";

export const shopIntro: SectionIntro = {
  eyebrow: "THIS WEEK'S ROAST — DISPATCHED WEDNESDAY",
  title: ["Pick your beans."],
  lead: "Six coffees, roasted to order in 12 kg batches. Whole bean only — grind it fresh, taste the difference.",
};

export const filters: Filter[] = [
  { id: "all", label: "All" },
  { id: "single-origin", label: "Single origin" },
  { id: "blends", label: "Blends" },
  { id: "decaf", label: "Decaf" },
];

export const sizes = [
  { value: "250g", label: "250 g" },
  { value: "1kg", label: "1 kg" },
] as const;

export const products: Product[] = [
  {
    id: "yirga-bloom",
    name: "Yirga Bloom",
    labelLines: ["Yirga", "Bloom"],
    labelOrigin: "ETHIOPIA · WASHED",
    origin: "Ethiopia · Yirgacheffe",
    process: "Washed",
    roast: 1,
    notes: "Jasmine, bergamot, white peach",
    prices: { "250g": 22, "1kg": 72 },
    category: "single-origin",
    label: { fill: "#F4A949", text: "#22130B", colorName: "apricot" },
  },
  {
    id: "huila-sunday",
    name: "Huila Sunday",
    labelLines: ["Huila", "Sunday"],
    labelOrigin: "COLOMBIA · WASHED",
    origin: "Colombia · Huila",
    process: "Washed",
    roast: 3,
    notes: "Red apple, panela, cocoa nib",
    prices: { "250g": 19, "1kg": 62 },
    category: "single-origin",
    badge: "Bestseller",
    label: { fill: "#B8323A", text: "#F4EBDC", colorName: "cherry-red" },
  },
  {
    id: "gayo-night-shift",
    name: "Gayo Night Shift",
    labelLines: ["Gayo", "Night Shift"],
    labelOrigin: "SUMATRA · WET-HULLED",
    origin: "Sumatra · Aceh Gayo",
    process: "Wet-hulled",
    roast: 4,
    notes: "Cedar, dark chocolate, black pepper",
    prices: { "250g": 20, "1kg": 66 },
    category: "single-origin",
    label: { fill: "#4E6A38", text: "#F4EBDC", colorName: "moss-green" },
  },
  {
    id: "heartbeat-espresso",
    name: "Heartbeat Espresso",
    labelLines: ["Heartbeat", "Espresso"],
    labelOrigin: "HOUSE BLEND · 3 ORIGINS",
    origin: "Ethiopia · Colombia · Brazil",
    process: "Washed & natural",
    roast: 4,
    notes: "Milk chocolate, toffee, orange zest",
    prices: { "250g": 18, "1kg": 58 },
    category: "blends",
    badge: "House blend",
    label: { fill: "#FF5B1A", text: "#22130B", colorName: "orange" },
  },
  {
    id: "slow-pulse-decaf",
    name: "Slow Pulse Decaf",
    labelLines: ["Slow Pulse", "Decaf"],
    labelOrigin: "COLOMBIA · SUGARCANE",
    origin: "Colombia · Tolima",
    process: "Sugarcane decaf",
    roast: 3,
    notes: "Caramel, almond, cherry",
    prices: { "250g": 19, "1kg": 62 },
    category: "decaf",
    label: { fill: "#9DB8C9", text: "#22130B", colorName: "dusk-blue" },
  },
  {
    id: "guji-wildfire",
    name: "Guji Wildfire",
    labelLines: ["Guji", "Wildfire"],
    labelOrigin: "ETHIOPIA · NATURAL",
    origin: "Ethiopia · Guji",
    process: "Natural",
    roast: 2,
    notes: "Blueberry, cacao, rose",
    prices: { "250g": 26, "1kg": 86 },
    category: "single-origin",
    badge: "Small lot",
    label: { fill: "#6C3A5C", text: "#F4EBDC", colorName: "berry" },
  },
];

export const productById = Object.fromEntries(products.map((p) => [p.id, p])) as Record<ProductId, Product>;

export function getProduct(id: ProductId): Product {
  return productById[id];
}
