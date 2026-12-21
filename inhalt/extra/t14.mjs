// „Der sokratische Tutor-Prompt“: Kopfzeile, Probe, Anschluss. Volles Gespräch: arbeit/proben/t14.md
export default {
  danach: 'von allen eine Aufgabe, allein auf Papier gelöst, und die Stelle, wo es hakt',
  probe: {
    einTitel: 'Was die Schülerin schreibt',
    ein: `„Löse 3x + 5 = 20.“ Ein paar Nachrichten später: „weiß nicht“`,
    ausTitel: 'Was der Tutor antwortet',
    aus: `> Die Lösung verrate ich dir nicht, aber wir finden sie gemeinsam. Was weißt du schon über Gleichungen mit x?

Und auf „weiß nicht“:

> Rate einmal. Stell dir eine Waage vor: Links liegen 3x und 5, rechts liegt 20. Was passiert, wenn du nur links 5 wegnimmst?`,
    von: 'Antworten von Claude, Dezember 2026. Die Eingaben der Schülerin sind erfunden.',
  },
  passt: [['n01', 'gestufte Hilfe ganz ohne Gerät'], ['n02', 'Lösungsbeispiele, wenn Fragen nicht weiterhelfen']],
};
