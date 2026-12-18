# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lenis, OGL (WebGL2). Statische Website ohne Backend.

## Users

- **Recruiter und Fachverantwortliche** für Inside Sales, Sales Operations und Revenue Operations. Sie wollen schnell erkennen, was Marc Pönisch kann, und die Belege dazu prüfen.

## Product Purpose

Bewerbungsportfolio von Marc Pönisch als vierte Designvariante des RevOpsPortfolios. Das Design baut auf der rekonstruierten Referenz in `reference/` auf. Die Startseite führt vom Profil über drei Arbeitsproben (LeadPilot, Lead-Routing, KI-Prospecting) zu Lebenslauf und Kontakt. Plan und Stand stehen in `docs/auftraege/README.md`.

## Capabilities and Constraints

- **Animationen, Seitenaufbau und Gestaltung der Referenz bleiben erhalten.** Ausgetauscht werden Inhalte, Medien und Wortmarke.
- **Eine Inhaltsquelle:** Texte, Zahlen und Medien kommen aus `inhalte/` im RevOpsPortfolio (`npm run inhalte`). Kopierte Dateien hier nie von Hand ändern.
- **Unterseiten:** `src/lib/routes.ts` führt die vorhandenen Seiten, `src/content/case-data.ts` die Inhalte der Detailseiten. Alle anderen Pfade zeigen auf die Live-Seite.
- **Reduzierte Bewegung:** Inhalte und Reihenfolge bleiben vollständig sichtbar.

## Evidence on Hand

- `src/content/portfolio/content.ts`: Fälle, Kennzahlen, Nachweise.
- LeadPilot ist ein fiktives Unternehmen, die Demos nutzen synthetische Daten. Das steht immer direkt am jeweiligen Medium.

## Product Principles

1. **Entscheidungen zum Nachprüfen:** Jede Zahl hat eine Quelle, Grenzen werden benannt.
2. **Bewegung trägt Inhalt:** Die Animationen zeigen den Funnel und die Projekte.
3. **Direkte Wege:** Arbeitsproben, Lebenslauf, Nachweise und Kontakt sind jederzeit ohne Umweg erreichbar.
