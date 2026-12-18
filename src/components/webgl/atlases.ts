import { monoFont } from "@/components/webgl/constants";
import { SPIRAL_TEXT } from "@/content/glyph-phrases";

export { SPIRAL_TEXT };

export interface AtlasBitmap {
  width: number;
  height: number;
  pixels: Uint8ClampedArray;
}

export const SPIRAL_DOT_INDEX = SPIRAL_TEXT.indexOf(".");
export const SPIRAL_ATLAS_COLS = 8;
export const SPIRAL_ATLAS_ROWS = Math.ceil(SPIRAL_TEXT.length / SPIRAL_ATLAS_COLS);

export function buildSpiralAtlas(): AtlasBitmap {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64 * SPIRAL_ATLAS_ROWS;
  const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
  if (!ctx) {
    return {
      width: canvas.width,
      height: canvas.height,
      pixels: new Uint8ClampedArray(canvas.width * canvas.height * 4),
    };
  }

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = monoFont(57.6);

  for (let i = 0; i < SPIRAL_TEXT.length; i++) {
    const cx = ((i % SPIRAL_ATLAS_COLS) + 0.5) * 64;
    const cy = (Math.floor(i / SPIRAL_ATLAS_COLS) + 0.55) * 64;
    const ch = SPIRAL_TEXT[i] ?? "";
    if (ch === ".") {
      ctx.beginPath();
      ctx.arc(cx, cy, 5.76, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.fillText(ch, cx, cy);
  }

  return {
    width: canvas.width,
    height: canvas.height,
    pixels: ctx.getImageData(0, 0, canvas.width, canvas.height).data,
  };
}

export const CLAIMS_ATLAS_COLS = 4;

const claimsAtlasCache = new Map<string, AtlasBitmap>();

export function buildClaimsAtlas(
  glyphs: string,
  glyphAspect: number
): AtlasBitmap {
  const cellW = Math.max(8, Math.round(64 * glyphAspect));
  const fontsLoaded =
    typeof document !== "undefined" && document.fonts?.status === "loaded";
  const cacheKey = fontsLoaded ? `${glyphs}:${cellW}` : null;
  if (cacheKey) {
    const hit = claimsAtlasCache.get(cacheKey);
    if (hit) return hit;
  }

  const rows = Math.ceil(glyphs.length / CLAIMS_ATLAS_COLS);
  const canvas = document.createElement("canvas");
  canvas.width = CLAIMS_ATLAS_COLS * cellW;
  canvas.height = 64 * rows;

  const fallback: AtlasBitmap = {
    width: canvas.width,
    height: canvas.height,
    pixels: new Uint8ClampedArray(canvas.width * canvas.height * 4),
  };

  const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: true });
  if (!ctx) return fallback;

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = monoFont(47.36, 500);

  for (let i = 0; i < glyphs.length; i++) {
    const col = i % CLAIMS_ATLAS_COLS;
    const row = Math.floor(i / CLAIMS_ATLAS_COLS);
    ctx.fillText(glyphs[i] ?? " ", (col + 0.5) * cellW, (row + 0.58) * 64);
  }

  fallback.pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  if (cacheKey) {
    claimsAtlasCache.set(cacheKey, fallback);
  }
  return fallback;
}
