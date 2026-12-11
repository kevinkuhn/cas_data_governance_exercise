/* Fall 1 – Kundenstamm: Kernbankensystem → neues CRM (fiktive Bank Rosenau AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const STATUS = { A: 'Aktiv', S: 'Inaktiv', V: 'Inaktiv', G: '⚠ Entscheid offen' };
  const telE164 = (t) => {
    const d = String(t || '').replace(/\D/g, '');
    return d ? '+41' + d.replace(/^0/, '') : '';
  };
  const datumCH = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
  };
  const teil = (s, i) => (String(s || '').split(',')[i] || '').trim();

  const datensaetzeA = [
    { _id: 'A1', partner_nr: '100234', name_vorname: 'Muster, Anna', geb_dat: '1980-03-14', plz: '8001', ort: 'Zürich', telefon: '044 123 45 67', email: 'anna.muster@bluewin.ch', status_code: 'A', segment: 'PK', bemerkung: '' },
    { _id: 'A2', partner_nr: '100235', name_vorname: 'Meier-Keller, Hans', geb_dat: '1955-11-02', plz: '3011', ort: 'Bern', telefon: '031 765 43 21', email: '', status_code: 'V', segment: 'PK', bemerkung: 'Erbengemeinschaft, Korrespondenz an Notariat Graf, Bern' },
    { _id: 'A3', partner_nr: '100236', name_vorname: 'Rossi, Lucia', geb_dat: '1992-07-30', plz: '6900', ort: 'Lugano', telefon: '091 234 56 78', email: 'lucia.rossi@gmail.com', status_code: 'A', segment: 'PK', bemerkung: 'Ist schwanger, möchte in 2 Jahren Hypothek – Elternzeit beachten' },
    { _id: 'A4', partner_nr: '100237', name_vorname: 'Bauer, Peter', geb_dat: '1971-01-19', plz: '5000', ort: 'Aarau', telefon: '062 345 67 89', email: 'p.bauer@bauer-ag.ch', status_code: 'G', segment: 'PB', bemerkung: 'Interne Abklärung Geldwäscherei – Kunde NICHT informieren' },
    { _id: 'A5', partner_nr: '100238', name_vorname: 'Muster, Anna', geb_dat: '1980-03-14', plz: '8004', ort: 'Zürich', telefon: '079 111 22 33', email: 'anna.muster@bluewin.ch', status_code: 'A', segment: 'PK', bemerkung: 'Neu eröffnet durch Filiale Oerlikon' },
    { _id: 'A6', partner_nr: '100239', name_vorname: 'Nguyen, Thi Lan', geb_dat: '2001-05-05', plz: '4051', ort: 'Basel', telefon: '', email: '', status_code: 'S', segment: 'PK', bemerkung: '' },
  ];

  FAELLE.push({
    id: 'kunden',
    nr: 1,
    titel: 'Kundenstamm',
    branche: 'Bank · Versicherung · Telekom',
    kurz: 'Kundendaten aus dem Kernbankensystem sollen täglich ins neue CRM der Kundenberatung.',
    firma: 'Bank Rosenau AG (fiktiv)',
    story:
      '<p>Die <strong>Bank Rosenau AG</strong> führt für ihre Kundenberaterinnen und -berater ein neues <strong>CRM</strong> ein. ' +
      'Massgeblich für Kundendaten ist das <strong>Kernbankensystem</strong>: Dort eröffnet Operations die Geschäftsbeziehungen, dort liegen KYC und Status.</p>' +
      '<p>Das CRM existiert schon seit ein paar Monaten: Marketing hat darin Interessenten aus Anlässen und Kampagnen erfasst. ' +
      'Jetzt sollen die Kundendaten aus dem Kernbankensystem jede Nacht ins CRM geladen werden. Das Integrationsteam fragt: ' +
      '<em>«Schickt uns einfach die Mapping-Tabelle.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p class="muted small">Gleich gelagert bei Versicherungen (Bestandessystem ↔ CRM) und Telekom (Billing ↔ CRM).</p>',
    systemA: {
      name: 'Kernbankensystem',
      kurzname: 'Kernbank',
      rolle: 'Quelle',
      beschreibung: 'Partnerstamm, gepflegt von Operations. Massgeblich für Eröffnung, KYC und Status.',
      felder: [
        { id: 'partner_nr', name: 'Partner-Nr.', typ: 'Zahl', beschreibung: 'Eindeutige Nummer der Geschäftsbeziehung.' },
        { id: 'name_vorname', name: 'Name, Vorname', typ: 'Text', beschreibung: 'Format «Nachname, Vorname».' },
        { id: 'geb_dat', name: 'Geb.-Datum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Geburtsdatum.' },
        { id: 'plz', name: 'PLZ', typ: 'Text', beschreibung: 'Postleitzahl Domiziladresse.' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort Domiziladresse.' },
        { id: 'telefon', name: 'Telefon', typ: 'Text', beschreibung: 'Wie erfasst, meist Schweizer Schreibweise.' },
        { id: 'email', name: 'E-Mail', typ: 'Text', beschreibung: 'E-Mail-Adresse für Korrespondenz.' },
        { id: 'status_code', name: 'Status', typ: 'Code', beschreibung: 'A = aktiv, S = saldiert, V = verstorben, G = gesperrt.' },
        { id: 'segment', name: 'Segment', typ: 'Code', beschreibung: 'Regulatorisches Kundensegment: PK = Privatkunde, GK = Geschäftskunde, PB = Private Banking (ab CHF 1 Mio.).' },
        { id: 'bemerkung', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Freie Notiz der Kundenberatung oder von Operations.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'CRM Kundenberatung',
      kurzname: 'CRM',
      rolle: 'Ziel',
      beschreibung: 'Neues CRM. Enthält bereits Interessenten, die Marketing erfasst hat.',
      felder: [
        { id: 'ext_partner_nr', name: 'Partner-Nr. (Kernbank)', typ: 'Text', beschreibung: 'Verweis auf das Kernbankensystem; leer bei Interessenten.' },
        { id: 'nachname', name: 'Nachname', typ: 'Text', beschreibung: 'Pflichtfeld.' },
        { id: 'vorname', name: 'Vorname', typ: 'Text', beschreibung: 'Pflichtfeld.' },
        { id: 'geburtsdatum', name: 'Geburtsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Für Geburtstagsaktionen und Altersgruppen.' },
        { id: 'plz', name: 'PLZ', typ: 'Text', beschreibung: 'Postleitzahl.' },
        { id: 'ort', name: 'Ort', typ: 'Text', beschreibung: 'Ort.' },
        { id: 'mobile', name: 'Telefon', typ: 'Text (+41…)', beschreibung: 'Internationales Format, damit SMS-Kampagnen funktionieren.' },
        { id: 'email', name: 'E-Mail', typ: 'Text', beschreibung: 'Für Newsletter und Kampagnen.' },
        { id: 'status', name: 'Status', typ: 'Auswahl', beschreibung: 'Aktiv, Inaktiv oder Interessent. Nur «Aktiv» erhält Kampagnen.' },
        { id: 'segment', name: 'Segment', typ: 'Code', beschreibung: 'Marketing-Segment: Y = Young, F = Family, S = Senior, P = Premium.' },
        { id: 'notiz', name: 'Notiz', typ: 'Freitext', beschreibung: 'Für alle Beraterinnen und Berater sichtbar, auch im Marketing.' },
      ],
      datensaetze: [
        { _id: 'B1', ext_partner_nr: '', nachname: 'Muster', vorname: 'Anna', geburtsdatum: '', plz: '8004', ort: 'Zürich', mobile: '+41791112233', email: 'anna.muster@bluewin.ch', status: 'Interessent', segment: 'F', notiz: 'Anlass Vorsorge, Okt.' },
        { _id: 'B2', ext_partner_nr: '100236', nachname: 'Rossi', vorname: 'Lucia', geburtsdatum: '30.07.1992', plz: '6900', ort: 'Lugano', mobile: '+41912345678', email: 'lucia.rossi@gmail.com', status: 'Aktiv', segment: 'Y', notiz: '' },
        { _id: 'B3', ext_partner_nr: '', nachname: 'Bauer', vorname: 'Peter', geburtsdatum: '', plz: '5000', ort: 'Aarau', mobile: '', email: 'peter.bauer@bauer-ag.ch', status: 'Interessent', segment: 'P', notiz: 'Golfturnier' },
        { _id: 'B4', ext_partner_nr: '', nachname: 'Keller', vorname: 'Hans', geburtsdatum: '02.11.1955', plz: '3011', ort: 'Bern', mobile: '+41317654321', email: '', status: 'Interessent', segment: 'S', notiz: '' },
        { _id: 'B5', ext_partner_nr: '', nachname: 'Weber', vorname: 'Sandra', geburtsdatum: '12.12.1988', plz: '8400', ort: 'Winterthur', mobile: '+41764445566', email: 's.weber@gmx.ch', status: 'Interessent', segment: 'F', notiz: '' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher CRM-Eintrag beschreibt dieselbe Person wie der Partner im Kernbankensystem?',
      loesung: { A1: 'B1', A2: 'B4', A3: 'B2', A4: 'B3', A5: 'B1', A6: 'keins' },
      erklaerungen: {
        A1: 'Anna Muster, gleiches Geburtsdatum und gleiche E-Mail. Das CRM kennt schon ihre neue Adresse (8004).',
        A2: 'Hans Meier-Keller und Hans Keller: gleiches Geburtsdatum, gleiche Telefonnummer. Doppelnamen werden oft verkürzt erfasst, ein Namensvergleich allein würde das verpassen.',
        A3: 'Lucia Rossi ist der einzige Eintrag, der die Partner-Nr. schon hat: Jemand hat ihn von Hand verknüpft.',
        A4: 'Peter Bauer: gleicher Name und Ort, die E-Mail ist anders geschrieben (p.bauer vs. peter.bauer). Ein exakter Vergleich würde scheitern.',
        A5: 'Auch das ist Anna Muster: Die Filiale Oerlikon hat eine zweite Partner-Nr. eröffnet. Das ist eine Dublette im Kernbankensystem, also in der «massgeblichen» Quelle.',
        A6: 'Thi Lan Nguyen hat keinen Eintrag im CRM. Ihre Beziehung ist saldiert, braucht sie überhaupt einen?',
      },
    },
    zielfelder: [
      { id: 'ext_partner_nr', label: 'Partner-Nr. (Kernbank)', quellen: ['partner_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Diese Nummer ist der Schlüssel, über den beide Systeme verbunden bleiben. Ohne sie kann die nächste Nachtladung nicht zuordnen, was schon da ist.',
        transform: (r) => r.partner_nr },
      { id: 'nachname', label: 'Nachname', quellen: ['name_vorname'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Nachname UND Vorname. Welche Regel trennt das?',
        erklaerung: '«Name, Vorname» wird am Komma aufgeteilt. Was passiert bei «von Büren, Anna Maria» oder bei Firmen ohne Komma? Aufteilregeln brauchen Ausnahmen, und jemand muss sie festlegen.',
        transform: (r) => teil(r.name_vorname, 0) },
      { id: 'vorname', label: 'Vorname', quellen: ['name_vorname'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Nachname UND Vorname. Welche Regel trennt das?',
        erklaerung: 'Gleiche Aufteilung wie beim Nachnamen: der Teil nach dem Komma.',
        transform: (r) => teil(r.name_vorname, 1) },
      { id: 'geburtsdatum', label: 'Geburtsdatum', quellen: ['geb_dat'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (JJJJ-MM-TT vs. TT.MM.JJJJ).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 1980-03-14 wird zu 14.03.1980. Eine einfache, sichere Umwandlung.',
        transform: (r) => datumCH(r.geb_dat) },
      { id: 'plz', label: 'PLZ', quellen: ['plz'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format.', transform: (r) => r.plz },
      { id: 'ort', label: 'Ort', quellen: ['ort'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format.', transform: (r) => r.ort },
      { id: 'mobile', label: 'Telefon', quellen: ['telefon'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber das CRM will das internationale Format.',
        erklaerung: '044 123 45 67 wird zu +41441234567. Ausländische Nummern oder «Büro: …» im Feld brauchen eine Regel für Fehlerfälle.',
        transform: (r) => telE164(r.telefon) },
      { id: 'email', label: 'E-Mail', quellen: ['email'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Aber: Im Kernbankensystem ist sie für Korrespondenz gedacht, im CRM für Kampagnen. Gilt die Einwilligung für Werbung automatisch mit?',
        transform: (r) => r.email },
      { id: 'status', label: 'Status', quellen: ['status_code'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (A/S/V/G vs. Aktiv/Inaktiv/Interessent). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Tabelle unten zeigt, warum das keine reine Technikfrage ist.',
        transform: (r) => STATUS[r.status_code] || 'Aktiv' },
      { id: 'segment', label: 'Segment', quellen: ['segment'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: Im Kernbankensystem ist «Segment» eine regulatorische Einstufung (PK/GK/PB), im CRM eine Marketing-Zielgruppe (Young/Family/…). Es gibt keine korrekte Übersetzung. Ein Fachentscheid ist nötig, und dazu gehört ein gemeinsames Glossar.' },
      { id: 'notiz', label: 'Notiz', quellen: ['bemerkung'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im CRM sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Notiz im CRM sieht.',
        erklaerung: 'Nicht migrieren, bis Datenschutz und Compliance entschieden haben. In den Bemerkungen stehen Gesundheitsangaben (Schwangerschaft) und ein Geldwäscherei-Verdacht. Im CRM sieht das auch Marketing. Beim Verdacht wäre das sogar ein Risiko, den Kunden ungewollt zu warnen («Tipping-off»).' },
    ],
    wertetabelle: {
      quellFeld: 'status_code',
      zielFeld: 'status',
      titel: 'Status-Codes übersetzen',
      quellwerte: [
        { code: 'A', label: 'aktiv' },
        { code: 'S', label: 'saldiert' },
        { code: 'V', label: 'verstorben' },
        { code: 'G', label: 'gesperrt' },
      ],
      zielwerte: ['Aktiv', 'Inaktiv', 'Interessent'],
      loesung: { A: 'Aktiv', S: 'Inaktiv', V: 'Inaktiv', G: 'entscheid' },
      erklaerungen: {
        A: 'Eindeutig.',
        S: 'Saldiert heisst: Die Beziehung ist beendet. Im CRM ist das «Inaktiv», nicht «Interessent», auch wenn Marketing die Person gern wieder ansprechen würde.',
        V: '«Inaktiv», wobei wichtige Information verloren geht: Das CRM weiss nicht, dass die Person verstorben ist. Es braucht zusätzlich eine Kontaktsperre, sonst bekommt die Erbengemeinschaft Geburtstagswünsche.',
        G: 'Kein Zielwert passt. «Aktiv» würde Werbung an einen gesperrten Kunden schicken, «Inaktiv» oder ein neuer Wert «Gesperrt» würde den Beraterinnen den Grund verraten. Das muss Compliance entscheiden, nicht das Integrationsteam.',
      },
      standardHinweis: 'Das Integrationsteam hat programmiert: Unbekannte Codes werden zu «Aktiv». Das ist ein häufiger, gut gemeinter Standardwert.',
    },
    synonyme: [['bemerkung', 'notiz'], ['telefon', 'mobile'], ['gebdat', 'geburtsdatum']],
    qualitaetsregeln: [
      { id: 'kontakt', text: 'Kein Kontaktweg (weder Telefon noch E-Mail)', verletzt: (z) => !z.mobile && !z.email },
      { id: 'dublette', text: 'Dublette: gleicher Name und gleiches Geburtsdatum wie ein anderer Datensatz',
        verletzt: (z, alle) => alle.filter((x) => x.nachname === z.nachname && x.vorname === z.vorname && x.geburtsdatum === z.geburtsdatum).length > 1 },
      { id: 'offen', text: 'Status nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.status).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Neuer Status «N» – nachrichtenlos',
      beschreibung:
        'Drei Monate nach dem Start: Operations führt im Kernbankensystem den Status <strong>N = nachrichtenlos</strong> ein. ' +
        'Gemeint sind Kundinnen und Kunden, zu denen die Bank keinen Kontakt mehr hat. Für sie gelten besondere Sorgfaltspflichten. ' +
        'Die Änderung steht in den Release Notes des Kernbankensystems. Das CRM-Team liest sie nicht.',
      datensaetze: datensaetzeA.map((d) => (d._id === 'A6' ? { ...d, status_code: 'N' } : d._id === 'A2' ? { ...d } : d))
        .concat([{ _id: 'A7', partner_nr: '100240', name_vorname: 'Studer, Marco', geb_dat: '1948-09-21', plz: '6003', ort: 'Luzern', telefon: '041 222 33 44', email: 'm.studer@sunrise.ch', status_code: 'N', segment: 'PK', bemerkung: '' }]),
      betroffen: ['A6', 'A7'],
      wirkung:
        'Der neue Code «N» steht in keiner Wertetabelle. Die Integration setzt ihn still auf den Standardwert «Aktiv». ' +
        'Zwei nachrichtenlose Kunden erscheinen im CRM als aktiv und landen in der nächsten Kampagne. Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, was der neue Status «N» im CRM bedeuten soll',
        hinweis: 'Typisch: der Data Owner des Kundenstamms (Fachbereich Kernbank / Operations), zusammen mit Compliance. Das Integrationsteam setzt um, entscheidet aber nicht über die Bedeutung.' },
      { id: 'z2', entscheid: 'Sicherstellen, dass unbekannte Codes einen Alarm auslösen statt still «Aktiv» zu werden',
        hinweis: 'Geteilt: Der Data Steward definiert die Regel («unbekannter Code = Fehler»), die IT baut die Prüfung, und jemand muss den Alarm auch lesen.' },
      { id: 'z3', entscheid: 'Entscheiden, ob Bemerkungen aus dem Kernbankensystem ins CRM dürfen',
        hinweis: 'Datenschutz / Compliance, auf Antrag des Fachbereichs. Besonders schützenswerte Daten und Geldwäscherei-Hinweise sind keine Frage der Technik.' },
      { id: 'z4', entscheid: 'Die Dublette «Anna Muster» (zwei Partner-Nummern) bereinigen',
        hinweis: 'An der Quelle: Fachbereich Kernbank. Ein CRM, das Dubletten «zusammenmappt», versteckt das Problem nur.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass nachrichtenlose Kunden plötzlich Werbung erhalten?',
      optionen: [
        { id: 'kunde', text: 'Eine Kundenberaterin, wenn sich Angehörige beschweren',
          einordnung: 'So passiert es in der Praxis oft: Wochen später, ausgelöst durch Betroffene. Der teuerste Weg, mit Reputationsschaden.' },
        { id: 'monitoring', text: 'Eine automatische Prüfung: «unbekannter Code → Fehler statt Standardwert»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Das Change-Board, weil Änderungen an geteilten Codelisten gemeldet werden müssen',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt einen Datenvertrag zwischen den Systemen voraus, mit Owner, Codeliste und Meldepflicht.' },
        { id: 'revision', text: 'Die interne Revision bei der nächsten Prüfung',
          einordnung: 'Möglich, aber spät, und dann als Feststellung im Bericht.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Golden Record im Kernbankensystem und gemeinsames Kundendatenmodell',
      text: 'Das Kernbankensystem wird verbindlich führend für Identität und Status. Das CRM übernimmt dessen Codeliste unverändert und ergänzt nur eigene Felder (z. B. Marketing-Segment). Für Adressen bietet sich der Schweizer Standard eCH-0010 an.',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Einträge dieselbe Person sind? Würde ein Computer das auch erkennen?',
      'Welches Feld hat Sie am längsten beschäftigt, und war das Problem technisch oder fachlich?',
      'Welchem Vorschlag des Algorithmus hätten Sie blind vertraut? Was sagt das über automatisches Mapping?',
      'Wer würde bei Ihnen den Bruch bemerken, und wer würde ihn beheben?',
      'Ist Mapping bei Ihnen eine Dauerlösung geworden? Wer müsste sich bewegen, damit es anders wird?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
