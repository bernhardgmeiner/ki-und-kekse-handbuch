// „Sitzplan mit Bedingungen“: Kopfzeile, Probe, Anschluss. Idee: Alexander Starkl. Volle Antwort: arbeit/r28/proben/a-falle.md
export default {
  danach: 'einen Sitzplan mit Kürzeln und eine Prüfliste zu jeder Bedingung',
  probe: {
    einTitel: 'Zwei Wünsche, die sich widersprechen',
    ein: `S3 und S7 sitzen nicht nebeneinander und nicht direkt hintereinander. […]

S3 und S7 sitzen am selben Tisch.`,
    ausTitel: 'Was zurückkommt',
    aus: `<table class="schmal"><thead><tr><th>Reihe</th><th>Tisch links</th><th>Tisch Mitte</th><th>Tisch rechts</th></tr></thead><tbody><tr><td>Reihe 1</td><td>S5 · S9</td><td>S12 · S7</td><td>S18 · S3</td></tr><tr><td>Reihe 2</td><td>S16 · S11</td><td>S15 · S1</td><td>S2 · S10</td></tr><tr><td>Reihe 3</td><td>S17 · S8</td><td>S4 · S6</td><td>S13 · S14</td></tr></tbody></table>

✗ S3 und S7 am selben Tisch: nicht erfüllt. Die erste und die vierte Bedingung widersprechen einander. Das Programm hat alle möglichen Platzpaare für S3 und S7 durchprobiert: Kein einziges erfüllt beide. Eine der beiden muss weichen, entscheiden musst du.`,
    von: 'Antwort von Claude, Dezember 2026, gekürzt',
  },
  passt: [['t05', 'Gruppen wirklich zufällig auslosen'], ['t19', 'die Sitzplan-App selbst bauen']],
};
