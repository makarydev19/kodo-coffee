export type ProductId =
  | "yirga-bloom"
  | "huila-sunday"
  | "gayo-night-shift"
  | "heartbeat-espresso"
  | "slow-pulse-decaf"
  | "guji-wildfire";

export type Size = "250g" | "1kg";
export type Category = "single-origin" | "blends" | "decaf";
export type FilterId = "all" | Category;
export type RoastLevel = 1 | 2 | 3 | 4 | 5;

export interface Stat {
  label: string;
  value: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export interface SectionIntro {
  eyebrow: string;
  /** Heading lines — each rendered as its own `.split-line` block. */
  title: string[];
  lead: string;
}

export interface Product {
  id: ProductId;
  name: string;
  /** Name broken into the two label lines printed on the bag. */
  labelLines: [string, string] | [string];
  /** Small uppercase origin line on the bag label. */
  labelOrigin: string;
  origin: string;
  process: string;
  roast: RoastLevel;
  notes: string;
  prices: Record<Size, number>;
  category: Category;
  badge?: string;
  label: { fill: string; text: string; colorName: string };
}

export interface Filter {
  id: FilterId;
  label: string;
}

export type PinId = "ethiopia" | "colombia" | "sumatra";

export interface OriginPoint {
  id: PinId | "hq";
  label: string;
  x: number;
  y: number;
}

export interface OriginChapter {
  index: number;
  pin: PinId;
  kicker: string;
  title: string;
  body: string;
  stats: Stat[];
  chips: string[];
  productId: ProductId;
  tint: string;
}

export interface RoastStop {
  level: RoastLevel;
  name: string;
  descriptor: string;
  dropTemp: number;
  development: string;
  chips: string[];
  color: string;
  matches: ProductId[];
  fallback?: { text: string; productId: ProductId };
}

export type BrewMethodId = "pourover" | "aeropress" | "frenchpress" | "espresso";

export interface BrewMethod {
  id: BrewMethodId;
  label: string;
  specs: Stat[];
  /** total brew time in seconds (for the timer ring) */
  seconds: number;
  timeLabel: string;
  steps: string[];
}

export interface HeroContent {
  eyebrow: string;
  titleLines: [string, string];
  lead: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
  badgeText: string;
  stats: Stat[];
  scrollCue: string;
}

export interface SubscriptionOption<T extends string> {
  value: T;
  label: string;
}

export type RoastProfile = "fruity" | "balanced" | "chocolatey";
export type Rhythm = "2w" | "4w";

export interface SubscriptionContent {
  eyebrow: string;
  title: string[];
  lead: string;
  profileLabel: string;
  profiles: SubscriptionOption<RoastProfile>[];
  rhythmLabel: string;
  rhythms: SubscriptionOption<Rhythm>[];
  bagsLabel: string;
  basePrice: number;
  discount: number;
  saveNote: string;
  perks: string[];
  cta: string;
  finePrint: string;
  fanProducts: [ProductId, ProductId, ProductId];
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface FooterContent {
  newsletter: {
    heading: string;
    text: string;
    label: string;
    button: string;
    success: string;
    error: string;
  };
  columns: FooterColumn[];
  visit: string[];
  social: NavItem[];
  legal: [string, string];
}
