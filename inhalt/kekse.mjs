// KI & Kekse – das Handbuch: Kapitel und Liste aller Kekse.
// t = Türchen-Nummer im Kalender (Titel, Nutzen und Zeit kommen dann aus ki-und-kekse/texte/NN.md), sonst neu.
// konto: wer ein KI-Konto braucht (niemand | du | klasse). stufe: alle | ober.
// Schreibweisen für den Länder-Schalter: {{österreichisch|deutsch}}.

export const BASIS = process.env.BASIS || 'https://kiundkekse.bernhardgmeiner.com/';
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
  tuer(1, 'vorbereiten', 5, { nutzen: 'Häng vier Sätze an deinen Auftrag, und die KI fragt nach, bevor sie loslegt. Das erspart dir oft das Nachbessern.' }),
  neu('n16', 'vorbereiten', 'Eine Unterrichtseinheit vom Ende her planen', 'Du legst fest, was am Ende jede:r allein können soll. Die KI schlägt zwei Wege dorthin vor, und du streichst einen davon zusammen.', 30, '30 Minuten, die Suche nach Material kommt dazu'),
  tuer(2, 'vorbereiten', 10, { nutzen: 'Aus dem Transkript eines Videos macht die KI ein Arbeitsblatt mit Fragen, Lückentext und Lösungen. Für dich markiert sie zwei Stellen, an denen du das Video anhältst.' }),
  tuer(22, 'vorbereiten', 15),
  tuer(7, 'vorbereiten', 5),
  // Differenzieren und Sprachhürden senken
  tuer(3, 'differenzieren', 10, { nutzen: 'Dein Sachtext bekommt eine leichtere und eine anspruchsvollere Fassung, dazu vier Fragen für alle. Auf Wunsch mit Wortliste für Deutsch als Zweitsprache.' }),
  tuer(10, 'differenzieren', 20, { nutzen: 'Ein sperriger Fachbegriff wird zur kurzen Alltagsgeschichte. Die Klasse findet den Begriff darin und sucht, wo der Vergleich hinkt.' }),
  neu('n01', 'differenzieren', 'Hilfe dosieren', 'Die KI entwirft sechs Hilfekarten zu der Stelle, an der die meisten hängen. Die Schüler:innen entscheiden selbst, wie viele sie brauchen.', 20, '20 Minuten Vorbereitung'),
  neu('n02', 'differenzieren', 'Lösungsbeispiel, Fehlersuche, Lückenaufgabe', 'Die Klasse liest einen fertigen Lösungsweg, sucht in einem zweiten den Fehler und rechnet dann selbst zu Ende. Das geht überall, wo man in festen Schritten arbeitet, auch in der Grammatik.', 20, '15 bis 25 Minuten'),
  // Aufgaben stellen, die Denken verlangen
  tuer(9, 'aufgaben', 10),
  neu('n03', 'aufgaben', 'Fünf Spielarten der Provokation', 'Aus einer Aufgabe, die ein Chatbot sofort löst, wird eine, bei der die Klasse selbst abwägen muss.', 20, '20 Minuten pro Aufgabe'),
  neu('n04', 'aufgaben', 'Drei schiefe Zusammenfassungen', 'Drei kurze KI-Zusammenfassungen, jede führt anders in die Irre. Die Klasse sucht im Original den Beweis.', 25, '10 Minuten Vorbereitung, 25 im Unterricht'),
  neu('n05', 'aufgaben', 'Eine Zeile auf jeder Angabe', 'Auf {{jedem Arbeitsauftrag|jedem Aufgabenblatt (in Österreich: Angabe)}} steht, ob KI erlaubt ist und wofür.', 10, '10 Minuten für drei Aufgaben, 10 mit der Klasse', { konto: 'niemand' }),
  // Mit der Klasse mit KI arbeiten
  tuer(11, 'klasse', 50),
  tuer(23, 'klasse', 50),
  tuer(18, 'klasse', 15),
  tuer(14, 'klasse', 25, { konto: 'klasse' }),
  tuer(24, 'klasse', 300, { stufe: 'ober', jung: 'unten auch ein Vormittag für jüngere Klassen' }),
  // Rückmelden und korrigieren
  tuer(13, 'rueckmelden', 20),
  tuer(16, 'rueckmelden', 50, { konto: 'klasse' }),
  // Prüfen und beurteilen
  neu('n15', 'pruefen', 'Schularbeit entwerfen und probelösen', 'Du bekommst {{zwei Gruppen|zwei Gruppen einer Klassenarbeit (in Österreich: Schularbeit)}} mit Lösungen und findest unklare {{Angaben|Aufgabenstellungen}}, bevor die Klasse sie findet.', 75, '60 bis 90 Minuten, das eigene Durchrechnen eingeschlossen'),
  tuer(15, 'pruefen', 15, { konto: 'niemand' }),
  neu('n07', 'pruefen', 'Drei-Fragen-Check mit Zufallsfünf', 'Am Tag nach der Hausübung beantwortet die ganze Klasse drei Fragen ohne KI, und du liest fünf ausgeloste Zettel.', 10, '10 Minuten im Unterricht, 5 Minuten Vorbereitung', { konto: 'niemand' }),
  neu('n08', 'pruefen', 'KI erlaubt, bewertet wird die Weiterarbeit', 'Alle dürfen dasselbe Werkzeug verwenden. Beurteilt wird, wie sie es einsetzen, das Ergebnis prüfen und damit weiterarbeiten.', 100, 'zwei Unterrichtsstunden, 20 Minuten Vorbereitung', { konto: 'klasse', stufe: 'ober', jung: 'als Variante mit einem Entwurf für alle auch früher' }),
  // KI verstehen und kritisch prüfen
  tuer(4, 'verstehen', 50),
  tuer(8, 'verstehen', 15),
  neu('n09', 'verstehen', 'Sprachmodell auf Karopapier', 'Mit Würfel und Karopapier trainiert die Klasse ein winziges Sprachmodell, ganz ohne Gerät.', 30, '30 Minuten, mit der Vertiefung eine ganze Stunde', { konto: 'niemand' }),
  neu('n10', 'verstehen', 'Warum fühlt sich der Chatbot wie ein Mensch an?', 'Eine Stunde ohne Geräte darüber, wie Chatbots Nähe erzeugen und warum sie es tun.', 45, 'eine Unterrichts\u00ADstunde', { konto: 'du' }),
  neu('n11', 'verstehen', 'Black Mirror als Ethik-Einstieg', 'Sechs Folgen über Technik und Zusammenleben, jede mit einer Unterrichtsidee und einer Streitfrage.', 100, 'eine Doppelstunde pro Folge, bei den langen Folgen mehr', { konto: 'niemand', stufe: 'ober', abKlasse: 'ab Klasse 10', abStufe: 'ab der 10. Schulstufe' }),
  neu('n12', 'verstehen', 'Die erste Antwort ist nicht die Antwort', 'Google antwortet oft gleich selbst. Die Klasse öffnet die Quellen dieser Antwort und schaut nach, ob es dort wirklich so steht.', 50, 'eine Unterrichtsstunde; gemeinsam am Beamer 30 Minuten', { konto: 'niemand' }),
  neu('n13', 'verstehen', 'Nimmt KI jungen Leuten die Jobs?', 'Die Klasse klärt bei vier aktuellen Meldungen, was gemessen und was nur erwartet ist.', 50, 'eine Unterrichts\u00ADstunde', { konto: 'niemand', stufe: 'ober' }),
  // Selbst bauen
  tuer(5, 'bauen', 5, { konto: 'niemand' }),
  tuer(12, 'bauen', 60),
  tuer(19, 'bauen', 15),
  tuer(21, 'bauen', 50),
  neu('n14', 'bauen', 'Eine Simulation mit Schiebereglern', 'Du lässt dir zu einer Formel oder einer Regel aus deinem Fach ein Modell mit Schiebereglern bauen. Die Klasse sagt vorher, was passiert.', 15, '15 Minuten zum Bauen und Nachrechnen'),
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
  { id: 'geographie', name: 'Geographie', at: 'Geographie und wirtschaftliche Bildung', de: 'Erdkunde', such: 'GWB GW' },
];

// Buchseiten neben den Keksen, in Buchreihenfolge (Dateien in inhalt/seiten/)
export const SEITEN = ['vorwort', 'einstieg', 'lesepfade', 'haltung', 'fortbildung', 'fortbildung-skript', 'fortbildung-leitung', 'werkzeuge', 'forschung', 'glossar', 'vorlagen'];
// Lernziel im Kopf, wo der Keks sonst nur eine Tätigkeit beschreibt
export const ZIELE = {
  t24: 'Die Klasse prüft KI-Ergebnisse an Quellen und begründet eine eigene Position zu einer Streitfrage.',
  t23: 'Die Klasse beschreibt einen Auftrag so genau, dass eine andere Person dasselbe darunter versteht.',
  t04: 'Die Klasse weiß, warum man besser nachschaut, woher ein Bild kommt, als im Bild nach Fehlern zu suchen.',
  n11: 'Die Klasse befragt eine technische Entwicklung danach, wem sie nützt, wer sie kontrolliert und ob man aussteigen kann.',
  t12: 'Jede:r übt gezielt den Bereich, in dem die meisten Punkte gefehlt haben.',
  t19: 'Du legst vor dem Bauen fest, was das Spiel üben soll: wiedererkennen, anwenden oder erklären.',
  t21: 'Die Klasse wiederholt den Stoff einer Einheit, und du siehst, welche Fragen noch nicht sitzen.',
};
// Konto-Zeile, wo die drei Standardfälle zu grob sind
export const KONTOTEXT = {
  t18: 'nur du brauchst ein Konto; die Klasse nur mit Schulkonto, wenn deine Schule das Notebook freigeschaltet hat',
  t11: 'nur du brauchst ein Konto; soll die Klasse selbst chatten, brauchst du ein freigegebenes Tool',
  t14: 'die Klasse arbeitet in einem freigegebenen Tool; ohne Tool reicht dein Konto am Beamer',
  t15: 'niemand braucht ein Konto; nur der Zusatz-Prompt braucht einen Chatbot',
  t16: 'die Klasse nur mit freigegebenem Tool der Schule; zu zweit reicht dein Konto',
  n07: 'niemand braucht ein Konto; nur der Prompt für die Fragen braucht einen Chatbot',
  t06: 'niemand braucht ein Konto; nur der Selbstcheck braucht einen Chatbot',
  n13: 'niemand braucht ein Konto; nur der Zusatz am Ende braucht den Schul-Chatbot',
  t05: 'niemand braucht ein Konto; nur zum Selberbauen brauchst du eines',
  t21: 'für das Rhetorik Rumble niemand; für Fragen zu deinem Fach nur du',
};
// GoatCounter-Code (derselbe wie beim Kalender); leer lassen schaltet die Zählung ab
export const ZAEHLER = 'kiundkekse';

// Zeit auf den Karten, wo die Minuten in der Klasse zählen (sonst: Minuten für die Lehrperson)
export const ZEIT_KARTE = {
  t22: '15 Min. in der Klasse', n04: '25 Min. in der Klasse', n07: '10 Min. in der Klasse', n09: '30 Min. in der Klasse', n12: 'eine Unterrichts\u00ADstunde', n02: '15 bis 25 Min.', t14: '20 Min. in der Klasse',
  t11: 'eine Unterrichts\u00ADstunde', t23: 'eine Unterrichts\u00ADstunde', t16: 'eine Unterrichts\u00ADstunde', t04: 'eine Unterrichts\u00ADstunde', n10: 'eine Unterrichts\u00ADstunde', n13: 'eine Unterrichts\u00ADstunde', t21: 'eine Unterrichts\u00ADstunde',
  n08: 'zwei Unterrichts\u00ADstunden', n11: 'eine Doppelstunde', t24: 'eine Projektwoche', t15: '15 Min. pro Arbeit', t05: 'sofort', n15: '60 bis 90 Min.', t12: 'eine Stunde',
};
// Kekse für die Stunde, bei denen die Klasse kein Gerät braucht (höchstens ein Beamer)
export const OHNE_GERAETE = ['t22', 'n01', 'n02', 'n04', 'n05', 't11', 't23', 't15', 'n07', 't04', 'n09', 'n10', 'n11', 'n12', 'n13', 't21'];
// Kekse, die ohne eigenes Beispiel in jedem Fach gehen
export const JEDES_FACH = ['t01', 'n16', 't02', 't22', 't07', 't03', 'n01', 't09', 'n03', 'n04', 'n05', 't16', 'n15', 't15', 'n07', 't18', 't19', 't21'];
// Fach des Hauptbeispiels, wenn es unter den Fach-Beispielen nicht noch einmal vorkommt
export const HAUPTBEISPIEL = { t13: 'deutsch', t16: 'deutsch', t09: 'deutsch', t07: 'physik', t22: 'geographie', t14: 'mathematik', t12: 'englisch' };
// Beamer-Modus nur, wo die Schritte Arbeitsaufträge für die Klasse sind
export const AM_BEAMER = ['n09', 'n13'];
// Wörter, mit denen Lehrer:innen suchen und die im Text nicht vorkommen
export const STICHWORTE = {
  t01: 'bessere Prompts Einstieg Anfang', n16: 'Jahresplanung Stundenplanung Unterrichtsplanung Sequenz Stundenentwurf', t02: 'YouTube Lernvideo Film', t22: 'Quiz Abstimmung Kahoot ohne Handy',
  t07: 'Foto Heft Mitschrift abwesend krank', t03: 'Differenzierung differenzieren leichte Sprache Inklusion DaZ DaF Deutsch als Zweitsprache Leseverständnis Leseverstehen Sprachförderung', t10: 'Bilderbuch erklären', n01: 'Differenzierung differenzieren Hilfekarten Inklusion Förderung', n02: 'Differenzierung Übungsblatt Fehler finden Arbeitsblatt',
  t09: 'Hausaufgabe ChatGPT schummeln Plagiat klingt nach KI', n03: 'schummeln Plagiat ChatGPT-sicher', n04: 'Textverständnis Leseverständnis Zusammenfassung lesen Erster Weltkrieg', n05: 'Regeln erlaubt verboten ChatGPT Schulordnung KI-Regeln schummeln',
  t14: 'Nachhilfe Lernhilfe abfragen Fremdsprache Französisch Italienisch Spanisch', t13: 'Korrektur korrigieren Aufsatz Schularbeiten Klassenarbeiten Fremdsprache Französisch Italienisch Spanisch', t16: 'Rückmeldung Aufsatz', n15: 'Test Prüfung Klausur Aufgaben erstellen Schularbeit Klassenarbeit', t15: 'schummeln Plagiat ChatGPT klingt nach KI Detektor Referat Facharbeit VWA ABA abschließende Arbeit',
  n07: 'schummeln Hausaufgabe Hausübung kontrollieren ohne Geräte Supplierstunde Vertretungsstunde', n08: 'Projektarbeit schummeln Notengebung Benotung benoten Beurteilung', t04: 'Bilder Fake Fotos Medienkompetenz Supplierstunde Vertretungsstunde', t08: 'klingt nach KI eigene Texte Stil', n09: 'offline ohne Geräte Supplierstunde Vertretungsstunde Wahrscheinlichkeit',
  n10: 'KI-Freund Beziehung Snapchat Character.AI Gefühle Einsamkeit', n11: 'Film Serie Ethik Philosophie Religion', n12: 'Google Recherche Quellen prüfen AI Overview Internet', n13: 'Berufsorientierung Arbeitsmarkt Zukunft', t05: 'Gruppen einteilen Zufallsgenerator auslosen Uhr Stoppuhr Turnen Sport',
  t12: 'Lernapp Übungen HTML Fremdsprache Französisch Italienisch Spanisch', t19: 'Spiel programmieren HTML Canva', t21: 'Kahoot Wettbewerb Spiel letzte Stunde', n14: 'PhET GeoGebra Experiment programmieren', n17: 'Elternbrief Elternmail Mail E-Mail Beschwerde Mutter Vater Übersetzung', t17: 'Konferenz Mitschrift Besprechung', t20: 'Sitzordnung Plätze', t06: 'Kollegium Haltung Konferenz SCHILF Fortbildung',
};
