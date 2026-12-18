"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useLenis } from "lenis/react";
import type { ShowcaseProject } from "@/content/showcase-data";
import { Panel } from "@/components/ui/Panel";
import { AnimatedDigits } from "@/components/motion/Reveal";
import { EASE_OUT_QUINT } from "@/lib/easings";

export const SHOWCASE_CREDITS_ATTR = "data-showcase-credits";

const POINTER_SPRING = { stiffness: 900, damping: 60, mass: 0.6 };
const SWAP_TRANSITION = { duration: 0.7, ease: EASE_OUT_QUINT };

function SeparatorSquare() {
  return (
    <span
      aria-hidden="true"
      className="mx-8 size-3 shrink-0 self-center bg-white/40"
    />
  );
}

function CreditTokens({
  items,
  trailing = false,
}: {
  items: readonly string[];
  trailing?: boolean;
}) {
  return (
    <>
      {items.map((item, idx) => (
        <Fragment key={`${idx}-${item}`}>
          {idx > 0 && <SeparatorSquare />}
          <span>{item}</span>
          {trailing && idx === items.length - 1 && <SeparatorSquare />}
        </Fragment>
      ))}
    </>
  );
}

function CreditsMarquee({ items }: { items: readonly string[] }) {
  const reduced = Boolean(useReducedMotion());
  const measureRef = useRef<HTMLSpanElement>(null);
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setContentWidth(el.getBoundingClientRect().width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [items]);

  if (contentWidth <= 230) {
    return (
      <span ref={measureRef} className="flex justify-self-end whitespace-nowrap">
        <CreditTokens items={items} />
      </span>
    );
  }

  return (
    <span
      className="relative block overflow-hidden mask-x-from-90% mask-x-to-100%"
      style={{ width: 230 }}
    >
      <m.span
        className="flex w-max whitespace-nowrap"
        animate={reduced ? { x: 0 } : { x: [0, -contentWidth] }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: contentWidth / 40, ease: "linear", repeat: Infinity }
        }
      >
        <span ref={measureRef} className="flex">
          <CreditTokens items={items} trailing />
        </span>
        <span aria-hidden="true" className="flex">
          <CreditTokens items={items} trailing />
        </span>
      </m.span>
    </span>
  );
}

function CreditsRollSlot({
  rollKey,
  reduceMotion,
  children,
}: {
  rollKey: string;
  reduceMotion: boolean;
  children: ReactNode;
}) {
  return (
    <span className="grid justify-items-end overflow-clip">
      <AnimatePresence initial={false}>
        <m.span
          key={rollKey}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={reduceMotion ? { duration: 0 } : SWAP_TRANSITION}
          className="col-start-1 row-start-1 flex"
        >
          {children}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

function CreditsCard({
  entryKey,
  entry,
  reduceMotion,
}: {
  entryKey: string;
  entry: ShowcaseProject;
  reduceMotion: boolean;
}) {
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  const [trackedKey, setTrackedKey] = useState(entryKey);
  const [swaps, setSwaps] = useState(0);

  if (trackedKey !== entryKey) {
    setTrackedKey(entryKey);
    setSwaps((s) => s + 1);
  }

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entryObs]) => {
      if (entryObs) setHeight((entryObs.target as HTMLElement).offsetHeight);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [entryKey]);

  const rows = useMemo(() => {
    const people = new Set(
      entry.credits.flatMap((c) => c.name.split(",").map((s) => s.trim()))
    );
    const awards = entry.awards.map((a) => `${a.organization} ${a.title}`);
    return [
      ["Credits", [...people]] as const,
      ["Awards", awards] as const,
    ];
  }, [entry]);

  return (
    <Panel className="w-360 p-6! lg:p-6!">
      <m.div
        initial={false}
        animate={{ height }}
        transition={reduceMotion ? { duration: 0 } : SWAP_TRANSITION}
        className="rounded-4 text-ui overflow-hidden bg-black font-mono text-white uppercase ring-1 ring-white/10"
      >
        <div
          ref={innerRef}
          className="grid grid-cols-[max-content_1fr] gap-x-24 gap-y-2 px-12 py-10 leading-18"
        >
          {entry.year ? (
            <>
              <span className="text-white/55">Year</span>
              <span className="justify-self-end">
                <AnimatedDigits turn={swaps} className="tabular-nums">
                  {String(entry.year)}
                </AnimatedDigits>
              </span>
            </>
          ) : null}

          {rows.map(([label, items]) =>
            items.length > 0 ? (
              <Fragment key={label}>
                <span className="text-white/55">{label}</span>
                <span className="justify-self-end">
                  <CreditsRollSlot
                    rollKey={`${entryKey}:${swaps}`}
                    reduceMotion={reduceMotion}
                  >
                    <CreditsMarquee items={items} />
                  </CreditsRollSlot>
                </span>
              </Fragment>
            ) : null
          )}
        </div>
      </m.div>
    </Panel>
  );
}

interface ShowcaseCreditsAreaProps {
  entries: Record<string, ShowcaseProject>;
  children: ReactNode;
}

export function ShowcaseCreditsArea({
  entries,
  children,
}: ShowcaseCreditsAreaProps) {
  const reduced = Boolean(useReducedMotion());
  const areaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const clearTimerRef = useRef(0);

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [cardSize, setCardSize] = useState({ width: 372, height: 80 });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, POINTER_SPRING);
  const springY = useSpring(rawY, POINTER_SPRING);

  const positionCard = useCallback(
    (pt: { x: number; y: number }, immediate: boolean) => {
      const flipX = pt.x + 20 + cardSize.width > window.innerWidth - 16;
      const flipY = pt.y + 20 + cardSize.height > window.innerHeight - 16;
      const nextX = flipX ? pt.x - 20 - cardSize.width : pt.x + 20;
      const nextY = flipY
        ? Math.max(16, pt.y - 20 - cardSize.height)
        : pt.y + 20;

      rawX.set(nextX);
      rawY.set(nextY);
      if (immediate) {
        springX.jump(nextX);
        springY.jump(nextY);
      }
    },
    [rawX, rawY, springX, springY, cardSize.width, cardSize.height]
  );

  const hitTest = useCallback(
    (pt: { x: number; y: number }) => {
      const el = document.elementFromPoint(pt.x, pt.y);
      const item =
        el && areaRef.current?.contains(el)
          ? el.closest(`[${SHOWCASE_CREDITS_ATTR}]`)
          : null;
      const id = item?.getAttribute(SHOWCASE_CREDITS_ATTR) ?? null;
      return id && entries[id] ? id : null;
    },
    [entries]
  );

  const scheduleActive = useCallback((nextId: string | null) => {
    window.clearTimeout(clearTimerRef.current);
    if (nextId) {
      setActiveKey(nextId);
    } else {
      clearTimerRef.current = window.setTimeout(() => setActiveKey(null), 180);
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const pt = { x: e.clientX, y: e.clientY };
      pointerRef.current = pt;
      positionCard(pt, activeKey === null || reduced);
      scheduleActive(hitTest(pt));
    },
    [activeKey, reduced, positionCard, scheduleActive, hitTest]
  );

  const handlePointerLeave = useCallback(() => {
    window.clearTimeout(clearTimerRef.current);
    pointerRef.current = null;
    setActiveKey(null);
  }, []);

  useLenis(() => {
    if (pointerRef.current) {
      scheduleActive(hitTest(pointerRef.current));
    }
  });

  useEffect(() => {
    if (pointerRef.current) positionCard(pointerRef.current, reduced);
  }, [positionCard, reduced]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !activeKey) return;
    const ro = new ResizeObserver(([obs]) => {
      if (obs) {
        setCardSize({
          width: obs.contentRect.width,
          height: obs.contentRect.height,
        });
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeKey]);

  useEffect(() => () => window.clearTimeout(clearTimerRef.current), []);

  const activeEntry = activeKey ? entries[activeKey] : undefined;

  return (
    <div
      ref={areaRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}

      <m.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        className="pointer-events-none fixed top-0 left-0 z-50 will-change-transform"
      >
        <AnimatePresence>
          {activeEntry && activeKey && (
            <m.div
              key="credits-tag"
              ref={cardRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.15 }}
            >
              <CreditsCard
                entryKey={activeKey}
                entry={activeEntry}
                reduceMotion={reduced}
              />
            </m.div>
          )}
        </AnimatePresence>
      </m.div>
    </div>
  );
}
