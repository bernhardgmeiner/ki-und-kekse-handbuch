# DESIGN.md – KI & Kekse, das Handbuch

Diese Datei beschreibt, wie das Handbuch aussieht und sich bedient. Wer mit einer KI etwas dafür baut (eine Seite, ein Demo-Werkzeug, eine Grafik, einen Post), hängt sie an den Prompt an. Alle Werte stammen aus `src/stil.css` und `inhalt/kekse.mjs`; bei Widerspruch gilt der Code.

## 1. Idee in einem Satz

Ein gestrickter Pulli in Marineblau, darauf Pixel-Kekse mit Zuckerguss. Handgemacht und ein bisschen 8-Bit; nie Startup-Glanz. Weihnachten kommt nirgends vor.

## 2. Farben

| Name | Wert | Wofür |
| --- | --- | --- |
| `--pulli` | `#27405e` | Kopf, Navigation, Beamer-Modus (immer mit Strickmuster) |
| `--pulli-dunkel` | `#1b2f47` | Bündchen, Schatten im Strick |
| `--creme` | `#f6efe3` | Schrift auf Pulli |
| `--grund` | `#fbf7ef` | Seitenhintergrund |
| `--papier` | `#fffaf2` | Karten, Knöpfe, Felder |
| `--text` | `#2a211b` | Fließtext, Rahmen von Knöpfen |
| `--leise` | `#6a5c50` | Nebentext |
| `--linie` | `#e5d9c6` | Rahmen von Karten |
| `--gelb` | `#f2c14e` | Akzent, aktiver Zustand, Hover |
| `--teig` | `#dfa65f` | Keks, Fortschritt, „gedrückt“ |
| `--rand` | `#a8692f` | Keksrand, Stempel |
| `--schoko` | `#4a2a18` | Schokostücke, Hover auf dunklen Knöpfen |

Jedes Kapitel hat einen Zuckerguss. Die Farbe trägt der Keks-Kopf, der Balken unter Überschriften und der linke Rand der Kachel.

| Kapitel | Guss | Wert |
| --- | --- | --- |
| Unterricht vorbereiten | Zitrone | `#f2c14e` |
| Differenzieren und Sprachhürden senken | Himbeere | `#f2a9bb` |
| Aufgaben stellen, die Denken verlangen | Pistazie | `#b5d6a0` |
| Mit der Klasse mit KI arbeiten | Heidelbeere | `#a5cfe6` |
| Rückmelden und korrigieren | Orange | `#f5b783` |
| Prüfen und beurteilen | Lavendel | `#cbb5e6` |
| KI verstehen und kritisch prüfen | Minze | `#9bd7c6` |
| Selbst bauen: Spiele, Apps, Lernbegleiter | Karamell | `#d8bd98` |
| Anhang, Seiten rund ums Buch | ohne Guss | `#e6ddcf` |

Regeln: Text steht immer in `--text` auf hellem Grund oder in `--creme` auf Pulli. Gussfarben sind Flächen, nie Schriftfarbe. Kleine braune Schrift (Stempel) nimmt `#7a4718`, damit der Kontrast reicht. Keine Verläufe außer dem Strickmuster, kein Violett-Blau-Verlauf, kein Glas-Effekt.

## 3. Schrift

Figtree (300 bis 900) für alles Lesbare, Pixelify Sans nur für ganz kurze Etiketten (Unterzeile der Marke, Beamer, Demo-Werkzeuge). Ziffern der Pixelschrift sind nicht zu lesen (5 wie S, 2 wie 8); `unicode-range` nimmt sie deshalb aus Figtree. Zen Kaku Gothic New (500) steht nur auf dem Umschlag. Alle Schriften liegen lokal in `schrift/`; es wird nichts von fremden Servern geladen.

Fließtext 17 px, Zeilenhöhe 1,58. Seitentitel `clamp(28px, 7vw, 44px)` in 800. Überschrift im Text 24 px in 800 mit einem 56 × 6 px breiten Gussbalken darunter. Kartentitel 18 px in 800. Pixelschrift nie kleiner als 13 px und nie für ganze Sätze.

## 4. Form

Alles ist eckig: `border-radius: 0`, überall. Rahmen sind 2 px stark. Knöpfe haben einen harten Schatten nach unten (`0 3px 0`), der beim Drücken auf 1 px zusammensackt; weiche Schatten gibt es nicht. Das Strickraster misst 8 px. Der Inhalt ist höchstens 980 px breit, am Rand bleiben 14 px.

Bilder gibt es im Web-Buch zwei Arten: den Pixel-Keks (SVG, harte Kanten, `image-rendering: pixelated`, Guss in Kapitelfarbe) und gestrickte Flächen. Keine Stockfotos, keine KI-Illustrationen, keine Emojis als Symbole. Ausnahme ist der Umschlag von Buch und Heft (siehe Abschnitt Druck).

## 5. Bausteine

- **Knopf** (`.knopf`): mindestens 44 px hoch, Papier mit dunklem Rahmen. Variante `.voll` (dunkel) gibt es pro Ansicht genau einmal; das ist die Hauptaktion.
- **Zeile** (`.zeilen.rahmen .zeile`): Keks links, fett das Anliegen oder der Titel, darunter klein Titel und Zeit. Für die Startseite, Pakete und „Passt dazu“.
- **Themenzeile** (`.themen a`): Kapitel mit 10 px Guss am linken Rand und Anzahl rechts.
- **Karte** (`.karte`): Keks, Titel, ein Satz Nutzen, Zeit, rechts unten „Merken“. Nur in der Liste.
- **Keks-Kopf** (`.keks-kopf`): Gussfläche mit Strick, Titel und Nutzen. Darunter die Daten: Danach hast du, Zeit, Du brauchst, Konto.
- **Beispiel** (`.bsp`): Abschnitt „Ein Beispiel“ nach der Einleitung. Ein, zwei Sätze Ausgangslage, zwei Kästen mit kurzer Überschrift und ganzen Sätzen (der zweite, `.k.gut`, ist hervorgehoben und trägt das Ergebnis; mit `.gleich` sind beide gleichrangig), ein fetter Satz, klein die Herkunft.
- **Prompt-Kasten**: Felder oben, fertiger Prompt darunter, ein Knopf „Prompt kopieren“. Sind Felder leer, hängt der Prompt eine Bitte um Nachfrage an.
- **Kasten** (`.kasten`): Gussfläche für „Was bleibt bei den Schüler:innen?“ und für Hinweise.

## 6. Bedienung

Vier Orte, immer erreichbar: Kekse, Pakete, Extras, Gemerkt. Am Handy liegen sie unten in Daumenhöhe, ab 721 px im Kopf. „Suchen“ steht immer rechts oben und führt zur Liste.

Die Startseite sagt in einer Zeile, was das ist. Im gestrickten Kopf führt ein heller Knopf mit gelbem Kamerafeld (`.folgen`) zu Instagram; die Kamera ist selbst gezeichnet, nicht das Logo. Darunter steht „Ich brauche …“ mit neun Anliegen in Alltagsworten, dann alle Kekse nach Thema. „Zum Ausdrucken“ zeigt Handbuch und Heft mit ihren Umschlägen (`.ausdrucken`), am Handy nach „Ich brauche …“, am Computer unter beiden Spalten; beide PDFs stehen auch ganz oben in den Extras und im Fuß. Suche und Filter liegen auf einer eigenen Seite (`#alle`, pro Kapitel `#thema-<id>`).

Im Keks ersetzt eine Aktionsleiste die Navigation: links die eine Hauptaktion („Prompt kopieren“, ohne Prompt „Merken“), daneben „Merken“ und „Mehr“. Unter dem Kopf steht eine Zeile mit Sprungmarken, die beim Scrollen stehen bleibt; die Marke des Abschnitts, in dem man liest, ist hervorgehoben. Ab 1000 px stehen Eckdaten, Knöpfe und Sprungmarken in einem Rand rechts vom Text (`.rand`), der mitläuft. „Als probiert abhaken“ steht unter „Mehr“ und dort, wo der erste Versuch fertig ist. Zurück führt an dieselbe Stelle der Liste. Am Ende stehen zwei Kekse, die dazu passen, mit einem Grund.

„Alles auf diesem Gerät löschen“ fragt nach und zählt auf, was weg sein wird; der Fokus steht auf „Abbrechen“. Fällt eine Datei beim Laden aus, sagt die Seite das und bietet „Neu laden“ an.

Jeder Keks hat eine eigene Adresse (`k/<slug>/`) mit eigenem Vorschaubild (`teilbilder.mjs`); sie führt ins Buch.

Grundsätze, die für alles Neue gelten:

1. Handy zuerst. Entwerfen bei 390 px Breite, erst dann breiter.
2. Eine Hauptaktion pro Ansicht. Alles andere ist leiser oder liegt unter „Mehr“.
3. Tippflächen mindestens 44 px. Nichts darf am Handy seitlich über den Rand ragen.
4. Mit der Tastatur bedienbar, Fokus sichtbar (3 px Rahmen), Kontrast mindestens 4,5 : 1.
5. Bewegung ist kurz (höchstens eine halbe Sekunde) und hängt am Keks: Er wandert von der Liste in den Titel, fliegt beim Merken zu „Gemerkt“ und wird beim Abhaken angebissen. Kein Einblenden beim Scrollen, kein Parallax, keine Bibliothek. Wer Bewegung reduziert hat, bekommt keine Animation.
6. Keine Konten, keine Cookies, keine fremden Skripte oder Schriften. Was jemand eintippt, bleibt im Browser. Gezählt wird nur mit GoatCounter.
7. Jede Seite muss sich auf A4 drucken lassen. Ein Keks passt auf ein Blatt, beidseitig bedruckt.

## 6a. Druck

Satzspiegel A4, zwei Spalten, Figtree 9,3 bis 10 pt, Nebentexte ab 8 pt. Guss als Fläche im Kopf, als Linie über jeder Überschrift und als Griffregister am Außenrand. Prompts stehen in einem Kasten mit dunklem Rahmen und werden nie umbrochen. Links behalten ihren Text; die Adresse steht nicht dabei, der QR-Code im Kopf führt zum Keks. Gestricktes kommt im Druck nicht vor.

Der Umschlag sieht aus wie der Instagram-Beitrag zum Start: Papier `#f6f6f4`, Schrift `#2e2823` in Zen Kaku Gothic New 500, Text linksbündig unten. Der Keks erzählt mit: ganz am Buch, angebissen am Heft, hinten liegen nur noch Brösel. Die Bilder stehen in `statisch/umschlag/` (in `klein/` für die Offline-Datei).

## 7. Sprache der Oberfläche

Du-Form, kurze Sätze, Verben. Knöpfe sagen, was passiert: „Prompt kopieren“, „Merken“, „Weiterschicken“. Österreichische Schulwörter stehen im Länder-Schalter (`{{Schularbeit|Klassenarbeit}}`). Gegendert wird mit Doppelpunkt. Der Monat heißt Jänner. Die Einheiten heißen Kekse.

## 8. Was hier nie vorkommt

Abgerundete Ecken und Pillen-Knöpfe. Weiche Schatten. Farbverläufe als Hintergrund. Emojis als Icons. Drei gleich aussehende Feature-Karten nebeneinander. Mittig gesetzter Fließtext. Weihnachtsmotive. Englische Marketingwörter.

## 9. Vorlage für einen Prompt

> Bau [was] für das Handbuch „KI & Kekse“. Halte dich an die angehängte DESIGN.md, vor allem an Abschnitt 4 (alles eckig, harte Schatten) und Abschnitt 6 (Handy zuerst, eine Hauptaktion). Eine einzige HTML-Datei, keine fremden Skripte oder Schriften, nichts wird gespeichert oder verschickt. Zeig mir zuerst in fünf Zeilen, wie die Seite aufgebaut ist, und bau erst nach meinem Okay.
