/* DQ-Fall 8 – Sonnhalde Immobilien AG (fiktiv): Mietobjekte vor dem Portfoliobericht an die Eigentümerin */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const datum = (s) => { const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
  const zahl = (s) => { const t = String(s ?? '').replace(/'/g, '').trim(); return t === '' || isNaN(Number(t)) ? null : Number(t); };
  const CODES = ['BU', 'VK', 'WO', 'LA', 'PP'];
  const CODE_STANDARD = { WOH: 'WO', WOHNEN: 'WO', BUERO: 'BU', 'BÜRO': 'BU' };
  // Auszug aus dem Gebäude- und Wohnungsregister (GWR): EGID → Gebäudeadresse (fiktive Nummern)
  const GWR = {
    502318: 'Baarerstrasse 57, 6300 Zug',
    1504221: 'Allmendstrasse 40, 6010 Kriens',
    1504236: 'Allmendstrasse 40a, 6010 Kriens',
    2203348: 'Rebhaldenweg 3, 6340 Baar',
  };
  const GWR_NACH_ADRESSE = Object.fromEntries(Object.entries(GWR).map(([egid, adr]) => [adr, egid]));
  const mieteOk = (z) => {
    const m = zahl(z.miete);
    if (m == null || m <= 0) return false;
    const f = zahl(z.flaeche);
    if (z.nutzung === 'PP' || f == null || f <= 0) return true;
    return m / f >= 5 && m / f <= 80;
  };

  FAELLE.push({
    id: 'immobilien',
    nr: 8,
    titel: 'Mietobjekte',
    branche: 'Immobilien',
    firma: 'Sonnhalde Immobilien AG (fiktiv)',
    kurz: 'Vor dem Portfoliobericht an die Eigentümerin: Wie gut sind die Mietobjekte erfasst?',
    story:
      '<p>Die <strong>Sonnhalde Immobilien AG</strong> bewirtschaftet in der Zentralschweiz Wohn-, Büro- und Gewerbeliegenschaften. ' +
      'Die grösste Kundin, die <strong>Anlagestiftung Rigiblick</strong> (ebenfalls fiktiv), erwartet im Januar den <strong>jährlichen Portfoliobericht</strong>. ' +
      'Die Zahlen fliessen in die Bewertung der Liegenschaften und in den Bericht an den Stiftungsrat.</p>' +
      '<p>Das Portfolio-Management soll vorher «kurz die Datenqualität prüfen». Vor Ihnen liegt ein Auszug aus der <strong>Bewirtschaftungssoftware</strong>: eine Zeile pro Mieteinheit. ' +
      'Erfasst werden die Daten von den Bewirtschafterinnen und Bewirtschaftern, bei Neuvermietungen, bei Umbauten und bei der Übernahme neuer Mandate.</p>' +
      '<p class="muted small">EGID ist der eidgenössische Gebäudeidentifikator, EWID der eidgenössische Wohnungsidentifikator, beide aus dem Gebäude- und Wohnungsregister (GWR) des Bundesamts für Statistik. ' +
      'Nutzungsart: BU = Büro, VK = Verkauf, WO = Wohnen, LA = Lager, PP = Parkplatz. Laut Erfassungsrichtlinie werden Parkplätze pro Stück geführt, ohne Fläche.</p>',
    zweck: 'Die Anlagestiftung erhält jedes Jahr den Portfoliobericht: Sollmietertrag des kommenden Jahres und Ertrag pro Quadratmeter, getrennt nach Wohnen, Büro, Verkauf, Lager und Parkierung. Die Zahlen fliessen in die Bewertung der Liegenschaften und in den Bericht an den Stiftungsrat.',
    hinweisGenauigkeit: 'Zusatzinfo aus dem Mieterdossier: Im unterschriebenen Mietvertrag für die Wohnung 6120.01.012 (seit 1. April 2026) steht eine Nettomiete von CHF 2\'150 pro Monat.',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R02:ewid': 'Ein leerer EWID ist hier korrekt: Das GWR vergibt den EWID nur für Wohnungen. Ein Ladenlokal (VK) oder ein Büro hat keinen.',
      'R04:adresse': 'Allmendstrasse 40a ist eine eigene Gebäudeadresse mit eigenem EGID. Hausnummern mit Buchstabenzusatz sind in der Schweiz üblich.',
      'R08:mietbeginn': 'Der 01.01.2027 liegt in der Zukunft, ist aber korrekt: Der neue Mietvertrag ist im November unterschrieben worden. Für den Sollmietertrag des kommenden Jahres muss er sogar drin sein.',
    },
    datensatz: {
      name: 'Mietobjekte (Auszug Bewirtschaftungssoftware)',
      felder: [
        { id: 'einheit_nr', name: 'Einheit-Nr.' },
        { id: 'egid', name: 'EGID' },
        { id: 'ewid', name: 'EWID' },
        { id: 'adresse', name: 'Adresse' },
        { id: 'nutzung', name: 'Nutzungsart' },
        { id: 'flaeche', name: 'Fläche m²' },
        { id: 'miete', name: 'Nettomiete mtl. CHF' },
        { id: 'mietbeginn', name: 'Mietbeginn' },
        { id: 'flaeche_geprueft', name: 'Fläche geprüft am' },
      ],
      zeilen: [
        { _id: 'R01', einheit_nr: '4102.01.001', egid: '502318', ewid: '', adresse: 'Baarerstrasse 57, 6300 Zug', nutzung: 'BU', flaeche: '245.0', miete: "6'125.00", mietbeginn: '01.04.2019', flaeche_geprueft: '12.03.2023' },
        { _id: 'R02', einheit_nr: '4102.01.002', egid: '502318', ewid: '', adresse: 'Baarerstrasse 57, 6300 Zug', nutzung: 'VK', flaeche: '180.0', miete: "7'500.00", mietbeginn: '01.10.2021', flaeche_geprueft: '12.03.2023' },
        { _id: 'R03', einheit_nr: '5310.01.001', egid: '1504221', ewid: '', adresse: 'Allmendstrasse 40, 6010 Kriens', nutzung: 'LA', flaeche: '620.0', miete: "5'425.00", mietbeginn: '01.01.2016', flaeche_geprueft: '20.06.2015' },
        { _id: 'R04', einheit_nr: '5310.02.001', egid: '1504236', ewid: '', adresse: 'Allmendstrasse 40a, 6010 Kriens', nutzung: 'BU', flaeche: '0', miete: "2'800.00", mietbeginn: '01.01.2016', flaeche_geprueft: '08.09.2021' },
        { _id: 'R05', einheit_nr: '6120.01.011', egid: '', ewid: '11', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'WO', flaeche: '78.5', miete: "1'890.00", mietbeginn: '01.07.2020', flaeche_geprueft: '05.05.2022' },
        { _id: 'R06', einheit_nr: '6120.01.012', egid: '2203348', ewid: '12', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'WO', flaeche: '101.0', miete: "2'510.00", mietbeginn: '01.04.2026', flaeche_geprueft: '05.05.2022' },
        { _id: 'R07', einheit_nr: '6120.01.021', egid: '2203348', ewid: '21', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'WO', flaeche: '78.5', miete: "22'680.00", mietbeginn: '01.02.2018', flaeche_geprueft: '05.05.2022' },
        { _id: 'R08', einheit_nr: '6120.01.022', egid: '2203348', ewid: '22', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'WOH', flaeche: '101.0', miete: "2'240.00", mietbeginn: '01.01.2027', flaeche_geprueft: '05.05.2022' },
        { _id: 'R09', einheit_nr: '6120.01.011', egid: '2203348', ewid: '11', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'WO', flaeche: '78.5', miete: "1'890.00", mietbeginn: '01.07.2020', flaeche_geprueft: '05.05.2022' },
        { _id: 'R10', einheit_nr: '6120.90.105', egid: '2203348', ewid: '', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'PP', flaeche: '12.5', miete: '140.00', mietbeginn: '01.07.2020', flaeche_geprueft: '' },
        { _id: 'R11', einheit_nr: '6120.90.106', egid: '2203348', ewid: '', adresse: 'Rebhaldenweg 3, 6340 Baar', nutzung: 'PP', flaeche: '', miete: '140.00', mietbeginn: '01.07.2062', flaeche_geprueft: '' },
        { _id: 'R12', einheit_nr: '4102.01.003', egid: '502318', ewid: '', adresse: 'Baarerstrasse 57, 6300 Zug', nutzung: '', flaeche: '95.0', miete: "2'280.00", mietbeginn: '01.03.2024', flaeche_geprueft: '14.02.2009' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R05', feld: 'egid', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Der EGID fehlt. Ohne ihn lässt sich die Wohnung keinem Gebäude im GWR zuordnen, und Auswertungen pro Gebäude zählen sie nicht mit. Die Nachbarwohnungen im selben Haus haben den EGID 2203348.' },
      { id: 'M02', zeile: 'R09', feld: 'einheit_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Die Wohnung 6120.01.011 steht zweimal im Bestand (R05 und R09), gleicher EWID, gleiche Fläche, gleiche Miete. Im Bericht würde ihr Sollmietertrag doppelt gezählt.' },
      { id: 'M03', zeile: 'R08', feld: 'nutzung', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«WOH» ist kein gültiger Code. Gemeint ist wohl WO (Wohnen), aber im Bericht landet die Wohnung in keiner Nutzungsgruppe oder in einer eigenen.' },
      { id: 'M04', zeile: 'R12', feld: 'nutzung', dimension: 'vollstaendigkeit', alternativ: ['gueltigkeit'], regelErkennbar: true,
        erklaerung: 'Die Nutzungsart fehlt. Die Einheit mit 95 m² und CHF 2\'280 Miete fällt damit aus jeder Gruppe im Bericht heraus.' },
      { id: 'M05', zeile: 'R06', feld: 'miete', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: 'CHF 2\'510 sieht völlig plausibel aus, ist aber falsch: Im Mietvertrag stehen CHF 2\'150, ein Zahlendreher. Keine Regel findet das, nur der Abgleich mit dem Vertrag.' },
      { id: 'M06', zeile: 'R07', feld: 'miete', dimension: 'gueltigkeit', alternativ: ['genauigkeit'], regelErkennbar: true,
        erklaerung: 'CHF 22\'680 pro Monat für eine 78,5-m²-Wohnung sind rund 290 Franken pro m² und Monat. Das ist genau das Zwölffache von 1\'890: Hier wurde die Jahresmiete ins Monatsfeld eingetragen.' },
      { id: 'M07', zeile: 'R04', feld: 'flaeche', dimension: 'vollstaendigkeit', alternativ: ['gueltigkeit'], regelErkennbar: true,
        erklaerung: 'Ein Büro mit 0 m² gibt es nicht. Die 0 steht für «nicht erfasst», ein Pflichtfeld wurde einfach überbrückt. Der Ertrag pro m² lässt sich nicht berechnen.' },
      { id: 'M08', zeile: 'R10', feld: 'flaeche', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'Parkplätze werden laut Erfassungsrichtlinie pro Stück geführt, ohne Fläche. Die 12,5 m² passen nicht zur Nutzungsart PP und verzerren die Flächensumme des Gebäudes.' },
      { id: 'M09', zeile: 'R11', feld: 'mietbeginn', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Mietbeginn 01.07.2062, gemeint ist sehr wahrscheinlich 2026. So wie erfasst, zählt der Parkplatz für die nächsten Jahrzehnte nicht zum Sollmietertrag.' },
      { id: 'M10', zeile: 'R03', feld: 'flaeche_geprueft', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Die Fläche wurde zuletzt 2015 geprüft, vor dem Einzug der heutigen Mieterin. Die Grenze von zehn Jahren hat die Eigentümerin festgelegt, sie ist eine fachliche Festlegung.' },
      { id: 'M11', zeile: 'R12', feld: 'flaeche_geprueft', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Zuletzt 2009 geprüft. Ob die 95 m² nach den Umbauten im Haus noch stimmen, weiss niemand.' },
    ],
    regeln: [
      { id: 'r_einheit', feld: 'einheit_nr', dimension: 'gueltigkeit', text: 'Einheit-Nr. im Format Liegenschaft.Gebäude.Einheit (z. B. 4102.01.001)', pruefe: (z) => /^\d{4}\.\d{2}\.\d{3}$/.test(z.einheit_nr) },
      { id: 'r_dublette', feld: 'einheit_nr', dimension: 'eindeutigkeit', text: 'Jede Einheit-Nr. kommt nur einmal vor',
        pruefe: (z, alle) => alle.findIndex((x) => x.einheit_nr === z.einheit_nr) === alle.indexOf(z) },
      { id: 'r_egid_voll', feld: 'egid', dimension: 'vollstaendigkeit', text: 'EGID ist ausgefüllt', pruefe: (z) => !!String(z.egid || '').trim() },
      { id: 'r_egid_format', feld: 'egid', dimension: 'gueltigkeit', text: 'EGID ist eine Zahl (wenn vorhanden)', pruefe: (z) => !z.egid || /^\d+$/.test(z.egid) },
      { id: 'r_adresse', feld: 'adresse', dimension: 'konsistenz', text: 'Adresse passt zum EGID (Abgleich mit dem GWR)', pruefe: (z) => !GWR[z.egid] || GWR[z.egid] === z.adresse },
      { id: 'r_nutzung', feld: 'nutzung', dimension: 'gueltigkeit', text: 'Nutzungsart ist ein gültiger Code (BU, VK, WO, LA, PP)', pruefe: (z) => CODES.includes(z.nutzung) },
      { id: 'r_flaeche', feld: 'flaeche', dimension: 'vollstaendigkeit', text: 'Fläche grösser als 0 (ausser Parkplätze)', pruefe: (z) => z.nutzung === 'PP' || (zahl(z.flaeche) || 0) > 0 },
      { id: 'r_pp', feld: 'flaeche', dimension: 'konsistenz', text: 'Parkplätze ohne Fläche (Erfassungsrichtlinie)', pruefe: (z) => z.nutzung !== 'PP' || !String(z.flaeche || '').trim() },
      { id: 'r_miete', feld: 'miete', dimension: 'gueltigkeit', text: 'Monatsmiete plausibel: 5 bis 80 Franken pro m²', pruefe: mieteOk },
      { id: 'r_mietbeginn', feld: 'mietbeginn', dimension: 'gueltigkeit', text: 'Mietbeginn ist ein Datum und liegt höchstens ein Jahr nach dem Stichtag',
        pruefe: (z) => { const d = datum(z.mietbeginn); return !!d && d.getFullYear() >= 1950 && d <= new Date(2027, 11, 1); } },
      { id: 'r_geprueft', feld: 'flaeche_geprueft', dimension: 'aktualitaet', text: 'Fläche in den letzten 10 Jahren geprüft (ausser Parkplätze)',
        pruefe: (z) => { if (z.nutzung === 'PP') return true; const d = datum(z.flaeche_geprueft); return !!d && d >= new Date(2016, 11, 1); } },
    ],
    kritischeFelder: ['nutzung', 'flaeche', 'miete', 'mietbeginn', 'flaeche_geprueft'],
    operationen: [
      { id: 'o_std', art: 'gut', text: 'Codes vereinheitlichen (WOH → WO) und Parkplatzflächen gemäss Richtlinie leeren', behebt: ['M03', 'M08'], aufwand: 'Klein, eine dokumentierte Regel',
        begruendung: 'Sicher und regelbasiert: «WOH» kann nur Wohnen meinen, und die Richtlinie sagt klar, dass Parkplätze keine Fläche haben. Die Änderungen werden protokolliert, das Original bleibt nachvollziehbar.',
        wirkung: (zs) => zs.map((z) => {
          const n = CODE_STANDARD[String(z.nutzung || '').toUpperCase()] || z.nutzung;
          return { ...z, nutzung: n, flaeche: n === 'PP' ? '' : z.flaeche };
        }) },
      { id: 'o_gwr', art: 'gut', text: 'Fehlende EGID über die Adresse im Gebäude- und Wohnungsregister (GWR) nachschlagen', behebt: ['M01'], aufwand: 'Klein bis mittel',
        begruendung: 'Das GWR ist die amtliche Referenz für Gebäude. Für Rebhaldenweg 3 in Baar liefert es eindeutig einen EGID, und die Nachbarwohnungen bestätigen ihn. Bei mehreren Gebäuden unter einer Adresse braucht es aber einen Menschen.',
        wirkung: (zs) => zs.map((z) => (!z.egid && GWR_NACH_ADRESSE[z.adresse] ? { ...z, egid: GWR_NACH_ADRESSE[z.adresse] } : z)) },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Platzhaltern und Standardwerten füllen (EGID 999999999, Nutzungsart WO)', behebt: [], aufwand: 'Klein',
        schaden: 'Das Büro an der Baarerstrasse 57 erscheint im Bericht als Wohnung und drückt den Wohnertrag pro m². Und der EGID 999999999 gehört zu keinem Gebäude: Jede spätere Verknüpfung mit dem GWR geht ins Leere, ohne dass es jemand merkt.',
        begruendung: 'Platzhalter sind keine Daten. Die Kennzahl Vollständigkeit steigt, die Lücke ist aber noch da, nur unsichtbar. Ein Standardwert ist schlimmer als ein leeres Feld, weil er wie eine echte Angabe aussieht.',
        wirkung: (zs) => zs.map((z) => ({ ...z, egid: z.egid || '999999999', nutzung: z.nutzung || 'WO' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Mieteinheiten mit ungültigen Werten aus dem Bericht löschen', behebt: [], aufwand: 'Klein',
        schaden: 'Vier vermietete Einheiten fehlen im Bericht: zwei Wohnungen am Rebhaldenweg, ein Parkplatz und das Büro an der Baarerstrasse. Der Sollmietertrag ist um über CHF 6\'500 pro Monat zu tief, und die Stiftung bewertet ihre Liegenschaften zu niedrig.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Die Mietverträge laufen weiter, auch wenn die Zeile gelöscht ist.',
        wirkung: (zs) => zs.filter((z) => CODES.includes(z.nutzung) && mieteOk(z) && (() => { const d = datum(z.mietbeginn); return !!d && d <= new Date(2027, 11, 1); })()) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleiche Adresse, Nutzungsart und Fläche)', behebt: ['M02'], aufwand: 'Klein',
        schaden: 'Die Wohnung 6120.01.021 (EWID 21) verschwindet, weil sie denselben Grundriss hat wie die Wohnung 6120.01.011 ein Stockwerk tiefer. Eine bewohnte Wohnung fehlt im Bestand, ihr Mietertrag auch.',
        begruendung: 'Die echte Dublette ist weg, aber die Regel war zu grob. In einem Mehrfamilienhaus haben viele Wohnungen gleiche Fläche und Nutzung. Zusammenführen braucht eindeutige Merkmale wie EGID und EWID, im Zweifel einen Menschen.',
        wirkung: (zs) => zs.filter((z, i) => zs.findIndex((x) => `${x.adresse}|${x.nutzung}|${x.flaeche}` === `${z.adresse}|${z.nutzung}|${z.flaeche}`) === i) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei der Bewirtschaftung: Mietverträge prüfen, Dublette stilllegen, alte Flächen nachmessen lassen', behebt: ['M02', 'M04', 'M05', 'M06', 'M07', 'M09', 'M10', 'M11'],
        aufwand: 'Hoch: rund zwei Personentage plus Flächenmessungen vor Ort. Für ein Portfolio mit Tausenden Einheiten nur als laufender Prozess machbar.',
        begruendung: 'Die einzige Operation, die auch den Zahlendreher in der Miete findet, weil sie mit dem Vertrag vergleicht, also mit der Wirklichkeit. Gut, aber teuer. Genau deshalb lohnt es sich, Fehler bei der Erfassung zu verhindern.',
        wirkung: (zs) => zs.filter((z) => z._id !== 'R09').map((z) => {
          const fix = { R06: { miete: "2'150.00" }, R07: { miete: "1'890.00" }, R04: { flaeche: '140.0' }, R11: { mietbeginn: '01.07.2026' },
            R12: { nutzung: 'BU', flaeche_geprueft: '01.12.2026' }, R03: { flaeche_geprueft: '01.12.2026' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass ungültige Nutzungsarten oder Jahresmieten im Monatsfeld landen', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Auswahlliste für die Nutzungsart und eine Plausibilitätsprüfung (Miete pro m²) in der Bewirtschaftungssoftware kosten einmal wenig. Wer erfasst, hat den Vertrag vor sich und kann sofort korrigieren.' },
      { id: 's2', text: 'Einmalig für 3 000 Mieteinheiten eines neu übernommenen Mandats den EGID aus dem GWR ergänzen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige, grosse Aktion passt ein dokumentiertes Skript: wiederholbar und nachvollziehbar, ohne gleich eine Pipeline zu bauen. Fälle ohne eindeutigen Treffer gehen an die Bewirtschaftung.' },
      { id: 's3', text: 'Jeden Monat messen, wie viele Flächen seit mehr als zehn Jahren nicht geprüft wurden', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo alle sie sehen und der Verlauf gespeichert wird, typischerweise ins Data Warehouse mit einem Dashboard für die Eigentümerin.' },
      { id: 's4', text: 'Vor jeder Lieferung an die Eigentümerin prüfen, ob Dubletten oder fehlende Codes mitgehen', ideal: 'pipeline', akzeptabel: ['dwh'],
        erklaerung: 'Ein automatischer Test in der Lieferstrecke hält fehlerhafte Lieferungen auf und protokolliert, was fehlt. Beheben muss man es trotzdem an der Quelle.' },
      { id: 's5', text: 'Mieten in der Software mit den eingescannten Mietverträgen abgleichen und Abweichungen vorschlagen', ideal: 'agent', akzeptabel: ['skript'],
        erklaerung: 'Ein KI-Agent kann Verträge lesen und Abweichungen wie 2\'510 statt 2\'150 vorschlagen. Weil die Miete rechtlich bindend ist, entscheidet und protokolliert ein Mensch jede Korrektur.' },
    ],
    ursachen: [
      { mangelIds: ['M03', 'M04'], ursache: 'Die Nutzungsart ist ein Freitextfeld ohne Pflicht, jede Person tippt ihre eigene Abkürzung.', massnahme: 'auswahl' },
      { mangelIds: ['M05', 'M06', 'M07', 'M09'], ursache: 'Miete, Fläche und Datum werden ohne Plausibilitätsprüfung übernommen. Die Maske fragt «Miete» ohne Hinweis «pro Monat».', massnahme: 'eingabe' },
      { mangelIds: ['M02'], ursache: 'Bei der Migration des Mandats wurde die Wohnung neu angelegt, statt die bestehende zu suchen.', massnahme: 'dubletten' },
      { mangelIds: ['M10', 'M11'], ursache: 'Niemand ist für die Flächenprüfung zuständig. Nach Umbauten meldet die Bauleitung neue Flächen nicht an die Bewirtschaftung.', massnahme: 'owner' },
      { mangelIds: ['M08'], ursache: 'Die Erfassungsrichtlinie zu Parkplätzen kennen nicht alle Bewirtschafterinnen und Bewirtschafter.', massnahme: 'schulung' },
      { mangelIds: ['M01'], ursache: 'Die Vorgängerverwaltung hat beim Mandatswechsel nicht für alle Einheiten den EGID mitgeliefert.', massnahme: 'vertrag' },
    ],
    hygiene: { neuProMonat: 0.03, nachBereinigung: 0.04 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie der Eigentümerin zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hat trotzdem geschadet?',
      'Wo wird bei Ihnen heute bereinigt, und wo müsste es eigentlich passieren?',
      'Was müsste an der Quelle passieren, damit bei Ihnen niemand mehr hinterherputzt?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
