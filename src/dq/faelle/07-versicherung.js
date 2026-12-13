/* DQ-Fall 7 – Brückenstein Versicherungen AG (fiktiv): offene UVG-Schadenfälle vor der Rückstellungsberechnung */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const datum = (s) => { const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
  const FALLARTEN = ['BU', 'NBU', 'BK'];
  const KANTONE = ['AG', 'AI', 'AR', 'BE', 'BL', 'BS', 'FR', 'GE', 'GL', 'GR', 'JU', 'LU', 'NE', 'NW', 'OW', 'SG', 'SH', 'SO', 'SZ', 'TG', 'TI', 'UR', 'VD', 'VS', 'ZG', 'ZH'];
  const FALLART_CODE = { bu: 'BU', nbu: 'NBU', bk: 'BK', berufsunfall: 'BU', freizeit: 'NBU', freizeitunfall: 'NBU', nichtberufsunfall: 'NBU', berufskrankheit: 'BK' };
  const taggeldOk = (s) => /^\d+\.\d{2}$/.test(String(s || ''));
  const dublKey = (x) => `${x.betrieb_nr}|${x.unfalldatum}|${x.fallart}|${x.taggeld}`.toLowerCase();

  FAELLE.push({
    id: 'versicherung',
    nr: 7,
    titel: 'Schadenfälle',
    branche: 'Versicherung',
    firma: 'Brückenstein Versicherungen AG (fiktiv)',
    kurz: 'Vor dem Jahresabschluss: Kann das Aktuariat den offenen Schadenfällen trauen?',
    story:
      '<p>Die <strong>Brückenstein Versicherungen AG</strong> versichert Betriebe gegen Unfall nach UVG. ' +
      'Per 31. Dezember berechnet das <strong>Aktuariat</strong> die Rückstellungen für alle noch offenen Schadenfälle.</p>' +
      '<p>Die Leiterin Aktuariat bittet Sie, vorher «kurz die Datenqualität anzuschauen». Vor Ihnen liegt ein Auszug aus dem Schadensystem. ' +
      'Erfasst werden die Fälle aus Unfallmeldungen der Arbeitgeber, aus dem Online-Portal für Versicherte und von den Fallführenden, ' +
      'die jeden Fall begleiten. Namen und Diagnosen stehen bewusst nicht im Auszug: Für die Berechnung braucht es sie nicht.</p>',
    zweck: 'Per 31. Dezember berechnet das Aktuariat die Rückstellungen für alle offenen Schadenfälle. Zu tiefe Rückstellungen verfälschen den Jahresabschluss und die Solvenzrechnung gegenüber der Aufsicht, zu hohe binden unnötig Kapital.',
    hinweisGenauigkeit: 'Zusatzinfo aus der Fallführung: Zu Schaden 2026-20233 steht in der Notiz vom 21.11.2026: «Nach dem Bericht der Kreisärztin Reserve auf CHF 46\'000 erhöht.»',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R10:kanton': 'AI ist korrekt: das Kürzel für Appenzell Innerrhoden. Ein kleiner Kanton mit wenigen Fällen, aber ein gültiger Code.',
      'R10:taggeld': 'Ein Taggeld von 0.00 ist hier richtig. Das Taggeld der Unfallversicherung beginnt erst am dritten Tag nach dem Unfall. Wer früher wieder arbeitet, erhält keines, und es fallen nur Heilungskosten an.',
      'R12:fall_nr': 'Keine Dublette: Am 14.08.2026 sind auf derselben Baustelle zwei Personen verunfallt. Gleicher Betrieb und gleiches Datum, aber unterschiedliches Taggeld, also zwei Fälle.',
    },
    datensatz: {
      name: 'Offene Schadenfälle UVG (Auszug)',
      felder: [
        { id: 'fall_nr', name: 'Schaden-Nr.' },
        { id: 'betrieb_nr', name: 'Betriebs-Nr.' },
        { id: 'unfalldatum', name: 'Unfalldatum' },
        { id: 'meldedatum', name: 'Meldedatum' },
        { id: 'fallart', name: 'Fallart' },
        { id: 'kanton', name: 'Kanton' },
        { id: 'taggeld', name: 'Taggeld (CHF/Tag)' },
        { id: 'reserve', name: 'Reserve (CHF)' },
        { id: 'letzte_pruefung', name: 'Letzte Fallprüfung' },
      ],
      zeilen: [
        { _id: 'R01', fall_nr: '2026-20114', betrieb_nr: '48812', unfalldatum: '03.02.2026', meldedatum: '05.02.2026', fallart: 'BU', kanton: 'LU', taggeld: '171.20', reserve: "12'400.00", letzte_pruefung: '14.10.2026' },
        { _id: 'R02', fall_nr: '2026-20187', betrieb_nr: '51207', unfalldatum: '11.02.2026', meldedatum: '20.02.2026', fallart: 'NBU', kanton: 'BE', taggeld: '202.30', reserve: "38'500.00", letzte_pruefung: '02.11.2026' },
        { _id: 'R03', fall_nr: '2026-20219', betrieb_nr: '27740', unfalldatum: '21.03.2026', meldedatum: '16.03.2026', fallart: 'NBU', kanton: 'NW', taggeld: '231.40', reserve: "27'000.00", letzte_pruefung: '25.09.2026' },
        { _id: 'R04', fall_nr: '2026-20233', betrieb_nr: '40219', unfalldatum: '06.04.2026', meldedatum: '09.04.2026', fallart: 'BU', kanton: 'SG', taggeld: '189.90', reserve: "16'000.00", letzte_pruefung: '21.11.2026' },
        { _id: 'R05', fall_nr: '2026-20291', betrieb_nr: '33015', unfalldatum: '22.04.2026', meldedatum: '29.04.2026', fallart: 'NBU', kanton: 'ZH', taggeld: '145.60', reserve: '', letzte_pruefung: '03.08.2026' },
        { _id: 'R06', fall_nr: '2026-20305', betrieb_nr: '61123', unfalldatum: '05.05.2026', meldedatum: '07.05.2026', fallart: 'Freizeit', kanton: 'AG', taggeld: '98.70', reserve: "5'200.00", letzte_pruefung: '30.06.2026' },
        { _id: 'R07', fall_nr: '2024-15520', betrieb_nr: '27740', unfalldatum: '12.09.2024', meldedatum: '16.09.2024', fallart: 'BU', kanton: 'NW', taggeld: '254.80', reserve: "92'000.00", letzte_pruefung: '18.03.2025' },
        { _id: 'R08', fall_nr: '2026-20358', betrieb_nr: '48812', unfalldatum: '19.06.2026', meldedatum: '22.06.2026', fallart: 'NBU', kanton: 'LZ', taggeld: '133.10', reserve: "9'800.00", letzte_pruefung: '10.10.2026' },
        { _id: 'R09', fall_nr: '2026-20412', betrieb_nr: '51207', unfalldatum: '11.02.2026', meldedatum: '13.03.2026', fallart: 'NBU', kanton: 'BE', taggeld: '202.30', reserve: "38'500.00", letzte_pruefung: '02.11.2026' },
        { _id: 'R10', fall_nr: '2026-20466', betrieb_nr: '70456', unfalldatum: '08.07.2026', meldedatum: '09.07.2026', fallart: 'BU', kanton: 'AI', taggeld: '0.00', reserve: "1'800.00", letzte_pruefung: '15.09.2026' },
        { _id: 'R11', fall_nr: '2026-20511', betrieb_nr: '39908', unfalldatum: '14.08.2026', meldedatum: '17.08.2026', fallart: 'BU', kanton: 'VS', taggeld: '210,10', reserve: "54'000.00", letzte_pruefung: '20.11.2026' },
        { _id: 'R12', fall_nr: '2026-20512', betrieb_nr: '39908', unfalldatum: '14.08.2026', meldedatum: '17.08.2026', fallart: 'BU', kanton: 'VS', taggeld: '168.40', reserve: "31'000.00", letzte_pruefung: '20.11.2026' },
        { _id: 'R13', fall_nr: '2025-19077', betrieb_nr: '61123', unfalldatum: '03.03.2025', meldedatum: '06.03.2025', fallart: 'BK', kanton: 'AG', taggeld: '187.50', reserve: "41'000.00", letzte_pruefung: '12.06.2025' },
        { _id: 'R14', fall_nr: '2026-20580', betrieb_nr: '52310', unfalldatum: '02.09.2026', meldedatum: '04.09.2026', fallart: 'nbu', kanton: 'TI', taggeld: '176.40', reserve: "14'500.00", letzte_pruefung: '28.10.2026' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R03', feld: 'unfalldatum', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'Der Unfall am 21.03. wurde schon am 16.03. gemeldet. Das geht nicht. Vermutlich ein Zahlendreher (12.03. statt 21.03.), aber welches Datum falsch ist, weiss nur die Fallführung. Das Unfalldatum bestimmt, zu welchem Anfalljahr der Fall in der Berechnung gehört.' },
      { id: 'M02', zeile: 'R05', feld: 'reserve', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Für einen offenen Fall mit laufendem Taggeld fehlt die Reserve. In der Rückstellung zählt dieser Fall heute mit null Franken.' },
      { id: 'M03', zeile: 'R06', feld: 'fallart', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«Freizeit» ist kein Code. Gültig sind BU (Berufsunfall), NBU (Nichtberufsunfall) und BK (Berufskrankheit). Gemeint ist wohl NBU, aber ein Freitext fällt aus jeder Auswertung nach Fallart heraus.' },
      { id: 'M04', zeile: 'R09', feld: 'fall_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Derselbe Unfall ist zweimal erfasst (R02 und R09): gleicher Betrieb, gleiches Unfalldatum, gleiches Taggeld. Einmal hat der Arbeitgeber gemeldet, einmal die versicherte Person über das Portal. Die Reserve von CHF 38\'500 zählt doppelt.' },
      { id: 'M05', zeile: 'R07', feld: 'letzte_pruefung', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Ein grosser Fall (Reserve CHF 92\'000), zuletzt im März 2025 geprüft. Ob die Reserve nach über zwanzig Monaten noch stimmt, weiss niemand.' },
      { id: 'M06', zeile: 'R08', feld: 'kanton', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«LZ» gibt es nicht als Kantonskürzel. Gemeint ist vermutlich LU, der Betrieb 48812 ist in R01 mit LU erfasst. Sicher ist das aber erst nach einer Rückfrage.' },
      { id: 'M07', zeile: 'R04', feld: 'reserve', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: 'CHF 16\'000 sieht plausibel aus und besteht jede Regel. Laut Notiz der Fallführung wurde die Reserve nach dem Bericht der Kreisärztin aber auf CHF 46\'000 erhöht, im System kam die Änderung nie an. Das findet nur, wer mit der Wirklichkeit abgleicht.' },
      { id: 'M08', zeile: 'R13', feld: 'letzte_pruefung', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Zuletzt im Juni 2025 geprüft, also seit fast eineinhalb Jahren nicht mehr angeschaut. Die Grenze von zwölf Monaten ist eine fachliche Festlegung des Hauses, keine Naturkonstante.' },
      { id: 'M09', zeile: 'R11', feld: 'taggeld', dimension: 'gueltigkeit', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: '«210,10» mit Komma statt Punkt. Ein Programm liest das je nach Einstellung als Text, als 210 oder gar nicht, und das Taggeld fehlt in der Hochrechnung.' },
      { id: 'M10', zeile: 'R14', feld: 'fallart', dimension: 'gueltigkeit', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: '«nbu» in Kleinbuchstaben. Für Menschen eindeutig, für einen exakten Abgleich mit der Codeliste nicht: Der Fall fehlt in der Gruppe NBU.' },
    ],
    regeln: [
      { id: 'r_fallnr', feld: 'fall_nr', dimension: 'gueltigkeit', text: 'Schaden-Nr. hat das Format JJJJ-NNNNN', pruefe: (z) => /^\d{4}-\d{5}$/.test(z.fall_nr) },
      { id: 'r_betrieb', feld: 'betrieb_nr', dimension: 'gueltigkeit', text: 'Betriebs-Nr. hat 5 Ziffern', pruefe: (z) => /^\d{5}$/.test(z.betrieb_nr) },
      { id: 'r_melde', feld: 'meldedatum', dimension: 'gueltigkeit', text: 'Meldedatum ist ein gültiges Datum', pruefe: (z) => !!datum(z.meldedatum) },
      { id: 'r_folge', feld: 'unfalldatum', dimension: 'konsistenz', text: 'Unfalldatum liegt nicht nach dem Meldedatum',
        pruefe: (z) => { const u = datum(z.unfalldatum), m = datum(z.meldedatum); return !u || !m || u <= m; } },
      { id: 'r_fallart', feld: 'fallart', dimension: 'gueltigkeit', text: 'Fallart ist BU, NBU oder BK', pruefe: (z) => FALLARTEN.includes(z.fallart) },
      { id: 'r_kanton', feld: 'kanton', dimension: 'gueltigkeit', text: 'Kanton ist eines der 26 amtlichen Kürzel', pruefe: (z) => KANTONE.includes(z.kanton) },
      { id: 'r_taggeld', feld: 'taggeld', dimension: 'gueltigkeit', text: 'Taggeld ist ein Betrag mit Punkt und zwei Nachkommastellen', pruefe: (z) => taggeldOk(z.taggeld) },
      { id: 'r_reserve', feld: 'reserve', dimension: 'vollstaendigkeit', text: 'Reserve ist ausgefüllt', pruefe: (z) => !!String(z.reserve || '').trim() },
      { id: 'r_pruefung', feld: 'letzte_pruefung', dimension: 'aktualitaet', text: 'Fall in den letzten 12 Monaten geprüft',
        pruefe: (z) => { const d = datum(z.letzte_pruefung); return !!d && d >= new Date(2025, 11, 1); } },
      { id: 'r_dublette', feld: 'fall_nr', dimension: 'eindeutigkeit', text: 'Kein Unfall doppelt (gleicher Betrieb, Unfalldatum, Fallart und Taggeld)',
        pruefe: (z, alle) => alle.findIndex((x) => dublKey(x) === dublKey(z)) === alle.indexOf(z) },
    ],
    kritischeFelder: ['unfalldatum', 'fallart', 'reserve', 'letzte_pruefung'],
    operationen: [
      { id: 'o_codes', art: 'gut', text: 'Fallart über eine Codeliste vereinheitlichen («Freizeit», «nbu» → NBU)', behebt: ['M03', 'M10'], aufwand: 'Klein, eine Zuordnungstabelle',
        begruendung: 'Sicher und dokumentierbar: Jeder bekannte Freitext erhält genau einen Code. Was nicht in der Tabelle steht, bleibt stehen und geht an die Fallführung, statt geraten zu werden.',
        wirkung: (zs) => zs.map((z) => (FALLARTEN.includes(z.fallart) || !FALLART_CODE[String(z.fallart).toLowerCase()] ? z : { ...z, fallart: FALLART_CODE[String(z.fallart).toLowerCase()] })) },
      { id: 'o_format', art: 'gut', text: 'Beträge standardisieren (Dezimalkomma → Dezimalpunkt)', behebt: ['M09'], aufwand: 'Klein',
        begruendung: 'Aus «210,10» kann nur 210.10 gemeint sein. Die Regel ist eindeutig, wiederholbar und verändert keinen Betrag. Die Korrektur trotzdem protokollieren.',
        wirkung: (zs) => zs.map((z) => (/^\d+,\d{2}$/.test(z.taggeld) ? { ...z, taggeld: z.taggeld.replace(',', '.') } : z)) },
      { id: 'o_platz', art: 'fallstrick', text: 'Fehlende Reserven mit 0.00 auffüllen', behebt: [], aufwand: 'Klein',
        schaden: 'Der Fall R05 zählt in der Rückstellung weiterhin mit null Franken, obwohl jeden Tag Taggeld fliesst. Nur sieht es jetzt niemand mehr, denn die Kennzahl Vollständigkeit meldet 100 %.',
        begruendung: 'Eine Null ist eine Aussage («dieser Fall kostet nichts»), kein Platzhalter. Sie versteckt die Lücke vor jeder Messung.',
        wirkung: (zs) => zs.map((z) => (String(z.reserve || '').trim() ? z : { ...z, reserve: '0.00' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Schadenfälle mit ungültigen Werten aus dem Auszug löschen', behebt: [], aufwand: 'Klein',
        schaden: 'Vier offene Fälle mit Reserven von zusammen über CHF 80\'000 fehlen in der Berechnung, darunter der Baustellenunfall R11. Die Rückstellung ist zu tief, die Fälle laufen aber weiter.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Ein offener Schadenfall bleibt eine Verpflichtung, auch wenn sein Kantonscode falsch ist.',
        wirkung: (zs) => zs.filter((z) => FALLARTEN.includes(z.fallart) && KANTONE.includes(z.kanton) && taggeldOk(z.taggeld)) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleicher Betrieb und gleiches Unfalldatum, neuester Eintrag bleibt)', behebt: ['M04'], aufwand: 'Klein',
        schaden: 'Die echte Dublette R02/R09 ist bereinigt. Aber auf der Baustelle im Wallis sind zwei Personen verunfallt: Der Fall R11 mit einer Reserve von CHF 54\'000 ist verschwunden.',
        begruendung: 'Gleicher Betrieb und gleicher Tag sind kein Beweis für denselben Unfall. Zusammenführen braucht mehr Merkmale und im Zweifel die Bestätigung der Fallführung.',
        wirkung: (zs) => zs.filter((z, i) => !zs.some((x, j) => j > i && x.betrieb_nr === z.betrieb_nr && x.unfalldatum === z.unfalldatum)) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei der Fallführung: Daten, Reserven und mögliche Dubletten bestätigen lassen',
        behebt: ['M01', 'M02', 'M04', 'M05', 'M06', 'M07', 'M08'],
        aufwand: 'Hoch: rund ein Tag für diese vierzehn Fälle. Für mehrere tausend offene Fälle nur mit einem Prozess machbar, nicht als Aktion vor dem Jahresabschluss.',
        begruendung: 'Die einzige Operation, die auch die nicht nachgetragene Reserve-Erhöhung findet, weil sie die Fallführung fragt. Die bestätigte Dublette R09 wird storniert, nicht gelöscht. Gut, aber teuer. Genau deshalb lohnt es sich, Fehler gar nicht erst entstehen zu lassen.',
        wirkung: (zs) => zs.filter((z) => z._id !== 'R09').map((z) => {
          const fix = { R03: { unfalldatum: '12.03.2026' }, R05: { reserve: "22'000.00" }, R08: { kanton: 'LU' }, R04: { reserve: "46'000.00" },
            R07: { letzte_pruefung: '01.12.2026' }, R13: { letzte_pruefung: '01.12.2026' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass ein Meldedatum vor dem Unfalldatum erfasst wird', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Plausibilitätsprüfung in der Erfassungsmaske kostet einmal wenig, und wer erfasst, kann den Fehler sofort klären. Später lässt er sich nur noch melden, nicht mehr sicher korrigieren.' },
      { id: 's2', text: 'Fallart nur noch als Code BU, NBU oder BK zulassen, auch im Online-Portal', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Auswahlliste statt Freitext beseitigt die Ursache. Eine Zuordnungstabelle in der Pipeline fängt nur ab, was man schon kennt.' },
      { id: 's3', text: 'Jeden Monat messen, wie viele offene Fälle seit über zwölf Monaten nicht geprüft wurden', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo Fallführung, Aktuariat und Management sie sehen und der Verlauf gespeichert wird. Das ist typischerweise das Data Warehouse mit einem Dashboard.' },
      { id: 's4', text: 'Einmalig vor dem Jahresabschluss alle offenen Fälle auf mögliche Dubletten prüfen und eine Liste für die Fallführung erstellen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige Prüfung passt ein dokumentiertes Skript oder Notebook: nachvollziehbar und wiederholbar. Entscheiden, was wirklich eine Dublette ist, muss die Fallführung.' },
      { id: 's5', text: 'Notizen der Fallführung mit der erfassten Reserve abgleichen und Abweichungen vorschlagen', ideal: 'agent', akzeptabel: ['skript'],
        erklaerung: 'Ein KI-Agent kann Freitext-Notizen lesen und auf Widersprüche hinweisen, etwa «Reserve erhöht», aber keine Änderung im System. Entscheiden muss ein Mensch. Die Notizen enthalten Gesundheitsdaten, also besonders schützenswerte Personendaten: Der Agent darf nur in einer geschützten, freigegebenen Umgebung laufen.' },
    ],
    ursachen: [
      { mangelIds: ['M03', 'M10'], ursache: 'Die Fallart ist im Online-Portal und bei Nacherfassungen ein Freitextfeld.', massnahme: 'auswahl' },
      { mangelIds: ['M01', 'M06', 'M09'], ursache: 'Die Erfassungsmaske prüft weder die Reihenfolge der Daten noch Kantonskürzel oder Zahlenformat.', massnahme: 'eingabe' },
      { mangelIds: ['M04'], ursache: 'Arbeitgeber und Versicherte melden über getrennte Kanäle, und neue Meldungen werden nicht mit offenen Fällen abgeglichen.', massnahme: 'dubletten' },
      { mangelIds: ['M02', 'M07'], ursache: 'Fallführende halten neue Erkenntnisse in der Notiz fest, passen die Reserve im System aber nicht nach.', massnahme: 'schulung' },
      { mangelIds: ['M05', 'M08'], ursache: 'Niemand ist dafür verantwortlich, dass offene Fälle regelmässig geprüft werden. Grosse, ruhige Fälle geraten in Vergessenheit.', massnahme: 'owner' },
    ],
    hygiene: { neuProMonat: 0.03, nachBereinigung: 0.04 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie dem Aktuariat zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hätte die Rückstellung trotzdem verfälscht?',
      'Wo wird bei Ihnen heute bereinigt, und wo müsste es eigentlich passieren?',
      'Was müsste an der Quelle passieren, damit vor dem Jahresabschluss niemand mehr hinterherputzt?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
