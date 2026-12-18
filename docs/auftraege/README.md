# Design-Integration in Teilaufträgen

Grundlage ist der [Design-Integrationsplan](../revopsportfolio-design-integration.md). Jeder Teilauftrag endet mit einem Stand, der sich lokal ansehen und abnehmen lässt.

## Leitplanke für alle Teilaufträge

**Animationen, Seitenaufbau und Gestaltung der Referenz bleiben erhalten.** Ausgetauscht werden Inhalte, Medien und Wortmarke. Wo der Integrationsplan eine neue Bewegung oder Visualisierung vorsieht, wird sie innerhalb der vorhandenen Animation umgesetzt. Eine vorhandene Animation wird nur angepasst, wenn der neue Inhalt sonst nicht hineinpasst. Die Abweichung steht dann im Teilauftrag.

## Übersicht

| Nr. | Teilauftrag | Ergebnis | Schritt im Plan | Stand |
| --- | --- | --- | --- | --- |
| 1 | [Startseite mit echten Inhalten](2026-12-18-teilauftrag-1-startseite.md) | Komplette deutsche Startseite, drei Projektkarten, Kontaktwege | 1 | Gebaut und gemergt (PR #4), Abnahme offen |
| 2 | [LeadPilot-Detailseite](2026-12-18-teilauftrag-2-leadpilot.md) | `/cases/leadpilot` mit Walkthrough, v4.0-Ansichten, Analyse und Belegen. Die Vorlage trägt auch die anderen Fälle. | 1 | Gebaut, Abnahme offen |
| 3 | Lead-Routing und KI-Prospecting | Beide Detailseiten mit Demo, Testbericht und Profilvergleich | 2 | Offen |
| 4 | Chronik, Nachweise, Hinweise | `/leadpilot`, `/nachweise`, `/hinweise`, 404-Seite, Metadaten je Seite | 2 | Offen |
| 5 | Bewegung und Medien | Projektbilder auf Touch-Geräten sofort sichtbar, Karteninteraktion, Prüfung bei reduzierter Bewegung | 3 | Offen |
| 6 | Übernahme ins RevOpsPortfolio | Vierte Variante mit Inhaltsabgleich und Build-Matrix, Gesamtabnahme | 4 | Offen |

Als Nächstes steht die im Plan vorgesehene Abnahme von Startseite und LeadPilot-Detailseite an.

## Vor Teilauftrag 6 zu entscheiden

Die drei bestehenden Varianten nutzen Vite. Sie lesen Medien über `publicDir` und werden aus `dist/` veröffentlicht. Diese Variante nutzt Next.js mit festem `public/`-Ordner. Empfehlung: statischer Export (`output: "export"`) und ein Kopierschritt für `inhalte/public/` vor dem Build. `scripts/sync-inhalte.mjs` aus Teilauftrag 1 ist dafür die Grundlage.
