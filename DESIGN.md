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

Figtree (300 bis 900) für alles Lesbare, Pixelify Sans nur für kurze Etiketten: Unterzeile der Marke, Zähler, Stempel, Navigation, „Keks 5 · 10 Min.“. Beide liegen lokal in `schrift/`; es wird nichts von fremden Servern geladen.

Fließtext 17 px, Zeilenhöhe 1,58. Seitentitel `clamp(28px, 7vw, 44px)` in 800. Überschrift im Text 24 px in 800 mit einem 56 × 6 px breiten Gussbalken darunter. Kartentitel 18 px in 800. Pixelschrift nie kleiner als 13 px und nie für ganze Sätze.

## 4. Form

Alles ist eckig: `border-radius: 0`, überall. Rahmen sind 2 px stark. Knöpfe haben einen harten Schatten nach unten (`0 3px 0`), der beim Drücken auf 1 px zusammensackt; weiche Schatten gibt es nicht. Das Strickraster misst 8 px. Der Inhalt ist höchstens 980 px breit, am Rand bleiben 14 px.

Bilder gibt es zwei Arten: den Pixel-Keks (SVG, harte Kanten, `image-rendering: pixelated`, Guss in Kapitelfarbe) und gestrickte Flächen. Keine Stockfotos, keine KI-Illustrationen, keine Emojis als Symbole.

## 5. Bausteine

- **Knopf** (`.knopf`): mindestens 44 px hoch, Papier mit dunklem Rahmen. Variante `.voll` (dunkel) gibt es pro Ansicht genau einmal; das ist die Hauptaktion.
- **Karte** (`.karte`): Keks links, Titel, ein Satz Nutzen, unten „Keks 5 · 10 Min.“ und „In die Dose“. Die ganze Karte ist klickbar.
- **Kachel** (`.kachel`): Kapitel als Einstieg, 8 px Guss am linken Rand, rechts die Anzahl.
- **Keks-Kopf** (`.keks-kopf`): Gussfläche mit Strick, Titel, Nutzen in einem Satz, darunter Zeit, Material, Stufe, Konto.
- **Prompt-Kasten**: Felder oben, fertiger Prompt darunter, ein Knopf „Prompt kopieren“.
- **Kasten** (`.kasten`): Gussfläche für „Was bleibt bei den Schüler:innen?“ und für Hinweise.
- **Stempel**: „geprüft: Dezember 2026“, leicht gedreht, Pixelschrift.

## 6. Bedienung

Vier Orte, immer erreichbar: Kekse, Wege, Buch, Dose. Am Handy liegen sie unten in Daumenhöhe, ab 721 px im Kopf.

Die Startseite beantwortet drei Fragen in dieser Reihenfolge: Was suche ich (Suchfeld), womit fange ich an (sechs Kekse), was habe ich vor (neun Kacheln). Filter liegen hinter einem Knopf. Die ganze Liste erscheint erst nach einer Auswahl.

Im Keks ersetzt eine Aktionsleiste die Navigation: links die eine Hauptaktion („Prompt kopieren“, ohne Prompt „Als probiert abhaken“), daneben „In die Dose“ und „Mehr“. Unter dem Kopf steht eine Zeile mit Sprungmarken, die beim Scrollen stehen bleibt.

Grundsätze, die für alles Neue gelten:

1. Handy zuerst. Entwerfen bei 390 px Breite, erst dann breiter.
2. Eine Hauptaktion pro Ansicht. Alles andere ist leiser oder liegt unter „Mehr“.
3. Tippflächen mindestens 44 px. Nichts darf am Handy seitlich über den Rand ragen.
4. Mit der Tastatur bedienbar, Fokus sichtbar (3 px Rahmen), Kontrast mindestens 4,5 : 1.
5. Wer Bewegung reduziert hat, bekommt keine Animation.
6. Keine Konten, keine Cookies, keine fremden Skripte oder Schriften. Was jemand eintippt, bleibt im Browser. Gezählt wird nur mit GoatCounter.
7. Jede Seite muss sich auf A4 drucken lassen.

## 7. Sprache der Oberfläche

Du-Form, kurze Sätze, Verben. Knöpfe sagen, was passiert: „Prompt kopieren“, „In die Dose“, „Als probiert abhaken“. Österreichische Schulwörter stehen im Länder-Schalter (`{{Schularbeit|Klassenarbeit}}`). Gegendert wird mit Doppelpunkt. Der Monat heißt Jänner. Die Einheiten heißen Kekse.

## 8. Was hier nie vorkommt

Abgerundete Ecken und Pillen-Knöpfe. Weiche Schatten. Farbverläufe als Hintergrund. Emojis als Icons. Drei gleich aussehende Feature-Karten nebeneinander. Mittig gesetzter Fließtext. Weihnachtsmotive. Englische Marketingwörter.

## 9. Vorlage für einen Prompt

> Bau [was] für das Handbuch „KI & Kekse“. Halte dich an die angehängte DESIGN.md, vor allem an Abschnitt 4 (alles eckig, harte Schatten) und Abschnitt 6 (Handy zuerst, eine Hauptaktion). Eine einzige HTML-Datei, keine fremden Skripte oder Schriften, nichts wird gespeichert oder verschickt. Zeig mir zuerst in fünf Zeilen, wie die Seite aufgebaut ist, und bau erst nach meinem Okay.
