# Block Shots – Webseite

Seite im Spiele-Baukasten (Astro mit [luport-site-kit](https://github.com/luport-games/luport-site-kit), Tag `v9`) wie The Slow Giant, Curve Ball und Circuit Breaker: EN unter `/`, DE unter `/de/`, Kopfzeile mit Rückweg zu luport.de, Fußzeile mit den zentralen Rechtslinks. Keine externen Anfragen.

- Inhalt: `src/data/page.json` (Texte DE/EN, aus der früheren statischen Seite übernommen), Gestaltung `src/components/siteStyles.ts`, Farben und Schrift `src/theme.ts`.
- Lokal: `npm install` (erwartet das Kit unter `../web-site-kit`), `npm run dev`, `npm test` (baut die Seite und prüft Aufbau, Grundgerüst und dass alle Texte der früheren Seite unverändert vorhanden sind, `tests/fixtures/texts.json`).
- Veröffentlichung per GitHub Actions (`.github/workflows/deploy.yml`, `KIT_REF: v9`). Direkt aufgerufen öffnet sich die Seite im Viewer von https://games.luport.de/.

Adresse / URL: https://games.luport.de/block-shots/

Impressum und Datenschutz: https://luport.de/impressum.html, https://luport.de/privacy.html

© Luport. Alle Rechte vorbehalten. Der Code und die Inhalte dieses Repos sind öffentlich einsehbar, aber nicht frei lizenziert.
© Luport. All rights reserved. The code and content of this repo are publicly viewable but not freely licensed.
