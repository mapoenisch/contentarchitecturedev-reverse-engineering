import { useEffect } from "react";

const presenceCounts = new Map<string, number>();
const listeners = new Set<() => void>();

let version = 0;

function notify() {
  version += 1;
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeMinimapPresence(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getMinimapPresenceSnapshot(): number {
  return version;
}

export function isMinimapPresent(key: string): boolean {
  return (presenceCounts.get(key) ?? 0) > 0;
}

/**
 * Registers presence of a named section/region so the persistent HUD Minimap
 * can reflect active scroll sections and reveal states.
 */
export function useMinimapPresence(key: string, active: boolean) {
  useEffect(() => {
    if (!active) return;
    presenceCounts.set(key, (presenceCounts.get(key) ?? 0) + 1);
    notify();
    return () => {
      const next = (presenceCounts.get(key) ?? 0) - 1;
      if (next <= 0) {
        presenceCounts.delete(key);
      } else {
        presenceCounts.set(key, next);
      }
      notify();
    };
  }, [key, active]);
}
