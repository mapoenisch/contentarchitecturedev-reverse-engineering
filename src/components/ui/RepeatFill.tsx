import { cn } from "@/lib/utils";

export const DASH_FILL = "-".repeat(96);
export const DOT_FILL = ".".repeat(96);
export const FILL_CLASS = "min-w-0 flex-1 overflow-hidden whitespace-nowrap";

/** Füllzeichen im Stil eines Nadeldruckers, für Screenreader unsichtbar. */
export function RepeatFill({ glyphs, className }: { glyphs: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-fill={glyphs}
      className={cn("text-current/35 before:content-[attr(data-fill)]", className)}
    />
  );
}
