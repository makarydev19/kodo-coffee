import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono, Zen_Kaku_Gothic_New } from "next/font/google";
import { site, nav } from "@/content/site";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/layout/Header";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { SkipLink } from "@/components/layout/SkipLink";
import { CartDrawer } from "@/components/ui/CartDrawer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  weight: "500",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const zen = Zen_Kaku_Gothic_New({
  variable: "--font-zen",
  weight: "900",
  preload: false,
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://kodo-coffee.example"),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#22130B",
};

const ANIM_GATE = `(function(){try{var d=document.documentElement;if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("kodo-anim");setTimeout(function(){if(!window.__kodoAnim)d.classList.remove("kodo-anim")},3500)}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable} ${zen.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Gate the hero's pre-intro state behind `html.kodo-anim` (motion allowed + JS running).
            If the animation code never reports in, the class is removed so nothing stays hidden. */}
        <script dangerouslySetInnerHTML={{ __html: ANIM_GATE }} />
      </head>
      <body>
        <CartProvider>
          <SmoothScroll>
            <SkipLink targetId="main" />
            <Header nav={nav} />
            {children}
            <CartDrawer />
            <GrainOverlay />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
