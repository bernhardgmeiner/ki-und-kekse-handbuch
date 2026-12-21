# KI & Kekse – das Handbuch

Quelltext des Web-Buchs zu „KI & Kekse“ von Bernhard Gmeiner. Inhalte: CC BY-SA 4.0.

- `inhalt/kekse.mjs`: Kapitel und Liste aller Kekse. `inhalt/<id>.mjs`: ein ausgeschriebener Keks.
- `src/`: Oberfläche. `fremd/`: Pixelraster, Schriften (OFL) und Demo-Werkzeuge aus dem Kalender-Repo `ki-und-kekse`.
- Bauen: `npm install`, dann `node build.mjs` (Ergebnis in `dist/`).
- Prüfen: in `dist/` einen Server auf Port 8770 starten (`python3 -m http.server 8770`), dann `node pruefen.mjs`.

Die Seite ist noch nicht veröffentlicht.

## Buchseiten, PDF, Veröffentlichung (Stand 20.12.2026)

- `inhalt/seiten/*.mjs`: Vorwort, Lesepfade, Haltung, Fortbildung (zwei Fassungen), Werkzeuge, Forschung, Neue Namen, Druckvorlagen. Reihenfolge in `SEITEN` (inhalt/kekse.mjs). `{{keks:t03}}` wird zum Link mit Nummer und Titel.
- `#buch` zeigt das ganze Buch in einer Ansicht, `#heft` die Kurzfassung (drei Kekse pro Seite, Texte aus `inhalt/kurz.mjs`). Ansichten in `src/druck.js`, Satz in `src/druck.css`; `build.mjs` hängt beide an `app.js` und `stil.css`.
- PDFs: `node build.mjs`, Server auf Port 8770 in `dist/` (oder `PORT=…`), `node buchpdf.mjs alles at` und `node buchpdf.mjs alles de`, dann noch einmal `node build.mjs`. Die vier PDFs und `seiten.json` liegen in `statisch/pdf/` und werden mit eingecheckt; der Bau kopiert sie nach `dist/`, und unter „Extras“ erscheinen die Links zum Herunterladen, je nach Länder-Schalter die österreichische oder die deutsche Fassung. Nach jeder Textänderung neu erzeugen.
- `buchpdf.mjs` setzt jeden Keks so locker, dass er gerade noch auf ein Blatt passt (Stufen `satz-weit` bis `satz-dicht`), füllt den Rest mit Notizzeilen und meldet, wenn ein Keks länger ist (`Länger als ein Blatt`; die Projektwoche ist es absichtlich), wenn er gerade noch passt (`Am Anschlag`) oder wenn eine Seite im Heft überläuft (`Achtung, zu voll`). Die Schriftschnitte dafür liegen in `fremd/schrift/druck/`.
- Zählung: GoatCounter-Code in `ZAEHLER`; gezählt wird pro Ansicht unter `handbuch/…`, nicht in der Vorschau und nicht in der Offline-Datei.
- `.github/workflows/seite.yml` baut und veröffentlicht über GitHub Pages, bis zum Launch nur von Hand (Actions → Run workflow). Vorher in den Repo-Einstellungen Pages auf „GitHub Actions“ stellen und beim DNS-Anbieter einen CNAME `kiundkekse` → `bernhardgmeiner.github.io` anlegen.

## Weitere Prüfskripte (Stand 21.12.2026)

`pruef/alle.mjs` (alle Kekse in beiden Länderfassungen, Wörter, Links, Konsolenfehler), `pruef/seiten.mjs` (Buchseiten), `pruef/nach.mjs` (Nachtest früher gemeldeter Fehler), `pruef/de.mjs` (Text beider Fassungen nach /tmp). Alle erwarten den Server auf Port 8770 in `dist/`. `pruef/h.py` und `pruef/ctx.py` sind Hilfen zum Suchen und Ersetzen in `inhalt/`. `DESIGN.md` beschreibt Gestaltung und Bedienung.
