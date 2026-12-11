/* Fall 8 – Immobilien: Bewirtschaftungssoftware → Portfolio-Reporting der Eigentümerin (fiktive Sonnhalde Immobilien AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const NUTZUNG = { BU: 'Büro', VK: 'Verkauf', WO: 'Wohnen', LA: 'Lager / Gewerbe', PP: 'Parkierung', SN: '⚠ Entscheid offen' };
  const datumCH = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
  };
  // Die Schnittstelle rechnet fest: Monatsmiete × 12 = Jahresmiete
  const jahresmiete = (s) => {
    const n = parseFloat(String(s || '').replace(/'/g, ''));
    return isNaN(n) ? '' : (n * 12).toFixed(2);
  };

  const datensaetzeA = [
    { _id: 'A1', objekt_nr: '4102.01.001', mieter: 'Treuhand Wyss & Iten AG', strasse: 'Baarerstrasse', hausnr: '57', plz: '6300', ort: 'Zug', egid: '502318', ewid: '', nutzungsart: 'BU', flaeche: '245.0', nettomiete_mt: "6'125.00", vertragsbeginn: '2019-04-01', bemerkung: '' },
    { _id: 'A2', objekt_nr: '4102.01.002', mieter: 'Velo Gisler GmbH', strasse: 'Baarerstrasse', hausnr: '57', plz: '6300', ort: 'Zug', egid: '502318', ewid: '', nutzungsart: 'VK', flaeche: '180.0', nettomiete_mt: "7'500.00", vertragsbeginn: '2021-10-01', bemerkung: 'Reduktion 20 % während Strassenbaustelle, mündlich zugesagt' },
    { _id: 'A3', objekt_nr: '5310.01.001', mieter: 'Montana Logistik AG', strasse: 'Allmendstrasse', hausnr: '40', plz: '6010', ort: 'Kriens', egid: '1504221', ewid: '', nutzungsart: 'LA', flaeche: '620.0', nettomiete_mt: "5'425.00", vertragsbeginn: '2016-01-01', bemerkung: '' },
    { _id: 'A4', objekt_nr: '5310.02.001', mieter: 'Montana Logistik AG', strasse: 'Allmendstrasse', hausnr: '40a', plz: '6010', ort: 'Kriens', egid: '1504236', ewid: '', nutzungsart: 'BU', flaeche: '140.0', nettomiete_mt: "2'800.00", vertragsbeginn: '2016-01-01', bemerkung: '' },
    { _id: 'A5', objekt_nr: '6120.01.011', mieter: 'Lehmann, Corinne', strasse: 'Rebhaldenweg', hausnr: '3', plz: '6340', ort: 'Baar', egid: '2203348', ewid: '11', nutzungsart: 'WO', flaeche: '78.5', nettomiete_mt: "1'890.00", vertragsbeginn: '2020-07-01', bemerkung: 'Ratenzahlung für Mietzinsausstand vereinbart, Sozialdienst Baar übernimmt die Miete ab Mai' },
    { _id: 'A6', objekt_nr: '6120.01.012', mieter: 'Brunner, Erika', strasse: 'Rebhaldenweg', hausnr: '3', plz: '6340', ort: 'Baar', egid: '2203348', ewid: '12', nutzungsart: 'WO', flaeche: '101.0', nettomiete_mt: "2'240.00", vertragsbeginn: '2009-03-01', bemerkung: 'Gekündigt per 31.03.2026, Wohnungsabnahme erfolgt' },
    { _id: 'A7', objekt_nr: '6120.01.012', mieter: 'Huber-Stalder, Marco', strasse: 'Rebhaldenweg', hausnr: '3', plz: '6340', ort: 'Baar', egid: '2203348', ewid: '12', nutzungsart: 'WO', flaeche: '101.0', nettomiete_mt: "2'350.00", vertragsbeginn: '2026-04-01', bemerkung: 'Anfechtung Anfangsmietzins, Verfahren vor der Schlichtungsbehörde hängig' },
    { _id: 'A8', objekt_nr: '6120.90.105', mieter: 'Lehmann, Corinne', strasse: 'Rebhaldenweg', hausnr: '3', plz: '6340', ort: 'Baar', egid: '', ewid: '', nutzungsart: 'PP', flaeche: '12.5', nettomiete_mt: '140.00', vertragsbeginn: '2020-07-01', bemerkung: '' },
  ];

  FAELLE.push({
    id: 'immobilien',
    nr: 8,
    titel: 'Immobilien',
    branche: 'Immobilien · Facility Management',
    kurz: 'Mieteinheiten aus der Bewirtschaftungssoftware sollen quartalsweise ins Portfolio-Reporting der Eigentümerin.',
    firma: 'Sonnhalde Immobilien AG (fiktiv)',
    story:
      '<p>Die <strong>Sonnhalde Immobilien AG</strong> bewirtschaftet in der Zentralschweiz Büro-, Gewerbe- und Wohnliegenschaften für mehrere Eigentümer. ' +
      'Die grösste Kundin ist die <strong>Anlagestiftung Rigiblick</strong> (ebenfalls fiktiv). Massgeblich für Mietverträge, Mieten und Flächen ist die <strong>Bewirtschaftungssoftware</strong>: ' +
      'Dort erfassen die Bewirtschafterinnen und Bewirtschafter jede Mieteinheit und jedes Mietverhältnis.</p>' +
      '<p>Die Anlagestiftung führt ein eigenes <strong>Portfolio-Reporting</strong>. Daraus entstehen Sollmietertrag, Leerstand, Flächenkennzahlen und der Bericht an den Stiftungsrat. ' +
      'Bisher hat das Portfolio-Management die Zahlen jedes Quartal aus Excel-Exporten zusammengesetzt, teils nur pro Gebäude statt pro Mieteinheit. Neu sollen die Daten automatisch fliessen. ' +
      'Die Eigentümerin schreibt: <em>«Bitte liefern Sie uns die Mapping-Tabelle bis Ende Monat.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p>Achten Sie auf die Ebenen: Eine <strong>Liegenschaft</strong> (Grundstück) kann mehrere <strong>Gebäude</strong> haben, jedes mit eigenem EGID aus dem eidgenössischen Gebäude- und Wohnungsregister (GWR). ' +
      'Ein Gebäude hat viele <strong>Mieteinheiten</strong>; Wohnungen tragen zusätzlich einen EWID. Und das Wort «Objekt» meint je nach System etwas anderes.</p>' +
      '<p class="muted small">Gleich gelagert bei Bewirtschaftung ↔ CAFM-System, Bewirtschaftung ↔ Bewertung oder Portfolio ↔ Energie-Monitoring.</p>',
    systemA: {
      name: 'Bewirtschaftungssoftware',
      kurzname: 'Bewirtschaftung',
      rolle: 'Quelle',
      beschreibung: 'Mieteinheiten und Mietverhältnisse, gepflegt von der Bewirtschaftung. Eine Zeile pro Mietverhältnis.',
      felder: [
        { id: 'objekt_nr', name: 'Objekt-Nr.', typ: 'Text', beschreibung: 'Nummer der Mieteinheit: Liegenschaft.Gebäude.Einheit, z. B. 4102.01.001.' },
        { id: 'mieter', name: 'Mieter', typ: 'Text', beschreibung: 'Mietpartei laut Vertrag.' },
        { id: 'strasse', name: 'Strasse', typ: 'Text', beschreibung: 'Strassenname der Gebäudeadresse.' },
        { id: 'hausnr', name: 'Haus-Nr.', typ: 'Text', beschreibung: 'Hausnummer, inkl. Zusatz (z. B. 40a).' },
        { id: 'plz', name: 'PLZ', typ: 'Text', beschreibung: 'Postleitzahl.' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort.' },
        { id: 'egid', name: 'EGID', typ: 'Zahl', beschreibung: 'Eidgenössischer Gebäudeidentifikator aus dem GWR, pro Gebäude.' },
        { id: 'ewid', name: 'EWID', typ: 'Zahl', beschreibung: 'Eidgenössischer Wohnungsidentifikator aus dem GWR, nur bei Wohnungen. Eindeutig innerhalb eines Gebäudes.' },
        { id: 'nutzungsart', name: 'Nutzungsart', typ: 'Code', beschreibung: 'BU = Büro, VK = Verkauf, WO = Wohnen, LA = Lager, PP = Parkplatz, SN = Sondernutzung (Antenne, Werbefläche, Dachfläche).' },
        { id: 'flaeche', name: 'Fläche m²', typ: 'Zahl', beschreibung: 'Mietfläche laut Mietvertrag. Bei Geschäftsflächen je nach Vertrag inkl. Anteil an Allgemeinflächen.' },
        { id: 'nettomiete_mt', name: 'Nettomiete mtl.', typ: 'Betrag (CHF)', beschreibung: 'Monatliche Nettomiete ohne Nebenkosten.' },
        { id: 'vertragsbeginn', name: 'Vertragsbeginn', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Beginn des Mietverhältnisses.' },
        { id: 'bemerkung', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Interne Notiz der Bewirtschaftung zum Mietverhältnis.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Portfolio-Reporting Anlagestiftung',
      kurzname: 'Portfolio-Reporting',
      rolle: 'Ziel',
      beschreibung: 'Reporting-Plattform der Eigentümerin. Enthält bereits Einträge aus den Excel-Exporten der letzten Jahre, teils pro Gebäude statt pro Mieteinheit.',
      felder: [
        { id: 'objekt_ref', name: 'Objekt-Nr. (Bewirtschaftung)', typ: 'Text', beschreibung: 'Verweis auf die Bewirtschaftung; leer, wenn von Hand erfasst.' },
        { id: 'egid', name: 'EGID', typ: 'Zahl', beschreibung: 'Gebäudeidentifikator, Pflichtfeld. Damit werden Gebäude über alle Bewirtschafter hinweg zusammengezählt.' },
        { id: 'ewid', name: 'EWID', typ: 'Zahl', beschreibung: 'Wohnungsidentifikator, nur bei Wohnungen.' },
        { id: 'adresse', name: 'Adresse', typ: 'Text', beschreibung: 'Strasse und Hausnummer in einem Feld.' },
        { id: 'plz', name: 'PLZ', typ: 'Text', beschreibung: 'Postleitzahl.' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort.' },
        { id: 'nutzung', name: 'Nutzungskategorie', typ: 'Auswahl', beschreibung: 'Büro, Verkauf, Wohnen, Lager / Gewerbe oder Parkierung. Steuert die Aufteilung im Bericht an den Stiftungsrat.' },
        { id: 'flaeche', name: 'Fläche m²', typ: 'Zahl', beschreibung: 'Nettogeschossfläche (NGF) nach SIA 416. Grundlage für Flächenkennzahlen und den Vergleich mit anderen Portfolios.' },
        { id: 'miete_jahr', name: 'Soll-Nettomiete p.a.', typ: 'Betrag (CHF)', beschreibung: 'Vertraglich vereinbarte Nettomiete pro Jahr, ohne Nebenkosten.' },
        { id: 'mietbeginn', name: 'Mietbeginn', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Beginn des laufenden Mietverhältnisses.' },
        { id: 'notiz', name: 'Notiz', typ: 'Freitext', beschreibung: 'Sichtbar für Portfolio-Management, externe Schätzer und Revisionsstelle.' },
      ],
      datensaetze: [
        { _id: 'B1', objekt_ref: '4102', egid: '502318', ewid: '', adresse: 'Baarerstr. 57', plz: '6300', ort: 'Zug', nutzung: 'Büro', flaeche: '1240.0', miete_jahr: '163500.00', mietbeginn: '', notiz: 'Ganzes Gebäude, aus Excel übernommen' },
        { _id: 'B2', objekt_ref: '5310.01.001', egid: '1504221', ewid: '', adresse: 'Allmendstrasse 40', plz: '6010', ort: 'Kriens', nutzung: 'Lager / Gewerbe', flaeche: '598.0', miete_jahr: '65100.00', mietbeginn: '01.01.2016', notiz: '' },
        { _id: 'B3', objekt_ref: '', egid: '1504236', ewid: '', adresse: 'Allmendstr. 40 a', plz: '6010', ort: 'Kriens', nutzung: 'Büro', flaeche: '131.5', miete_jahr: '33600.00', mietbeginn: '01.01.2016', notiz: 'Von Hand erfasst' },
        { _id: 'B4', objekt_ref: '6120.01.011', egid: '2203348', ewid: '11', adresse: 'Rebhaldenweg 3', plz: '6340', ort: 'Baar', nutzung: 'Wohnen', flaeche: '74.0', miete_jahr: '22680.00', mietbeginn: '01.07.2020', notiz: '' },
        { _id: 'B5', objekt_ref: '6120.01.012', egid: '2203348', ewid: '12', adresse: 'Rebhaldenweg 3', plz: '6340', ort: 'Baar', nutzung: 'Wohnen', flaeche: '95.5', miete_jahr: '26880.00', mietbeginn: '01.03.2009', notiz: '' },
        { _id: 'B6', objekt_ref: '7004.01.001', egid: '1290457', ewid: '', adresse: 'Gotthardstrasse 8', plz: '6460', ort: 'Altdorf', nutzung: 'Verkauf', flaeche: '310.0', miete_jahr: '48000.00', mietbeginn: '01.02.2018', notiz: 'Anderer Bewirtschafter' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher Eintrag im Portfolio-Reporting beschreibt dieselbe Mieteinheit (oder das Gebäude, in dem sie liegt)?',
      loesung: { A1: 'B1', A2: 'B1', A3: 'B2', A4: 'B3', A6: 'B5', A7: 'B5', A8: 'keins' },
      erklaerungen: {
        A1: 'Gleicher EGID, gleiche Adresse («Baarerstr.» statt «Baarerstrasse»). Aber B1 ist das ganze Gebäude, nicht die Büroeinheit: Die Objekt-Nr. 4102 bezeichnet in der Bewirtschaftung die Liegenschaft. Gleiches Wort «Objekt», andere Ebene.',
        A2: 'Auch der Veloladen gehört zu B1. Hier passt ein Eintrag im Reporting zu zwei Mieteinheiten, und das ist richtig so. Für die Integration heisst das: Entweder wird B1 aufgelöst, oder die Einheiten werden zusammengezählt. Beides muss jemand entscheiden.',
        A3: 'B2 hat dieselbe Objekt-Nr. und denselben EGID. Der einfachste Fall.',
        A4: 'B3 hat keine Objekt-Nr. und eine andere Schreibweise («Allmendstr. 40 a»). Der EGID 1504236 verbindet die beiden trotzdem eindeutig. Genau dafür gibt es amtliche Identifikatoren. Achtung: 40 und 40a sind zwei Gebäude auf derselben Liegenschaft.',
        A6: 'Erika Brunner hat per Ende März 2026 gekündigt. Ihr Mietverhältnis steht aber noch in der Bewirtschaftung, deshalb gibt es die Wohnung dort zweimal. B5 zeigt sogar noch ihre Miete und ihren Mietbeginn.',
        A7: 'Marco Huber-Stalder ist der aktuelle Mieter derselben Wohnung (gleiche Objekt-Nr., gleicher EWID 12). Zwei Datensätze in der Quelle, ein Eintrag im Ziel. Welcher gewinnt? Das entscheidet heute der Zufall der Ladereihenfolge.',
        A8: 'Den Einstellhallenplatz gibt es im Reporting nicht, und er hat in der Bewirtschaftung keinen EGID. Gehört er überhaupt hinein? Für den Sollmietertrag schon, für die Flächenkennzahlen eher nicht.',
      },
    },
    zielfelder: [
      { id: 'objekt_ref', label: 'Objekt-Nr. (Bewirtschaftung)', quellen: ['objekt_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Über diese Nummer findet die nächste Lieferung wieder, was schon da ist. Sie identifiziert aber eine Mieteinheit, nicht ein Mietverhältnis: Bei zwei Mietverhältnissen auf derselben Einheit ist sie nicht mehr eindeutig.',
        transform: (r) => r.objekt_nr },
      { id: 'egid', label: 'EGID', quellen: ['egid'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Der EGID ist ein amtlicher Identifikator und für beide Seiten gleich definiert. Das ist der seltene Fall, in dem ein Mapping wirklich trivial ist, weil sich beide an denselben Standard halten.',
        transform: (r) => r.egid },
      { id: 'ewid', label: 'EWID', quellen: ['ewid'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Der EWID ist nur zusammen mit dem EGID eindeutig: Wohnung 12 gibt es in vielen Gebäuden. Geschäftsflächen haben keinen EWID, leer ist dort korrekt.',
        transform: (r) => r.ewid },
      { id: 'adresse', label: 'Adresse', quellen: ['strasse', 'hausnr'], regel: 'zusammenfuehren', alternativ: [],
        teilweise: 'Ein Quellfeld allein reicht nicht. Das Reporting will Strasse und Hausnummer in einem Feld.',
        erklaerung: 'Strasse und Haus-Nr. werden mit einem Leerzeichen zusammengesetzt. Das ist einfach, aber nur in diese Richtung: Aus «Allmendstr. 40 a» wieder Strasse und Hausnummer zu gewinnen, ist fehleranfällig. Die Bewirtschaftung hält die Adresse strukturiert, so wie es amtliche Register tun.',
        transform: (r) => [r.strasse, r.hausnr].filter(Boolean).join(' ') },
      { id: 'plz', label: 'PLZ', quellen: ['plz'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format.', transform: (r) => r.plz },
      { id: 'ort', label: 'Ort', quellen: ['ort'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format.', transform: (r) => r.ort },
      { id: 'nutzung', label: 'Nutzungskategorie', quellen: ['nutzungsart'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (BU/VK/WO … vs. Büro/Verkauf/Wohnen …). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Tabelle unten zeigt, dass nicht jeder Code ein Gegenstück hat.',
        transform: (r) => NUTZUNG[r.nutzungsart] || 'Büro' },
      { id: 'flaeche', label: 'Fläche m²', quellen: ['flaeche'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, gleiche Einheit. Lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, gleiche Einheit. Lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: In der Bewirtschaftung steht die Mietfläche laut Vertrag, im Reporting die Nettogeschossfläche nach SIA 416. Die beiden Werte unterscheiden sich je nach Einheit um einige Prozent, und es gibt keine Formel dafür. Übernimmt man sie trotzdem, vergleicht das Reporting Flächenkennzahlen, die nicht vergleichbar sind. Ein Fachentscheid ist nötig: Welche Fläche meint das Reporting, und wer misst sie?' },
      { id: 'miete_jahr', label: 'Soll-Nettomiete p.a.', quellen: ['nettomiete_mt'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber Monat und Jahr sind nicht dasselbe.',
        erklaerung: 'Monatsmiete × 12 ergibt die Jahresmiete: 6 125.00 wird zu 73 500.00. Eine einfache Umrechnung, die stillschweigend voraussetzt, dass in der Quelle immer ein Monatsbetrag steht.',
        transform: (r) => jahresmiete(r.nettomiete_mt) },
      { id: 'mietbeginn', label: 'Mietbeginn', quellen: ['vertragsbeginn'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (JJJJ-MM-TT vs. TT.MM.JJJJ).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 2019-04-01 wird zu 01.04.2019. Bei zwei Mietverhältnissen auf derselben Wohnung stellt sich aber die Frage, welches das «laufende» ist.',
        transform: (r) => datumCH(r.vertragsbeginn) },
      { id: 'notiz', label: 'Notiz', quellen: ['bemerkung'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im Reporting sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im Reporting sieht.',
        erklaerung: 'Nicht migrieren, bis Datenschutz und Fachbereich entschieden haben. In den Bemerkungen stehen Zahlungsrückstände, ein hängiges Verfahren vor der Schlichtungsbehörde und der Hinweis auf den Sozialdienst. Angaben über Massnahmen der sozialen Hilfe gelten nach Datenschutzgesetz als besonders schützenswert. Im Reporting sehen das externe Schätzer und die Revisionsstelle, und die Eigentümerin braucht dafür nur eine Kennzahl (z. B. Mietzinsausstände), nicht die Geschichte dahinter.' },
    ],
    wertetabelle: {
      quellFeld: 'nutzungsart',
      zielFeld: 'nutzung',
      titel: 'Nutzungsarten übersetzen',
      quellwerte: [
        { code: 'BU', label: 'Büro' },
        { code: 'VK', label: 'Verkauf' },
        { code: 'WO', label: 'Wohnen' },
        { code: 'LA', label: 'Lager' },
        { code: 'PP', label: 'Parkplatz' },
        { code: 'SN', label: 'Sondernutzung (Antenne, Werbefläche, Dachfläche)' },
      ],
      zielwerte: ['Büro', 'Verkauf', 'Wohnen', 'Lager / Gewerbe', 'Parkierung'],
      loesung: { BU: 'Büro', VK: 'Verkauf', WO: 'Wohnen', LA: 'Lager / Gewerbe', PP: 'Parkierung', SN: 'entscheid' },
      erklaerungen: {
        BU: 'Eindeutig.',
        VK: 'Eindeutig.',
        WO: 'Eindeutig.',
        LA: 'Passt. Das Reporting fasst Lager und Gewerbe zusammen; die Unterscheidung geht verloren, stört aber im Bericht nicht.',
        PP: '«Parkierung». Ob Parkplätze im Reporting überhaupt als Fläche zählen, ist eine eigene Frage: Ein Einstellhallenplatz mit 12.5 m² verzerrt die Miete pro m² stark.',
        SN: 'Kein Zielwert passt. Eine Mobilfunkantenne oder eine Werbefläche bringt Ertrag, aber kaum nutzbare Fläche. Als «Büro» würde sie die Büromiete pro m² verfälschen, als «Verkauf» ebenso. Das Portfolio-Management muss entscheiden, ob es eine eigene Kategorie braucht.',
      },
      standardHinweis: 'Das Integrationsteam hat programmiert: Unbekannte Codes werden zu «Büro», weil das die grösste Kategorie ist.',
    },
    synonyme: [['bemerkung', 'notiz'], ['nutzungsart', 'nutzungskategorie'], ['vertragsbeginn', 'mietbeginn'], ['objektnr', 'objektref']],
    qualitaetsregeln: [
      { id: 'egid', text: 'EGID fehlt oder ist keine Zahl, das Gebäude kann nicht zugeordnet werden', verletzt: (z) => !/^\d{1,9}$/.test(String(z.egid || '')) },
      { id: 'dublette', text: 'Dublette: gleiche Objekt-Nr. wie ein anderer Datensatz',
        verletzt: (z, alle) => alle.filter((x) => x.objekt_ref === z.objekt_ref).length > 1 },
      { id: 'offen', text: 'Nutzungsart nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.nutzung).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Geschäftsmieten neu als Jahresbetrag',
      zeigeQuelle: 'nettomiete_mt',
      zeigeZiel: 'miete_jahr',
      beschreibung:
        'Ein halbes Jahr nach dem Start: Die Leiterin Bewirtschaftung entscheidet, dass bei <strong>Geschäftsflächen</strong> die Nettomiete künftig als <strong>Jahresbetrag</strong> erfasst wird, ' +
        'so wie sie in den Geschäftsmietverträgen steht. Das spart Rundungsdifferenzen und Rückfragen. In der Oberfläche heisst das Feld neu «Nettomiete (gem. Vertrag)». ' +
        'Technisch bleibt es dieselbe Spalte, die Schnittstelle liest sie weiter wie bisher. Die Anlagestiftung erfährt davon nichts.',
      datensaetze: datensaetzeA.map((d) => {
        const jahr = { A1: "73'500.00", A2: "90'000.00", A3: "65'100.00", A4: "33'600.00" }[d._id];
        return jahr ? { ...d, nettomiete_mt: jahr } : d;
      }),
      betroffen: ['A1', 'A2', 'A3', 'A4'],
      wirkung:
        'Die Schnittstelle rechnet weiterhin «× 12». Die Büroeinheit an der Baarerstrasse erscheint im Reporting mit 882 000 statt 73 500 Franken Jahresmiete, das Lager in Kriens mit 781 200 statt 65 100. ' +
        'Der Sollmietertrag des Portfolios steigt im Bericht an den Stiftungsrat auf ein Vielfaches, die Rendite sieht hervorragend aus. Kein Feld ist leer, kein EGID fehlt, keine Regel schlägt an.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, ob «Nettomiete» ein Monats- oder Jahresbetrag ist, und eine Änderung der Eigentümerin melden',
        hinweis: 'Die Definition gehört dem Data Owner in der Bewirtschaftung (Fachbereich A). Die Meldepflicht gehört in einen Datenvertrag zwischen Bewirtschafterin und Eigentümerin, mit Feldbedeutung, Einheit und Ansprechperson. Das Integrationsteam kann eine Änderung nicht bemerken, die nur in der Oberfläche sichtbar ist.' },
      { id: 'z2', entscheid: 'Entscheiden, welche Fläche das Reporting meint (Mietfläche oder NGF nach SIA 416) und woher sie kommt',
        hinweis: 'Das Portfolio-Management der Eigentümerin (Fachbereich B) als Nutzer der Kennzahl, unterstützt vom Data Steward, der die Definition ins Glossar schreibt. Wenn die NGF gemeint ist, muss jemand sie erheben, denn in der Bewirtschaftung gibt es sie nicht.' },
      { id: 'z3', entscheid: 'Entscheiden, ob Bemerkungen zu Mietparteien ins Reporting dürfen',
        hinweis: 'Datenschutz, auf Antrag des Fachbereichs. Angaben zu Sozialhilfe sind besonders schützenswert, und die Bewirtschafterin gibt sie an eine Dritte (die Eigentümerin) weiter. Die Antwort ist fast immer: Kennzahl ja, Freitext nein.' },
      { id: 'z4', entscheid: 'Das doppelte Mietverhältnis auf Wohnung 12 (Rebhaldenweg 3) bereinigen',
        hinweis: 'An der Quelle: die zuständige Bewirtschafterin. Das Reporting kann nicht wissen, welches der beiden Mietverhältnisse gilt.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass der Sollmietertrag plötzlich zwölfmal zu hoch ist?',
      optionen: [
        { id: 'stiftungsrat', text: 'Ein Mitglied des Stiftungsrats, dem die Rendite zu schön vorkommt',
          einordnung: 'Möglich, aber dann liegt der Bericht schon auf dem Tisch. Der teuerste Weg, mit Glaubwürdigkeitsschaden für Bewirtschafterin und Eigentümerin.' },
        { id: 'plausibilitaet', text: 'Eine automatische Plausibilitätsprüfung: «Miete pro m² ausserhalb der üblichen Bandbreite»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Bandbreite pro Nutzungskategorie definiert hat und der Alarm jemandem gehört. Hier gab es nur Regeln zu Pflichtfeldern, und die waren alle erfüllt.' },
        { id: 'vertrag', text: 'Die Eigentümerin, weil die Bewirtschafterin Änderungen an gelieferten Feldern vorher melden muss',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt einen Datenvertrag voraus, mit Feldbedeutung, Einheit, Owner und Meldepflicht.' },
        { id: 'revision', text: 'Die Revisionsstelle oder der externe Schätzer beim Abgleich mit den Mietverträgen',
          einordnung: 'Wahrscheinlich, aber spät: einmal im Jahr, und dann als Feststellung.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand, solange die Zahlen gut aussehen',
          einordnung: 'Fehler, die das Ergebnis verbessern, werden seltener hinterfragt als solche, die es verschlechtern. Genau das ist «Mapping-Schuld»: Die Übersetzung läuft weiter, aber niemand prüft, ob ihre Annahmen noch stimmen.' },
      ],
    },
    standard: {
      name: 'Amtliche Identifikatoren und gemeinsame Flächendefinition',
      text: 'Als Schlüssel dienen EGID und EWID aus dem eidgenössischen Gebäude- und Wohnungsregister (GWR, geführt vom Bundesamt für Statistik) statt interner Objektnummern. Für Gebäudeflächen gibt die Norm SIA 416 die Begriffe vor (z. B. Geschossfläche, Nettogeschossfläche, Hauptnutzfläche). Für Mietflächen verwenden Verträge und Firmen unterschiedliche Definitionen; ein portfolioweites Glossar und ein Datenvertrag zwischen Bewirtschafterin und Eigentümerin legen fest, welche Fläche, welcher Betrag und welche Ebene gemeint ist.',
    },
    notizImpulse: [
      'Liegenschaft, Gebäude, Mieteinheit, Mietverhältnis: Auf welcher Ebene haben Sie zugeordnet, und war das immer eindeutig?',
      'Woran hätten Sie ohne die Feldbeschreibung gemerkt, dass «Fläche» nicht gleich «Fläche» ist?',
      'Der Algorithmus war bei der Fläche sehr sicher. Welche Signale hätte er gebraucht, um den Unterschied zu erkennen?',
      'Ein Fehler, der die Rendite verbessert: Wer würde ihn bei Ihnen bemerken, und wer würde ihn melden?',
      'EGID und EWID gibt es schon. Warum arbeiten trotzdem so viele Systeme mit eigenen Objektnummern, und wer müsste das ändern?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
