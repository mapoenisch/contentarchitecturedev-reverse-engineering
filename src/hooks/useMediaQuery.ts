"use client";

import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string, initialValue = false): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => initialValue
  );
}

export function useIsLg(initial = true): boolean {
  return useMediaQuery("(min-width: 64rem)", initial);
}

const subscribeNoop = () => () => {};

export function useIsTouchDevice(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
    () => false
  );
}
