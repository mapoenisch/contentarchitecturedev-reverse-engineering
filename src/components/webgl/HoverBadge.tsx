"use client";

import type { RefObject } from "react";
import { useIsTouchDevice } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface HoverBadgeProps {
  labelRef: RefObject<HTMLDivElement | null>;
  isHovering: boolean;
  text?: string;
}

export function HoverBadge({
  labelRef,
  isHovering,
  text = "Klicken",
}: HoverBadgeProps) {
  const isTouch = useIsTouchDevice();

  if (isTouch) {
    return (
      <div
        aria-hidden="true"
        className="text-caption-10 pointer-events-none absolute top-16 right-16 z-2 bg-white p-2 font-mono whitespace-nowrap text-black uppercase select-none"
      >
        {text}
      </div>
    );
  }

  return (
    <div
      ref={labelRef}
      aria-hidden="true"
      className={cn(
        "text-caption-10 pointer-events-none absolute top-0 left-0 z-2 translate-x-20 translate-y-20 bg-white p-2 font-mono whitespace-nowrap text-black uppercase transition-opacity duration-150 select-none",
        isHovering ? "opacity-100" : "opacity-0"
      )}
    >
      {text}
    </div>
  );
}

export interface StagePointerBindings {
  container: HTMLElement;
  signal: AbortSignal;
  labelRef: RefObject<HTMLDivElement | null>;
  setIsHovering: (hover: boolean) => void;
  onPointerMove?: (x: number, y: number) => void;
  onPointerEnter?: (x: number, y: number) => void;
  onPointerLeave?: () => void;
  onPointerDown?: (x: number, y: number) => void;
  onPointerUp?: (x: number, y: number) => void;
  onClick?: (x: number, y: number) => void;
}

export function bindStagePointers({
  container,
  signal,
  labelRef,
  setIsHovering,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  onClick,
}: StagePointerBindings) {
  const toLocal = (e: PointerEvent | MouseEvent) => {
    const rect = container.getBoundingClientRect();
    return { localX: e.clientX - rect.left, localY: e.clientY - rect.top };
  };

  const positionBadge = (x: number, y: number) => {
    const el = labelRef.current;
    if (el) {
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
    }
  };

  const resetHover = () => {
    onPointerLeave?.();
    setIsHovering(false);
  };

  container.addEventListener(
    "pointermove",
    (e) => {
      const { localX, localY } = toLocal(e);
      positionBadge(localX, localY);
      setIsHovering(true);
      onPointerMove?.(localX, localY);
    },
    { passive: true, signal }
  );

  container.addEventListener(
    "pointerenter",
    (e) => {
      const { localX, localY } = toLocal(e);
      positionBadge(localX, localY);
      onPointerEnter?.(localX, localY);
      setIsHovering(true);
    },
    { signal }
  );

  container.addEventListener("pointerleave", resetHover, { signal });
  container.addEventListener("pointercancel", resetHover, { signal });

  container.addEventListener(
    "pointerdown",
    (e) => {
      const { localX, localY } = toLocal(e);
      onPointerDown?.(localX, localY);
    },
    { signal }
  );

  container.addEventListener(
    "pointerup",
    (e) => {
      const { localX, localY } = toLocal(e);
      onPointerUp?.(localX, localY);
    },
    { signal }
  );

  container.addEventListener(
    "click",
    (e) => {
      const { localX, localY } = toLocal(e);
      onClick?.(localX, localY);
    },
    { signal }
  );
}
