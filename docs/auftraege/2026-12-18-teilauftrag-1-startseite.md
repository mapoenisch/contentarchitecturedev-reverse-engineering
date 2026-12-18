# Teilauftrag 1 · Startseite mit echten Inhalten

**Ziel** · Die Startseite zeigt Marcs Portfolio vollständig auf Deutsch. Sie führt vom Profil über drei Arbeitsproben zu Lebenslauf und Kontakt.

**Ansatz** · Die vorhandenen Sektionen bleiben in Reihenfolge, Raster und Bewegung bestehen und bekommen neue Daten. Texte und Zahlen kommen aus `inhalte/src/content.ts` des RevOpsPortfolios. Texte, die dort noch in Komponenten stehen, stammen aus `gtm-portfolio/src/App.tsx`.

**Technik** · Next.js 16, React 19, Tailwind 4, Motion, Lenis, OGL. Keine neuen Abhängigkeiten.

**Grundlagen** · [Integrationsplan](../revopsportfolio-design-integration.md), [Übersicht der Teilaufträge](README.md)

## Was erhalten bleibt

- Reihenfolge der Sektionen, die gezackten ASCII-Übergänge, Minimap, Navigation mit Laufband und Seitenpanel.
- Spirale mit Eintauch-Effekt, Beleg-Ausdruck mit Druckkopf, Zählwerk, interaktives Zeichenfeld, ASCII-Bilder mit Aufdecken beim Überfahren, mitlaufende Infokarte, Karussell mit Tipp-Effekt, Ticket mit Umschalter.
- Farben, Schriften, Abstände, Dauer und Kurven der Animationen, Verhalten bei reduzierter Bewegung.

## Zuordnung

| Sektion der Referenz | Inhalt im Portfolio |
| --- | --- |
| Laufband | Name, Schwerpunkt, Ort und Weiterbildung |
| Hero mit Spirale | „Vertrieb kennen. Prozesse weiterdenken.“ Die Spirale besteht aus den Funnel-Stufen `LEADS MQL SQL ANGEBOTE NEUKUNDEN`. |
| „Watch reel“ | LeadPilot-Walkthrough mit Untertiteln |
| Kostenbeleg | LeadPilot-Funnel 2025. Das Zählwerk läuft mit jeder gedruckten Stufe von 1.776 Leads auf 47 Neukunden. |
| Feature-Raster | Drei Kompetenzblöcke mit Link zum passenden Fall |
| Projektgalerie | LeadPilot über die volle Breite, darunter Lead-Routing und KI-Prospecting |
| Testimonials | Kurzprofil in drei Karten, als eigene Aussagen und ohne Zitatzeichen |
| Preisticket | Kontakt, Lebenslauf und Nachweise im Umschalter, dazu alle Wege als direkte Links |
| README-Panel | Herkunft, Arbeitsweise, Stationen |

## Festlegungen

- **Anker:** `#kompetenzen`, `#arbeitsproben`, `#profil`, `#kontakt`.
- **Unterseiten:** `src/lib/routes.ts` führt, welche Seiten es hier schon gibt. Alle übrigen Pfade zeigen bis zu ihrem Teilauftrag auf `https://marc-poenisch.de` und öffnen einen neuen Tab. So entsteht kein toter Link.
- **Datenkontext:** LeadPilot-Werte sind im Beleg und an der Karte als fiktives Szenario gekennzeichnet, die beiden Demos als synthetische Daten.
- **Inhaltsquelle:** `src/content/portfolio/content.ts` und die Medien werden kopiert und hier nie von Hand geändert.
- **Fremdmaterial:** Bilder, Videos, Zitate, Namen und Wortmarke der Referenz werden aus `src/` und `public/` entfernt. Der Ordner `reference/` und der Git-Verlauf bewahren den alten Stand.

## Notwendige Anpassungen an Animationen

- **Zählwerk:** Vier Stellen statt zwei. Die Schriftgröße richtet sich nach der Spaltenbreite. Führende Nullen sind abgeblendet. Jede Spalte rollt über die Ziffern 0 bis 9, weil die Spalte sonst 1.777 Elemente hätte. Dauer und Kurve bleiben gleich.
- **Galerie:** Das LeadPilot-Bild ist doppelt so breit und nutzt doppelt so viele ASCII-Spalten. Die Zeichengröße bleibt dadurch gleich.
- **Umlaute:** Die rollenden Beschriftungen schnitten Punkte über Ä, Ö und Ü ab. Diese Buchstaben haben jetzt oben Platz.

## Behobene Fehler der Vorlage

- Der Übergang unter den Kompetenzblöcken verdeckte die letzten Zeilen des letzten Blocks. Der Abschnitt hat unten mehr Abstand.
- Die Infokarte in der Galerie schnitt lange Einträge rechts ab, weil das Laufband ein bereits entferntes Element gemessen hat.
- Bei reduzierter Bewegung meldete React einen Hydration-Fehler. Ein eigener Hook `useReducedMotion` behebt ihn.
- Ein Sprunglink „Zum Inhalt“ für die Tastaturbedienung ist ergänzt.

## Aufgaben

### 1. Inhalte und Medien übernehmen

Dateien: `scripts/sync-inhalte.mjs`, `scripts/build-ascii.mjs`, `src/content/portfolio/content.ts`, `src/content/ascii-art.ts`, `public/`

- [x] `npm run inhalte` kopiert `content.ts` und die benötigten Medien. `npm run inhalte:pruefen` meldet Abweichungen mit Exit-Code 1.
- [x] `npm run ascii` erzeugt die ASCII-Raster aus den eigenen Bildern im vorhandenen 64-Stufen-Format.

### 2. Daten der Startseite neu aufbauen

Dateien: `src/content/site-data.ts`, `src/content/showcase-data.ts`, `src/content/glyph-field-data.ts`, `src/content/glyph-phrases.ts`, `src/lib/routes.ts`, `tests/startseite.test.mjs`

- [x] Zuerst die Tests schreiben: Funnel-Werte stimmen mit `content.ts` überein, jede verlinkte lokale Datei existiert, die Spirale enthält genau einen Punkt, alle Zeichenfeld-Texte sind darstellbar, in `src/` stehen keine Namen der Referenz mehr.
- [x] Daten ableiten, bis `npm test` grün ist.

### 3. Sektionen anschließen

Dateien: `src/components/sections/*`, `src/components/chrome/*`, `src/components/ui/*`, `src/hooks/useReducedMotion.ts`, `src/app/layout.tsx`, `src/app/icon.svg`

- [x] Sektionen gemäß Zuordnung verbinden, Beschriftungen für Screenreader übersetzen, `lang="de"` und Metadaten setzen.
- [x] MP-Monogramm im Streifenmuster der bisherigen Wortmarke einsetzen.

### 4. Prüfen

- [x] `npm test`, `npm run inhalte:pruefen`, `npm run typecheck`, `npm run build`.
- [x] Vorher-Nachher-Vergleich im Browser bei 1440 × 900 und 375 × 812, dazu reduzierte Bewegung, Tastatur, Konsole und horizontaler Überlauf.

## Lokal ansehen

```sh
npm install
npm run dev
```

## Abnahme

- Alle Sektionen und Übergänge erscheinen in der bisherigen Reihenfolge, die oben genannten Animationen laufen.
- Das Zählwerk endet auf 47, der Beleg zeigt alle Funnel-Stufen, den Engpass und den Datenkontext als Text.
- Arbeitsproben, Lebenslauf, Nachweise und Kontakt sind ohne Umweg erreichbar.
- Keine Konsolenfehler, kein horizontaler Überlauf, keine Inhalte der Referenz.

## Nicht in diesem Teilauftrag

Detailseiten und Demos (2 und 3), Nachweis- und Hinweisseite (4), Aufdecken der Projektbilder auf Touch-Geräten (5), Übernahme ins RevOpsPortfolio und Veröffentlichung (6).
