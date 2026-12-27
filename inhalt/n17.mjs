// Keks „Eine heikle Nachricht an Eltern“ (neu)
export default {
  id: 'n17',
  brauchst: 'einen Chatbot und den Anlass in zwei eigenen Sätzen',
  einstieg: `Um 21:40 Uhr kommt eine Mail: Die Note sei ungerecht, das Kind habe geweint. Du willst ruhig antworten, sitzt lange daran und weißt beim Absenden trotzdem nicht, wie der dritte Satz ankommt.

Eine KI kann dir einen Entwurf schreiben und ihn danach mit den Augen der Eltern lesen. Die Mail selbst kommt nicht in den Chatbot, auch nicht ohne Namen: Geschwister, Fußballverein oder Krankheit verraten das Kind genauso.`,

  schritte: [
    { t: 'Den Anlass selbst beschreiben', md: `Zwei Sätze genügen. Lass Namen, Klasse, Diagnosen, Familiäres und jedes Detail weg, an dem eine Kollegin das Kind erkennen würde.<br>*Zu viel verraten (erfunden):* „Die Mutter von Jonas aus der {{3B|7b}} schreibt, dass er wegen seiner ADHS beim Referat über den Vesuv so nervös war und deshalb {{einen Vierer|eine Vier}} hat.“<br>*So geht es:* „Eltern sind mit der Note auf eine Präsentation nicht einverstanden. Sie schreiben, ihr Kind habe sich lange vorbereitet und sei nur nervös gewesen.“<br>Lässt sich der Anlass so nicht beschreiben, schreib die Nachricht ohne KI.` },
    { t: 'Drei Angaben dazuschreiben', md: `Was ist gesichert, was bietest du an, was kannst du nicht zusagen? Gesichert ist, was du selbst gesehen oder schriftlich hast.` },
    { t: 'Den Entwurf schreiben lassen', md: `Er hat höchstens 120 Wörter. Wo der KI etwas fehlt, steht [fehlt].` },
    { t: 'Mit den Augen der Eltern lesen lassen', md: `Schick im selben Chat den zweiten Prompt ab. Du bekommst höchstens zwei Sätze, die falsch ankommen könnten, und zu jedem einen Vorschlag. Was du übernimmst, entscheidest du.` },
    { t: 'Im Mailprogramm fertig machen', md: `Anrede, Namen und Termin kommen erst dort dazu. Schreib auch hin, dass dir eine KI beim Formulieren geholfen hat, oder sag es allen Eltern einmal am Schulanfang ([Elterninformation](#blatt-8)). Ist der Streit schon da, ruf an und nimm den Entwurf als Notizzettel.` },
  ],

  prompts: [
    {
      id: 'entwurf',
      titel: 'Erster Prompt: der Entwurf',
      vorlage: `Ich bin Lehrperson und schreibe an Eltern. Den Anlass beschreibe ich selbst, ohne Angaben, an denen man das Kind erkennt. Frag mich nicht nach Namen oder Einzelheiten zum Kind.

Anlass: {anlass}
Gesichert ist: {fakten}
Ich biete an: {angebot}
Nicht zusagen kann ich: {grenze}

Schreib eine Nachricht mit höchstens 120 Wörtern, per Sie, ruhig und sachlich formuliert, ohne Vorwurf und ohne Belehrung. Sag gleich am Anfang, worum es geht, und schwäch nichts ab. Verwende nur, was oben steht: Füg keine eigenen Vorschläge oder Absichten hinzu, und versprich nichts, was ich nicht anbiete. Fehlt etwas, schreib [fehlt]. Was ich nicht zusagen kann, erwähnst du nur, wenn die Eltern es verlangen, und du schreibst nichts, was dem widerspricht. Schreib nichts über Rechte oder Beschwerdewege.`,
      felder: [
        { k: 'anlass', label: 'Anlass in zwei eigenen Sätzen', typ: 'lang', leer: 'zwei Sätze ohne Namen, Klasse und Diagnose' },
        { k: 'fakten', label: 'Was gesichert ist', typ: 'lang', leer: 'was ich selbst gesehen oder schriftlich habe' },
        { k: 'angebot', label: 'Angebot', typ: 'lang', leer: 'zum Beispiel ein Gespräch in der Sprechstunde' },
        { k: 'grenze', label: 'Was nicht geht', typ: 'lang', leer: 'was ich nicht versprechen kann' },
      ],
    },
    {
      id: 'gegenlesen',
      titel: 'Zweiter Prompt: das Gegenlesen',
      fragt: false,
      vorlage: `Lies deine Nachricht jetzt als Elternteil, der schon verärgert ist und zwischen den Zeilen liest. Nenn mir höchstens zwei Sätze, die falsch ankommen könnten. Schreib zu jedem:
1. den Satz,
2. was du als Elternteil heraushörst,
3. einen Vorschlag, der dasselbe sagt und nichts Neues verspricht.

Ist kein Satz heikel, sag das. Schreib die Nachricht nicht neu, ich entscheide selbst, was ich ändere.`,
      felder: [],
    },
    {
      id: 'mitteilung',
      titel: 'Für Mitteilungen an alle: einfache Sprache und Übersetzung',
      vorlage: `Unten steht eine Mitteilung an alle Eltern einer Klasse. Mach daraus zwei Fassungen:
1. Deutsch in einfacher Sprache: höchstens 12 Wörter pro Satz, Alltagswörter, keine Abkürzungen,
2. dieselbe Fassung auf {sprache}, vollständig übersetzt. Nur bei Namen von Fächern und Einrichtungen steht das deutsche Wort in Klammern dahinter.

Beide beginnen mit einer Liste: Datum, Uhrzeit, Ort, Betrag, Frist, Mitbringen. Schreib Zahlen in Ziffern und Uhrzeiten wie 7:50. Lass nichts weg und füg nichts hinzu. Steht zu einem Punkt der Liste nichts in der Mitteilung, schreib [fehlt]. Kennst du eine Abkürzung nicht, schreib (?) dahinter.

Mitteilung:
{mitteilung}`,
      felder: [
        { k: 'sprache', label: 'Zweite Sprache', typ: 'kurz', leer: 'Sprache' },
        { k: 'mitteilung', label: 'Mitteilung ohne Namen', typ: 'lang', leer: 'dein Text' },
      ],
    },
  ],

  mehr: [
    { t: 'Drei Anlässe, durchgespielt', md: `Die Anlässe sind erfunden. Entwürfe und Gegenlesen stammen von Claude (Dezember 2026) und sind hier gekürzt.

### Eine Note auf eine Präsentation

Gleich nach der Einladung in die Sprechstunde stand im Entwurf: „Dass sich die Note ändert, kann ich Ihnen allerdings nicht zusagen.“ Ein verärgerter Elternteil hört: „Das Gespräch können wir uns sparen.“ Der Vorschlag: „Eine andere Note kann ich Ihnen nicht zusagen. Ich möchte Ihnen aber zeigen, wie die jetzige zustande gekommen ist.“ Beides kommt jetzt vor die Einladung.

### Wiederholt fehlende Hausübungen

Hier kommt die erste Nachricht von dir. Im Entwurf hieß es: „Ich habe bereits zweimal mit Ihrem Kind darüber gesprochen, leider ohne Erfolg.“ Eltern hören: „Ich habe alles getan, jetzt sind Sie dran.“ Danach heißt der Satz: „Ich habe zweimal mit Ihrem Kind darüber gesprochen und weiß noch nicht, woran es liegt.“

### Der Vorwurf, ein Kind werde ungerecht behandelt

Der heikelste Satz steht im Beispiel oben. Der zweite war: „In derselben Stunde mussten auch zwei andere den Platz wechseln.“ Das klingt nach Rechtfertigung, bevor jemand zugehört hat, und handelt von fremden Kindern. Er fällt weg. Bei so einem Vorwurf schreibst du am besten nur, wann du anrufst.` },
    { t: 'Eine Mitteilung in zwei Sprachen', md: `Für Ausflug oder Lesevormittag nimmst du den dritten Prompt. Die Übersetzung prüfst du in einem neuen Chat: „Übersetz das wörtlich ins Deutsche, ohne zu glätten.“ Vergleich dann Datum, Uhrzeit, Betrag und Frist mit deinem Original. Klingt ein Satz dabei streng oder schief, schreib ihn auf Deutsch kürzer und lass ihn neu übersetzen. Kürzel aus der Schule wie {{NABE|OGS}} schreibst du vorher aus. Schreib Uhrzeiten gleich in Ziffern, denn aus „halb zwei“ wird wörtlich „half two“, und das heißt in Großbritannien halb drei.

Für eine heikle Nachricht reicht diese Kontrolle nicht. Lass sie von jemandem übersetzen, der beide Sprachen spricht, aber nie vom Kind selbst.` },
  ],

  klapptNicht: [
    { p: 'Im Entwurf steht ein Angebot, das nicht von dir kommt.', l: `Streich es und vergleich auch die anderen Sätze mit deinen Angaben. In einem ersten Versuch mit Claude bot die KI Tipps gegen Nervosität an, obwohl nur von einem Gespräch die Rede war. Deshalb steht im Prompt jetzt „versprich nichts, was ich nicht anbiete“.` },
    { p: 'Nach dem Gegenlesen ist alles so weich, dass niemand mehr weiß, worum es geht.', l: `Hol die Beobachtung zurück, mit der du angefangen hast. „Fünf von acht Hausübungen fehlen“ darf dastehen, auch wenn das niemand gern liest.` },
    { p: 'Eure Schule hat einen freigegebenen Chatbot, und du würdest die Mail gern dort einfügen.', l: `Beschreib den Anlass trotzdem selbst. Für den Entwurf braucht die KI die Mail nicht, und beim Zusammenfassen merkst du, was die Eltern eigentlich wollen.` },
    { p: 'Die Eltern kündigen eine Beschwerde an.', l: `Red mit der Schulleitung, bevor du antwortest. Auskünfte zu Noten und Beschwerden holst du dir dort und nicht vom Chatbot.` },
  ],

  weiter: [
    { t: 'Das Telefonat proben', md: `Im Sprachmodus spielt die KI den Elternteil, wieder nur mit deiner Beschreibung: „Spiel einen verärgerten Elternteil am Telefon. Beruhig dich erst, wenn ich nachfrage. Sag ich ‚Stopp‘, nenn mir den Satz, der dich am meisten geärgert hat.“` },
    { t: 'Selbst schreiben, nur gegenlesen lassen', md: `Der zweite Prompt geht auch mit deinem eigenen Text. Nimm vorher alles heraus, woran man das Kind erkennt, und schreib „die Nachricht unten“ statt „deine Nachricht“.` },
  ],

  bleibt: `Die Klasse merkt davon nichts, und gelernt wird dabei auch nichts. Das Kind, um das es geht, hat etwas davon, wenn seine Eltern und du nach der Nachricht noch miteinander reden.`,

  kollegium: [
    'Wer liest bei uns eine heikle Nachricht gegen, und ab wann rufen wir an?',
    'Für welche Sprachen haben wir jemanden, der eine Übersetzung prüfen kann?',
    'Wie sagen wir Eltern, dass bei Nachrichten manchmal eine KI mitschreibt: jedes Mal oder einmal am Schulanfang?',
  ],
};
