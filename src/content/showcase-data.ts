// Projektgalerie und Kurzprofil. Fakten kommen aus portfolio/content.ts.

import { ASCII_ART, type AsciiArtSpec } from "./ascii-art.ts";
import { cases, profile } from "./portfolio/content.ts";
import { portfolioLink, type PortfolioLink } from "../lib/routes.ts";

export interface ShowcaseProject {
  id: string;
  number: string;
  title: string;
  /** Die Frage, die der Fall beantwortet. */
  question: string;
  /** Kennzeichnung der gezeigten Daten. */
  dataNote: string;
  link: PortfolioLink;
  stack: string[];
  status: string;
  alt: string;
  ascii: AsciiArtSpec;
  /** Nimmt im Raster die volle Breite ein. */
  wide?: boolean;
}

export interface ProfileSlide {
  key: string;
  text: string;
  name: string;
  role: string;
  avatarSrc: string;
  ascii: AsciiArtSpec;
}

type Slug = "leadpilot" | "lead-routing" | "ki-prospecting";

const CARD_COPY: Record<
  Slug,
  Pick<ShowcaseProject, "title" | "question" | "dataNote" | "alt" | "wide">
> = {
  leadpilot: {
    title: "LeadPilot",
    question: "Wo verliert LeadPilot Umsatz, und welcher Hebel bringt am meisten?",
    dataNote: "Fiktives Unternehmen · Dashboard v4.0",
    alt: "Sales Funnel 2025 im LeadPilot-Dashboard mit 1.776 Leads und 47 Neukunden",
    wide: true,
  },
  "lead-routing": {
    title: "Lead-Routing",
    question: "Wie bekommt jede Anfrage genau eine Zuständigkeit und eine Folgeaufgabe?",
    dataNote: "Synthetische Testdaten",
    alt: "Ergebnis eines Testfalls mit fünf Schritten von der Eingangsprüfung bis zur Folgeaufgabe",
  },
  "ki-prospecting": {
    title: "KI-Prospecting",
    question: "Zwei Profile hält die KI für relevant. Warum bekommt nur eines einen Kontaktentwurf?",
    dataNote: "50 synthetische Profile",
    alt: "Testprofile mit Punktzahl und aufgeschlüsselten Bewertungskriterien im Vergleich",
  },
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = cases.map((project) => {
  const slug = project.slug as Slug;
  return {
    id: slug,
    number: project.number,
    status: project.status,
    stack: project.stack,
    link: portfolioLink(`/cases/${slug}`),
    ascii: ASCII_ART[slug],
    ...CARD_COPY[slug],
  };
});

const portrait = { avatarSrc: "/images/marc.webp", ascii: ASCII_ART.marc };

export const PROFILE_SLIDES: ProfileSlide[] = [
  {
    key: "praxis",
    text: "Bei der Raiffeisen Waren GmbH in Erfurt habe ich über 30 Stammkunden aus dem Baustoffhandel betreut und jede Woche mehr als 20 Angebote geschrieben. Nachgefasst habe ich am Telefon.",
    name: "2019–2024",
    role: "Ausbildung & B2B-Kundenbetreuung",
    ...portrait,
  },
  {
    key: "weiterbildung",
    text: "Seit dem 18. Mai 2026 mache ich in Vollzeit die Weiterbildung zum Digital Sales Manager und arbeite dort mit HubSpot und Salesforce.",
    name: "Seit Mai 2026",
    role: "Digital Sales Manager, Weiterbildung",
    ...portrait,
  },
  {
    key: "ziel",
    text: "Ob die Stelle dann Inside Sales oder Sales Operations heißt, ist mir weniger wichtig als zwei Dinge: dass ich mit Kunden zu tun habe und dass die Daten im CRM stimmen.",
    name: profile.name,
    role: `${profile.city} · B2B-Vertrieb & CRM`,
    ...portrait,
  },
];
