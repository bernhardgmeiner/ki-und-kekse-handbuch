// Zusatz zu „Sitzplan mit Bedingungen“ (Türchen 20)
export default {
  promptFelder: { p2: { f1: { label: 'Zweiertische pro Reihe' } }, p0: { f1: { label: 'Zweiertische pro Reihe' }, f11: { vorgabe: 'keine weitere Bedingung' }, f2: { label: 'Fenster links oder rechts' }, f3: { label: 'Alle Kürzel, z. B. S1 bis S24' }, f4: { label: 'Auseinander: erstes Kürzel' }, f5: { label: 'Auseinander: zweites Kürzel' }, f6: { label: 'Reihe 1: erstes Kürzel' }, f7: { label: 'Reihe 1: zweites Kürzel' }, f8: { label: 'Braucht jemanden daneben' }, f9: { label: 'Daneben passt: erstes Kürzel' }, f10: { label: 'Daneben passt: zweites Kürzel' } } },
  klapptNicht: [
    { p: 'Ein Kürzel kommt zweimal vor oder fehlt.', l: `Zähl nach, bevor du die Bedingungen prüfst. Schreib: „S11 steht zweimal im Plan, S16 fehlt. Korrigiere und prüf alle Bedingungen neu.“` },
    { p: 'Die KI setzt ein Häkchen, obwohl die Bedingung nicht erfüllt ist.', l: `Das passiert. Geh die Prüfliste am Plan Zeile für Zeile durch. Verlässlicher wird es, wenn die KI den Plan mit Code sucht; der Satz dazu steht unter „Für Profis“.` },
    { p: 'Die KI sagt, dass sich nicht alle Bedingungen zugleich erfüllen lassen.', l: `Frag nach: „Welche zwei Bedingungen widersprechen einander, und welche würdest du streichen?“ Oft hast du dasselbe zweimal geregelt, und zwar gegensätzlich.` },
    { p: 'Der Raum hat Einzeltische oder eine U-Form.', l: `Beschreib ihn als Liste von Plätzen: „Platz 1 bis 8 linke Seite von vorn nach hinten, …“ und definier „nebeneinander“ für diese Form neu.` },
  ],
  weiter: [
    { t: 'Die Klasse nennt Wünsche', md: `Jede:r schreibt auf einen Zettel zwei Personen, neben denen er oder sie gut arbeiten kann. Du überträgst die Wünsche in Kürzel und gibst sie als weiche Bedingungen mit: „Erfüll möglichst viele; sag mir, welche nicht gehen.“ Was unbedingt gelten muss, bestimmst weiterhin du.` },
    { t: 'Dasselbe für die Prüfungsaufsicht', md: `Mit demselben Muster verteilst du Aufsichten oder {{Sprechtag-Termine|Termine für den Elternsprechtag}}: Liste der Personen als Kürzel, Liste der Zeitfenster, Bedingungen als einzelne Sätze, Prüfliste am Ende.` },
  ],
  bleibt: `Die Klasse bekommt einen Sitzplan, sonst nichts. Der Plan ist ein Vorschlag. Nach der ersten Woche siehst du, wen du umsetzen musst.`,
  kollegium: [
    'Wer entscheidet in unseren Klassen über den Sitzplan, und wie oft wird gewechselt?',
    'Geben wir Bedingungen zwischen den {{Lehrpersonen|Lehrkräften}} einer Klasse weiter, und wie?',
  ],
};
