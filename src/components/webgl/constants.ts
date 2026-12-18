export const QUAD_POSITIONS = new Float32Array([
  -0.5, -0.5, 0.5, -0.5, 0.5, 0.5, -0.5, -0.5, 0.5, 0.5, -0.5, 0.5,
]);

export const QUAD_UVS = new Float32Array([
  0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1,
]);

export const GLYPH_TEXT_COLOR = "#b3b3b3";
export const BENEFITS_BG_COLOR = "#191919";
export const HERO_SPIRAL_BG_COLOR = "#232323";

export function monoFont(px: number, weight = 400): string {
  const family =
    typeof document !== "undefined"
      ? getComputedStyle(document.documentElement)
          .getPropertyValue("--font-mono")
          .trim() || "ui-monospace, monospace"
      : "ui-monospace, monospace";
  return `${weight} ${Math.floor(px)}px ${family}`;
}

export function hexToRgbNorm(hex: string): [number, number, number] {
  const v = Number.parseInt(hex.slice(1), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge0 === edge1) return x < edge0 ? 0 : 1;
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function invSmoothstep(y: number): number {
  if (y <= 0) return 0;
  if (y >= 1) return 1;
  let t = y;
  for (let i = 0; i < 6; i++) {
    const t2 = t * t;
    const f = 3 * t2 - 2 * t2 * t - y;
    const df = 6 * t - 6 * t2;
    if (df === 0) break;
    t -= f / df;
  }
  return Math.max(0, Math.min(1, t));
}

export function wrapAngle(rad: number): number {
  return Math.atan2(Math.sin(rad), Math.cos(rad));
}
