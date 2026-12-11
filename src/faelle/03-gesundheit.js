/* Fall 3 – Gesundheit: Pflegedokumentation einer Spitex → Abrechnung an Krankenversicherer (fiktive Spitex Lärchenhof) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const KLV = { BAK: 'KLV a', WV: 'KLV b', MED: 'KLV b', DU: 'KLV c', HW: '⚠ Entscheid offen' };
  const datumCH = (iso) => {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}.${m[2]}.${m[1]}` : '';
  };
  const ahvFormat = (s) => {
    const d = String(s || '').replace(/\D/g, '');
    return d.length === 13 ? `${d.slice(0, 3)}.${d.slice(3, 7)}.${d.slice(7, 11)}.${d.slice(11)}` : '';
  };

  const datensaetzeA = [
    { _id: 'A1', einsatz_nr: 'E-50311', klient_nr: '20417', nachname: 'Brunner', vorname: 'Margrit', geb_dat: '1938-04-02', ahv: '7561234567897', versicherer: 'KK Alpenrose', vers_nr: '552301', datum: '14.11.2026', leistung: 'DU', einsatzdauer: '55', pflegebericht: 'Hautrötung am Steiss, Sohn informiert. Wirkt seit dem Tod des Ehemanns niedergeschlagen.' },
    { _id: 'A2', einsatz_nr: 'E-50318', klient_nr: '20533', nachname: 'Brunner-Graf', vorname: 'Margrit', geb_dat: '1938-04-02', ahv: '7561234567897', versicherer: 'KK Alpenrose', vers_nr: '552301', datum: '15.11.2026', leistung: 'WV', einsatzdauer: '40', pflegebericht: 'Ulcus cruris links, Wunde sauber. Trinkt abends regelmässig Alkohol, Hausarzt nicht informiert.' },
    { _id: 'A3', einsatz_nr: 'E-50320', klient_nr: '20388', nachname: 'Rüegg', vorname: 'Walter', geb_dat: '1944-09-11', ahv: '7564418229048', versicherer: 'Mittelland Kranken', vers_nr: '778120', datum: '14.11.2026', leistung: 'BAK', einsatzdauer: '95', pflegebericht: 'Bedarfsabklärung nach Spitalaustritt. Tochter überfordert, Konflikt in der Familie.' },
    { _id: 'A4', einsatz_nr: 'E-50334', klient_nr: '20541', nachname: 'Keller', vorname: 'Anna', geb_dat: '1952-06-23', ahv: '', versicherer: '', vers_nr: '', datum: '16.11.2026', leistung: 'BAK', einsatzdauer: '80', pflegebericht: 'Erstbesuch. Verdacht auf beginnende Demenz, Hausärztin informiert.' },
    { _id: 'A5', einsatz_nr: 'E-50336', klient_nr: '20290', nachname: 'Bernasconi', vorname: 'Luigi', geb_dat: '1936-01-08', ahv: '7569302174633', versicherer: 'Juranova', vers_nr: '310455', datum: '15.11.2026', leistung: 'HW', einsatzdauer: '120', pflegebericht: 'Wohnung stark vernachlässigt. Gefährdungsmeldung an die KESB wird geprüft.' },
    { _id: 'A6', einsatz_nr: 'E-50341', klient_nr: '20388', nachname: 'Rüegg', vorname: 'Walter', geb_dat: '1944-09-11', ahv: '7564418229048', versicherer: 'Mittelland Kranken', vers_nr: '778120', datum: '16.11.2026', leistung: 'MED', einsatzdauer: '25', pflegebericht: 'Medikamente gerichtet und abgegeben, Psychopharmaka nach Plan.' },
  ];

  FAELLE.push({
    id: 'gesundheit',
    nr: 3,
    titel: 'Spitex und Krankenversicherer',
    branche: 'Gesundheit',
    kurz: 'Leistungen aus der Pflegedokumentation sollen jeden Monat automatisch in die Abrechnung an die Krankenversicherer.',
    firma: 'Spitex Lärchenhof (fiktiv)',
    story:
      '<p>Die <strong>Spitex Lärchenhof</strong> pflegt rund 600 Klientinnen und Klienten zu Hause. Die Pflegefachpersonen erfassen jeden Einsatz unterwegs auf dem Tablet in der <strong>Pflegedokumentation</strong>: Klientin, Leistung, Dauer und einen kurzen Pflegebericht.</p>' +
      '<p>Abgerechnet wird in einer separaten <strong>Abrechnungssoftware</strong>. Daraus gehen die Rechnungen elektronisch an die Krankenversicherer. Bisher hat die Administration jeden Monat Hunderte Einsätze von Hand übertragen. ' +
      'Jetzt soll eine Schnittstelle das übernehmen. Der Softwarelieferant fragt: <em>«Welches Feld kommt wohin? Schicken Sie uns die Mapping-Tabelle.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p>Beachten Sie: Auf der anderen Seite steht ein Krankenversicherer. Er prüft jede Rechnung, und er erhält genau das, was im Mapping steht.</p>' +
      '<p class="muted small">Alle Organisationen, Versicherer und Personen sind erfunden. Gleich gelagert bei Pflegeheimen, Physiotherapie oder Spitälern (Klinikinformationssystem ↔ Abrechnung).</p>',
    systemA: {
      name: 'Pflegedokumentation',
      kurzname: 'Pflegedoku',
      rolle: 'Quelle',
      beschreibung: 'Ein Datensatz pro Einsatz, erfasst von den Pflegefachpersonen. Gepflegt von der Pflegeleitung.',
      felder: [
        { id: 'einsatz_nr', name: 'Einsatz-Nr.', typ: 'Text', beschreibung: 'Eindeutige Nummer des Einsatzes.' },
        { id: 'klient_nr', name: 'Klient-Nr.', typ: 'Zahl', beschreibung: 'Nummer der Klientin oder des Klienten, vergeben bei der Aufnahme.' },
        { id: 'nachname', name: 'Nachname', typ: 'Text', beschreibung: 'Nachname der Klientin oder des Klienten.' },
        { id: 'vorname', name: 'Vorname', typ: 'Text', beschreibung: 'Vorname der Klientin oder des Klienten.' },
        { id: 'geb_dat', name: 'Geburtsdatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Geburtsdatum.' },
        { id: 'ahv', name: 'AHV-Nr.', typ: 'Text (13 Ziffern)', beschreibung: 'AHV-Nummer ohne Punkte, wie sie das Tablet speichert.' },
        { id: 'versicherer', name: 'Versicherer', typ: 'Text', beschreibung: 'Krankenversicherer für die obligatorische Krankenpflegeversicherung.' },
        { id: 'vers_nr', name: 'Vers.-Nr.', typ: 'Zahl', beschreibung: 'Versichertennummer beim Krankenversicherer.' },
        { id: 'datum', name: 'Einsatzdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Tag des Einsatzes.' },
        { id: 'leistung', name: 'Leistung', typ: 'Code', beschreibung: 'Interner Leistungscode: BAK = Bedarfsabklärung, WV = Wundversorgung, MED = Medikamente richten und abgeben, DU = Duschen / Körperpflege, HW = Hauswirtschaft.' },
        { id: 'einsatzdauer', name: 'Einsatzdauer', typ: 'Zahl (Minuten)', beschreibung: 'Gesamtzeit des Einsatzes von der Abfahrt bis zum Abschluss, inklusive Wegzeit. Grundlage für die Einsatzplanung.' },
        { id: 'pflegebericht', name: 'Pflegebericht', typ: 'Freitext', beschreibung: 'Beobachtungen der Pflegefachperson für das Pflegeteam.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Abrechnung Krankenversicherer',
      kurzname: 'Abrechnung',
      rolle: 'Ziel',
      beschreibung: 'Rechnungspositionen für die Versicherer. Enthält bereits die von Hand erfassten Positionen der Vormonate.',
      felder: [
        { id: 'klient_nr', name: 'Klient-Nr.', typ: 'Text', beschreibung: 'Verweis auf die Klientin bzw. den Klienten.' },
        { id: 'patient', name: 'Patient/in', typ: 'Text', beschreibung: 'Format «Nachname, Vorname», so wie es auf der Rechnung erscheint.' },
        { id: 'geburtsdatum', name: 'Geburtsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Pflichtangabe auf der Rechnung.' },
        { id: 'ahv_nr', name: 'AHV-Nr.', typ: 'Text (756.XXXX.XXXX.XX)', beschreibung: 'Mit Punkten. Dient dem Versicherer zur Identifikation der versicherten Person.' },
        { id: 'versicherer', name: 'Versicherer', typ: 'Text', beschreibung: 'Rechnungsempfänger.' },
        { id: 'versicherten_nr', name: 'Versicherten-Nr.', typ: 'Text', beschreibung: 'Nummer der versicherten Person beim Versicherer.' },
        { id: 'leistungsdatum', name: 'Leistungsdatum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Tag der Leistung.' },
        { id: 'leistungsart', name: 'Leistungsart (KLV)', typ: 'Auswahl', beschreibung: 'Kategorie der Pflegeleistung nach Art. 7 Abs. 2 KLV: a = Abklärung, Beratung und Koordination; b = Untersuchung und Behandlung; c = Grundpflege. Die Kategorien werden unterschiedlich vergütet.' },
        { id: 'einsatzdauer', name: 'Einsatzdauer', typ: 'Zahl (Stunden, dezimal)', beschreibung: 'Verrechenbare Pflegezeit beim Klienten, ohne Wegzeit.' },
        { id: 'bemerkung', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Freitext zur Rechnungsposition. Wird mit der Rechnung an den Versicherer übermittelt.' },
      ],
      datensaetze: [
        { _id: 'B1', klient_nr: '20417', patient: 'Brunner, Margrit', geburtsdatum: '02.04.1938', ahv_nr: '756.1234.5678.97', versicherer: 'KK Alpenrose', versicherten_nr: '552301', leistungsdatum: '28.10.2026', leistungsart: 'KLV c', einsatzdauer: '0.75', bemerkung: '' },
        { _id: 'B2', klient_nr: '20388', patient: 'Ruegg, Walter', geburtsdatum: '11.09.1944', ahv_nr: '756.4418.2290.48', versicherer: 'Mittelland Kranken', versicherten_nr: '778120', leistungsdatum: '30.10.2026', leistungsart: 'KLV b', einsatzdauer: '0.25', bemerkung: '' },
        { _id: 'B3', klient_nr: '20120', patient: 'Keller, Anna', geburtsdatum: '23.06.1941', ahv_nr: '756.3081.5527.12', versicherer: 'KK Alpenrose', versicherten_nr: '409877', leistungsdatum: '29.10.2026', leistungsart: 'KLV c', einsatzdauer: '1.0', bemerkung: '' },
        { _id: 'B4', klient_nr: '20290', patient: 'Bernasconi, Luigi', geburtsdatum: '08.01.1936', ahv_nr: '756.9302.1746.33', versicherer: 'Juranova', versicherten_nr: '310455', leistungsdatum: '27.10.2026', leistungsart: 'KLV a', einsatzdauer: '1.0', bemerkung: 'Bedarfsabklärung gemäss ärztlicher Anordnung' },
        { _id: 'B5', klient_nr: '20455', patient: 'Odermatt, Josef', geburtsdatum: '17.03.1947', ahv_nr: '756.6620.4183.57', versicherer: 'Mittelland Kranken', versicherten_nr: '781944', leistungsdatum: '31.10.2026', leistungsart: 'KLV b', einsatzdauer: '0.5', bemerkung: '' },
      ],
    },
    matchAufgabe: {
      frage: 'Zu welcher Person in der Abrechnung gehört der Einsatz aus der Pflegedokumentation?',
      loesung: { A1: 'B1', A2: 'B1', A3: 'B2', A4: 'keins', A5: 'B4', A6: 'B2' },
      erklaerungen: {
        A1: 'Margrit Brunner: gleiche Klient-Nr., gleiches Geburtsdatum, gleiche AHV-Nr.',
        A2: 'Auch das ist Margrit Brunner, aber unter einer zweiten Klient-Nr. (20533) und mit Doppelnamen. Gleiche AHV-Nr. und gleiches Geburtsdatum verraten es. Typisch: Nach einem Spitalaufenthalt wurde sie neu aufgenommen statt reaktiviert. Die Dublette liegt in der Quelle, und ihre Einsätze würden auf zwei Rechnungen verteilt.',
        A3: 'Walter Rüegg ist in der Abrechnung als «Ruegg» erfasst, ohne Umlaut. Ein exakter Namensvergleich scheitert, die Klient-Nr. und die AHV-Nr. stimmen.',
        A4: 'Anna Keller gibt es in der Abrechnung, aber mit anderem Geburtsdatum und anderer Klient-Nr. Das ist eine andere Person mit gleichem Namen. Die neue Klientin hat noch keinen Eintrag, und es fehlen AHV-Nr. und Versicherer. Wer nur nach Namen zuordnet, schickt ihre Rechnung an die falsche Versicherung.',
        A5: 'Luigi Bernasconi: gleiche Klient-Nr., gleiche AHV-Nr. Ob dieser Einsatz überhaupt an den Versicherer gehört, ist eine andere Frage (siehe Schritt 2).',
        A6: 'Wieder Walter Rüegg: ein zweiter Einsatz derselben Person. Mehrere Einsätze gehören zu einem Eintrag, das ist hier keine Dublette.',
      },
    },
    zielfelder: [
      { id: 'klient_nr', label: 'Klient-Nr.', quellen: ['klient_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Diese Nummer verbindet Einsatz und Rechnung. Sie hilft aber nur, solange jede Person genau eine Nummer hat. Margrit Brunner hat zwei.',
        transform: (r) => r.klient_nr },
      { id: 'patient', label: 'Patient/in', quellen: ['nachname', 'vorname'], regel: 'zusammenfuehren', alternativ: [],
        teilweise: 'Ein Quellfeld allein reicht nicht. Die Abrechnung will «Nachname, Vorname» in einem Feld.',
        erklaerung: 'Nachname und Vorname werden zu «Nachname, Vorname» zusammengeführt. Zusammenführen ist einfacher als Aufteilen, aber die Rückrichtung geht verloren: Wer später nach Vornamen sucht, muss wieder aufteilen.',
        transform: (r) => [r.nachname, r.vorname].filter(Boolean).join(', ') },
      { id: 'geburtsdatum', label: 'Geburtsdatum', quellen: ['geb_dat'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (JJJJ-MM-TT vs. TT.MM.JJJJ).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 1938-04-02 wird zu 02.04.1938. Eine einfache, sichere Umwandlung.',
        transform: (r) => datumCH(r.geb_dat) },
      { id: 'ahv_nr', label: 'AHV-Nr.', quellen: ['ahv'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Abrechnung will die Schreibweise mit Punkten.',
        erklaerung: '7561234567897 wird zu 756.1234.5678.97. Die Umwandlung ist einfach. Fehlt die Nummer (neue Klientin), bleibt das Feld leer, und das muss jemand bemerken, bevor die Rechnung zurückkommt.',
        transform: (r) => ahvFormat(r.ahv) },
      { id: 'versicherer', label: 'Versicherer', quellen: ['versicherer'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung. In der Praxis wäre hier ein eindeutiger Identifikator des Versicherers robuster als ein Name, der sich bei Fusionen ändert.',
        transform: (r) => r.versicherer },
      { id: 'versicherten_nr', label: 'Versicherten-Nr.', quellen: ['vers_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, nur der Feldname ist etwas anders.',
        transform: (r) => r.vers_nr },
      { id: 'leistungsdatum', label: 'Leistungsdatum', quellen: ['datum'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Gleiches Format, gleiche Bedeutung: Einsatzdatum und Leistungsdatum sind hier dasselbe.',
        transform: (r) => r.datum },
      { id: 'leistungsart', label: 'Leistungsart (KLV)', quellen: ['leistung'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber interne Codes und KLV-Kategorien sind verschieden. Welche Regel übersetzt Codes?',
        erklaerung: 'Die internen Leistungscodes werden über eine Wertetabelle den drei Kategorien nach Art. 7 Abs. 2 KLV zugeordnet. Die Tabelle unten zeigt, wo das keine reine Technikfrage ist.',
        transform: (r) => KLV[r.leistung] || 'KLV c' },
      { id: 'einsatzdauer', label: 'Einsatzdauer', quellen: ['einsatzdauer'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder genau.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder genau.',
        erklaerung: 'Gleicher Name, andere Bedeutung: In der Pflegedoku ist die Einsatzdauer die Gesamtzeit inklusive Wegzeit, in der Abrechnung die verrechenbare Pflegezeit ohne Wegzeit. Minuten in Stunden umrechnen ist leicht, aber dann rechnet die Spitex die Wegzeit als Pflege ab. Die richtige Zahl existiert in der Quelle gar nicht. Die Pflegeleitung muss entscheiden, wie die reine Pflegezeit erfasst wird.' },
      { id: 'bemerkung', label: 'Bemerkung', quellen: ['pflegebericht'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkung erhält.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkung erhält.',
        erklaerung: 'Nicht übertragen. Im Pflegebericht stehen Gesundheitsdaten und Angaben zur sozialen Situation: Alkohol, Psychopharmaka, Familienkonflikte, eine mögliche KESB-Meldung. Das sind besonders schützenswerte Personendaten nach nDSG. Der Versicherer braucht für die Rechnung nur, was zur Prüfung der Leistung nötig ist. Medizinische Angaben gehen in begründeten Fällen gezielt an den Vertrauensarzt oder die Vertrauensärztin des Versicherers, nicht in ein Freitextfeld jeder Rechnung. Dass ein Zielfeld existiert, ist kein Grund, es zu füllen.' },
    ],
    wertetabelle: {
      quellFeld: 'leistung',
      zielFeld: 'leistungsart',
      titel: 'Leistungscodes den KLV-Kategorien zuordnen',
      quellwerte: [
        { code: 'BAK', label: 'Bedarfsabklärung' },
        { code: 'WV', label: 'Wundversorgung' },
        { code: 'MED', label: 'Medikamente richten und abgeben' },
        { code: 'DU', label: 'Duschen / Körperpflege' },
        { code: 'HW', label: 'Hauswirtschaft' },
      ],
      zielwerte: ['KLV a', 'KLV b', 'KLV c'],
      loesung: { BAK: 'KLV a', WV: 'KLV b', MED: 'KLV b', DU: 'KLV c', HW: 'entscheid' },
      erklaerungen: {
        BAK: 'Abklärung, Beratung und Koordination: Kategorie a.',
        WV: 'Wundversorgung ist eine Massnahme der Untersuchung und Behandlung: Kategorie b.',
        MED: 'Medikamente richten und abgeben gehört zur Behandlung: Kategorie b. Wer das als Grundpflege einordnet, rechnet zu tief ab.',
        DU: 'Hilfe bei der Körperpflege ist Grundpflege: Kategorie c.',
        HW: 'Kein Zielwert passt. Hauswirtschaft ist keine Pflegeleistung nach KLV und wird von der obligatorischen Krankenpflegeversicherung nicht bezahlt. Sie geht an die Klientin selbst oder allenfalls an eine Zusatzversicherung. Das muss die Abrechnung entscheiden, nicht die Schnittstelle.',
      },
      standardHinweis: 'Der Softwarelieferant hat programmiert: Unbekannte Codes werden zu «KLV c», weil Grundpflege am häufigsten vorkommt. Das ist ein gut gemeinter Standardwert.',
    },
    synonyme: [['pflegebericht', 'bemerkung'], ['einsatzdatum', 'leistungsdatum'], ['gebdat', 'geburtsdatum']],
    qualitaetsregeln: [
      { id: 'ahv', text: 'AHV-Nr. fehlt oder hat kein gültiges Format', verletzt: (z) => !/^756\.\d{4}\.\d{4}\.\d{2}$/.test(z.ahv_nr || '') },
      { id: 'dublette', text: 'Dublette: gleiche AHV-Nr. unter einer anderen Klient-Nr.',
        verletzt: (z, alle) => !!z.ahv_nr && alle.some((x) => x.ahv_nr === z.ahv_nr && x.klient_nr !== z.klient_nr) },
      { id: 'offen', text: 'Leistungscode nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.leistungsart).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Neuer Leistungscode «PAL» – Palliativ-Einsatz',
      beschreibung:
        'Drei Monate nach dem Start: Die Spitex baut ein Team für <strong>Palliative Care</strong> auf. Die Pflegeleitung führt in der Pflegedokumentation den Code <strong>PAL = Palliativ-Einsatz</strong> ein. ' +
        'Ein solcher Einsatz umfasst oft Koordination mit Ärztin und Angehörigen, Schmerzbehandlung und Körperpflege, also Leistungen aus allen drei Kategorien. ' +
        'Die Änderung steht im internen Newsletter der Pflege. Die Abrechnung und der Softwarelieferant lesen ihn nicht.',
      datensaetze: datensaetzeA.map((d) => (d._id === 'A6' ? { ...d, leistung: 'PAL', einsatzdauer: '70' } : d))
        .concat([{ _id: 'A7', einsatz_nr: 'E-61207', klient_nr: '20455', nachname: 'Odermatt', vorname: 'Josef', geb_dat: '1947-03-17', ahv: '7566620418357', versicherer: 'Mittelland Kranken', vers_nr: '781944', datum: '12.02.2027', leistung: 'PAL', einsatzdauer: '90', pflegebericht: 'Schmerzmittel angepasst nach Rücksprache mit Hausarzt, Gespräch mit Ehefrau.' }]),
      betroffen: ['A6', 'A7'],
      wirkung:
        'Der neue Code «PAL» steht in keiner Wertetabelle. Die Schnittstelle setzt ihn still auf den Standardwert «KLV c». ' +
        'Palliativ-Einsätze gehen als reine Grundpflege an die Versicherer: Koordination und Behandlung fehlen auf der Rechnung, und die Auswertungen der Spitex zeigen weniger Behandlungspflege, als geleistet wurde. Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, wie ein Palliativ-Einsatz («PAL») auf die KLV-Kategorien verteilt wird',
        hinweis: 'Typisch: die Pflegeleitung als Data Owner des Leistungskatalogs, zusammen mit der Abrechnung. Der Softwarelieferant setzt um, entscheidet aber nicht, was eine Leistung ist.' },
      { id: 'z2', entscheid: 'Sicherstellen, dass unbekannte Leistungscodes einen Alarm auslösen statt still «KLV c» zu werden',
        hinweis: 'Geteilt: Der Data Steward definiert die Regel («unbekannter Code = Fehler»), die IT oder der Lieferant baut die Prüfung, und die Abrechnung muss den Alarm auch lesen.' },
      { id: 'z3', entscheid: 'Entscheiden, ob und welche Angaben aus dem Pflegebericht an die Versicherer gehen',
        hinweis: 'Datenschutz, zusammen mit der Pflegeleitung. Besonders schützenswerte Personendaten sind keine Frage der Technik und auch nicht der Bequemlichkeit bei Rückfragen.' },
      { id: 'z4', entscheid: 'Festlegen, was «Einsatzdauer» bedeutet und wie die verrechenbare Pflegezeit erfasst wird',
        hinweis: 'Fachbereich Pflege (Quelle) und Abrechnung (Ziel) gemeinsam, festgehalten in einem Glossar. Gleiche Namen mit verschiedener Bedeutung entstehen dort, wo niemand die Begriffe verantwortet.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass Palliativ-Einsätze als Grundpflege abgerechnet werden?',
      optionen: [
        { id: 'versicherer', text: 'Der Krankenversicherer bei der Rechnungsprüfung',
          einordnung: 'Eher nicht: Eine Rechnung über Grundpflege sieht plausibel aus, und eine zu tiefe Rechnung fällt dem Versicherer selten auf. Bei anderen Fehlern kommen Rückweisungen, aber Wochen später.' },
        { id: 'controlling', text: 'Das Controlling, weil der Ertrag pro Pflegestunde sinkt',
          einordnung: 'Möglich, aber spät und nur als Summe. Bis jemand die Ursache im Mapping findet, sind Monate vergangen.' },
        { id: 'monitoring', text: 'Eine automatische Prüfung: «unbekannter Code → Fehler statt Standardwert»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Der Änderungsprozess, weil neue Leistungscodes vorher der Abrechnung gemeldet werden müssen',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt eine Vereinbarung zwischen Pflege und Abrechnung voraus, mit Owner, Codeliste und Meldepflicht.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Elektronische Rechnungsstandards des Forums Datenaustausch und ein verbindlicher Leistungskatalog',
      text: 'Für den Rechnungsaustausch mit Versicherern sind im Schweizer Gesundheitswesen die XML-Standards des Forums Datenaustausch verbreitet. Sie legen Struktur und Pflichtangaben der Rechnung fest. Die Übersetzung von internen Leistungen in KLV-Kategorien bleibt aber Aufgabe der Spitex: Ein gemeinsamer Leistungskatalog, den Pflege und Abrechnung verbindlich nutzen, macht die Wertetabelle überflüssig.',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Einträge dieselbe Person sind? Hätte der Name allein gereicht?',
      'Welches Feld hat Sie am längsten beschäftigt, und war das Problem technisch, fachlich oder rechtlich?',
      'Welchem Vorschlag des Algorithmus hätten Sie blind vertraut? Was hätte der Versicherer danach erhalten?',
      'Wer würde bei Ihnen merken, dass ein neuer Leistungscode falsch abgerechnet wird, und wer würde es beheben?',
      'Wer müsste sich bewegen: die Pflege, die Abrechnung, die Versicherer oder der Standard? Und wer hat bei Ihnen die Kompetenz dazu?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
