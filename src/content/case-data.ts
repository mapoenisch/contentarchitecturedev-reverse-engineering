// Inhalte der Detailseiten unter /cases/…. Fakten kommen aus portfolio/content.ts und media.json.
// Überschriften, Kapitel und Kurztexte stammen aus gtm-portfolio/src/App.tsx und Revenue.tsx.

import type { AsciiArtSpec } from "./ascii-art.ts";
import { CASE_ASCII } from "./ascii-art-cases.ts";
import { getCase, keepUnits, numberFormat } from "./helpers.ts";
import { cases } from "./portfolio/content.ts";
import media from "./portfolio/media.json" with { type: "json" };
import type { FunnelRow, NavLinkItem, ReceiptData } from "./site-data.ts";
import { portfolioLink, type PortfolioLink } from "../lib/routes.ts";

export interface CaseImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Raster, das vor dem Bild steht, bis es ins Blickfeld kommt. */
  ascii?: AsciiArtSpec;
}

export interface CaseEntry {
  title: string;
  text: string;
}

export interface CaseChapter {
  label: string;
  /** Startpunkt im Video in Sekunden. */
  start: number;
  text: string;
}

export interface CaseFunnelStep {
  stage: string;
  value: string;
  rate: string;
  /** Anteil an der ersten Stufe, 0 bis 1. */
  share: number;
  highlight: boolean;
}

export interface CasePageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  nav: NavLinkItem[];
  hero: {
    title: string;
    lead: string;
    facts: { label: string; value: string }[];
    stack: string[];
    art: AsciiArtSpec;
    artAlt: string;
    artNote: string;
  };
  context: { heading: string; problem: string; goalHeading: string; goal: string };
  analysis: {
    heading: string;
    intro: string;
    source: string;
    funnelHeading: string;
    funnelNote: string;
    funnel: CaseFunnelStep[];
    kpiHeading: string;
    kpis: { label: string; value: string; target: string }[];
    findingsHeading: string;
    findings: CaseEntry[];
  };
  plan: ReceiptData;
  approach: {
    heading: string;
    decisions: CaseEntry[];
    diagram: CaseImage & { description: string[] };
  };
  work: {
    heading: string;
    video: { title: string; src: string; poster: string; captions: string };
    videoNote: string;
    chapters: CaseChapter[];
    screensHeading: string;
    screens: CaseImage[];
    moreLabel: string;
    moreScreens: CaseImage[];
  };
  contribution: { heading: string; items: string[]; note: string };
  result: {
    heading: string;
    items: string[];
    limitsHeading: string;
    limits: string;
    learningsHeading: string;
    learnings: string[];
    sourcesLabel: string;
    sources: string[];
  };
  related: {
    heading: string;
    text: string;
    chronicle: { label: string; link: PortfolioLink };
    cases: { name: string; category: string; link: PortfolioLink }[];
  };
}

const leadpilot = getCase("leadpilot");
const revenue = leadpilot.revenue;
if (!revenue) throw new Error("LeadPilot hat in content.ts keine Umsatzanalyse.");
const { bridge } = revenue;

const euro = (value: number) => `${numberFormat.format(value)}\u00a0€`;
const entries = (list: CaseEntry[]): CaseEntry[] =>
  list.map(({ title, text }) => ({ title, text: keepUnits(text) }));
const withAscii = (image: Omit<CaseImage, "ascii">): CaseImage => ({
  ...image,
  ascii: CASE_ASCII[image.src],
});

/** Jeder Hebel erhöht den ARR-Stand, den das Zählwerk beim Drucken der Zeile zeigt. */
let runningArr = bridge.start;
const driverRows: FunnelRow[] = bridge.drivers.map((driver) => {
  runningArr += driver.value;
  return {
    key: driver.label,
    label: keepUnits(driver.label),
    value: `+${euro(driver.value)}`,
    count: runningArr,
  };
});
const driverTotal = runningArr - bridge.start;

const firstStage = revenue.funnel[0].value;

const LEADPILOT: CasePageData = {
  slug: leadpilot.slug,
  metaTitle: `${leadpilot.name} · Marc Pönisch`,
  metaDescription:
    "Dashboard-CRM für ein fiktives B2B-SaaS-Unternehmen: Funnel, Lead-Übergabe, Unit Economics und Kundenbindung als Arbeitsprobe.",
  nav: [
    { href: "/#arbeitsproben", text: "Alle Fälle" },
    { href: "#analyse", text: "Analyse" },
    { href: "#loesungsweg", text: "Lösungsweg" },
    { href: "#arbeitsprobe", text: "Arbeitsprobe" },
    { href: "#ergebnis", text: "Ergebnis" },
    { href: "#kontakt", text: "Kontakt", showPulseDot: true },
  ],
  hero: {
    title: leadpilot.title,
    lead: leadpilot.short,
    facts: [
      { label: "Fall", value: leadpilot.name },
      { label: "Kontext", value: "Fiktives B2B-Unternehmen" },
      { label: "Mein Beitrag", value: "Konzept & Prüfung" },
      { label: "Umsetzung", value: "Mit KI-Coding-Agenten" },
      { label: "Stand", value: leadpilot.status.split(" · ").at(-1) ?? leadpilot.status },
    ],
    stack: leadpilot.stack,
    art: CASE_ASCII["/media/leadpilot-funnel-v4.webp"],
    artAlt: media.leadpilot.screenshots[0].alt,
    artNote: "Sales Funnel 2025 · fiktive Daten",
  },
  context: {
    heading: "Welche Frage dahintersteht.",
    problem: keepUnits(leadpilot.problem),
    goalHeading: "Das Ziel",
    goal: leadpilot.goal,
  },
  analysis: {
    heading: "Wo LeadPilot Umsatz verliert.",
    intro: revenue.intro,
    source: `${revenue.source} · fiktiv`,
    funnelHeading: "Der Funnel 2025",
    funnelNote: "Conversion zur Vorstufe",
    funnel: revenue.funnel.map((step) => ({
      stage: step.stage,
      value: numberFormat.format(step.value),
      rate: keepUnits(step.rate ?? "–"),
      share: step.value / firstStage,
      highlight: Boolean(step.parallel),
    })),
    kpiHeading: "Sechs Ziele, alle verfehlt",
    kpis: revenue.kpis.map((kpi) => ({
      label: kpi.label,
      value: keepUnits(kpi.value),
      target: keepUnits(kpi.target.replace("Ziel ", "")),
    })),
    findingsHeading: "Meine Analyse",
    findings: entries(revenue.findings),
  },
  plan: {
    heading: `Der Weg zu ${euro(bridge.target)} ARR.`,
    description:
      "Die beiden größten Hebel liegen nach dem ersten Kontakt: bei der Testphase und bei der Kundenbindung.",
    startLabel: "Plan 2026",
    captionBadge: "ARR in € · fiktiv",
    counterLabel: `${euro(runningArr)} ARR nach allen fünf Hebeln`,
    receiptTitle: "ARR-Plan 2026",
    receiptStatus: "12 Monate",
    groups: [
      {
        key: "start",
        label: "Ausgangswert",
        items: [
          {
            key: "arr-2025",
            label: "ARR 2025",
            value: euro(bridge.start),
            count: bridge.start,
          },
        ],
      },
      {
        key: "nach-kontakt",
        label: "Nach dem ersten Kontakt",
        items: driverRows.slice(0, 2),
      },
      { key: "weitere", label: "Weitere Hebel", items: driverRows.slice(2) },
      {
        key: "summe",
        label: "Ergebnis",
        items: [
          { key: "hebel", label: "Summe der Hebel", value: `+${euro(driverTotal)}` },
          { key: "ziel", label: "Planziel, gerundet", value: euro(bridge.target) },
        ],
      },
      {
        key: "gegenprobe",
        label: "Gegenprobe Simulation",
        note: "30 Tage",
        items: bridge.drivers.flatMap((driver) =>
          driver.simulated === undefined
            ? []
            : [
                {
                  key: `sim-${driver.label}`,
                  label: driver.label.split(" ")[0],
                  value: `+${euro(driver.simulated)}`,
                },
              ]
        ),
      },
      {
        key: "daten",
        label: "Datenkontext",
        items: [
          { key: "szenario", label: "Szenariodaten", value: "fiktiv" },
          { key: "quelle", label: "Faktenblatt", value: "v1.2" },
        ],
      },
    ],
  },
  approach: {
    heading: "Entscheidungen vor Werkzeugen.",
    decisions: entries(leadpilot.decisions),
    diagram: media.leadpilot.diagram,
  },
  work: {
    heading: "Den Ablauf greifbar machen.",
    video: {
      title: "Walkthrough: LeadPilot",
      src: media.leadpilot.video.src,
      poster: media.leadpilot.video.poster,
      captions: media.leadpilot.video.subtitles,
    },
    videoNote: "Walkthrough · 2:30 Minuten · fiktive Daten",
    chapters: [
      {
        label: "00:00–00:33",
        start: 0,
        text: "Die Umsatzlücke 2025 benennen und im Funnel den Engpass in der Testphase finden.",
      },
      {
        label: "00:33–01:26",
        start: 33,
        text: "Die Hebel Testphase und Kundenbindung belegen, Unit Economics einordnen und beide im Planmodell 2026 gegenrechnen.",
      },
      {
        label: "01:26–02:30",
        start: 86,
        text: "Im Dashboard-Editor einen Hebel-Monitor bauen, Live-Daten über n8n und Supabase zeigen, einen Alarm quittieren und den Plan 2026 ableiten.",
      },
    ],
    screensHeading: "Funnel, Szenarien und ARR in v4.0",
    screens: media.leadpilot.screenshots.map(withAscii),
    moreLabel: "Weitere Ansichten aus v2.5.0",
    moreScreens: media.leadpilot.additionalScreenshots.map(withAscii),
  },
  contribution: {
    heading: "Fachlich führen. Mit KI umsetzen.",
    items: leadpilot.contribution,
    note: "Ich baue mit KI-Coding-Agenten. Anforderungen, fachliche Regeln und die Abnahme der Ergebnisse verantworte ich selbst.",
  },
  result: {
    heading: "Was dabei herausgekommen ist.",
    items: leadpilot.results,
    limitsHeading: "Einordnung",
    limits: leadpilot.limits,
    learningsHeading: "Was ich daraus mitnehme",
    learnings: leadpilot.learnings,
    sourcesLabel: "Quellgrundlage",
    sources: leadpilot.sources,
  },
  related: {
    heading: "Weiter entdecken",
    text: "Die Geschichte von LeadPilot – von der ersten Idee bis zum Designsystem.",
    chronicle: { label: "Zur Projektchronik", link: portfolioLink("/leadpilot") },
    cases: cases
      .filter((c) => c.slug !== leadpilot.slug)
      .map((c) => ({
        name: c.name,
        category: c.category,
        link: portfolioLink(`/cases/${c.slug}`),
      })),
  },
};

/** Detailseiten, die es in dieser Variante gibt. Pfade zusätzlich in lib/routes.ts eintragen. */
export const CASE_PAGES: CasePageData[] = [LEADPILOT];
