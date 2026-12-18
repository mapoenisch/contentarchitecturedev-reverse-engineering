import type { CasePageData } from "@/content/case-data";
import { SHOWCASE_GLYPH_DATA } from "@/content/glyph-field-data";
import { AnimatedText } from "@/components/motion/Reveal";
import { CaseFigure } from "@/components/case/CaseFigure";
import { CaseVideo } from "@/components/case/CaseVideo";
import { EntryRows } from "@/components/case/CaseRows";
import { GlyphFieldBackdrop } from "@/components/webgl/GlyphFieldBackdrop";

const SUMMARY_CLASS =
  "text-body-10 w-fit cursor-pointer font-mono uppercase underline decoration-dashed decoration-from-font underline-offset-3";

export function CaseWork({
  approach,
  work,
}: {
  approach: CasePageData["approach"];
  work: CasePageData["work"];
}) {
  const [lead, ...rest] = work.screens;

  return (
    <div
      data-page-builder-section="caseWorkSection"
      className="seam-room relative isolate overflow-x-clip bg-black py-72 text-white lg:py-160"
    >
      <GlyphFieldBackdrop data={SHOWCASE_GLYPH_DATA} />

      <section id="loesungsweg" className="scroll-mt-120">
        <div className="px-16 lg:px-80">
          <h2 className="text-headline-10 mb-32 font-medium text-balance lg:mb-64">
            <AnimatedText>{approach.heading}</AnimatedText>
          </h2>
          <EntryRows items={approach.decisions} tone="dark" />
        </div>

        <div className="mt-48 grid grid-cols-1 gap-x-16 gap-y-24 px-16 lg:mt-96 lg:grid-cols-12 lg:px-80">
          <div className="lg:col-span-8">
            <CaseFigure image={approach.diagram} />
          </div>
          <div className="lg:col-span-4">
            <details className="lg:sticky lg:top-120">
              <summary className={SUMMARY_CLASS}>Diagramm als Text</summary>
              <ul className="text-body-10 text-ghost-grey mt-16 flex flex-col gap-12">
                {approach.diagram.description.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section id="arbeitsprobe" className="mt-144 scroll-mt-120 lg:mt-232">
        <div className="px-16 lg:px-80">
          <h2 className="text-headline-10 mb-32 font-medium text-balance lg:mb-64">
            <AnimatedText>{work.heading}</AnimatedText>
          </h2>
          <CaseVideo video={work.video} note={work.videoNote} chapters={work.chapters} />

          <h3 className="text-body-30 mt-96 mb-32 font-medium text-balance lg:mt-160">
            <AnimatedText>{work.screensHeading}</AnimatedText>
          </h3>
          <div className="grid grid-cols-1 gap-x-24 gap-y-40 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CaseFigure image={lead} />
            </div>
            <div className="flex flex-col gap-40 lg:col-span-5">
              {rest.map((image) => (
                <CaseFigure key={image.src} image={image} />
              ))}
            </div>
          </div>

          <details className="mt-64">
            <summary className={SUMMARY_CLASS}>{work.moreLabel}</summary>
            <div className="mt-32 grid grid-cols-1 gap-x-24 gap-y-40 lg:grid-cols-2">
              {work.moreScreens.map((image) => (
                <CaseFigure key={image.src} image={image} />
              ))}
            </div>
          </details>
        </div>
      </section>
    </div>
  );
}
