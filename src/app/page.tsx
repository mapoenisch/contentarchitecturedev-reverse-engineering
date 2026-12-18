import { ANNOUNCEMENT_TEXT, NAV_LINKS } from "@/content/site-data";
import { SiteNav } from "@/components/chrome/SiteNav";
import { Minimap } from "@/components/chrome/Minimap";
import { LearnMoreDrawer } from "@/components/chrome/LearnMoreDrawer";
import { MainHeroSection } from "@/components/sections/MainHeroSection";
import { FunnelSection } from "@/components/sections/FunnelSection";
import { GlyphSeam } from "@/components/sections/GlyphSeam";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { ShowcaseSection } from "@/components/sections/ShowcaseSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <a
        href="#inhalt"
        className="rounded-4 text-body-10 sr-only bg-black font-mono text-white uppercase focus:not-sr-only focus:fixed focus:top-16 focus:left-16 focus:z-50 focus:px-20 focus:py-16"
      >
        Zum Inhalt
      </a>
      <SiteNav links={NAV_LINKS} announcement={ANNOUNCEMENT_TEXT} />

      <main
        id="inhalt"
        tabIndex={-1}
        className="outline-none relative z-1 flex flex-1 flex-col bg-black [&>*:first-child]:flex-1"
      >
        <MainHeroSection />
        <FunnelSection />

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

        <ContactSection />
      </main>

      <Minimap />
      <LearnMoreDrawer />
    </>
  );
}
