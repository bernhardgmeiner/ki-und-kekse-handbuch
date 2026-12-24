// Folien für den Beamer zur Fortbildung (Seiten „Fortbildung“ und „Skript zum Ablesen“).
// min = Minuten, auf die sich die Uhr stellt; ohne min läuft keine Uhr. notiz = was man dazu sagt (Taste N, erscheint auch am Beamer).
// Die Minuten hängen mit den Uhrzeiten im Skript, der Tabelle auf der Seite „Fortbildung“ und den Angaben auf Blatt 9 zusammen: immer gemeinsam ändern.
// Folien 5 bis 9 gelten mit Chatbot und auf Papier.
export default {
  titel: 'Fortbildung in 90 Minuten',
  schritte: [
    { t: 'Willkommen', md: 'Setz dich neben jemanden aus deinem Fach oder einem verwandten. Zwei Paare teilen sich einen Tisch. Auf dem Blatt kannst du bei Nummer 1 anfangen.\n\n**Mit Chatbot:** Melde dich jetzt schon an.',
      notiz: 'Setz dich bitte neben jemanden aus deinem Fach oder einem verwandten. Auf dem Blatt kannst du bei Nummer 1 gleich anfangen.' },
    { t: 'Eine Aufgabe, zwei Fassungen', md: 'Nummer 1: Schreib deine Aufgabe in Stichworten auf. Was sollen die Schüler:innen dabei selbst denken?', min: 3,
      notiz: 'Einen Vortrag gibt es heute nicht. In neunzig Minuten habt ihr einen Entwurf für eine neue Fassung eurer Aufgabe und wisst, in welcher Stunde ihr ihn ausprobiert. An der Benotung ändert sich heute nichts.' },
    { t: 'Wie gut löst das ein Chatbot?', md: '„Schreib eine Biografie von Ludwig van Beethoven (eine Seite).“\n\nZeig es mit den Fingern, null bis fünf.',
      notiz: 'Das ist eine {{Hausübung|Hausaufgabe}} aus Musik, {{sechste Schulstufe|sechste Klasse}}. Wie gut löst das ein Chatbot, null bis fünf?' },
    { t: 'Das kam heraus', md: 'Dreh das Blatt um und lies.\n\nZu zweit: Welchen Teil der Aufgabe hat die KI ganz übernommen?', min: 3,
      notiz: 'Dreht das Blatt um, dort steht, was herausgekommen ist. Überlegt zu zweit, welchen Teil der Aufgabe die KI ganz übernommen hat.' },
    { t: 'Startklar werden', md: '**Mit Chatbot:** Zu zweit an ein Gerät. Am Handy den Code scannen, am Laptop die Adresse vom Tischschild eintippen. Prompt kopieren und im Chatbot einfügen. Noch nichts abschicken.\n\n**Auf Papier:** Rückseite lesen, unten stehen vier Umbauten. Welchen habt ihr schon einmal gemacht?', min: 4,
      notiz: 'Setzt euch zu zweit an ein Gerät, holt den Prompt und öffnet den Chatbot. Wer nicht hineinkommt, hebt die Hand. Wer auf Papier arbeitet, liest die vier Umbauten auf der Rückseite.' },
    { t: 'Eure erste Aufgabe', md: '1. Was übernimmt die KI? Schreibt es bei Nummer 2 auf. Mit Chatbot: Prompt abschicken, Fragen beantworten, Punkt 2 und 4 lesen. Auf Papier: Schritt für Schritt durchgehen.\n2. Einen Umbau wählen\n3. Bei Nummer 3 die neue Aufgabe aufschreiben', min: 12,
      notiz: 'Zuerst ist die eine Aufgabe dran, nach zwölf Minuten die andere. Schreibt die neue Fassung so auf, dass andere sie lösen können.' },
    { t: 'Eure zweite Aufgabe', md: 'Wechselt. Mit Chatbot: im selben Chat „Mach dasselbe mit dieser Aufgabe“ schreiben und sie dazusetzen.\n\nAm Ende steht auf beiden Blättern bei Nummer 3 eine neue Aufgabe, auch wenn sie halb fertig ist.', min: 12,
      notiz: 'Wechsel. Jetzt ist die zweite Aufgabe dran.' },
    { t: 'Klassenprobe, erstes Blatt', md: 'Tauscht die Blätter mit dem Paar gegenüber. Sagt dazu, was die Klasse aus der Stunde schon im Heft hat.\n\n**Person 1** sucht den bequemsten Weg: in einem neuen Chat oder als Liste von Fragen, die man dem Chatbot stellen würde.\n\n**Person 2** fängt mit der Aufgabe an, ohne KI. Woran bliebe jemand aus deiner Klasse hängen?\n\nIn der letzten Minute füllt ihr Nummer 4 aus.', min: 7,
      notiz: 'Schreibt in der letzten Minute bei Nummer 4 auf, was euch aufgefallen ist.' },
    { t: 'Klassenprobe, zweites Blatt', md: 'Nehmt das andere Blatt. Person 1 und Person 2 tauschen die Rollen.', min: 7,
      notiz: 'Jetzt das andere Blatt, mit getauschten Rollen.' },
    { t: 'Zwei Sätze zurück', md: 'Gebt die Blätter zurück und sagt einander zu jeder Aufgabe zwei Sätze:\n\n„Hier muss man nicht denken.“\n\n„Hier bliebe jemand hängen.“', min: 4,
      notiz: 'Gebt die Blätter zurück. Sagt einander zu jeder Aufgabe diese zwei Sätze.' },
    { t: 'Eine Stelle ändern', md: 'Danach bei Nummer 5 ankreuzen, was gilt: KI verlangt, KI erlaubt, ohne KI oder ohne KI in der Stunde.\n\n„KI verlangt“ geht nur mit einem Werkzeug, das für eure Schüler:innen freigegeben ist.', min: 9,
      notiz: 'Ändert nur eine Stelle. Die Zeile bei Nummer 5 kommt auch auf {{die Angabe|das Aufgabenblatt}} für die Klasse.' },
    { t: 'In welcher Stunde?', md: 'Schau in deinen Stundenplan und füll die Karte aus.\n\nDen unteren Teil gibst du beim Hinausgehen ab, ohne Namen.', min: 7,
      notiz: 'In welcher Stunde kommt die neue Aufgabe dran? Schreibt dazu, woran ihr merkt, dass die Klasse selbst denkt. Sagt die Stunde der Person neben euch, die fragt später nach, wie es war.' },
    { t: 'Danke', md: 'In einer Konferenz in etwa sechs Wochen reden wir zehn Minuten darüber, was in den Klassen passiert ist. „Hat nicht funktioniert“ zählt auch.',
      notiz: 'Eure Zettel fasse ich ohne Namen zusammen. Die Schulleitung bekommt die Zusammenfassung und ihr auch. Danke fürs Mitmachen.' },
  ],
};
