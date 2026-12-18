"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { BENEFITS_DATA } from "@/content/site-data";
import { BENEFITS_GLYPH_DATA } from "@/content/glyph-field-data";
import { GlyphFieldScene } from "@/components/webgl/GlyphFieldScene";
import { ViewportMount } from "@/components/motion/ViewportMount";
import { AnimatedText } from "@/components/motion/Reveal";
import { useIsLg } from "@/hooks/useMediaQuery";
import { portfolioLink } from "@/lib/routes";
import { mergeRefs } from "@/lib/utils";

function BenefitsSectionBackground() {
  const isLg = useIsLg(true);
  const hostRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [insets, setInsets] = useState({ above: 0, below: 0 });

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      setSize((prev) =>
        prev.width === rect.width && prev.height === rect.height
          ? prev
          : { width: rect.width, height: rect.height }
      );
      const sec = el.closest("[data-page-builder-section]");
      if (!sec) return;
      const above = Number.parseFloat(getComputedStyle(sec, "::before").height) || 0;
      const below = Number.parseFloat(getComputedStyle(sec, "::after").height) || 0;
      setInsets((prev) =>
        prev.above === above && prev.below === below ? prev : { above, below }
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [size.width, size.height]);

  const modelLayout = isLg ? "right" : "bottom";
  const modelMaxWidth = isLg ? 0.55 : 1;

  return (
    <div ref={mergeRefs(hostRef)} className="bg-black-dim absolute inset-0 -z-1">
      <ViewportMount
        className="lg:sticky lg:-top-(--seam-above) lg:h-[calc(100svh+var(--seam-above)+var(--seam-below))]"
        placeholder={<div className="bg-black-dim size-full" />}
      >
        <GlyphFieldScene
          data={BENEFITS_GLYPH_DATA}
          modelLayout={modelLayout}
          modelMaxWidth={modelMaxWidth}
          modelInsetTop={insets.above}
          modelInsetBottom={insets.below}
        />
      </ViewportMount>
    </div>
  );
}

export function BenefitsSection() {
  return (
    <div
      id="kompetenzen"
      data-page-builder-section="benefitsSection"
      className="seam-room relative isolate min-h-svh pt-72 pb-64 text-white lg:pt-160 lg:pb-280"
    >
      <BenefitsSectionBackground />

      <div className="pointer-events-none grid grid-cols-1 gap-16 px-16 lg:grid-cols-12 lg:px-80">
        <div className="lg:col-span-5">
          <div className="flex flex-col gap-32">
            <h2 className="text-headline-10 pointer-events-auto font-medium text-balance whitespace-pre-line">
              <AnimatedText>{BENEFITS_DATA.heading}</AnimatedText>
            </h2>
            <AnimatedText
              as="div"
              animationDelay={0.1}
              className="text-body-20 text-ghost-grey pointer-events-auto flex w-full flex-col gap-[1em]"
            >
              <div className="empty:h-lh" data-text="true">
                {BENEFITS_DATA.description}
              </div>
            </AnimatedText>
          </div>

          <ul className="col-span-12 mt-80 flex flex-col gap-64">
            {BENEFITS_DATA.items.map((item) => (
              <li
                key={item.id}
                className={`pointer-events-auto flex flex-col gap-12 lg:max-w-1/2 ${item.offsetClass}`}
              >
                <AnimatedText>
                  <h3 className="text-caption-20 font-mono uppercase">
                    {item.number} / {item.title}
                  </h3>
                </AnimatedText>
                <AnimatedText animationDelay={0.1}>
                  <p className="text-body-10 text-ghost-grey whitespace-pre-line">
                    {item.description}
                  </p>
                </AnimatedText>
                <AnimatedText animationDelay={0.2}>
                  <a
                    {...portfolioLink(item.path)}
                    className="text-body-10 underline decoration-dashed decoration-from-font underline-offset-3"
                  >
                    {item.linkLabel}
                  </a>
                </AnimatedText>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none aspect-square lg:hidden" />
    </div>
  );
}
