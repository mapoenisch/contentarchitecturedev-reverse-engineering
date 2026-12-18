"use client";

import { useState, type ReactNode } from "react";
import { m } from "motion/react";
import { CONTACT_DATA, type ContactOption } from "@/content/site-data";
import { AnimatedDigits, AnimatedText } from "@/components/motion/Reveal";
import { SplitButton } from "@/components/ui/SplitButton";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SWAP_VARIANTS = {
  rest: { y: "0%" },
  in: { y: ["100%", "0%"] },
  out: { y: "-100%" },
};

function displayFontSize(text: string): string {
  return `min(var(--text-display-10), calc(100cqi / ${(0.62 * text.length).toFixed(2)}))`;
}

function PortraitBadge({ src, className }: { src: string; className?: string }) {
  const reduced = Boolean(useReducedMotion());

  return (
    <m.div
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, x: -12, scale: 0.7 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT_QUINT }}
      className={cn("shrink-0", className)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        className="bg-mid-grey ring-off-white size-32 shrink-0 rounded-full object-cover ring-2 outline -outline-offset-1 outline-black/15 grayscale transition-[filter] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 motion-reduce:transition-none"
      />
    </m.div>
  );
}

function TicketRow({
  number,
  children,
}: {
  number: number;
  children: ReactNode;
}) {
  const label = String(number).padStart(2, "0");
  return (
    <li
      className="flex items-baseline gap-12 border-b border-white/12 py-12 lg:gap-16"
    >
      <span aria-hidden="true" className="text-white/40 tabular-nums">
        {label}
      </span>
      <div className="text-ghost-grey min-w-0 flex-1">{children}</div>
    </li>
  );
}

function SwappingSlot({
  items,
  selectedKey,
  swapped,
  delay = 0,
}: {
  items: { key: string; node: ReactNode }[];
  selectedKey: string;
  swapped: boolean;
  delay?: number;
}) {
  const reduced = Boolean(useReducedMotion());
  const stateName = swapped ? "in" : "rest";

  return (
    <div className="grid overflow-clip">
      {items.map((item) => {
        const isSelected = item.key === selectedKey;
        return (
          <m.div
            key={item.key}
            inert={!isSelected}
            variants={SWAP_VARIANTS}
            initial={false}
            animate={isSelected ? stateName : "out"}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.28, delay, ease: EASE_OUT_QUINT }
            }
            className="col-start-1 row-start-1"
          >
            {item.node}
          </m.div>
        );
      })}
    </div>
  );
}

function ContactTicket() {
  const reduced = Boolean(useReducedMotion());
  const options: ContactOption[] = CONTACT_DATA.options;
  const [state, setState] = useState({ key: options[0].key, swaps: 0 });

  const selected = options.find((o) => o.key === state.key) ?? options[0];
  const swapped = state.swaps > 0;
  const { left, right, ...actionLink } = selected.action;

  return (
    <div className="flex flex-col gap-16 lg:gap-24">
      <div className="grid text-white [--notch:--spacing(12)] lg:grid-cols-2 lg:[--notch:--spacing(14)] xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="ticket-notches rounded-t-12 lg:rounded-l-12 flex bg-black px-20 pt-20 pb-24 [--notch-a:0_100%] [--notch-b:100%_100%] lg:rounded-tr-none lg:p-40 lg:[--notch-a:100%_0]">
          <div className="@container flex min-w-0 flex-1 flex-col justify-between gap-32 lg:gap-56">
            <span className="text-body-10 font-mono uppercase">
              {CONTACT_DATA.caption}
            </span>

            <div className="flex flex-col gap-12 lg:gap-20">
              <div className="flex items-center gap-12">
                <span className="text-headline-10 font-medium text-white/50">
                  {selected.kicker}
                </span>
                <span className="rounded-4 text-caption-10 inline-flex w-fit min-w-0 shrink-0 items-center gap-6 bg-current/10 px-6 py-4 font-mono leading-none tracking-wide whitespace-nowrap uppercase">
                  {selected.badge}
                </span>
              </div>

              <span
                className="text-display-10 ml-[-0.055em] flex h-lh items-center"
                style={{ fontSize: displayFontSize(selected.display) }}
              >
                <AnimatedDigits turn={state.swaps}>
                  {selected.display}
                </AnimatedDigits>
              </span>
            </div>
          </div>
        </div>

        <div className="ticket-notches rounded-b-12 lg:rounded-r-12 relative -mt-px flex flex-col justify-between gap-24 bg-black px-20 pt-12 pb-20 [--notch-a:0_1px] [--notch-b:100%_1px] lg:mt-0 lg:-ml-px lg:gap-40 lg:rounded-bl-none lg:p-40 lg:[--notch-a:1px_0] lg:[--notch-b:1px_100%]">
          <span
            aria-hidden="true"
            className="absolute inset-x-24 top-0 h-px bg-[repeating-linear-gradient(90deg,currentColor_0_5px,transparent_5px_10px)] text-white/40 lg:inset-x-auto lg:inset-y-24 lg:left-0 lg:h-auto lg:w-px lg:bg-[repeating-linear-gradient(currentColor_0_5px,transparent_5px_10px)]"
          />

          <ul className="text-body-10 border-white/12 font-mono uppercase lg:border-t">
            <TicketRow number={1}>
              <SwappingSlot
                items={options.map((o) => ({ key: o.key, node: o.highlight }))}
                selectedKey={selected.key}
                swapped={swapped}
              />
            </TicketRow>
            {CONTACT_DATA.directLinks.map(({ key, label, ...link }, idx) => (
              <TicketRow key={key} number={idx + 2}>
                <a
                  {...link}
                  className="wrap-anywhere underline decoration-white/40 decoration-dashed decoration-from-font underline-offset-3 transition-colors hover:text-white"
                >
                  {label}
                </a>
              </TicketRow>
            ))}
          </ul>

          <div className="flex flex-col gap-12 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-16">
            <fieldset className="rounded-8 text-body-10 relative isolate flex p-4 font-mono outline -outline-offset-1 outline-white/25">
              <legend className="sr-only">{CONTACT_DATA.switchLabel}</legend>
              {options.map((option) => {
                const active = option.key === selected.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      if (!active) {
                        setState((prev) => ({
                          key: option.key,
                          swaps: prev.swaps + 1,
                        }));
                      }
                    }}
                    className={cn(
                      "rounded-4 relative flex h-40 flex-1 cursor-pointer items-center justify-center px-8 uppercase lg:px-16 transition-[colors,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] lg:flex-none",
                      active
                        ? "text-black"
                        : "text-ghost-grey hover:text-white"
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="contact-option-highlight"
                        aria-hidden="true"
                        className="rounded-4 bg-off-white absolute inset-0"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 550,
                                damping: 45,
                                mass: 1,
                              }
                        }
                      />
                    )}
                    <span className="relative">{option.name}</span>
                  </button>
                );
              })}
            </fieldset>

            <div className="flex">
              <SplitButton
                variant="light"
                leftText={left}
                rightText={right}
                showPulseDot
                {...actionLink}
                className="w-full lg:w-fit [&>[data-text]~[data-text]]:grow [&>[data-text]~[data-text]]:justify-center"
              />
            </div>
          </div>

        </div>
      </div>

      <div className="text-dark-grey text-ui flex max-w-440 flex-col font-mono">
        <SwappingSlot
          items={options.map((o) => ({ key: o.key, node: <p>{o.note}</p> }))}
          selectedKey={selected.key}
          swapped={swapped}
          delay={0.08}
        />
        <p className="mt-[1em]">
          <a
            href={CONTACT_DATA.imprint.href}
            target={CONTACT_DATA.imprint.target}
            rel={CONTACT_DATA.imprint.rel}
            className="underline decoration-dashed decoration-from-font underline-offset-3"
          >
            {CONTACT_DATA.imprint.label}
          </a>
        </p>
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <div
      id="kontakt"
      data-page-builder-section="contactSection"
      className="bg-off-white px-16 py-72 text-black lg:px-80 lg:py-160"
    >
      <div className="flex flex-col gap-40 lg:gap-64">
        <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-32">
          <h2 className="text-headline-10 font-medium text-balance whitespace-pre-line">
            <AnimatedText>{CONTACT_DATA.heading}</AnimatedText>
          </h2>

          <div className="group flex items-center gap-12">
            <PortraitBadge src={CONTACT_DATA.portrait.src} />
            <p className="text-caption-10 text-dark-grey font-mono uppercase">
              <AnimatedText animationDelay={0.2}>
                {CONTACT_DATA.portrait.label}
              </AnimatedText>
            </p>
          </div>
        </div>

        <ContactTicket />
      </div>
    </div>
  );
}
