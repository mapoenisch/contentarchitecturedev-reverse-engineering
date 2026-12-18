# RevOpsPortfolio im Design von Content Architecture

**Status · Erster Entwurf**

Das Bewerbungsportfolio für Sales Operations und Revenue Operations erhält eine vierte Designvariante. Die Startseite führt vom Profil über drei Arbeitsproben zu Lebenslauf und Kontakt. LeadPilot ist die zentrale Arbeitsprobe, weil sie B2B-Vertrieb, CRM und Revenue-Steuerung an einem durchgängigen Beispiel zeigt.

Die [Referenz](../reference/README.md) gibt den Seitenrhythmus vor. Große Typografie, eine dunkle Projektgalerie und ein heller Abschluss bilden den Rahmen. Wortmarke, Bilder und Animationen entstehen aus den Motiven und Medien des Portfolios.

## Startseite

| Bereich der Referenz | Umsetzung im Portfolio |
| --- | --- |
| Einstieg mit Reel | Die bestehende Leitzeile „Vertrieb kennen. Prozesse weiterdenken.“ bleibt der Einstieg. Eine eigene Visualisierung des LeadPilot-Funnels begleitet sie. **Arbeitsproben ansehen** springt zur Galerie, **Lebenslauf als PDF** ist direkt erreichbar. |
| Animierter Übergang | Der animierte Abschnitt zeigt anhand des LeadPilot-Funnels, wo im Beispiel der Engpass liegt. Die Funnel-Stufen, Werte und der Datenkontext stehen zusätzlich als HTML-Text im Seitenfluss. |
| Feature-Raster | Drei Kompetenzblöcke führen zu den passenden Fällen. **Funnel und Kennzahlen** zu LeadPilot, **CRM-Prozesse und Übergaben** zu Lead-Routing, **Lead-Priorisierung mit KI** zu KI-Prospecting. |
| Projektgalerie | LeadPilot eröffnet die Galerie mit einem großen Dashboard-Ausschnitt. Darunter folgen Lead-Routing mit einer Workflow-Ansicht und KI-Prospecting mit dem Bewertungsvergleich. Jede Karte nennt die Frage, die der Fall beantwortet, und führt direkt zur Arbeitsprobe. |
| Testimonials und Preisbereich | Das Kurzprofil führt in einen hellen Kontaktbereich. **Kontakt aufnehmen**, **Lebenslauf öffnen** und **Nachweise ansehen** sind direkt erreichbar. |

Die Navigation führt zu **Arbeitsproben**, **Profil**, **Nachweise** und **Kontakt**. Die primäre Aktion im Einstieg bleibt der Sprung zu den Arbeitsproben.

## Arbeitsproben und Inhalte

- **LeadPilot** (`/cases/leadpilot`) zeigt den vorhandenen Walkthrough, die v4.0-Ansichten zu Funnel, Szenariovergleich und ARR sowie den Link zur Projektchronik unter `/leadpilot`.
- **Lead-Routing** (`/cases/lead-routing`) führt von der Zuständigkeitsregel zum dokumentierten Testlauf und zur Demo. Dubletten und manuelle Prüfung sind im Ergebnis nachvollziehbar.
- **KI-Prospecting** (`/cases/ki-prospecting`) macht die Bewertungsentscheidung am bestehenden Profilvergleich sichtbar. Der Laufbericht und die Demo bleiben Teil der Arbeitsprobe.
- Die bestehenden Pfade `/leadpilot`, `/nachweise` und `/hinweise` sowie die Lebenslauf- und Nachweisdateien werden in die Variante übernommen.

Die neue Variante nutzt `inhalte/src/content.ts` für Texte und Kennzahlen, `inhalte/public/` für Medien, Daten und Downloads sowie `inhalte/demos/` für die Demos. Texte und Funktionen, die in Komponenten liegen, kommen aus der Hauptvariante `gtm-portfolio`. Die Variante wird in den bestehenden Inhaltsabgleich und die Build-Matrix aufgenommen. Demo-, Simulations- und Testwerte werden am jeweiligen Medium gekennzeichnet.

## Reihenfolge der Umsetzung

Die Umsetzung ist in [sechs Teilaufträge](auftraege/README.md) gegliedert. Dort steht auch der aktuelle Stand.

1. **Startseite und LeadPilot als lokale Vorschau aufbauen.** Die echte deutsche Copy, die drei verlinkten Projektkarten und die Kontaktwege bilden den ersten prüfbaren Stand. Die LeadPilot-Detailseite zeigt, wie das Layout längere Inhalte und Belege trägt.
2. **Detailseiten vervollständigen.** Lead-Routing, KI-Prospecting, Chronik, Nachweise und Hinweise einbinden. Direktaufrufe der bestehenden URLs, Metadaten und Downloads prüfen.
3. **Bewegung ergänzen.** Den Funnel-Übergang und die Karteninteraktionen mit eigenen Medien gestalten. Auf Touch-Geräten sind Projektbilder und Links sofort nutzbar. Bei reduzierter Bewegung bleiben Inhalte und Reihenfolge vollständig sichtbar.
4. **Prüfen und lokal abnehmen.** Desktop und Mobilansicht, Tastaturbedienung, Direktlinks, PDFs, Demos, Video und Untertitel testen. Anschließend Inhaltsabgleich und Build der neuen Variante prüfen.

Die erste Vorschau dient zur Abnahme von Startseite und LeadPilot-Detailseite. Die Abnahmefrage ist, ob der Einstieg die Ausrichtung schnell vermittelt und der Detailaufbau die Entscheidungen und Belege verständlich macht.
