"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Ersetzt den gleichnamigen Hook aus motion/react. Dieser liefert im Browser schon beim
 * ersten Rendern `true`, während der Server ohne Einstellung rendert. Das unterschiedliche
 * Markup löste bei reduzierter Bewegung einen Hydration-Fehler aus.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}
