"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { m, useInView, type MotionValue } from "motion/react";
import type { GlyphFieldData } from "@/content/glyph-field-data";
import { buildClaimsAtlas } from "@/components/webgl/atlases";
import {
  BENEFITS_BG_COLOR,
  GLYPH_TEXT_COLOR,
} from "@/components/webgl/constants";
import {
  createGlyphFieldStage,
  type GlyphFieldLayoutConfig,
  type StageHandle,
} from "@/components/webgl/glyph-field-engine";
import { HoverBadge, bindStagePointers } from "@/components/webgl/HoverBadge";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const brightnessBytesCache = new WeakMap<number[], Uint8Array>();

function toBrightnessBytes(cells: number[]): Uint8Array {
  const cached = brightnessBytesCache.get(cells);
  if (cached) return cached;
  const arr = Uint8Array.from(cells);
  brightnessBytesCache.set(cells, arr);
  return arr;
}

interface GlyphFieldSceneProps {
  className?: string;
  modelLayout?: "right" | "bottom";
  imageFit?: "contain" | "cover";
  modelMaxWidth?: number;
  modelInsetTop?: number;
  modelInsetBottom?: number;
  backgroundOnly?: boolean;
  interactive?: boolean;
  entrance?: boolean;
  maxFps?: number;
  backgroundColor?: string;
  color?: string;
  travel?: MotionValue<number>;
  data: GlyphFieldData;
}

export function GlyphFieldScene({
  className,
  modelLayout = "right",
  imageFit = "contain",
  modelMaxWidth = 1,
  modelInsetTop = 0,
  modelInsetBottom = 0,
  backgroundOnly = false,
  interactive = true,
  entrance = true,
  maxFps = 0,
  backgroundColor = BENEFITS_BG_COLOR,
  color = GLYPH_TEXT_COLOR,
  travel,
  data,
}: GlyphFieldSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<StageHandle | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  const layout = useMemo<GlyphFieldLayoutConfig>(
    () => ({
      modelLayout,
      imageFit,
      modelMaxWidth,
      modelInsetTop,
      modelInsetBottom,
      backgroundOnly,
    }),
    [modelLayout, imageFit, modelMaxWidth, modelInsetTop, modelInsetBottom, backgroundOnly]
  );

  const latestRef = useRef({
    data,
    travel,
    layout,
    interactive,
    backgroundColor,
    color,
    maxFps,
  });
  latestRef.current = {
    data,
    travel,
    layout,
    interactive,
    backgroundColor,
    color,
    maxFps,
  };

  const inView = useInView(hostRef, { once: true, amount: 0.05 });
  const reduced = useReducedMotion();
  const skipEntrance = Boolean(reduced || !entrance);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.cssText =
      "position:absolute;inset:0;display:block;width:100%;height:100%;visibility:hidden";
    container.appendChild(canvas);

    const cfg = latestRef.current;
    const {
      atlas,
      glyphAspect,
      phraseAtlasIndices,
      cellBrightness,
      modelCols,
      modelRows,
      sourceAspect,
    } = cfg.data;

    const rect = container.getBoundingClientRect();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const initialAtlas = buildClaimsAtlas(atlas, glyphAspect);

    const handle = createGlyphFieldStage(
      canvas,
      {
        atlas: initialAtlas,
        glyphCount: atlas.length,
        glyphAspect,
        sourceAspect,
        modelCols,
        modelRows,
        brightness: toBrightnessBytes(cellBrightness),
        phrase: Uint8Array.from(phraseAtlasIndices),
        layout: cfg.layout,
        backgroundColor: cfg.backgroundColor,
        color: cfg.color,
        maxFps: cfg.maxFps,
        travel: cfg.travel ? cfg.travel.get() : null,
        width: rect.width,
        height: rect.height,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
        visible: !document.hidden,
        allowMotion: !mq.matches,
      },
      (event) => {
        if (event.type === "store") {
          canvas.style.width = `${event.width}px`;
          canvas.style.height = `${event.height}px`;
        } else if (event.type === "drawn") {
          canvas.style.visibility = "";
          canvas.toggleAttribute("data-drawn", true);
        }
      }
    );

    if (!handle) {
      canvas.remove();
      return;
    }

    stageRef.current = handle;
    const ac = new AbortController();
    const { signal } = ac;

    document.fonts.ready.then(() => {
      const rebuilt = buildClaimsAtlas(atlas, glyphAspect);
      if (!signal.aborted && rebuilt !== initialAtlas) {
        handle.receive({ type: "atlas", atlas: rebuilt });
      }
    });

    const ro = new ResizeObserver(() => {
      const r = container.getBoundingClientRect();
      handle.receive({ type: "size", width: r.width, height: r.height });
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          handle.receive({ type: "view", inView: entry.isIntersecting });
        }
      },
      { threshold: 0 }
    );
    io.observe(container);

    document.addEventListener(
      "visibilitychange",
      () => handle.receive({ type: "visible", visible: !document.hidden }),
      { signal }
    );

    mq.addEventListener(
      "change",
      () => handle.receive({ type: "motion", allowed: !mq.matches }),
      { signal }
    );

    if (cfg.interactive) {
      bindStagePointers({
        container,
        signal,
        labelRef,
        setIsHovering,
        onPointerMove: (x, y) =>
          handle.receive({ type: "pointer", kind: "move", x, y }),
        onPointerEnter: (x, y) =>
          handle.receive({ type: "pointer", kind: "enter", x, y }),
        onPointerLeave: () => handle.receive({ type: "leave" }),
        onClick: (x, y) =>
          handle.receive({ type: "pointer", kind: "click", x, y }),
      });
    }

    const unsubTravel = cfg.travel?.on("change", (px) =>
      handle.receive({ type: "travel", px })
    );

    return () => {
      unsubTravel?.();
      stageRef.current = null;
      ac.abort();
      io.disconnect();
      ro.disconnect();
      handle.dispose();
      canvas.remove();
    };
  }, []);

  useEffect(() => {
    if (skipEntrance) {
      stageRef.current?.receive({ type: "entrance", mode: "skip" });
    } else if (inView) {
      stageRef.current?.receive({ type: "entrance", mode: "play" });
    }
  }, [skipEntrance, inView]);

  useEffect(() => {
    stageRef.current?.receive({ type: "layout", layout });
  }, [layout]);

  useEffect(() => {
    stageRef.current?.receive({ type: "maxFps", maxFps });
  }, [maxFps]);

  return (
    <m.div
      ref={hostRef}
      style={{ backgroundColor }}
      data-glyph-rows={backgroundOnly ? "top" : "fit"}
      className={cn(
        "relative size-full overflow-hidden",
        interactive && "cursor-pointer",
        className
      )}
    >
      {interactive ? <HoverBadge labelRef={labelRef} isHovering={isHovering} /> : null}
    </m.div>
  );
}
