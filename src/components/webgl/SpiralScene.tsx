"use client";

import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";
import { useLenis } from "lenis/react";
import { buildSpiralAtlas } from "@/components/webgl/atlases";
import { HERO_SPIRAL_BG_COLOR } from "@/components/webgl/constants";
import { HoverBadge, bindStagePointers } from "@/components/webgl/HoverBadge";
import {
  createSpiralStage,
  type SpiralCamera,
  type SpiralStageHandle,
} from "@/components/webgl/spiral-engine";
import { useIsTouchDevice } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

const DEFAULT_CAMERA: SpiralCamera = {
  x: 0,
  y: 0,
  zoom: 1,
  twist: 0,
  light: 0,
  hidden: false,
};

const HOLD_LABELS = {
  idle: "Klicken & halten",
  holding: "Weiter halten",
  charged: "Loslassen",
} as const;

interface SpiralSceneProps {
  className?: string;
  camera?: MotionValue<SpiralCamera>;
  alpha?: boolean;
  entrance?: boolean;
}

export function SpiralScene({
  className,
  camera,
  alpha = false,
  entrance = true,
}: SpiralSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<SpiralStageHandle | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [holdState, setHoldState] = useState<"idle" | "holding" | "charged">("idle");
  const isTouch = useIsTouchDevice();

  useLenis((lenis) => {
    stageRef.current?.receive({ type: "scroll", velocity: lenis.velocity });
  });

  const badgeText =
    holdState === "idle" && isTouch ? "Tippen & halten" : HOLD_LABELS[holdState];

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.cssText =
      "position:absolute;inset:0;display:block;width:100%;height:100%;visibility:hidden";
    container.appendChild(canvas);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let drawn = false;
    let pointerHeld = false;

    const syncBg = () => {
      const lit = drawn && alpha && (camera?.get().light ?? 0) > 0;
      container.style.backgroundColor = lit ? "transparent" : HERO_SPIRAL_BG_COLOR;
    };

    const rect = container.getBoundingClientRect();
    const handle = createSpiralStage(
      canvas,
      {
        atlas: buildSpiralAtlas(),
        alpha,
        entrance,
        camera: camera?.get() ?? DEFAULT_CAMERA,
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
          drawn = true;
          canvas.style.visibility = "";
          canvas.toggleAttribute("data-drawn", true);
          syncBg();
        } else if (event.type === "charged" && pointerHeld) {
          setHoldState("charged");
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
      if (!signal.aborted) {
        handle.receive({ type: "atlas", atlas: buildSpiralAtlas() });
      }
    });

    const unsubCamera = camera?.on("change", (next) => {
      handle.receive({ type: "camera", camera: next });
      syncBg();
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

    const resetHold = () => {
      pointerHeld = false;
      setHoldState("idle");
    };

    bindStagePointers({
      container,
      signal,
      labelRef,
      setIsHovering,
      onPointerMove: (x, y) => handle.receive({ type: "pointer", kind: "move", x, y }),
      onPointerEnter: (x, y) => handle.receive({ type: "pointer", kind: "enter", x, y }),
      onPointerLeave: () => {
        handle.receive({ type: "leave" });
        resetHold();
      },
      onPointerDown: () => {
        pointerHeld = true;
        handle.receive({ type: "down" });
        setHoldState("holding");
      },
      onPointerUp: () => {
        handle.receive({ type: "up" });
        resetHold();
      },
    });

    return () => {
      stageRef.current = null;
      unsubCamera?.();
      ac.abort();
      io.disconnect();
      ro.disconnect();
      handle.dispose();
      canvas.remove();
      container.style.backgroundColor = HERO_SPIRAL_BG_COLOR;
    };
  }, [camera, alpha, entrance]);

  return (
    <div
      ref={hostRef}
      style={{ backgroundColor: HERO_SPIRAL_BG_COLOR }}
      className={cn(
        "relative size-full cursor-pointer overflow-hidden select-none",
        className
      )}
    >
      <HoverBadge labelRef={labelRef} isHovering={isHovering} text={badgeText} />
    </div>
  );
}
