"use client";

import { m } from "motion/react";
import type { CaseFunnelStep } from "@/content/case-data";
import { DOT_FILL, RepeatFill } from "@/components/ui/RepeatFill";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const BAR_FILL = "#".repeat(96);

/** Funnel als gedruckte Balken. Die Testphase ist wie die aktive Zeile des Belegs hervorgehoben. */
export function FunnelBars({ steps }: { steps: CaseFunnelStep[] }) {
  const reduced = Boolean(useReducedMotion());

  return (
    <ol className="leading-[1.6]">
      {steps.map((step, idx) => (
        <li
          key={step.stage}
          className={cn(
            "grid grid-cols-[1fr_7ch_9ch] gap-x-[1ch] px-[1ch] py-6 lg:grid-cols-[14ch_1fr_7ch_9ch]",
            step.highlight && "mt-[1.6em] bg-black text-white"
          )}
        >
          <span>{step.stage}</span>
          {/* Der Auslöser sitzt am Elternelement: Ein ganz weggeschnittener Balken gilt nie als sichtbar. */}
          <m.span
            aria-hidden="true"
            initial={reduced ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 1 }}
            className="relative order-last col-span-3 h-[1.6em] overflow-hidden whitespace-nowrap lg:order-none lg:col-span-1"
          >
            <RepeatFill glyphs={DOT_FILL} />
            <m.span
              className={cn(
                "absolute inset-y-0 left-0 overflow-hidden",
                step.highlight ? "bg-black" : "bg-off-white"
              )}
              style={{ width: `max(1ch, round(down, ${(step.share * 100).toFixed(1)}%, 1ch))` }}
              variants={{
                hidden: { clipPath: "inset(0 100% 0 0)" },
                shown: { clipPath: "inset(0 0% 0 0)" },
              }}
              transition={{
                duration: reduced ? 0 : 0.6,
                delay: reduced ? 0 : idx * 0.06,
                ease: EASE_OUT_QUINT,
              }}
            >
              {BAR_FILL}
            </m.span>
          </m.span>
          <span className="text-right font-medium">{step.value}</span>
          <span className={cn("text-right", step.highlight ? "text-white/70" : "text-dark-grey")}>
            {step.rate}
          </span>
        </li>
      ))}
    </ol>
  );
}
