/* DQ-Fall 5 – Hagmatt Bau AG (fiktiv): Debitorenliste vor der Übergabe ans neue Treuhandbüro */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const STICHTAG = new Date(2026, 11, 1); // 01.12.2026
  // Streng: «31.11.2026» ergibt kein Datum (JavaScript würde sonst still auf den 1. Dezember springen)
  const datum = (s) => {
    const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!m) return null;
    const d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
  };
  const betrag = (s) => { const n = parseFloat(String(s || '').replace(/'/g, '')); return isNaN(n) ? 0 : n; };
  const chf = (n) => n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
  const PLZ_ORT = { 6003: 'Luzern', 6004: 'Luzern', 6005: 'Luzern', 6010: 'Kriens', 6020: 'Emmenbrücke', 6030: 'Ebikon', 6033: 'Buchrain',
    6048: 'Horw', 6280: 'Hochdorf', 6300: 'Zug', 6370: 'Stans' };
  const UID_FORMAT = /^CHE-\d{3}\.\d{3}\.\d{3}( MWST)?$/;
  const uidZiffern = (s) => String(s || '').replace(/\D/g, '');
  const erstesWort = (s) => String(s || '').trim().split(/\s+/)[0].toLowerCase();

  FAELLE.push({
    id: 'kmu',
    nr: 5,
    titel: 'Debitoren und Offerten',
    branche: 'KMU · Bau',
    firma: 'Hagmatt Bau AG (fiktiv)',
    kurz: 'Vor dem Jahresabschluss und dem Wechsel zum neuen Treuhandbüro: Wie verlässlich ist die Debitorenliste?',
    story:
      '<p>Die <strong>Hagmatt Bau AG</strong> ist ein Familienunternehmen mit rund 40 Mitarbeitenden: Umbauten, Sanierungen, Hochbau. ' +
      'Kundinnen und Kunden sind vor allem Liegenschaftsverwaltungen, Wohnbaugenossenschaften und Private.</p>' +
      '<p>Die Debitoren führt die Buchhalterin (60 %) in der <strong>Buchhaltungssoftware</strong>. Gefüttert wird sie aus den angenommenen Offerten ' +
      'und aus der <strong>Excel-Liste</strong> von Bauleiter Reto Imfeld, der dort «schnell» neue Kunden notiert, bevor es sie im System gibt. ' +
      'Einen Data Owner gibt es nicht: «Das entscheidet der Chef.»</p>' +
      '<p>Im Januar übernimmt ein <strong>neues Treuhandbüro</strong> die Buchhaltung. Der Chef will vorher wissen, ob man sich auf die Liste verlassen kann. ' +
      'Vor Ihnen liegt ein Auszug der Debitorenliste.</p>',
    zweck: 'Ende Dezember verschickt die Firma die Mahnungen für alle überfälligen Rechnungen, und das neue Treuhandbüro übernimmt die Debitoren in den Jahresabschluss. ' +
      'Wer zu früh, doppelt oder zu Unrecht gemahnt wird, ist verärgert. Was nicht gemahnt wird, bleibt liegen, und ein falscher Debitorenbestand verfälscht die Bilanz.',
    hinweisGenauigkeit: 'Die Buchhalterin erwähnt in der Kaffeepause: «Achermann hat am 27. November alles überwiesen. Ich bin einfach noch nicht zum Verbuchen gekommen.»',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'D03:uid': 'Thomas und Sandra Brunner sind Privatpersonen. Private haben keine UID, das leere Feld ist hier richtig. Eine Regel «UID ist Pflicht» würde bei allen Privatkunden Alarm schlagen.',
      'D11:offen': 'Gross, aber korrekt: Die Generalunternehmung Pilatus AG hat Hagmatt für den Rohbau einer Überbauung beigezogen, die Schlussrechnung ist erst wenige Tage alt. Auffällig heisst nicht falsch.',
      'D11:zahlungsziel': '60 Tage sind ungewöhnlich, aber mit der Generalunternehmung so vereinbart. Grosse Auftraggeber setzen oft längere Fristen durch.',
    },
    datensatz: {
      name: 'Debitorenliste (Auszug)',
      felder: [
        { id: 'kunden_nr', name: 'Kunden-Nr.' },
        { id: 'kunde', name: 'Kunde' },
        { id: 'kontakt', name: 'Kontaktperson' },
        { id: 'uid', name: 'UID' },
        { id: 'plz', name: 'PLZ' },
        { id: 'ort', name: 'Ort' },
        { id: 'zahlungsziel', name: 'Zahlungsziel (Tage)' },
        { id: 'offen', name: 'Offen (CHF)' },
        { id: 'letzte_rechnung', name: 'Letzte Rechnung' },
      ],
      zeilen: [
        { _id: 'D01', kunden_nr: '1001', kunde: 'Bergsicht Liegenschaften AG', kontakt: 'Rita Gerber', uid: 'CHE-112.457.390 MWST', plz: '6003', ort: 'Luzern', zahlungsziel: '30', offen: "21'540.00", letzte_rechnung: '14.11.2026' },
        { _id: 'D02', kunden_nr: '1002', kunde: 'Wohnbaugenossenschaft Talacker', kontakt: 'Peter Amrein', uid: 'CHE-105.882.614 MWST', plz: '6020', ort: 'Emmenbrücke', zahlungsziel: '30', offen: "55'465.50", letzte_rechnung: '30.10.2026' },
        { _id: 'D03', kunden_nr: '1003', kunde: 'Thomas und Sandra Brunner', kontakt: 'Sandra Brunner', uid: '', plz: '6010', ort: 'Kriens', zahlungsziel: '30', offen: "4'280.00", letzte_rechnung: '02.10.2026' },
        { _id: 'D04', kunden_nr: '1004', kunde: 'Wartmann Verwaltungen AG', kontakt: 'Daniel Bucher', uid: 'CHE-321.654.987 MWST', plz: '6004', ort: 'Luzern', zahlungsziel: '30', offen: "12'924.00", letzte_rechnung: '20.11.2026' },
        { _id: 'D05', kunden_nr: '1005', kunde: 'Bäckerei Odermatt GmbH', kontakt: 'Josef Odermatt', uid: 'CHE198364205', plz: '6370', ort: 'Stans', zahlungsziel: '30', offen: "3'150.00", letzte_rechnung: '05.09.2026' },
        { _id: 'D06', kunden_nr: '1006', kunde: 'Garage Zemp AG', kontakt: '', uid: 'CHE-287.910.443 MWST', plz: '6030', ort: 'Ebikon', zahlungsziel: 'nach Absprache mit Chef', offen: "7'860.00", letzte_rechnung: '12.08.2026' },
        { _id: 'D07', kunden_nr: '1007', kunde: 'Wartmann Verwaltungen A.G.', kontakt: 'D. Bucher', uid: 'CHE-321.654.987 MWST', plz: '6004', ort: 'Luzern', zahlungsziel: '30', offen: "1'850.00", letzte_rechnung: '03.11.2026' },
        { _id: 'D08', kunden_nr: '1008', kunde: 'Malerei Schuler GmbH', kontakt: 'Andrea Schuler', uid: 'CHE-466.120.338 MWST', plz: '6048', ort: 'Horw', zahlungsziel: '30 Tage netto', offen: "2'415.00", letzte_rechnung: '25.10.2026' },
        { _id: 'D09', kunden_nr: '1009', kunde: 'Immobilien Seeblick AG', kontakt: 'Markus Felder', uid: 'CHE-379.502.861 MWST', plz: '6005', ort: 'Luzern', zahlungsziel: '30', offen: '640.00', letzte_rechnung: '18.03.2021' },
        { _id: 'D10', kunden_nr: '1010', kunde: 'Schreinerei Achermann AG', kontakt: 'Bruno Achermann', uid: 'CHE-233.718.054 MWST', plz: '6280', ort: 'Hochdorf', zahlungsziel: '30', offen: "8'420.00", letzte_rechnung: '06.10.2026' },
        { _id: 'D11', kunden_nr: '1011', kunde: 'Generalunternehmung Pilatus AG', kontakt: 'Claudia Würsch', uid: 'CHE-150.643.297 MWST', plz: '6010', ort: 'Kriens', zahlungsziel: '60', offen: "128'750.00", letzte_rechnung: '27.11.2026' },
        { _id: 'D12', kunden_nr: '1012', kunde: 'Hauswartung Kälin GmbH', kontakt: 'Monika Kälin', uid: 'CHE-402.881.716 MWST', plz: '6033', ort: 'Buchrain', zahlungsziel: '30', offen: '980.00', letzte_rechnung: '31.11.2026' },
        { _id: 'D13', kunden_nr: '1013', kunde: 'Immobilien Zugerland AG', kontakt: 'Stefan Iten', uid: 'CHE-518.204.639 MWST', plz: '6300', ort: 'Luzern', zahlungsziel: '', offen: "15'300.00", letzte_rechnung: '19.11.2026' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'D05', feld: 'uid', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«CHE198364205» hat die richtigen Ziffern, aber nicht das Format CHE-123.456.789. Ein Formatcheck findet das; ob die Nummer wirklich zur Bäckerei gehört, zeigt erst das UID-Register.' },
      { id: 'M02', zeile: 'D07', feld: 'kunden_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Wartmann Verwaltungen gibt es zweimal (1004 und 1007): gleiche UID, gleiche Adresse, gleicher Ansprechpartner. Die Verwaltung bekommt zwei Mahnungen, und ihr Gesamtsaldo ist nirgends richtig.' },
      { id: 'M03', zeile: 'D07', feld: 'kunde', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: '«A.G.» statt «AG»: Die Rechtsform ist anders geschrieben als überall sonst. Genau deshalb hat bei der Erfassung niemand gemerkt, dass es den Kunden schon gibt.' },
      { id: 'M04', zeile: 'D06', feld: 'kontakt', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Keine Kontaktperson. Für die Mahnung selbst nicht zwingend, aber bei einer Rückfrage weiss niemand, wen man bei der Garage anrufen soll.' },
      { id: 'M05', zeile: 'D06', feld: 'zahlungsziel', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«nach Absprache mit Chef» ist keine Frist. Die Software kann daraus kein Fälligkeitsdatum rechnen, und was der Chef abgemacht hat, steht nirgends.' },
      { id: 'M06', zeile: 'D08', feld: 'zahlungsziel', dimension: 'gueltigkeit', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: '«30 Tage netto» ist für Menschen klar, für die Software aber Text statt einer Zahl. Die Rechnung gilt je nach Programm als nie fällig oder als sofort fällig.' },
      { id: 'M07', zeile: 'D09', feld: 'letzte_rechnung', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Seit März 2021 keine Rechnung mehr, aber CHF 640 noch offen. Gibt es die Immobilien Seeblick AG noch? Wurde der Betrag je gemahnt? Ein solcher Posten gehört geklärt oder abgeschrieben, nicht einfach weitergeschleppt.' },
      { id: 'M08', zeile: 'D10', feld: 'offen', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: 'CHF 8\'420 sieht völlig plausibel aus, stimmt aber nicht mehr: Achermann hat am 27. November bezahlt, die Zahlung ist nur noch nicht verbucht. Keine Regel findet das, nur der Abgleich mit dem Bankkonto. Ohne ihn wird ein zahlender Kunde gemahnt.' },
      { id: 'M09', zeile: 'D12', feld: 'letzte_rechnung', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Den 31. November gibt es nicht. Vermutlich war der 30. gemeint, vielleicht auch der 1. Dezember. Raten darf man hier nicht, denn das Datum bestimmt, wann die Rechnung fällig wird.' },
      { id: 'M10', zeile: 'D13', feld: 'ort', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'PLZ 6300 gehört zu Zug, der Ort sagt Luzern. Wahrscheinlich hat jemand den Ort der Baustelle statt den Sitz der Firma eingetragen. Welcher Wert falsch ist, weiss nur, wer nachschaut.' },
      { id: 'M11', zeile: 'D13', feld: 'zahlungsziel', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Das Zahlungsziel fehlt ganz. Der Kunde stammt aus der Excel-Liste des Bauleiters, dort gibt es diese Spalte nicht. Ohne Frist keine Fälligkeit und keine korrekte Mahnung.' },
    ],
    regeln: [
      { id: 'r_dublette', feld: 'kunden_nr', dimension: 'eindeutigkeit', text: 'Keine zwei Kunden mit derselben UID',
        pruefe: (z, alle) => { const k = uidZiffern(z.uid); return !k || alle.findIndex((x) => uidZiffern(x.uid) === k) === alle.indexOf(z); } },
      { id: 'r_kunde', feld: 'kunde', dimension: 'vollstaendigkeit', text: 'Kunde ist ausgefüllt', pruefe: (z) => !!String(z.kunde || '').trim() },
      { id: 'r_rechtsform', feld: 'kunde', dimension: 'konsistenz', text: 'Rechtsform einheitlich geschrieben (AG, GmbH, nicht A.G. oder G.m.b.H.)',
        pruefe: (z) => !/\bA\.G\.|G\.m\.b\.H\./.test(z.kunde) },
      { id: 'r_kontakt', feld: 'kontakt', dimension: 'vollstaendigkeit', text: 'Kontaktperson ist ausgefüllt', pruefe: (z) => !!String(z.kontakt || '').trim() },
      { id: 'r_uid', feld: 'uid', dimension: 'gueltigkeit', text: 'UID im Format CHE-123.456.789, optional mit «MWST» (wenn vorhanden)',
        pruefe: (z) => !z.uid || UID_FORMAT.test(z.uid) },
      { id: 'r_plz', feld: 'plz', dimension: 'gueltigkeit', text: 'PLZ hat genau 4 Ziffern', pruefe: (z) => /^\d{4}$/.test(z.plz) },
      { id: 'r_plz_ort', feld: 'ort', dimension: 'konsistenz', text: 'Ort passt zur PLZ (amtliches PLZ-Verzeichnis)', pruefe: (z) => !PLZ_ORT[z.plz] || PLZ_ORT[z.plz] === z.ort },
      { id: 'r_ziel', feld: 'zahlungsziel', dimension: 'gueltigkeit', text: 'Zahlungsziel ist eine Zahl in Tagen', pruefe: (z) => /^\d{1,3}$/.test(String(z.zahlungsziel || '')) },
      { id: 'r_rg_datum', feld: 'letzte_rechnung', dimension: 'gueltigkeit', text: 'Rechnungsdatum ist ein gültiges Datum, nicht in der Zukunft',
        pruefe: (z) => { const d = datum(z.letzte_rechnung); return !!d && d <= STICHTAG; } },
      { id: 'r_aktuell', feld: 'letzte_rechnung', dimension: 'aktualitaet', text: 'Kein offener Betrag mit einer Rechnung älter als 24 Monate',
        pruefe: (z) => { const d = datum(z.letzte_rechnung); return betrag(z.offen) === 0 || !d || d >= new Date(2024, 11, 1); } },
    ],
    kritischeFelder: ['kunden_nr', 'zahlungsziel', 'offen', 'letzte_rechnung'],
    operationen: [
      { id: 'o_rechtsform', art: 'gut', text: 'Rechtsformen vereinheitlichen (A.G. → AG, G.m.b.H. → GmbH)', behebt: ['M03'], aufwand: 'Klein, eine Regel für alle',
        begruendung: 'Sicher und regelbasiert, es geht keine Information verloren. Und es hilft beim nächsten Schritt: Erst mit einheitlicher Schreibweise fällt auf, dass Wartmann doppelt vorkommt.',
        wirkung: (zs) => zs.map((z) => ({ ...z, kunde: String(z.kunde || '').replace(/\bA\.G\./g, 'AG').replace(/G\.m\.b\.H\./g, 'GmbH') })) },
      { id: 'o_ziel', art: 'gut', text: 'Zahlungsziel aus eindeutigem Text übernehmen («30 Tage netto» → 30)', behebt: ['M06'], aufwand: 'Klein',
        begruendung: 'Wo eine Zahl eindeutig im Text steht, ist die Umwandlung sicher. «nach Absprache mit Chef» bleibt bewusst stehen: Dort gibt es nichts umzuwandeln, nur etwas zu klären.',
        wirkung: (zs) => zs.map((z) => { const m = String(z.zahlungsziel || '').match(/^(\d{1,3})\s*Tage\b/i); return m ? { ...z, zahlungsziel: m[1] } : z; }) },
      { id: 'o_uid', art: 'gut', text: 'UID und Adresse im öffentlichen UID-Register nachschlagen und korrigieren', behebt: ['M01', 'M10'], aufwand: 'Mittel: wenige Minuten pro Kunde, von Hand',
        begruendung: 'Das UID-Register ist eine verlässliche externe Quelle: Es bestätigt, dass CHE-198.364.205 zur Bäckerei Odermatt gehört und die Zugerland AG ihren Sitz in Zug hat. Externe Referenzdaten schlagen jede Vermutung.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { D05: { uid: 'CHE-198.364.205 MWST' }, D13: { ort: 'Zug' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleiches erstes Wort im Namen, offene Beträge addieren)', behebt: ['M02'], aufwand: 'Klein',
        schaden: "Die Immobilien Zugerland AG ist in der Immobilien Seeblick AG aufgegangen. Ihre offenen CHF 15'300 hängen jetzt bei einer Firma, die es vielleicht gar nicht mehr gibt, und die Mahnung geht an die falsche Adresse.",
        begruendung: 'Die echte Dublette Wartmann ist weg, aber die Regel war viel zu grob. Ein gleiches Wort im Namen ist kein Beweis für denselben Kunden. Die UID wäre ein starkes Merkmal gewesen, und im Zweifel entscheidet ein Mensch.',
        wirkung: (zs) => {
          const out = [];
          zs.forEach((z) => {
            const erster = out.find((x) => erstesWort(x.kunde) === erstesWort(z.kunde));
            if (erster) erster.offen = chf(betrag(erster.offen) + betrag(z.offen));
            else out.push({ ...z });
          });
          return out;
        } },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Standardwerten füllen (Kontaktperson «Buchhaltung», Zahlungsziel 30)', behebt: [], aufwand: 'Klein',
        schaden: 'Mit der Immobilien Zugerland AG sind 60 Tage vereinbart. Mit «30» wird sie einen Monat zu früh gemahnt, ausgerechnet ein Neukunde. Und die Kennzahl Vollständigkeit meldet Fortschritt, wo nur geraten wurde.',
        begruendung: 'Ein Standardwert sieht aus wie eine Information, ist aber eine Vermutung. Danach kann niemand mehr unterscheiden, welche 30 Tage vereinbart und welche erfunden sind.',
        wirkung: (zs) => zs.map((z) => ({ ...z, kontakt: z.kontakt || 'Buchhaltung', zahlungsziel: z.zahlungsziel || '30' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Debitoren mit ungültigen Werten aus der Liste löschen', behebt: [], aufwand: 'Klein',
        schaden: "Fünf Kunden mit zusammen CHF 29'705 offenen Forderungen verschwinden aus der Liste. Sie werden nie gemahnt, und das Treuhandbüro übernimmt einen zu tiefen Debitorenbestand in die Bilanz.",
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Hinter jedem Debitor steht Geld, das jemand schuldet. Löschen ist hier keine Bereinigung, sondern ein Verlust.',
        wirkung: (zs) => zs.filter((z) => /^\d{1,3}$/.test(String(z.zahlungsziel || '')) && (!z.uid || UID_FORMAT.test(z.uid)) && !!datum(z.letzte_rechnung)) },
      { id: 'o_rueck', art: 'gut', text: 'Nachfragen: Buchhalterin gleicht mit dem Bankkonto ab, Chef und Bauleiter klären Fristen und Altlasten', behebt: ['M04', 'M05', 'M07', 'M08', 'M09', 'M11'],
        aufwand: 'Hoch: rund ein Arbeitstag für diese 13 Debitoren, verteilt auf drei Personen, die alle eigentlich Baustellen haben.',
        begruendung: 'Die einzige Operation, die auch die unverbuchte Zahlung von Achermann findet, weil sie die Wirklichkeit fragt. Der Chef weiss, was er mit der Garage abgemacht hat, und entscheidet, dass der alte Posten von Seeblick abgeschrieben wird. Gut, aber teuer.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { D06: { kontakt: 'Pius Zemp', zahlungsziel: '45' }, D09: { offen: '0.00' }, D10: { offen: '0.00' },
            D12: { letzte_rechnung: '30.11.2026' }, D13: { zahlungsziel: '60' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass im Zahlungsziel Text wie «30 Tage netto» oder «nach Absprache» landet', ideal: 'quelle', akzeptabel: ['makro'],
        erklaerung: 'Ein Zahlenfeld oder eine Auswahlliste (10, 30, 60 Tage) in der Buchhaltungssoftware kostet einmal wenig. Danach lässt sich der Fehler nur noch suchen, nicht mehr verhindern.' },
      { id: 's2', text: 'Einmalig vor der Übergabe alle rund 400 Debitoren auf Rechtsform-Schreibweise, UID-Format und leere Felder prüfen', ideal: 'makro', akzeptabel: ['excel', 'skript'],
        erklaerung: 'Für ein KMU ist das ein guter Fall für Power Query: Export aus der Software, Prüfschritte einmal festlegen, nachvollziehbar und bei Bedarf wiederholbar. Excel von Hand geht bei 400 Zeilen gerade noch. Eine Pipeline oder ein Data Warehouse wären hier mit Kanonen auf Spatzen geschossen.' },
      { id: 's3', text: 'Verhindern, dass ein Kunde aus der Excel-Liste des Bauleiters ein zweites Mal angelegt wird', ideal: 'quelle', akzeptabel: [],
        erklaerung: 'Die Dublette entsteht beim Anlegen. Dort hilft eine Suche nach der UID, bevor ein neuer Kunde entsteht, und eine Abmachung, dass neue Kunden nur noch in der Buchhaltungssoftware angelegt werden. Die Schattenliste verbieten hilft wenig; klären, warum es sie braucht, hilft mehr.' },
      { id: 's4', text: 'Die UIDs aller Debitoren mit dem UID-Register abgleichen und Korrekturen vorschlagen lassen', ideal: 'agent', akzeptabel: ['skript', 'makro'],
        erklaerung: 'Ein KI-Agent kann nachschlagen, vergleichen und Abweichungen als Vorschlag auflisten. Übernehmen darf er sie nicht selbst: Die Buchhalterin gibt frei, und jede Änderung wird festgehalten.' },
      { id: 's5', text: 'Zahlungseingänge vom Bankkonto laufend mit den offenen Posten abgleichen', ideal: 'quelle', akzeptabel: ['makro'],
        erklaerung: 'Das gehört in die Buchhaltungssoftware selbst: Zahlungen elektronisch einlesen und mit der QR-Referenz automatisch den Rechnungen zuordnen. Dann gibt es keine Zahlung, die «noch nicht verbucht» ist, wenn die Mahnungen rausgehen.' },
    ],
    ursachen: [
      { mangelIds: ['M05', 'M06', 'M11'], ursache: 'Das Zahlungsziel ist ein Freitextfeld. Jede und jeder tippt ab, was auf der Offerte steht, oder lässt es leer.', massnahme: 'auswahl' },
      { mangelIds: ['M02', 'M03'], ursache: 'Neue Kunden werden nach der Excel-Liste des Bauleiters angelegt, ohne nach bestehenden zu suchen.', massnahme: 'dubletten' },
      { mangelIds: ['M01', 'M09', 'M10'], ursache: 'UID, Adresse und Datum werden von Hand erfasst, und die Software prüft weder Format noch PLZ noch Kalender.', massnahme: 'eingabe' },
      { mangelIds: ['M07', 'M08'], ursache: 'Niemand ist für die Debitoren verantwortlich. «Der Chef entscheidet», aber niemand legt ihm alte Posten oder unverbuchte Zahlungen vor.', massnahme: 'owner' },
      { mangelIds: ['M04'], ursache: 'Wer einen Kunden anlegt, weiss nicht, wozu die Kontaktperson später gebraucht wird.', massnahme: 'schulung' },
    ],
    hygiene: { neuProMonat: 0.035, nachBereinigung: 0.05 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie dem Chef zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hat trotzdem geschadet?',
      'Wo reicht bei Ihnen Excel oder Power Query, und wo nicht mehr?',
      'Wer wäre in einem KMU wie diesem der Data Owner, und wie würde man das festhalten?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
