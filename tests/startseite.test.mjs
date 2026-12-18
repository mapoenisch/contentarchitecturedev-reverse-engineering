import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { ASCII_ART } from "../src/content/ascii-art.ts";
import {
  BENEFITS_PHRASE,
  CLAIMS_GLYPHS,
  SEAM_PHRASE,
  SHOWCASE_PHRASE,
  SPIRAL_TEXT,
} from "../src/content/glyph-phrases.ts";
import { cases, certificates, profile } from "../src/content/portfolio/content.ts";
import { PROFILE_SLIDES, SHOWCASE_PROJECTS } from "../src/content/showcase-data.ts";
import {
  BENEFITS_DATA,
  CONTACT_DATA,
  DRAWER_DATA,
  FUNNEL_DATA,
  HERO_DATA,
  NAV_LINKS,
} from "../src/content/site-data.ts";
import { LOCAL_PATHS, portfolioLink } from "../src/lib/routes.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ANCHORS = ["#top", "#kompetenzen", "#arbeitsproben", "#profil", "#kontakt"];

function sourceFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css|svg)$/.test(entry.name) ? [path] : [];
  });
}

function collectHrefs(value, found = []) {
  if (Array.isArray(value)) value.forEach((v) => collectHrefs(v, found));
  else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) {
      if (typeof v === "string" && /(^href|Href|Src)$/.test(key)) found.push(v);
      else collectHrefs(v, found);
    }
  }
  return found;
}

test("der Funnel entspricht content.ts und endet auf 47 Neukunden", () => {
  const funnel = cases.find((c) => c.slug === "leadpilot").revenue.funnel;
  const counted = FUNNEL_DATA.groups
    .flatMap((g) => g.items)
    .filter((i) => i.count !== undefined);
  assert.deepEqual(
    counted.map((i) => [i.label, i.count]),
    funnel.filter((s) => !s.parallel).map((s) => [s.stage, s.value])
  );
  assert.equal(counted.at(-1).count, 47);
});

test("der Beleg nennt Engpass, Ziel und Datenkontext", () => {
  const text = JSON.stringify(FUNNEL_DATA);
  for (const part of ["264", "18 %", "26 %", "fiktiv", "2025", "Engpass"]) {
    assert.ok(text.includes(part), `fehlt: ${part}`);
  }
});

test("die Galerie zeigt alle Fälle, LeadPilot zuerst und groß", () => {
  assert.deepEqual(SHOWCASE_PROJECTS.map((p) => p.id), cases.map((c) => c.slug));
  assert.deepEqual(SHOWCASE_PROJECTS.map((p) => Boolean(p.wide)), [true, false, false]);
  for (const p of SHOWCASE_PROJECTS) {
    assert.ok(p.question.endsWith("?"), p.id);
    assert.match(p.dataNote, /fiktiv|synthetisch/i);
  }
});

test("die Kompetenzblöcke führen zu den drei Fällen", () => {
  assert.deepEqual(
    BENEFITS_DATA.items.map((i) => i.path),
    ["/cases/leadpilot", "/cases/lead-routing", "/cases/ki-prospecting"]
  );
});

test("Kontakt, Lebenslauf und Nachweise sind direkt verlinkt", () => {
  const hrefs = CONTACT_DATA.directLinks.map((l) => l.href);
  assert.ok(hrefs.includes(`mailto:${profile.email}`));
  assert.ok(hrefs.includes(profile.resume));
  assert.ok(hrefs.includes(portfolioLink("/nachweise").href));
  assert.ok(JSON.stringify(CONTACT_DATA).includes(String(certificates.length)));
});

test("noch fehlende Unterseiten zeigen auf die Live-Seite", () => {
  assert.deepEqual(portfolioLink("/cases/lead-routing"), {
    href: "https://marc-poenisch.de/cases/lead-routing",
    target: "_blank",
    rel: "noopener noreferrer",
  });
  assert.deepEqual(portfolioLink("/#kontakt"), { href: "/#kontakt" });
});

test("alle lokalen Dateien und Anker existieren", () => {
  const hrefs = collectHrefs([
    HERO_DATA,
    NAV_LINKS,
    CONTACT_DATA,
    DRAWER_DATA,
    SHOWCASE_PROJECTS,
    PROFILE_SLIDES,
  ]);
  assert.ok(hrefs.length > 15);
  for (const href of hrefs) {
    if (/^(https:|mailto:)/.test(href) || LOCAL_PATHS.includes(href)) continue;
    if (href.includes("#")) {
      assert.ok(ANCHORS.includes(href.slice(href.indexOf("#"))), href);
    } else {
      assert.ok(existsSync(join(ROOT, "public", href)), href);
    }
  }
});

test("die ASCII-Raster sind vollständig", () => {
  for (const [key, art] of Object.entries(ASCII_ART)) {
    assert.equal(art.cells.length, art.cols * art.rows, key);
    for (const ch of art.cells) {
      const level = ch.charCodeAt(0) - 33;
      assert.ok(level >= 0 && level < art.levels, key);
    }
  }
});

test("die WebGL-Texte passen in ihre Zeichenatlanten", () => {
  assert.equal(SPIRAL_TEXT.split(".").length - 1, 1, "Spirale braucht genau einen Punkt");
  assert.ok(SPIRAL_TEXT.endsWith("."));
  for (const phrase of [BENEFITS_PHRASE, SHOWCASE_PHRASE]) {
    for (const ch of phrase) assert.ok(CLAIMS_GLYPHS.includes(ch), `Zeichen fehlt: ${ch}`);
  }
  // GlyphSeam speichert den Zeichenindex in einem Uint8Array.
  assert.ok(SEAM_PHRASE.length <= 256);
});

test("in src/ und public/ ist kein Inhalt der Referenz übrig", () => {
  const forbidden =
    /lunardi|awwwards|cssda|sanity|black ?friday|the content architecture|contentarchitecture\.dev|good ?fella|€549/i;
  for (const file of sourceFiles(join(ROOT, "src"))) {
    const match = forbidden.exec(readFileSync(file, "utf8"));
    assert.equal(match, null, `${file}: ${match?.[0]}`);
  }
  for (const dir of ["media/showcase", "media/avatars", "media/video"]) {
    assert.equal(existsSync(join(ROOT, "public", dir)), false, dir);
  }
});
