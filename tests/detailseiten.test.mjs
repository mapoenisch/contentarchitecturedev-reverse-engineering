import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { CASE_ASCII } from "../src/content/ascii-art-cases.ts";
import { CASE_PAGES } from "../src/content/case-data.ts";
import { cases } from "../src/content/portfolio/content.ts";
import { LOCAL_PATHS } from "../src/lib/routes.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const leadpilot = CASE_PAGES.find((page) => page.slug === "leadpilot");
const source = cases.find((c) => c.slug === "leadpilot");
const plain = (text) => text.replaceAll("\u00a0", " ");

test("jede lokale Fallseite ist gebaut und umgekehrt", () => {
  assert.deepEqual(
    CASE_PAGES.map((page) => `/cases/${page.slug}`),
    LOCAL_PATHS.filter((path) => path.startsWith("/cases/"))
  );
});

test("das ARR-Zählwerk addiert alle Hebel aus content.ts", () => {
  const { start, drivers } = source.revenue.bridge;
  const counts = leadpilot.plan.groups
    .flatMap((group) => group.items)
    .filter((item) => item.count !== undefined)
    .map((item) => item.count);
  let sum = start;
  assert.deepEqual(counts, [start, ...drivers.map((driver) => (sum += driver.value))]);
  assert.equal(counts.at(-1), 619840);
  assert.match(plain(leadpilot.plan.counterLabel), /^619\.840 €/);
});

test("Entscheidungen, Befunde, Ergebnisse und Kennzahlen sind vollständig", () => {
  assert.deepEqual(
    leadpilot.approach.decisions.map((d) => plain(d.text)),
    source.decisions.map((d) => d.text)
  );
  assert.deepEqual(
    leadpilot.analysis.findings.map((f) => plain(f.text)),
    source.revenue.findings.map((f) => f.text)
  );
  assert.deepEqual(leadpilot.result.items, source.results);
  assert.equal(leadpilot.analysis.kpis.length, 6);
  assert.equal(leadpilot.analysis.funnel.filter((s) => s.highlight).length, 1);
});

test("Datenkontext steht an Bild, Beleg und Video", () => {
  for (const text of [
    leadpilot.hero.artNote,
    leadpilot.analysis.source,
    leadpilot.plan.captionBadge,
    leadpilot.work.videoNote,
  ]) {
    assert.match(text, /fiktiv/);
  }
});

test("alle Medien der Fallseite liegen in public/", () => {
  const { approach, work } = leadpilot;
  const files = [
    approach.diagram.src,
    work.video.src,
    work.video.poster,
    work.video.captions,
    ...work.screens.map((s) => s.src),
    ...work.moreScreens.map((s) => s.src),
  ];
  for (const file of files) assert.ok(existsSync(join(ROOT, "public", file)), file);
  for (const screen of work.screens) assert.ok(screen.ascii, `Raster fehlt: ${screen.src}`);
});

test("die Kapitel liegen lückenlos im Video", () => {
  const toSeconds = (time) => time.split(":").reduce((sum, part) => sum * 60 + Number(part), 0);
  const ranges = leadpilot.work.chapters.map((c) => c.label.split("–").map(toSeconds));
  ranges.forEach(([from, to], idx) => {
    assert.equal(from, leadpilot.work.chapters[idx].start);
    assert.ok(to > from);
    if (idx > 0) assert.equal(from, ranges[idx - 1][1]);
  });
});

test("die Navigation der Fallseite trifft vorhandene Abschnitte", () => {
  const dir = join(ROOT, "src/components");
  const markup = ["CaseAnalysis", "CaseWork", "CaseResult"]
    .map((name) => readFileSync(join(dir, `case/${name}.tsx`), "utf8"))
    .concat(readFileSync(join(dir, "sections/ContactSection.tsx"), "utf8"))
    .join("\n");
  for (const { href } of leadpilot.nav.filter((link) => link.href.startsWith("#"))) {
    assert.ok(markup.includes(`id="${href.slice(1)}"`), href);
  }
});

test("die Raster der Fallseiten sind vollständig", () => {
  for (const [key, art] of Object.entries(CASE_ASCII)) {
    assert.equal(art.cells.length, art.cols * art.rows, key);
  }
});
