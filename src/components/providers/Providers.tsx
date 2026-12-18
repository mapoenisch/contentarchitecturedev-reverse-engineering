"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig, LazyMotion, domAnimation } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { scrollToTarget } from "@/lib/utils";

const KEYBOARD_FOCUS_ATTR = "data-keyboard-focus";

function KeyboardFocusMode() {
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        root.setAttribute(KEYBOARD_FOCUS_ATTR, "");
      }
    };
    const onPointerDown = () => {
      root.removeAttribute(KEYBOARD_FOCUS_ATTR);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return null;
}

function InitialHashScroll() {
  const lenis = useLenis();
  const handledRef = useRef(false);

  useEffect(() => {
    if (!lenis || handledRef.current) return;
    handledRef.current = true;
    const { hash } = window.location;
    const [navEntry] = performance.getEntriesByType(
      "navigation"
    ) as PerformanceNavigationTiming[];
    if (
      hash &&
      navEntry?.type !== "reload" &&
      navEntry?.type !== "back_forward"
    ) {
      scrollToTarget(hash, { lenis });
    }
  }, [lenis]);

  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <ReactLenis root options={{ allowNestedScroll: true }}>
          <KeyboardFocusMode />
          <InitialHashScroll />
          {children}
        </ReactLenis>
      </LazyMotion>
    </MotionConfig>
  );
}
