"use client";

import { useEffect, useRef, useState } from "react";
import { monoFont } from "@/components/webgl/constants";
import { cn, mergeRefs } from "@/lib/utils";

const ASCII_RAMP = ".:-=+*#%@";

function resolveAncestorLuminance(el: HTMLElement): number {
  let curr: HTMLElement | null = el;
  while (curr) {
    const bg = getComputedStyle(curr).backgroundColor;
    const match = /rgba?\(([^)]+)\)/.exec(bg);
    if (match?.[1]) {
      const [r, g, b, a = 1] = match[1]
        .split(",")
        .map((s) => Number.parseFloat(s));
      if (
        r !== undefined &&
        g !== undefined &&
        b !== undefined &&
        !Number.isNaN(r) &&
        !Number.isNaN(g) &&
        !Number.isNaN(b) &&
        a > 0
      ) {
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      }
    }
    curr = curr.parentElement;
  }
  return 1;
}

interface AsciiImageProps {
  cells: string;
  levels?: number;
  cols: number;
  rows: number;
  aspect: number;
  revealOnHover?: boolean;
  invert?: boolean;
  label?: string;
  className?: string;
}

export function AsciiImage({
  cells,
  levels = 64,
  cols,
  rows,
  aspect,
  revealOnHover = false,
  invert,
  label,
  className,
}: AsciiImageProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderedKeyRef = useRef("");

  const [width, setWidth] = useState(0);
  const [inView, setInView] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined" || !document.fonts) {
      setFontsReady(true);
      return;
    }
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setFontsReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const w = entry.contentRect.width;
      clearTimeout(timer);
      timer = setTimeout(() => setWidth(w), 100);
    });
    ro.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || width <= 0 || !fontsReady || !cells || !inView) return;

    const key = `${width}:${levels}:${cols}:${rows}:${aspect}:${invert}:${cells.slice(0, 24)}`;
    if (renderedKeyRef.current === key) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pxW = Math.max(1, Math.round(width * dpr));
    const pxH = Math.max(1, Math.round((width / aspect) * dpr));
    canvas.width = pxW;
    canvas.height = pxH;

    const cellW = pxW / cols;
    const cellH = pxH / rows;
    const isDarkBg = invert ?? resolveAncestorLuminance(canvas) < 0.5;

    ctx.clearRect(0, 0, pxW, pxH);
    ctx.fillStyle = getComputedStyle(canvas).color || (isDarkBg ? "#fff" : "#000");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = monoFont(cellH);
    const measuredW = ctx.measureText("M").width || 0.6 * cellH;
    ctx.font = monoFont((cellW / measuredW) * cellH);

    const maxLevel = levels - 1;
    const glyphLut: string[] = new Array(levels);
    const alphaLut = new Float32Array(levels);
    for (let i = 0; i <= maxLevel; i++) {
      const t = i / maxLevel;
      const v = isDarkBg ? t : 1 - t;
      glyphLut[i] =
        ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.round(v * (ASCII_RAMP.length - 1)))] ??
        ".";
      alphaLut[i] = 0.12 + 0.88 * v ** 0.85;
    }

    let rowCursor = 0;
    let rafId = 0;
    let cancelled = false;

    const drawBatch = () => {
      if (cancelled) return;
      const batchEnd = Math.min(rows, rowCursor + 6);
      for (let r = rowCursor; r < batchEnd; r++) {
        const y = (r + 0.5) * cellH;
        for (let c = 0; c < cols; c++) {
          const level = Math.min(
            maxLevel,
            Math.max(0, cells.charCodeAt(r * cols + c) - 33)
          );
          const ch = glyphLut[level];
          if (!ch) continue;
          ctx.globalAlpha = alphaLut[level] ?? 1;
          ctx.fillText(ch, (c + 0.5) * cellW, y);
        }
      }
      rowCursor = batchEnd;
      if (rowCursor < rows) {
        rafId = requestAnimationFrame(drawBatch);
      } else {
        ctx.globalAlpha = 1;
        renderedKeyRef.current = key;
        setDrawn(true);
      }
    };

    rafId = requestAnimationFrame(drawBatch);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [cells, levels, cols, rows, aspect, invert, width, fontsReady, inView]);

  return (
    <div
      ref={mergeRefs(hostRef)}
      style={{ aspectRatio: aspect }}
      className={cn(
        "relative w-full transition-opacity duration-500 ease-out motion-reduce:transition-none",
        drawn ? "opacity-100" : "opacity-0",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label || undefined}
        className={cn(
          "pointer-events-none absolute inset-0 size-full transition-opacity duration-500 ease-out motion-reduce:transition-none",
          revealOnHover &&
            "group-hover:opacity-0 group-data-[active=true]:opacity-0"
        )}
      />
    </div>
  );
}
