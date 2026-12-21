// KI & Kekse – das Handbuch: Kapitel und Liste aller Kekse.
// t = Türchen-Nummer im Kalender (Titel, Nutzen und Zeit kommen dann aus ki-und-kekse/texte/NN.md), sonst neu.
// konto: wer ein KI-Konto braucht (niemand | du | klasse). stufe: alle | ober.
// Schreibweisen für den Länder-Schalter: {{österreichisch|deutsch}}.

export const BASIS = 'https://kiundkekse.bernhardgmeiner.com/';
export const STAND = 'Dezember 2026';

export const KAPITEL = [
  { id: 'vorbereiten', titel: 'Unterricht vorbereiten', guss: '#f2c14e', gussName: 'Zitrone' },
  { id: 'differenzieren', titel: 'Differenzieren und Sprachhürden senken', guss: '#f2a9bb', gussName: 'Himbeere' },
  { id: 'aufgaben', titel: 'Aufgaben stellen, die Denken verlangen', guss: '#b5d6a0', gussName: 'Pistazie' },
  { id: 'klasse', titel: 'Mit der Klasse mit KI arbeiten', guss: '#a5cfe6', gussName: 'Heidelbeere' },
  { id: 'rueckmelden', titel: 'Rückmelden und korrigieren', guss: '#f5b783', gussName: 'Orange' },
  { id: 'pruefen', titel: 'Prüfen und beurteilen', guss: '#cbb5e6', gussName: 'Lavendel' },
  { id: 'verstehen', titel: 'KI verstehen und kritisch prüfen', guss: '#9bd7c6', gussName: 'Minze' },
  { id: 'bauen', titel: 'Selbst bauen: Spiele, Apps, Lernbegleiter', guss: '#d8bd98', gussName: 'Karamell' },
  { id: 'anhang', titel: 'Organisieren, Eltern, Kollegium', guss: '#e6ddcf', gussName: 'ohne Guss' },
];

const neu = (id, kapitel, titel, nutzen, zeit, zeitText, mehr = {}) => ({ id, kapitel, titel, nutzen, zeit, zeitText, ...mehr });
const tuer = (t, kapitel, zeit, mehr = {}) => ({ id: 't' + String(t).padStart(2, '0'), t, kapitel, zeit, ...mehr });

export const KEKSE = [
  // Unterricht vorbereiten
  tuer(1, 'vorbereiten', 5, { nutzen: 'Häng einen Satz an deinen Auftrag, und die KI fragt nach, bevor sie loslegt. Das erspart dir oft das Nachbessern.' }),
  neu('n16', 'vorbereiten', 'Eine Unterrichtseinheit vom Ende her planen', 'Aus Thema, Stundenzahl und Schlussaufgabe entstehen zwei Abläufe, von denen du einen auswählst und zusammenstreichst.', 30, '30 Minuten für vier bis acht Stunden, ohne Materialsuche'),
  tuer(2, 'vorbereiten', 10, { nutzen: 'Aus dem Transkript eines Videos macht die KI ein Arbeitsblatt mit Fragen, Lückentext und Lösungen. Für dich markiert sie zwei Stellen, an denen du das Video anhältst.' }),
  tuer(22, 'vorbereiten', 25),
  tuer(7, 'vorbereiten', 5),
  // Differenzieren und Sprachhürden senken
  tuer(3, 'differenzieren', 10, { nutzen: 'Dein Sachtext bekommt eine leichtere und eine anspruchsvollere Fassung, dazu vier Fragen für alle. Auf Wunsch mit Wortliste für Deutsch als Zweitsprache.' }),
  tuer(10, 'differenzieren', 20, { nutzen: 'Ein sperriger Fachbegriff wird zur kurzen Alltagsgeschichte. Die Klasse findet den Begriff darin und sucht, wo der Vergleich hinkt.' }),
  neu('n01', 'differenzieren', 'Hilfe dosieren', 'Sechs Hilfekarten zu der Stelle, an der die meisten hängen. Die Schüler:innen entscheiden selbst, wie viele sie brauchen.', 20, '20 Minuten Vorbereitung'),
  neu('n02', 'differenzieren', 'Lösungsbeispiel, Fehlersuche, Lückenaufgabe', 'Aus einer Aufgabe entstehen drei Übungsformen für Mathematik und Naturwissenschaften.', 20, '15 bis 25 Minuten'),
  // Aufgaben stellen, die Denken verlangen
  tuer(9, 'aufgaben', 10),
  neu('n03', 'aufgaben', 'Fünf Spielarten der Provokation', 'Aus einer Aufgabe, die ein Chatbot sofort löst, wird eine, bei der die Klasse selbst abwägen muss.', 20, '20 Minuten pro Aufgabe'),
  neu('n04', 'aufgaben', 'Drei schiefe Zusammenfassungen', 'Drei kurze KI-Zusammenfassungen, jede führt anders in die Irre. Die Klasse sucht im Original den Beweis.', 35, '10 Minuten Vorbereitung, 25 im Unterricht'),
  neu('n05', 'aufgaben', 'Eine Zeile auf jeder Angabe', 'Auf jedem Arbeitsauftrag steht, ob KI erlaubt ist, wofür und warum.', 10, '10 Minuten für drei Aufgaben, 10 mit der Klasse', { konto: 'niemand' }),
  // Mit der Klasse mit KI arbeiten
  tuer(11, 'klasse', 50),
  tuer(23, 'klasse', 50),
  tuer(18, 'klasse', 15),
  tuer(14, 'klasse', 25, { konto: 'klasse' }),
  tuer(24, 'klasse', 300, { stufe: 'ober' }),
  // Rückmelden und korrigieren
  tuer(13, 'rueckmelden', 20),
  tuer(16, 'rueckmelden', 50, { konto: 'klasse' }),
  // Prüfen und beurteilen
  neu('n15', 'pruefen', 'Schularbeit entwerfen und probelösen', 'Du bekommst zwei Gruppen mit Lösungen und findest unklare {{Angaben|Aufgabenstellungen}}, bevor die Klasse sie findet.', 45, '45 Minuten, das eigene Durchrechnen eingeschlossen'),
  tuer(15, 'pruefen', 15, { konto: 'niemand' }),
  neu('n07', 'pruefen', 'Drei-Fragen-Check mit Zufallsfünf', 'Am Tag nach der Hausübung beantworten alle drei Fragen ohne KI, und du liest fünf ausgeloste Zettel.', 10, '10 Minuten im Unterricht, 5 Minuten Vorbereitung', { konto: 'niemand' }),
  neu('n08', 'pruefen', 'KI erlaubt, bewertet wird die Weiterarbeit', 'Alle dürfen dasselbe Werkzeug verwenden. Beurteilt wird, was sie danach aus dem Ergebnis machen.', 100, 'zwei Unterrichtsstunden, 20 Minuten Vorbereitung', { konto: 'klasse', stufe: 'ober' }),
  // KI verstehen und kritisch prüfen
  tuer(4, 'verstehen', 50),
  tuer(8, 'verstehen', 15),
  neu('n09', 'verstehen', 'Sprachmodell auf Karopapier', 'Mit Würfel und Karopapier trainiert die Klasse ein winziges Sprachmodell, ganz ohne Gerät.', 30, '30 Minuten, mit der Vertiefung eine ganze Stunde', { konto: 'niemand' }),
  neu('n10', 'verstehen', 'Warum fühlt sich der Chatbot wie ein Mensch an?', 'Eine Stunde ohne Geräte darüber, wie Chatbots Nähe erzeugen und warum sie es tun.', 45, 'eine Unterrichtsstunde', { konto: 'niemand' }),
  neu('n11', 'verstehen', 'Black Mirror als Ethik-Einstieg', 'Sechs Folgen über Technik und Zusammenleben, jede mit einer Unterrichtsidee und einer Streitfrage.', 100, 'eine Doppelstunde pro Folge, bei den langen Folgen mehr', { konto: 'niemand', stufe: 'ober' }),
  neu('n12', 'verstehen', 'Die erste Antwort ist nicht die Antwort', 'Die Klasse prüft die KI-Übersicht der Suchmaschine gegen die Quellen darunter.', 30, '30 Minuten', { konto: 'niemand' }),
  neu('n13', 'verstehen', 'Nimmt KI jungen Leuten die Jobs?', 'Die Klasse klärt bei vier aktuellen Zahlen, was gemessen und was nur erwartet ist.', 50, 'eine Unterrichtsstunde', { konto: 'niemand', stufe: 'ober' }),
  // Selbst bauen
  tuer(5, 'bauen', 10),
  tuer(12, 'bauen', 60),
  tuer(19, 'bauen', 15),
  tuer(21, 'bauen', 50),
  neu('n14', 'bauen', 'Eine Simulation mit Schiebereglern', 'Du lässt dir zu einer Formel aus deinem Fach ein Modell mit Schiebereglern bauen. Die Klasse sagt vorher, was passiert.', 15, '15 Minuten zum Bauen und Nachrechnen'),
  // Organisieren, Eltern, Kollegium
  neu('n17', 'anhang', 'Eine heikle Nachricht an Eltern', 'Aus deinen Stichworten wird eine kurze, ruhige Nachricht, und du siehst vor dem Absenden, welcher Satz falsch ankommen könnte.', 10, '10 Minuten'),
  tuer(17, 'anhang', 5),
  tuer(20, 'anhang', 10),
  tuer(6, 'anhang', 5, { konto: 'niemand' }),
];

export const FAECHER = [
  { id: 'deutsch', name: 'Deutsch' },
  { id: 'englisch', name: 'Englisch' },
  { id: 'mathematik', name: 'Mathematik' },
  { id: 'biologie', name: 'Biologie' },
  { id: 'physik', name: 'Physik' },
  { id: 'chemie', name: 'Chemie' },
  { id: 'geschichte', name: 'Geschichte' },
  { id: 'geographie', name: 'Geographie', at: 'Geographie und wirtschaftliche Bildung', de: 'Erdkunde' },
];

// Buchseiten neben den Keksen, in Buchreihenfolge (Dateien in inhalt/seiten/)
export const SEITEN = ['vorwort', 'einstieg', 'lesepfade', 'haltung', 'fortbildung', 'fortbildung-skript', 'fortbildung-leitung', 'werkzeuge', 'forschung', 'glossar', 'vorlagen'];
// Lernziel im Kopf, wo der Keks sonst nur eine Tätigkeit beschreibt
export const ZIELE = {
  t24: 'Die Klasse prüft KI-Ergebnisse an Quellen und begründet eine eigene Position zu einer Streitfrage.',
  t23: 'Die Klasse beschreibt einen Auftrag so genau, dass jemand anderer dasselbe darunter versteht.',
  t04: 'Die Klasse weiß, warum man besser nachschaut, woher ein Bild kommt, als im Bild nach Fehlern zu suchen.',
  n11: 'Die Klasse befragt eine technische Entwicklung danach, wem sie nützt, wer sie kontrolliert und ob man aussteigen kann.',
  t12: 'Jede:r übt gezielt den Bereich, in dem die meisten Punkte gefehlt haben.',
  t19: 'Du legst vor dem Bauen fest, was das Spiel üben soll: wiedererkennen, anwenden oder erklären.',
  t21: 'Die Klasse wiederholt den Stoff einer Einheit, und du siehst, welche Fragen noch unsicher sind.',
};
// Konto-Zeile, wo die drei Standardfälle zu grob sind
export const KONTOTEXT = {
  t18: 'nur du brauchst ein Konto; die Klasse nur mit Schulkonto, wenn deine Schule das Notebook freigeschaltet hat',
  t11: 'nur du brauchst ein Konto; soll die Klasse selbst chatten, braucht es ein freigegebenes Tool',
  t14: 'die Klasse arbeitet in einem freigegebenen Tool; ohne Tool reicht dein Konto am Beamer',
  t15: 'niemand braucht ein Konto; nur der Zusatz-Prompt braucht einen Chatbot',
  t16: 'die Klasse nur mit freigegebenem Tool der Schule; zu zweit reicht dein Konto',
  t06: 'niemand braucht ein Konto; nur der Selbstcheck am Ende braucht einen Chatbot',
  n13: 'niemand braucht ein Konto; nur der Zusatz am Ende braucht den Schul-Chatbot',
};
// GoatCounter-Code (derselbe wie beim Kalender); leer lassen schaltet die Zählung ab
export const ZAEHLER = 'kiundkekse';
