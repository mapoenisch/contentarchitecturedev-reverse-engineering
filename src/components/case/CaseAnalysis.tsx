import type { CasePageData } from "@/content/case-data";
import { AnimatedText } from "@/components/motion/Reveal";
import { CaseSplit, EntryRows } from "@/components/case/CaseRows";
import { FunnelBars } from "@/components/case/FunnelBars";

export function CaseContext({ context }: { context: CasePageData["context"] }) {
  return (
    <section
      id="ausgangslage"
      data-page-builder-section="caseContextSection"
      className="bg-off-white pt-72 text-black lg:pt-160"
    >
      <CaseSplit heading={context.heading}>
        <AnimatedText as="p" className="text-body-30 max-w-680">
          {context.problem}
        </AnimatedText>
        <h3 className="text-body-20 mt-48 mb-12 font-medium">{context.goalHeading}</h3>
        <AnimatedText as="p" className="text-body-20 text-dark-grey max-w-640">
          {context.goal}
        </AnimatedText>
      </CaseSplit>
    </section>
  );
}

export function CaseAnalysis({ analysis }: { analysis: CasePageData["analysis"] }) {
  return (
    <section
      id="analyse"
      data-page-builder-section="caseAnalysisSection"
      className="bg-off-white pt-96 text-black lg:pt-200"
    >
      <CaseSplit
        heading={analysis.heading}
        aside={
          <>
            <AnimatedText
              as="p"
              animationDelay={0.1}
              className="text-body-20 text-dark-grey max-w-440"
            >
              {analysis.intro}
            </AnimatedText>
            <p className="text-caption-10 text-dark-grey max-w-440 font-mono uppercase">
              {analysis.source}
            </p>
          </>
        }
      >
        <div className="text-body-10 font-mono uppercase">
          <div className="mb-16 flex flex-wrap items-baseline justify-between gap-x-16 gap-y-4">
            <h3 className="font-medium">{analysis.funnelHeading}</h3>
            <p className="text-caption-10 text-dark-grey">{analysis.funnelNote}</p>
          </div>
          <FunnelBars steps={analysis.funnel} />

          <table className="mt-64 w-full border-collapse text-left tabular-nums">
            <caption className="mb-16 text-left font-medium">{analysis.kpiHeading}</caption>
            <thead>
              <tr className="text-caption-10 text-dark-grey">
                <th scope="col" className="pb-8 font-normal">
                  Kennzahl
                </th>
                <th scope="col" className="pb-8 text-right font-normal">
                  2025
                </th>
                <th scope="col" className="pb-8 text-right font-normal">
                  Ziel
                </th>
              </tr>
            </thead>
            <tbody>
              {analysis.kpis.map((kpi) => (
                <tr key={kpi.label} className="border-t border-dashed border-black/25">
                  <th scope="row" className="py-12 pr-8 font-normal">
                    {kpi.label}
                  </th>
                  <td className="py-12 pl-8 text-right font-medium">{kpi.value}</td>
                  <td className="text-dark-grey py-12 pl-8 text-right">{kpi.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CaseSplit>

      <div className="mt-96 px-16 lg:mt-160 lg:px-80">
        <h2 className="text-headline-10 mb-32 font-medium lg:mb-48">
          <AnimatedText>{analysis.findingsHeading}</AnimatedText>
        </h2>
        <EntryRows items={analysis.findings} tone="light" />
      </div>
    </section>
  );
}
