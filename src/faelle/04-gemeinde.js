/* Fall 4 – Gemeindefusion: Einwohnerregister Hinterau → Einwohnerregister Brunnwil (fiktive Gemeinden) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const ZIVIL = {
    LED: '1 ledig', VH: '2 verheiratet', VW: '3 verwitwet', GS: '4 geschieden',
    GT: '2 verheiratet', EP: '6 in eingetragener Partnerschaft', KO: '⚠ Entscheid offen',
  };
  const datumISO = (ch) => {
    const m = String(ch || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  };
  // «Kirchweg 3a» → ['Kirchweg', '3a']; «Weid» (Hofname ohne Nummer) → ['Weid', '']
  const adresse = (s) => {
    const t = String(s || '').trim();
    const m = t.match(/^(.*?)\s+(\d+\s?[a-zA-Z]?)$/);
    return m ? [m[1], m[2].replace(/\s/g, '')] : [t, ''];
  };

  const datensaetzeA = [
    { _id: 'A1', pers_nr: '2041', name: 'Gerber', vorname: 'Thomas', geb_datum: '03.05.1975', ahv_nr: '756.1234.5678.11', strasse: 'Dorfstrasse 12', egid: '1904211', zivilstand: 'EP', zuzug: '01.04.2010', meldestatus: 'H', notiz: '' },
    { _id: 'A2', pers_nr: '2187', name: 'Bühler', vorname: 'Marco', geb_datum: '12.11.1986', ahv_nr: '756.2345.6789.22', strasse: 'Kirchweg 3a', egid: '1904387', zivilstand: 'VH', zuzug: '15.08.2015', meldestatus: 'H', notiz: 'Bezieht Sozialhilfe seit 03/2024, Dossier beim Sozialdienst' },
    { _id: 'A3', pers_nr: '2188', name: 'Bühler', vorname: 'Sandra', geb_datum: '27.02.1988', ahv_nr: '756.3456.7890.33', strasse: 'Kirchweg 3a', egid: '1904387', zivilstand: 'GT', zuzug: '15.08.2015', meldestatus: 'W', notiz: 'Lebt getrennt. Neue Adresse NICHT an Ehemann herausgeben!' },
    { _id: 'A4', pers_nr: '1733', name: 'Keller', vorname: 'Jonas', geb_datum: '21.06.1999', ahv_nr: '756.4567.8901.44', strasse: 'Weid', egid: '1905012', zivilstand: 'KO', zuzug: '21.06.1999', meldestatus: 'H', notiz: 'Wohnt im Konkubinat mit L. Arnold (Angabe am Schalter)' },
    { _id: 'A5', pers_nr: '0412', name: 'Meier', vorname: 'Elsa', geb_datum: '09.01.1931', ahv_nr: '756.5678.9012.55', strasse: 'Bachstrasse 5', egid: '1904120', zivilstand: 'VW', zuzug: '01.05.1958', meldestatus: 'T', notiz: 'Verstorben am 14.02.2025' },
    { _id: 'A6', pers_nr: '2290', name: 'Da Silva Pereira', vorname: 'João', geb_datum: '18.10.1990', ahv_nr: '756.6789.0123.66', strasse: 'Mühleweg 8', egid: '1904566', zivilstand: 'LED', zuzug: '01.09.2016', meldestatus: 'W', notiz: '' },
    { _id: 'A7', pers_nr: '2415', name: 'Studer', vorname: 'Nina', geb_datum: '07.11.2001', ahv_nr: '756.7890.1234.77', strasse: 'Oberdorf 21', egid: '1904733', zivilstand: 'LED', zuzug: '01.03.2024', meldestatus: 'H', notiz: 'Beistandschaft (KESB), Post an Beistand M. Frei' },
    { _id: 'A8', pers_nr: '1802', name: 'Studer', vorname: 'Nina', geb_datum: '07.11.2001', ahv_nr: '', strasse: 'Lindenhof 2', egid: '1904650', zivilstand: 'LED', zuzug: '07.11.2001', meldestatus: 'W', notiz: 'alter Eintrag, nicht mehr verwenden' },
  ];

  FAELLE.push({
    id: 'gemeinde',
    nr: 4,
    titel: 'Gemeindefusion',
    branche: 'Öffentliche Verwaltung',
    kurz: 'Das Einwohnerregister der kleinen Gemeinde Hinterau soll in die Anwendung der grösseren Gemeinde Brunnwil.',
    firma: 'Gemeinden Hinterau und Brunnwil (fiktiv)',
    story:
      '<p>Die Gemeinden <strong>Hinterau</strong> (rund 1 800 Einwohnerinnen und Einwohner) und <strong>Brunnwil</strong> (rund 9 500) schliessen sich auf den 1. Januar zusammen. ' +
      'Der Fusionsvertrag legt fest: Die neue Gemeinde arbeitet mit den Fachanwendungen von Brunnwil. Das <strong>Einwohnerregister von Hinterau</strong> läuft auf einer älteren Software und wird abgelöst.</p>' +
      '<p>Beide Einwohnerdienste halten ihre Lösung für die richtige. Hinterau sagt: <em>«Unsere Codes sind genauer, wir erfassen sogar, wer getrennt lebt.»</em> ' +
      'Brunnwil sagt: <em>«Unsere Anwendung ist eCH-konform, die alte Software kann das nicht.»</em> Der kantonale Informatikdienstleister führt die Migration durch und bittet: ' +
      '<em>«Schickt uns die Mapping-Tabelle.»</em> Bis zur Fusion werden die Daten aus Hinterau jede Nacht probeweise in die Anwendung von Brunnwil geladen. Sie sollen die Tabelle erstellen.</p>' +
      '<p>Nicht alles gehört ins neue Register. Daten weggezogener und verstorbener Personen sind Unterlagen der bisherigen Gemeinde. ' +
      'Sie müssen nach dem kantonalen Archivrecht aufbewahrt und archiviert werden. Die Gemeindeschreiberin von Hinterau, zugleich zuständig für das Gemeindearchiv, fragt: <em>«Wer entscheidet eigentlich, was migriert und was archiviert wird?»</em></p>' +
      '<p class="muted small">Gleich gelagert bei jeder Zusammenlegung von Verwaltungseinheiten, Ämtern oder öffentlich-rechtlichen Anstalten, die je ein eigenes Register führen.</p>',
    systemA: {
      name: 'Einwohnerregister Hinterau',
      kurzname: 'Hinterau',
      rolle: 'Quelle',
      beschreibung: 'Ältere Software der Einwohnerkontrolle Hinterau, seit 2004 im Einsatz. Eigene Codelisten, gepflegt von der Gemeindekanzlei.',
      felder: [
        { id: 'pers_nr', name: 'Pers.-Nr.', typ: 'Zahl', beschreibung: 'Laufnummer der alten Software.' },
        { id: 'name', name: 'Name', typ: 'Text', beschreibung: 'Familienname.' },
        { id: 'vorname', name: 'Vorname', typ: 'Text', beschreibung: 'Vorname(n).' },
        { id: 'geb_datum', name: 'Geburtsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Geburtsdatum.' },
        { id: 'ahv_nr', name: 'AHV-Nr.', typ: 'Text', beschreibung: '13-stellige AHV-Nummer, Format 756.XXXX.XXXX.XX.' },
        { id: 'strasse', name: 'Strasse', typ: 'Text', beschreibung: 'Wohnadresse: Strasse und Hausnummer in einem Feld.' },
        { id: 'egid', name: 'EGID', typ: 'Zahl', beschreibung: 'Eidgenössischer Gebäudeidentifikator der Wohnadresse (aus dem Gebäude- und Wohnungsregister).' },
        { id: 'zivilstand', name: 'Zivilstand', typ: 'Code', beschreibung: 'Eigene Codeliste: LED, VH, VW, GS, GT, EP, KO (siehe Wertetabelle).' },
        { id: 'zuzug', name: 'Zuzugsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Datum des Zuzugs in die Gemeinde Hinterau. Bei Geburt in Hinterau: Geburtsdatum. Bleibt bei Umzügen innerhalb der Gemeinde gleich.' },
        { id: 'meldestatus', name: 'Meldestatus', typ: 'Code', beschreibung: 'H = Hauptwohnsitz, N = Nebenwohnsitz, W = weggezogen, T = verstorben.' },
        { id: 'notiz', name: 'Notiz Kanzlei', typ: 'Freitext', beschreibung: 'Freie Notiz der Gemeindekanzlei, nur in der Einwohnerkontrolle sichtbar.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Einwohnerregister Brunnwil',
      kurzname: 'Brunnwil',
      rolle: 'Ziel',
      beschreibung: 'Fachanwendung der Einwohnerdienste Brunnwil, nach eCH-Standards. Enthält auch Personen, die früher in Hinterau gewohnt haben.',
      felder: [
        { id: 'ahvn13', name: 'AHV-Nummer', typ: 'Text', beschreibung: 'AHVN13, Format 756.XXXX.XXXX.XX. Schlüssel für den Datenaustausch mit anderen Behörden.' },
        { id: 'name', name: 'Name', typ: 'Text', beschreibung: 'Amtlicher Familienname. Pflichtfeld.' },
        { id: 'vorname', name: 'Vorname', typ: 'Text', beschreibung: 'Amtliche Vornamen. Pflichtfeld.' },
        { id: 'geburtsdatum', name: 'Geburtsdatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Pflichtfeld.' },
        { id: 'strasse', name: 'Strasse', typ: 'Text', beschreibung: 'Strassenname ohne Hausnummer, wie im amtlichen Strassenverzeichnis.' },
        { id: 'hausnummer', name: 'Hausnummer', typ: 'Text', beschreibung: 'Hausnummer inkl. Zusatz (z. B. 3a).' },
        { id: 'egid', name: 'EGID', typ: 'Zahl', beschreibung: 'Eidgenössischer Gebäudeidentifikator aus dem Gebäude- und Wohnungsregister.' },
        { id: 'zivilstand', name: 'Zivilstand', typ: 'Code (eCH-0011)', beschreibung: 'Codes nach eCH-0011. Pflichtfeld, wird an andere Stellen weitergemeldet.' },
        { id: 'zuzugsdatum', name: 'Zuzugsdatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Datum des Einzugs in die aktuelle Wohnung. Wird bei jedem Umzug neu gesetzt, auch innerhalb der Gemeinde.' },
        { id: 'bemerkungen', name: 'Bemerkungen', typ: 'Freitext', beschreibung: 'Für alle Mitarbeitenden mit Registerzugriff sichtbar, auch für Steueramt und Werkdienste (Lesezugriff).' },
      ],
      datensaetze: [
        { _id: 'B1', ahvn13: '756.6789.0123.66', name: 'Da Silva', vorname: 'Joao', geburtsdatum: '1990-10-18', strasse: 'Seestrasse', hausnummer: '14', egid: '2310045', zivilstand: '1 ledig', zuzugsdatum: '2024-02-01', bemerkungen: '' },
        { _id: 'B2', ahvn13: '756.3456.7890.33', name: 'Bühler', vorname: 'Sandra', geburtsdatum: '1988-02-27', strasse: 'Lindenweg', hausnummer: '3', egid: '2310178', zivilstand: '2 verheiratet', zuzugsdatum: '2023-07-01', bemerkungen: 'Auskunftssperre aktiv' },
        { _id: 'B3', ahvn13: '756.1122.3344.57', name: 'Keller', vorname: 'Jonas', geburtsdatum: '1971-04-02', strasse: 'Seestrasse', hausnummer: '2a', egid: '2310392', zivilstand: '4 geschieden', zuzugsdatum: '2005-10-01', bemerkungen: '' },
        { _id: 'B4', ahvn13: '756.7890.1234.77', name: 'Studer', vorname: 'Nina', geburtsdatum: '2001-11-07', strasse: 'Bahnhofstrasse', hausnummer: '19', egid: '2310511', zivilstand: '1 ledig', zuzugsdatum: '2021-05-01', bemerkungen: 'Weggezogen nach Hinterau, 29.02.2024' },
        { _id: 'B5', ahvn13: '756.9012.3456.99', name: 'Hofer', vorname: 'Beat', geburtsdatum: '1964-08-30', strasse: 'Rebweg', hausnummer: '7', egid: '2310624', zivilstand: '2 verheiratet', zuzugsdatum: '1998-04-01', bemerkungen: '' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher Eintrag im Register von Brunnwil beschreibt dieselbe Person wie der Eintrag in Hinterau?',
      loesung: { A3: 'B2', A4: 'keins', A5: 'keins', A6: 'B1', A7: 'B4', A8: 'B4' },
      erklaerungen: {
        A3: 'Sandra Bühler: gleiche AHV-Nummer, gleiches Geburtsdatum. Sie ist 2023 nach Brunnwil gezogen. Hinterau führt sie als «getrennt», Brunnwil als «verheiratet». Welcher Zivilstand stimmt, klären Sie in Schritt 2.',
        A4: 'Ein Namensvetter: Jonas Keller in Brunnwil ist 1971 geboren und hat eine andere AHV-Nummer. Gleicher Name heisst nicht gleiche Person. Ein Abgleich nur über Name und Vorname hätte die beiden zusammengeführt.',
        A5: 'Elsa Meier ist verstorben und hat kein Gegenstück in Brunnwil. Ihr Datensatz gehört nicht ins aktive Register der neuen Gemeinde, sondern ins Archiv. Wer entscheidet das, und nach welchen Regeln?',
        A6: 'João Da Silva Pereira heisst in Brunnwil «Joao Da Silva»: ohne Tilde, ohne zweiten Familiennamen. Die AHV-Nummer ist gleich. Welche Schreibweise ist die amtliche? Ein exakter Namensvergleich hätte ihn verpasst.',
        A7: 'Nina Studer, gleiche AHV-Nummer: Sie hat von 2019 bis 2024 in Brunnwil gewohnt und ist nach Hinterau zurückgezogen.',
        A8: 'Auch das ist Nina Studer: ihr alter Eintrag aus der Kindheit, ohne AHV-Nummer. Die alte Software hat beim Rückzug einen neuen Eintrag angelegt, statt den alten zu reaktivieren. Das ist eine Dublette in der Quelle.',
      },
    },
    zielfelder: [
      { id: 'ahvn13', label: 'AHV-Nummer', quellen: ['ahv_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiches Format. Die AHV-Nummer ist der stärkste Schlüssel, um Personen in beiden Registern zuzuordnen. Fehlt sie (wie beim alten Eintrag von Nina Studer), muss jemand von Hand abklären.',
        transform: (r) => r.ahv_nr },
      { id: 'name', label: 'Name', quellen: ['name'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Aber João Da Silva Pereira zeigt: Wenn die Person schon in Brunnwil erfasst ist, unterscheiden sich die Schreibweisen. Massgeblich ist der amtliche Name laut den Ausweis- bzw. Zivilstandsdokumenten, nicht die Version des grösseren Registers.',
        transform: (r) => r.name },
      { id: 'vorname', label: 'Vorname', quellen: ['vorname'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Achten Sie auf Sonderzeichen wie «ã» oder «é»: Die Zielanwendung muss sie speichern können, sonst wird aus João still «Joao».',
        transform: (r) => r.vorname },
      { id: 'geburtsdatum', label: 'Geburtsdatum', quellen: ['geb_datum'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (TT.MM.JJJJ vs. JJJJ-MM-TT).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 21.06.1999 wird zu 1999-06-21. Eine einfache, sichere Umwandlung.',
        transform: (r) => datumISO(r.geb_datum) },
      { id: 'strasse', label: 'Strasse', quellen: ['strasse'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Strasse UND Hausnummer. Welche Regel trennt das?',
        erklaerung: '«Kirchweg 3a» wird in Strasse und Hausnummer aufgeteilt, wie es auch der Adressstandard eCH-0010 vorsieht. Was passiert bei «Weid», einem Hofnamen ohne Nummer? Aufteilregeln brauchen Ausnahmen, und jemand muss sie festlegen.',
        transform: (r) => adresse(r.strasse)[0] },
      { id: 'hausnummer', label: 'Hausnummer', quellen: ['strasse'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Strasse UND Hausnummer. Welche Regel trennt das?',
        hinweis: 'In Hinterau gibt es kein eigenes Feld für die Hausnummer. Wo steckt sie?',
        erklaerung: 'Gleiche Aufteilung wie bei der Strasse: der Teil am Ende, inklusive Zusatz wie «a».',
        transform: (r) => adresse(r.strasse)[1] },
      { id: 'egid', label: 'EGID', quellen: ['egid'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Der EGID ist ein eidgenössischer Identifikator für das Gebäude, nicht für die Gemeinde. Er ändert sich durch die Fusion nicht. Ein amtlicher Identifikator erspart jede Übersetzung.',
        transform: (r) => r.egid },
      { id: 'zivilstand', label: 'Zivilstand', quellen: ['zivilstand'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (LED/VH/… vs. eCH-0011-Codes). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Tabelle unten zeigt, dass zwei Codes von Hinterau gar keinen Zivilstand beschreiben.',
        transform: (r) => ZIVIL[r.zivilstand] || '1 ledig' },
      { id: 'zuzugsdatum', label: 'Zuzugsdatum', quellen: ['zuzug'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: In Hinterau ist es der Zuzug in die Gemeinde, in Brunnwil der Einzug in die aktuelle Wohnung. Wer seit 2015 in Hinterau wohnt und 2020 umgezogen ist, hätte in Brunnwil das falsche Datum. Dazu kommt: Was heisst «Zuzug in die Gemeinde» nach der Fusion? Die Wohnsitzdauer kann zählen, etwa bei Einbürgerungen. Ein Fachentscheid ist nötig, vielleicht ein zusätzliches Feld.' },
      { id: 'bemerkungen', label: 'Bemerkungen', quellen: ['notiz'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkungen in Brunnwil sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkungen in Brunnwil sieht.',
        erklaerung: 'Nicht migrieren, bis Datenschutz und Fachbereich entschieden haben. In den Notizen stehen Sozialhilfe und eine KESB-Beistandschaft, also besonders schützenswerte Personendaten. In Brunnwil lesen sie auch Steueramt und Werkdienste. Diese Angaben gehören in die Akten der zuständigen Stellen, nicht ins Einwohnerregister. Eine Notiz ist aber wichtig: Die Auskunftssperre von Sandra Bühler muss übernommen werden, als strukturierte Sperre, nicht als Freitext.' },
    ],
    wertetabelle: {
      quellFeld: 'zivilstand',
      zielFeld: 'zivilstand',
      titel: 'Zivilstand nach eCH-0011 übersetzen',
      quellwerte: [
        { code: 'LED', label: 'ledig' },
        { code: 'VH', label: 'verheiratet' },
        { code: 'VW', label: 'verwitwet' },
        { code: 'GS', label: 'geschieden' },
        { code: 'GT', label: 'getrennt' },
        { code: 'EP', label: 'eingetragene Partnerschaft' },
        { code: 'KO', label: 'Konkubinat' },
      ],
      zielwerte: ['1 ledig', '2 verheiratet', '3 verwitwet', '4 geschieden', '5 unverheiratet', '6 in eingetragener Partnerschaft', '7 aufgelöste Partnerschaft', '9 unbekannt'],
      loesung: { LED: '1 ledig', VH: '2 verheiratet', VW: '3 verwitwet', GS: '4 geschieden', GT: '2 verheiratet', EP: '6 in eingetragener Partnerschaft', KO: 'entscheid' },
      erklaerungen: {
        LED: 'Eindeutig.',
        VH: 'Eindeutig.',
        VW: 'Eindeutig.',
        GS: 'Eindeutig.',
        GT: '«Getrennt» ist kein Zivilstand. Wer getrennt lebt, auch gerichtlich getrennt, bleibt bis zur Scheidung verheiratet. Brunnwil hat Sandra Bühler deshalb richtig als «verheiratet» erfasst. Die Information «getrennt» geht verloren; ob sie anderswo gebraucht wird, muss die Fachseite klären.',
        EP: 'Eindeutig. Seit dem 1. Juli 2022 (Ehe für alle) können keine neuen eingetragenen Partnerschaften mehr begründet werden. Bestehende bleiben bestehen, darum gibt es den Code weiterhin.',
        KO: 'Kein Zielwert passt. Konkubinat ist eine Lebensform, kein Zivilstand. Jonas Keller ist rechtlich ledig, geschieden oder verwitwet. Das weiss das Zivilstandsregister (Infostar), nicht die Migration. Auch «9 unbekannt» würde den Fehler in der Quelle nur verstecken. Die Einwohnerkontrolle muss den Zivilstand abklären.',
      },
      standardHinweis: 'Der Informatikdienstleister hat programmiert: Unbekannte Zivilstandscodes werden zu «1 ledig», weil das Feld in Brunnwil ein Pflichtfeld ist und «ledig» der häufigste Wert ist.',
    },
    synonyme: [['notiz', 'bemerkungen'], ['notizkanzlei', 'bemerkungen'], ['ahvnr', 'ahvn13'], ['gebdatum', 'geburtsdatum']],
    qualitaetsregeln: [
      { id: 'ahv', text: 'AHV-Nummer fehlt oder hat kein gültiges Format', verletzt: (z) => !/^756\.\d{4}\.\d{4}\.\d{2}$/.test(String(z.ahvn13 || '')) },
      { id: 'dublette', text: 'Dublette: gleicher Name, Vorname und gleiches Geburtsdatum wie ein anderer Datensatz',
        verletzt: (z, alle) => alle.filter((x) => x.name === z.name && x.vorname === z.vorname && x.geburtsdatum === z.geburtsdatum).length > 1 },
      { id: 'offen', text: 'Zivilstand nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.zivilstand).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Neuer Code «AP» in der Übergangszeit',
      beschreibung:
        'Zwei Monate vor der Fusion: Die Partnerschaft von Thomas Gerber wird gerichtlich aufgelöst. Die alte Software von Hinterau kennt dafür keinen Code. ' +
        'Die Kanzlei ergänzt ihre lokale Codeliste um <strong>AP = aufgelöste Partnerschaft</strong> und verwendet ihn auch für einen Neuzuzüger. ' +
        'Fachlich ist das richtig, eCH-0011 kennt diesen Zivilstand. Nur: Niemand meldet die neue Codeliste dem Informatikdienstleister. Die nächtliche Probemigration läuft weiter.',
      datensaetze: datensaetzeA.map((d) => (d._id === 'A1' ? { ...d, zivilstand: 'AP' } : d))
        .concat([{ _id: 'A9', pers_nr: '2433', name: 'Roth', vorname: 'Daniel', geb_datum: '14.09.1968', ahv_nr: '756.8901.2345.88', strasse: 'Dorfstrasse 30', egid: '1904298', zivilstand: 'AP', zuzug: '01.10.2026', meldestatus: 'H', notiz: '' }]),
      betroffen: ['A1', 'A9'],
      wirkung:
        'Der neue Code «AP» steht in keiner Wertetabelle. Die Migration setzt ihn still auf den Standardwert «1 ledig». ' +
        'Thomas Gerber und Daniel Roth gelten in Brunnwil als ledig, obwohl es den richtigen Code «7 aufgelöste Partnerschaft» gibt. «Ledig» ist ein gültiger eCH-Code, darum schlägt auch keine Formatprüfung an. ' +
        'Der falsche Zivilstand geht an alle Stellen, die Daten aus dem Register beziehen. Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, wie der neue Code «AP» übersetzt wird, und Codelisten bis zur Fusion einfrieren',
        hinweis: 'Typisch: die Projektleitung der Fusion mit den Einwohnerdiensten beider Gemeinden als Fachverantwortliche. Der Informatikdienstleister setzt um, entscheidet aber nicht über die Bedeutung eines Zivilstands.' },
      { id: 'z2', entscheid: 'Sicherstellen, dass unbekannte Codes einen Alarm auslösen statt still «ledig» zu werden',
        hinweis: 'Geteilt: Ein Data Steward (z. B. die Leitung Einwohnerdienste) definiert die Regel «unbekannter Code = Fehler», der Informatikdienstleister baut die Prüfung, und jemand muss den Alarm auch lesen.' },
      { id: 'z3', entscheid: 'Entscheiden, ob und welche Notizen der Kanzlei Hinterau ins neue Register dürfen',
        hinweis: 'Die Gemeinde als verantwortliches Organ, beraten durch die zuständige Datenschutzstelle. Sozialhilfe- und KESB-Angaben sind keine Frage der Technik. Die Auskunftssperre dagegen muss mit, aber strukturiert.' },
      { id: 'z4', entscheid: 'Festlegen, was mit Datensätzen weggezogener und verstorbener Personen geschieht: migrieren, archivieren oder löschen',
        hinweis: 'Records Management bzw. Gemeindearchiv, nach den Vorgaben des kantonalen Archivrechts und oft in Absprache mit dem Staatsarchiv. Nicht die IT: Wer einfach alles migriert, vermischt Registerdaten mit Archivgut. Wer einfach löscht, verletzt die Archivpflicht.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass Personen mit aufgelöster Partnerschaft plötzlich als ledig geführt werden?',
      optionen: [
        { id: 'buerger', text: 'Thomas Gerber selbst, wenn er ein Dokument mit falschem Zivilstand erhält und am Schalter reklamiert',
          einordnung: 'So passiert es in der Praxis oft: Monate später, ausgelöst durch Betroffene. Bis dahin sind die falschen Daten schon an andere Stellen weitergegeben.' },
        { id: 'monitoring', text: 'Eine automatische Prüfung: «unbekannter Code → Fehler statt Standardwert»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Die Projektleitung der Fusion, weil Änderungen an Codelisten in der Übergangszeit gemeldet werden müssen',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt eine verbindliche Abmachung voraus, wer Codelisten ändern darf und wem das gemeldet wird.' },
        { id: 'statistik', text: 'Die Plausibilitätsprüfung bei der nächsten Lieferung an die Statistik von Kanton oder Bund',
          einordnung: 'Eher nicht. Solche Prüfungen finden ungültige Werte. «1 ledig» ist ein gültiger Wert. Formal korrekte, inhaltlich falsche Daten fallen dort kaum auf.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Verwaltungen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie. Nach der Fusion fragt niemand mehr, woher ein Code kam.' },
      ],
    },
    standard: {
      name: 'eCH-Standards für Personendaten (eCH-0011, eCH-0044, eCH-0010)',
      text: 'Die Standards des Vereins eCH legen fest, wie Personendaten (eCH-0011, z. B. der Zivilstand), die Identifikation von Personen (eCH-0044) und Postadressen (eCH-0010) aussehen. Richten sich beide Seiten danach, lautet die Frage nicht mehr «Hinterau oder Brunnwil?», sondern «Wer liefert standardkonform?». Und sie macht sichtbar: Ist die Anwendung von Brunnwil das Ziel, weil sie besser ist, oder nur, weil Brunnwil grösser ist?',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Einträge dieselbe Person sind? Hat die AHV-Nummer genügt, und was tun Sie, wenn sie fehlt?',
      'Welches Feld hat Sie am längsten beschäftigt? Und welche Angaben gehören gar nicht ins Einwohnerregister?',
      'Der Algorithmus war beim «Zuzugsdatum» sehr sicher. Wie hätten Sie bemerkt, dass er falsch liegt?',
      'Wer würde bei Ihnen einen falschen Zivilstand bemerken, und wer müsste ihn korrigieren? Wer entscheidet, was ins Archiv geht?',
      'Ist die Anwendung von Brunnwil das Ziel, weil sie besser ist oder weil Brunnwil grösser ist? Wer müsste sich in Ihrer Organisation bewegen?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
