"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE_OUT_QUINT } from "@/lib/easings";
import {
  getMinimapPresenceSnapshot,
  isMinimapPresent,
  subscribeMinimapPresence,
} from "@/lib/minimap-presence";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const SELECTOR =
  "h1,h2,h3,h4,h5,h6,p,li,blockquote,pre,figure,img,picture,video,svg,canvas,button,input,textarea,[role='button'],[role='img']";
const PIN_ATTR = "[data-minimap-pin]";
const MEASURING_ATTR = "data-minimap-measuring";
const PRESENCE_ATTR = "data-minimap-presence";

const MEDIA_TAGS = new Set(["FIGURE", "IMG", "PICTURE", "VIDEO", "SVG", "CANVAS"]);
const ACCENT_TAGS = new Set(["BUTTON", "INPUT", "TEXTAREA"]);

const OPACITY_BASE = { text: 0.35, media: 0.15, accent: 0.6 } as const;
const OPACITY_SCAN = { text: 0.7, media: 0.4, accent: 1.0 } as const;

interface MinimapBox {
  top: number;
  left: number;
  width: number;
  height: number;
  kind: "text" | "media" | "accent";
  pin?: number;
  presence?: string;
}

interface PinTrack {
  start: number;
  travel: number;
  parent?: number;
}

function resolvePinOffsets(pins: PinTrack[], scrollY: number): number[] {
  const offsets: number[] = [];
  for (const pin of pins) {
    const parentOffset =
      pin.parent === undefined ? 0 : offsets[pin.parent] ?? 0;
    offsets.push(
      parentOffset +
        Math.min(Math.max(scrollY - parentOffset - pin.start, 0), pin.travel)
    );
  }
  return offsets;
}

function findAncestorPin(
  el: Element | null,
  pinIndexMap: Map<Element, number>
): number | undefined {
  let curr = el?.closest(PIN_ATTR) ?? null;
  while (curr && !pinIndexMap.has(curr)) {
    curr = curr.parentElement?.closest(PIN_ATTR) ?? null;
  }
  return curr ? pinIndexMap.get(curr) : undefined;
}

function domFingerprint(root: HTMLElement): string {
  const rootRect = root.getBoundingClientRect();
  const nodes = document.querySelectorAll(SELECTOR);
  let hash = 0;
  for (const node of nodes) {
    const r = node.getBoundingClientRect();
    hash =
      (Math.imul(
        Math.imul(
          Math.imul(Math.imul(hash, 31) + Math.round(r.top - rootRect.top), 31) +
            Math.round(r.left - rootRect.left),
          31
        ) + Math.round(r.width),
        31
      ) +
        Math.round(r.height)) |
      0;
  }
  return `${window.innerWidth}|${root.scrollHeight}|${nodes.length}|${hash}`;
}

export function Minimap() {
  const lenis = useLenis();
  const reduced = Boolean(useReducedMotion());

  const viewportBoxRef = useRef<HTMLDivElement>(null);
  const trackBaseRef = useRef<HTMLDivElement>(null);
  const trackScanRef = useRef<HTMLDivElement>(null);
  const canvasBaseRef = useRef<HTMLCanvasElement>(null);
  const canvasScanRef = useRef<HTMLCanvasElement>(null);

  const boxesRef = useRef<MinimapBox[]>([]);
  const pinsRef = useRef<PinTrack[]>([]);
  const pinOffsetsRef = useRef<number[]>([]);
  const lastPresenceRef = useRef(0);
  const metricsRef = useRef({
    sx: 0,
    sy: 0,
    worldHeight: 0,
    boxWidth: 0,
    accent: "#ff9100",
  });

  const [hasContent, setHasContent] = useState(false);

  const drawCanvases = useCallback(() => {
    const { sx, sy, worldHeight, boxWidth, accent } = metricsRef.current;
    if (sx <= 0 || sy <= 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssH = Math.max(1, Math.ceil(worldHeight * sy));
    const offsets = pinOffsetsRef.current;
    lastPresenceRef.current = getMinimapPresenceSnapshot();

    const layers: Array<[HTMLCanvasElement | null, string, Record<"text" | "media" | "accent", number>]> = [
      [canvasBaseRef.current, "#ffffff", OPACITY_BASE],
      [canvasScanRef.current, accent, OPACITY_SCAN],
    ];

    for (const [canvas, fill, alphaMap] of layers) {
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) continue;

      const pxW = Math.max(1, Math.round(boxWidth * dpr));
      const pxH = Math.round(cssH * dpr);
      if (canvas.width !== pxW || canvas.height !== pxH) {
        canvas.width = pxW;
        canvas.height = pxH;
        canvas.style.width = `${boxWidth}px`;
        canvas.style.height = `${cssH}px`;
      } else {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, pxW, pxH);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = fill;

      for (const box of boxesRef.current) {
        const pinShift = box.pin === undefined ? 0 : offsets[box.pin] ?? 0;
        const present =
          box.presence === undefined ? true : isMinimapPresent(box.presence);
        if (!present) continue;
        ctx.globalAlpha = alphaMap[box.kind];
        ctx.fillRect(
          box.left * sx,
          (box.top + pinShift) * sy,
          box.width * sx,
          box.height * sy
        );
      }
      ctx.globalAlpha = 1;
    }
  }, []);

  useEffect(() => {
    if (!lenis) return;
    const root = lenis.rootElement;
    let rafId = 0;
    let debounceTimer = 0;
    let disposed = false;
    let isFirst = true;
    let lastHash = "";
    let pendingHash = "";
    const settleUntil = performance.now() + 3000;

    const measureLayout = () => {
      rafId = 0;
      if (disposed) return;

      const fp = domFingerprint(root);
      if (!isFirst && fp === lastHash) return;
      if (!isFirst && fp !== pendingHash && performance.now() < settleUntil) {
        pendingHash = fp;
        return;
      }
      isFirst = false;
      lastHash = fp;

      const pinElements = Array.from(document.querySelectorAll(PIN_ATTR));
      const stickyPins = pinElements.flatMap((el) => {
        const cs = getComputedStyle(el);
        const topVal = Number.parseFloat(cs.top);
        return cs.position === "sticky" && Number.isFinite(topVal)
          ? [{ el, top: topVal }]
          : [];
      });

      const boxes: MinimapBox[] = [];
      const pins: PinTrack[] = [];
      const pinMap = new Map<Element, number>();

      for (const el of pinElements) el.setAttribute(MEASURING_ATTR, "");
      try {
        const rootRect = root.getBoundingClientRect();
        const originTop = rootRect.top;
        const originLeft = rootRect.left;

        for (const { el, top } of stickyPins) {
          const rect = el.getBoundingClientRect();
          if (rect.height < 2) continue;
          let parent = el.parentElement;
          while (parent && getComputedStyle(parent).display === "contents") {
            parent = parent.parentElement;
          }
          if (!parent) continue;
          const ps = getComputedStyle(parent);
          const bottomLimit =
            parent.getBoundingClientRect().bottom -
            Number.parseFloat(ps.paddingBottom) -
            Number.parseFloat(ps.borderBottomWidth);

          const track: PinTrack = {
            start: rect.top - originTop - top,
            travel: Math.max(0, bottomLimit - rect.bottom),
            parent: el.parentElement
              ? findAncestorPin(el.parentElement, pinMap)
              : undefined,
          };
          pinMap.set(el, pins.length);
          pins.push(track);
        }

        const sections = document.querySelectorAll(
          "[data-page-builder-section],[data-minimap-region]"
        );

        for (const sec of sections) {
          const targets = Array.from(sec.querySelectorAll(SELECTOR));
          const targetSet = new Set(targets);
          const secRect = sec.getBoundingClientRect();

          for (const node of targets) {
            let p = node.parentElement;
            let nested = false;
            while (p && p !== sec) {
              if (targetSet.has(p)) {
                nested = true;
                break;
              }
              p = p.parentElement;
            }
            if (nested) continue;

            const tag = node.tagName;
            const kind: MinimapBox["kind"] =
              MEDIA_TAGS.has(tag) || node.getAttribute("role") === "img"
                ? "media"
                : ACCENT_TAGS.has(tag) || node.getAttribute("role") === "button"
                  ? "accent"
                  : "text";

            let rects: DOMRect[];
            if (kind === "text") {
              const range = document.createRange();
              range.selectNodeContents(node);
              const clientRects = Array.from(range.getClientRects());
              rects =
                clientRects.length === 0
                  ? [node.getBoundingClientRect()]
                  : clientRects.slice(0, 200);
            } else {
              rects = [node.getBoundingClientRect()];
            }

            const pin =
              pinMap.size > 0 ? findAncestorPin(node, pinMap) : undefined;
            const presence =
              node.closest(`[${PRESENCE_ATTR}]`)?.getAttribute(PRESENCE_ATTR) ??
              undefined;

            for (const r of rects) {
              if (
                r.width < 2 ||
                r.height < 2 ||
                r.bottom <= secRect.top ||
                r.top >= secRect.bottom
              ) {
                continue;
              }
              boxes.push({
                top: r.top - originTop,
                left: r.left - originLeft,
                width: r.width,
                height: r.height,
                kind,
                pin,
                presence,
              });
              if (boxes.length >= 1500) break;
            }
            if (boxes.length >= 1500) break;
          }
          if (boxes.length >= 1500) break;
        }
      } finally {
        for (const el of pinElements) el.removeAttribute(MEASURING_ATTR);
      }

      boxesRef.current = boxes;
      pinsRef.current = pins;
      pinOffsetsRef.current = resolvePinOffsets(pins, lenis.scroll);
      metricsRef.current.worldHeight = root.scrollHeight;
      drawCanvases();
      setHasContent(boxes.length > 0);
    };

    const scheduleMeasure = () => {
      if (!disposed && !rafId) rafId = requestAnimationFrame(measureLayout);
    };

    const debouncedMeasure = () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        if (lenis.isScrolling) debouncedMeasure();
        else scheduleMeasure();
      }, 200);
    };

    const forceMeasure = () => {
      isFirst = true;
      debouncedMeasure();
    };

    scheduleMeasure();
    const ro = new ResizeObserver(debouncedMeasure);
    ro.observe(document.body);
    const timers = [500, 1500, 3000].map((ms) =>
      window.setTimeout(debouncedMeasure, ms)
    );
    document.fonts?.addEventListener("loadingdone", forceMeasure);
    window.addEventListener("load", debouncedMeasure);

    return () => {
      disposed = true;
      ro.disconnect();
      document.fonts?.removeEventListener("loadingdone", forceMeasure);
      window.removeEventListener("load", debouncedMeasure);
      window.clearTimeout(debounceTimer);
      if (rafId) cancelAnimationFrame(rafId);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [lenis, drawCanvases]);

  useEffect(() => {
    if (!lenis) return;
    const root = lenis.rootElement;

    const onScroll = () => {
      const nextPins = resolvePinOffsets(pinsRef.current, lenis.scroll);
      const prevPins = pinOffsetsRef.current;
      const moved = nextPins.some(
        (v, idx) =>
          Math.abs(v - (prevPins[idx] ?? 0)) * metricsRef.current.sy >= 0.25
      );
      if (moved) {
        pinOffsetsRef.current = nextPins;
        drawCanvases();
      }
      const ty = `translateY(${-lenis.scroll * metricsRef.current.sy}px)`;
      if (trackBaseRef.current) trackBaseRef.current.style.transform = ty;
      if (trackScanRef.current) trackScanRef.current.style.transform = ty;
    };

    const onResize = () => {
      const box = viewportBoxRef.current;
      const vw = root.clientWidth;
      const vh = root.clientHeight;
      if (!box || vw <= 0 || vh <= 0) return;
      metricsRef.current = {
        sx: box.clientWidth / vw,
        sy: box.clientHeight / vh,
        worldHeight: root.scrollHeight,
        boxWidth: box.clientWidth,
        accent:
          getComputedStyle(box).getPropertyValue("--color-accent").trim() ||
          "#ff9100",
      };
      drawCanvases();
      onScroll();
    };

    onResize();
    const unsubScroll = lenis.on("scroll", onScroll);
    window.addEventListener("resize", onResize, { passive: true });

    let presenceRaf = 0;
    const unsubPresence = subscribeMinimapPresence(() => {
      if (!presenceRaf) {
        presenceRaf = requestAnimationFrame(() => {
          presenceRaf = 0;
          if (lastPresenceRef.current !== getMinimapPresenceSnapshot()) {
            drawCanvases();
          }
        });
      }
    });

    return () => {
      unsubScroll();
      unsubPresence();
      cancelAnimationFrame(presenceRaf);
      window.removeEventListener("resize", onResize);
    };
  }, [lenis, hasContent, drawCanvases]);

  if (!hasContent) return null;

  return (
    <m.div
      data-site-chrome="true"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.4, ease: EASE_OUT_QUINT, delay: 0.4 }}
      className="pointer-events-none fixed top-8 right-8 z-3 aspect-video h-44 lg:top-16 lg:right-16 lg:h-54"
    >
      <div
        aria-hidden="true"
        className="rounded-3 relative h-full w-full overflow-hidden bg-black/50 ring-1 ring-white/15 backdrop-blur-sm ring-inset"
      >
        <div ref={viewportBoxRef} className="absolute inset-0">
          <div
            ref={trackBaseRef}
            className="absolute top-0 left-0 will-change-transform"
          >
            <canvas ref={canvasBaseRef} className="block" />
          </div>
        </div>

        <div className="animate-minimap-scan absolute inset-0 overflow-hidden motion-reduce:hidden">
          <div className="absolute inset-0 mask-[linear-gradient(to_top,black,transparent_60%)]">
            <div className="animate-minimap-scan-counter absolute inset-0">
              <div
                ref={trackScanRef}
                className="absolute top-0 left-0 will-change-transform"
              >
                <canvas ref={canvasScanRef} className="block" />
              </div>
            </div>
          </div>
          <div className="to-accent/20 absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent" />
          <div className="bg-accent absolute inset-x-0 bottom-0 h-px" />
          <div className="bg-accent absolute -bottom-2 -left-2 size-4 rounded-full" />
          <div className="bg-accent absolute -right-2 -bottom-2 size-4 rounded-full" />
        </div>
      </div>
    </m.div>
  );
}
