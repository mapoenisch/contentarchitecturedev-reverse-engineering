"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { mergeRefs, cn } from "@/lib/utils";

interface ViewportMountProps {
  children: ReactNode;
  placeholder?: ReactNode;
  className?: string;
  rootMargin?: string;
  idle?: boolean;
  releaseMargin?: string;
}

function scheduleIdle(cb: () => void): () => void {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    const id = window.requestIdleCallback(cb, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const timer = globalThis.setTimeout(cb, 200);
  return () => globalThis.clearTimeout(timer);
}

function findScrollRoot(el: HTMLElement): HTMLElement | null {
  let curr = el.parentElement;
  while (curr) {
    const { overflowY } = getComputedStyle(curr);
    if (overflowY === "auto" || overflowY === "scroll") return curr;
    curr = curr.parentElement;
  }
  return null;
}

export function ViewportMount({
  children,
  placeholder = null,
  className,
  rootMargin = "400px",
  idle = false,
  releaseMargin,
}: ViewportMountProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || mounted) return;

    let cancelIdle: (() => void) | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        if (idle) {
          cancelIdle = scheduleIdle(() => setMounted(true));
        } else {
          setMounted(true);
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelIdle?.();
    };
  }, [mounted, rootMargin, idle]);

  useEffect(() => {
    const el = hostRef.current;
    if (!releaseMargin || !el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && !entry.isIntersecting) {
          setMounted(false);
        }
      },
      { root: findScrollRoot(el), rootMargin: releaseMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [releaseMargin]);

  return (
    <div ref={mergeRefs(hostRef)} className={cn("size-full", className)}>
      {mounted ? children : placeholder}
    </div>
  );
}
