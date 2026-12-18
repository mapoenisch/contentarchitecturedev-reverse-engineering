import { cases } from "./portfolio/content.ts";

export const numberFormat = new Intl.NumberFormat("de-DE");

/** Hält Zahl und Einheit im Fließtext zusammen. */
export function keepUnits(text: string): string {
  return text.replace(/ ([%€])/g, "\u00a0$1");
}

export function getCase(slug: string) {
  const found = cases.find((c) => c.slug === slug);
  if (!found) throw new Error(`Fall fehlt in content.ts: ${slug}`);
  return found;
}
