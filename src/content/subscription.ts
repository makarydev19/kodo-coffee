import type { SubscriptionContent } from "./types";

export const subscription: SubscriptionContent = {
  eyebrow: "KŌDO CLUB",
  title: ["Never run dry."],
  lead: "Pick a roast, pick a rhythm. We ship the morning after it leaves the drum — pause, skip or swap any time.",
  profileLabel: "ROAST PROFILE",
  profiles: [
    { value: "fruity", label: "Fruity" },
    { value: "balanced", label: "Balanced" },
    { value: "chocolatey", label: "Chocolatey" },
  ],
  rhythmLabel: "RHYTHM",
  rhythms: [
    { value: "2w", label: "Every 2 weeks" },
    { value: "4w", label: "Every 4 weeks" },
  ],
  bagsLabel: "BAGS PER DELIVERY",
  basePrice: 19,
  discount: 0.15,
  saveNote: "Save 15% vs one-off orders.",
  perks: ["Free shipping, always", "Roasted within 48 hours of dispatch", "Skip or cancel in two taps"],
  cta: "Start my subscription",
  finePrint: "First delivery ships next Wednesday. No commitment.",
  fanProducts: ["yirga-bloom", "heartbeat-espresso", "gayo-night-shift"],
};
