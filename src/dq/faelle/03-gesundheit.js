/* DQ-Fall 3 – Spitex Lärchenhof (fiktiv): Klienten und Leistungen vor der Monatsabrechnung */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const datum = (s) => {
    const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    if (!m) return null;
    const d = new Date(+m[3], +m[2] - 1, +m[1]);
    return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
  };
  const STICHTAG = new Date(2026, 11, 1); // 01.12.2026
  const AHV_FORMAT = /^756\.\d{4}\.\d{4}\.\d{2}$/;
  // Prüfziffer der AHV-Nummer nach EAN-13: Gewichte 1 und 3 abwechselnd über die ersten 12 Ziffern
  const ahvPruefziffer = (s) => {
    const d = String(s || '').replace(/\D/g, '');
    if (d.length !== 13) return false;
    let summe = 0;
    for (let i = 0; i < 12; i++) summe += +d[i] * (i % 2 ? 3 : 1);
    return (10 - (summe % 10)) % 10 === +d[12];
  };
  const VERSICHERER = ['KK Alpenrose', 'Mittelland Kranken', 'Juranova'];
  const ahvGueltig = (z) => AHV_FORMAT.test(z.ahv) && ahvPruefziffer(z.ahv);
  const dauerOk = (z) => /^\d+$/.test(z.dauer) && +z.dauer >= 5 && +z.dauer <= 240;
  const verordnungOk = (z) => { const v = datum(z.verordnung_bis), e = datum(z.datum); return !!v && !!e && v >= e; };

  FAELLE.push({
    id: 'gesundheit',
    nr: 3,
    titel: 'Klienten und Leistungen',
    branche: 'Gesundheit · Spitex',
    firma: 'Spitex Lärchenhof (fiktiv)',
    kurz: 'Vor der Monatsabrechnung an die Krankenkassen: Halten die Daten einer Prüfung stand?',
    story:
      '<p>Die <strong>Spitex Lärchenhof</strong> pflegt rund 600 Klientinnen und Klienten zu Hause. Anfang Dezember gehen die Rechnungen für die Pflegeleistungen im November <strong>elektronisch an die Krankenkassen</strong>. ' +
      'Jede Krankenkasse prüft jede Rechnung maschinell. Was nicht passt, kommt zurück.</p>' +
      '<p>Die Geschäftsleitung bittet Sie, vorher «schnell die Datenqualität zu prüfen». Vor Ihnen liegt ein Auszug aus der Abrechnungssoftware: ein Einsatz pro Zeile, verbunden mit den Stammdaten der Klientin oder des Klienten. ' +
      'Die Stammdaten erfasst die Administration bei der Aufnahme, die Einsätze erfassen die Pflegefachpersonen unterwegs auf dem Tablet.</p>' +
      '<p class="muted small">Gesundheitsdaten sind besonders schützenswerte Personendaten. Der Auszug enthält deshalb bewusst keine Diagnosen und keine Pflegeberichte. Alle Organisationen, Krankenkassen und Personen sind erfunden.</p>',
    zweck: 'Die Monatsabrechnung an die Krankenkassen muss ohne Rückweisungen durchgehen. Jede zurückgewiesene Rechnung bedeutet Nacharbeit in der Administration und verzögert die Zahlung um Wochen.',
    hinweisGenauigkeit: 'Notiz der Pflegefachperson Sandra Imhof: Der Einsatz bei Herrn Ernst Zbinden am 09.11.2026 dauerte 25 Minuten, nicht 52.',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R08:name': 'Es gibt zwei Klientinnen namens Rosa Huber: Jahrgang 1939 und Jahrgang 1951, mit verschiedenen AHV-Nummern und Krankenkassen. Gleicher Name heisst nicht gleiche Person.',
      'R06:geb_dat': 'Frau Lehmann ist 101 Jahre alt. Das ist selten, aber in der Spitex nicht aussergewöhnlich, und das Datum ist korrekt.',
      'R09:dauer': '10 Minuten sind für eine kurze Medikamentenabgabe realistisch. Kurz heisst nicht falsch.',
    },
    datensatz: {
      name: 'Leistungen November 2026 (Auszug)',
      felder: [
        { id: 'klient_nr', name: 'Klient-Nr.' },
        { id: 'name', name: 'Name' },
        { id: 'geb_dat', name: 'Geburtsdatum' },
        { id: 'ahv', name: 'AHV-Nr.' },
        { id: 'versicherer', name: 'Versicherer' },
        { id: 'vers_nr', name: 'Versicherten-Nr.' },
        { id: 'verordnung_bis', name: 'Verordnung gültig bis' },
        { id: 'datum', name: 'Einsatzdatum' },
        { id: 'dauer', name: 'Dauer (Min.)' },
      ],
      zeilen: [
        { _id: 'R01', klient_nr: '30101', name: 'Bühler Margrit', geb_dat: '12.05.1937', ahv: '756.3812.9401.77', versicherer: 'KK Alpenrose', vers_nr: '481120', verordnung_bis: '31.03.2027', datum: '03.11.2026', dauer: '45' },
        { _id: 'R02', klient_nr: '30102', name: 'Steiner Hedwig', geb_dat: '22.08.1941', ahv: '756.5207.3184.62', versicherer: 'Mittelland Kranken', vers_nr: '772341', verordnung_bis: '28.02.2027', datum: '04.11.2026', dauer: '30' },
        { _id: 'R03', klient_nr: '30103', name: 'Gerber Paul', geb_dat: '09.12.1944', ahv: '756.3047.5921', versicherer: 'Juranova', vers_nr: '310877', verordnung_bis: '30.04.2027', datum: '05.11.2026', dauer: '60' },
        { _id: 'R04', klient_nr: '30104', name: 'Zbinden Ernst', geb_dat: '17.03.1939', ahv: '756.9172.4038.57', versicherer: 'KK Alpenrose', vers_nr: '483002', verordnung_bis: '31.01.2027', datum: '09.11.2026', dauer: '52' },
        { _id: 'R05', klient_nr: '30105', name: 'Huber Rosa', geb_dat: '02.06.1939', ahv: '756.6420.1857.32', versicherer: '', vers_nr: '314409', verordnung_bis: '31.05.2027', datum: '10.11.2026', dauer: '40' },
        { _id: 'R06', klient_nr: '30106', name: 'Lehmann Frieda', geb_dat: '03.02.1925', ahv: '756.2705.8341.93', versicherer: 'Mittelland Kranken', vers_nr: '770918', verordnung_bis: '31.12.2026', datum: '11.11.2026', dauer: '35' },
        { _id: 'R07', klient_nr: '30107', name: 'Rochat Jean', geb_dat: '21.10.1948', ahv: '756.1583.0692.71', versicherer: 'Juranova', vers_nr: '312240', verordnung_bis: '30.06.2027', datum: '12.11.2026', dauer: '600' },
        { _id: 'R08', klient_nr: '30108', name: 'Huber Rosa', geb_dat: '14.11.1951', ahv: '756.8339.0146.22', versicherer: 'Alpenrose KK', vers_nr: '486731', verordnung_bis: '28.02.2027', datum: '13.11.2026', dauer: '50' },
        { _id: 'R09', klient_nr: '30109', name: 'Ammann Kurt', geb_dat: '30.01.1946', ahv: '756.4091.7235.81', versicherer: 'Mittelland Kranken', vers_nr: '', verordnung_bis: '31.03.2027', datum: '16.11.2026', dauer: '10' },
        { _id: 'R10', klient_nr: '30110', name: 'Bieri Anna', geb_dat: '08.07.1943', ahv: '756.7264.5081.90', versicherer: 'Juranova', vers_nr: '315502', verordnung_bis: '30.09.2026', datum: '17.11.2026', dauer: '45' },
        { _id: 'R11', klient_nr: '30128', name: 'Steiner Hedwig', geb_dat: '22.08.1941', ahv: '756.5207.3184.62', versicherer: 'Mittelland Kranken', vers_nr: '772341', verordnung_bis: '28.02.2027', datum: '18.11.2026', dauer: '30' },
        { _id: 'R12', klient_nr: '30111', name: 'Wenger Theo', geb_dat: '05.04.1950', ahv: '756.5810.3726.46', versicherer: 'KK Alpenrose', vers_nr: '487719', verordnung_bis: '31.10.2026', datum: '19.11.2026', dauer: '55' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R03', feld: 'ahv', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«756.3047.5921» ist zu kurz: Eine AHV-Nummer hat 13 Ziffern im Format 756.XXXX.XXXX.XX. Die letzten zwei Ziffern fehlen, ein einfacher Formatcheck findet das.' },
      { id: 'M02', zeile: 'R06', feld: 'ahv', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Das Format stimmt, aber die Prüfziffer nicht: In der Mitte sind zwei Ziffern vertauscht (8341 statt 8314). Die letzte Ziffer der AHV-Nummer ist eine Prüfziffer, die genau solche Tippfehler erkennt, wenn man sie prüft.' },
      { id: 'M03', zeile: 'R05', feld: 'versicherer', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Die Krankenkasse fehlt. Ohne Empfänger lässt sich die Rechnung gar nicht verschicken; sie bleibt in der Abrechnung hängen.' },
      { id: 'M04', zeile: 'R08', feld: 'versicherer', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: '«Alpenrose KK» statt «KK Alpenrose»: dieselbe Krankenkasse, anders geschrieben. Die Software findet damit keinen Rechnungsempfänger, und jede Auswertung pro Krankenkasse zählt sie doppelt.' },
      { id: 'M05', zeile: 'R10', feld: 'verordnung_bis', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Die ärztliche Verordnung lief am 30.09.2026 ab, der Einsatz war am 17.11.2026. Ohne gültige Verordnung kann die Krankenkasse die Leistung zurückweisen. Der Wert war einmal richtig, er ist veraltet.' },
      { id: 'M06', zeile: 'R11', feld: 'klient_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Hedwig Steiner gibt es zweimal: gleiche AHV-Nummer, gleiches Geburtsdatum, zwei Klient-Nummern (30102 und 30128). Vermutlich wurde sie nach einem Spitalaufenthalt neu aufgenommen, statt den bestehenden Eintrag zu suchen.' },
      { id: 'M07', zeile: 'R07', feld: 'dauer', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '600 Minuten sind zehn Stunden für einen einzelnen Einsatz. Wahrscheinlich sind 60 gemeint und eine Null zu viel ist hineingerutscht. Eine Plausibilitätsgrenze findet das.' },
      { id: 'M08', zeile: 'R04', feld: 'dauer', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: '52 Minuten sehen völlig plausibel aus, sind aber falsch: Laut Pflegefachperson dauerte der Einsatz 25 Minuten, ein Zahlendreher. Verrechnet würde mehr als doppelt so viel Zeit. Keine Regel findet das, nur der Abgleich mit der Wirklichkeit.' },
      { id: 'M09', zeile: 'R09', feld: 'vers_nr', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Die Versicherten-Nummer fehlt. Die Krankenkasse kann die Rechnung keiner versicherten Person zuordnen.' },
      { id: 'M10', zeile: 'R12', feld: 'verordnung_bis', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Die Verordnung lief am 31.10.2026 ab, knapp drei Wochen vor dem Einsatz. Oft liegt eine Verlängerung der Hausarztpraxis vor, die nur nicht erfasst wurde. Das weiss aber niemand, bevor jemand nachfragt.' },
    ],
    regeln: [
      { id: 'r_klientnr', feld: 'klient_nr', dimension: 'gueltigkeit', text: 'Klient-Nr. hat 5 Ziffern', pruefe: (z) => /^\d{5}$/.test(z.klient_nr) },
      { id: 'r_dublette', feld: 'klient_nr', dimension: 'eindeutigkeit', text: 'Gleiche AHV-Nr. heisst gleiche Klient-Nr. (keine Person doppelt aufgenommen)',
        pruefe: (z, alle) => !alle.some((x) => alle.indexOf(x) < alle.indexOf(z) && x.ahv && x.ahv === z.ahv && x.klient_nr !== z.klient_nr) },
      { id: 'r_name', feld: 'name', dimension: 'vollstaendigkeit', text: 'Name ist ausgefüllt', pruefe: (z) => !!String(z.name || '').trim() },
      { id: 'r_geb', feld: 'geb_dat', dimension: 'gueltigkeit', text: 'Geburtsdatum ist ein mögliches Datum nach 1905',
        pruefe: (z) => { const d = datum(z.geb_dat); return !!d && d.getFullYear() > 1905 && d < STICHTAG; } },
      { id: 'r_ahv_format', feld: 'ahv', dimension: 'gueltigkeit', text: 'AHV-Nr. im Format 756.XXXX.XXXX.XX', pruefe: (z) => AHV_FORMAT.test(z.ahv) },
      { id: 'r_ahv_pz', feld: 'ahv', dimension: 'gueltigkeit', text: 'Prüfziffer der AHV-Nr. stimmt (wenn das Format stimmt)', pruefe: (z) => !AHV_FORMAT.test(z.ahv) || ahvPruefziffer(z.ahv) },
      { id: 'r_versicherer', feld: 'versicherer', dimension: 'konsistenz', text: 'Versicherer ist ausgefüllt und steht so in der Versichererliste', pruefe: (z) => VERSICHERER.includes(z.versicherer) },
      { id: 'r_versnr', feld: 'vers_nr', dimension: 'vollstaendigkeit', text: 'Versicherten-Nr. ist ausgefüllt', pruefe: (z) => !!String(z.vers_nr || '').trim() },
      { id: 'r_verordnung', feld: 'verordnung_bis', dimension: 'aktualitaet', text: 'Verordnung ist am Einsatzdatum noch gültig', pruefe: verordnungOk },
      { id: 'r_datum', feld: 'datum', dimension: 'gueltigkeit', text: 'Einsatzdatum liegt im Abrechnungsmonat November 2026',
        pruefe: (z) => { const d = datum(z.datum); return !!d && d.getFullYear() === 2026 && d.getMonth() === 10; } },
      { id: 'r_dauer', feld: 'dauer', dimension: 'gueltigkeit', text: 'Dauer zwischen 5 und 240 Minuten', pruefe: dauerOk },
    ],
    kritischeFelder: ['ahv', 'versicherer', 'vers_nr', 'verordnung_bis', 'dauer'],
    operationen: [
      { id: 'o_vers', art: 'gut', text: 'Schreibweisen der Versicherer auf die Versichererliste abbilden', behebt: ['M04'], aufwand: 'Klein, eine Zuordnungstabelle',
        begruendung: 'Sicher und nachvollziehbar: «Alpenrose KK» ist eindeutig die KK Alpenrose. Die Zuordnungstabelle lässt sich dokumentieren und bei jedem Lauf wiederverwenden.',
        wirkung: (zs) => zs.map((z) => (z.versicherer === 'Alpenrose KK' ? { ...z, versicherer: 'KK Alpenrose' } : z)) },
      { id: 'o_ahvdub', art: 'gut', text: 'Doppelte Klientinnen über die AHV-Nr. finden und von Hand zusammenführen', behebt: ['M06'], aufwand: 'Klein bis mittel, je Fall eine Prüfung',
        begruendung: 'Die AHV-Nummer identifiziert eine Person eindeutig, Name und Geburtsdatum bestätigen den Treffer. Die Administration prüft jeden Fall und führt die Einsätze unter der älteren Klient-Nummer zusammen.',
        wirkung: (zs) => zs.map((z) => (z._id === 'R11' ? { ...z, klient_nr: '30102' } : z)) },
      { id: 'o_dub', art: 'fallstrick', text: 'Klientinnen und Klienten mit gleichem Namen automatisch zusammenführen', behebt: ['M06'], aufwand: 'Klein',
        schaden: 'Die beiden Rosa Huber (Jahrgang 1939 und 1951) sind jetzt eine Person. Die Einsätze der jüngeren Frau Huber hängen an der Klient-Nummer der älteren, und Gesundheitsdaten zweier Menschen sind vermischt. Rechnungen gehen an die falsche Krankenkasse, und das ist zugleich ein Datenschutzproblem.',
        begruendung: 'Die echte Dublette Hedwig Steiner ist weg, aber die Regel war zu grob. Namensgleichheit ist kein Beweis für dieselbe Person. Zusammenführen braucht ein eindeutiges Merkmal wie die AHV-Nummer und im Zweifel einen Menschen.',
        wirkung: (zs) => zs.map((z) => { const erst = zs.find((x) => x.name.toLowerCase() === z.name.toLowerCase()); return { ...z, klient_nr: erst.klient_nr }; }) },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Standardwerten füllen (häufigste Krankenkasse, Versicherten-Nr. 000000)', behebt: [], aufwand: 'Klein',
        schaden: 'Die Rechnung für Frau Huber geht an die KK Alpenrose, obwohl niemand weiss, ob sie dort versichert ist. Herr Ammann bekommt die Versicherten-Nr. 000000. Beide Rechnungen kommen zurück, und die Kennzahl Vollständigkeit meldet trotzdem 100 %.',
        begruendung: 'Standardwerte sind keine Daten. Sie verstecken die Lücke vor jeder Messung und verschieben den Fehler zur Krankenkasse, wo er teurer wird.',
        wirkung: (zs) => zs.map((z) => ({ ...z, versicherer: z.versicherer || 'KK Alpenrose', vers_nr: z.vers_nr || '000000' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Einsätze mit ungültigen Werten aus der Abrechnung löschen', behebt: [], aufwand: 'Klein',
        schaden: 'Fünf tatsächlich erbrachte Einsätze (Gerber, Lehmann, Rochat, Bieri, Wenger) werden nie verrechnet. Die Pflege hat stattgefunden, das Geld fehlt der Spitex.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Die Leistungen gibt es weiterhin; sie müssen korrigiert und abgerechnet werden, nicht gelöscht.',
        wirkung: (zs) => zs.filter((z) => ahvGueltig(z) && dauerOk(z) && verordnungOk(z)) },
      { id: 'o_karte', art: 'gut', text: 'Beim nächsten Besuch Versichertenkarte prüfen: AHV-Nr., Krankenkasse und Versicherten-Nr. bestätigen', behebt: ['M01', 'M02', 'M03', 'M09'],
        aufwand: 'Mittel: wenige Minuten pro Besuch, aber Koordination zwischen Pflege und Administration',
        begruendung: 'Die Quelle der Wahrheit ist die Karte der Klientin, nicht die Abrechnungssoftware. Fehlende und vertippte Angaben werden so korrekt nachgetragen, nicht geraten.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { R03: { ahv: '756.3047.5921.34' }, R06: { ahv: '756.2705.8314.93' }, R05: { versicherer: 'Juranova' }, R09: { vers_nr: '774415' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei Hausarztpraxen und Pflegeteam: Verordnungen und auffällige Einsatzdauern klären', behebt: ['M05', 'M07', 'M08', 'M10'],
        aufwand: 'Hoch: Telefonate mit Praxen und Rückfragen im Team, rund einen Tag für diese Fälle. Für 600 Klientinnen und Klienten nur mit einem Prozess machbar, nicht als Aktion.',
        begruendung: 'Die einzige Operation, die auch den Zahlendreher bei Herrn Zbinden findet, weil sie die Wirklichkeit fragt. Bei den Verordnungen zeigt sich, ob eine Verlängerung vorliegt, die nur nicht erfasst wurde. Gut, aber teuer. Genau deshalb lohnt es sich, Fehler gar nicht erst entstehen zu lassen.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { R10: { verordnung_bis: '31.05.2027' }, R12: { verordnung_bis: '30.04.2027' }, R07: { dauer: '60' }, R04: { dauer: '25' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass AHV-Nummern mit falschem Format oder falscher Prüfziffer gespeichert werden', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Die Prüfziffer lässt sich bei der Aufnahme sofort prüfen, und die Karte liegt dann noch auf dem Tisch. In der Pipeline lässt sich der Fehler nur noch melden, nicht mehr sicher korrigieren.' },
      { id: 's2', text: 'Einheitliche Schreibweise der Krankenkassen sicherstellen', ideal: 'quelle', akzeptabel: ['pipeline', 'dwh'],
        erklaerung: 'Eine Auswahlliste in der Abrechnungssoftware macht «Alpenrose KK» unmöglich. Eine Zuordnungstabelle in der Pipeline ist die zweitbeste Lösung: Sie korrigiert jeden Monat dieselben Varianten.' },
      { id: 's3', text: 'Jeden Monat messen, wie viele Rechnungen zurückgewiesen werden und warum', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo alle sie sehen und der Verlauf gespeichert wird, typischerweise das Data Warehouse mit einem Dashboard. So sieht die Geschäftsleitung, ob die Massnahmen wirken.' },
      { id: 's4', text: 'Einmalig alle 600 Klientendossiers nach der Einführung der neuen Software auf fehlende Verordnungen prüfen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige Prüfung passt ein dokumentiertes Skript oder Notebook: wiederholbar und nachvollziehbar, ohne gleich eine Pipeline zu bauen. Excel von Hand ist fehleranfällig und hinterlässt keine Spur, wer was geprüft hat.' },
      { id: 's5', text: 'Auffällige Einsatzdauern mit dem Tourenplan abgleichen und Korrekturen vorschlagen', ideal: 'agent', akzeptabel: ['skript'],
        erklaerung: 'Ein KI-Agent kann Abweichungen zwischen geplanter und erfasster Dauer finden und Korrekturen vorschlagen. Entscheiden und protokollieren muss die Pflegefachperson. Und weil es um Gesundheitsdaten geht, muss geklärt sein, wo der Agent läuft und wer die Daten sieht.' },
    ],
    ursachen: [
      { mangelIds: ['M01', 'M02', 'M09'], ursache: 'AHV-Nr. und Versicherten-Nr. werden bei der Aufnahme von Hand abgetippt, ohne Prüfziffer und ohne Pflichtfeld.', massnahme: 'eingabe' },
      { mangelIds: ['M03', 'M04'], ursache: 'Die Krankenkasse ist ein Freitextfeld. Jede Person schreibt den Namen, wie sie ihn kennt.', massnahme: 'auswahl' },
      { mangelIds: ['M06'], ursache: 'Nach einem Spitalaufenthalt wird die Klientin neu aufgenommen, ohne nach dem bestehenden Eintrag zu suchen.', massnahme: 'dubletten' },
      { mangelIds: ['M05', 'M10'], ursache: 'Niemand ist dafür zuständig, ablaufende Verordnungen rechtzeitig bei der Hausarztpraxis zu erneuern und zu erfassen.', massnahme: 'owner' },
      { mangelIds: ['M07', 'M08'], ursache: 'Die Dauer wird oft erst abends aus dem Gedächtnis nachgetragen, statt direkt beim Einsatz.', massnahme: 'schulung' },
    ],
    hygiene: { neuProMonat: 0.035, nachBereinigung: 0.04 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie der Geschäftsleitung zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hätte trotzdem Patientinnen, Krankenkassen oder die Spitex geschädigt?',
      'Wo wird bei Ihnen heute bereinigt, und wo müsste es eigentlich passieren?',
      'Was müsste bei der Aufnahme und beim Einsatz passieren, damit die Administration nicht mehr hinterherputzt?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
