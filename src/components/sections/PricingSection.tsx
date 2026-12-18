"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PRICING_DATA, type PricingEdition } from "@/content/site-data";
import { AnimatedDigits, AnimatedText } from "@/components/motion/Reveal";
import { SplitButton } from "@/components/ui/SplitButton";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { cn } from "@/lib/utils";

const SWAP_VARIANTS = {
  rest: { y: "0%" },
  in: { y: ["100%", "0%"] },
  out: { y: "-100%" },
};

function displayFontSizeForPrice(text: string): string {
  return `min(var(--text-display-10), calc(100cqi / ${(0.62 * text.length).toFixed(2)}))`;
}

function GithubAvatarStack({
  avatars,
  className,
}: {
  avatars: typeof PRICING_DATA.avatars;
  className?: string;
}) {
  const reduced = Boolean(useReducedMotion());

  if (avatars.length === 0) return null;

  return (
    <m.div
      aria-hidden="true"
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: {},
        visible: {
          transition: reduced ? {} : { staggerChildren: 0.07 },
        },
      }}
      className={cn("flex shrink-0 items-center", className)}
    >
      {avatars.map((avatar, idx) => (
        <m.div
          key={avatar.handle}
          variants={{
            hidden: reduced ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: -12, scale: 0.7 },
            visible: {
              opacity: 1,
              x: 0,
              scale: 1,
              transition: reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_OUT_QUINT },
            },
          }}
          style={{ zIndex: avatars.length - idx }}
          className={cn("relative", idx > 0 && "-ml-10")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar.src}
            alt=""
            width={32}
            height={32}
            loading="lazy"
            decoding="async"
            className="bg-mid-grey ring-off-white size-32 shrink-0 rounded-full object-cover ring-2 outline -outline-offset-1 outline-black/15 grayscale transition-[filter] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:grayscale-0 motion-reduce:transition-none"
          />
        </m.div>
      ))}
    </m.div>
  );
}

function TicketRow({
  number,
  hidden = false,
  children,
}: {
  number: number;
  hidden?: boolean;
  children: ReactNode;
}) {
  const label = String(number).padStart(2, "0");
  return (
    <li
      hidden={hidden}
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

function EditionTicket() {
  const reduced = Boolean(useReducedMotion());
  const editions = PRICING_DATA.editions;
  const [state, setState] = useState<{
    key: PricingEdition["key"];
    swaps: number;
  }>({
    key: editions[0].key,
    swaps: 0,
  });
  const [notice, setNotice] = useState<string | null>(null);

  const selected = editions.find((e) => e.key === state.key) ?? editions[0];
  const priceText = selected.offer.discountedPriceLabel;

  const editionSpecificSlots = Array.from(
    { length: Math.max(...editions.map((e) => e.rows.length)) },
    (_, rowIdx) =>
      editions.flatMap((ed) => {
        const row = ed.rows[rowIdx];
        return row ? [{ key: ed.key, rowKey: row.key, node: row.value }] : [];
      })
  );

  const noteItems = editions.map((ed) => ({
    key: ed.key,
    node: <p>{ed.note}</p>,
  }));

  return (
    <div className="flex flex-col gap-16 lg:gap-24">
      <div className="grid text-white [--notch:--spacing(12)] lg:grid-cols-2 lg:[--notch:--spacing(14)] xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="ticket-notches rounded-t-12 lg:rounded-l-12 flex bg-black px-20 pt-20 pb-24 [--notch-a:0_100%] [--notch-b:100%_100%] lg:rounded-tr-none lg:p-40 lg:[--notch-a:100%_0]">
          <div className="@container flex min-w-0 flex-1 flex-col justify-between gap-32 lg:gap-56">
            <span className="text-body-10 font-mono uppercase">
              {PRICING_DATA.caption}
            </span>

            <div className="flex flex-col gap-12 lg:gap-20">
              <div className="flex items-center gap-12">
                <s className="text-headline-10 font-medium text-white/50 decoration-2">
                  <span className="sr-only">Was </span>
                  {selected.offer.listPriceLabel}
                </s>
                <span className="rounded-4 text-caption-10 inline-flex w-fit min-w-0 shrink-0 items-center gap-6 bg-current/10 px-6 py-4 font-mono leading-none tracking-wide whitespace-nowrap uppercase">
                  Save {selected.offer.savingsLabel}
                </span>
              </div>

              <span
                className="text-display-10 ml-[-0.055em] flex h-lh items-center"
                style={{ fontSize: displayFontSizeForPrice(priceText) }}
              >
                <AnimatedDigits turn={state.swaps}>
                  {priceText}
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
            {editionSpecificSlots.map((slotItems, idx) => (
              <TicketRow
                key={slotItems[0]?.rowKey ?? idx}
                number={idx + 1}
                hidden={idx >= selected.rows.length}
              >
                <SwappingSlot
                  items={slotItems}
                  selectedKey={selected.key}
                  swapped={state.swaps > 0}
                />
              </TicketRow>
            ))}
            {PRICING_DATA.sharedRows.map((row, idx) => (
              <TicketRow
                key={row.key}
                number={selected.rows.length + idx + 1}
              >
                {row.value}
              </TicketRow>
            ))}
          </ul>

          <div className="flex flex-col gap-12 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-16">
            <fieldset className="rounded-8 text-body-10 relative isolate flex p-4 font-mono outline -outline-offset-1 outline-white/25">
              <legend className="sr-only">Edition</legend>
              {editions.map((ed) => {
                const active = ed.key === selected.key;
                return (
                  <button
                    key={ed.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      if (!active) {
                        setNotice(null);
                        setState((prev) => ({
                          key: ed.key,
                          swaps: prev.swaps + 1,
                        }));
                      }
                    }}
                    className={cn(
                      "rounded-4 relative flex h-40 flex-1 cursor-pointer items-center justify-center px-20 uppercase transition-[colors,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] lg:flex-none",
                      active
                        ? "text-black"
                        : "text-ghost-grey hover:text-white"
                    )}
                  >
                    {active && (
                      <m.span
                        layoutId="pricing-edition-highlight"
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
                    <span className="relative">{ed.name}</span>
                  </button>
                );
              })}
            </fieldset>

            <div className="flex">
              <SplitButton
                variant="light"
                leftText="Get"
                rightText="access"
                showPulseDot
                onClick={() =>
                  setNotice(
                    `${selected.name} Edition (${priceText}) selected — checkout flow is excluded in this frontend reference.`
                  )
                }
                className="w-full lg:w-fit [&>[data-text]~[data-text]]:grow [&>[data-text]~[data-text]]:justify-center"
              />
            </div>
          </div>

          <AnimatePresence>
            {notice && (
              <m.p
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_QUINT }}
                className="rounded-4 border border-white/15 bg-white/5 px-12 py-8 font-mono text-caption-10 text-ghost-grey"
              >
                {notice}
              </m.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="text-dark-grey text-ui flex max-w-440 flex-col font-mono">
        <SwappingSlot
          items={noteItems}
          selectedKey={selected.key}
          swapped={state.swaps > 0}
          delay={0.08}
        />
        <div className="flex w-full flex-col gap-[1em]">
          <div className="empty:h-lh" data-text="true">
            Sales are final. Student, or already own one edition?{" "}
            <a
              href={`mailto:${PRICING_DATA.sharedNoteEmail}`}
              className="underline decoration-dashed decoration-from-font underline-offset-3"
            >
              Email me
            </a>{" "}
            for a code.
          </div>
        </div>
      </div>
    </div>
  );
}

export function PricingSection() {
  return (
    <div
      id="pricing"
      data-page-builder-section="pricingSection"
      className="bg-off-white px-16 py-72 text-black lg:px-80 lg:py-160"
    >
      <div className="flex flex-col gap-40 lg:gap-64">
        <div className="flex flex-col gap-24 lg:flex-row lg:items-end lg:justify-between lg:gap-32">
          <h2 className="text-headline-10 font-medium text-balance whitespace-pre-line">
            <AnimatedText>{PRICING_DATA.heading}</AnimatedText>
          </h2>

          <div className="group flex items-center gap-12">
            <GithubAvatarStack avatars={PRICING_DATA.avatars} />
            <p className="text-caption-10 text-dark-grey font-mono uppercase">
              <AnimatedText animationDelay={0.2}>
                {PRICING_DATA.trustedLabel}
              </AnimatedText>
            </p>
          </div>
        </div>

        <EditionTicket />
      </div>
    </div>
  );
}
