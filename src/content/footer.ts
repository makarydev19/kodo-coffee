import type { FooterContent } from "./types";

export const footer: FooterContent = {
  newsletter: {
    heading: "The Tuesday Drop",
    text: "One short email when the roaster fires up. New lots, first dibs, no spam.",
    label: "Email address",
    button: "Sign me up",
    success: "You're in. See you Tuesday.",
    error: "That email looks incomplete — check for a missing @ or dot.",
  },
  columns: [
    {
      title: "Shop",
      links: [
        { href: "#shop", label: "All coffee" },
        { href: "#subscribe", label: "Subscriptions" },
        { href: "#shop", label: "Gift cards" },
        { href: "#shop", label: "Brewing gear" },
      ],
    },
    {
      title: "Kōdo",
      links: [
        { href: "#", label: "Our sourcing" },
        { href: "#", label: "Wholesale" },
        { href: "#", label: "Tasting bar" },
        { href: "#", label: "Journal" },
      ],
    },
    {
      title: "Help",
      links: [
        { href: "#", label: "Shipping" },
        { href: "#", label: "Returns" },
        { href: "#", label: "Contact" },
        { href: "#", label: "FAQ" },
      ],
    },
  ],
  visit: ["Kōdo Roastery & Tasting Bar", "18 Foundry Lane, Portland, OR 97214", "Wed–Sun, 8am–3pm"],
  social: [
    { href: "#", label: "Instagram" },
    { href: "#", label: "TikTok" },
    { href: "#", label: "YouTube" },
  ],
  legal: ["© 2026 Kōdo Coffee Roasters. Roasted with a pulse.", "Portfolio concept — design & build by Your Name."],
};
