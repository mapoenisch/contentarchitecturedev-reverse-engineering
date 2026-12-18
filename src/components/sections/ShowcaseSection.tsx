"use client";

import { useMemo, useState } from "react";
import { SHOWCASE_HEADER } from "@/content/site-data";
import { SHOWCASE_GLYPH_DATA } from "@/content/glyph-field-data";
import {
  SHOWCASE_PROJECTS,
  PROFILE_SLIDES,
  type ShowcaseProject,
} from "@/content/showcase-data";
import { GlyphFieldBackdrop } from "@/components/webgl/GlyphFieldBackdrop";
import { AsciiImage } from "@/components/sections/AsciiImage";
import {
  SHOWCASE_CREDITS_ATTR,
  ShowcaseCreditsArea,
} from "@/components/sections/ShowcaseCreditsArea";
import { ProfileCarousel } from "@/components/sections/ProfileCarousel";
import { Panel } from "@/components/ui/Panel";
import { AnimatedText, TypingText } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  const creditAttrs = { [SHOWCASE_CREDITS_ATTR]: project.id };

  return (
    <a
      {...project.link}
      {...creditAttrs}
      className={cn(
        "group block focus-visible:outline-none",
        project.wide && "lg:col-span-2"
      )}
    >
      <div
        className="relative mb-12 w-full overflow-hidden"
        style={{ aspectRatio: project.ascii.aspect }}
      >
        <AsciiImage
          cells={project.ascii.cells}
          levels={project.ascii.levels}
          cols={project.ascii.cols}
          rows={project.ascii.rows}
          aspect={project.ascii.aspect}
          revealOnHover
          label={project.alt}
          className="absolute inset-0"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.ascii.src}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          style={{ objectPosition: `50% ${project.ascii.focusY * 100}%` }}
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-data-[active=true]:opacity-100 motion-reduce:transition-none"
        />
      </div>
      <h3 className="text-caption-20 font-mono uppercase">
        <AnimatedText>
          {project.number} / {project.title}
        </AnimatedText>
      </h3>
      <p className="text-body-20 mt-8 max-w-600 text-balance">
        <AnimatedText animationDelay={0.1}>{project.question}</AnimatedText>
      </p>
      <p className="text-caption-10 mt-8 font-mono text-white/55 uppercase">
        {project.dataNote}
      </p>
      <p className="sr-only">
        {project.status}. Umgesetzt mit {project.stack.join(", ")}.
      </p>
    </a>
  );
}

export function ShowcaseSection({ className }: { className?: string }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const entriesById = useMemo(
    () =>
      Object.fromEntries(SHOWCASE_PROJECTS.map((p) => [p.id, p])),
    []
  );

  const slides = useMemo(
    () =>
      PROFILE_SLIDES.map((item, idx) => ({
        key: item.key,
        label: item.name,
        content: (
          <Panel className="h-full">
            <figure className="group rounded-4 flex h-full min-h-300 flex-col justify-between gap-24 overflow-hidden bg-black p-24 ring-1 ring-white/10 lg:min-h-460 lg:gap-48 lg:p-48">
              <div>
                  <TypingText
                    lines={[[item.text]]}
                    charDelay={18}
                    chunkDelay={120}
                    lineDelay={200}
                    play={activeSlide === idx}
                    className="text-body-30 font-sans text-white"
                  />
              </div>
              <figcaption className="flex items-center gap-16">
                <div className="relative size-48 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15">
                  <AsciiImage
                    cells={item.ascii.cells}
                    levels={item.ascii.levels}
                    cols={item.ascii.cols}
                    rows={item.ascii.rows}
                    aspect={item.ascii.aspect}
                    revealOnHover
                    label={item.name}
                    className="absolute top-1/2 left-0 -translate-y-1/2"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.avatarSrc}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-250 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 group-data-[active=true]:opacity-100 motion-reduce:transition-none"
                  />
                </div>
                <div className="text-caption-10 min-w-0 flex-1 font-mono uppercase">
                  <p className="truncate text-white">
                    <AnimatedText>{item.name}</AnimatedText>
                  </p>
                  <p className="text-white/55">
                    <AnimatedText animationDelay={0.1}>{item.role}</AnimatedText>
                  </p>
                </div>
              </figcaption>
            </figure>
          </Panel>
        ),
      })),
    [activeSlide]
  );

  return (
    <div
      id="arbeitsproben"
      data-page-builder-section="showcaseSection"
      className={cn(
        "seam-room relative isolate overflow-x-clip bg-black py-72 text-white lg:py-160",
        className
      )}
    >
      <GlyphFieldBackdrop data={SHOWCASE_GLYPH_DATA} />

      <div className="px-16 lg:px-80">
        <div className="mb-80 flex flex-col gap-16">
          <h2 className="text-headline-10 font-medium text-balance">
            <AnimatedText>{SHOWCASE_HEADER.heading}</AnimatedText>
          </h2>
          <AnimatedText
            as="div"
            className="text-body-20 text-ghost-grey flex w-full max-w-600 flex-col gap-[1em]"
          >
            <div className="empty:h-lh" data-text="true">
              {SHOWCASE_HEADER.lead}
            </div>
          </AnimatedText>
        </div>

        <ShowcaseCreditsArea entries={entriesById}>
          <div className="grid grid-cols-1 gap-x-24 gap-y-32 lg:grid-cols-2 lg:gap-y-64">
            {SHOWCASE_PROJECTS.map((project) => (
              <ShowcaseCard key={project.id} project={project} />
            ))}
          </div>
        </ShowcaseCreditsArea>
      </div>

      <div id="profil" className="mt-144 scroll-mt-120 lg:mt-232">
        <h2 className="sr-only">Kurzprofil</h2>
        <ProfileCarousel slides={slides} onActiveChange={setActiveSlide} />
      </div>
    </div>
  );
}
