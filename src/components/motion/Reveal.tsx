"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { m, useInView, useScroll, useTransform } from "motion/react";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { cn, mergeRefs } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  animationDelay?: number;
  duration?: number;
  as?: "span" | "div" | "p";
  splitSelector?: string;
}

/**
 * Masked reveal for headings, body text, and structured blocks.
 * Falls back cleanly to static visibility under reduced motion.
 */
export function AnimatedText({
  children,
  className,
  animationDelay = 0,
  duration = 0.35,
  as = "span",
}: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();

  if (reduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = as === "div" ? m.div : as === "p" ? m.p : m.span;

  return (
    <MotionTag
      ref={ref as never}
      initial={{ opacity: 0, clipPath: "inset(0 0 18% 0)", y: "0.28em" }}
      animate={
        inView
          ? { opacity: 1, clipPath: "inset(0 0 0% 0)", y: "0em" }
          : undefined
      }
      transition={{
        duration,
        delay: animationDelay,
        ease: EASE_OUT_QUINT,
      }}
      className={cn(as === "span" ? "inline-block" : "", className)}
    >
      {children}
    </MotionTag>
  );
}

interface AnimatedContentProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  animationDelay?: number;
}

export function AnimatedContent({
  children,
  className,
  duration = 0.4,
  animationDelay = 0,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const [done, setDone] = useState(false);

  if (reduced) {
    return <div className={cn("block w-full", className)}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={cn("block w-full", !done && "overflow-hidden", className)}
    >
      <m.div
        initial={{ opacity: 0, y: "100%" }}
        animate={inView ? { opacity: 1, y: "0%" } : { opacity: 0, y: "100%" }}
        transition={{
          duration,
          delay: animationDelay,
          ease: EASE_OUT_QUINT,
        }}
        onAnimationComplete={() => {
          if (inView) setDone(true);
        }}
      >
        {children}
      </m.div>
    </div>
  );
}

interface InnerParallaxProps {
  children: ReactNode;
  overflow?: number | string | { DEFAULT?: number | string; lg?: number | string };
  direction?: "y" | "x";
  className?: string;
  style?: CSSProperties;
}

function formatOverflowValue(val: number | string | undefined, fallback = "0px") {
  if (val === undefined) return fallback;
  if (typeof val === "number") return `${val}px`;
  const trimmed = val.trim();
  return /^\d+(\.\d+)?$/.test(trimmed) ? `${trimmed}px` : trimmed;
}

export function InnerParallax({
  children,
  overflow = 24,
  direction = "y",
  className,
  style,
}: InnerParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const translateExpr = useTransform(
    scrollYProgress,
    (v) => `calc(var(--parallax-overflow) * ${2 * v - 1})`
  );

  const defaultOverflow =
    typeof overflow === "object"
      ? formatOverflowValue(overflow.DEFAULT, "16px")
      : formatOverflowValue(overflow, "16px");
  const lgOverflow =
    typeof overflow === "object"
      ? formatOverflowValue(overflow.lg, defaultOverflow)
      : defaultOverflow;

  const containerStyle = {
    "--parallax-overflow-DEFAULT": defaultOverflow,
    "--parallax-overflow-lg": lgOverflow,
    ...style,
  } as CSSProperties;

  const motionStyle = reduced
    ? undefined
    : direction === "x"
      ? {
          width: "calc(100% + (2 * var(--parallax-overflow)))",
          left: "calc(-1 * var(--parallax-overflow))",
          x: translateExpr,
        }
      : {
          height: "calc(100% + (2 * var(--parallax-overflow)))",
          top: "calc(-1 * var(--parallax-overflow))",
          y: translateExpr,
        };

  return (
    <div
      ref={mergeRefs(ref)}
      className={cn(
        "relative overflow-hidden",
        "[--parallax-overflow:var(--parallax-overflow-DEFAULT)] lg:[--parallax-overflow:var(--parallax-overflow-lg)]",
        className
      )}
      style={containerStyle}
    >
      <m.div style={motionStyle} className="absolute inset-0">
        {children}
      </m.div>
    </div>
  );
}

interface TypingTextProps {
  lines: string[][];
  charDelay?: number;
  chunkDelay?: number;
  lineDelay?: number;
  startDelay?: number;
  cursor?: boolean;
  play?: boolean;
  className?: string;
}

export function TypingText({
  lines,
  charDelay = 28,
  chunkDelay = 240,
  lineDelay = 420,
  startDelay = 0,
  cursor = true,
  play = true,
  className,
}: TypingTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ line: 0, chunk: 0, chars: 0 });
  const [done, setDone] = useState(false);

  const shouldRun = Boolean(play && inView);

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    if (!shouldRun) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    setPos({ line: 0, chunk: 0, chars: 0 });
    setDone(false);

    const wait = (ms: number, fn: () => void) => {
      timer = setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const step = (curr: { line: number; chunk: number; chars: number }) => {
      const chunks = lines[curr.line];
      if (!chunks) {
        setDone(true);
        return;
      }
      const word = chunks[curr.chunk];
      if (word === undefined) {
        wait(lineDelay, () => step({ line: curr.line + 1, chunk: 0, chars: 0 }));
        return;
      }
      setPos(curr);
      if (curr.chars < word.length) {
        wait(charDelay, () => step({ ...curr, chars: curr.chars + 1 }));
        return;
      }
      const isLastChunk = curr.chunk >= chunks.length - 1;
      const next = isLastChunk
        ? { line: curr.line + 1, chunk: 0, chars: 0 }
        : { line: curr.line, chunk: curr.chunk + 1, chars: 0 };
      wait(isLastChunk ? lineDelay : chunkDelay, () => step(next));
    };

    wait(startDelay, () => step({ line: 0, chunk: 0, chars: 0 }));

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [lines, charDelay, chunkDelay, lineDelay, startDelay, reduced, shouldRun]);

  const fullScreenReaderText = lines.map((l) => l.join(" ")).join(" ");

  return (
    <div ref={ref} className={className}>
      <span className="sr-only">{fullScreenReaderText}</span>
      <span aria-hidden="true" className="block whitespace-pre-wrap">
        {lines.map((chunks, lIdx) => {
          const lineStr = chunks.join(" ");
          if (done) {
            return (
              <span key={lIdx} className="block">
                {lineStr}
              </span>
            );
          }
          if (lIdx > pos.line) return null;
          if (lIdx < pos.line) {
            return (
              <span key={lIdx} className="block">
                {lineStr}
              </span>
            );
          }
          const completedBefore = chunks.slice(0, pos.chunk).join(" ");
          const currentPartial = chunks[pos.chunk]?.slice(0, pos.chars) ?? "";
          const shown = completedBefore
            ? `${completedBefore} ${currentPartial}`
            : currentPartial;
          return (
            <span key={lIdx} className="block">
              {shown}
              {cursor && (
                <span className="animate-cursor-blink ml-2 inline-block h-[1em] w-[0.55ch] bg-current align-text-bottom" />
              )}
            </span>
          );
        })}
        {done && cursor && (
          <span className="animate-cursor-blink ml-2 inline-block h-[1em] w-[0.55ch] bg-current align-text-bottom" />
        )}
      </span>
    </div>
  );
}

interface AnimatedDigitsProps {
  children: string | number;
  turn?: number;
  className?: string;
}

/**
 * Vertically slides characters into place when value or turn increments.
 */
export function AnimatedDigits({
  children,
  turn = 0,
  className,
}: AnimatedDigitsProps) {
  const reduced = Boolean(useReducedMotion());
  const text = String(children);
  const chars = Array.from(text);

  if (reduced) {
    return <span className={cn("inline-flex", className)}>{text}</span>;
  }

  return (
    <span className={cn("inline-flex", className)}>
      {chars.map((char, idx) => (
        <span
          key={idx}
          className="relative inline-grid overflow-y-clip"
          style={{ height: "1em", lineHeight: "1em" }}
        >
          <span className="invisible col-start-1 row-start-1">{char}</span>
          <m.span
            key={`${turn}-${idx}-${char}`}
            initial={turn > 0 ? { y: "100%" } : false}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.28,
              delay: idx * 0.025,
              ease: EASE_OUT_QUINT,
            }}
            className="col-start-1 row-start-1 block"
          >
            {char}
          </m.span>
        </span>
      ))}
    </span>
  );
}
