"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLenis } from "lenis/react";
import { HERO_DATA } from "@/content/site-data";
import { SpiralScene } from "@/components/webgl/SpiralScene";
import type { SpiralCamera } from "@/components/webgl/spiral-engine";
import { ViewportMount } from "@/components/motion/ViewportMount";
import { AnimatedContent, AnimatedText, TypingText } from "@/components/motion/Reveal";
import { IconButton, SplitButton } from "@/components/ui/SplitButton";
import { Panel } from "@/components/ui/Panel";
import { EASE_OUT_QUINT } from "@/lib/easings";
import { useMinimapPresence } from "@/lib/minimap-presence";
import { smoothstep } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const INITIAL_METRICS = {
  distance: 0,
  arrival: 1,
  width: 1,
  height: 1,
  cellWidth: 1,
  canvasWidth: 1,
};

const SCROLL_RINGS = Array.from({ length: 3 }, (_, idx) => ({
  index: idx,
  style: {
    "--ring-from-scale": `${(0.2 + 0.35 * idx).toFixed(2)}`,
    "--ring-to-scale": `${(0.2 + 0.35 * (idx + 1)).toFixed(2)}`,
    "--ring-from-opacity": idx !== 0 ? 0.8 : 0,
    "--ring-to-opacity": idx !== 2 ? 0.8 : 0,
  } as React.CSSProperties,
}));

const REEL_SPRING = { stiffness: 180, damping: 22, mass: 0.6 };
const REEL_TYPING = [["> Video wird geladen"]];

function ScrollDiveCue({ getTravel }: { getTravel: () => number }) {
  const lenis = useLenis();
  const reduced = Boolean(useReducedMotion());

  const handleClick = () => {
    if (!lenis) return;
    const travel = getTravel();
    const targetScroll = lenis.scroll + (travel > 0 ? travel : window.innerHeight);
    if (reduced) {
      lenis.scrollTo(targetScroll, { immediate: true });
    } else {
      lenis.scrollTo(targetScroll, travel > 0 ? { duration: 2.8 } : undefined);
    }
  };

  return (
    <m.button
      type="button"
      onClick={handleClick}
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : 0.4, ease: EASE_OUT_QUINT, delay: 0.4 }}
      className="group text-caption-10 text-dark-grey -my-12 flex cursor-pointer items-center gap-10 py-12 font-mono uppercase"
    >
      <span aria-hidden="true" className="relative block size-20 text-black">
        {SCROLL_RINGS.map((ring) => (
          <span
            key={ring.index}
            style={ring.style}
            className="animate-hero-scroll-cue absolute inset-0 rounded-full border border-dotted border-current opacity-(--ring-from-opacity) motion-reduce:animate-none"
          />
        ))}
        <span className="bg-current absolute top-1/2 left-1/2 size-2 -translate-1/2" />
      </span>
      <span className="transition-colors group-hover:text-black motion-reduce:hidden">
        Scrollen zum Eintauchen
      </span>
      <span className="hidden transition-colors group-hover:text-black motion-reduce:inline">
        Nach unten scrollen
      </span>
    </m.button>
  );
}

function ReelHoverPreview({
  src,
  visible,
  x,
  y,
}: {
  src: string;
  visible: boolean;
  x: ReturnType<typeof useSpring>;
  y: ReturnType<typeof useSpring>;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <AnimatePresence>
      <m.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed top-0 left-0 z-4"
      >
        <div className="-translate-x-1/2 -translate-y-[calc(100%+16px)]">
          <m.div
            initial={false}
            animate={
              visible && loaded
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.25, ease: EASE_OUT_QUINT }}
            className="rounded-4 bg-black-deep aspect-video w-160 origin-bottom overflow-hidden ring-1 ring-white/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt=""
              onLoad={() => setLoaded(true)}
              className="size-full object-cover"
            />
          </m.div>
        </div>
      </m.div>
    </AnimatePresence>
  );
}

function MainHeroReel() {
  const [open, setOpen] = useState(false);
  const [showCalibrating, setShowCalibrating] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [hasHovered, setHasHovered] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lenis = useLenis();
  const reduced = Boolean(useReducedMotion());
  const titleId = useId();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, REEL_SPRING);
  const springY = useSpring(rawY, REEL_SPRING);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
    return () => {
      vid?.pause();
      if (dlg?.open) dlg.close();
      lenis?.start();
    };
  }, [open, lenis]);

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced) return;
    rawX.jump(e.clientX);
    rawY.jump(e.clientY);
    springX.jump(e.clientX);
    springY.jump(e.clientY);
    setHasHovered(true);
    setHovering(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    rawX.set(e.clientX);
    rawY.set(e.clientY);
  };

  const closeModal = () => {
    setOpen(false);
  };

  return (
    <>
      <SplitButton
        variant="light"
        leftText={HERO_DATA.reelButtonText}
        onClick={() => {
          setHovering(false);
          setShowCalibrating(true);
          setOpen(true);
        }}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHovering(false)}
        aria-haspopup="dialog"
        aria-expanded={open}
      />

      {hasHovered && !reduced && (
        <ReelHoverPreview
          src={HERO_DATA.reelPreviewSrc}
          visible={hovering && !open}
          x={springX}
          y={springY}
        />
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          closeModal();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto w-full max-w-260 scale-100 bg-transparent p-16 text-white opacity-100 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] starting:scale-95 starting:opacity-0 backdrop:bg-black-deep/85 backdrop:backdrop-blur-sm motion-reduce:transition-none lg:max-w-[960px]"
      >
        <h2 id={titleId} className="sr-only">
          {HERO_DATA.reelTitle}
        </h2>
        <div className="flex flex-col gap-12">
          <div className="flex items-center justify-between">
            <div className="text-caption-10 text-ghost-grey font-mono uppercase">
              {showCalibrating && (
                <TypingText
                  lines={REEL_TYPING}
                  charDelay={24}
                  lineDelay={150}
                  play={open}
                />
              )}
            </div>
            <IconButton
              label="Schließen"
              icon="✕"
              hideLabel
              size="sm"
              variant="light"
              onClick={closeModal}
            />
          </div>
          <Panel className="overflow-hidden">
            <video
              ref={videoRef}
              src={HERO_DATA.reelVideoSrc}
              poster={HERO_DATA.reelPosterSrc}
              controls
              playsInline
              onPlaying={() => setShowCalibrating(false)}
              className="rounded-4 aspect-video w-full bg-black object-cover"
            >
              <track
                kind="captions"
                src={HERO_DATA.reelCaptionsSrc}
                srcLang="de"
                label="Deutsch"
                default
              />
            </video>
          </Panel>
        </div>
      </dialog>
    </>
  );
}

interface DiveState {
  takeover: number;
  lit: boolean;
  visibility: "visible" | "hidden";
  arrive: number;
  presence: { copy: number; art: number; below: number };
  camera: SpiralCamera;
}

function computeDiveState(
  progress: number,
  m: typeof INITIAL_METRICS
): DiveState {
  const { distance, arrival, width, height, cellWidth, canvasWidth } = m;
  const offsetX = 1 - cellWidth / canvasWidth;
  const baseZoom = Math.max(cellWidth, height) / Math.max(canvasWidth, height);

  if (distance <= 0) {
    return {
      takeover: 0,
      lit: false,
      visibility: "visible",
      arrive: 1,
      presence: { copy: 1, art: 1, below: 1 },
      camera: { x: offsetX, y: 0, zoom: baseZoom, twist: 0, light: 0, hidden: false },
    };
  }

  const takeover = smoothstep(0.02, 0.3, progress);
  const travel = Math.min(1, Math.max(0, (progress - 0.02) / (0.94 - 0.02))) ** 1.3;
  const revealT = Math.min(1, Math.max(0, (progress - arrival) / (0.94 - arrival))) ** 1.6;
  const light = (Math.hypot(width, height) / 2) * revealT;
  const fullyHidden = revealT >= 1;

  return {
    takeover,
    lit: light > 0,
    visibility: fullyHidden ? "hidden" : "visible",
    arrive: 0.5 + 0.5 * (1 - (1 - revealT) ** 2),
    presence: {
      copy: Math.max(0, 1 - 1.5 * takeover),
      art: 1 - revealT,
      below: revealT,
    },
    camera: {
      x: offsetX * (1 - takeover),
      y: 0,
      zoom: baseZoom * (6 / baseZoom) ** travel,
      twist: -1.2 * travel,
      light,
      hidden: fullyHidden,
    },
  };
}

function findNextArrival(el: HTMLElement | null): HTMLElement | null {
  const next = el?.nextElementSibling;
  return next instanceof HTMLElement && next.matches("[data-dive-arrival]")
    ? next
    : null;
}

export function MainHeroSection({ children }: { children?: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cellRef = useRef<HTMLElement>(null);
  const canvasBoxRef = useRef<HTMLDivElement>(null);
  const scaleRuleRef = useRef<CSSStyleRule | null>(null);

  const [hasDiveDistance, setHasDiveDistance] = useState(false);
  const [heroCopyVisible, setHeroCopyVisible] = useState(true);
  const [heroArtVisible, setHeroArtVisible] = useState(true);
  const hasDiveDistanceRef = useRef(false);
  const heroCopyVisibleRef = useRef(true);
  const heroArtVisibleRef = useRef(true);

  useMinimapPresence("hero-copy", heroCopyVisible);
  useMinimapPresence("hero-art", heroArtVisible);

  const metricsMV = useMotionValue(INITIAL_METRICS);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const diveMV = useTransform(() =>
    computeDiveState(scrollYProgress.get(), metricsMV.get())
  );
  const takeover = useTransform(() => diveMV.get().takeover);
  const visibility = useTransform(() => diveMV.get().visibility);
  const arriveScale = useTransform(() => diveMV.get().arrive);
  const camera = useTransform(() => diveMV.get().camera);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const cell = cellRef.current;
    const canvasBox = canvasBoxRef.current;
    if (!track || !stage || !cell || !canvasBox) return;

    const ro = new ResizeObserver(() => {
      const nextArrival = findNextArrival(track);
      const dist = nextArrival ? track.offsetHeight - stage.offsetHeight : 0;
      const active = nextArrival !== null && dist > 1;
      if (active !== hasDiveDistanceRef.current) {
        hasDiveDistanceRef.current = active;
        setHasDiveDistance(active);
      }
      const nextMetrics = {
        distance: active ? dist : 0,
        arrival: active && nextArrival
          ? (nextArrival.offsetTop - track.offsetTop) / dist
          : 1,
        width: stage.offsetWidth,
        height: stage.offsetHeight,
        cellWidth: cell.offsetWidth,
        canvasWidth: canvasBox.offsetWidth,
      };
      const prevMetrics = metricsMV.get();
      if (
        prevMetrics.distance !== nextMetrics.distance ||
        prevMetrics.arrival !== nextMetrics.arrival ||
        prevMetrics.width !== nextMetrics.width ||
        prevMetrics.height !== nextMetrics.height ||
        prevMetrics.cellWidth !== nextMetrics.cellWidth ||
        prevMetrics.canvasWidth !== nextMetrics.canvasWidth
      ) {
        metricsMV.set(nextMetrics);
      }
    });

    ro.observe(track);
    return () => ro.disconnect();
  }, [metricsMV]);

  useEffect(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(".dive-track + [data-dive-arrival] [data-dive-scale] {}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    const rule = sheet.cssRules[0] as CSSStyleRule;
    scaleRuleRef.current = rule;

    const applyScale = (s: number) => {
      const active = s < 1;
      rule.style.setProperty("scale", active ? s.toFixed(4) : "");
      rule.style.setProperty("will-change", active ? "scale" : "");
    };

    applyScale(arriveScale.get());
    const unsub = arriveScale.on("change", applyScale);

    return () => {
      unsub();
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter(
        (s) => s !== sheet
      );
      scaleRuleRef.current = null;
    };
  }, [arriveScale]);

  const syncLitAttr = () => {
    const stage = stageRef.current;
    const canvasBox = canvasBoxRef.current;
    if (!stage || !canvasBox) return;
    const isLit =
      diveMV.get().lit && canvasBox.querySelector("canvas[data-drawn]") != null;
    stage.toggleAttribute("data-lit", isLit);
  };

  useMotionValueEvent(diveMV, "change", (state) => {
    syncLitAttr();
    const nextCopy = state.presence.copy > 0.05;
    const nextArt = state.presence.art > 0.05;
    if (
      nextCopy !== heroCopyVisibleRef.current ||
      nextArt !== heroArtVisibleRef.current
    ) {
      heroCopyVisibleRef.current = nextCopy;
      heroArtVisibleRef.current = nextArt;
      queueMicrotask(() => {
        setHeroCopyVisible(heroCopyVisibleRef.current);
        setHeroArtVisible(heroArtVisibleRef.current);
      });
    }
    const arrivalEl = findNextArrival(trackRef.current);
    const arrivalKey = arrivalEl?.getAttribute("data-minimap-presence");
    if (arrivalKey) {
      arrivalEl?.style.setProperty("--minimap-alpha", String(state.presence.below));
    }
  });

  useEffect(() => {
    const canvasBox = canvasBoxRef.current;
    if (!canvasBox) return;
    const sync = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const isLit =
        diveMV.get().lit && canvasBox.querySelector("canvas[data-drawn]") != null;
      stage.toggleAttribute("data-lit", isLit);
    };
    const mo = new MutationObserver(sync);
    mo.observe(canvasBox, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-drawn"],
    });
    sync();
    return () => mo.disconnect();
  }, [diveMV]);

  return (
    <div
      id="top"
      ref={trackRef}
      data-page-builder-section="mainHeroSection"
      className="dive-track"
    >
      <m.div
        ref={stageRef}
        data-minimap-pin="true"
        style={{ "--takeover": takeover, visibility } as unknown as React.CSSProperties}
        className="group/stage bg-off-white relative isolate grid min-h-svh grid-cols-1 grid-rows-[auto_80vh] gap-x-16 text-black data-lit:pointer-events-none data-lit:bg-transparent lg:sticky lg:top-0 lg:z-2 lg:grid-cols-12 lg:grid-rows-1"
      >
        <div
          data-minimap-presence="hero-copy"
          className="flex flex-col gap-48 px-16 pt-160 pb-48 group-data-lit/stage:invisible lg:col-span-5 lg:translate-x-[calc(var(--takeover,0)*-96px)] lg:justify-center lg:pt-64 lg:pr-0 lg:pl-80 lg:opacity-[calc(1-var(--takeover,0)*1.5)]"
        >
          <div className="my-auto">
            <p className="text-caption-20 mb-20 font-mono uppercase">
              <AnimatedText>{HERO_DATA.eyebrow}</AnimatedText>
            </p>
            <h1 className="text-headline-20 mb-32 font-medium text-balance whitespace-pre-line">
              <AnimatedText animationDelay={0.1}>
                {HERO_DATA.title}
              </AnimatedText>
            </h1>
            <AnimatedText
              as="div"
              animationDelay={0.2}
              className="text-body-20 text-dark-grey flex w-full flex-col gap-[1em]"
            >
              <div className="empty:h-lh" data-text="true">
                {HERO_DATA.description}
              </div>
            </AnimatedText>
            <AnimatedContent animationDelay={0.3} className="mt-32">
              <div className="flex flex-wrap items-center gap-8">
                <SplitButton
                  variant="dark"
                  href={HERO_DATA.primaryCtaHref}
                  leftText={HERO_DATA.primaryCtaLabel}
                  rightText={HERO_DATA.primaryCtaSuffix}
                  showPulseDot
                />
                <SplitButton
                  variant="light"
                  leftText={HERO_DATA.resumeLabel}
                  {...HERO_DATA.resumeLink}
                />
                <MainHeroReel />
              </div>
            </AnimatedContent>
          </div>
          {children}
        </div>

        <figure
          ref={cellRef as React.RefObject<HTMLElement>}
          aria-hidden="true"
          data-minimap-presence="hero-art"
          className="relative overflow-hidden bg-black group-data-lit/stage:bg-transparent lg:z-1 lg:col-span-6 lg:col-start-7 lg:aspect-auto lg:overflow-visible lg:[clip-path:inset(0_0_0_calc(var(--takeover,0)*(-100%-16px)))]"
        >
          <div
            ref={canvasBoxRef}
            className="absolute inset-y-0 right-0 w-full bg-black group-data-lit/stage:bg-transparent lg:w-[calc(200%+16px)]"
          >
            <ViewportMount idle className="absolute inset-0">
              <SpiralScene camera={camera} alpha={hasDiveDistance} />
            </ViewportMount>
          </div>
        </figure>

        <div
          data-minimap-presence="hero-copy"
          className="absolute bottom-48 left-80 hidden group-data-lit/stage:invisible lg:block lg:translate-x-[calc(var(--takeover,0)*-96px)] lg:opacity-[calc(1-var(--takeover,0)*1.5)]"
        >
          <ScrollDiveCue getTravel={() => metricsMV.get().distance} />
        </div>
      </m.div>
    </div>
  );
}
