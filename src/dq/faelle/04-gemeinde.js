/* DQ-Fall 4 – Gemeinde Brunnwil (fiktiv): Einwohnerregister nach der Fusion mit Hinterau, vor dem Abstimmungsversand */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const STICHTAG = new Date(2026, 11, 1); // 01.12.2026
  // Strenges Datum: «31.06.1999» gibt es nicht und liefert null (kein stilles Weiterrollen auf den 1. Juli).
  const datum = (s) => {
    const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!m) return null;
    const d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
  };
  const alter = (d) => { let a = STICHTAG.getFullYear() - d.getFullYear(); if (STICHTAG < new Date(STICHTAG.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
  // Zivilstand nach eCH-0011
  const ZIVILSTAND = ['1', '2', '3', '4', '5', '6', '7', '9'];
  // Alte Buchstabencodes der Hinterauer Software → eCH-0011
  const ALT_CODES = { LED: '1', VH: '2', VW: '3', GS: '4', EP: '6' };
  // Auszug aus dem eidgenössischen Gebäude- und Wohnungsregister (GWR), fiktive EGID
  const GWR = {
    'Dorfstrasse 4': '190211457', 'Kirchweg 2': '190211503', 'Kirchweg 7': '190211539', 'Kirchweg 17': '190211547',
    'Mühleweg 9': '190211618', 'Oberdorf 11': '190211722', 'Bachstrasse 5': '190211806', 'Lindenweg 3': '190211911',
    'Seeweg 8': '190212035', 'Talstrasse 22': '190240117', 'Schulweg 6': '190240233', 'Weid': '190240341',
    'Grabenweg 4': '190240425', 'Talstrasse 9': '190240509',
  };
  const ahvFormat = (s) => /^756\.\d{4}\.\d{4}\.\d{2}$/.test(s);
  const gebOk = (s) => { const d = datum(s); return !!d && d.getFullYear() > 1905 && d < STICHTAG; };

  FAELLE.push({
    id: 'gemeinde',
    nr: 4,
    titel: 'Einwohnerregister',
    branche: 'Öffentliche Verwaltung',
    firma: 'Gemeinde Brunnwil (fiktiv)',
    kurz: 'Nach der Fusion mit Hinterau: Erreicht das Abstimmungsmaterial die Richtigen, und jede Person genau einmal?',
    story:
      '<p>Die Gemeinde <strong>Brunnwil</strong> hat sich auf den 1. Januar mit der kleinen Nachbargemeinde <strong>Hinterau</strong> zusammengeschlossen. ' +
      'Die rund 1 800 Einträge aus dem Hinterauer Einwohnerregister wurden in die Brunnwiler Anwendung übernommen, unter Zeitdruck und mit neuen Personennummern ab 9100.</p>' +
      '<p>Im Februar stimmt die neue Gemeinde zum ersten Mal gemeinsam ab, über den Neubau des Schulhauses. Das Stimmregister wird aus dem Einwohnerregister abgeleitet. ' +
      'Die Gemeindeschreiberin möchte vorher wissen, wie gut der Bestand wirklich ist. Vor Ihnen liegt ein Auszug der aktiven Einwohnerinnen und Einwohner. ' +
      'Erfasst werden die Daten am Schalter der Einwohnerkontrolle bei Zuzug, Wegzug, Geburt und Heirat, zum Teil auch über elektronische Meldungen anderer Gemeinden.</p>',
    zweck: 'Für die Abstimmung im Februar muss jede stimmberechtigte Person ihr Material rechtzeitig und genau einmal per Post erhalten. Wer es nicht oder doppelt erhält, oder wer es bekommt, obwohl er nicht mehr in der Gemeinde wohnt, gefährdet das Vertrauen in die Abstimmung.',
    hinweisGenauigkeit: 'Zusatzinfo vom Schalter: Frau Daniela Lüthi hat angerufen, weil ihre Post oft verspätet ankommt. Sie wohnt seit Jahren am Kirchweg 17, nicht am Kirchweg 7.',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R03:geburtsdatum': 'Ursina Caflisch ist tatsächlich 101 Jahre alt. Der Gemeinderat hat ihr im April gratuliert. Ungewöhnlich heisst nicht falsch, deshalb prüft die Regel erst ab einem Geburtsjahr vor 1906.',
      'R05:zivilstand': 'Code 6 heisst «in eingetragener Partnerschaft». Neue Partnerschaften lassen sich seit Juli 2022 nicht mehr eintragen, bestehende gelten aber weiter, solange das Paar sie nicht in eine Ehe umwandelt. Der Wert ist korrekt.',
      'R12:strasse': '«Weid» ist ein Hofname ohne Hausnummer. Solche Adressen kommen in ländlichen Gemeinden vor, und die EGID passt dazu.',
      'R12:name': 'Es gibt zwei Hans Meier, aber mit verschiedenem Geburtsdatum, verschiedener AHV-Nummer und verschiedener Adresse. Das sind zwei Personen, keine Dublette.',
    },
    datensatz: {
      name: 'Einwohnerregister, aktive Personen (Auszug)',
      felder: [
        { id: 'pers_nr', name: 'Pers.-Nr.' },
        { id: 'ahv_nr', name: 'AHV-Nr.' },
        { id: 'name', name: 'Name' },
        { id: 'vorname', name: 'Vorname' },
        { id: 'geburtsdatum', name: 'Geburtsdatum' },
        { id: 'zivilstand', name: 'Zivilstand (Code)' },
        { id: 'strasse', name: 'Strasse' },
        { id: 'egid', name: 'EGID' },
        { id: 'wegzug', name: 'Wegzug per' },
      ],
      zeilen: [
        { _id: 'R01', pers_nr: '4011', ahv_nr: '756.3104.2287.16', name: 'Ammann', vorname: 'Beat', geburtsdatum: '14.02.1968', zivilstand: '2', strasse: 'Dorfstrasse 4', egid: '190211457', wegzug: '' },
        { _id: 'R02', pers_nr: '4012', ahv_nr: '756.5821.0473.66', name: 'Ammann', vorname: 'Lea', geburtsdatum: '12.05.2010', zivilstand: '2', strasse: 'Dorfstrasse 4', egid: '190211457', wegzug: '' },
        { _id: 'R03', pers_nr: '4013', ahv_nr: '756.9047.6612.38', name: 'Caflisch', vorname: 'Ursina', geburtsdatum: '19.04.1925', zivilstand: '3', strasse: 'Kirchweg 2', egid: '190211503', wegzug: '' },
        { _id: 'R04', pers_nr: '4014', ahv_nr: '756.1186.3390.23', name: 'Frei', vorname: 'Simon', geburtsdatum: '22.08.1985', zivilstand: '1', strasse: 'Mühleweg 9', egid: '190211618', wegzug: '' },
        { _id: 'R05', pers_nr: '4015', ahv_nr: '756.4472.8105.96', name: 'Gerber', vorname: 'Thomas', geburtsdatum: '03.05.1975', zivilstand: '6', strasse: 'Oberdorf 11', egid: '190211722', wegzug: '' },
        { _id: 'R06', pers_nr: '4016', ahv_nr: '756.2618.5534.06', name: 'Lüthi', vorname: 'Daniela', geburtsdatum: '27.03.1991', zivilstand: '1', strasse: 'Kirchweg 7', egid: '190211539', wegzug: '' },
        { _id: 'R07', pers_nr: '4017', ahv_nr: '756.8350.1726.46', name: 'Meier', vorname: 'Hans', geburtsdatum: '11.06.1958', zivilstand: '2', strasse: 'Bachstrasse 5', egid: '190211806', wegzug: '' },
        { _id: 'R08', pers_nr: '4018', ahv_nr: '756.6093.4481.72', name: 'Schneider', vorname: 'Petra', geburtsdatum: '01.01.1900', zivilstand: '4', strasse: 'Lindenweg 3', egid: '190211911', wegzug: '' },
        { _id: 'R09', pers_nr: '4019', ahv_nr: '756.7731.0958.26', name: 'Zürcher', vorname: 'Marco', geburtsdatum: '18.10.1990', zivilstand: '1', strasse: 'Seeweg 8', egid: '190212035', wegzug: '31.08.2026' },
        { _id: 'R10', pers_nr: '9101', ahv_nr: '756.3369.2214.53', name: 'Bachmann', vorname: 'Walter', geburtsdatum: '03.09.1949', zivilstand: 'VH', strasse: 'Talstrasse 22', egid: '190240117', wegzug: '' },
        { _id: 'R11', pers_nr: '9102', ahv_nr: '756.1186.3390.23', name: 'Frey', vorname: 'Simon', geburtsdatum: '22.08.1985', zivilstand: '1', strasse: 'Schulweg 6', egid: '190240233', wegzug: '' },
        { _id: 'R12', pers_nr: '9103', ahv_nr: '756.5508.7642.10', name: 'Meier', vorname: 'Hans', geburtsdatum: '30.01.1983', zivilstand: '1', strasse: 'Weid', egid: '190240341', wegzug: '' },
        { _id: 'R13', pers_nr: '9104', ahv_nr: '756.9912.3075.68', name: 'Studer', vorname: 'Nina', geburtsdatum: '07.11.2001', zivilstand: '1', strasse: '', egid: '190240612', wegzug: '15.03.2026' },
        { _id: 'R14', pers_nr: '9105', ahv_nr: '756.4127.6809.32', name: 'Keller', vorname: 'Jonas', geburtsdatum: '31.06.1999', zivilstand: '1', strasse: 'Grabenweg 4', egid: '', wegzug: '' },
        { _id: 'R15', pers_nr: '9106', ahv_nr: '412.94.414.113', name: 'Arnold', vorname: 'Lea', geburtsdatum: '14.04.1994', zivilstand: '1', strasse: 'Talstrasse 9', egid: '190240509', wegzug: '' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R10', feld: 'zivilstand', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«VH» ist kein gültiger Code. Nach eCH-0011 ist der Zivilstand eine Ziffer (1 ledig, 2 verheiratet …). «VH» stammt aus der alten Hinterauer Software und wurde beim Import nicht umgeschlüsselt.' },
      { id: 'M02', zeile: 'R02', feld: 'zivilstand', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'Lea Ammann ist 16 Jahre alt und als verheiratet (2) erfasst. In der Schweiz kann man erst mit 18 heiraten. Vermutlich wurde der Zivilstand der Eltern beim Erfassen der Familie mitkopiert. Für die Abstimmung unkritisch, für die Statistik nicht.' },
      { id: 'M03', zeile: 'R11', feld: 'ahv_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Simon Frei (R04) und Simon Frey (R11) haben dieselbe AHV-Nummer und dasselbe Geburtsdatum: eine Person, zwei Einträge. Er ist von Hinterau nach Brunnwil gezogen, der Wegzug in Hinterau wurde nie verarbeitet. Er erhält das Abstimmungsmaterial zweimal.' },
      { id: 'M04', zeile: 'R14', feld: 'egid', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Die EGID fehlt. Ohne Gebäudeidentifikator lässt sich die Person keinem Gebäude und keinem Haushalt zuordnen; die Statistik und jede Auswertung nach Gebäuden haben hier eine Lücke.' },
      { id: 'M05', zeile: 'R09', feld: 'wegzug', dimension: 'aktualitaet', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: 'Marco Zürcher hat sich per 31.08.2026 abgemeldet, steht aber noch im Auszug der aktiven Personen. Die Abmeldung wurde erfasst, der Datensatz aber nie abgeschlossen. Er bekäme Abstimmungsmaterial einer Gemeinde, in der er nicht mehr stimmberechtigt ist.' },
      { id: 'M06', zeile: 'R08', feld: 'geburtsdatum', dimension: 'gueltigkeit', alternativ: ['genauigkeit'], regelErkennbar: true,
        erklaerung: '01.01.1900 ist ein typischer Platzhalter für ein Pflichtfeld. Frau Schneider wäre 126 Jahre alt. Ob sie stimmberechtigt ist, lässt sich so nicht prüfen.' },
      { id: 'M07', zeile: 'R06', feld: 'strasse', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: '«Kirchweg 7» ist eine gültige Adresse mit passender EGID, aber nicht die von Frau Lüthi: Sie wohnt am Kirchweg 17. Eine Ziffer ging beim Erfassen verloren. Keine Regel findet das, nur ihr Anruf am Schalter.' },
      { id: 'M08', zeile: 'R13', feld: 'strasse', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Die Strasse fehlt. Ohne Adresse kommt kein Couvert an. Hier ist das zugleich ein Hinweis auf einen halb verarbeiteten Wegzug: Hinterau hat die Adresse gelöscht, den Datensatz aber nicht abgeschlossen.' },
      { id: 'M09', zeile: 'R13', feld: 'wegzug', dimension: 'aktualitaet', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: 'Nina Studer ist per 15.03.2026 weggezogen und steht trotzdem noch im aktiven Bestand. Bei der Fusion wurden die offenen Fälle aus Hinterau ungeprüft übernommen.' },
      { id: 'M10', zeile: 'R14', feld: 'geburtsdatum', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Einen 31. Juni gibt es nicht. Die alte Software hat das Datum ohne Prüfung angenommen. Gemeint war vermutlich der 21. Juni oder der 31. Juli; das weiss nur die Person selbst.' },
      { id: 'M11', zeile: 'R15', feld: 'ahv_nr', dimension: 'gueltigkeit', alternativ: ['aktualitaet'], regelErkennbar: true,
        erklaerung: '«412.94.414.113» hat das Format der alten elfstelligen AHV-Nummer, die 2008 durch die dreizehnstellige Nummer mit 756 ersetzt wurde. Im Hinterauer Register wurde sie nie nachgeführt. Mit dieser Nummer findet kein Abgleich die Person.' },
    ],
    regeln: [
      { id: 'r_persnr', feld: 'pers_nr', dimension: 'gueltigkeit', text: 'Pers.-Nr. hat 4 Ziffern', pruefe: (z) => /^\d{4}$/.test(z.pers_nr) },
      { id: 'r_name', feld: 'vorname', dimension: 'vollstaendigkeit', text: 'Name und Vorname sind ausgefüllt', pruefe: (z) => !!(z.name && z.vorname) },
      { id: 'r_ahv_format', feld: 'ahv_nr', dimension: 'gueltigkeit', text: 'AHV-Nr. im Format 756.XXXX.XXXX.XX', pruefe: (z) => ahvFormat(z.ahv_nr) },
      { id: 'r_ahv_dub', feld: 'ahv_nr', dimension: 'eindeutigkeit', text: 'Keine zwei Personen mit gleicher AHV-Nr.',
        pruefe: (z, alle) => !z.ahv_nr || alle.findIndex((x) => x.ahv_nr === z.ahv_nr) === alle.indexOf(z) },
      { id: 'r_geb', feld: 'geburtsdatum', dimension: 'gueltigkeit', text: 'Geburtsdatum ist ein mögliches Datum nach 1905', pruefe: (z) => gebOk(z.geburtsdatum) },
      { id: 'r_zivil_code', feld: 'zivilstand', dimension: 'gueltigkeit', text: 'Zivilstand ist ein Code nach eCH-0011 (1–7 oder 9)', pruefe: (z) => ZIVILSTAND.includes(z.zivilstand) },
      { id: 'r_zivil_alter', feld: 'zivilstand', dimension: 'konsistenz', text: 'Personen unter 18 Jahren sind ledig (Code 1)',
        pruefe: (z) => { const d = datum(z.geburtsdatum); return !d || alter(d) >= 18 || z.zivilstand === '1'; } },
      { id: 'r_strasse', feld: 'strasse', dimension: 'vollstaendigkeit', text: 'Strasse ist ausgefüllt', pruefe: (z) => !!String(z.strasse || '').trim() },
      { id: 'r_egid_voll', feld: 'egid', dimension: 'vollstaendigkeit', text: 'EGID ist ausgefüllt', pruefe: (z) => !!String(z.egid || '').trim() },
      { id: 'r_egid_gwr', feld: 'egid', dimension: 'konsistenz', text: 'EGID passt zur Adresse (Abgleich mit dem Gebäude- und Wohnungsregister)',
        pruefe: (z) => !z.egid || !GWR[z.strasse] || GWR[z.strasse] === z.egid },
      { id: 'r_wegzug', feld: 'wegzug', dimension: 'aktualitaet', text: 'Im aktiven Bestand kein Wegzug vor dem Stichtag',
        pruefe: (z) => { if (!z.wegzug) return true; const d = datum(z.wegzug); return !!d && d >= STICHTAG; } },
    ],
    kritischeFelder: ['ahv_nr', 'geburtsdatum', 'strasse', 'wegzug'],
    operationen: [
      { id: 'o_codes', art: 'gut', text: 'Alte Hinterauer Zivilstandscodes auf eCH-0011 umschlüsseln (VH → 2, LED → 1 …)', behebt: ['M01'], aufwand: 'Klein, eine Umschlüsselungstabelle',
        begruendung: 'Eindeutig und regelbasiert: Für jeden alten Code gibt es genau einen neuen. Die Tabelle wird einmal fachlich abgenommen, dokumentiert und lässt sich auf alle 1 800 Hinterauer Einträge anwenden.',
        wirkung: (zs) => zs.map((z) => (ALT_CODES[z.zivilstand] ? { ...z, zivilstand: ALT_CODES[z.zivilstand] } : z)) },
      { id: 'o_gwr', art: 'gut', text: 'Fehlende EGID über die Adresse im Gebäude- und Wohnungsregister nachschlagen', behebt: ['M04'], aufwand: 'Klein bis mittel',
        begruendung: 'Das GWR ist die amtliche Referenz für Gebäude. Wo die Adresse eindeutig ist, lässt sich die EGID sicher ergänzen. Wo die Adresse selbst fehlt oder falsch ist, hilft der Abgleich nicht, dort braucht es die Person.',
        wirkung: (zs) => zs.map((z) => (!z.egid && GWR[z.strasse] ? { ...z, egid: GWR[z.strasse] } : z)) },
      { id: 'o_upi', art: 'gut', text: 'AHV-Nummern über den Dienst der Zentralen Ausgleichsstelle (UPI) prüfen und nachführen', behebt: ['M11'], aufwand: 'Mittel, einmalig einrichten',
        begruendung: 'Die Zentrale Ausgleichsstelle führt die Referenz der AHV-Nummern. Der Abgleich ersetzt die alte elfstellige Nummer von Frau Arnold durch die gültige. Er zeigt auch, dass Frei und Frey dieselbe Nummer tragen; zusammenführen muss danach aber die Einwohnerkontrolle.',
        wirkung: (zs) => zs.map((z) => (z._id === 'R15' ? { ...z, ahv_nr: '756.2264.9150.85' } : z)) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleicher Name und Vorname)', behebt: [], aufwand: 'Klein',
        schaden: 'Die zwei verschiedenen Hans Meier (Bachstrasse, Jahrgang 1958, und Hof Weid, Jahrgang 1983) werden zu einer Person. Der jüngere verschwindet aus dem Register und erhält kein Abstimmungsmaterial. Die echte Dublette Frei/Frey bleibt, weil die Schreibweise abweicht.',
        begruendung: 'Die Regel trifft daneben, in beide Richtungen: Sie verschmilzt zwei Menschen und übersieht die echte Dublette. Für Personen ist die AHV-Nummer das bessere Merkmal, und zusammenführen sollte im Zweifel ein Mensch.',
        wirkung: (zs) => zs.filter((z, i) => zs.findIndex((x) => `${x.name}|${x.vorname}`.toLowerCase() === `${z.name}|${z.vorname}`.toLowerCase()) === i) },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Platzhaltern füllen (Strasse «unbekannt», EGID «0»)', behebt: [], aufwand: 'Klein',
        schaden: 'Das Couvert an «Nina Studer, unbekannt» kommt zurück, obwohl sie gar nicht mehr in der Gemeinde wohnt. Und die Kennzahl Vollständigkeit steigt, ohne dass ein einziger Wert besser geworden ist.',
        begruendung: 'Platzhalter sind keine Daten. Sie verstecken Lücken vor der Messung, und eine EGID «0» sieht für jede spätere Auswertung aus wie ein echtes Gebäude.',
        wirkung: (zs) => zs.map((z) => ({ ...z, strasse: z.strasse || 'unbekannt', egid: z.egid || '0' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Personen mit ungültigen Werten aus dem Register löschen', behebt: [], aufwand: 'Klein',
        schaden: 'Walter Bachmann, Petra Schneider, Jonas Keller und Lea Arnold wohnen weiterhin in Brunnwil, sind aber aus dem Register verschwunden. Sie erhalten kein Abstimmungsmaterial, obwohl sie stimmberechtigt sein können.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Bei einem amtlichen Register ist das besonders heikel: Wer nicht drin steht, existiert für die Verwaltung nicht.',
        wirkung: (zs) => zs.filter((z) => ahvFormat(z.ahv_nr) && ZIVILSTAND.includes(z.zivilstand) && gebOk(z.geburtsdatum)) },
      { id: 'o_rueck', art: 'gut', text: 'Fälle durch die Einwohnerkontrolle klären: Dublette zusammenführen, Wegzüge abschliessen, Personen kontaktieren',
        behebt: ['M02', 'M03', 'M05', 'M06', 'M07', 'M08', 'M09', 'M10'],
        aufwand: 'Hoch: rund ein bis zwei Personentage für diese fünfzehn Einträge. Für alle Hinterauer Einträge nur mit einem geplanten Prozess machbar.',
        begruendung: 'Nur so werden auch der Zahlendreher bei Frau Lüthi und die halb verarbeiteten Wegzüge gelöst, weil jemand die Wirklichkeit prüft. Abgeschlossene Wegzüge verlassen den aktiven Bestand zu Recht. Gut, aber teuer, deshalb lohnt sich Prüfung bei der Erfassung.',
        wirkung: (zs) => zs.filter((z) => !['R11', 'R09', 'R13'].includes(z._id)).map((z) => {
          const fix = { R02: { zivilstand: '1' }, R08: { geburtsdatum: '23.09.1977' }, R06: { strasse: 'Kirchweg 17', egid: '190211547' }, R14: { geburtsdatum: '21.06.1999' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Sicherstellen, dass der Zivilstand nur noch als gültiger eCH-0011-Code gespeichert wird', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Auswahlliste in der Einwohnerregister-Anwendung macht ungültige Codes unmöglich. In einer Pipeline liesse sich der Fehler nur noch melden.' },
      { id: 's2', text: 'Verhindern, dass eine zuziehende Person ein zweites Mal erfasst wird', ideal: 'quelle', akzeptabel: ['dwh'],
        erklaerung: 'Beim Zuzug steht die Person am Schalter. Eine Suche nach der AHV-Nummer bei der Erfassung findet den alten Eintrag sofort. Später kann man Dubletten nur noch vermuten und mühsam klären.' },
      { id: 's3', text: 'Einmalig nach der Fusion alle 1 800 Hinterauer Einträge umschlüsseln und gegen das Gebäuderegister prüfen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige Migration passt ein dokumentiertes Skript: wiederholbar, falls der Import neu laufen muss, und nachvollziehbar für die Revision. Von Hand in Excel wäre es fehleranfällig und hinterliesse keine Spur.' },
      { id: 's4', text: 'Jeden Monat messen, wie viele aktive Personen keine EGID oder einen Wegzug in der Vergangenheit haben', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo sie alle sehen und der Verlauf gespeichert wird. In einer Gemeinde ist das oft ein einfaches Auswertungs-Dashboard auf einer Kopie des Registers.' },
      { id: 's5', text: 'Vorschläge, welche Einträge aus Hinterau und Brunnwil dieselbe Person sein könnten (z. B. Frei/Frey)', ideal: 'agent', akzeptabel: ['skript', 'quelle'],
        erklaerung: 'Ein KI-Agent findet ähnliche Schreibweisen gut. Entscheiden muss die Einwohnerkontrolle, und bei Personendaten braucht es Protokoll und klare Freigabe. Noch besser wäre die AHV-Suche bei der Erfassung, dann entstünde die Dublette gar nicht.' },
    ],
    ursachen: [
      { mangelIds: ['M01', 'M11'], ursache: 'Beim Import aus Hinterau gab es keine abgenommene Spezifikation: alte Codes und alte AHV-Nummern kamen unverändert herüber.', massnahme: 'vertrag' },
      { mangelIds: ['M03'], ursache: 'Beim Zuzug wird nicht nach der AHV-Nummer gesucht, nur nach dem Namen. Eine andere Schreibweise genügt für einen zweiten Eintrag.', massnahme: 'dubletten' },
      { mangelIds: ['M05', 'M08', 'M09'], ursache: 'Abmeldungen werden am Schalter entgegengenommen, aber niemand ist dafür zuständig, dass der Datensatz danach auch abgeschlossen wird.', massnahme: 'owner' },
      { mangelIds: ['M06', 'M10'], ursache: 'Die alte Software verlangte ein Geburtsdatum, prüfte es aber nicht. So entstanden Platzhalter und unmögliche Daten.', massnahme: 'eingabe' },
      { mangelIds: ['M04'], ursache: 'Die Adresse wird als Freitext erfasst statt aus dem Gebäuderegister ausgewählt, deshalb fehlt die EGID.', massnahme: 'auswahl' },
      { mangelIds: ['M02'], ursache: 'Beim Erfassen einer Familie werden Angaben der Eltern für die Kinder übernommen, ohne dass jemand darauf achtet.', massnahme: 'schulung' },
    ],
    hygiene: { neuProMonat: 0.03, nachBereinigung: 0.04 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie dem Gemeinderat zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hätte trotzdem jemandem das Stimmmaterial gekostet?',
      'Wo wird bei Ihnen nach einer Migration oder Fusion bereinigt, und wo müsste es eigentlich passieren?',
      'Was müsste am Schalter passieren, damit nach der nächsten Abstimmung niemand mehr hinterherputzt?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
