/* Fall 7 – Versicherung: Schadensystem (UVG) → Data Warehouse für Aktuariat und Reporting (fiktive Brückenstein Versicherungen AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const KATEGORIE = { BU: 'Berufsunfall', NBU: 'Freizeitunfall', BK: 'Berufskrankheit', RF: '⚠ Entscheid offen' };
  const datumIso = (ch) => {
    const m = String(ch || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  };
  const betrag = (s) => {
    const n = parseFloat(String(s || '').replace(/['\s]/g, ''));
    return isNaN(n) ? '' : n.toFixed(2);
  };
  const alterBei = (geb, ereignis) => {
    const g = String(geb || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    const e = String(ereignis || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!g || !e) return '';
    let a = Number(e[3]) - Number(g[3]);
    if (Number(e[2]) < Number(g[2]) || (e[2] === g[2] && Number(e[1]) < Number(g[1]))) a -= 1;
    return String(a);
  };
  const inRappen = (s) => {
    const n = parseFloat(String(s || '').replace(/['\s]/g, ''));
    return isNaN(n) ? '' : String(Math.round(n * 100));
  };

  const datensaetzeA = [
    { _id: 'A1', fall_nr: '2026-10431', name: 'Bühler, Martin', geb_dat: '14.05.1979', betrieb_nr: '48812', unfalldatum: '03.02.2026', fallart: 'BU', kanton: 'LU', meldedatum: '05.02.2026', status: 'offen', vers_verdienst: "78'000.00", schadenaufwand: "12'450.00", diagnose: 'Fraktur Mittelhandknochen links, operativ versorgt. Arbeitsunfähig 100 % bis voraussichtlich Ende März.' },
    { _id: 'A2', fall_nr: '2026-10457', name: 'Gashi, Arben', geb_dat: '22.08.1990', betrieb_nr: '51207', unfalldatum: '11.02.2026', fallart: 'NBU', kanton: 'BE', meldedatum: '20.02.2026', status: 'offen', vers_verdienst: "92'300.00", schadenaufwand: "4'180.50", diagnose: 'Kreuzbandriss rechts beim Fussball. MRI ausstehend, Operation geplant.' },
    { _id: 'A3', fall_nr: '2026-10502', name: 'Steiner, Ruth', geb_dat: '30.03.1988', betrieb_nr: '33015', unfalldatum: '16.02.2026', fallart: 'BK', kanton: 'ZH', meldedatum: '24.02.2026', status: 'offen', vers_verdienst: "64'350.00", schadenaufwand: "1'920.00", diagnose: 'Kontaktekzem beider Hände, Abklärung durch Dermatologin. Berufswechsel wird erwogen.' },
    { _id: 'A4', fall_nr: '2026-10518', name: 'Bühler, Martin', geb_dat: '14.05.1979', betrieb_nr: '48812', unfalldatum: '03.02.2026', fallart: 'BU', kanton: 'LU', meldedatum: '09.02.2026', status: 'offen', vers_verdienst: "78'000.00", schadenaufwand: '0.00', diagnose: 'Meldung über das Online-Portal durch den Versicherten selbst: Hand in der Werkstatt verletzt.' },
    { _id: 'A5', fall_nr: '2026-10533', name: 'Odermatt, Silvia', geb_dat: '09.11.1971', betrieb_nr: '27740', unfalldatum: '17.01.2026', fallart: 'NBU', kanton: 'NW', meldedatum: '19.01.2026', status: 'abgeschlossen', vers_verdienst: "105'600.00", schadenaufwand: "8'730.00", diagnose: 'Commotio cerebri nach Skiunfall. Danach Schlafstörungen und depressive Verstimmung, Überweisung an Psychiater.' },
    { _id: 'A6', fall_nr: '2026-10560', name: 'Frei, Thomas', geb_dat: '02.06.1965', betrieb_nr: '40219', unfalldatum: '12.09.2019', fallart: 'RF', kanton: 'SG', meldedatum: '02.03.2026', status: 'offen', vers_verdienst: "71'500.00", schadenaufwand: "2'310.00", diagnose: 'Rückfall: erneute Beschwerden rechtes Knie nach Meniskusoperation 2019 (ursprünglicher Fall 2019-08812).' },
  ];

  FAELLE.push({
    id: 'versicherung',
    nr: 7,
    titel: 'Versicherung',
    branche: 'Versicherung · Unfall · Kranken',
    kurz: 'Schadenfälle aus dem Schadensystem sollen jede Nacht ins Data Warehouse von Aktuariat und Management.',
    firma: 'Brückenstein Versicherungen AG (fiktiv)',
    story:
      '<p>Die <strong>Brückenstein Versicherungen AG</strong> versichert rund 9000 Betriebe in der obligatorischen <strong>Unfallversicherung nach UVG</strong>. ' +
      'Jeder gemeldete Unfall wird im <strong>Schadensystem</strong> als Fall eröffnet. Dort arbeiten die Schadenspezialistinnen und das Case Management: Sie prüfen die Leistungspflicht, zahlen Heilkosten und Taggelder und führen das Dossier.</p>' +
      '<p>Neu baut die Firma ein <strong>Data Warehouse</strong> auf. Das Aktuariat will daraus Rückstellungen und Prämien berechnen, die Geschäftsleitung ein Cockpit mit Fallzahlen und Schadenaufwand, und auch Vertrieb und Prävention erhalten Zugriff. ' +
      'Im Pilot hat das Aktuariat die Fälle des ersten Quartals von Hand aus Excel-Auszügen ins Warehouse geladen. Jetzt soll das jede Nacht automatisch passieren. Das Integrationsteam fragt: ' +
      '<em>«Schickt uns einfach die Mapping-Tabelle.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p class="muted small">Alle Firmen, Betriebe und Personen sind erfunden. Gleich gelagert bei Krankenversicherern (Leistungssystem ↔ Data Warehouse) und in der Sachversicherung (Schadensystem ↔ Reporting).</p>',
    systemA: {
      name: 'Schadensystem',
      kurzname: 'Schadensystem',
      rolle: 'Quelle',
      beschreibung: 'Ein Datensatz pro Fall. Gepflegt von der Abteilung Leistungen (Schadenbearbeitung und Case Management).',
      felder: [
        { id: 'fall_nr', name: 'Fall-Nr.', typ: 'Text', beschreibung: 'Eindeutige Nummer des Schadenfalls, vergeben bei der Eröffnung.' },
        { id: 'name', name: 'Versicherte Person', typ: 'Text', beschreibung: 'Format «Nachname, Vorname».' },
        { id: 'geb_dat', name: 'Geb.-Datum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Geburtsdatum der versicherten Person.' },
        { id: 'betrieb_nr', name: 'Betriebs-Nr.', typ: 'Zahl', beschreibung: 'Nummer des versicherten Betriebs (Arbeitgeber).' },
        { id: 'unfalldatum', name: 'Unfalldatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Tag des Unfalls bzw. des Ereignisses.' },
        { id: 'fallart', name: 'Fallart', typ: 'Code', beschreibung: 'BU = Berufsunfall, NBU = Nichtberufsunfall, BK = Berufskrankheit, RF = Rückfall / Spätfolge eines früheren Unfalls.' },
        { id: 'kanton', name: 'Kanton', typ: 'Code', beschreibung: 'Kanton des Betriebsstandorts.' },
        { id: 'meldedatum', name: 'Meldedatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Tag, an dem die Unfallmeldung bei der Versicherung eingegangen ist.' },
        { id: 'status', name: 'Status', typ: 'Text', beschreibung: '«offen» oder «abgeschlossen».' },
        { id: 'vers_verdienst', name: 'Versicherter Verdienst', typ: "Betrag (CHF, 1'234.50)", beschreibung: 'Jahresverdienst, auf dem die Taggelder berechnet werden.' },
        { id: 'schadenaufwand', name: 'Schadenaufwand', typ: "Betrag (CHF, 1'234.50)", beschreibung: 'Summe der bisher ausbezahlten Leistungen (Heilkosten, Taggelder).' },
        { id: 'diagnose', name: 'Diagnose / Befund', typ: 'Freitext', beschreibung: 'Medizinische Angaben und Notizen der Schadenspezialistin oder des Case Managements.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Data Warehouse Reporting',
      kurzname: 'DWH',
      rolle: 'Ziel',
      beschreibung: 'Auswertungen für Aktuariat, Geschäftsleitung, Vertrieb und Prävention. Enthält bereits die von Hand geladenen Fälle aus dem Pilot.',
      felder: [
        { id: 'fall_nr', name: 'Fall-Nr.', typ: 'Text', beschreibung: 'Verweis auf den Fall im Schadensystem.' },
        { id: 'betrieb_nr', name: 'Betriebs-Nr.', typ: 'Zahl', beschreibung: 'Für Auswertungen pro Betrieb und Branche.' },
        { id: 'unfalldatum', name: 'Unfalldatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Bestimmt das Anfalljahr, nach dem das Aktuariat die Fälle gruppiert.' },
        { id: 'alter', name: 'Alter bei Unfall', typ: 'Zahl (Jahre)', beschreibung: 'Für Altersgruppen. Das DWH speichert bewusst weder Namen noch Geburtsdatum.' },
        { id: 'fallart', name: 'Fallart', typ: 'Auswahl', beschreibung: 'Reporting-Kategorie: Berufsunfall, Freizeitunfall oder Berufskrankheit.' },
        { id: 'kanton', name: 'Kanton', typ: 'Code', beschreibung: 'Kanton des Betriebs.' },
        { id: 'meldedatum', name: 'Meldedatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Eingang der Meldung. Für die Auswertung der Meldeverzögerung.' },
        { id: 'status', name: 'Status', typ: 'Text', beschreibung: '«offen» oder «abgeschlossen».' },
        { id: 'versicherter_verdienst', name: 'Versicherter Verdienst', typ: 'Zahl (CHF, 1234.50)', beschreibung: 'Numerisch, ohne Tausendertrennzeichen, damit gerechnet werden kann.' },
        { id: 'schadenaufwand', name: 'Schadenaufwand', typ: 'Zahl (CHF, 1234.50)', beschreibung: 'Gesamtaufwand des Falls: bisherige Zahlungen plus Rückstellung für erwartete künftige Leistungen. Grundlage für Schadenquote und Reservierung.' },
        { id: 'verletzung', name: 'Verletzung', typ: 'Text', beschreibung: 'Art der Verletzung für die Schadenstatistik. Für alle DWH-Nutzerinnen und -Nutzer sichtbar.' },
      ],
      datensaetze: [
        { _id: 'B1', fall_nr: '2026-10431', betrieb_nr: '48812', unfalldatum: '2026-02-03', alter: '46', fallart: 'Berufsunfall', kanton: 'LU', meldedatum: '2026-02-05', status: 'offen', versicherter_verdienst: '78000.00', schadenaufwand: '38450.00', verletzung: 'Fraktur' },
        { _id: 'B2', fall_nr: '2026-10475', betrieb_nr: '51207', unfalldatum: '2026-02-11', alter: '35', fallart: 'Freizeitunfall', kanton: 'BE', meldedatum: '2026-02-20', status: 'offen', versicherter_verdienst: '92300.00', schadenaufwand: '24180.50', verletzung: 'Bänderverletzung' },
        { _id: 'B3', fall_nr: '2026-10502', betrieb_nr: '33015', unfalldatum: '2026-02-16', alter: '37', fallart: 'Berufskrankheit', kanton: 'ZH', meldedatum: '2026-02-24', status: 'offen', versicherter_verdienst: '64350.00', schadenaufwand: '6920.00', verletzung: 'Hauterkrankung' },
        { _id: 'B4', fall_nr: '2026-10388', betrieb_nr: '48812', unfalldatum: '2026-01-28', alter: '29', fallart: 'Berufsunfall', kanton: 'LU', meldedatum: '2026-01-29', status: 'abgeschlossen', versicherter_verdienst: '58500.00', schadenaufwand: '1240.00', verletzung: 'Prellung' },
        { _id: 'B5', fall_nr: '2026-10533', betrieb_nr: '27740', unfalldatum: '2026-01-17', alter: '54', fallart: 'Freizeitunfall', kanton: 'NW', meldedatum: '2026-01-19', status: 'abgeschlossen', versicherter_verdienst: '105600.00', schadenaufwand: '8730.00', verletzung: 'Gehirnerschütterung' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher DWH-Eintrag beschreibt denselben Unfall wie der Fall im Schadensystem?',
      loesung: { A1: 'B1', A2: 'B2', A3: 'B3', A4: 'B1', A5: 'B5', A6: 'keins' },
      erklaerungen: {
        A1: 'Gleiche Fall-Nr., gleicher Betrieb, gleiches Unfalldatum. Das Alter (46) passt zum Geburtsdatum.',
        A2: 'Die Fall-Nr. im DWH lautet 2026-10475 statt 2026-10457: ein Zahlendreher beim Abtippen im Pilot. Betrieb, Unfalldatum, Alter und Fallart stimmen. Wer nur über die Fall-Nr. verknüpft, lädt diesen Unfall ein zweites Mal.',
        A3: 'Gleiche Fall-Nr. und gleiche Eckdaten. Beachten Sie aber den Schadenaufwand: 1920.00 im Schadensystem, 6920.00 im DWH. Das ist kein Tippfehler (siehe Schritt 2).',
        A4: 'Auch das ist der Unfall von Martin Bühler: Der Betrieb hat ihn gemeldet, und er selbst noch einmal über das Online-Portal. So entstand eine zweite Fall-Nr. für denselben Unfall. Zwei Fälle im Schadensystem gehören zu einem Eintrag im DWH. Die Dublette liegt in der Quelle und würde im Cockpit die Fallzahl erhöhen.',
        A5: 'Gleiche Fall-Nr., gleiche Eckdaten. Hier stimmt sogar der Schadenaufwand überein: Der Fall ist abgeschlossen, es gibt keine Rückstellung mehr.',
        A6: 'Kein Eintrag. Der Rückfall wurde 2026 gemeldet, der Unfall geschah aber 2019 unter einer anderen Fall-Nr. Ob er zum alten Fall gehört oder als neuer Fall zählt, ist eine fachliche Frage, keine technische.',
      },
    },
    zielfelder: [
      { id: 'fall_nr', label: 'Fall-Nr.', quellen: ['fall_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Die Fall-Nr. ist der Schlüssel zwischen beiden Systemen. Aber: Sie ist selbst ein Personenbezug, denn wer Zugriff aufs Schadensystem hat, findet damit die Person. Für ein breit genutztes DWH ist eine pseudonymisierte Fall-ID eine Überlegung wert.',
        transform: (r) => r.fall_nr },
      { id: 'betrieb_nr', label: 'Betriebs-Nr.', quellen: ['betrieb_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format. Bei kleinen Betrieben mit wenigen Angestellten kann man allerdings über Betrieb, Unfalldatum und Alter auf die Person schliessen.',
        transform: (r) => r.betrieb_nr },
      { id: 'unfalldatum', label: 'Unfalldatum', quellen: ['unfalldatum'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (TT.MM.JJJJ vs. JJJJ-MM-TT).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 03.02.2026 wird zu 2026-02-03. Eine einfache, sichere Umwandlung. Fachlich wichtig: Beim Rückfall steht hier ein Datum von 2019.',
        transform: (r) => datumIso(r.unfalldatum) },
      { id: 'alter', label: 'Alter bei Unfall', quellen: ['geb_dat', 'unfalldatum'], regel: 'zusammenfuehren', alternativ: [],
        teilweise: 'Ein Quellfeld allein reicht nicht. Das Alter beim Unfall entsteht aus zwei Feldern.',
        erklaerung: 'Das Alter wird aus Geburtsdatum und Unfalldatum berechnet. So erhält das DWH weder Namen noch Geburtsdatum: Datenminimierung direkt im Mapping. Trotzdem braucht es eine Regel: vollendete Jahre? Und beim Rückfall das Alter beim ursprünglichen Unfall oder heute?',
        transform: (r) => alterBei(r.geb_dat, r.unfalldatum) },
      { id: 'fallart', label: 'Fallart', quellen: ['fallart'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (BU/NBU/BK/RF vs. Reporting-Kategorien). Welche Regel übersetzt Codes?',
        erklaerung: 'Die Codes des Schadensystems werden über eine Wertetabelle den Reporting-Kategorien zugeordnet. Die Tabelle unten zeigt, wo das keine reine Technikfrage ist.',
        transform: (r) => KATEGORIE[r.fallart] || 'Berufsunfall' },
      { id: 'kanton', label: 'Kanton', quellen: ['kanton'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiche Kürzel.',
        transform: (r) => r.kanton },
      { id: 'meldedatum', label: 'Meldedatum', quellen: ['meldedatum'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (TT.MM.JJJJ vs. JJJJ-MM-TT).',
        erklaerung: 'Gleiche Umwandlung wie beim Unfalldatum: 05.02.2026 wird zu 2026-02-05.',
        transform: (r) => datumIso(r.meldedatum) },
      { id: 'status', label: 'Status', quellen: ['status'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Werte. Ein abgeschlossener Fall kann bei einem Rückfall wieder aufleben. Ob das DWH das erfährt, hängt am Umgang mit der Fallart «RF».',
        transform: (r) => r.status },
      { id: 'versicherter_verdienst', label: 'Versicherter Verdienst', quellen: ['vers_verdienst'], regel: 'umwandeln', alternativ: [],
        teilweise: "Richtiges Feld, aber das DWH will Zahlen ohne Apostroph (78'000.00 vs. 78000.00).",
        erklaerung: "78'000.00 wird zu 78000.00. Die Umwandlung ist einfach, solange beide Seiten dieselbe Einheit meinen: Franken mit zwei Nachkommastellen.",
        transform: (r) => betrag(r.vers_verdienst) },
      { id: 'schadenaufwand', label: 'Schadenaufwand', quellen: ['schadenaufwand'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: Im Schadensystem ist der Schadenaufwand das bisher Bezahlte, im DWH das Bezahlte plus die Rückstellung für künftige Leistungen. Wer 1:1 lädt, zeigt im Cockpit eine viel zu tiefe Schadenquote, und das Aktuariat rechnet mit falschen Reserven. Die Rückstellung steht gar nicht im Export. Aktuariat und Leistungen müssen festlegen, welche Grösse gemeint ist, und sie in einem Glossar getrennt benennen.' },
      { id: 'verletzung', label: 'Verletzung', quellen: ['diagnose'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer das DWH nutzt.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer das DWH nutzt.',
        erklaerung: 'Nicht übertragen. Im Feld stehen Diagnosen und Notizen zur psychischen Gesundheit und zur beruflichen Zukunft. Das sind besonders schützenswerte Personendaten nach nDSG. Ins DWH schauen auch Vertrieb und Prävention, und für eine Statistik braucht niemand den Freitext. Besser: eine grobe Verletzungskategorie, die im Schadensystem codiert erfasst wird, und Zugriff auf Personenbezug nur für die, die ihn brauchen. Das müssen Datenschutz und Leistungen entscheiden.' },
    ],
    wertetabelle: {
      quellFeld: 'fallart',
      zielFeld: 'fallart',
      titel: 'Fallarten den Reporting-Kategorien zuordnen',
      quellwerte: [
        { code: 'BU', label: 'Berufsunfall' },
        { code: 'NBU', label: 'Nichtberufsunfall' },
        { code: 'BK', label: 'Berufskrankheit' },
        { code: 'RF', label: 'Rückfall / Spätfolge' },
      ],
      zielwerte: ['Berufsunfall', 'Freizeitunfall', 'Berufskrankheit'],
      loesung: { BU: 'Berufsunfall', NBU: 'Freizeitunfall', BK: 'Berufskrankheit', RF: 'entscheid' },
      erklaerungen: {
        BU: 'Eindeutig.',
        NBU: 'Nichtberufsunfall heisst im Reporting «Freizeitunfall». Gleiche Sache, anderer Begriff. Genau solche Paare gehören in ein Glossar.',
        BK: 'Eigene Kategorie. Leistungsrechtlich stellt das UVG Berufskrankheiten einem Berufsunfall gleich, aber Aktuariat und Prävention werten sie getrennt aus. Wer sie zu «Berufsunfall» schlägt, verliert diese Information.',
        RF: 'Kein Zielwert passt. Ein Rückfall gehört zu einem früheren Unfall, hier von 2019, dessen Fallart im Code nicht steht. Zählt er als neuer Fall, steigen die Fallzahlen 2026. Wird er dem alten Fall zugeordnet, ändert sich nachträglich das Anfalljahr 2019. Das müssen Aktuariat und Leistungen entscheiden, nicht das Integrationsteam.',
      },
      standardHinweis: 'Das Integrationsteam hat programmiert: Unbekannte Codes werden zu «Berufsunfall», weil das in der alten Excel-Vorlage die erste Auswahl war. Das ist ein gut gemeinter Standardwert.',
    },
    synonyme: [['diagnose', 'verletzung'], ['gebdat', 'geburtsdatum']],
    qualitaetsregeln: [
      { id: 'datum', text: 'Meldedatum liegt vor dem Unfalldatum', verletzt: (z) => !!z.meldedatum && !!z.unfalldatum && z.meldedatum < z.unfalldatum },
      { id: 'dublette', text: 'Mögliche Doppelmeldung: gleicher Betrieb, gleiches Unfalldatum, gleiches Alter unter anderer Fall-Nr.',
        verletzt: (z, alle) => alle.some((x) => x.fall_nr !== z.fall_nr && x.betrieb_nr === z.betrieb_nr && x.unfalldatum === z.unfalldatum && x.alter === z.alter) },
      { id: 'offen', text: 'Fallart nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.fallart).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Beträge neu in Rappen',
      zeigeQuelle: 'vers_verdienst',
      zeigeZiel: 'versicherter_verdienst',
      beschreibung:
        'Drei Monate nach dem Start: Der Hersteller des Schadensystems liefert ein Release aus. Um Rundungsfehler zu vermeiden, exportiert die Schnittstelle alle Beträge neu als <strong>ganze Zahl in Rappen</strong>, ohne Apostroph und ohne Dezimalpunkt. ' +
        'Aus <strong>78\'000.00</strong> wird <strong>7800000</strong>. Die Änderung steht auf Seite 14 der Release Notes. Das Data-Warehouse-Team erhält sie nicht.',
      datensaetze: datensaetzeA.map((d) => ({ ...d, vers_verdienst: inRappen(d.vers_verdienst), schadenaufwand: inRappen(d.schadenaufwand) }))
        .concat([{ _id: 'A7', fall_nr: '2026-11204', name: 'Imhof, Daniela', geb_dat: '18.12.1983', betrieb_nr: '51207', unfalldatum: '04.05.2026', fallart: 'BU', kanton: 'BE', meldedatum: '06.05.2026', status: 'offen', vers_verdienst: '8850000', schadenaufwand: '96000', diagnose: 'Schnittverletzung rechter Unterarm, genäht.' }]),
      betroffen: ['A1', 'A5', 'A7'],
      wirkung:
        'Die Umwandlung entfernt weiterhin nur Apostrophe und liest die Zahl als Franken. Jeder versicherte Verdienst ist im DWH plötzlich hundertmal zu hoch: 7800000.00 statt 78000.00. ' +
        'Kein Job bricht ab, kein Alarm geht los, denn keine Qualitätsregel prüft, ob ein Betrag plausibel ist. Die Kennzahlen im Cockpit springen, und die Modelle des Aktuariats rechnen mit falschen Taggeld-Grundlagen, bis es jemand merkt.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Sicherstellen, dass eine Änderung der Einheit (Franken → Rappen) vor dem Release an alle Abnehmer gemeldet wird',
        hinweis: 'Typisch: der Data Owner des Schadensystems (Leiterin Leistungen) zusammen mit dem Applikationsverantwortlichen. Der Hersteller liefert, aber wer die Daten weitergibt, muss die Abnehmer kennen.' },
      { id: 'z2', entscheid: 'Plausibilitätsregeln für Beträge definieren, die bei Ausreissern Alarm schlagen',
        hinweis: 'Geteilt: Der Data Steward und das Aktuariat definieren, was plausibel ist. Die IT baut die Prüfung, und jemand muss den Alarm auch lesen.' },
      { id: 'z3', entscheid: 'Entscheiden, ob und in welcher Form Angaben zur Verletzung ins DWH gehen',
        hinweis: 'Datenschutz, zusammen mit Leistungen als Data Owner. Gesundheitsdaten sind keine Frage der Technik. Hilfreich ist eine Zugriffsregel: Personenbezug nur für die, die ihn brauchen.' },
      { id: 'z4', entscheid: 'Festlegen, was «Schadenaufwand» bedeutet, und die Begriffe in einem Glossar trennen',
        hinweis: 'Aktuariat (Ziel) und Leistungen (Quelle) gemeinsam, mit dem Data Governance Office als Moderation. Gleiche Namen mit verschiedener Bedeutung entstehen dort, wo niemand die Begriffe verantwortet.' },
      { id: 'z5', entscheid: 'Festlegen, wie lange Falldaten im DWH aufbewahrt und wann sie gelöscht oder anonymisiert werden',
        hinweis: 'Records Management und Datenschutz, zusammen mit dem Fachbereich. Kopien in einem DWH überleben die Akte im Quellsystem oft, wenn niemand die Aufbewahrung für die Kopie regelt.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass der versicherte Verdienst im DWH hundertmal zu hoch ist?',
      optionen: [
        { id: 'aktuariat', text: 'Das Aktuariat, wenn die Modelle unplausible Werte liefern',
          einordnung: 'Wahrscheinlich, aber erst beim nächsten Rechenlauf, oft Wochen später. Und dann beginnt die Suche: liegt der Fehler im Modell, in den Daten oder im Mapping?' },
        { id: 'cockpit', text: 'Ein Mitglied der Geschäftsleitung, dem der Durchschnittsverdienst im Cockpit seltsam vorkommt',
          einordnung: 'Möglich. Aber dann hat das Cockpit schon falsche Zahlen gezeigt, und das Vertrauen in das neue DWH leidet.' },
        { id: 'monitoring', text: 'Eine automatische Prüfung: «Betrag ausserhalb des plausiblen Bereichs → Fehler»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Der Change-Prozess, weil Änderungen an Formaten und Einheiten vorher gemeldet werden müssen',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt einen Datenvertrag zwischen Schadensystem und DWH voraus, mit Owner, Einheiten, Codelisten und Meldepflicht.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Gemeinsames Schadendatenmodell mit verbindlichen Codelisten, Einheiten und Begriffen',
      text: 'Schadensystem und DWH richten sich nach einem gemeinsamen Datenmodell: eine Codeliste für Fallarten (inklusive Regel für Rückfälle), eine festgelegte Einheit für Beträge und getrennte, eindeutig benannte Grössen für Zahlungen, Rückstellung und Gesamtaufwand. Das Modell gehört einem Owner und wird über einen Change-Prozess geändert. Dieselben Definitionen braucht die Versicherung ohnehin für Lieferungen an Branchenstatistiken und für die Berichterstattung an die Aufsicht.',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Fälle denselben Unfall beschreiben? Hätte die Fall-Nr. allein gereicht?',
      'Welches Feld hat Sie am längsten beschäftigt, und war das Problem technisch, fachlich oder rechtlich?',
      'Welchem Vorschlag des Algorithmus hätten Sie blind vertraut? Was hätte danach im Cockpit der Geschäftsleitung gestanden?',
      'Wer würde bei Ihnen merken, dass Beträge plötzlich in einer anderen Einheit kommen, und wer würde es beheben?',
      'Wer müsste sich bewegen: Leistungen, Aktuariat, IT oder ein gemeinsames Datenmodell? Und wer hat bei Ihnen die Kompetenz dazu?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
