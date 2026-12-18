import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export const ODOMETER_TRIGGER_CLASS =
  "[--odometer-progress:0] motion-safe:hover:[--odometer-progress:1]";

const GLYPH_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function buildRollGlyphs(char: string, index: number, steps = 4): string[] {
  const glyphs = [char];
  let seed = 2166136261 ^ char.charCodeAt(0) ^ (index + 1) * 16777619;
  for (let i = 0; i < steps; i++) {
    seed = Math.imul(seed, 16777619) ^ (i + 1);
    glyphs.push(GLYPH_POOL[(seed >>> 0) % GLYPH_POOL.length]);
  }
  glyphs.push(char);
  return glyphs;
}

interface OdometerTextProps {
  text: string;
  className?: string;
}

/**
 * Deterministic hover character odometer matching live bundle module 660445.
 */
export function OdometerText({ text, className }: OdometerTextProps) {
  let glyphOffset = 0;

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={cn("flex items-center", className)}>
        {Array.from(text).map((char, idx) => {
          if (/\s/.test(char)) {
            return (
              <span key={`${idx}-space`} aria-hidden="true">
                {"\u00A0"}
              </span>
            );
          }

          const delayMs = glyphOffset * 28;
          glyphOffset += 1;
          const glyphs = buildRollGlyphs(char, idx);

          const trackStyle: CSSProperties = {
            transform: "translateY(calc(var(--odometer-progress, 0) * -5em))",
            transitionDuration: "520ms",
            transitionDelay: `calc(var(--odometer-progress, 0) * ${delayMs}ms)`,
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
          };

          return (
            <span
              key={`${idx}-${char}`}
              aria-hidden="true"
              className="relative inline-block overflow-hidden align-baseline"
              style={{ height: "1em", lineHeight: "1em" }}
            >
              <span className="invisible">{char}</span>
              <span
                className="motion-safe:transition-transform absolute inset-x-0 top-0 flex flex-col"
                style={trackStyle}
              >
                {glyphs.map((glyph, stepIdx) => (
                  <span
                    key={`${stepIdx}-${glyph}`}
                    data-odometer-glyph={glyph}
                    className="block"
                    style={{ height: "1em", lineHeight: "1em" }}
                  />
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
