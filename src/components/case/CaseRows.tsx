import type { ReactNode } from "react";
import { AnimatedText } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/** Überschrift links, Inhalt rechts im 12-Spalten-Raster der Startseite. */
export function CaseSplit({
  heading,
  aside,
  children,
  className,
}: {
  heading: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-x-16 gap-y-40 px-16 lg:grid-cols-12 lg:px-80",
        className
      )}
    >
      <div className="lg:col-span-5">
        <div className="flex flex-col gap-24 lg:sticky lg:top-120">
          <h2 className="text-headline-10 font-medium text-balance hyphens-auto">
            <AnimatedText>{heading}</AnimatedText>
          </h2>
          {aside}
        </div>
      </div>
      <div className="min-w-0 lg:col-span-6 lg:col-start-7">{children}</div>
    </div>
  );
}

/** Titel und Erläuterung in Zeilen, getrennt durch die gestrichelte Linie des Tickets. */
export function EntryRows({
  items,
  tone,
}: {
  items: { title: string; text: string }[];
  tone: "dark" | "light";
}) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.title}
          className={cn(
            "grid grid-cols-1 gap-x-16 gap-y-12 border-t border-dashed py-24 lg:grid-cols-12 lg:py-32",
            tone === "dark" ? "border-white/25" : "border-black/25"
          )}
        >
          <h3 className="text-body-30 font-medium text-balance hyphens-auto lg:col-span-5">
            <AnimatedText>{item.title}</AnimatedText>
          </h3>
          <AnimatedText
            as="p"
            animationDelay={0.1}
            className={cn(
              "text-body-20 max-w-640 lg:col-span-6 lg:col-start-7",
              tone === "dark" ? "text-ghost-grey" : "text-dark-grey"
            )}
          >
            {item.text}
          </AnimatedText>
        </li>
      ))}
    </ul>
  );
}

export function MarkedList({ items }: { items: string[] }) {
  return (
    <ul className="text-body-20 flex flex-col gap-16">
      {items.map((item) => (
        <li key={item} className="flex gap-[1ch]">
          <span aria-hidden="true" className="text-dark-grey font-mono">
            +
          </span>
          <AnimatedText as="p" className="max-w-640 min-w-0">
            {item}
          </AnimatedText>
        </li>
      ))}
    </ul>
  );
}
