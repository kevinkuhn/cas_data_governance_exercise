/* Fall 6 – Telekom: Billing → CRM Kundendienst (fiktive Alvra Telecom AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const PRODUKT = { S10: 'Mobile S', S40: 'Mobile M', SUN: 'Mobile L', DX: 'Daten-Abo', P07: '⚠ Entscheid offen' };
  const telE164 = (t) => {
    const d = String(t || '').replace(/\D/g, '');
    return d ? '+41' + d.replace(/^0/, '') : '';
  };
  const datumCH = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
  };

  const datensaetzeA = [
    { _id: 'A1', abo_nr: 'AB-4471203', konto_nr: '7001-2231', konto_inhaber: 'Markus Huber', nutzer: '', rufnummer: '079 412 33 08', tarif: 'S40', aktivierungsdatum: '2023-04-01', mlz_bis: '2025-03-31', email: 'markus.huber@gmx.ch', sprache: 'DE', notiz_inkasso: '' },
    { _id: 'A2', abo_nr: 'AB-4471204', konto_nr: '7001-2231', konto_inhaber: 'Markus Huber', nutzer: 'Lea Huber', rufnummer: '078 655 90 12', tarif: 'S10', aktivierungsdatum: '2024-01-15', mlz_bis: '2025-03-31', email: 'markus.huber@gmx.ch', sprache: 'DE', notiz_inkasso: 'Rechnung 02/2024 beanstandet. Einzelverbindungsnachweis geprüft: Anrufe an 0901-Nummern vom Anschluss der Tochter (15). Gutschrift abgelehnt.' },
    { _id: 'A3', abo_nr: 'AB-3908815', konto_nr: '7002-0458', konto_inhaber: 'Garage Frei AG', nutzer: 'Daniel Frei', rufnummer: '076 331 20 44', tarif: 'SUN', aktivierungsdatum: '2022-09-01', mlz_bis: '2024-08-31', email: 'buchhaltung@garage-frei.ch', sprache: 'DE', notiz_inkasso: 'Kündigung angedroht (Empfang in der Werkstatt). Retention-Rabatt 20 % bis 12/2025 gewährt.' },
    { _id: 'A4', abo_nr: 'AB-3908816', konto_nr: '7002-0458', konto_inhaber: 'Garage Frei AG', nutzer: '', rufnummer: '079 540 66 13', tarif: 'DX', aktivierungsdatum: '2022-09-01', mlz_bis: '2024-08-31', email: 'buchhaltung@garage-frei.ch', sprache: 'DE', notiz_inkasso: '' },
    { _id: 'A5', abo_nr: 'AB-1102937', konto_nr: '7003-1187', konto_inhaber: 'Rosa Bianchi', nutzer: '', rufnummer: '079 822 41 75', tarif: 'P07', aktivierungsdatum: '2020-11-05', mlz_bis: '', email: '', sprache: 'IT', notiz_inkasso: '' },
    { _id: 'A6', abo_nr: 'AB-5530412', konto_nr: '7004-3320', konto_inhaber: 'Stefan Keller', nutzer: '', rufnummer: '077 409 18 63', tarif: 'S40', aktivierungsdatum: '2022-02-14', mlz_bis: '2024-02-13', email: 'stefan.keller@gmail.com', sprache: 'DE', notiz_inkasso: 'Zahlungsplan seit 03/2024, Betreibung hängig. Keine Geräte auf Raten anbieten.' },
    { _id: 'A7', abo_nr: 'AB-6017740', konto_nr: '7004-3320', konto_inhaber: 'Stefan Keller', nutzer: '', rufnummer: '077 409 18 63', tarif: 'S10', aktivierungsdatum: '2024-04-02', mlz_bis: '', email: 'stefan.keller@gmail.com', sprache: 'DE', notiz_inkasso: 'Tarifwechsel im Shop: neues Abo eröffnet, altes Abo per 30.04. gekündigt.' },
    { _id: 'A8', abo_nr: 'AB-6020018', konto_nr: '7005-0912', konto_inhaber: 'Jasmin Okafor', nutzer: '', rufnummer: '076 218 77 40', tarif: 'SUN', aktivierungsdatum: '2024-04-10', mlz_bis: '2026-04-09', email: 'j.okafor@outlook.com', sprache: 'FR', notiz_inkasso: '' },
  ];

  FAELLE.push({
    id: 'telekom',
    nr: 6,
    titel: 'Telekom',
    branche: 'Telekommunikation',
    kurz: 'Abos aus dem Billing sollen jede Nacht ins neue CRM des Kundendienstes.',
    firma: 'Alvra Telecom AG (fiktiv)',
    story:
      '<p>Die <strong>Alvra Telecom AG</strong> ist ein mittelgrosser Schweizer Mobilfunkanbieter mit eigenen Shops und einer Hotline. ' +
      'Massgeblich für Verträge und Rechnungen ist das <strong>Billing</strong>: Dort hängt jedes <strong>Abo</strong> (eine Rufnummer mit einem Tarif) an einem <strong>Rechnungskonto</strong>. ' +
      'Ein Rechnungskonto kann viele Abos haben: die ganze Familie, alle Geräte einer Firma.</p>' +
      '<p>Der Kundendienst erhält ein neues <strong>CRM</strong>. Die Shops erfassen darin seit einigen Monaten Anschlüsse und Kontaktpersonen, die Hotline sucht Anrufende über die Rufnummer. ' +
      'Jetzt sollen alle Abos aus dem Billing jede Nacht ins CRM geladen werden. Das Integrationsteam sagt: <em>«Schickt uns einfach die Mapping-Tabelle.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p>Schon in der ersten Sitzung fragt jemand: «Wer ist eigentlich der Kunde: wer die Rechnung bezahlt oder wer das Handy benutzt?» Niemand antwortet.</p>' +
      '<p class="muted small">Gleich gelagert bei Energieversorgern (Vertragspartner ↔ Messpunkt) und Versicherungen (Versicherungsnehmer ↔ versicherte Person).</p>',
    systemA: {
      name: 'Billing (Abrechnungssystem)',
      kurzname: 'Billing',
      rolle: 'Quelle',
      beschreibung: 'Eine Zeile pro Abo. Gepflegt von Billing Operations, massgeblich für Verträge, Tarife und Rechnungen.',
      felder: [
        { id: 'abo_nr', name: 'Abo-Nr.', typ: 'Text', beschreibung: 'Eindeutige Nummer des Abos, vergeben vom Billing.' },
        { id: 'konto_nr', name: 'Rechnungskonto', typ: 'Text', beschreibung: 'Nummer des Rechnungskontos. Mehrere Abos können auf dasselbe Konto laufen.' },
        { id: 'konto_inhaber', name: 'Kontoinhaber', typ: 'Text', beschreibung: 'Vertragspartner und Rechnungsempfänger: Person oder Firma.' },
        { id: 'nutzer', name: 'Nutzer/in', typ: 'Text', beschreibung: 'Wer die SIM tatsächlich nutzt, falls abweichend vom Kontoinhaber. Freiwillig erfasst.' },
        { id: 'rufnummer', name: 'Rufnummer', typ: 'Text', beschreibung: 'Rufnummer des Abos in nationaler Schreibweise.' },
        { id: 'tarif', name: 'Tarif', typ: 'Code', beschreibung: 'S10 = Smart 10 GB, S40 = Smart 40 GB, SUN = Smart Unlimited, DX = Data Box (nur Daten), P07 = Plus 2007 (Alttarif, seit 2014 nicht mehr im Verkauf).' },
        { id: 'aktivierungsdatum', name: 'Aktivierungsdatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Datum, an dem die aktuelle SIM oder eSIM im Netz aktiviert wurde. Ändert bei jedem SIM-Tausch.' },
        { id: 'mlz_bis', name: 'Mindestlaufzeit bis', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Ende der Mindestvertragsdauer; leer, wenn keine (mehr) gilt.' },
        { id: 'email', name: 'E-Mail', typ: 'Text', beschreibung: 'E-Mail-Adresse für die Rechnung.' },
        { id: 'sprache', name: 'Sprache', typ: 'Code', beschreibung: 'Korrespondenzsprache: DE, FR, IT.' },
        { id: 'notiz_inkasso', name: 'Notiz Inkasso', typ: 'Freitext', beschreibung: 'Freie Notiz von Billing Operations und Inkasso zum Abo.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'CRM Kundendienst',
      kurzname: 'CRM',
      rolle: 'Ziel',
      beschreibung: 'Ein Eintrag pro Anschluss mit Kontaktperson. Enthält bereits Einträge, die die Shops von Hand erfasst haben.',
      felder: [
        { id: 'abo_nr', name: 'Abo-Nr. (Billing)', typ: 'Text', beschreibung: 'Verweis auf das Billing; leer, wenn der Shop sie nicht kannte.' },
        { id: 'kundennummer', name: 'Kundennummer', typ: 'Text', beschreibung: 'Nummer, nach der die Hotline fragt: «Ihre Kundennummer, bitte.»' },
        { id: 'kontakt', name: 'Kontaktperson', typ: 'Text', beschreibung: 'Person, mit der der Kundendienst spricht. Pflichtfeld.' },
        { id: 'msisdn', name: 'Rufnummer', typ: 'Text (+41…)', beschreibung: 'Internationales Format (E.164). Die Hotline findet Anrufende automatisch über die Nummer.' },
        { id: 'produkt', name: 'Produkt', typ: 'Auswahl', beschreibung: 'Aktuelles Portfolio: Mobile S, Mobile M, Mobile L, Daten-Abo. Steuert Upgrade-Angebote.' },
        { id: 'aktivierungsdatum', name: 'Aktivierungsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Vertragsbeginn. Daraus berechnet das CRM Treuerabatte und den Zeitpunkt für Verlängerungsangebote.' },
        { id: 'mlz_bis', name: 'Mindestlaufzeit bis', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Bis wann eine Kündigung Gebühren auslöst.' },
        { id: 'email', name: 'E-Mail', typ: 'Text', beschreibung: 'Für Auftragsbestätigungen und Angebote.' },
        { id: 'sprache', name: 'Sprache', typ: 'Code', beschreibung: 'DE, FR, IT.' },
        { id: 'notiz', name: 'Notiz', typ: 'Freitext', beschreibung: 'Sichtbar für alle Mitarbeitenden in Shops, Hotline und Marketing.' },
      ],
      datensaetze: [
        { _id: 'B1', abo_nr: 'AB-4471203', kundennummer: '7001-2231', kontakt: 'Markus Huber', msisdn: '+41794123308', produkt: 'Mobile M', aktivierungsdatum: '01.04.2023', mlz_bis: '31.03.2025', email: 'markus.huber@gmx.ch', sprache: 'DE', notiz: 'Interesse an Internet zu Hause' },
        { _id: 'B2', abo_nr: '', kundennummer: '7001-2231', kontakt: 'Markus Huber', msisdn: '+41786559012', produkt: 'Mobile S', aktivierungsdatum: '01.04.2023', mlz_bis: '31.03.2025', email: 'markus.huber@gmx.ch', sprache: 'DE', notiz: 'Zweitabo Familie' },
        { _id: 'B3', abo_nr: 'AB-3908815', kundennummer: '7002-0458', kontakt: 'D. Frei', msisdn: '+41763312044', produkt: 'Mobile L', aktivierungsdatum: '01.09.2022', mlz_bis: '31.08.2024', email: 'd.frei@garage-frei.ch', sprache: 'DE', notiz: '' },
        { _id: 'B4', abo_nr: 'AB-1102937', kundennummer: '7003-1187', kontakt: 'Rosa Bianchi', msisdn: '+41798224175', produkt: 'Mobile S', aktivierungsdatum: '01.03.2008', mlz_bis: '', email: '', sprache: 'IT', notiz: 'Hat noch ein altes Abo, will nichts ändern' },
        { _id: 'B5', abo_nr: 'AB-5530412', kundennummer: '7004-3320', kontakt: 'Stefan Keller', msisdn: '+41774091863', produkt: 'Mobile M', aktivierungsdatum: '14.02.2022', mlz_bis: '13.02.2024', email: 'stefan.keller@gmail.com', sprache: 'DE', notiz: '' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher CRM-Eintrag beschreibt denselben Anschluss wie das Abo im Billing?',
      loesung: { A1: 'B1', A2: 'B2', A3: 'B3', A5: 'B4', A6: 'B5', A7: 'B5', A8: 'keins' },
      erklaerungen: {
        A1: 'Gleiche Abo-Nr., gleiche Rufnummer, nur anders geschrieben (079 412 33 08 vs. +41794123308). Der einfache Fall.',
        A2: 'Erkennbar nur über die Rufnummer, die Abo-Nr. fehlt im CRM. Und: Das CRM nennt Markus Huber als Kontaktperson, das Billing Lea Huber als Nutzerin. Beides stimmt, je nachdem, wen man «Kunde» nennt.',
        A3: 'Gleiche Abo-Nr. und Rufnummer, der Shop hat «D. Frei» erfasst statt «Daniel Frei» oder «Garage Frei AG». Übrigens: Die Nummer wurde von einem anderen Anbieter portiert. Seit es die Nummernportabilität gibt, sagt die Vorwahl 076 nichts mehr über den Anbieter.',
        A5: 'Gleiche Abo-Nr. und Rufnummer. Aber der Shop hat beim Erfassen «Mobile S» gewählt, weil es «Plus 2007» im CRM nicht gibt. Hier hat schon jemand von Hand gemappt, und zwar falsch.',
        A6: 'Gleiche Abo-Nr., gleiche Rufnummer. Das CRM kennt das alte Abo.',
        A7: 'Auch dieser Datensatz gehört zu B5: Beim Tarifwechsel hat der Shop ein neues Abo eröffnet, das alte läuft bis Monatsende. Ein CRM-Eintrag passt also korrekt zu zwei Billing-Zeilen, und dieselbe Rufnummer kommt im Export zweimal vor.',
        A8: 'Jasmin Okafor ist Neukundin und hat noch keinen Eintrag im CRM. Die Nachtladung legt ihn an.',
      },
    },
    zielfelder: [
      { id: 'abo_nr', label: 'Abo-Nr. (Billing)', quellen: ['abo_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Über die Abo-Nr. bleiben Billing und CRM verbunden. Wo der Shop sie nicht erfasst hat (B2), kann die Nachtladung nur über die Rufnummer zuordnen, und eine Rufnummer kann im Lauf der Zeit verschiedenen Abos gehören.',
        transform: (r) => r.abo_nr },
      { id: 'kundennummer', label: 'Kundennummer', quellen: ['konto_nr'], regel: 'uebernehmen', alternativ: [],
        hinweis: 'Suchen Sie im Billing die Nummer, die mehrere Abos zusammenhält. Die Beispielwerte helfen.',
        erklaerung: '1:1, die Werte sind identisch. Aber beachten Sie: Was die Hotline «Kundennummer» nennt, ist im Billing ein Rechnungskonto. Damit hat das CRM stillschweigend entschieden, dass «Kunde» heisst: wer die Rechnung bezahlt.',
        transform: (r) => r.konto_nr },
      { id: 'kontakt', label: 'Kontaktperson', quellen: ['nutzer', 'konto_inhaber'], regel: 'zusammenfuehren', alternativ: [],
        teilweise: 'Die Richtung stimmt. Aber das Billing kennt zwei Personen pro Abo. Welche Regel kombiniert zwei Felder zu einem?',
        erklaerung: 'Zwei Quellfelder ergeben ein Zielfeld: Nutzer/in, falls erfasst, sonst Kontoinhaber. Damit spricht die Hotline mit Lea Huber über ihr Abo, darf ihr aber Rechnungsfragen ihres Vaters nicht beantworten. Bei der Data Box der Garage gibt es keine Person, nur eine Firma. Die Regel ist schnell gebaut, die Frage «Wer ist der Kunde?» beantwortet sie nicht.',
        transform: (r) => r.nutzer || r.konto_inhaber },
      { id: 'msisdn', label: 'Rufnummer', quellen: ['rufnummer'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber das CRM will das internationale Format.',
        erklaerung: '079 412 33 08 wird zu +41794123308 (E.164: Landesvorwahl, dann die Nummer ohne führende Null). Die Regel funktioniert, weil das Billing nur Schweizer Nummern führt. Sobald jemand eine Nummer schon international erfasst, braucht es eine Regel für diesen Fall.',
        transform: (r) => telE164(r.rufnummer) },
      { id: 'produkt', label: 'Produkt', quellen: ['tarif'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Werte sind verschieden (S10/S40/… vs. Mobile S/M/…). Welche Regel übersetzt Codes?',
        erklaerung: 'Tarifcodes werden über eine Wertetabelle ins aktuelle Portfolio übersetzt. Die Tabelle unten zeigt, was mit Alttarifen passiert, die es im neuen Portfolio nicht mehr gibt.',
        transform: (r) => PRODUKT[r.tarif] || 'Mobile S' },
      { id: 'aktivierungsdatum', label: 'Aktivierungsdatum', quellen: ['aktivierungsdatum'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder und vergleichen Sie die Werte von Rosa Bianchi.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder und vergleichen Sie die Werte von Rosa Bianchi.',
        erklaerung: 'Gleicher Name, andere Bedeutung: Im Billing ist es die Aktivierung der aktuellen SIM, im CRM der Vertragsbeginn. Rosa Bianchi ist seit 2008 Kundin, hat aber 2020 die SIM getauscht. Mit dem Billing-Datum verliert sie im CRM zwölf Jahre Treue und damit den Treuerabatt. Den Vertragsbeginn liefert das Billing in diesem Export gar nicht. Ein Fachentscheid ist nötig: Woher kommt der Vertragsbeginn, und was gilt nach einem Tarifwechsel wie bei Stefan Keller?' },
      { id: 'mlz_bis', label: 'Mindestlaufzeit bis', quellen: ['mlz_bis'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (JJJJ-MM-TT vs. TT.MM.JJJJ).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 2025-03-31 wird zu 31.03.2025. Leer bleibt leer: Bei Rosa Bianchi und beim neuen Abo von Stefan Keller gilt keine Mindestlaufzeit.',
        transform: (r) => datumCH(r.mlz_bis) },
      { id: 'email', label: 'E-Mail', quellen: ['email'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Aber: Im Billing ist es die Rechnungsadresse des Kontoinhabers. Die Bestätigung für Lea Hubers Abo landet so bei ihrem Vater, bei der Garage in der Buchhaltung statt bei Daniel Frei. Ob das gewollt ist, hängt wieder an der Frage, wer der Kunde ist.',
        transform: (r) => r.email },
      { id: 'sprache', label: 'Sprache', quellen: ['sprache'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Codes (DE, FR, IT) in beiden Systemen. Ein seltener Glücksfall.',
        transform: (r) => r.sprache },
      { id: 'notiz', label: 'Notiz', quellen: ['notiz_inkasso'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im CRM sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im CRM sieht.',
        erklaerung: 'Nicht übertragen, bis Datenschutz und Compliance entschieden haben. Im CRM sieht die Notiz jede Person in Shop, Hotline und Marketing. Darin stehen eine hängige Betreibung und, bei Lea Huber, welche Nummern von ihrem Anschluss aus angerufen wurden. Solche Angaben über den Fernmeldeverkehr fallen unter das Fernmeldegeheimnis. Daneben stehen harmlose Hinweise zum Tarifwechsel. Genau diese Mischung macht Freitext so schwierig.' },
    ],
    wertetabelle: {
      quellFeld: 'tarif',
      zielFeld: 'produkt',
      titel: 'Tarifcodes ins aktuelle Portfolio übersetzen',
      quellwerte: [
        { code: 'S10', label: 'Smart 10 GB' },
        { code: 'S40', label: 'Smart 40 GB' },
        { code: 'SUN', label: 'Smart Unlimited' },
        { code: 'DX', label: 'Data Box (nur Daten)' },
        { code: 'P07', label: 'Plus 2007 (Alttarif)' },
      ],
      zielwerte: ['Mobile S', 'Mobile M', 'Mobile L', 'Daten-Abo'],
      loesung: { S10: 'Mobile S', S40: 'Mobile M', SUN: 'Mobile L', DX: 'Daten-Abo', P07: 'entscheid' },
      erklaerungen: {
        S10: 'Eindeutig: der kleinste Tarif.',
        S40: 'Eindeutig: der mittlere Tarif.',
        SUN: 'Eindeutig: der Tarif ohne Datenlimite.',
        DX: 'Eindeutig: Abo ohne Telefonie, etwa für Tablet oder Router. Wichtig, damit niemand dem Router ein Handy-Upgrade anbietet.',
        P07: 'Kein Zielwert passt. «Plus 2007» hat Konditionen, die es heute nicht mehr gibt, und Kundinnen wie Rosa Bianchi behalten ihn bewusst. «Mobile S» würde der Hotline falsche Konditionen anzeigen und ein Upgrade-Angebot auslösen. Ob Alttarife als eigener Wert ins CRM kommen oder die Kundschaft migriert wird, entscheidet das Produktmanagement, nicht das Integrationsteam.',
      },
      standardHinweis: 'Das Integrationsteam hat programmiert: Unbekannte Tarifcodes werden zu «Mobile S», «dem günstigsten, damit niemandem zu viel versprochen wird». Ein gut gemeinter Standardwert.',
    },
    synonyme: [['tarif', 'produkt'], ['notizinkasso', 'notiz'], ['rechnungskonto', 'kundennummer']],
    qualitaetsregeln: [
      { id: 'kontakt', text: 'Keine Kontaktperson, Pflichtfeld leer', verletzt: (z) => !z.kontakt },
      { id: 'dublette', text: 'Rufnummer kommt mehrfach vor, die Hotline findet zwei Einträge',
        verletzt: (z, alle) => !!z.msisdn && alle.filter((x) => x.msisdn === z.msisdn).length > 1 },
      { id: 'offen', text: 'Produkt nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.produkt).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Neuer Tarif «YNG» – Young Unlimited',
      beschreibung:
        'Vier Monate nach dem Start lanciert Marketing den Tarif <strong>YNG = Young Unlimited</strong>: unbegrenzte Daten für Kundinnen und Kunden unter 26, zum günstigeren Preis. ' +
        'Billing Operations legt den Code im Billing an, die Shops verkaufen ihn ab dem ersten Tag. Jasmin Okafor (24) wechselt sofort, und es kommen Neukunden dazu. ' +
        'Die Lancierung steht im Produkt-Newsletter. An das CRM-Team denkt niemand, und das Integrationsteam liest den Newsletter nicht.',
      datensaetze: datensaetzeA.map((d) => (d._id === 'A8' ? { ...d, tarif: 'YNG' } : d))
        .concat([{ _id: 'A9', abo_nr: 'AB-6034471', konto_nr: '7006-1405', konto_inhaber: 'Luca Steiner', nutzer: '', rufnummer: '078 902 14 56', tarif: 'YNG', aktivierungsdatum: '2024-08-05', mlz_bis: '2026-08-04', email: 'luca.steiner@gmail.com', sprache: 'DE', notiz_inkasso: '' }]),
      betroffen: ['A8', 'A9'],
      wirkung:
        'Der neue Code «YNG» steht in keiner Wertetabelle. Die Integration setzt ihn still auf den Standardwert «Mobile S». ' +
        'Im CRM haben die jungen Unlimited-Kunden plötzlich den kleinsten Tarif: Die Hotline erklärt ihnen eine Datenlimite, die es nicht gibt, und die nächste Upgrade-Kampagne bietet ihnen «Mobile L» an, teurer als das, was sie schon haben. ' +
        'Die Auswertung «Abos pro Produkt» zeigt einen Boom bei «Mobile S». Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, wie der neue Tarif «YNG» im CRM heissen soll, und alle betroffenen Systeme vor der Lancierung informieren',
        hinweis: 'Typisch: das Produktmanagement als Owner des Produktkatalogs, also eher Fachbereich A. Billing setzt den Code nur um. Wichtig ist eine Lancierungs-Checkliste, auf der «alle Systeme, die Tarifcodes lesen» steht.' },
      { id: 'z2', entscheid: 'Sicherstellen, dass unbekannte Tarifcodes einen Alarm auslösen statt still «Mobile S» zu werden',
        hinweis: 'Geteilt: Der Data Steward definiert die Regel («unbekannter Code = Fehler»), die IT baut die Prüfung, und jemand im Kundendienst muss den Alarm auch lesen und handeln.' },
      { id: 'z3', entscheid: 'Entscheiden, ob Notizen aus Billing und Inkasso ins CRM dürfen',
        hinweis: 'Datenschutz / Compliance, auf Antrag des Fachbereichs. Angaben über den Fernmeldeverkehr unterstehen dem Fernmeldegeheimnis, Inkassoangaben gehören nicht in ein Feld, das auch Marketing sieht.' },
      { id: 'z4', entscheid: 'Verbindlich definieren, wer «Kunde» ist: Kontoinhaber, Nutzer/in oder beide in verschiedenen Rollen',
        hinweis: 'Data Governance Office mit beiden Fachbereichen, festgehalten im Glossar. Ohne diesen Entscheid baut jedes System seine eigene Antwort, und das Mapping übersetzt zwischen Antworten, die nicht zusammenpassen.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass Young-Unlimited-Kunden im CRM als «Mobile S» geführt werden?',
      optionen: [
        { id: 'kunde', text: 'Die Hotline, wenn sich junge Kunden über falsche Auskünfte beschweren',
          einordnung: 'So passiert es in der Praxis oft: Wochen später, verteilt auf viele einzelne Anrufe, die niemand zusammenzählt. Vielleicht zuerst in den sozialen Medien.' },
        { id: 'controlling', text: 'Das Produktcontrolling, weil die Abozahlen im CRM nicht zum Billing passen',
          einordnung: 'Möglich, wenn jemand die beiden Zahlen regelmässig abgleicht. Meist berichtet aber jedes System seine eigenen Zahlen, und der Boom bei «Mobile S» wird als Markterfolg gelesen.' },
        { id: 'monitoring', text: 'Eine automatische Prüfung: «unbekannter Tarifcode → Fehler statt Standardwert»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Der Lancierungsprozess, weil neue Tarifcodes allen abhängigen Systemen gemeldet werden müssen',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt einen Datenvertrag zwischen Billing und CRM voraus, mit Owner, Codeliste und Meldepflicht.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Gemeinsames Informationsmodell der Branche: TM Forum SID',
      text: 'Das TM Forum, ein internationaler Branchenverband der Telekommunikation, pflegt mit dem Information Framework (SID) ein gemeinsames Datenmodell. Es trennt, was in diesem Fall durcheinandergeht: Eine Person oder Firma («Party») kann verschiedene Rollen einnehmen, etwa Kunde oder Nutzer. Rechnungskonto, Produktangebot aus dem Katalog und das konkret gelieferte Produkt sind eigene Objekte. Wer sich daran orientiert, muss die Frage «Wer ist der Kunde?» trotzdem beantworten, aber einmal und mit Begriffen, die auch andere Systeme und Partner kennen.',
    },
    notizImpulse: [
      'Gehören zwei Abos auf demselben Rechnungskonto zum selben Kunden? Woran haben Sie das entschieden, und würde ein Computer gleich entscheiden?',
      'Wer ist bei Ihnen «der Kunde»: wer bezahlt, wer nutzt oder wer unterschreibt? Steht das irgendwo geschrieben?',
      'Der Algorithmus hielt «Aktivierungsdatum» und «Notiz» für sichere Treffer. Wie hätten Sie den Fehler ohne die Feldbeschreibungen bemerkt?',
      'Wer erfährt bei Ihnen von einem neuen Tarif oder Produktcode, bevor er verkauft wird? Und wer nicht?',
      'Würde ein Branchenmodell wie SID Ihr Mapping-Problem lösen oder nur verschieben? Wer müsste sich bewegen?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
