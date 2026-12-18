import type { CasePageData } from "@/content/case-data";
import { AnimatedContent, AnimatedText } from "@/components/motion/Reveal";
import { AsciiImage } from "@/components/sections/AsciiImage";
import { DOT_FILL, FILL_CLASS, RepeatFill } from "@/components/ui/RepeatFill";
import { SplitButton } from "@/components/ui/SplitButton";

export function CaseHero({ hero }: { hero: CasePageData["hero"] }) {
  return (
    <div
      id="top"
      data-page-builder-section="caseHeroSection"
      className="bg-off-white relative grid grid-cols-1 gap-x-16 text-black lg:min-h-svh lg:grid-cols-12"
    >
      <div className="flex flex-col justify-center gap-40 px-16 pt-160 pb-48 lg:col-span-6 lg:gap-48 lg:pt-120 lg:pr-0 lg:pb-64 lg:pl-80">
        <div>
          <h1 className="text-headline-20 mb-32 font-medium text-balance">
            <AnimatedText>{hero.title}</AnimatedText>
          </h1>
          <AnimatedText
            as="p"
            animationDelay={0.1}
            className="text-body-20 text-dark-grey max-w-560"
          >
            {hero.lead}
          </AnimatedText>
          <AnimatedContent animationDelay={0.2} className="mt-32">
            <div className="flex flex-wrap items-center gap-8">
              <SplitButton
                variant="dark"
                href="#arbeitsprobe"
                leftText="Walkthrough"
                rightText="ansehen"
                showPulseDot
              />
              <SplitButton variant="light" href="#analyse" leftText="Zur Analyse" />
            </div>
          </AnimatedContent>
        </div>

        <AnimatedText as="div" animationDelay={0.3} className="max-w-560">
          <dl className="text-caption-10 font-mono leading-[1.6] uppercase">
            {hero.facts.map((fact) => (
              <div key={fact.label} className="flex items-end gap-x-[1ch]">
                <dt className="text-dark-grey">{fact.label}</dt>
                <RepeatFill glyphs={DOT_FILL} className={FILL_CLASS} />
                <dd className="text-right">{fact.value}</dd>
              </div>
            ))}
            <div className="mt-[1.6em] flex gap-x-[2ch]">
              <dt className="text-dark-grey">Technik</dt>
              <dd className="flex flex-1 flex-wrap justify-end gap-x-[2ch] text-right">
                {hero.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </dd>
            </div>
          </dl>
        </AnimatedText>
      </div>

      <figure className="group relative aspect-4/5 overflow-hidden bg-black text-white lg:col-span-6 lg:col-start-7 lg:aspect-auto">
        <div
          className="absolute inset-x-0 top-0 lg:min-h-full"
          style={{ aspectRatio: hero.art.aspect }}
        >
          <AsciiImage
            cells={hero.art.cells}
            levels={hero.art.levels}
            cols={hero.art.cols}
            rows={hero.art.rows}
            aspect={hero.art.aspect}
            revealOnHover
            label={hero.artAlt}
            className="absolute inset-0"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hero.art.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 motion-reduce:transition-none"
          />
        </div>
        <figcaption className="rounded-4 text-caption-10 absolute bottom-16 left-16 bg-black px-8 py-6 font-mono leading-none tracking-wide uppercase lg:bottom-48 lg:left-24">
          {hero.artNote}
        </figcaption>
      </figure>
    </div>
  );
}
