#!/usr/bin/env node
// Übernimmt Texte und Medien aus der gemeinsamen Inhaltsquelle des RevOpsPortfolios.
//
//   npm run inhalte           -> Dateien kopieren
//   npm run inhalte:pruefen   -> nur prüfen, Exit-Code 1 bei Abweichung
//
// Die Quelle ist der Ordner `inhalte/` im RevOpsPortfolio. Liegt das Repo woanders
// als ~/Projekte/RevOpsPortfolio, den Pfad über INHALTE_DIR angeben.
// Die kopierten Dateien hier nie von Hand ändern, der nächste Lauf überschreibt sie.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const QUELLE =
  process.env.INHALTE_DIR ?? join(homedir(), "Projekte/RevOpsPortfolio/inhalte");

// [Pfad in inhalte/, Pfad in diesem Repo]. Neue Medien hier eintragen.
const DATEIEN = [
  ["src/content.ts", "src/content/portfolio/content.ts"],
  ["public/data/media.json", "src/content/portfolio/media.json"],
  ...[
    "downloads/Marc-Poenisch-Lebenslauf.pdf",
    "images/marc.webp",
    "media/leadpilot-funnel-v4.webp",
    "media/leadpilot-scenario-compare-v4.webp",
    "media/leadpilot-arr-details-v4.webp",
    "media/leadpilot-sla.webp",
    "media/leadpilot-channels.webp",
    "media/leadpilot-unit-economics.webp",
    "media/leadpilot-dashboard.webp",
    "media/diagrams/leadpilot.svg",
    "media/lead-routing-detail.webp",
    "media/ki-prospecting.webp",
    "media/videos/leadpilot.mp4",
    "media/videos/leadpilot-poster.webp",
    "media/videos/leadpilot.vtt",
  ].map((pfad) => [`public/${pfad}`, `public/${pfad}`]),
];

if (!existsSync(QUELLE)) {
  console.error(`Inhaltsquelle nicht gefunden: ${QUELLE}\nPfad mit INHALTE_DIR=… angeben.`);
  process.exit(2);
}

const nurPruefen = process.argv.includes("--pruefen");
let abweichungen = 0;

for (const [von, nach] of DATEIEN) {
  const quelle = join(QUELLE, von);
  const ziel = join(ROOT, nach);
  if (!existsSync(quelle)) {
    console.error(`✗ fehlt in der Quelle: ${von}`);
    abweichungen += 1;
    continue;
  }
  if (existsSync(ziel) && readFileSync(quelle).equals(readFileSync(ziel))) {
    console.log(`✓ ${nach}`);
  } else if (nurPruefen) {
    console.error(`✗ weicht ab: ${nach}`);
    abweichungen += 1;
  } else {
    mkdirSync(dirname(ziel), { recursive: true });
    copyFileSync(quelle, ziel);
    console.log(`→ übernommen: ${nach}`);
  }
}

if (abweichungen) process.exit(1);
