export default {
  danach: 'ein Sprachmodell auf Papier und an der Tafel wahre und falsche Sätze daraus',
  probe: {
    einTitel: 'An der Tafel',
    ein: `berlin ist hauptstadt . wien ist in österreich . köln ist in deutschland .`,
    ausTitel: 'Die ersten vier gewürfelten Sätze',
    aus: `| Satz | |
| --- | --- |
| berlin ist in deutschland . | neu und wahr |
| köln ist in österreich . | neu und falsch |
| berlin ist in deutschland . | neu und wahr |
| köln ist in deutschland . | stand im Text |`,
    von: 'Gewürfelt hat ein kleines Programm, mit der Tabelle aus diesem Keks.',
  },
  passt: [['n12', 'eine echte KI-Antwort an den Quellen prüfen'], ['n10', 'warum das Modell so freundlich klingt']],
};
