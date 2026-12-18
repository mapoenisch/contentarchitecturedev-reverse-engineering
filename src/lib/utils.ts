import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type Lenis from "lenis";
import type { Ref, RefObject } from "react";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (value: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(value);
      } else {
        (ref as RefObject<T | null>).current = value;
      }
    }
  };
}

export function scrollToTarget(
  target: string | HTMLElement,
  options?: { lenis?: Lenis | null; immediate?: boolean }
) {
  const el =
    typeof target === "string"
      ? (document.querySelector(target) as HTMLElement | null)
      : target;
  if (!el) return;

  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (options?.lenis) {
    options.lenis.scrollTo(el, {
      immediate: Boolean(options.immediate || prefersReduced),
    });
    return;
  }

  el.scrollIntoView({
    behavior: prefersReduced || options?.immediate ? "auto" : "smooth",
  });
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function hexToRgbNormalized(hex: string): [number, number, number] {
  const parsed = Number.parseInt(hex.slice(1), 16);
  return [
    ((parsed >> 16) & 255) / 255,
    ((parsed >> 8) & 255) / 255,
    (parsed & 255) / 255,
  ];
}
