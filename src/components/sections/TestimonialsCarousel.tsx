"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatedDigits } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

interface SlideItem {
  key: string;
  label: string;
  content: ReactNode;
}

const NAV_BTN_CLASS =
  "flex size-44 cursor-pointer items-center justify-center font-mono text-body-20 text-white/50 leading-none transition-[colors,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-white active:scale-[0.97] disabled:pointer-events-none disabled:text-white/15";

export function TestimonialsCarousel({
  slides,
  activeIndex,
  onActiveChange,
}: {
  slides: SlideItem[];
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
}) {
  const trackId = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const targetIndexRef = useRef<number | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [pendingIndex, setPendingIndex] = useState<number | null>(null);
  const count = slides.length;

  const currentIndex = pendingIndex ?? scrollIndex;

  useEffect(() => {
    onActiveChange?.(currentIndex);
  }, [currentIndex, onActiveChange]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const syncNearest = () => {
      rafId = 0;
      const items = track.querySelectorAll("[data-blossom-slide]");
      if (!items.length) return;
      const center = track.getBoundingClientRect().left + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      items.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setScrollIndex(bestIdx);
    };

    const scheduleSync = () => {
      if (!rafId) rafId = requestAnimationFrame(syncNearest);
    };

    syncNearest();
    track.addEventListener("scroll", scheduleSync, { passive: true });
    const ro = new ResizeObserver(scheduleSync);
    ro.observe(track);

    return () => {
      cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", scheduleSync);
      ro.disconnect();
    };
  }, [trackId]);

  useEffect(() => {
    if (targetIndexRef.current !== null && scrollIndex === targetIndexRef.current) {
      targetIndexRef.current = null;
      setPendingIndex(null);
    }
  }, [scrollIndex]);

  const stepTo = useCallback(
    (delta: number) => {
      const base = targetIndexRef.current ?? scrollIndex;
      const next = Math.min(Math.max(base + delta, 0), count - 1);
      if (next === base) return;
      const slideEl = trackRef.current?.querySelectorAll(
        "[data-blossom-slide]"
      )[next];
      targetIndexRef.current = next;
      setPendingIndex(next);
      slideEl?.scrollIntoView({
        block: "nearest",
        inline: "center",
        behavior: "smooth",
      });
    },
    [scrollIndex, count]
  );

  useEffect(() => {
    if (activeIndex !== undefined && activeIndex !== currentIndex) {
      stepTo(activeIndex - currentIndex);
    }
  }, [activeIndex, currentIndex, stepTo]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepTo(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepTo(1);
        }
      }}
      className="[--carousel-gutter:--spacing(16)] [--carousel-slide:90%] md:[--carousel-slide:55%] lg:[--carousel-gutter:--spacing(80)]"
    >
      <div
        ref={trackRef}
        id={trackId}
        onPointerDown={() => {
          targetIndexRef.current = null;
          setPendingIndex(null);
        }}
        className="scrollbar-invisible flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto scroll-smooth motion-reduce:scroll-auto lg:gap-16"
      >
        {slides.map((slide, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === count - 1;
          return (
            <div
              key={slide.key}
              data-blossom-slide="true"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${count}: ${slide.label}`}
              className={cn(
                "min-w-0 shrink-0 grow-0 snap-center",
                isFirst || isLast
                  ? "basis-[calc(var(--carousel-slide)+var(--carousel-gutter))]"
                  : "basis-(--carousel-slide)",
                isFirst && "pl-(--carousel-gutter)",
                isLast && "pr-(--carousel-gutter)"
              )}
            >
              {slide.content}
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-48 flex items-center justify-center gap-16 lg:mt-64">
          <button
            type="button"
            aria-label="Previous slide"
            aria-controls={trackId}
            onClick={() => stepTo(-1)}
            disabled={currentIndex === 0}
            className={NAV_BTN_CLASS}
          >
            <span aria-hidden="true">[&lt;]</span>
          </button>
          <p className="text-caption-10 text-ghost-grey min-w-56 text-center font-mono tabular-nums">
            <AnimatedDigits turn={currentIndex} className="text-white">
              {String(currentIndex + 1).padStart(2, "0")}
            </AnimatedDigits>
            <span className="px-4 text-white/30">/</span>
            {String(count).padStart(2, "0")}
          </p>
          <button
            type="button"
            aria-label="Next slide"
            aria-controls={trackId}
            onClick={() => stepTo(1)}
            disabled={currentIndex === count - 1}
            className={NAV_BTN_CLASS}
          >
            <span aria-hidden="true">[&gt;]</span>
          </button>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        Slide {currentIndex + 1} of {count}
      </p>
    </div>
  );
}
