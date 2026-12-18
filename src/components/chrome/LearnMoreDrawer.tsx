"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { DRAWER_DATA } from "@/content/site-data";
import { IconButton } from "@/components/ui/SplitButton";
import { Panel } from "@/components/ui/Panel";
import { AnimatedText } from "@/components/motion/Reveal";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { scrollToTarget } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LINK_CLASS =
  "underline decoration-dashed decoration-from-font underline-offset-3";

function listSeparator(idx: number, count: number): string {
  if (idx === count - 1) return ".";
  return idx === count - 2 ? " und " : ", ";
}

function CaseLinks() {
  const links = DRAWER_DATA.caseLinks;
  return (
    <p>
      {DRAWER_DATA.caseLead}{" "}
      {links.map(({ label, ...link }, idx) => (
        <span key={label}>
          <a {...link} className={LINK_CLASS}>
            {label}
          </a>
          {listSeparator(idx, links.length)}
        </span>
      ))}
    </p>
  );
}

function Stations() {
  const { stations, socials, email, portraitSrc, portraitAlt } = DRAWER_DATA;
  return (
    <>
      <dl className="flex flex-col border-t border-black/15">
        {stations.map((station) => (
          <div
            key={station.period}
            className="grid gap-x-16 gap-y-4 border-b border-black/15 py-12 lg:grid-cols-[14ch_1fr]"
          >
            <dt className="text-dark-grey font-mono">{station.period}</dt>
            <dd>
              {station.role}
              <span className="text-dark-grey block">{station.place}</span>
            </dd>
          </div>
        ))}
      </dl>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={portraitSrc}
        alt={portraitAlt}
        width={1080}
        height={1080}
        loading="lazy"
        className="rounded-8 aspect-video w-full object-cover object-[50%_20%] grayscale"
      />
      <p>
        Du findest mich auf{" "}
        {socials.map((social, idx) => (
          <span key={social.href}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              {social.label}
            </a>
            {listSeparator(idx, socials.length)}
          </span>
        ))}{" "}
        Oder schreib mir an{" "}
        <a href={`mailto:${email}`} className={LINK_CLASS}>
          {email}
        </a>
        .
      </p>
    </>
  );
}

export function LearnMoreDrawer() {
  const [opened, setOpened] = useState(false);
  const titleId = useId();
  const lenis = useLenis();
  const reduced = Boolean(useReducedMotion());
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!opened) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpened(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [opened, lenis]);

  const jumpToSection = (id: string) => {
    const el = scrollContainerRef.current?.querySelector(
      `#${id}`
    ) as HTMLElement | null;
    if (el) {
      scrollToTarget(el, { immediate: reduced });
    }
  };

  return (
    <>
      <m.div
        data-site-chrome="true"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reduced ? 0 : 0.4,
          ease: EASE_OUT_QUINT,
          delay: 0.4,
        }}
        className="fixed right-8 bottom-8 z-4 lg:right-16 lg:bottom-16"
      >
        <IconButton
          label={DRAWER_DATA.buttonLabel}
          icon="+"
          variant="light"
          labelPosition="top"
          size="md"
          aria-haspopup="dialog"
          aria-expanded={opened}
          onClick={() => setOpened(true)}
        />
      </m.div>

      <AnimatePresence>
        {opened && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <m.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: reduced ? 0.01 : 0.25, ease: EASE_OUT_QUINT },
              }}
              exit={{
                opacity: 0,
                transition: { duration: reduced ? 0.01 : 0.16, ease: EASE_OUT_QUINT },
              }}
              onClick={() => setOpened(false)}
              className="bg-black-deep/60 fixed inset-0 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <m.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              initial={reduced ? { opacity: 1 } : { x: "100%" }}
              animate={{
                x: 0,
                opacity: 1,
                transition: { duration: reduced ? 0.01 : 0.4, ease: EASE_OUT_QUINT },
              }}
              exit={
                reduced
                  ? { opacity: 0, transition: { duration: 0.01 } }
                  : {
                      x: "100%",
                      transition: { duration: 0.22, ease: EASE_OUT_QUINT },
                    }
              }
              className="relative z-10 m-8 flex h-[calc(100svh-16px)] w-full max-w-[680px] lg:m-16 lg:h-[calc(100svh-32px)]"
            >
              <Panel
                tone="light"
                className="flex h-full w-full flex-col overflow-hidden text-black"
              >
                <div className="rounded-4 flex h-full flex-col overflow-hidden bg-off-white">
                  <div className="flex items-start justify-between gap-16 border-b border-black/15 px-20 py-20 lg:px-32 lg:py-24">
                    <div className="min-w-0">
                      <h2
                        id={titleId}
                        className="text-caption-20 font-mono font-medium uppercase"
                      >
                        {DRAWER_DATA.title}
                      </h2>
                      <p className="text-caption-10 text-dark-grey mt-4 font-mono uppercase">
                        {DRAWER_DATA.subTitle}
                      </p>
                    </div>
                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={() => setOpened(false)}
                      aria-label="Schließen"
                      className="rounded-4 flex size-32 shrink-0 cursor-pointer items-center justify-center bg-black font-mono text-white transition-[colors,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-black-deep active:scale-[0.97]"
                    >
                      ✕
                    </button>
                  </div>

                  <nav
                    aria-label="Abschnitte"
                    className="flex flex-wrap gap-x-16 gap-y-8 border-b border-black/15 px-20 py-12 font-mono text-ui uppercase lg:px-32"
                  >
                    {DRAWER_DATA.sections.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpToSection(item.id)}
                        className="text-dark-grey cursor-pointer transition-colors hover:text-black"
                      >
                        {item.label}
                      </button>
                    ))}
                  </nav>

                  <div
                    ref={scrollContainerRef}
                    data-lenis-prevent=""
                    className="flex-1 overflow-y-auto overscroll-contain px-20 py-32 lg:px-32 lg:py-40"
                  >
                    <div className="flex flex-col gap-48 divide-y divide-black/20">
                      {DRAWER_DATA.sections.map((section) => (
                        <section
                          key={section.id}
                          id={section.id}
                          className="flex flex-col gap-16 pb-64 last:pb-0"
                        >
                          <h3 className="text-caption-20 font-mono uppercase">
                            <AnimatedText>{section.label}</AnimatedText>
                          </h3>
                          <div className="text-body-10 flex w-full flex-col gap-[1em]">
                            {section.paragraphs.map((para) => (
                              <p key={para}>{para}</p>
                            ))}
                            {section.id === "arbeitsweise" && <CaseLinks />}
                            {section.id === "stationen" && <Stations />}
                          </div>
                        </section>
                      ))}
                    </div>
                  </div>
                </div>
              </Panel>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
