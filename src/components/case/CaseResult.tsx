import type { CasePageData } from "@/content/case-data";
import { AnimatedText } from "@/components/motion/Reveal";
import { CaseSplit, MarkedList } from "@/components/case/CaseRows";

const LINK_CLASS = "underline decoration-dashed decoration-from-font underline-offset-3";

export function CaseResult({
  contribution,
  result,
}: {
  contribution: CasePageData["contribution"];
  result: CasePageData["result"];
}) {
  return (
    <div
      data-page-builder-section="caseResultSection"
      className="bg-off-white pt-72 text-black lg:pt-160"
    >
      <section id="mein-beitrag">
        <CaseSplit
          heading={contribution.heading}
          aside={
            <AnimatedText
              as="p"
              animationDelay={0.1}
              className="text-body-20 text-dark-grey max-w-440"
            >
              {contribution.note}
            </AnimatedText>
          }
        >
          <MarkedList items={contribution.items} />
        </CaseSplit>
      </section>

      <section id="ergebnis" className="scroll-mt-120 pt-96 lg:pt-200">
        <CaseSplit heading={result.heading}>
          <MarkedList items={result.items} />

          <h3 className="text-body-30 mt-64 mb-16 font-medium">{result.learningsHeading}</h3>
          <MarkedList items={result.learnings} />

          <h3 className="text-body-30 mt-64 mb-16 font-medium">{result.limitsHeading}</h3>
          <p className="text-body-20 text-dark-grey max-w-640">{result.limits}</p>

          <details className="text-body-10 mt-40 font-mono">
            <summary className={`w-fit cursor-pointer uppercase ${LINK_CLASS}`}>
              {result.sourcesLabel}
            </summary>
            <ul className="text-dark-grey mt-16 flex max-w-640 flex-col gap-8">
              {result.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </details>
        </CaseSplit>
      </section>
    </div>
  );
}

export function CaseRelated({ related }: { related: CasePageData["related"] }) {
  return (
    <section
      data-page-builder-section="caseRelatedSection"
      className="bg-off-white pt-96 text-black lg:pt-200"
    >
      <CaseSplit
        heading={related.heading}
        aside={
          <p className="text-body-20 text-dark-grey max-w-440">
            {related.text}{" "}
            <a {...related.chronicle.link} className={`text-black ${LINK_CLASS}`}>
              {related.chronicle.label}
            </a>
          </p>
        }
      >
        <ul className="border-b border-dashed border-black/25">
          {related.cases.map((item) => (
            <li key={item.name} className="border-t border-dashed border-black/25">
              <a
                {...item.link}
                className="group flex flex-col gap-8 py-24 transition-colors hover:text-dark-grey"
              >
                <span className="text-body-30 font-medium">{item.name}</span>
                <span className="text-caption-10 text-dark-grey font-mono uppercase">
                  {item.category}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </CaseSplit>
    </section>
  );
}
