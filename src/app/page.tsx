import { hero } from "@/content/site";
import { marquee } from "@/content/marquee";
import { chapters, hq, originPoints, originsIntro } from "@/content/origins";
import { roastIntro, roastStops } from "@/content/roast";
import { filters, products, shopIntro } from "@/content/products";
import { brewFootnote, brewIntro, brewMethods } from "@/content/brew";
import { subscription } from "@/content/subscription";
import { footer } from "@/content/footer";
import { Hero } from "@/components/sections/Hero";
import { MarqueeBands } from "@/components/sections/MarqueeBands";
import { Origins } from "@/components/sections/Origins";
import { RoastScale } from "@/components/sections/RoastScale";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { BrewGuide } from "@/components/sections/BrewGuide";
import { Subscription } from "@/components/sections/Subscription";
import { Footer } from "@/components/layout/Footer";
import { PageMotion } from "@/animations/PageMotion";

export default function Home() {
  return (
    <>
      <main id="main" tabIndex={-1} data-inert-target className="outline-none">
        <Hero content={hero} />
        <MarqueeBands bandA={marquee.bandA} bandB={marquee.bandB} />
        <Origins intro={originsIntro} chapters={chapters} origins={originPoints} hq={hq} />
        <RoastScale intro={roastIntro} stops={roastStops} />
        <ProductGrid intro={shopIntro} products={products} filters={filters} />
        <BrewGuide intro={brewIntro} methods={brewMethods} footnote={brewFootnote} />
        <Subscription content={subscription} />
      </main>
      <Footer content={footer} />
      <PageMotion />
    </>
  );
}
