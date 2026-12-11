# Strategie

Statische PWA zum strategischen Denken für Beruf und eigenes Business: Grundlagen, 12 Methoden, 2 Vorlagen (SWOT/TOWS, Nutzwertanalyse), 5 Denkfallen, Glossar. Kein Backend, kein Login, keine Kosten.

## Stand

- v1.0, live seit 2026-12-11: https://seppofaz.github.io/Strategie/
- Repo `sEppofaz/Strategie` (public), GitHub Pages aus `main`, Pfad `/`. Deploy = `git push`

## Aufbau

- `index.html` – alles in einer Datei; Inhalte oben im Skript (`GLOSSAR`, `GRUNDLAGEN`, `METHODEN`, `DENKFALLEN`)
- Fachbegriffe im Text als `[[Begriff]]` oder `[[Begriff|angezeigter Text]]`; jeder Begriff muss in `GLOSSAR` stehen
- Eingaben nur in `localStorage` (`strategie_swot`, `strategie_nwa`, `strategie_ort`, `strategie_theme`). IDs und Schlüssel nicht umbenennen, sonst gehen Eingaben verloren
- `sw.js` – Cache `strategie-v1`; bei Änderungen an Icons, Manifest oder `sw.js` hochzählen
- Pfade sind relativ, die App läuft lokal und unter `/Strategie/`

## Icon

Von Josef geliefertes Bild (`icon-quelle.png`, Springer auf Navy). Zugeschnitten mit Pillow (Ausschnitt 246,211–784,749, Ecken mit Verlauf gefüllt). Kein `icon.svg`, da Rasterbild.

## Texte

Du-Form, Fachausdrücke ausdrücklich erwünscht, im Glossar erklärt (Josef 2026-12-11). Beispiele aus Beruf und eigenem Business.

## Ideen für später

Denkmodelle, Buchtipps, Quiz „Welche Methode passt?“
