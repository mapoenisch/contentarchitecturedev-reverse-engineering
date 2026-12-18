"use client";

import { Fragment, useMemo, useRef, useSyncExternalStore } from "react";
import { m, useScroll } from "motion/react";
import type { FunnelGroup, FunnelRow, ReceiptData } from "@/content/site-data";
import { AnimatedText } from "@/components/motion/Reveal";
import {
  DASH_FILL,
  DOT_FILL,
  FILL_CLASS,
  RepeatFill,
} from "@/components/ui/RepeatFill";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { useIsLg } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ReceiptDashBorder() {
  return (
    <div className="flex">
      <RepeatFill glyphs="+" />
      <RepeatFill glyphs={DASH_FILL} className={FILL_CLASS} />
      <RepeatFill glyphs="+" />
    </div>
  );
}

function ReceiptRow({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const Tag = children ? "p" : "div";
  return (
    <div className="flex">
      <RepeatFill glyphs="|" />
      <Tag
        className={cn(
          "flex min-w-0 flex-1 items-end gap-x-[1ch] px-[1ch] lg:px-[2ch]",
          className
        )}
      >
        {children}
      </Tag>
      <RepeatFill glyphs="|" />
    </div>
  );
}

const ODOMETER_DIGITS = Array.from({ length: 10 }, (_, idx) => idx);

function OdometerColumn({ digit, leading }: { digit: number; leading: boolean }) {
  return (
    <span
      className={cn(
        "relative block h-lh overflow-y-clip transition-opacity duration-280 ease-out motion-reduce:transition-none",
        leading && "opacity-12"
      )}
    >
      <span className="invisible">0</span>
      <m.span
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={{ duration: 0.28, ease: EASE_OUT_QUINT }}
        className="absolute inset-x-0 top-0 flex flex-col items-center"
      >
        {ODOMETER_DIGITS.map((num) => (
          <span
            key={num}
            data-odometer-glyph={num}
            className="block h-lh"
          />
        ))}
      </m.span>
    </span>
  );
}

function OdometerNumber({
  value,
  max,
  label,
  className,
}: {
  value: number;
  max: number;
  label: string;
  className?: string;
}) {
  const width = String(max).length;
  const scales = useMemo(
    () => Array.from({ length: width }, (_, idx) => 10 ** (width - idx - 1)),
    [width]
  );

  // Ab fünf Stellen trennt ein Punkt die Tausender, damit die Zahl lesbar bleibt.
  const grouped = width > 4;
  const span = 0.63 * width + (grouped ? 0.3 * Math.floor((width - 1) / 3) : 0);

  return (
    <div
      role="img"
      aria-label={label}
      className={cn("text-display-10 flex", className)}
      style={{
        fontSize: `min(var(--text-display-10), calc(100cqi / ${span.toFixed(2)}))`,
      }}
    >
      {scales.map((scale) => (
        <Fragment key={scale}>
          <OdometerColumn
            digit={Math.floor(value / scale) % 10}
            leading={scale > 1 && value < scale}
          />
          {grouped && scale > 1 && Math.log10(scale) % 3 === 0 && (
            <span className={cn("-mx-[0.02em]", value < scale && "opacity-12")}>.</span>
          )}
        </Fragment>
      ))}
    </div>
  );
}

interface LayoutItem extends FunnelRow {
  row: number;
}

interface LayoutGroup {
  key: string;
  label: string;
  note?: string;
  row: number;
  items: LayoutItem[];
}

function buildReceiptLayout(groups: FunnelGroup[]) {
  let cursor = 6;
  const mapped: LayoutGroup[] = groups.map((group) => {
    const groupRow = (cursor += 1);
    const items: LayoutItem[] = group.items.map((item) => ({
      ...item,
      row: (cursor += 1),
    }));
    cursor += 1;
    return {
      key: group.key,
      label: group.label,
      note: group.note,
      row: groupRow,
      items,
    };
  });
  return { groups: mapped, rows: cursor + 1 };
}

function AsciiReceipt({
  title,
  status,
  layout,
  activeRow,
}: {
  title: string;
  status: string;
  layout: { groups: LayoutGroup[]; rows: number };
  activeRow?: number;
}) {
  return (
    <div className="uppercase">
      <ReceiptDashBorder />
      <ReceiptRow />
      <ReceiptRow className="justify-between font-medium">
        <span>{title}</span>
        <span>{status}</span>
      </ReceiptRow>
      <ReceiptRow />
      <ReceiptDashBorder />
      <ReceiptRow />
      {layout.groups.map((group) => (
        <div key={group.key}>
          <ReceiptRow className="text-dark-grey justify-between">
            <span>{group.label}</span>
            {group.note ? <span>{group.note}</span> : null}
          </ReceiptRow>
          {group.items.map((item) => (
            <ReceiptRow
              key={item.key}
              className={cn(item.row === activeRow && "bg-black text-white")}
            >
              <span className="min-w-0">{item.label}</span>
              <RepeatFill
                glyphs={DOT_FILL}
                className={cn(FILL_CLASS, "min-w-[2ch]")}
              />
              <span className="whitespace-nowrap">{item.value}</span>
            </ReceiptRow>
          ))}
          <ReceiptRow />
        </div>
      ))}
      <ReceiptDashBorder />
    </div>
  );
}

interface FunnelSectionProps {
  data: ReceiptData;
  id?: string;
  /** Der Abschnitt wird aus der Hero-Spirale heraus aufgedeckt (nur Startseite). */
  diveArrival?: boolean;
}

export function FunnelSection({ data, id, diveArrival = false }: FunnelSectionProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());
  const isLg = useIsLg(false);
  const animateScroll = isLg && !reduced;

  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ["start start", "end start"],
  });

  const layout = useMemo(() => buildReceiptLayout(data.groups), [data.groups]);
  const allItems = useMemo(
    () => layout.groups.flatMap((g) => g.items),
    [layout.groups]
  );
  const countedItems = useMemo(
    () => allItems.filter((item) => item.count !== undefined),
    [allItems]
  );
  const maxCount = Math.max(...countedItems.map((item) => item.count ?? 0));

  const visibleRowCount = useSyncExternalStore(
    (cb) => scrollYProgress.on("change", cb),
    () => Math.max(5, Math.floor(scrollYProgress.get() * layout.rows)),
    () => layout.rows
  );

  const clampedRow = animateScroll ? visibleRowCount : layout.rows;
  const visibleItems = allItems.filter((item) => item.row <= clampedRow);
  const currentItem = countedItems.filter((item) => item.row <= clampedRow).at(-1);
  const activeRow =
    clampedRow < layout.rows ? visibleItems.at(-1)?.row : undefined;

  return (
    <div
      data-page-builder-section="funnelSection"
      id={id}
      data-dive-arrival={diveArrival || undefined}
      data-minimap-presence={diveArrival ? "funnel" : undefined}
      className="bg-off-white px-16 text-black lg:px-80"
    >
      <div
        data-minimap-pin="true"
        style={
          {
            "--rows": layout.rows,
            "--lead-rows": 5,
            "--pace": 3,
          } as React.CSSProperties
        }
        className="lg-tall:py-(--pin) lg-tall:[--pin:max(calc((100svh-var(--rows)*var(--row))/2),var(--clear))] lg-tall:[--row:min(calc(var(--text-body-10)*1.6),calc((100svh-var(--clear)-(--spacing(40)))/var(--rows)))] isolate flex flex-col py-72 [--clear:--spacing(100)] [--row:calc(var(--text-body-10)*1.6)] [--top:--spacing(160)] lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-16 lg:py-160"
      >
        <div
          data-minimap-pin="true"
          data-dive-scale="true"
          className="lg-tall:top-(--pin) lg-tall:h-[calc(var(--rows)*var(--row))] lg-tall:origin-[calc(120%+11.2px)_50%] lg-tall:justify-center contents lg:top-120 lg:col-span-5 lg:flex lg:origin-[calc(120%+11.2px)_calc(50svh-var(--top))] lg:flex-col lg:gap-96 lg:motion-safe:sticky"
        >
          <div className="relative z-2 flex flex-col gap-24">
            <h2 className="text-headline-10 font-medium text-balance">
              <AnimatedText>{data.heading}</AnimatedText>
            </h2>
            <AnimatedText
              as="div"
              animationDelay={0.1}
              className="text-body-20 text-dark-grey flex w-full max-w-440 flex-col gap-[1em]"
            >
              <div className="empty:h-lh" data-text="true">
                {data.description}
              </div>
            </AnimatedText>
          </div>

          <div
            data-minimap-pin="true"
            className="@container bg-off-white top-0 z-1 -mt-48 flex flex-col gap-24 pt-96 pb-24 motion-safe:sticky lg:static lg:mt-0 lg:bg-transparent lg:p-0"
          >
            <OdometerNumber
              value={currentItem?.count ?? 0}
              max={maxCount}
              label={data.counterLabel}
              className="-ml-8 lg:-ml-12"
            />
            <div className="text-caption-20 flex flex-wrap items-center gap-12 font-mono uppercase">
              <span className="min-w-[9ch]">
                {currentItem?.label ?? data.startLabel}
              </span>
              <span className="rounded-4 text-caption-10 inline-flex w-fit min-w-0 shrink-0 items-center gap-6 bg-current/10 px-6 py-4 font-mono leading-none tracking-wide whitespace-nowrap uppercase">
                {data.captionBadge}
              </span>
            </div>
          </div>
        </div>

        <m.div
          style={
            animateScroll
              ? ({ "--p": scrollYProgress } as unknown as React.CSSProperties)
              : undefined
          }
          className="text-body-10 lg-tall:text-[calc(var(--row)/1.6)] relative mt-32 font-mono leading-[1.6] [--q:max(var(--p,1),calc(var(--lead-rows)/var(--rows)))] lg:col-span-6 lg:col-start-7 lg:mt-0"
        >
          <div
            ref={triggerRef}
            aria-hidden="true"
            className="lg-tall:-top-[(var(--pin)+var(--lead-rows)*var(--row)*var(--pace))] lg-tall:h-[calc(var(--rows)*var(--row)*var(--pace))] pointer-events-none absolute inset-x-0 top-[-80svh] h-full"
          />

          <div
            data-minimap-pin="true"
            data-dive-scale="true"
            className="lg-tall:top-(--pin) lg-tall:origin-[-8px_50%] lg-tall:motion-safe:sticky lg:origin-[-8px_calc(50svh-var(--top))]"
          >
            <div className="relative w-[round(down,100%,1ch)] lg:mx-auto lg:max-w-[56ch]">
              <div className="lg-tall:translate-y-[calc((1-var(--q))*100%)] [clip-path:inset(0_0_calc((1-var(--q))*100%)_0)]">
                <AsciiReceipt
                  title={data.receiptTitle}
                  status={data.receiptStatus}
                  layout={layout}
                  activeRow={activeRow}
                />
              </div>

              <div
                aria-hidden="true"
                className="lg-tall:top-full pointer-events-none absolute inset-x-[-1ch] top-[calc(var(--q)*100%)] h-2 bg-black opacity-[clamp(0,calc((1-var(--q))*20),1)] [--sweep:mod(calc(var(--q)*var(--rows)),2)]"
              >
                <span className="absolute -top-3 left-[calc(1ch+max(var(--sweep)-1,1-var(--sweep))*(100%-5ch))] h-8 w-[3ch] bg-black" />
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="lg-tall:h-[calc((var(--rows)-var(--lead-rows))*var(--row)*var(--pace)+(--spacing(160)))] lg-tall:motion-safe:block hidden"
          />
        </m.div>
      </div>
    </div>
  );
}
