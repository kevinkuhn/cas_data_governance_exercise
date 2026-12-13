/* DQ-Fall 6 – Alvra Telecom AG (fiktiv): Abo-Bestand vor der Preisanpassung */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const STICHTAG = new Date(2026, 11, 1); // 01.12.2026
  const datum = (s) => { const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/); if (!m) return null; const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null; };
  const TARIFLISTE = ['S10', 'S40', 'SUN', 'DX']; // offizielle Tarifliste, gültig ab 01.01.2021
  const MIGRATION = { P07: 'S10', Sun: 'SUN', sun: 'SUN' }; // Migrationstabelle des Produktmanagements
  const E164 = /^\+417\d{8}$/;
  const ziffern = (s) => String(s || '').replace(/\D/g, '').replace(/^0/, '41');
  const emailOk = (s) => /^[^@\s,]+@[^@\s,]+\.[a-z]{2,}$/i.test(s);

  FAELLE.push({
    id: 'telekom',
    nr: 6,
    titel: 'Abonnemente',
    branche: 'Telekommunikation',
    firma: 'Alvra Telecom AG (fiktiv)',
    kurz: 'Vor der Preisanpassung: Erreicht die Ankündigung wirklich alle Betroffenen?',
    story:
      '<p>Die <strong>Alvra Telecom AG</strong> passt per 1. März 2027 die Preise mehrerer Mobile-Tarife an. ' +
      'Die AGB von Alvra verlangen, dass alle betroffenen Kundinnen und Kunden die Änderung <strong>mindestens einen Monat vorher</strong> erhalten. ' +
      'Wer nichts erfährt, ruft nach der ersten höheren Rechnung die Hotline an, und am Ende stehen Gutschriften und Beschwerden.</p>' +
      '<p>Billing Operations soll vorher «kurz die Datenqualität prüfen». Vor Ihnen liegt ein Auszug aus dem Abo-Bestand des Billing-Systems. ' +
      'Ein Abo ist eine Rufnummer mit einem Tarif; mehrere Abos können am selben Rechnungskonto hängen (die ganze Familie, alle Geräte einer Firma). ' +
      'Erfasst werden die Abos in den Shops, an der Hotline und über die Schnittstelle zum Shop-CRM.</p>' +
      '<p class="muted small">Offizielle Tarifliste seit 2021: S10, S40, SUN (Unlimited), DX (nur Daten). Der Alttarif P07 wurde 2021 abgelöst; alle Abos hätten migriert werden sollen.</p>',
    zweck: 'Alvra Telecom passt per 1. März 2027 die Preise mehrerer Tarife an. Alle Betroffenen müssen die Ankündigung mindestens einen Monat vorher erhalten, sonst drohen Beschwerden, Gutschriften und ein Vertrauensverlust.',
    hinweisGenauigkeit: 'Notiz aus dem Callcenter vom 24.11.2026: Herr Markus Huber hat angerufen. Die Nummer +41 78 655 90 12 nutzt seit Vertragsbeginn seine Tochter Lea, sie ist 15.',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R04:nutzer': 'Das Abo DX ist eine Datenbox für das WLAN in der Werkstatt. Hier telefoniert niemand, ein leeres Feld «Nutzer/in» ist korrekt.',
      'R12:vertragsbeginn': 'Den 29.02.2024 gibt es: 2024 war ein Schaltjahr. Ungewohnt heisst nicht falsch.',
      'R11:portierung': 'Die Portierung läuft seit fünf Tagen. Dass der Import noch aussteht, ist hier ein aktueller, korrekter Stand.',
      'R05:mlz_bis': 'Seit 2009 gilt für dieses Abo keine Mindestlaufzeit mehr. Leer ist hier die richtige Antwort.',
    },
    datensatz: {
      name: 'Abo-Bestand Billing (Auszug)',
      felder: [
        { id: 'abo_nr', name: 'Abo-Nr.' },
        { id: 'konto_nr', name: 'Rechnungskonto' },
        { id: 'rufnummer', name: 'Rufnummer' },
        { id: 'tarif', name: 'Tarifcode' },
        { id: 'vertragsbeginn', name: 'Vertragsbeginn' },
        { id: 'mlz_bis', name: 'Mindestlaufzeit bis' },
        { id: 'nutzer', name: 'Nutzer/in' },
        { id: 'email', name: 'E-Mail' },
        { id: 'portierung', name: 'Portierungsstatus' },
      ],
      zeilen: [
        { _id: 'R01', abo_nr: 'AB-4471203', konto_nr: '7001-2231', rufnummer: '+41794123308', tarif: 'S40', vertragsbeginn: '01.04.2023', mlz_bis: '31.03.2025', nutzer: 'Markus Huber', email: 'markus.huber@gmx.ch', portierung: 'keine' },
        { _id: 'R02', abo_nr: 'AB-4471204', konto_nr: '7001-2231', rufnummer: '+41786559012', tarif: 'S10', vertragsbeginn: '15.01.2024', mlz_bis: '14.01.2026', nutzer: 'Markus Huber', email: 'markus.huber@gmx.ch', portierung: 'keine' },
        { _id: 'R03', abo_nr: 'AB-3908815', konto_nr: '7002-0458', rufnummer: '+41763312044', tarif: 'Sun', vertragsbeginn: '01.09.2022', mlz_bis: '31.08.2024', nutzer: 'Daniel Frei', email: 'buchhaltung@garage-frei.ch', portierung: 'abgeschlossen' },
        { _id: 'R04', abo_nr: 'AB-3908816', konto_nr: '7002-0458', rufnummer: '0795406613', tarif: 'DX', vertragsbeginn: '01.09.2022', mlz_bis: '31.08.2024', nutzer: '', email: 'buchhaltung@garage-frei.ch', portierung: 'keine' },
        { _id: 'R05', abo_nr: 'AB-1102937', konto_nr: '7003-1187', rufnummer: '+41798224175', tarif: 'P07', vertragsbeginn: '05.11.2009', mlz_bis: '', nutzer: 'Rosa Bianchi', email: 'rosa.bianchi@bluewin.ch', portierung: 'keine' },
        { _id: 'R06', abo_nr: 'AB-5530412', konto_nr: '7004-3320', rufnummer: '+41774091863', tarif: 'S40', vertragsbeginn: '14.02.2022', mlz_bis: '13.02.2024', nutzer: 'Stefan Keller', email: 'stefan.keller@gmail.com', portierung: 'keine' },
        { _id: 'R07', abo_nr: 'AB-6017740', konto_nr: '7004-3320', rufnummer: '+41774091863', tarif: 'S10', vertragsbeginn: '02.04.2024', mlz_bis: '01.04.2026', nutzer: 'Stefan Keller', email: 'stefan.keller@gmail.com', portierung: 'keine' },
        { _id: 'R08', abo_nr: 'AB-6020018', konto_nr: '7005-0912', rufnummer: '+41762187740', tarif: 'SUN', vertragsbeginn: '10.04.2024', mlz_bis: '09.04.2026', nutzer: 'Jasmin Okafor', email: '', portierung: 'abgeschlossen' },
        { _id: 'R09', abo_nr: 'AB-6104452', konto_nr: '7006-1044', rufnummer: '+41791180235', tarif: 'S40', vertragsbeginn: '01.03.2025', mlz_bis: '28.02.2024', nutzer: 'Thomas Wyss', email: 't.wyss@hispeed.ch', portierung: 'keine' },
        { _id: 'R10', abo_nr: 'AB-6230871', konto_nr: '7007-2290', rufnummer: '+41782240517', tarif: 'S10', vertragsbeginn: '20.08.2026', mlz_bis: '19.08.2028', nutzer: 'Nadia Berisha', email: 'nadia.berisha@gmail.com', portierung: 'Import ausstehend' },
        { _id: 'R11', abo_nr: 'AB-6301125', konto_nr: '7008-0377', rufnummer: '+41779035561', tarif: 'SUN', vertragsbeginn: '26.11.2026', mlz_bis: '25.11.2028', nutzer: 'Corinne Vögeli', email: 'c.voegeli@proton.me', portierung: 'Import ausstehend' },
        { _id: 'R12', abo_nr: 'AB-5899310', konto_nr: '7009-1530', rufnummer: '+41793367702', tarif: 'S40', vertragsbeginn: '29.02.2024', mlz_bis: '28.02.2026', nutzer: 'Beat Zürcher', email: 'beat.zuercher@bluewin,ch', portierung: 'keine' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R04', feld: 'rufnummer', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«0795406613» steht in nationaler Schreibweise. Alle anderen Nummern sind im internationalen Format E.164 (+41…). Der SMS-Versand und die Suche an der Hotline finden diese Nummer nicht.' },
      { id: 'M02', zeile: 'R05', feld: 'tarif', dimension: 'gueltigkeit', alternativ: ['aktualitaet'], regelErkennbar: true,
        erklaerung: 'P07 ist seit 2021 abgelöst und steht nicht mehr in der offiziellen Tarifliste. Die Preisanpassung ist pro Tarif definiert: Für P07 gibt es keinen neuen Preis, Frau Bianchi fällt durch jede Auswahl.' },
      { id: 'M03', zeile: 'R07', feld: 'rufnummer', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Die Nummer +41774091863 hängt an zwei aktiven Abos (R06 und R07). Beim Tarifwechsel im Shop wurde ein neues Abo eröffnet, das alte aber nicht geschlossen. Herr Keller erhält zwei Ankündigungen mit zwei verschiedenen Preisen.' },
      { id: 'M04', zeile: 'R08', feld: 'email', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Keine E-Mail-Adresse. Die Ankündigung geht per E-Mail: Frau Okafor erfährt nichts von der Preisanpassung.' },
      { id: 'M05', zeile: 'R09', feld: 'mlz_bis', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'Die Mindestlaufzeit endet am 28.02.2024, ein Jahr vor dem Vertragsbeginn am 01.03.2025. Gemeint war wohl 28.02.2027, aber welches der beiden Daten stimmt, zeigt nur der Vertrag.' },
      { id: 'M06', zeile: 'R10', feld: 'portierung', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: '«Import ausstehend» seit August. Eine Portierung dauert in der Regel wenige Arbeitstage. Der Status wurde nach dem Abschluss schlicht nicht nachgeführt, und das Abo landet in keiner Liste der aktiven Kunden.' },
      { id: 'M07', zeile: 'R02', feld: 'nutzer', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: '«Markus Huber» sieht völlig plausibel aus, ist aber falsch: Laut Callcenter nutzt seine 15-jährige Tochter Lea die Nummer. Formal ist alles korrekt, keine Regel findet das. Nur das Wissen aus dem Kundengespräch zeigt den Fehler.' },
      { id: 'M08', zeile: 'R12', feld: 'email', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«beat.zuercher@bluewin,ch» enthält ein Komma statt eines Punkts. Die E-Mail kommt nie an, und der Versand meldet nur einen von vielen Bounces.' },
      { id: 'M09', zeile: 'R03', feld: 'tarif', dimension: 'konsistenz', alternativ: ['gueltigkeit'], regelErkennbar: true,
        erklaerung: '«Sun» statt «SUN»: Die Schnittstelle zum Shop-CRM übernimmt den Code so, wie er dort getippt wurde. Eine Auswahl «tarif = SUN» findet die Garage Frei nicht.' },
    ],
    regeln: [
      { id: 'r_abonr', feld: 'abo_nr', dimension: 'gueltigkeit', text: 'Abo-Nr. hat das Format AB- und 7 Ziffern', pruefe: (z) => /^AB-\d{7}$/.test(z.abo_nr) },
      { id: 'r_konto', feld: 'konto_nr', dimension: 'gueltigkeit', text: 'Rechnungskonto hat das Format 9999-9999', pruefe: (z) => /^\d{4}-\d{4}$/.test(z.konto_nr) },
      { id: 'r_e164', feld: 'rufnummer', dimension: 'gueltigkeit', text: 'Rufnummer im Format E.164 (+417 und 8 Ziffern)', pruefe: (z) => E164.test(z.rufnummer) },
      { id: 'r_nummer_eindeutig', feld: 'rufnummer', dimension: 'eindeutigkeit', text: 'Jede Rufnummer gehört zu höchstens einem aktiven Abo',
        pruefe: (z, alle) => alle.findIndex((x) => ziffern(x.rufnummer) === ziffern(z.rufnummer)) === alle.indexOf(z) },
      { id: 'r_tarif', feld: 'tarif', dimension: 'gueltigkeit', text: 'Tarifcode steht in der offiziellen Tarifliste', pruefe: (z) => TARIFLISTE.includes(z.tarif) },
      { id: 'r_beginn', feld: 'vertragsbeginn', dimension: 'gueltigkeit', text: 'Vertragsbeginn ist ein mögliches Datum, nicht in der Zukunft',
        pruefe: (z) => { const d = datum(z.vertragsbeginn); return !!d && d <= STICHTAG; } },
      { id: 'r_mlz', feld: 'mlz_bis', dimension: 'konsistenz', text: 'Mindestlaufzeit endet nach dem Vertragsbeginn (wenn vorhanden)',
        pruefe: (z) => { if (!z.mlz_bis) return true; const b = datum(z.vertragsbeginn), e = datum(z.mlz_bis); return !!b && !!e && e > b; } },
      { id: 'r_nutzer', feld: 'nutzer', dimension: 'vollstaendigkeit', text: 'Nutzer/in ist ausgefüllt (ausser bei reinen Daten-Abos DX)', pruefe: (z) => z.tarif === 'DX' || !!String(z.nutzer || '').trim() },
      { id: 'r_email_voll', feld: 'email', dimension: 'vollstaendigkeit', text: 'E-Mail ist ausgefüllt', pruefe: (z) => !!z.email },
      { id: 'r_email_format', feld: 'email', dimension: 'gueltigkeit', text: 'E-Mail hat ein gültiges Format (wenn vorhanden)', pruefe: (z) => !z.email || emailOk(z.email) },
      { id: 'r_portierung', feld: 'portierung', dimension: 'aktualitaet', text: 'Keine Portierung länger als 30 Tage «ausstehend»',
        pruefe: (z) => { if (!/ausstehend/i.test(z.portierung)) return true; const d = datum(z.vertragsbeginn); return !!d && (STICHTAG - d) / 86400000 <= 30; } },
    ],
    kritischeFelder: ['rufnummer', 'tarif', 'email'],
    operationen: [
      { id: 'o_e164', art: 'gut', text: 'Rufnummern ins Format E.164 vereinheitlichen (079… → +4179…)', behebt: ['M01'], aufwand: 'Klein, eine Regel für alle',
        begruendung: 'Sicher und regelbasiert: Aus «0795406613» wird «+41795406613». Es geht keine Information verloren, und die Regel lässt sich dokumentieren und bei jedem Import wiederholen.',
        wirkung: (zs) => zs.map((z) => {
          if (E164.test(z.rufnummer)) return z;
          const d = String(z.rufnummer || '').replace(/\D/g, '');
          if (/^0\d{9}$/.test(d)) return { ...z, rufnummer: '+41' + d.slice(1) };
          if (/^41\d{9}$/.test(d)) return { ...z, rufnummer: '+' + d };
          return z;
        }) },
      { id: 'o_tarif', art: 'gut', text: 'Tarifcodes über die offizielle Migrationstabelle abgleichen (P07 → S10, «Sun» → SUN)', behebt: ['M02', 'M09'], aufwand: 'Klein bis mittel',
        begruendung: 'Die Zuordnung kommt aus einer verbindlichen Quelle, der Migrationstabelle des Produktmanagements, nicht aus Bauchgefühl. Wichtig: Ein Tarifwechsel ändert den Vertrag. Frau Bianchi muss darüber informiert werden, die Korrektur gehört protokolliert.',
        wirkung: (zs) => zs.map((z) => (MIGRATION[z.tarif] ? { ...z, tarif: MIGRATION[z.tarif] } : z)) },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Platzhaltern füllen (keine@alvra.ch, «unbekannt»)', behebt: [], aufwand: 'Klein',
        schaden: 'Die Ankündigung an Frau Okafor geht an keine@alvra.ch und erreicht niemanden. Die Kennzahl Vollständigkeit meldet trotzdem 100 %, und die Lücke ist in keiner Auswertung mehr sichtbar.',
        begruendung: 'Platzhalter sind keine Daten. Sie verstecken die Lücke vor jeder Messung, und im schlimmsten Fall gilt die Ankündigung als «zugestellt».',
        wirkung: (zs) => zs.map((z) => ({ ...z, email: z.email || 'keine@alvra.ch', nutzer: z.nutzer || 'unbekannt' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Abos mit ungültigen Werten löschen (Rufnummer, Tarifcode, E-Mail)', behebt: [], aufwand: 'Klein',
        schaden: 'Vier zahlende Abos fehlen im Versand, darunter Frau Bianchi mit dem Alttarif, die von der Preisanpassung am stärksten betroffen ist. Die Abos laufen weiter, nur die Ankündigung kommt nicht.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Ein Abo zu löschen, weil ein Feld falsch ist, ist fast nie die richtige Bereinigung.',
        wirkung: (zs) => zs.filter((z) => E164.test(z.rufnummer) && TARIFLISTE.includes(z.tarif) && (!z.email || emailOk(z.email))) },
      { id: 'o_merge', art: 'fallstrick', text: 'Abos automatisch zusammenführen (gleiches Rechnungskonto und gleiche Nutzer/in)', behebt: [], aufwand: 'Klein',
        schaden: 'Das Abo von Lea Huber (R02) verschwindet in dem ihres Vaters, ihre Nummer erhält keine Ankündigung mehr. Bei Stefan Keller bleibt ausgerechnet das gekündigte alte Abo (R06) stehen, das aktuelle (R07) ist weg.',
        begruendung: 'Gleiches Konto und gleicher Name beweisen nicht, dass es dasselbe Abo ist: Eine Familie hat oft mehrere Nummern auf einem Konto. Zusammenführen braucht mehrere Merkmale und im Zweifel einen Menschen.',
        wirkung: (zs) => zs.filter((z, i) => zs.findIndex((x) => `${x.konto_nr}|${x.nutzer}`.toLowerCase() === `${z.konto_nr}|${z.nutzer}`.toLowerCase()) === i) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei Kundendienst und Shops: Kontaktdaten, Vertragsdaten und Nutzer/in bestätigen lassen', behebt: ['M04', 'M05', 'M06', 'M07', 'M08'],
        aufwand: 'Hoch: rund ein Personentag für diese zwölf Abos. Für 300 000 Abos nur mit einem Prozess machbar, nicht als Aktion.',
        begruendung: 'Die einzige Operation, die auch die falsche Nutzerin bei Familie Huber und den Widerspruch bei der Mindestlaufzeit löst, weil sie die Wirklichkeit fragt. Die doppelte Nummer von Herrn Keller bleibt: Das alte Abo muss im Billing ordentlich geschlossen werden. Gut, aber teuer.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { R08: { email: 'j.okafor@outlook.com' }, R09: { mlz_bis: '28.02.2027' }, R10: { portierung: 'abgeschlossen' },
            R02: { nutzer: 'Lea Huber' }, R12: { email: 'beat.zuercher@bluewin.ch' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass Rufnummern in nationaler Schreibweise oder mit Leerschlägen erfasst werden', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Eingabemaske, die jede Schreibweise annimmt und als E.164 speichert, kostet einmal wenig. Später, in der Pipeline, lässt sich zwar umformatieren, aber jedes neue System muss das wieder tun.' },
      { id: 's2', text: 'Beim Tarifwechsel im Shop verhindern, dass eine Nummer an zwei aktiven Abos hängt', ideal: 'quelle', akzeptabel: ['dwh'],
        erklaerung: 'Nur im Billing selbst lässt sich sicherstellen, dass das alte Abo beim Wechsel geschlossen wird. Im Data Warehouse kann man die doppelte Nummer nur noch melden, wenn die Rechnung schon zweimal verschickt ist.' },
      { id: 's3', text: 'Jeden Monat messen, wie viele Portierungen länger als 30 Tage «ausstehend» sind', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo alle sie sehen und der Verlauf gespeichert wird. Das ist typischerweise das Data Warehouse mit einem Dashboard.' },
      { id: 's4', text: 'Einmalig alle Abos mit Alttarifen vor der Preisanpassung über die Migrationstabelle zuordnen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige, grosse Aktion passt ein dokumentiertes Skript oder Notebook: wiederholbar und nachvollziehbar, ohne gleich eine Pipeline zu bauen. Von Hand in Excel geht bei Zehntausenden Abos etwas verloren, und niemand sieht später, was geändert wurde.' },
      { id: 's5', text: 'Callcenter-Notizen durchsuchen und Korrekturen für das Feld Nutzer/in vorschlagen', ideal: 'agent', akzeptabel: ['skript', 'quelle'],
        erklaerung: 'Ein KI-Agent findet in Freitext-Notizen Hinweise wie «nutzt seine Tochter». Entscheiden und protokollieren muss trotzdem ein Mensch, es geht um Personendaten einer Minderjährigen. Noch besser: im Shop bei Vertragsabschluss fragen, wer die Nummer nutzt.' },
    ],
    ursachen: [
      { mangelIds: ['M01', 'M08'], ursache: 'Rufnummer und E-Mail sind im Shop-Tool Freitextfelder ohne Formatprüfung.', massnahme: 'eingabe' },
      { mangelIds: ['M09'], ursache: 'Das Shop-CRM kennt den Tarif als Freitext, die Schnittstelle übernimmt ihn ungeprüft.', massnahme: 'auswahl' },
      { mangelIds: ['M02'], ursache: 'Die Migration der Alttarife 2021 wurde nie abgeschlossen. Niemand ist für den Tarifbestand verantwortlich.', massnahme: 'owner' },
      { mangelIds: ['M03'], ursache: 'Beim Tarifwechsel eröffnet der Shop ein neues Abo, ohne zu prüfen, ob die Nummer schon aktiv ist.', massnahme: 'dubletten' },
      { mangelIds: ['M06'], ursache: 'Der Portierungsstatus wird von Hand nachgeführt; der Portierungsprozess meldet den Abschluss nicht ans Billing zurück.', massnahme: 'vertrag' },
      { mangelIds: ['M04', 'M07', 'M05'], ursache: 'Im Shop fragt niemand systematisch nach E-Mail und Nutzer/in, und Vertragsdaten werden nicht gegengelesen.', massnahme: 'schulung' },
    ],
    hygiene: { neuProMonat: 0.03, nachBereinigung: 0.05 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie Ihrem Management zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hat trotzdem geschadet?',
      'Wo wird bei Ihnen heute bereinigt, und wo müsste es eigentlich passieren?',
      'Wer bei Ihnen weiss, wer ein Produkt tatsächlich nutzt, und wie kommt dieses Wissen ins System?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
