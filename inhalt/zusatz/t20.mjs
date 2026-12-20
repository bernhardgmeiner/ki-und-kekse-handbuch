// Zusatz zu „Sitzplan mit Bedingungen“ (Türchen 20)
export default {
  ersetze: [
    ["findet sie in unter einer Sekunde", "findet sie in weniger als einer Sekunde"],
  ],
  klapptNicht: [
    { p: 'Ein Kürzel kommt zweimal vor oder fehlt.', l: `Zähl nach, bevor du die Bedingungen prüfst. Schreib: „S11 steht zweimal im Plan, S16 fehlt. Korrigiere und prüf alle Bedingungen neu.“` },
    { p: 'Die KI setzt ein Häkchen, obwohl die Bedingung nicht erfüllt ist.', l: `Das passiert. Geh die Prüfliste am Plan Zeile für Zeile durch. Verlässlicher wird es mit dem Zusatz aus „Für Profis“: Die KI schreibt Code und gibt nur einen Plan aus, den der Code bestätigt.` },
    { p: 'Die KI sagt, alle Bedingungen gingen nicht zugleich.', l: `Frag nach: „Welche zwei Bedingungen widersprechen einander, und welche würdest du streichen?“ Oft hast du eine doppelt und gegensätzlich formuliert.` },
    { p: 'Der Raum hat Einzeltische oder eine U-Form.', l: `Beschreib ihn als Liste von Plätzen: „Platz 1 bis 8 linke Seite von vorn nach hinten, …“ und definier „nebeneinander“ für diese Form neu.` },
  ],
  weiter: [
    { t: 'Die Klasse nennt Wünsche', md: `Jede:r schreibt auf einen Zettel zwei Personen, neben denen er oder sie gut arbeiten kann. Du überträgst die Wünsche in Kürzel und gibst sie als weiche Bedingungen mit: „Erfüll möglichst viele; sag mir, welche nicht gehen.“ Die harten Bedingungen bleiben deine.` },
    { t: 'Dasselbe für die Prüfungsaufsicht', md: `Mit demselben Muster verteilst du Aufsichten oder Sprechtag-Termine: Liste der Personen als Kürzel, Liste der Zeitfenster, Bedingungen als einzelne Sätze, Prüfliste am Ende.` },
  ],
  bleibt: `Die Klasse bekommt einen Sitzplan, sonst nichts. In den Chat kommen nur Kürzel; welches Kind dahintersteht, weiß nur dein Zettel. Der Plan ist ein Vorschlag, den du in der ersten Woche beobachtest und änderst.`,
  kollegium: [
    'Wer entscheidet in unseren Klassen über den Sitzplan, und wie oft wird gewechselt?',
    'Geben wir Bedingungen zwischen den Lehrpersonen einer Klasse weiter, und wie?',
  ],
};
