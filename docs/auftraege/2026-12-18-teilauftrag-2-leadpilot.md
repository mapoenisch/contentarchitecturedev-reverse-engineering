# Teilauftrag 2 · LeadPilot-Detailseite

**Ziel** · `/cases/leadpilot` zeigt die zentrale Arbeitsprobe vollständig: Frage, Analyse, Entscheidungen, Walkthrough, v4.0-Ansichten, Ergebnis und Grenzen.

**Ansatz** · Die Detailseite nutzt die Bausteine der Startseite und denselben Wechsel von hell über dunkel zu hell. Texte und Zahlen kommen aus `content.ts` und `media.json` des RevOpsPortfolios, Überschriften und Videokapitel aus `gtm-portfolio/src/App.tsx`.

**Technik** · Next.js 16, React 19, Tailwind 4, Motion, Lenis, OGL. Keine neuen Abhängigkeiten.

**Grundlagen** · [Integrationsplan](../revopsportfolio-design-integration.md), [Teilauftrag 1](2026-12-18-teilauftrag-1-startseite.md), [Übersicht](README.md)

## Aufbau

| Abschnitt | Baustein der Startseite | Inhalt |
| --- | --- | --- |
| Einstieg | Geteilte Hero-Fläche, ASCII-Bild mit Aufdecken beim Überfahren | Titel, Kurztext, Sprung zu Walkthrough und Analyse, Eckdaten als Beleg-Zeilen |
| Ausgangslage | 12-Spalten-Raster | Problem und Ziel |
| Analyse `#analyse` | Füllzeichen und schwarze aktive Zeile des Belegs | Funnel 2025, sechs Kennzahlen gegen Ziel, drei Befunde |
| Plan 2026 `#plan` | Beleg mit Druckkopf und Zählwerk | ARR steigt mit jedem gedruckten Hebel von 411.840 € auf 619.840 € |
| Lösungsweg `#loesungsweg` | Gezackter Übergang, Zeichenfeld | Vier Entscheidungen, Architekturdiagramm mit Textfassung |
| Arbeitsprobe `#arbeitsprobe` | Rahmen des Walkthroughs, ASCII-Bilder | Video mit Untertiteln und anklickbaren Kapiteln, drei v4.0-Ansichten, vier weitere aus v2.5.0 |
| Beitrag und Ergebnis `#ergebnis` | Gezackter Übergang, helle Fläche | Beitrag, Ergebnisse, Erkenntnisse, Einordnung, Quellen |
| Weiter entdecken | Gestrichelte Linien des Tickets | Projektchronik und die beiden anderen Fälle |
| Kontakt | Ticket mit Umschalter | Unverändert von der Startseite |

## Festlegungen

- **Navigation:** Auf der Detailseite führt die Hauptnavigation durch die Abschnitte des Falls. „Alle Fälle“ geht zurück zur Galerie, das Monogramm zur Startseite.
- **Aufnahmen:** Das ASCII-Raster blendet beim Scrollen selbst in die Aufnahme über, weil die Bilder hier Belege sind und auch ohne Maus sichtbar sein müssen. Bei reduzierter Bewegung steht sofort die Aufnahme.
- **Vergrößerung:** Jede Aufnahme öffnet sich eingepasst oder in Originalgröße. Auf schmalen Bildschirmen startet sie in Originalgröße und lässt sich verschieben.
- **Planziel:** Ausgangswert und Hebel ergeben 619.840 €. `content.ts` nennt 620.000 € als Ziel. Der Beleg zeigt beide Werte und bezeichnet das Ziel als gerundet.
- **Datenkontext:** Einstiegsbild, Analyse, Zählwerk, Beleg und Video sind als fiktiv gekennzeichnet.
- **Vorlage für weitere Fälle:** Inhalte stehen in `src/content/case-data.ts`, der Aufbau in `src/components/case/`. Teilauftrag 3 ergänzt dort die Demos und macht fallspezifische Abschnitte wie den ARR-Plan optional.

## Notwendige Anpassungen an vorhandenen Bausteinen

- **Beleg-Abschnitt:** `FunnelSection` bekommt seine Daten als Eigenschaft und läuft dadurch auf beiden Seiten.
- **Zählwerk:** Ab fünf Stellen trennt ein Punkt die Tausender. Auf der Startseite ändert sich nichts.
- **Links mit Anker:** Navigation und Buttons fangen einen Klick nur noch ab, wenn das Ziel auf der aktuellen Seite liegt.

## Aufgaben

- [x] Medien, `media.json` und ASCII-Raster übernehmen: `scripts/sync-inhalte.mjs`, `scripts/build-ascii.mjs`.
- [x] Daten ableiten und testen: `src/content/case-data.ts`, `src/content/helpers.ts`, `tests/detailseiten.test.mjs`.
- [x] Abschnitte bauen: `src/components/case/*`, `src/app/cases/[slug]/page.tsx`.
- [x] Startseite verlinken: `src/lib/routes.ts`. Galerie, Kompetenzblock und Seitenpanel öffnen die neue Seite im selben Tab.
- [x] Prüfen: `npm test`, `npm run inhalte:pruefen`, `npm run typecheck`, `npm run build`, Browser bei 1440 × 900 und 375 × 812, reduzierte Bewegung, Tastatur, Konsole, Überlauf.

## Lokal ansehen

```sh
npm install
npm run dev
```

Danach `http://localhost:3000/cases/leadpilot` öffnen.

## Abnahme

- Der Einstieg macht Frage, Rolle und fiktiven Kontext ohne Scrollen klar.
- Das Zählwerk endet auf 619.840, alle Hebel stehen als Text im Beleg.
- Ein Klick auf ein Kapitel startet das Video an dieser Stelle.
- Alle Aufnahmen lassen sich mit Maus, Touch und Tastatur vergrößern und schließen.
- Die Startseite verhält sich wie nach Teilauftrag 1.

## Nicht in diesem Teilauftrag

Lead-Routing und KI-Prospecting (3), Projektchronik, Nachweise, Hinweise, 404-Seite und Vorschaubilder für geteilte Links (4), ASCII-Aufdecken auf Touch-Geräten in Galerie und Einstieg (5), Übernahme ins RevOpsPortfolio (6). Links auf diese Seiten führen bis dahin zu `https://marc-poenisch.de`.
