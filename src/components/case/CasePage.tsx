import type { CasePageData } from "@/content/case-data";
import { SkipLink } from "@/components/chrome/SkipLink";
import { SiteNav } from "@/components/chrome/SiteNav";
import { Minimap } from "@/components/chrome/Minimap";
import { LearnMoreDrawer } from "@/components/chrome/LearnMoreDrawer";
import { CaseHero } from "@/components/case/CaseHero";
import { CaseAnalysis, CaseContext } from "@/components/case/CaseAnalysis";
import { CaseWork } from "@/components/case/CaseWork";
import { CaseRelated, CaseResult } from "@/components/case/CaseResult";
import { ContactSection } from "@/components/sections/ContactSection";
import { FunnelSection } from "@/components/sections/FunnelSection";
import { GlyphSeam } from "@/components/sections/GlyphSeam";

/** Vorlage der Detailseiten: gleicher Wechsel von hell zu dunkel wie auf der Startseite. */
export function CasePage({ data }: { data: CasePageData }) {
  return (
    <>
      <SkipLink />
      <SiteNav links={data.nav} />

      <main
        id="inhalt"
        tabIndex={-1}
        className="relative z-1 flex flex-1 flex-col bg-black outline-none"
      >
        <CaseHero hero={data.hero} />
        <CaseContext context={data.context} />
        <CaseAnalysis analysis={data.analysis} />
        <FunnelSection data={data.plan} id="plan" />

        <div data-seam="true" aria-hidden="true" className="relative z-1 h-0">
          <GlyphSeam
            from="light"
            bleed={2}
            className="absolute inset-x-0 -top-2 h-[calc(var(--seam)+2px)]"
          />
        </div>

        <CaseWork approach={data.approach} work={data.work} />

        <div data-seam="true" aria-hidden="true" className="relative z-1 h-0">
          <GlyphSeam
            from="dark"
            bleed={2}
            className="absolute inset-x-0 -bottom-2 h-[calc(var(--seam)+2px)]"
          />
        </div>

        <CaseResult contribution={data.contribution} result={data.result} />
        <CaseRelated related={data.related} />
        <ContactSection />
      </main>

      <Minimap />
      <LearnMoreDrawer />
    </>
  );
}
