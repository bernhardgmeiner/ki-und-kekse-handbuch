// Keks „Black Mirror als Ethik-Einstieg“ (neu)
export default {
  id: 'n11',
  brauchst: 'Zugang zu Netflix an der Schule, einen Beamer und zwei Stunden; die Klasse braucht kein Gerät',
  einstieg: `Über „Chancen und Risiken von KI“ zu diskutieren ist zäh, solange niemand ein Bild im Kopf hat. Die Serie Black Mirror liefert solche Bilder: Jede Folge erzählt eine abgeschlossene Geschichte über eine Technik, die es fast schon gibt, und über Menschen, die mit ihr leben müssen. Eine Folge ersetzt keine Unterrichtsreihe. Sie gibt der Klasse aber einen gemeinsamen Fall, an dem sich streiten lässt. Fünf Folgen für den Unterricht stelle ich in meiner Kolumne [Black Mirror im Klassenzimmer](https://www.derstandard.at/story/3000000267408/black-mirror-im-klassenzimmer) vor.`,

  schritte: [
    { t: 'Eine Folge wählen und ganz ansehen', md: `Drei Vorschläge stehen unten. Schau die Folge vorher zur Gänze; in fast jeder gibt es Szenen, die nicht in jede Klasse passen. Die Altersfreigabe steht bei der Folge auf Netflix.` },
    { t: 'Vor dem Schauen: eine Schätzfrage', md: `Zum Beispiel: „Würdet ihr eine App nutzen, mit der man jede Begegnung mit Sternen bewertet?“ Handzeichen, Zahl an die Tafel, kein Gespräch.` },
    { t: 'Beim Schauen: ein Beobachtungsauftrag', md: `Die Klasse wird in drei Gruppen geteilt, jede achtet auf etwas anderes: Was kann die Technik? Wer verdient daran? An welcher Stelle hätte die Hauptfigur aussteigen können?` },
    { t: 'Nach dem Schauen: erst schreiben, dann reden', md: `Fünf Minuten still: „Der Moment, an dem es kippt, ist für mich …“ Danach Austausch in den Beobachtungsgruppen, dann im Plenum.` },
    { t: 'Die Streitfrage', md: `Eine Frage, zu der man sich im Raum aufstellen kann (eine Ecke Ja, eine Ecke Nein), und die Schätzfrage vom Anfang noch einmal. Hat sich die Zahl geändert?` },
    { t: 'Der Abgleich mit heute', md: `Als {{Hausübung|Hausaufgabe}} oder in der nächsten Stunde: „Was davon gibt es schon? Bring einen Beleg mit.“` },
  ],

  prompts: [],

  mehr: [
    { t: 'Drei Folgen, die sich eignen', md: `| Folge | Worum es geht | Streitfrage |
| --- | --- | --- |
| „Nosedive“ (Staffel 3, Folge 1) | Alle bewerten einander nach jeder Begegnung mit ein bis fünf Sternen. Der Punktestand entscheidet über Wohnung, Flug und Freundeskreis. | Wo bewerten wir einander schon, und wer sieht die Zahl? |
| „Be Right Back“ (Staffel 2, Folge 1) | Nach dem Tod ihres Partners lässt eine Frau aus seinen Nachrichten und Videos eine Nachbildung erzeugen, zuerst als Chat, dann mit Stimme, schließlich als Körper. | Dürfen Angehörige einen Menschen aus seinen Daten nachbauen lassen? |
| „Joan Is Awful“ (Staffel 6, Folge 1) | Eine Frau entdeckt, dass ein Streamingdienst ihren Alltag noch am selben Tag als Serie zeigt. Zugestimmt hat sie in den Nutzungsbedingungen. | Was habt ihr mit einem Klick erlaubt, ohne es zu lesen? |

„Nosedive“ ist die zugänglichste der drei und kommt ohne Vorwissen aus. „Be Right Back“ handelt von Trauer; klär vorher, ob jemand in der Klasse gerade einen Todesfall erlebt hat. „Joan Is Awful“ ist eine Satire mit derben Szenen und passt am besten in die letzten Jahre der Oberstufe.` },
  ],

  beispielStandard: 'englisch',
  beispiele: {
    englisch: {
      stufe: 11,
      md: `**Englisch, Oberstufe.** Die Folge läuft im Original mit englischen Untertiteln. Beobachtungsaufträge und Streitfrage auf Englisch; als Schreibauftrag danach ein Blog-Kommentar (blog comment): „Would you live in this world? Give two reasons from the episode.“ Wortschatz vorab: rating, to downvote, terms and conditions, consent.`,
    },
    deutsch: {
      stufe: 10,
      md: `**Deutsch, {{10. Schulstufe|10. Klasse}}.** Die Folge als Erzählung lesen: Aus wessen Sicht wird erzählt? Wo ist der Wendepunkt? Als Schreibauftrag eine Erörterung zur Streitfrage, mit zwei Szenen als Beleg, oder eine Szene, die zehn Jahre später spielt.`,
    },
    geschichte: {
      stufe: 11,
      md: `**{{Politische Bildung|Politik}}, Ethik, Religion.** Stell neben „Nosedive“ einen Text zu Bewertungssystemen aus der Wirklichkeit (Fahrdienste, Kreditauskunft, Plattformen) und lass die Klasse eine Regel formulieren: Wer darf wen bewerten, und was darf von der Zahl abhängen?`,
    },
  },

  klapptNicht: [
    { p: 'Die Folge ist zu lang für eine Stunde.', l: `Die drei Folgen dauern je etwa 45 bis 65 Minuten. Plan eine Doppelstunde ein oder zeig die erste Hälfte, lass die Klasse das Ende vermuten und zeig den Schluss in der nächsten Stunde.` },
    { p: 'Nach dem Abspann will niemand reden.', l: `Deshalb zuerst schreiben. Fünf stille Minuten mit einem Satzanfang bringen mehr als die Frage „Wie hat es euch gefallen?“.` },
    { p: 'Die Diskussion bleibt bei „Die Technik ist schuld“.', l: `Die Gruppe mit dem Auftrag „Wer verdient daran?“ kommt als erste dran. Danach: „Welche Regel hätte die Geschichte verhindert?“` },
    { p: 'Ich bin unsicher, ob ich die Folge zeigen darf.', l: `Ob und wie Streaming-Inhalte im Unterricht gezeigt werden dürfen, klärst du mit deiner Schulleitung; das hängt vom Land und vom Abo ab. Der Unterricht funktioniert auch mit dem offiziellen Trailer und einer Inhaltsangabe.` },
  ],

  weiter: [
    { t: 'Die Klasse schreibt eine eigene Folge', md: `In Gruppen: eine Technik, die es fast schon gibt; eine Hauptfigur; der Moment, an dem es kippt. Eine halbe Seite Exposé, kein Drehbuch. Die Gruppen stellen einander die Ideen vor und wählen die Folge, die sie am ehesten für möglich halten.` },
    { t: 'Kurzgeschichte statt Serie', md: `Wer nicht streamen will oder kann, nimmt eine Science-Fiction-Kurzgeschichte als Fall. Der Ablauf bleibt gleich: Schätzfrage, Beobachtungsauftrag, erst schreiben, dann reden, Streitfrage.` },
  ],

  bleibt: `Die Klasse hat einen gemeinsamen Fall und eine eigene Position dazu, schriftlich und im Raum. KI kommt in dieser Stunde nur als Thema vor. Der Abgleich mit heute zeigt, wie nah die Geschichte schon ist.`,

  kollegium: [
    'Welche Folge passt in welches Fach, damit die Klasse nicht dreimal dieselbe sieht?',
    'Wie ist bei uns geregelt, was aus Streamingdiensten gezeigt werden darf?',
  ],
};
