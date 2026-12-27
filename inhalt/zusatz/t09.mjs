// Zusatz zu „Stresstest für die Hausübung“ (Türchen 9)
export default {
  beispiele: {
    mathematik: { md: `**Mathematik, {{7. Schulstufe|7. Klasse}}.** Übungsaufgaben aus dem Buch löst jede Foto-App samt Rechenweg, und auch einen eingebauten Fehler findet sie meist schneller als die Klasse. Die Fehlersuche gehört deshalb in die Stunde.\n\nEin Umbau zu „Löse 3(x − 2) = 12, 4(2x + 1) = 28 und 5 − (x + 3) = 0“: Zu Hause rechnen alle wie bisher. Zu einer der drei Gleichungen schreibt jede:r zusätzlich eine Lösung mit einem Fehler, der in eurer Klasse vorkommen könnte. In der nächsten Stunde sucht ihn jemand anderer ohne Gerät und erklärt, was in dieser Zeile passiert ist. Den falschen Rechenweg kann zwar auch eine KI erfinden, gesucht und erklärt wird er aber vor dir.` },
    englisch: { md: `**Englisch.** Schreibaufträge für zu Hause löst die KI auf jedem Niveau. Bei mir wird deshalb fast nur noch in der Stunde geschrieben. Nach Hause wandert, was das Schreiben vorbereitet: Vokabeln, Lektüre, Recherche, Ideen sammeln (mehr dazu in meinem Text [Die HÜ, die keine mehr ist](https://www.veritas.at/veriblog/beitrag/die-hu-die-keine-mehr-ist), VeriBLOG, 22.9.2026).` },
    geographie: { md: `**{{Geographie|Erdkunde}}.** Referate zu Ländern und Themen liefert die KI samt Folien. Bind den Auftrag an den eigenen Ort: eine Kartierung im Schulumfeld, ein Interview, eigene Fotos. Ordnen lässt sich das Material auch mit KI, im Tool der Schule, ohne Namen und ohne Gesichter. Ein Interview kann sie auch erfinden. Lass deshalb in der nächsten Stunde zu zweit erzählen, was die befragte Person gesagt hat und welche Antwort überrascht hat.` },
  },
  klapptNicht: [
    { p: 'Die KI beschreibt nur, wie eine Lösung aussähe.', l: `Schreib: „Schreib die Lösung ganz aus, so wie sie jemand abgeben würde.“ Erst am fertigen Text siehst du, wie gut er ist.` },
    { p: 'Die KI schreibt, ihr Ergebnis wäre nur „befriedigend“.', l: `Sie ist bei sich selbst streng und formuliert trotzdem glatter als die meisten in der Klasse. Lies das Ergebnis und entscheide selbst, welche Note du geben würdest.` },
    { p: 'Die drei Vorschläge sind zu aufwendig.', l: `Schreib: „Die neue Aufgabe darf höchstens 20 Minuten dauern und braucht nichts außer Heft und Stift.“ Der Prompt verlangt schon ähnlichen Zeitaufwand; mit einer Zahl hält die KI sich eher daran.` },
    { p: 'Der neue Auftrag passt nicht zu meiner Stunde.', l: `Die KI kennt deine Stunde nicht. Beschreib in zwei Sätzen, was ihr gemacht habt, und lass den Vorschlag daran anbinden.` },
    { p: 'Auch den neuen Auftrag löst die KI.', l: `Das wird oft so sein. Entscheidend ist, ob jemand dabei etwas aus der Stunde einbringen muss. Lass dir im selben Chat zeigen, an welcher Stelle der neue Auftrag ohne eigene Notizen scheitert.` },
  ],
  weiter: [
    { t: 'Die Klasse entscheidet mit: der Offloading-Swipe', md: `Bevor die Klasse an einer Aufgabe mit KI arbeitet, zeigst du drei Karten mit je einem Arbeitsschritt, etwa „Rechtschreibung prüfen“, „Gliederung entwerfen“, „Schluss formulieren“. Alle zeigen gleichzeitig: links heißt „mache ich selbst“, rechts „darf die KI“. Zwei Begründungen pro Karte, dann notiert jede:r einen Satz dazu, was heute selbst gemacht wird. Die Methode beschreibt [Lucca Spohn](https://luccaspohn.substack.com/p/offloading-swipe-wurdest-du-diesen) im Blog „Digitales Pausenbrot“ (30.11.2026); sie braucht kein Gerät und drei bis fünf Minuten.` },
    { t: 'Was Agenten für Online-Aufgaben bedeuten', md: `KI-Agenten bedienen Webseiten selbst: Sie öffnen einen Kurs, lesen die Aufgabe und geben ab. Wie weit das auf Lernplattformen geht, beschreibt Barbara Geyer im Interview, das ich für den STANDARD mit ihr geführt habe: [„Die {{Hausübung|Hausübung}} macht mein KI-Agent“, März 2026](https://www.derstandard.at/story/3000000314084/die-hausuebung-macht-mein-ki-agent). Für Aufgaben, die nur aus Klicken und Abgeben bestehen, gilt dasselbe wie für die Beethoven-Biografie: Der Teil, der zählt, gehört in die Stunde.` },
  ],
  bleibt: `Nach dem Umbau bleibt bei der Klasse der Teil, den eine KI nicht hat: die eigenen Notizen, der Zwischenstand aus der Stunde, das Gespräch darüber. Die zwei Zeilen dazu, wofür KI verwendet wurde, sind ein Anlass zum Reden und kein Nachweis.`,
  kollegium: [
    'Welche unserer Standardaufgaben besteht den Stresstest nicht, und welche behalten wir trotzdem?',
    'Schreiben wir auf {{jede Angabe|jedes Aufgabenblatt}} eines der vier Signale: KI verlangt, KI erlaubt, ohne KI oder ohne KI in der Stunde?',
  ],
};
