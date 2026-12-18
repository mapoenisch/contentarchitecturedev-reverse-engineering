import { ANNOUNCEMENT_TEXT, NAV_LINKS } from "@/content/site-data";
import { SiteNav } from "@/components/chrome/SiteNav";
import { Minimap } from "@/components/chrome/Minimap";
import { LearnMoreDrawer } from "@/components/chrome/LearnMoreDrawer";
import { MainHeroSection } from "@/components/sections/MainHeroSection";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { GlyphSeam } from "@/components/sections/GlyphSeam";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { PricingSection } from "@/components/sections/PricingSection";

export default function HomePage() {
  return (
    <>
      <SiteNav links={NAV_LINKS} announcement={ANNOUNCEMENT_TEXT} />

      <main className="relative z-1 flex flex-1 flex-col bg-black [&>*:first-child]:flex-1">
        <MainHeroSection />
        <EstimateSection />

        <div data-seam="true" aria-hidden="true" className="relative z-1 h-0">
          <GlyphSeam
            from="light"
            bleed={2}
            className="absolute inset-x-0 -top-2 h-[calc(var(--seam)+2px)]"
          />
        </div>

        <BenefitsSection />

        <div
          data-seam="true"
          data-seam-below=""
          aria-hidden="true"
          className="relative z-1 h-0 [--seam:calc(var(--spacing)*180)] lg:[--seam:calc(var(--spacing)*240)]"
        >
          <GlyphSeam
            from="dark"
            to="dark"
            bleed={2}
            className="absolute inset-x-0 -bottom-2 h-[calc(var(--seam)+2px)]"
          />
        </div>

        <ShowcaseSection className="![--seam-above:calc(var(--spacing)*180)] lg:![--seam-above:calc(var(--spacing)*240)]" />

        <div data-seam="true" aria-hidden="true" className="relative z-1 h-0">
          <GlyphSeam
            from="dark"
            bleed={2}
            className="absolute inset-x-0 -bottom-2 h-[calc(var(--seam)+2px)]"
          />
        </div>

        <PricingSection />
      </main>

      <Minimap />
      <LearnMoreDrawer />
    </>
  );
}
