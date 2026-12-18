"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import {
  BENEFITS_BG_COLOR,
  monoFont,
  smoothstep,
} from "@/components/webgl/constants";
import { cn, mergeRefs } from "@/lib/utils";

const COLOR_LIGHT = "#f1eee7";
const COLOR_DARK = "#232323";
const SEAM_PHRASE =
  "THE CONTENT ARCHITECTURE · SCHEMA · GROQ · PAGE BUILDER · SECTIONS · TYPEGEN · NEXT 16.X · ASTRO 7.X · SANITY V7 · TS: STRICT · AGENTS.MD: LOADED · AGENT-BROWSER: HEADLESS · DRIFT: 0 · LLMS.TXT · SKILLS · PORTABLE TEXT · DRAFT · PUBLISHED · REVALIDATE · ";
const NOISE_BANDS: ReadonlyArray<[number, number]> = [
  [0.045, 0.07],
  [0.12, 0.04],
  [0.33, 0.02],
];

function hash3(x: number, y: number, z: number): number {
  let h =
    Math.imul(x, 0x466f45d) ^ Math.imul(y, 0x127409f) ^ Math.imul(z, 0x4f9ffb7);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 0x100000000;
}

function easeUnit(t: number): number {
  return t * t * (3 - 2 * t);
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = easeUnit(x - ix);
  const fy = easeUnit(y - iy);
  const a = hash3(ix, iy, seed);
  const b = hash3(ix + 1, iy, seed);
  const c = hash3(ix, iy + 1, seed);
  const d = hash3(ix + 1, iy + 1, seed);
  const ab = a + (b - a) * fx;
  const cd = c + (d - c) * fx;
  return ab + (cd - ab) * fy;
}

function valueNoise1D(x: number, seed: number): number {
  const ix = Math.floor(x);
  const fx = easeUnit(x - ix);
  const a = hash3(ix, 0, seed);
  const b = hash3(ix + 1, 0, seed);
  return a + (b - a) * fx;
}

function expFalloff(val: number, threshold: number, scale: number): number {
  return val < threshold ? -scale * Math.log(val / threshold) : -1;
}

interface SeamGrid {
  cols: number;
  rows: number;
  xs: Int32Array;
  cellH: number;
  middle: number;
  flipWithin: Float32Array;
  dustWithin: Float32Array;
  levelWithin: Float32Array;
  solid: Uint8Array;
  char: Uint8Array;
  phase: Uint8Array;
  drawn: Uint8Array;
  step: number;
  ctx: CanvasRenderingContext2D;
  width: number;
  top: number;
  dpr: number;
  dim: boolean;
  dusk: boolean;
}

function computeCellState(grid: SeamGrid, col: number, row: number) {
  const { rows } = grid;
  const idx = row * grid.cols + col;
  const ph = grid.phase[idx] ?? 0;
  const edgeMask = smoothstep(0, 0.14 * rows, Math.min(row, rows - 1 - row));
  const fNoise = 0.86 * valueNoise2D(0.09 * col, 0.8 * row, 3) + 0.14 * hash3(col, row, 4 + ph);
  const dNoise = 0.8 * valueNoise2D(0.2 * col, row, 6) + 0.2 * hash3(col, row, 7 + ph);
  const charIdx = (col + Math.floor(hash3(row, 0, 5) * SEAM_PHRASE.length) + 7 * ph) % SEAM_PHRASE.length;
  const isSpace = SEAM_PHRASE[charIdx] === " ";
  const flipThresh = grid.dusk ? 0.66 : 0.4;
  const flipScale = grid.dusk ? 0.28 : 0.085;
  grid.flipWithin[idx] = expFalloff(1 - fNoise, flipThresh * edgeMask, flipScale * rows);
  grid.dustWithin[idx] = isSpace || grid.dusk ? -1 : expFalloff(dNoise, 0.62 * edgeMask, 0.1 * rows);
  grid.solid[idx] = !isSpace && hash3(col, row, 8) < 0.82 ? 1 : 0;
  grid.char[idx] = charIdx;
}

function computeStep(progress: number, rows: number): number {
  return Math.round((0.5 - progress) * 0.26 * rows * 2);
}

function boundaryAtCol(grid: SeamGrid, col: number): number {
  const { rows, middle, step } = grid;
  let y = middle + step / 2;
  for (const [idx, [freq, amp]] of NOISE_BANDS.entries()) {
    y += (valueNoise1D(col * freq + 0.045 * step * idx, 10 + idx) - 0.5) * 2 * amp * rows;
  }
  return Math.min(Math.max(y, 0.14 * rows), 0.86 * rows);
}

function encodeCell(grid: SeamGrid, isFromDark: boolean, col: number, row: number, midY: number): number {
  const idx = row * grid.cols + col;
  const dist = Math.abs(row + 0.5 - midY);
  const inFlip = dist < (grid.flipWithin[idx] ?? -1);
  const baseSide = row + 0.5 < midY ? isFromDark : !isFromDark;
  const side = inFlip ? !baseSide : baseSide;

  let glyphKind = 0;
  let dustLvl = 0;
  if (inFlip) {
    glyphKind = grid.solid[idx] ? 1 : 0;
  } else if (dist < (grid.dustWithin[idx] ?? -1)) {
    glyphKind = 2;
    while (dustLvl < 4 && dist < (grid.levelWithin[dustLvl] ?? -1)) {
      dustLvl += 1;
    }
  }

  if (grid.dusk) {
    return side ? 142 : 0;
  }
  if (side) {
    return glyphKind === 0 ? 0 : 2 | (glyphKind << 2) | (dustLvl << 4) | 128;
  }
  return 1 | (glyphKind << 2) | (dustLvl << 4);
}

function paintCell(grid: SeamGrid, col: number, row: number, code: number) {
  const { ctx } = grid;
  const x = grid.xs[col] ?? 0;
  const w = (grid.xs[col + 1] ?? x) - x;
  const y = row * grid.cellH;
  const bgKind = code & 3;
  const glyphMode = (code >> 2) & 3;

  ctx.globalAlpha = 1;
  if (bgKind === 0) {
    ctx.clearRect(x, y, w, grid.cellH);
  } else {
    ctx.fillStyle = bgKind === 1 ? COLOR_LIGHT : grid.dim ? BENEFITS_BG_COLOR : COLOR_DARK;
    ctx.fillRect(x, y, w, grid.cellH);
  }

  if (glyphMode !== 0) {
    if (glyphMode === 2) {
      ctx.globalAlpha = 0.28 + (((code >> 4) & 7) / 4) * 0.72;
    } else if (glyphMode === 3) {
      ctx.globalAlpha = 0.045;
    }
    ctx.fillStyle = (code & 128) !== 0 ? COLOR_LIGHT : COLOR_DARK;
    const ch = SEAM_PHRASE[grid.char[row * grid.cols + col] ?? 0] ?? "";
    ctx.fillText(ch, x + w / 2, y + 0.58 * grid.cellH);
  }
}

function paintColumns(
  grid: SeamGrid,
  isFromDark: boolean,
  startCol = 0,
  endCol = grid.cols
) {
  const { cols, rows, drawn, ctx, xs, cellH } = grid;
  for (let col = startCol; col < endCol; col++) {
    const midY = boundaryAtCol(grid, col);
    const x = xs[col] ?? 0;
    const w = (xs[col + 1] ?? x) - x;
    let spanStart = 0;
    let spanKind = -1;
    let spanDirty = false;

    for (let row = 0; row <= rows; row++) {
      const code = row < rows ? encodeCell(grid, isFromDark, col, row, midY) : -1;
      if (code !== spanKind) {
        if (spanDirty) {
          ctx.globalAlpha = 1;
          if (spanKind === 0) {
            ctx.clearRect(x, spanStart * cellH, w, (row - spanStart) * cellH);
          } else {
            ctx.fillStyle = COLOR_LIGHT;
            ctx.fillRect(x, spanStart * cellH, w, (row - spanStart) * cellH);
          }
        }
        spanStart = row;
        spanKind = code <= 1 ? code : -1;
        spanDirty = false;
      }

      const idx = row * cols + col;
      if (row < rows && code !== drawn[idx]) {
        drawn[idx] = code;
        if (code <= 1) {
          spanDirty = true;
        } else {
          paintCell(grid, col, row, code);
        }
      }
    }
  }
}

function setupCanvasSurface(canvas: HTMLCanvasElement, grid: SeamGrid) {
  const { ctx, dpr } = grid;
  canvas.width = grid.width;
  canvas.height = grid.rows * grid.cellH;
  canvas.style.width = `${canvas.width / dpr}px`;
  canvas.style.height = `${canvas.height / dpr}px`;
  canvas.style.top = `${grid.top / dpr}px`;
  ctx.font = monoFont(10.36 * dpr, 500);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  grid.drawn.fill(0);
}

interface GlyphSeamProps {
  from: "light" | "dark";
  to?: "light" | "dark";
  bleed?: number;
  plain?: boolean;
  className?: string;
}

export function GlyphSeam({
  from,
  to,
  bleed = 0,
  plain = false,
  className,
}: GlyphSeamProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<SeamGrid | null>(null);
  const cacheKeyRef = useRef("");

  const [size, setSize] = useState({ width: 0, height: 0 });
  const [nearViewport, setNearViewport] = useState(false);
  const [renderBuffer, setRenderBuffer] = useState(false);
  const [ready, setReady] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [adjVersion, setAdjVersion] = useState(0);

  const isFromDark = from === "dark";
  const isDusk = isFromDark && to === "dark";
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: hostRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setFontsLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        setSize((prev) =>
          prev.width === rect.width && prev.height === rect.height
            ? prev
            : { width: rect.width, height: rect.height }
        );
      }, 100);
    });
    ro.observe(el);

    const ioNear = new IntersectionObserver(
      (entries) => setNearViewport(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "400px" }
    );
    const ioBuf = new IntersectionObserver(
      (entries) => setRenderBuffer(Boolean(entries[0]?.isIntersecting)),
      { rootMargin: "1600px" }
    );
    ioNear.observe(el);
    ioBuf.observe(el);

    return () => {
      clearTimeout(timer);
      ro.disconnect();
      ioNear.disconnect();
      ioBuf.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = hostRef.current;
    if (!isFromDark || !nearViewport || !el) return;
    const prev = el.closest("[data-seam]")?.previousElementSibling ?? null;
    if (!prev) return;
    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => setAdjVersion((v) => v + 1), 150);
    });
    ro.observe(prev);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [isFromDark, nearViewport]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host || size.width <= 0 || size.height <= 0 || !fontsLoaded || !nearViewport) {
      return;
    }

    const seamWrapper = host.closest("[data-seam]");
    const prevEl = seamWrapper?.previousElementSibling ?? null;
    const nextEl = seamWrapper?.nextElementSibling ?? null;

    let resolvedBleed = bleed;
    if (isFromDark) {
      if (isDusk) {
        const mod = prevEl ? prevEl.getBoundingClientRect().height % 14 : 0;
        resolvedBleed = bleed + Math.round(((14 - mod) % 14) * 2) / 2;
      } else {
        const fallbackBleed = size.height - bleed;
        if (!prevEl || prevEl.querySelector('[data-glyph-rows="fit"]')) {
          resolvedBleed = fallbackBleed;
        } else {
          resolvedBleed = fallbackBleed - Math.round((prevEl.getBoundingClientRect().height % 14) * 2) / 2;
        }
      }
    }

    const key = `${size.width}:${size.height}:${from}:${reduced}:${resolvedBleed}:${plain}:${isDusk}`;
    const existing = gridRef.current;
    if (existing && cacheKeyRef.current === key) {
      if (canvas.width === 0) {
        existing.step = reduced ? 0 : computeStep(scrollYProgress.get(), existing.rows);
        setupCanvasSurface(canvas, existing);
        paintColumns(existing, isFromDark);
      }
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cellH = Math.max(1, Math.round(14 * dpr));
    const cols = Math.max(8, Math.round(size.width / (14 * 0.55)));
    const xs = Int32Array.from({ length: cols + 1 }, (_, c) =>
      Math.round((c * size.width * dpr) / cols)
    );
    const bleedPx = Math.round(resolvedBleed * dpr);
    const topRows = Math.ceil(bleedPx / cellH);
    const rows = topRows + Math.ceil((size.height * dpr - bleedPx) / cellH);
    const topOffset = bleedPx - topRows * cellH;
    const total = cols * rows;

    const grid: SeamGrid = {
      cols,
      rows,
      xs,
      cellH,
      middle: (size.height * dpr / 2 - topOffset) / cellH,
      flipWithin: new Float32Array(total),
      dustWithin: new Float32Array(total),
      levelWithin: Float32Array.from(
        { length: 4 },
        (_, idx) => -0.1 * rows * Math.log(((idx + 0.5) / 4) ** 1.4285714285714286)
      ),
      solid: new Uint8Array(total),
      char: new Uint8Array(total),
      phase: new Uint8Array(total),
      drawn: new Uint8Array(total),
      step: 0,
      ctx,
      width: Math.round(size.width * dpr),
      top: topOffset,
      dpr,
      dim: !plain,
      dusk: isDusk,
    };

    gridRef.current = null;
    cacheKeyRef.current = "";
    let rowBuildIdx = 0;
    let paintColIdx = -1;
    let rafId = 0;
    let disposed = false;

    const stepBuild = () => {
      if (disposed) return;
      if (rowBuildIdx < rows) {
        const rowEnd = Math.min(rows, rowBuildIdx + 12);
        for (let r = rowBuildIdx; r < rowEnd; r++) {
          for (let c = 0; c < cols; c++) computeCellState(grid, c, r);
        }
        rowBuildIdx = rowEnd;
        rafId = requestAnimationFrame(stepBuild);
        return;
      }
      if (paintColIdx < 0) {
        grid.step = reduced ? 0 : computeStep(scrollYProgress.get(), rows);
        setupCanvasSurface(canvas, grid);
        paintColIdx = 0;
        rafId = requestAnimationFrame(stepBuild);
        return;
      }
      const colEnd = Math.min(cols, paintColIdx + 16);
      paintColumns(grid, isFromDark, paintColIdx, colEnd);
      paintColIdx = colEnd;
      if (paintColIdx < cols) {
        rafId = requestAnimationFrame(stepBuild);
      } else {
        gridRef.current = grid;
        cacheKeyRef.current = key;
        setReady(true);
      }
    };

    void nextEl;
    rafId = requestAnimationFrame(stepBuild);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
    };
  }, [from, isFromDark, bleed, plain, isDusk, size.width, size.height, fontsLoaded, nearViewport, reduced, adjVersion, scrollYProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!renderBuffer && canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
  }, [renderBuffer]);

  const active = ready && nearViewport && !reduced;

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!active) return;
    const grid = gridRef.current;
    if (!grid || canvasRef.current?.width === 0) return;
    const nextStep = computeStep(progress, grid.rows);
    if (nextStep !== grid.step) {
      grid.step = nextStep;
      paintColumns(grid, isFromDark);
    }
  });

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      const grid = gridRef.current;
      const p = scrollYProgress.get();
      if (!grid || p <= 0 || p >= 1 || canvasRef.current?.width === 0) return;
      for (let k = 0; k < 12; k++) {
        const col = Math.floor(Math.random() * grid.cols);
        const mid = boundaryAtCol(grid, col);
        const row = Math.round(mid + (Math.random() - 0.5) * grid.rows * 0.4);
        if (row < 0 || row >= grid.rows) continue;
        const idx = row * grid.cols + col;
        grid.phase[idx] = ((grid.phase[idx] ?? 0) + 1) % 251;
        computeCellState(grid, col, row);
        const code = encodeCell(grid, isFromDark, col, row, mid);
        grid.drawn[idx] = code;
        paintCell(grid, col, row, code);
      }
    }, 120);
    return () => clearInterval(id);
  }, [active, isFromDark, scrollYProgress]);

  return (
    <div
      ref={mergeRefs(hostRef)}
      aria-hidden="true"
      className={cn("pointer-events-none overflow-clip", className)}
    >
      <canvas ref={canvasRef} className="absolute left-0" />
    </div>
  );
}
