# KI & Kekse – das Handbuch

Quelltext des Web-Buchs „KI & Kekse“ von Bernhard Gmeiner. Inhalte: CC BY-SA 4.0. Die Seite ist noch nicht veröffentlicht (Stand 27.12.2026).

## Wo was liegt

- `inhalt/kekse.mjs`: Kapitel, Reihenfolge und Titel aller Kekse, dazu Zeiten auf den Karten (`ZEIT_KARTE`), „ohne Geräte“ (`OHNE_GERAETE`), „geht in jedem Fach“ (`JEDES_FACH`), Fach des Hauptbeispiels (`HAUPTBEISPIEL`), Suchwörter (`STICHWORTE`).
- `inhalt/<id>.mjs`: ein Keks (t01 bis t03, n01 bis n17). Die übrigen, t04 bis t24, bestehen aus `inhalt/text/<nr>.md` und den Ergänzungen in `inhalt/zusatz/t<nr>.mjs`. Bei allen steht in `inhalt/beispiel/<id>.mjs` der Abschnitt „Ein Beispiel“ (Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft) und in `inhalt/extra/<id>.mjs`, was man danach hat und welche Kekse dazupassen.
- `inhalt/seiten/*.mjs`: Vorwort, Einstieg, Pakete, Haltung, Fortbildung (Ablauf, Skript, Schulleitung), Werkzeuge, Forschung, Glossar, Druckvorlagen. `{{keks:t03}}` wird zum Link mit Nummer und Titel.
- `inhalt/kurz.mjs`: Kurztexte für das Heft.
- Der Name Alexander Starkl wird beim Bauen überall von selbst mit seinem Instagram-Kanal verlinkt (`personen` in `build.mjs`).
- `src/`: Oberfläche (`app.js`, `stil.css`) und Druck (`druck.js`, `druck.css`). `fremd/`: Pixelraster, Schriften (OFL) und Werkzeuge aus dem Repo `ki-und-kekse`. Drei Dinge sind hier anders als dort und dürfen beim Übernehmen neuer Stände nicht verloren gehen: `zaehler.js` schickt den Suchteil der Adresse nicht mit, in `pixelify.woff2` sind die Ligaturen aus („Halbfinale“ las sich sonst wie „HalbAnale“), und im Prompt-Baukasten fehlt eine interne Notiz.
- `{{Wort in Österreich|Wort in Deutschland}}` schaltet mit der Länderwahl um. Häufige Wörter tauscht die Liste `AUTO` in `build.mjs` von selbst. Titel bleiben österreichisch.

## Bauen und prüfen

```
npm install
node build.mjs                 # Ergebnis in dist/
cd dist && python3 -m http.server 8770
node pruefen.mjs               # Bedienung (85 Prüfungen)
node pruef/alle.mjs            # alle Kekse in beiden Länderfassungen
node pruef/seiten.mjs          # Buchseiten
node pruef/klickwege.mjs       # Klickwege in ungewohnter Reihenfolge; BR=webkit prüft in Safaris Technik, BR=firefox in Firefox
```

`build.mjs` legt Startseite, Kekse (`k/<name>/`) und Buchseiten (`s/<name>/`) fertig gerechnet ab, damit sie sofort erscheinen und auch ohne JavaScript lesbar sind. Darin stehen echte Adressen (`k/<name>/`) statt `#k-…`, damit die Links auch dann führen, wenn `app.js` nicht läuft; `notfall` in `build.mjs` sagt in diesem Fall, ob die Verbindung oder der Browser schuld ist. Schalter: `ZIEL=ordner`, `BASIS=https://…/` (andere Adresse), `GESPERRT=1` (für Suchmaschinen sperren), `VORSCHAU=1` (Vorschau in Claude).

## PDFs

Nach jeder Textänderung neu erzeugen: `node build.mjs`, Server auf Port 8770, `node buchpdf.mjs alles at`, `node buchpdf.mjs alles de`, noch einmal `node build.mjs`. Damit ein einzeln gedruckter Keks auf ein Blatt passt, davor auch `node einzeldruck.mjs` laufen lassen (misst die Satzdichte je Keks und schreibt `inhalt/satz.json`, dauert zwei Minuten). Die vier PDFs und `seiten.json` liegen in `statisch/pdf/` und werden eingecheckt. Unter „Extras“ erscheinen die Links, je nach Länderwahl die österreichische oder die deutsche Fassung.

Ändert sich ein Umschlag, auch die kleinen Bilder für die Startseite neu machen: `pdftoppm -r 54 -jpeg -jpegopt quality=84 -singlefile -f 1 -l 1 statisch/pdf/KI-und-Kekse_Das-Handbuch.pdf statisch/umschlag/vorschau-handbuch`, dasselbe mit dem Heft und `vorschau-heft`.

`buchpdf.mjs` setzt jeden Keks so locker, dass er auf ein Blatt passt, und meldet, wenn einer länger ist (`Länger als ein Blatt`; die Projektwoche ist es mit Absicht), gerade noch passt (`Am Anschlag`) oder eine Heftseite überläuft (`Achtung, zu voll`).

## Veröffentlichen

1. Einmalig: Settings → Pages → Source „GitHub Actions“.
2. Zum Ausprobieren: Actions → „Handbuch bauen und veröffentlichen“ → Run workflow → `probe`. Die Seite liegt dann gesperrt für Suchmaschinen unter https://bernhardgmeiner.github.io/ki-und-kekse-handbuch/. Wer die Adresse kennt, kann sie lesen.
3. Für den Start: beim DNS-Anbieter CNAME `kiundkekse` → `bernhardgmeiner.github.io`, dann denselben Workflow mit `start`. Danach in den Pages-Einstellungen „Enforce HTTPS“ einschalten.

Der Workflow läuft nur von Hand. Gezählt wird mit GoatCounter unter `handbuch/…`, nicht in der Vorschau und nicht in der Offline-Datei.

`DESIGN.md` beschreibt Gestaltung und Bedienung.
