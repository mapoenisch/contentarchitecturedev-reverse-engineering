"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "motion/react";
import type { GlyphFieldData } from "@/content/glyph-field-data";
import { GlyphFieldScene } from "@/components/webgl/GlyphFieldScene";
import { ViewportMount } from "@/components/motion/ViewportMount";
import { mergeRefs } from "@/lib/utils";

interface GlyphFieldBackdropProps {
  data: GlyphFieldData;
}

export function GlyphFieldBackdrop({ data }: GlyphFieldBackdropProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const outerHeightRef = useRef(0);
  const innerHeightRef = useRef(0);
  const topOffsetRef = useRef(0);

  const { scrollY } = useScroll();
  const travel = useMotionValue(0);

  const syncTravel = (y: number) => {
    const maxTravel = Math.max(outerHeightRef.current - innerHeightRef.current, 0);
    travel.set(Math.min(Math.max(y - topOffsetRef.current, 0), maxTravel));
  };

  useLayoutEffect(() => {
    const host = hostRef.current;
    const sticky = stickyRef.current;
    if (!host || !sticky) return;

    const measure = () => {
      outerHeightRef.current = host.getBoundingClientRect().height;
      innerHeightRef.current = sticky.getBoundingClientRect().height;
      topOffsetRef.current = host.getBoundingClientRect().top + window.scrollY;
      syncTravel(scrollY.get());
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    ro.observe(sticky);
    return () => ro.disconnect();
  }, [scrollY]);

  useMotionValueEvent(scrollY, "change", syncTravel);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    topOffsetRef.current = host.getBoundingClientRect().top + window.scrollY;
    syncTravel(scrollY.get());
  }, [data, scrollY]);

  return (
    <div
      ref={mergeRefs(hostRef)}
      aria-hidden="true"
      className="bg-black-dim pointer-events-none absolute inset-0 -z-1 overflow-clip"
    >
      <div ref={stickyRef} className="sticky top-0 h-svh">
        <ViewportMount
          releaseMargin="100%"
          placeholder={<div className="bg-black-dim size-full" />}
        >
          <GlyphFieldScene
            data={data}
            backgroundOnly={true}
            interactive={false}
            entrance={false}
            maxFps={30}
            travel={travel}
          />
        </ViewportMount>
      </div>
    </div>
  );
}
