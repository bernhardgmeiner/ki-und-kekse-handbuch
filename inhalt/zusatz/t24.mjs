// Zusatz zu „Bauplan für eine KI-Projektwoche“ (Türchen 24)
export default {
  promptOptionen: { p0: { fragt: false } },   // der Prompt fragt selbst nach
  klapptNicht: [
    { p: 'Der umgebaute Plan verliert einen der vier Grundsätze.', l: `Prüf die Tabelle gegen die Liste: eigenes Ergebnis pro Tag, tägliche Projektzeit, Termin außerhalb oder Gast, kein Vortrag über 20 Minuten. Fehlt etwas, schreib: „Tag 2 hat kein eigenes Ergebnis der Klasse. Ergänze eines.“` },
    { p: 'Ich finde keinen Gast.', l: `Frag zuerst im eigenen Haus: Eltern, Absolvent:innen, die Informatik-Kollegin. Eine Videoschaltung von 30 Minuten mit vorbereiteten Fragen zählt auch.` },
    { p: 'Die Klasse darf kein KI-Tool selbst bedienen.', l: `Hol in den Projektstunden an jedem Tag zwei oder drei Gruppen für je zehn Minuten an deinen Beamer. Die anderen arbeiten inzwischen ohne KI weiter. Der Rest des Plans kommt ohne Klassen-Tool aus.` },
    { p: 'Eine Gruppe hat am Mittwoch noch nichts.', l: `Macht das Produkt kleiner, ein Plakat statt eines Videos. Schau dir jeden Tag zwei Minuten lang den Zwischenstand jeder Gruppe an, bevor alle {{heimgehen|nach Hause gehen}}, dann merkst du es früher.` },
  ],
  weiter: [
    { t: 'Donnerstag: die Klasse prüft Regeln an Fällen', md: `Bevor die Klasse eigene Regeln schreibt, sortiert sie Situationen: in Ordnung, grenzwertig, über der Linie. Fertige Karten dafür hat Hauke Pölert im [Materialpaket „Sparring statt Ghostwriting“](https://unterrichten.digital/ki-facharbeit-schreiben-schreibprojekte/) veröffentlicht (10.12.2026, CC BY-SA 4.0): 18 Situationen im „Ampel-Check“ samt Lösungsblatt. Das Paket ist für Schreibprojekte der deutschen Oberstufe gedacht, für eine 9. {{Schulstufe|Klasse}} wählst du sechs Karten aus.` },
    { t: 'Freitag, vor dem Song: Wem gehört er?', md: `Dazu passt ein Urteil: Das Landgericht München I hat am 31.7.2026 über eine Klage der GEMA gegen Suno entschieden ([Pressemitteilung 16/2026](https://www.justiz.bayern.de/gerichte-und-behoerden/landgericht/muenchen-1/presse/2026/16.php)). Das Urteil ist nicht rechtskräftig. Dreierteams bekommen die Pressemitteilung auf eine Seite gekürzt, ohne den Ausgang. Eine Person spricht für die GEMA, eine für Suno, die dritte entscheidet und begründet in drei Sätzen. Danach löst du auf: Die GEMA hat in den meisten Punkten gewonnen. Suno darf bestimmte Musikwerke nicht ohne Zustimmung vervielfältigen und nicht damit trainieren. Stimmt dann ab, ob ihr euren Text noch in dieses Tool gebt oder ihn lieber selbst singt.` },
  ],
  bleibt: `Jede Gruppe hat ein Projekt vorgestellt und ohne Unterlagen zwei Fragen dazu beantwortet. Welcher Teil davon von ihr stammt und welcher von der KI, steht auf ihrem Projektblatt. Jede Person hat fünf eigene Sätze zu der Frage geschrieben, ob man mit einer KI befreundet sein kann. Such beim Lesen nach Argumenten aus der Diskussion.`,
  kollegium: [
    'Welche Woche im Schuljahr eignet sich, und welche drei Fächer geben ihre Stunden dafür her?',
    'Welcher der sieben Kekse aus dem Kapitel „KI verstehen und kritisch prüfen“ kommt in welchem Fach und in welcher Schulstufe dran, damit keine Klasse dasselbe zweimal hört?',
    'Wer kennt jemanden, der als Gast kommen würde?',
  ],
  // Leeres Raster zum Ausfüllen; erscheint nur im Druck, auf einer eigenen Seite
  druckbogen: `<h2>Unsere Projektwoche</h2>
<table><thead><tr><th scope="col">Tag</th><th scope="col">Gemeinsam</th><th scope="col">Selbst machen</th><th scope="col">Das liegt am Abend vor</th></tr></thead><tbody><tr><th scope="row">Montag</th><td></td><td></td><td></td></tr><tr><th scope="row">Dienstag</th><td></td><td></td><td></td></tr><tr><th scope="row">Mittwoch</th><td></td><td></td><td></td></tr><tr><th scope="row">Donnerstag</th><td></td><td></td><td></td></tr><tr><th scope="row">Freitag</th><td></td><td></td><td></td></tr></tbody></table>
<div class="notizen"><p>Projekt, das durchläuft <i></i></p><p>Gast oder Ausflug <i></i></p><p>Wer macht mit? <i></i></p><p>Bis wann muss was fertig sein? <i></i></p><p><i></i></p></div>`,
};
