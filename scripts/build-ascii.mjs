#!/usr/bin/env node
// Erzeugt die ASCII-Raster für Projektgalerie und Profilkarten aus den eigenen Bildern.
//
//   npm run ascii
//
// Format wie in AsciiImage.tsx erwartet: ein Zeichen je Zelle, Zeichencode 33 + Helligkeit (0–63).
// `invert` kehrt helle Oberflächen um, damit die Schrift auf dunklem Grund leuchtet.
// `focusY` entspricht `object-position: 50% <focusY>`, damit Raster und Bild deckungsgleich sind.

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const LEVELS = 64;

const BILDER = {
  leadpilot: { src: "/media/leadpilot-funnel-v4.webp", cols: 240, rows: 74, aspect: 16 / 9, focusY: 0.1 },
  "lead-routing": { src: "/media/lead-routing-detail.webp", cols: 120, rows: 37, aspect: 16 / 9, focusY: 0, invert: true },
  "ki-prospecting": { src: "/media/ki-prospecting.webp", cols: 120, rows: 37, aspect: 16 / 9, focusY: 0.75, invert: true },
  marc: { src: "/images/marc.webp", cols: 32, rows: 18, aspect: 1, focusY: 0 },
};

/**
 * Raster der Detailseiten. Sie liegen in einer eigenen Datei, damit die Startseite sie nicht mitlädt.
 * Schlüssel ist der Bildpfad, das Raster zeigt immer das ganze Bild.
 */
const FALL_BILDER = {
  "/media/leadpilot-funnel-v4.webp": { cols: 128, aspect: 1440 / 1900 },
  "/media/leadpilot-scenario-compare-v4.webp": { cols: 110, aspect: 1100 / 968 },
  "/media/leadpilot-arr-details-v4.webp": { cols: 110, aspect: 1440 / 1000 },
};
/** Höhe einer Zelle im Verhältnis zur Breite, wie bei den Rastern der Startseite. */
const ZELLE = 1.82;
/** Hellt die dunklen Dashboards auf, damit ihr Aufbau im Raster erkennbar ist. */
const FALL_GAMMA = 0.6;

async function raster({ src, cols, rows, aspect, focusY, invert = false, gamma = 1 }) {
  const bild = sharp(join(ROOT, "public", src));
  const { width, height } = await bild.metadata();
  const cropHeight = Math.min(height, Math.round(width / aspect));
  const cropWidth = Math.min(width, Math.round(cropHeight * aspect));
  const { data, info } = await bild
    .extract({
      left: Math.round((width - cropWidth) / 2),
      top: Math.round((height - cropHeight) * focusY),
      width: cropWidth,
      height: cropHeight,
    })
    .flatten({ background: "#ffffff" })
    .resize(cols, rows, { fit: "fill" })
    .greyscale()
    .normalise()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let cells = "";
  for (let i = 0; i < cols * rows; i++) {
    const value = data[i * info.channels] / 255;
    const level = Math.round((invert ? 1 - value : value) ** gamma * (LEVELS - 1));
    cells += String.fromCharCode(33 + level);
  }
  return { cells, cols, rows, levels: LEVELS, aspect, src, focusY };
}

const eintraege = {};
for (const [key, spec] of Object.entries(BILDER)) eintraege[key] = await raster(spec);

const fallEintraege = {};
for (const [src, { cols, aspect }] of Object.entries(FALL_BILDER)) {
  const rows = Math.round(cols / aspect / ZELLE);
  fallEintraege[src] = await raster({ src, cols, rows, aspect, focusY: 0, gamma: FALL_GAMMA });
}

writeFileSync(
  join(ROOT, "src/content/ascii-art.ts"),
  `// Erzeugt von scripts/build-ascii.mjs. Nicht von Hand ändern.

export interface AsciiArtSpec {
  cells: string;
  cols: number;
  rows: number;
  levels: number;
  aspect: number;
  /** Quellbild des Rasters, relativ zu public/. */
  src: string;
  /** Senkrechter Bildausschnitt, entspricht object-position. */
  focusY: number;
}

export const ASCII_ART = ${JSON.stringify(eintraege, null, 2)} satisfies Record<string, AsciiArtSpec>;
`
);
writeFileSync(
  join(ROOT, "src/content/ascii-art-cases.ts"),
  `// Erzeugt von scripts/build-ascii.mjs. Nicht von Hand ändern.

import type { AsciiArtSpec } from "./ascii-art.ts";

/** Raster der Detailseiten, Schlüssel ist der Bildpfad. */
export const CASE_ASCII: Record<string, AsciiArtSpec> = ${JSON.stringify(fallEintraege, null, 2)};
`
);
console.log(`${Object.keys(eintraege).length + Object.keys(fallEintraege).length} ASCII-Raster geschrieben.`);
