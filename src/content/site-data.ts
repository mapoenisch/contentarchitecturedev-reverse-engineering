// Inhalte der Startseite. Zahlen und Fakten kommen aus portfolio/content.ts.
// Profil-, Kontakt- und Galerietexte stammen aus gtm-portfolio/src/App.tsx im RevOpsPortfolio.

import { getCase, keepUnits, numberFormat } from "./helpers.ts";
import { certificates, profile } from "./portfolio/content.ts";
import { portfolioLink } from "../lib/routes.ts";

export interface NavLinkItem {
  href: string;
  text: string;
  target?: "_blank";
  rel?: string;
  showPulseDot?: boolean;
}

export interface FunnelRow {
  key: string;
  label: string;
  value: string;
  /** Wert, auf den das Zählwerk springt, sobald die Zeile gedruckt ist. */
  count?: number;
}

export interface FunnelGroup {
  key: string;
  label: string;
  note?: string;
  items: FunnelRow[];
}

/** Inhalt eines Abschnitts mit gedrucktem Beleg und Zählwerk. */
export interface ReceiptData {
  heading: string;
  description: string;
  /** Beschriftung des Zählwerks, bevor die erste Zeile gedruckt ist. */
  startLabel: string;
  captionBadge: string;
  /** Endstand des Zählwerks für Screenreader. */
  counterLabel: string;
  receiptTitle: string;
  receiptStatus: string;
  groups: FunnelGroup[];
}

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  description: string;
  path: string;
  linkLabel: string;
  offsetClass: string;
}

export interface ContactOption {
  key: string;
  name: string;
  display: string;
  kicker: string;
  badge: string;
  highlight: string;
  note: string;
  action: { left: string; right: string; href: string; target?: "_blank"; rel?: string };
}

const leadpilot = getCase("leadpilot");
const revenue = leadpilot.revenue;
if (!revenue) throw new Error("LeadPilot hat in content.ts keine Umsatzanalyse.");

function stage(name: string) {
  const found = revenue!.funnel.find((s) => s.stage === name);
  if (!found) throw new Error(`Funnel-Stufe fehlt in content.ts: ${name}`);
  return found;
}

function countRow(name: string): FunnelRow {
  const { value } = stage(name);
  return { key: name, label: name, value: numberFormat.format(value), count: value };
}

function rateRow(from: string, to: string): FunnelRow {
  return { key: `${from}-${to}`, label: `${from} → ${to}`, value: stage(to).rate ?? "" };
}

const trialToPaid = revenue.kpis.find((k) => k.label === "Trial-to-Paid");
if (!trialToPaid) throw new Error("Trial-to-Paid fehlt in content.ts.");

const resumeLink = {
  href: profile.resume,
  target: "_blank" as const,
  rel: "noopener noreferrer",
};

export const NAV_LINKS: NavLinkItem[] = [
  { href: "/#arbeitsproben", text: "Arbeitsproben" },
  { href: "/#profil", text: "Profil" },
  { ...portfolioLink("/nachweise"), text: "Nachweise" },
  { href: "/#kontakt", text: "Kontakt", showPulseDot: true },
];

export const ANNOUNCEMENT_TEXT = `${profile.name} · B2B-Vertrieb & CRM · ${profile.city} · Weiterbildung zum Digital Sales Manager bis Februar 2027 ·`;

export const HERO_DATA = {
  eyebrow: `${profile.name} · B2B-Vertrieb & CRM`,
  title: "Vertrieb kennen.\nProzesse weiterdenken.",
  description:
    "Ich komme aus dem B2B-Vertrieb. Heute verbinde ich diese Erfahrung mit CRM, Daten und KI – und baue digitale Vertriebsprozesse in eigenen Praxisprojekten direkt nach.",
  primaryCtaLabel: "Arbeitsproben",
  primaryCtaSuffix: "ansehen",
  primaryCtaHref: "/#arbeitsproben",
  resumeLabel: "Lebenslauf als PDF",
  resumeLink,
  reelButtonText: "Walkthrough",
  reelTitle: "LeadPilot-Walkthrough: von der Umsatzlücke zum Plan 2026",
  reelPreviewSrc: "/media/videos/leadpilot-preview.webp",
  reelPosterSrc: "/media/videos/leadpilot-poster.webp",
  reelVideoSrc: "/media/videos/leadpilot.mp4",
  reelCaptionsSrc: "/media/videos/leadpilot.vtt",
};

export const FUNNEL_DATA: ReceiptData = {
  heading: `${revenue.findings[0].title}.`,
  description: keepUnits(`Aus ${stage("Testversionen").value} Testversionen wurden ${stage("Neukunden").value} Kunden. Das sind ${trialToPaid.value}, das Ziel lag bei ${trialToPaid.target.replace("Ziel ", "")}. LeadPilot ist ein fiktives B2B-SaaS-Unternehmen, alle Werte sind Szenariodaten.`),
  startLabel: "Leads",
  captionBadge: "LeadPilot 2025 · fiktiv",
  counterLabel: `${stage("Neukunden").value} Neukunden`,
  receiptTitle: "LeadPilot-Funnel",
  receiptStatus: "Geschäftsjahr 2025",
  groups: [
    {
      key: "marketing",
      label: "Marketing",
      items: [countRow("Leads"), countRow("MQL"), rateRow("Leads", "MQL")],
    },
    {
      key: "vertrieb",
      label: "Vertrieb",
      items: [countRow("SQL"), rateRow("MQL", "SQL")],
    },
    {
      key: "testphase",
      label: "Testphase",
      note: "Engpass",
      items: [
        {
          key: "testversionen",
          label: "Testversionen",
          value: numberFormat.format(stage("Testversionen").value),
        },
        { key: "trial-to-paid", label: trialToPaid.label, value: trialToPaid.value },
        {
          key: "trial-to-paid-ziel",
          label: "Ziel",
          value: trialToPaid.target.replace("Ziel ", ""),
        },
      ],
    },
    {
      key: "abschluss",
      label: "Abschluss",
      items: [
        countRow("Angebote"),
        rateRow("SQL", "Angebote"),
        countRow("Neukunden"),
        rateRow("Angebote", "Neukunden"),
      ],
    },
    {
      key: "hebel",
      label: "Hebel im Plan 2026",
      note: "ARR",
      items: revenue.bridge.drivers.slice(0, 2).map((driver) => ({
        key: driver.label,
        label: driver.label,
        value: `+${numberFormat.format(driver.value)} €`,
      })),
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
};

export const BENEFITS_DATA = {
  heading: "Vertriebspraxis.\nKlare Prozesse.\nDigitale Umsetzung.",
  description:
    "Für die Arbeitsproben lege ich die fachlichen Regeln fest und lasse KI-Coding-Agenten den Code schreiben. Ob das Ergebnis stimmt, prüfe ich selbst.",
  items: [
    {
      id: "funnel",
      number: "001",
      title: "Funnel und Kennzahlen",
      description:
        "Jede Funnel-Stufe mit Conversion, jede Kennzahl mit Definition und Quelle. So werden Engpässe vergleichbar statt gefühlt, und Hebel lassen sich durchspielen, bevor man sie umsetzt.",
      path: "/cases/leadpilot",
      linkLabel: "Zu LeadPilot",
      offsetClass: "lg:ml-0",
    },
    {
      id: "uebergaben",
      number: "002",
      title: "CRM-Prozesse und Übergaben",
      description:
        "Anfragen prüfen, vereinheitlichen und Dubletten erkennen, bevor etwas ins CRM geschrieben wird. Jede vollständige Anfrage erhält eine Zuständigkeit und genau eine Folgeaufgabe.",
      path: "/cases/lead-routing",
      linkLabel: "Zum Lead-Routing",
      offsetClass: "lg:ml-[20%]",
    },
    {
      id: "priorisierung",
      number: "003",
      title: "Lead-Priorisierung mit KI",
      description:
        "Sechs offengelegte Kriterien ergeben die Punktzahl. Ein lokales Sprachmodell ergänzt Kontext und Kontaktentwürfe. Die Auswahl treffen die Regeln.",
      path: "/cases/ki-prospecting",
      linkLabel: "Zum KI-Prospecting",
      offsetClass: "lg:ml-[40%]",
    },
  ] satisfies BenefitItem[],
};

export const SHOWCASE_HEADER = {
  heading: "Drei Arbeitsproben. Entscheidungen zum Nachprüfen.",
  lead: "Umsatz analysieren, Anfragen sauber übergeben und passende Profile priorisieren – mit Umsetzung, Ergebnissen und klar benannten Grenzen.",
};

const issuers = [...new Set(certificates.map((c) => c.issuer.split(" ")[0]))];

export const CONTACT_DATA = {
  heading: "Gute Prozesse beginnen\nmit einem Gespräch.",
  portrait: { src: "/images/marc.webp", label: `${profile.name} · ${profile.city}` },
  caption: "Der nächste Schritt",
  switchLabel: "Kontaktweg wählen",
  options: [
    {
      key: "kontakt",
      name: "Kontakt",
      display: "Hallo",
      kicker: profile.city,
      badge: "Per E-Mail",
      highlight: "Inside Sales oder Sales Operations",
      note: "Du suchst jemanden, der Vertrieb aus der Praxis kennt und digitale Prozesse direkt im System umsetzt? Dann lass uns sprechen.",
      action: { left: "Kontakt", right: "aufnehmen", href: `mailto:${profile.email}` },
    },
    {
      key: "lebenslauf",
      name: "Lebenslauf",
      display: "CV",
      kicker: "Seit 2019",
      badge: "PDF",
      highlight: "B2B-Vertrieb, Beratung, CRM",
      note: "Ausbildung und B2B-Kundenbetreuung bei der Raiffeisen Waren GmbH, danach Fachberater bei OBI. Seit Mai 2026 Weiterbildung zum Digital Sales Manager.",
      action: { left: "Lebenslauf", right: "öffnen", ...resumeLink },
    },
    {
      key: "nachweise",
      name: "Nachweise",
      display: String(certificates.length),
      kicker: "Nachweise",
      badge: "Originale",
      highlight: issuers.join(", "),
      note: "Zertifizierungen, Lernnachweise und ein digitales Badge zu CRM, Vertrieb, Reporting, Prozessen und KI. Die Art des Nachweises ist jeweils benannt.",
      action: { left: "Nachweise", right: "ansehen", ...portfolioLink("/nachweise") },
    },
  ] satisfies ContactOption[],
  directLinks: [
    { key: "mail", label: profile.email, href: `mailto:${profile.email}` },
    { key: "cv", label: "Lebenslauf als PDF", ...resumeLink },
    {
      key: "nachweise",
      label: `${certificates.length} Nachweise ansehen`,
      ...portfolioLink("/nachweise"),
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      href: profile.linkedin,
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      key: "github",
      label: "GitHub",
      href: profile.github,
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ] as { key: string; label: string; href: string; target?: "_blank"; rel?: string }[],
  imprint: { label: "Impressum & Datenschutz", ...portfolioLink("/hinweise") },
};

export const DRAWER_DATA = {
  buttonLabel: "Mehr über mich",
  title: `README ╱ ${profile.name}`,
  subTitle: "Gelernt am Telefon und im ERP-System",
  sections: [
    {
      id: "herkunft",
      label: "001 / Herkunft",
      paragraphs: [
        "Bei der Raiffeisen Waren GmbH in Erfurt habe ich über 30 Stammkunden aus dem Baustoffhandel betreut und jede Woche mehr als 20 Angebote geschrieben. Nachgefasst habe ich am Telefon.",
        "Mit der Zusage des Kunden ging die Arbeit erst richtig los: Aufträge abwickeln, Lieferungen mit Kunden, Lieferanten und Lager abstimmen, Gutschriften und Rechnungsabweichungen prüfen, damit Fehler nicht erst nach der Buchung auffallen, und die Stammdaten im ERP aktuell halten.",
        "Den Außendienst habe ich mit Preisabfragen bei Zulieferern unterstützt; im Einkauf habe ich Angebote von 30 Lieferanten verglichen und verhandelt.",
      ],
    },
    {
      id: "arbeitsweise",
      label: "002 / Arbeitsweise",
      paragraphs: [
        "Seit dem 18. Mai 2026 mache ich in Vollzeit die Weiterbildung zum Digital Sales Manager und arbeite dort mit HubSpot und Salesforce.",
        "Für die Arbeitsproben lege ich die fachlichen Regeln fest und lasse KI-Coding-Agenten den Code schreiben; ob das Ergebnis stimmt, prüfe ich selbst.",
      ],
    },
    {
      id: "stationen",
      label: "003 / Stationen",
      paragraphs: [
        "Ob die Stelle dann Inside Sales oder Sales Operations heißt, ist mir weniger wichtig als zwei Dinge: dass ich mit Kunden zu tun habe und dass die Daten im CRM stimmen.",
      ],
    },
  ],
  caseLead: "Die Entscheidungen hinter den Projekten stehen in den Fallstudien:",
  caseLinks: [
    { label: "LeadPilot", ...portfolioLink("/cases/leadpilot") },
    { label: "Lead-Routing", ...portfolioLink("/cases/lead-routing") },
    { label: "KI-Prospecting", ...portfolioLink("/cases/ki-prospecting") },
  ],
  stations: [
    {
      period: "2019–2024",
      role: "Ausbildung & B2B-Kundenbetreuung",
      place: "Raiffeisen Waren GmbH, Erfurt",
    },
    { period: "2025", role: "Fachberater", place: "OBI, Jena" },
    {
      period: "Seit Mai 2026",
      role: "Digital Sales Manager",
      place: "Vollzeit-Weiterbildung, remote",
    },
  ],
  portraitSrc: "/images/marc.webp",
  portraitAlt: `Porträtfoto von ${profile.name}`,
  socials: [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ],
  email: profile.email,
};
