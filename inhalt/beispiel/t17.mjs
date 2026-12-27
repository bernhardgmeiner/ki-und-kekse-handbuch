// Beispiel nach der Einleitung: Ausgangslage, zwei Kästen, ein Satz dazu, Herkunft
export default {
  auf: `Du kommst aus einem Treffen der Englischlehrer:innen und tippst deinen Zettel in einen Chatbot. Er schreibt daraus das Protokoll.`,
  a: { t: `Dein Zettel`, md: `5 da / Lektüre {{3. Kl.|7. Kl.}}: Vorschläge bis 1.2., wer sammelt?? / Wörterbücher: 12 fehlen, {{Dir.|SL}} fragen / Lesenacht: ja! Termin offen` },
  b: { t: `Aus dem Protokoll`, md: `„**2. Wörterbücher:** Es fehlen 12 Stück. Dazu wird {{die Direktion|SL}} gefragt. Wer das übernimmt, geht aus den Notizen nicht hervor (?).“ […]

<table class="schmal"><thead><tr><th>Was</th><th>Wer</th><th>Bis wann</th></tr></thead><tbody><tr><td>Vorschläge für die Lektüre sammeln</td><td>(?)</td><td>1. Februar</td></tr><tr><td>{{Direktion|SL}} wegen 12 Wörterbüchern fragen</td><td>(?)</td><td>(?)</td></tr></tbody></table>` },
  merk: `Wo auf dem Zettel etwas fehlt, steht ein (?), weil der Prompt das Raten verbietet. Diese Stellen klärst du, den Rest vergleichst du mit deinem Zettel.`,
  von: `Antwort vom Chatbot Claude, Dezember 2026, gekürzt. Der Zettel ist erfunden{{|, SL ist die Schulleitung}}.`,
};
