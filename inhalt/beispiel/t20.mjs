// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Du hast 18 Kinder, neun Zweiertische und ein paar Bedingungen. Statt der Namen bekommt der Chatbot Kürzel von S1 bis S18.`,
  a: { t: `Zwei deiner Bedingungen`, md: `„S3 und S7 sitzen nicht nebeneinander und nicht direkt hintereinander.“

„S12 und S18 sitzen in Reihe 1.“` },
  b: { t: `Der Sitzplan vom Chatbot, mit Prüfliste`, md: `<table class="schmal"><thead><tr><th>Reihe</th><th>Tisch links (Fenster)</th><th>Tisch Mitte</th><th>Tisch rechts</th></tr></thead><tbody><tr><td>1</td><td>S8 · S18</td><td>S16 · S7</td><td>S12 · S13</td></tr><tr><td>2</td><td>S17 · S6</td><td>S4 · S15</td><td>S11 · S10</td></tr><tr><td>3</td><td>S2 · S9</td><td>S3 · S14</td><td>S5 · S1</td></tr></tbody></table>

✓ S3 (Reihe 3) und S7 (Reihe 1): weder nebeneinander noch direkt hintereinander.<br>✓ S12 und S18 sitzen in Reihe 1.` },
  merk: `Der Chatbot hakt jede Bedingung einzeln ab. Du gehst die Häkchen am Plan durch, denn manchmal stimmt eines nicht.`,
  von: `Sitzplan vom Chatbot Claude, Dezember 2026. Die Prüfliste ist gekürzt und nacherzählt, die Kürzel sind erfunden.`,
};
