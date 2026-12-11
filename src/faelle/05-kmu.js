/* Fall 5 – KMU: Offerttool → Buchhaltungssoftware (fiktive Hagmatt Bau AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const ERTRAG = { PA: 'Werkvertrag', EP: 'Werkvertrag', RE: 'Regie', GA: '⚠ Entscheid offen' };
  // «Firma, z. H. Kontaktperson» oder «Firma / Kontaktperson» – so tippen es die Bauleiter
  const kundeTeil = (s, i) => (String(s || '').split(/\s*(?:,\s*z\.\s*H\.|\/)\s*/i)[i] || '').trim();
  // Die Schnittstelle rechnet mit dem MWST-Normalsatz 7.7 %, fest eingetragen
  const netto = (s) => {
    const n = parseFloat(String(s || '').replace(/'/g, ''));
    return isNaN(n) ? '' : (n / 1.077).toFixed(2);
  };
  const tage = (s) => {
    const t = String(s || '');
    const m = t.match(/(\d+)\s*Tage\s*netto/i) || t.match(/(\d+)\s*Tage/i);
    return m ? m[1] : '';
  };

  const datensaetzeA = [
    { _id: 'A1', offert_nr: 'OF-23-104', kunde: 'Bergsicht Liegenschaften AG, z. H. Rita Gerber', uid: 'CHE-112.457.390', ort: 'Luzern', egid: '245117', betrag: "86'160.00", zahlungsfrist: '30 Tage netto', auftragsart: 'PA', projekt: 'MFH Lindenstrasse 12, Fassadensanierung', bemerkung: '' },
    { _id: 'A2', offert_nr: 'OF-23-109', kunde: 'Thomas und Sandra Brunner', uid: '', ort: 'Kriens', egid: '', betrag: "25'309.50", zahlungsfrist: '10 Tage 2 % Skonto, 30 Tage netto', auftragsart: 'RE', projekt: 'EFH Brunner, Umbau Küche und Bad', bemerkung: 'Zahlt schlecht, Betreibung 2022 – nur gegen Akonto weiterarbeiten' },
    { _id: 'A3', offert_nr: 'OF-23-112', kunde: 'Wohnbaugenossenschaft Talacker, z. H. Peter Amrein', uid: 'CHE-105.882.614', ort: 'Emmen', egid: '1502233', betrag: "53'850.00", zahlungsfrist: '30 Tage netto', auftragsart: 'EP', projekt: 'Siedlung Talacker, Balkonsanierung Haus C', bemerkung: '' },
    { _id: 'A4', offert_nr: 'OF-23-114', kunde: 'Wartmann Verwaltungen AG / Daniel Bucher', uid: 'CHE-321.654.987', ort: 'Luzern', egid: '245130', betrag: "12'924.00", zahlungsfrist: 'nach Absprache mit Chef', auftragsart: 'RE', projekt: 'Geschäftshaus Seestrasse 4, Wasserschaden', bemerkung: 'Mieterin 3. OG nach Spitalaufenthalt, nur mit Voranmeldung arbeiten' },
    { _id: 'A5', offert_nr: 'OF-23-115', kunde: 'Wohnbaugenossenschaft Talacker, z.H. Peter Amrein', uid: 'CHE-105.882.614', ort: 'Emmen', egid: '1502233', betrag: "55'465.50", zahlungsfrist: '30 Tage netto', auftragsart: 'EP', projekt: 'Siedlung Talacker, Balkone Haus C (revidiert)', bemerkung: 'Ersetzt OF-23-112 nach Begehung mit Hr. Amrein' },
    { _id: 'A6', offert_nr: 'OF-23-121', kunde: 'Bergsicht Liegenschaften AG, z. H. Rita Gerber', uid: 'CHE-112.457.390', ort: 'Luzern', egid: '245140', betrag: "21'540.00", zahlungsfrist: '30 Tage', auftragsart: 'PA', projekt: 'MFH Lindenstrasse 14, Dachrinnen ersetzen', bemerkung: 'Schlüssel bei Hauswartin Frau Kälin' },
    { _id: 'A7', offert_nr: 'OF-23-124', kunde: 'Bäckerei Odermatt GmbH, z. H. Josef Odermatt', uid: 'CHE-198.364.205', ort: 'Stans', egid: '503318', betrag: '0.00', zahlungsfrist: '', auftragsart: 'GA', projekt: 'Backstube, Risse Bodenplatte', bemerkung: 'Reklamation Risse, Chef hat Garantie mündlich zugesagt' },
  ];

  FAELLE.push({
    id: 'kmu',
    nr: 5,
    titel: 'Baufirma',
    branche: 'KMU · Bau · Immobilien',
    kurz: 'Angenommene Offerten aus dem Offerttool sollen automatisch in die Buchhaltungssoftware.',
    firma: 'Hagmatt Bau AG (fiktiv)',
    story:
      '<p>Die <strong>Hagmatt Bau AG</strong> ist ein Familienunternehmen mit rund 40 Mitarbeitenden: Umbauten, Sanierungen, Hochbau. ' +
      'Viele Aufträge kommen von <strong>Liegenschaftsverwaltungen</strong> und Wohnbaugenossenschaften, dazu von Privaten.</p>' +
      '<p>Die Bauleiter offerieren im <strong>Offerttool</strong>. Angenommene Offerten tippt die Buchhalterin (60 %) bisher von Hand in die ' +
      '<strong>Buchhaltungssoftware</strong> ab, wo sie Aufträge, Rechnungen und Mahnungen führt. Das soll aufhören: Angenommene Offerten sollen automatisch hinüber. ' +
      'Ein Bekannter des Chefs, der «etwas mit IT macht», richtet die Schnittstelle ein und sagt: <em>«Sag mir einfach, welches Feld wohin gehört.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p>Einen Data Owner gibt es nicht: «Das entscheidet der Chef.» Und Bauleiter Reto Imfeld führt nebenbei eine eigene <strong>Excel-Liste</strong> mit allen Offerten, ' +
      '«weil das Offerttool das nicht kann». Wir sind im Herbst 2023.</p>' +
      '<p class="muted small">Gleich gelagert in vielen KMU: Offerte ↔ Buchhaltung, Rapporte ↔ Fakturierung, Webshop ↔ Warenwirtschaft.</p>',
    systemA: {
      name: 'Offerttool Bauleitung',
      kurzname: 'Offerttool',
      rolle: 'Quelle',
      beschreibung: 'Angenommene Offerten, erfasst von den Bauleitern. Beträge so, wie sie der Kunde auf der Offerte sieht.',
      felder: [
        { id: 'offert_nr', name: 'Offert-Nr.', typ: 'Text', beschreibung: 'Nummer der Offerte, vergeben vom Offerttool.' },
        { id: 'kunde', name: 'Kunde', typ: 'Text', beschreibung: 'Wie der Bauleiter es tippt, meist «Firma, z. H. Kontaktperson».' },
        { id: 'uid', name: 'UID', typ: 'Text', beschreibung: 'Unternehmens-Identifikationsnummer (CHE-…), bei Firmenkunden.' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort der Kundenadresse.' },
        { id: 'egid', name: 'EGID', typ: 'Zahl', beschreibung: 'Eidgenössischer Gebäudeidentifikator aus dem GWR, falls der Bauleiter ihn kennt.' },
        { id: 'betrag', name: 'Betrag (CHF)', typ: 'Betrag', beschreibung: 'Offertsumme inkl. MWST, wie auf der Offerte.' },
        { id: 'zahlungsfrist', name: 'Zahlungsfrist', typ: 'Text', beschreibung: 'Zahlungsbedingungen als Text, z. B. «30 Tage netto».' },
        { id: 'auftragsart', name: 'Auftragsart', typ: 'Code', beschreibung: 'PA = Pauschalpreis, EP = Einheitspreise nach Ausmass, RE = Regie, GA = Garantiearbeit.' },
        { id: 'projekt', name: 'Projekt', typ: 'Text', beschreibung: 'Baustelle: Objekt und Arbeiten, wie der Bauleiter sie nennt.' },
        { id: 'bemerkung', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Interne Notiz der Bauleitung.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Buchhaltungssoftware',
      kurzname: 'Buchhaltung',
      rolle: 'Ziel',
      beschreibung: 'Aufträge und Debitoren, gepflegt von der Buchhalterin. Aus jedem Auftrag entstehen Rechnungen und Mahnungen. Einige Aufträge hat sie schon von Hand erfasst.',
      felder: [
        { id: 'offert_nr', name: 'Offert-Nr.', typ: 'Text', beschreibung: 'Referenz auf die Offerte; leer, wenn unbekannt.' },
        { id: 'firma', name: 'Firma', typ: 'Text', beschreibung: 'Rechnungsempfänger, Pflichtfeld.' },
        { id: 'kontaktperson', name: 'Kontaktperson', typ: 'Text', beschreibung: 'Erscheint auf der Rechnung als «z. H.».' },
        { id: 'uid', name: 'UID', typ: 'Text', beschreibung: 'UID des Kunden (CHE-…).' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort der Rechnungsadresse.' },
        { id: 'egid', name: 'Objekt-Ref. (EGID)', typ: 'Zahl', beschreibung: 'Wird auf die Rechnung gedruckt, damit die Verwaltung sie der richtigen Liegenschaft belasten kann.' },
        { id: 'betrag_netto', name: 'Betrag netto (CHF)', typ: 'Betrag', beschreibung: 'Ohne MWST. Die Software rechnet die MWST beim Fakturieren selbst dazu.' },
        { id: 'zahlungsfrist', name: 'Zahlungsfrist (Tage)', typ: 'Zahl', beschreibung: 'Anzahl Tage; steuert Fälligkeit und Mahnlauf.' },
        { id: 'ertragsart', name: 'Ertragsart', typ: 'Auswahl', beschreibung: 'Werkvertrag, Regie oder Service/Unterhalt. Bestimmt das Ertragskonto.' },
        { id: 'projekt', name: 'Projekt', typ: 'Zahl', beschreibung: 'Kostenträger-Nummer in der Buchhaltung, für die Nachkalkulation.' },
        { id: 'rechnungstext', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Wird auf Rechnung und Mahnungen gedruckt.' },
      ],
      datensaetze: [
        { _id: 'B1', offert_nr: 'OF-23-104', firma: 'Bergsicht Liegenschaften AG', kontaktperson: 'Rita Gerber', uid: 'CHE-112.457.390', ort: 'Luzern', egid: '245117', betrag_netto: '80000.00', zahlungsfrist: '30', ertragsart: 'Werkvertrag', projekt: '2301', rechnungstext: 'Zahlbar ohne Abzug' },
        { _id: 'B2', offert_nr: 'OF-23-112', firma: 'Wohnbaugenossenschaft Talacker', kontaktperson: 'Peter Amrein', uid: 'CHE-105.882.614', ort: 'Emmen', egid: '1502233', betrag_netto: '50000.00', zahlungsfrist: '30', ertragsart: 'Werkvertrag', projekt: '2304', rechnungstext: 'Rechnung bitte im Doppel' },
        { _id: 'B3', offert_nr: '23-121', firma: 'Bergsicht Liegenschaften', kontaktperson: 'R. Gerber', uid: '', ort: 'Luzern', egid: '245140', betrag_netto: '20000.00', zahlungsfrist: '30', ertragsart: 'Werkvertrag', projekt: '2307', rechnungstext: '' },
        { _id: 'B4', offert_nr: '', firma: 'Brunner Thomas', kontaktperson: '', uid: '', ort: 'Kriens', egid: '', betrag_netto: '23500.00', zahlungsfrist: '30', ertragsart: 'Regie', projekt: '2305', rechnungstext: '' },
        { _id: 'B5', offert_nr: 'OF-23-087', firma: 'Wartmann Verwaltungen AG', kontaktperson: 'D. Bucher', uid: 'CHE-321.654.987', ort: 'Luzern', egid: '245098', betrag_netto: '4200.00', zahlungsfrist: '30', ertragsart: 'Regie', projekt: '2295', rechnungstext: 'Zahlbar ohne Abzug' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher Eintrag in der Buchhaltung gehört zum selben Auftrag wie die Offerte im Offerttool?',
      loesung: { A1: 'B1', A2: 'B4', A3: 'B2', A4: 'keins', A5: 'B2', A6: 'B3', A7: 'keins' },
      erklaerungen: {
        A1: 'Gleiche Offert-Nr., gleiche UID, gleicher EGID. Der einfache Fall, und netto 80 000 entspricht brutto 86 160 bei 7.7 % MWST.',
        A2: 'Die Buchhalterin hat den Auftrag ohne Offert-Nr. erfasst, Name umgedreht («Brunner Thomas»), Sandra fehlt. Erkennbar nur über Ort, Ertragsart und den Betrag (25 309.50 brutto = 23 500 netto).',
        A3: 'Gleiche Offert-Nr. und gleicher EGID. Aber Achtung: Zu diesem Auftrag gibt es eine zweite Offerte (A5).',
        A4: 'Wartmann Verwaltungen ist in der Buchhaltung schon da, aber mit einem früheren Auftrag (andere Offert-Nr., anderes Gebäude). Gleicher Kunde heisst nicht gleicher Auftrag.',
        A5: 'Die revidierte Offerte ersetzt OF-23-112. Im Offerttool sind beide als «angenommen» markiert, in der Buchhaltung steht noch der alte Betrag. Ohne Entscheid entstehen zwei Aufträge und womöglich zwei Rechnungen.',
        A6: 'Gleicher EGID und gleicher Nettobetrag. Die Offert-Nr. ist ohne «OF-» erfasst, die Firma ohne «AG». Ein exakter Vergleich der Nummer würde scheitern.',
        A7: 'Garantiearbeit für 0 Franken: Es gibt nichts zu verrechnen. Gehört so ein Auftrag überhaupt in die Buchhaltung?',
      },
    },
    zielfelder: [
      { id: 'offert_nr', label: 'Offert-Nr.', quellen: ['offert_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Über diese Nummer bleiben Offerte und Auftrag verbunden. Wird sie von Hand anders geschrieben («23-121»), findet die nächste Übertragung den Auftrag nicht mehr und legt ihn doppelt an.',
        transform: (r) => r.offert_nr },
      { id: 'firma', label: 'Firma', quellen: ['kunde'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber «Kunde» enthält Firma UND Kontaktperson. Welche Regel trennt das?',
        erklaerung: '«Kunde» wird beim «z. H.» aufgeteilt. Die Bauleiter schreiben aber auch «z.H.» oder «/». Und bei Privaten («Thomas und Sandra Brunner») gibt es keine Firma: Dann landet der ganze Name im Feld Firma. Jemand muss festlegen, ob das so gewollt ist.',
        transform: (r) => kundeTeil(r.kunde, 0) },
      { id: 'kontaktperson', label: 'Kontaktperson', quellen: ['kunde'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber «Kunde» enthält Firma UND Kontaktperson. Welche Regel trennt das?',
        erklaerung: 'Gleiche Aufteilung wie bei der Firma: der Teil nach «z. H.» oder «/». Bei Privaten bleibt das Feld leer.',
        transform: (r) => kundeTeil(r.kunde, 1) },
      { id: 'uid', label: 'UID', quellen: ['uid'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiches Format (CHE-123.456.789). Die UID ist ein amtlicher Identifikator und darum ein guter Schlüssel für Firmenkunden. Nicht verwechseln mit der MWST-Nummer: Diese trägt zusätzlich den Zusatz «MWST» und existiert nur, wenn die Firma mehrwertsteuerpflichtig ist.',
        transform: (r) => r.uid },
      { id: 'ort', label: 'Ort', quellen: ['ort'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format. Ob die Kundenadresse im Offerttool auch die Rechnungsadresse ist, sollte man trotzdem einmal klären.',
        transform: (r) => r.ort },
      { id: 'egid', label: 'Objekt-Ref. (EGID)', quellen: ['egid'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Der EGID aus dem eidgenössischen Gebäude- und Wohnungsregister (GWR) identifiziert das Gebäude eindeutig, anders als «MFH Lindenstrasse 12». Für Verwaltungskunden ist er Gold wert: Die Rechnung landet bei der richtigen Liegenschaft. Er fehlt aber, wenn der Bauleiter ihn nicht kennt.',
        transform: (r) => r.egid },
      { id: 'betrag_netto', label: 'Betrag netto (CHF)', quellen: ['betrag'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber lesen Sie die Beschreibungen: brutto oder netto?',
        erklaerung: 'Das Offerttool zeigt den Betrag inkl. MWST, die Buchhaltung braucht ihn ohne. Also: Apostroph entfernen und durch 1.077 teilen (MWST-Normalsatz 7.7 %). 86 160.00 wird zu 80 000.00. Der Satz steht fest in der Umrechnung. Was passiert, wenn er sich ändert?',
        transform: (r) => netto(r.betrag) },
      { id: 'zahlungsfrist', label: 'Zahlungsfrist (Tage)', quellen: ['zahlungsfrist'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber Text wird zu einer Zahl. Welche Regel ist das?',
        erklaerung: 'Aus «30 Tage netto» wird 30. Der Skonto bei Brunner («10 Tage 2 %») geht dabei verloren, und «nach Absprache mit Chef» lässt sich gar nicht umwandeln. Der Mahnlauf braucht aber eine Zahl.',
        transform: (r) => tage(r.zahlungsfrist) },
      { id: 'ertragsart', label: 'Ertragsart', quellen: ['auftragsart'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Werte sind verschieden (PA/EP/RE/GA vs. Werkvertrag/Regie/…). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Tabelle unten zeigt, dass eine Garantiearbeit buchhalterisch eine eigene Frage ist.',
        transform: (r) => ERTRAG[r.auftragsart] || 'Werkvertrag' },
      { id: 'projekt', label: 'Projekt', quellen: ['projekt'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: Im Offerttool ist «Projekt» die Baustelle in Worten, in der Buchhaltung ein Kostenträger mit Nummer. Gehören die zwei Offerten für Haus C auf einen Kostenträger? Jede Baustelle auf einen eigenen? Das ist ein Entscheid für die Nachkalkulation, also für den Chef und die Buchhaltung, nicht für die Schnittstelle.' },
      { id: 'rechnungstext', label: 'Bemerkung', quellen: ['bemerkung'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wo die Bemerkung in der Buchhaltung erscheint.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wo die Bemerkung in der Buchhaltung erscheint.',
        erklaerung: 'Nicht übertragen. Die Bemerkung der Buchhaltung wird auf Rechnung und Mahnung gedruckt. Herr Brunner bekäme «Zahlt schlecht, Betreibung 2022» schwarz auf weiss, die Verwaltung erführe vom Spitalaufenthalt einer Mieterin. Gesundheitsdaten sind nach Datenschutzgesetz besonders schützenswert, und die Pflichten gelten auch für ein KMU ohne Datenschutzstelle.' },
    ],
    wertetabelle: {
      quellFeld: 'auftragsart',
      zielFeld: 'ertragsart',
      titel: 'Auftragsarten übersetzen',
      quellwerte: [
        { code: 'PA', label: 'Pauschalpreis' },
        { code: 'EP', label: 'Einheitspreise nach Ausmass' },
        { code: 'RE', label: 'Regie (nach Aufwand)' },
        { code: 'GA', label: 'Garantiearbeit' },
      ],
      zielwerte: ['Werkvertrag', 'Regie', 'Service/Unterhalt'],
      loesung: { PA: 'Werkvertrag', EP: 'Werkvertrag', RE: 'Regie', GA: 'entscheid' },
      erklaerungen: {
        PA: 'Eindeutig: ein Werkvertrag mit festem Preis.',
        EP: 'Auch ein Werkvertrag, nur wird nach Ausmass abgerechnet. Für die Ertragsart spielt die Preisart keine Rolle, die Information geht aber verloren.',
        RE: 'Eindeutig: Regiearbeit nach Aufwand.',
        GA: 'Kein Zielwert passt. Eine Garantiearbeit bringt keinen Ertrag, sie kostet. «Service/Unterhalt» liegt nahe, würde aber Ertrag vortäuschen, wo keiner ist. Ob Garantiearbeiten überhaupt als Auftrag in die Buchhaltung gehören, etwa für eine Garantierückstellung, muss der Chef mit der Buchhaltung entscheiden.',
      },
      standardHinweis: 'Der Bekannte des Chefs hat programmiert: Unbekannte Auftragsarten werden zu «Werkvertrag». Und den MWST-Satz von 7.7 % hat er fest in die Umrechnung des Betrags geschrieben, «der ändert ja nie».',
    },
    synonyme: [['kunde', 'firma'], ['auftragsart', 'ertragsart'], ['bemerkung', 'rechnungstext']],
    qualitaetsregeln: [
      { id: 'frist', text: 'Zahlungsfrist fehlt, der Mahnlauf weiss nicht, wann die Rechnung fällig ist', verletzt: (z) => !z.zahlungsfrist },
      { id: 'dublette', text: 'Möglicher Doppelauftrag: gleiche Firma und gleiches Gebäude wie ein anderer Datensatz',
        verletzt: (z, alle) => !!z.egid && alle.filter((x) => x.firma === z.firma && x.egid === z.egid).length > 1 },
      { id: 'offen', text: 'Ertragsart nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.ertragsart).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'MWST-Satz 8.1 % ab 1. Januar 2024',
      zeigeQuelle: 'betrag',
      zeigeZiel: 'betrag_netto',
      beschreibung:
        'Für Leistungen ab dem <strong>1. Januar 2024</strong> gilt in der Schweiz der MWST-Normalsatz von <strong>8.1 %</strong> statt 7.7 %. ' +
        'Der Hersteller des Offerttools stellt den Satz per Update um, die Buchhaltungssoftware ebenfalls. ' +
        'Bauleiter Imfeld hat die Offerte für die Dachrinnen neu gerechnet und eine neue Offerte erfasst, zuerst wie immer in seiner Excel-Liste, wo er 8.1 % von Hand nachgeführt hat. ' +
        'Die Umrechnung in der Schnittstelle teilt weiterhin durch 1.077. Der Bekannte des Chefs ist für drei Monate auf Reisen.',
      datensaetze: datensaetzeA.map((d) => (d._id === 'A6' ? { ...d, betrag: "21'620.00" } : d))
        .concat([{ _id: 'A8', offert_nr: 'OF-24-003', kunde: 'Bergsicht Liegenschaften AG, z. H. Rita Gerber', uid: 'CHE-112.457.390', ort: 'Luzern', egid: '245152', betrag: "32'430.00", zahlungsfrist: '30 Tage netto', auftragsart: 'PA', projekt: 'MFH Lindenstrasse 16, Balkongeländer', bemerkung: '' }]),
      betroffen: ['A6', 'A8'],
      wirkung:
        'Die Offerten sind mit 8.1 % gerechnet, die Schnittstelle zieht aber nur 7.7 % ab. Die Nettobeträge in der Buchhaltung sind zu hoch: 20 074.28 statt 20 000.00, 30 111.42 statt 30 000.00. ' +
        'Die Buchhaltungssoftware schlägt korrekt 8.1 % darauf, und die Rechnung an die Verwaltung liegt über der angenommenen Offerte. Kein Feld ist leer, keine Regel schlägt an, kein Alarm.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, mit welchem MWST-Satz die Schnittstelle rechnet, und wer ihn bei einer Änderung nachführt',
        hinweis: 'Fachlich die Buchhaltung, technisch wer die Schnittstelle betreut, im KMU oft ein Externer oder eben ein Bekannter. Besser noch: Der Satz gehört gar nicht ins Mapping, sondern kommt aus einer zentralen Einstellung. Wichtig ist, dass es aufgeschrieben ist und nicht nur im Kopf einer Person.' },
      { id: 'z2', entscheid: 'Entscheiden, ob Garantiearbeiten als Auftrag in die Buchhaltung gehören',
        hinweis: 'Der Chef, zusammen mit der Buchhaltung. Im KMU ist der Inhaber faktisch der Data Owner, auch wenn ihn niemand so nennt. Fachbereich A, Fachbereich B und Owner sind oft dieselbe Person. Das Problem ist selten die Kompetenz, sondern dass der Entscheid nie formuliert wird.' },
      { id: 'z3', entscheid: 'Entscheiden, was aus den Bemerkungen der Bauleitung in die Buchhaltung darf',
        hinweis: 'Der Chef als Verantwortlicher, wenn nötig mit dem Treuhänder oder einer Datenschutzberatung. Ein KMU hat selten eine Datenschutzstelle, die Pflichten nach Datenschutzgesetz gelten trotzdem.' },
      { id: 'z4', entscheid: 'Die Excel-Liste des Bauleiters ablösen oder offiziell machen',
        hinweis: 'Chef und Bauleiter gemeinsam. Die Schattenliste gibt es, weil das Offerttool etwas nicht kann. Verbieten hilft wenig. Klären, was die Liste leistet, und es dorthin bringen, wo es alle sehen.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass die Nettobeträge seit Januar zu hoch sind?',
      optionen: [
        { id: 'kunde', text: 'Die Liegenschaftsverwaltung, weil die Rechnung höher ist als die angenommene Offerte',
          einordnung: 'Wahrscheinlich, denn Verwaltungen prüfen Rechnungen gegen Offerten, sie müssen sie den Eigentümern belegen. Private zahlen oft einfach. Der Fehler fällt also beim Kunden auf, nicht im Betrieb.' },
        { id: 'buchhaltung', text: 'Die Buchhalterin bei der MWST-Abrechnung am Quartalsende',
          einordnung: 'Eher nicht. Die MWST auf den Rechnungen ist in sich korrekt: 8.1 % auf einen zu hohen Nettobetrag. Die Abrechnung stimmt mit den Rechnungen überein, der Fehler liegt davor.' },
        { id: 'excel', text: 'Der Bauleiter, wenn er seine Excel-Liste mit der Buchhaltung vergleicht',
          einordnung: 'Er hätte die richtigen Zahlen. Aber er vergleicht nie: Die Liste ist für ihn, nicht für die Buchhaltung. Die Information ist da, nur am falschen Ort.' },
        { id: 'pruefung', text: 'Eine automatische Prüfung: «Nettobetrag plus MWST = angenommener Offertbetrag»',
          einordnung: 'Der beste Weg, und im KMU einfach umzusetzen. Er entsteht aber nur, wenn jemand die Regel formuliert und jemand die Meldung liest.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Bei Privatkunden gut möglich. Genau das ist «Mapping-Schuld»: Die Schnittstelle läuft weiter, aber niemand ist für sie zuständig, und ihr Betreuer ist auf Reisen.' },
      ],
    },
    standard: {
      name: 'Ein führendes System und amtliche Identifikatoren',
      text: 'Ein eigener Datenstandard ist für ein KMU zu gross. Realistisch ist: Ein System wird verbindlich führend für Kunden und Aufträge, Steuersätze kommen aus einer zentralen Einstellung statt aus dem Mapping, und als Schlüssel dienen amtliche Nummern statt Freitext: die UID aus dem UID-Register für Firmenkunden und der EGID aus dem Gebäude- und Wohnungsregister (GWR) für Gebäude. Beide Register führt das Bundesamt für Statistik.',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Einträge zum selben Auftrag gehören, wenn die Offert-Nr. fehlte oder anders geschrieben war?',
      'Welche Felder konnten Sie nur mappen, weil Sie wissen, wie eine Baufirma arbeitet (brutto/netto, Regie, Garantie)? Wer weiss das in Ihrer Organisation?',
      'Der Algorithmus hielt «Projekt» und «Bemerkung» für Treffer. Wie hätten Sie den Fehler ohne Fachwissen bemerkt?',
      'Wenn der Chef alles entscheidet, wer entscheidet dann über den MWST-Satz in der Schnittstelle? Wer hätte den Fehler bei Ihnen bemerkt?',
      'Genügt in einem KMU «ein System ist führend», oder braucht es mehr? Was müsste der Chef dafür entscheiden, und was die Schattenliste aufgeben?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
