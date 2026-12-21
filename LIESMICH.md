# KI & Kekse – das Handbuch

Quelltext des Web-Buchs zu „KI & Kekse“ von Bernhard Gmeiner. Inhalte: CC BY-SA 4.0.

- `inhalt/kekse.mjs`: Kapitel und Liste aller Kekse. `inhalt/<id>.mjs`: ein ausgeschriebener Keks.
- `src/`: Oberfläche. `fremd/`: Pixelraster, Schriften (OFL) und Demo-Werkzeuge aus dem Kalender-Repo `ki-und-kekse`.
- Bauen: `npm install`, dann `node build.mjs` (Ergebnis in `dist/`).
- Prüfen: in `dist/` einen Server auf Port 8770 starten (`python3 -m http.server 8770`), dann `node pruefen.mjs`.

Die Seite ist noch nicht veröffentlicht.

## Buchseiten, PDF, Veröffentlichung (Stand 20.12.2026)

- `inhalt/seiten/*.mjs`: Vorwort, Lesepfade, Haltung, Fortbildung (zwei Fassungen), Werkzeuge, Forschung, Neue Namen, Druckvorlagen. Reihenfolge in `SEITEN` (inhalt/kekse.mjs). `{{keks:t03}}` wird zum Link mit Nummer und Titel.
- `#buch` zeigt das ganze Buch in einer Ansicht; `node buchpdf.mjs [at|de]` macht daraus das PDF (Server auf Port 8770 in dist/).
- Zählung: GoatCounter-Code in `ZAEHLER`; gezählt wird pro Ansicht unter `handbuch/…`, nicht in der Vorschau und nicht in der Offline-Datei.
- `.github/workflows/seite.yml` baut und veröffentlicht über GitHub Pages, bis zum Launch nur von Hand (Actions → Run workflow). Vorher in den Repo-Einstellungen Pages auf „GitHub Actions“ stellen und beim DNS-Anbieter einen CNAME `kiundkekse` → `bernhardgmeiner.github.io` anlegen.

## Weitere Prüfskripte (Stand 21.12.2026)

`pruef/alle.mjs` (alle Kekse in beiden Länderfassungen, Wörter, Links, Konsolenfehler), `pruef/seiten.mjs` (Buchseiten), `pruef/nach.mjs` (Nachtest früher gemeldeter Fehler), `pruef/de.mjs` (Text beider Fassungen nach /tmp). Alle erwarten den Server auf Port 8770 in `dist/`. `pruef/h.py` und `pruef/ctx.py` sind Hilfen zum Suchen und Ersetzen in `inhalt/`. `DESIGN.md` beschreibt Gestaltung und Bedienung.
