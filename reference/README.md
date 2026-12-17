# Content Architecture – lokale Frontend-Referenz

Öffne `reference/index.html` direkt im Browser. Die Seite läuft ohne Installation. Die relativen Pfade zu `../public/media` und `../src/app/fonts` müssen erhalten bleiben.

Die englischen Texte und die Preise stammen aus der Aufnahme vom Dezember 2026. Projektlinks öffnen externe Seiten. Der Kaufbutton in der Preiskarte ist deaktiviert. Es gibt keine API-Aufrufe und kein Tracking.

## Anpassungen

- `index.html` enthält die fünf Abschnitte mit den IDs home, estimate, features, showcase und pricing. Texte und Reihenfolge lassen sich dort ändern.
- `layout.css` enthält die aus der öffentlichen Ansicht übernommenen Layoutregeln und lokalen Schriftpfade. Eigene Anpassungen in `motion.css` ergänzen.
- `art.js` enthält die Helligkeitswerte, Zeichendaten und Projektcredits in der Reihenfolge des Grids.
- `motion.js` steuert die Canvas-Effekte, den Druckfortschritt, Navigation, Reel, Testimonials und Editionswechsel.

Die Bewegungen sind mit Canvas 2D rekonstruiert. Die kleine Scrollanzeige ist schematisch. Auf schmalen Bildschirmen läuft die Spirale im normalen Seitenfluss. Die Systemeinstellung für reduzierte Bewegung wird berücksichtigt.

Vor öffentlicher Nutzung eigene Texte, Marken und Medien einsetzen oder die Nutzungsrechte klären.
