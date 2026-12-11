/* Fall 2 – Produkt- und Materialstamm: ERP Werk Moosbach → Konzern-ERP (fiktive Talgrund Gruppe AG) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const MATART = { R: 'Rohstoff', V: 'Verpackung', F: 'Fertigerzeugnis', K: '⚠ Entscheid offen' };
  const EINHEIT = { kg: 'KG', Stk: 'ST' };
  const GEBINDE = /^(.*?)\s+(\d+(?:[.,]\d+)?\s?(?:kg|g|Stk|l|ml))$/;
  const name = (s) => { const m = String(s || '').trim().match(GEBINDE); return m ? m[1] : String(s || '').trim(); };
  const gebinde = (s) => { const m = String(s || '').trim().match(GEBINDE); return m ? m[2] : ''; };
  const gInKg = (g) => (String(g || '').trim() === '' ? '' : (Number(g) / 1000).toFixed(3));
  const monateInTage = (m) => (String(m || '').trim() === '' ? '' : String(Math.round((Number(m) * 365) / 12)));

  const datensaetzeA = [
    { _id: 'A1', mat_nr: '40012', bezeichnung: 'Ascorbinsäure Pulver 25 kg', ean: '', me: 'kg', mat_art: 'R', gewicht_g: '1000', haltbarkeit_mt: '36', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: '' },
    { _id: 'A2', mat_nr: '40019', bezeichnung: 'Probiotika-Kultur Pulver 5 kg', ean: '', me: 'kg', mat_art: 'R', gewicht_g: '1000', haltbarkeit_mt: '18', lagerung: '2–8 °C', status: 'in Prüfung', qs_bemerkung: 'Neuer Lieferant, Qualifizierung läuft, Audit im Mai geplant' },
    { _id: 'A3', mat_nr: '52007', bezeichnung: 'Faltschachtel Magnesium Brause 20 Stk', ean: '', me: 'Stk', mat_art: 'V', gewicht_g: '18', haltbarkeit_mt: '', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: '' },
    { _id: 'A4', mat_nr: '52011', bezeichnung: 'Alu-Röhrchen für 20 Brausetabletten', ean: '', me: 'Stk', mat_art: 'V', gewicht_g: '9', haltbarkeit_mt: '', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: 'Reklamation an Lieferant: Fremdpartikel in Lieferung 2411, Lieferant bestreitet. Rechtsdienst informiert.' },
    { _id: 'A5', mat_nr: '70003', bezeichnung: 'Magnesium Brausetabletten 20 Stk', ean: '7612345000039', me: 'Stk', mat_art: 'F', gewicht_g: '95', haltbarkeit_mt: '24', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: '' },
    { _id: 'A6', mat_nr: '70004', bezeichnung: 'Vitamin C Brausetabletten 20 Stk', ean: '7612345000046', me: 'Stk', mat_art: 'F', gewicht_g: '90', haltbarkeit_mt: '24', lagerung: '15–25 °C', status: 'gesperrt', qs_bemerkung: 'Abweichung DEV-25-031: Gehalt Vitamin C unter Spezifikation, CAPA offen. Nicht extern kommunizieren, bis die Untersuchung abgeschlossen ist.' },
    { _id: 'A7', mat_nr: '80002', bezeichnung: 'Kollagenpeptid Pulver 10 kg', ean: '', me: 'kg', mat_art: 'K', gewicht_g: '1000', haltbarkeit_mt: '24', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: 'Eigentum Auftraggeber, nur für dessen Aufträge verwenden' },
    { _id: 'A8', mat_nr: '70009', bezeichnung: 'Magnesium-Brausetabl. 20 Stk', ean: '7612345000039', me: 'Stk', mat_art: 'F', gewicht_g: '95', haltbarkeit_mt: '24', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: '' },
  ];

  FAELLE.push({
    id: 'material',
    nr: 2,
    titel: 'Produkt- und Materialstamm',
    branche: 'Industrie · Pharma · Lebensmittel',
    kurz: 'Nach einer Übernahme soll der Materialstamm des neuen Werks ins Konzern-ERP migriert werden.',
    firma: 'Talgrund Gruppe AG (fiktiv)',
    story:
      '<p>Die <strong>Talgrund Gruppe AG</strong> stellt Nahrungsergänzungsmittel her und produziert im Lohnauftrag für Pharmakunden. ' +
      'Vor einem halben Jahr hat sie das kleinere <strong>Werk Moosbach</strong> übernommen. Moosbach arbeitet noch mit seinem <strong>alten ERP</strong>; ' +
      'dort pflegen Einkauf und Qualitätssicherung seit Jahren den Materialstamm: Rohstoffe, Verpackungen, Fertigprodukte.</p>' +
      '<p>Bis Ende Jahr soll Moosbach auf das <strong>Konzern-ERP</strong> umgestellt werden. Dort gibt es schon einen Materialstamm, ' +
      'und einige Materialien kennt der Konzern bereits, weil er sie selbst einkauft oder die Produkte von Moosbach schon vertreibt. ' +
      'Das Migrationsteam sagt: <em>«Wir brauchen nur noch die Mapping-Tabelle, dann laden wir.»</em> Sie sollen diese Tabelle erstellen.</p>' +
      '<p class="muted small">Gleich gelagert in der Molkerei (Rohmilch, Becher, Joghurt), bei Sanitärarmaturen (Messing, Dichtungen, Ersatzteile) ' +
      'oder im Flugzeugbau (Halbzeuge, Normteile, Baugruppen mit Zertifikatspflicht).</p>',
    systemA: {
      name: 'ERP Werk Moosbach',
      kurzname: 'ERP Moosbach',
      rolle: 'Quelle',
      beschreibung: 'Altes ERP des übernommenen Werks. Materialstamm gepflegt von Einkauf und Qualitätssicherung (QS) Moosbach.',
      felder: [
        { id: 'mat_nr', name: 'Material-Nr.', typ: 'Zahl', beschreibung: 'Materialnummer im Werk Moosbach.' },
        { id: 'bezeichnung', name: 'Bezeichnung', typ: 'Text', beschreibung: 'Materialname, meist mit Gebinde- oder Packungsgrösse am Schluss.' },
        { id: 'ean', name: 'EAN-Code', typ: 'Zahl (13 Stellen)', beschreibung: 'Strichcode-Nummer der Verkaufseinheit; nur bei Fertigprodukten.' },
        { id: 'me', name: 'Basismengeneinheit', typ: 'Text', beschreibung: 'Einheit, in der Bestand geführt wird: kg oder Stk.' },
        { id: 'mat_art', name: 'Materialart', typ: 'Code', beschreibung: 'R = Rohstoff, V = Verpackung, F = Fertigprodukt, K = Kundenbeistellung (vom Auftraggeber geliefert, bleibt sein Eigentum).' },
        { id: 'gewicht_g', name: 'Nettogewicht (g)', typ: 'Zahl', beschreibung: 'Nettogewicht pro Basismengeneinheit in Gramm.' },
        { id: 'haltbarkeit_mt', name: 'Haltbarkeit (Monate)', typ: 'Zahl', beschreibung: 'Haltbarkeit ab Herstellung in Monaten. Leer bei Verpackungen.' },
        { id: 'lagerung', name: 'Lagerbedingung', typ: 'Text', beschreibung: 'Temperaturbereich für die Lagerung.' },
        { id: 'status', name: 'Status', typ: 'Auswahl', beschreibung: 'Qualitätsstatus: «freigegeben» = von der QS für die Produktion zugelassen (Spezifikation genehmigt, Lieferant qualifiziert); «in Prüfung»; «gesperrt».' },
        { id: 'qs_bemerkung', name: 'QS-Bemerkung', typ: 'Freitext', beschreibung: 'Freie Notiz der Qualitätssicherung. Nur für QS und Einkauf Moosbach sichtbar.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Konzern-ERP',
      kurzname: 'Konzern-ERP',
      rolle: 'Ziel',
      beschreibung: 'ERP der Talgrund Gruppe, in allen Werken, im Einkauf und im Vertrieb im Einsatz.',
      felder: [
        { id: 'material_nr', name: 'Materialnummer', typ: 'Text', beschreibung: 'Wird vom Konzern-ERP beim Anlegen neu vergeben.' },
        { id: 'alt_mat_nr', name: 'Alte Materialnummer', typ: 'Text', beschreibung: 'Verweis auf die Nummer im Herkunftssystem, für Rückverfolgung und Migration.' },
        { id: 'kurztext', name: 'Materialkurztext', typ: 'Text', beschreibung: 'Name des Materials ohne Mengenangabe.' },
        { id: 'gebinde', name: 'Gebindegrösse', typ: 'Text', beschreibung: 'Inhalt der Liefer- oder Verkaufseinheit, z. B. «25 kg» oder «20 Stk».' },
        { id: 'gtin', name: 'GTIN', typ: 'Zahl (13 Stellen)', beschreibung: 'Global Trade Item Number der Verkaufseinheit (GS1).' },
        { id: 'basis_me', name: 'Basismengeneinheit', typ: 'Code', beschreibung: 'Konzern-Codeliste: KG = Kilogramm, ST = Stück.' },
        { id: 'materialart', name: 'Materialart', typ: 'Auswahl', beschreibung: 'Rohstoff, Verpackung, Halbfabrikat oder Fertigerzeugnis. Steuert Bewertung und Buchhaltung.' },
        { id: 'nettogewicht', name: 'Nettogewicht (kg)', typ: 'Zahl', beschreibung: 'Nettogewicht pro Basismengeneinheit in Kilogramm. Wird für Lieferscheine und Frachtplanung verwendet.' },
        { id: 'haltbarkeit', name: 'Gesamthaltbarkeit (Tage)', typ: 'Zahl', beschreibung: 'Haltbarkeit in Tagen. Daraus rechnet das ERP das Verfalldatum jeder Charge.' },
        { id: 'lagerbedingung', name: 'Lagerbedingung', typ: 'Text', beschreibung: 'Temperaturbereich für die Lagerung.' },
        { id: 'status', name: 'Status', typ: 'Auswahl', beschreibung: 'Einkaufsstatus: «freigegeben» = darf bestellt werden; «gesperrt» = keine neuen Bestellungen.' },
        { id: 'bemerkung', name: 'Bemerkung', typ: 'Freitext', beschreibung: 'Für alle Nutzerinnen und Nutzer des Konzern-ERP sichtbar, auch im Vertrieb und in den anderen Werken.' },
      ],
      datensaetze: [
        { _id: 'B1', material_nr: 'M-100231', alt_mat_nr: '', kurztext: 'L-Ascorbinsäure Pulver', gebinde: '25 kg', gtin: '', basis_me: 'KG', materialart: 'Rohstoff', nettogewicht: '1.000', haltbarkeit: '1095', lagerbedingung: '15–25 °C', status: 'freigegeben', bemerkung: 'Rahmenvertrag 2026' },
        { _id: 'B2', material_nr: 'M-300118', alt_mat_nr: '70003', kurztext: 'Magnesium Brausetabletten', gebinde: '20 Stk', gtin: '7612345000039', basis_me: 'ST', materialart: 'Fertigerzeugnis', nettogewicht: '0.095', haltbarkeit: '730', lagerbedingung: '15–25 °C', status: 'freigegeben', bemerkung: '' },
        { _id: 'B3', material_nr: 'M-200540', alt_mat_nr: '', kurztext: 'FS Magnesium-Brause', gebinde: '20er', gtin: '', basis_me: 'ST', materialart: 'Verpackung', nettogewicht: '0.018', haltbarkeit: '', lagerbedingung: '15–25 °C', status: 'freigegeben', bemerkung: 'Druckvorlage V3' },
        { _id: 'B4', material_nr: 'M-300121', alt_mat_nr: '', kurztext: 'Vitamin C Brausetabletten', gebinde: '20 Stk', gtin: '7612345000046', basis_me: 'ST', materialart: 'Fertigerzeugnis', nettogewicht: '0.090', haltbarkeit: '730', lagerbedingung: '15–25 °C', status: 'freigegeben', bemerkung: '' },
        { _id: 'B5', material_nr: 'M-100377', alt_mat_nr: '', kurztext: 'Mikrokristalline Cellulose', gebinde: '25 kg', gtin: '', basis_me: 'KG', materialart: 'Rohstoff', nettogewicht: '1.000', haltbarkeit: '1095', lagerbedingung: '15–25 °C', status: 'freigegeben', bemerkung: '' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher Eintrag im Konzern-ERP beschreibt dasselbe Material wie der Eintrag im ERP Moosbach?',
      loesung: { A1: 'B1', A3: 'B3', A5: 'B2', A6: 'B4', A7: 'keins', A8: 'B2' },
      erklaerungen: {
        A1: '«Ascorbinsäure» und «L-Ascorbinsäure» sind derselbe Stoff (Vitamin C), gleiches Gebinde. Ob es wirklich dasselbe Material ist, entscheidet aber die Spezifikation (Qualität, Lieferant), nicht der Name. Das muss die QS bestätigen.',
        A3: 'Dieselbe Faltschachtel, im Konzern abgekürzt erfasst: «FS» statt «Faltschachtel», «20er» statt «20 Stk». Ein exakter Textvergleich findet das nicht.',
        A5: 'Der einzige Eintrag, der schon mit der alten Nummer 70003 verknüpft ist. Dazu stimmt die GTIN überein.',
        A6: 'Keine alte Nummer, aber dieselbe GTIN. Eine sauber vergebene GTIN ist der zuverlässigste Schlüssel für Fertigprodukte.',
        A7: 'Kein Gegenstück: Das Kollagenpeptid ist eine Kundenbeistellung und gehört dem Auftraggeber. Braucht es dafür überhaupt einen Konzern-Materialstamm, und unter welcher Materialart?',
        A8: 'Auch das ist die Magnesium-Brausetablette: gleiche GTIN wie 70003, nur anders geschrieben. Moosbach hat das Produkt zweimal angelegt. Das ist eine Dublette in der Quelle, und eine GTIN steht für zwei Materialnummern.',
      },
    },
    zielfelder: [
      { id: 'alt_mat_nr', label: 'Alte Materialnummer', quellen: ['mat_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Die alte Nummer ist die Brücke zurück: Chargenprotokolle, Spezifikationen und Lieferantenzertifikate in Moosbach verweisen auf sie. Ohne sie ist die Rückverfolgbarkeit nach der Migration unterbrochen.',
        transform: (r) => r.mat_nr },
      { id: 'kurztext', label: 'Materialkurztext', quellen: ['bezeichnung'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Name UND Gebindegrösse. Welche Regel trennt das?',
        erklaerung: 'Die Bezeichnung wird aufgeteilt: Alles vor der Mengenangabe am Schluss ist der Name. Bei «Alu-Röhrchen für 20 Brausetabletten» steht keine Mengenangabe am Schluss, die Regel greift nicht. Aufteilregeln brauchen Ausnahmen, und jemand muss sie festlegen.',
        transform: (r) => name(r.bezeichnung) },
      { id: 'gebinde', label: 'Gebindegrösse', quellen: ['bezeichnung'], regel: 'aufteilen', alternativ: [],
        teilweise: 'Das Quellfeld stimmt, aber es enthält Name UND Gebindegrösse. Welche Regel trennt das?',
        erklaerung: 'Gleiche Aufteilung wie beim Kurztext: die Mengenangabe am Schluss («25 kg», «20 Stk»). Wo sie fehlt, bleibt das Feld leer, und jemand muss nacherfassen.',
        transform: (r) => gebinde(r.bezeichnung) },
      { id: 'gtin', label: 'GTIN', quellen: ['ean'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Anderer Name, gleicher Inhalt: Die frühere «EAN-13» heisst bei GS1 heute GTIN-13. Ein Algorithmus erkennt das nur, wenn jemand ihm das Synonym beibringt.',
        transform: (r) => r.ean },
      { id: 'basis_me', label: 'Basismengeneinheit', quellen: ['me'], regel: 'umwandeln', alternativ: [{ quellen: ['me'], regel: 'wertetabelle' }],
        teilweise: 'Richtiges Feld, aber die Schreibweisen der Einheiten unterscheiden sich (kg/Stk vs. KG/ST).',
        erklaerung: 'Gleiche Einheiten, andere Codes: «kg» wird «KG», «Stk» wird «ST». Eine kleine Umwandlung oder Wertetabelle. Sicher nur, solange Moosbach keine neue Einheit einführt.',
        transform: (r) => EINHEIT[r.me] || '' },
      { id: 'materialart', label: 'Materialart', quellen: ['mat_art'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (R/V/F/K vs. Rohstoff/Verpackung/…). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Materialart steuert im Konzern-ERP Bewertung und Buchhaltung. Die Tabelle unten zeigt, warum das keine reine Technikfrage ist.',
        transform: (r) => MATART[r.mat_art] || 'Rohstoff' },
      { id: 'nettogewicht', label: 'Nettogewicht (kg)', quellen: ['gewicht_g'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Einheiten unterscheiden sich (Gramm vs. Kilogramm).',
        erklaerung: 'Gramm durch 1000: 95 g werden 0.095 kg. Die Einheit steht nur im Feldnamen, nicht in den Daten. Das ist bequem, solange alle sich daran halten.',
        transform: (r) => gInKg(r.gewicht_g) },
      { id: 'haltbarkeit', label: 'Gesamthaltbarkeit (Tage)', quellen: ['haltbarkeit_mt'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber Monate und Tage müssen umgerechnet werden.',
        erklaerung: 'Monate in Tage, aber wie? Mit 30 Tagen pro Monat werden 24 Monate zu 720 Tagen, mit 365/12 zu 730. Aus der Haltbarkeit rechnet das ERP das Verfalldatum jeder Charge. Die Umrechnungsregel muss deshalb die QS festlegen, nicht die IT.',
        transform: (r) => monateInTage(r.haltbarkeit_mt) },
      { id: 'lagerbedingung', label: 'Lagerbedingung', quellen: ['lagerung'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiche Schreibweise. Ein seltener Glücksfall, weil beide Werke dieselbe Vorlage nutzen.',
        transform: (r) => r.lagerung },
      { id: 'status', label: 'Status', quellen: ['status'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, gleiche Werte. Lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, gleiche Werte. Lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, gleiche Werte, andere Bedeutung: In Moosbach heisst «freigegeben», dass die QS das Material für die Produktion zugelassen hat. Im Konzern-ERP heisst es nur, dass der Einkauf bestellen darf. Wer 1:1 übernimmt, macht aus einem QS-Entscheid einen Einkaufsstatus, und umgekehrt. Es braucht einen Fachentscheid von QS und Einkauf, wo der Qualitätsstatus im Konzern-ERP lebt.' },
      { id: 'bemerkung', label: 'Bemerkung', quellen: ['qs_bemerkung'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkung im Konzern-ERP sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Bemerkung im Konzern-ERP sieht.',
        erklaerung: 'Nicht migrieren, bis die QS entschieden hat. In den QS-Bemerkungen stehen eine offene Abweichung mit dem Vermerk «nicht extern kommunizieren» und ein Streit mit einem Lieferanten, in den der Rechtsdienst involviert ist. Im Konzern-ERP sieht das auch der Vertrieb. Qualitätsinformationen gehören ins Abweichungs- und CAPA-System der QS, nicht in einen konzernweit sichtbaren Freitext.' },
    ],
    wertetabelle: {
      quellFeld: 'mat_art',
      zielFeld: 'materialart',
      titel: 'Materialarten übersetzen',
      quellwerte: [
        { code: 'R', label: 'Rohstoff' },
        { code: 'V', label: 'Verpackung' },
        { code: 'F', label: 'Fertigprodukt' },
        { code: 'K', label: 'Kundenbeistellung' },
      ],
      zielwerte: ['Rohstoff', 'Verpackung', 'Halbfabrikat', 'Fertigerzeugnis'],
      loesung: { R: 'Rohstoff', V: 'Verpackung', F: 'Fertigerzeugnis', K: 'entscheid' },
      erklaerungen: {
        R: 'Eindeutig.',
        V: 'Eindeutig.',
        F: '«Fertigprodukt» und «Fertigerzeugnis» meinen dasselbe. Nur der Name ist anders.',
        K: 'Kein Zielwert passt. Als «Rohstoff» würde das Material bewertet, stünde in der Bilanz und könnte für fremde Aufträge verbraucht werden. Es gehört aber dem Auftraggeber. Wie Kundenbeistellungen im Konzern geführt werden, müssen Supply Chain, Finanzen und QS gemeinsam entscheiden, nicht das Migrationsteam.',
      },
      standardHinweis: 'Das Migrationsteam hat programmiert: Unbekannte Materialarten werden zu «Rohstoff». Das ist ein häufiger, gut gemeinter Standardwert.',
    },
    synonyme: [['ean', 'gtin'], ['eancode', 'gtin'], ['qsbemerkung', 'bemerkung']],
    qualitaetsregeln: [
      { id: 'gtin_fehlt', text: 'Fertigerzeugnis ohne GTIN', verletzt: (z) => z.materialart === 'Fertigerzeugnis' && !z.gtin },
      { id: 'gtin_doppelt', text: 'Dublette: dieselbe GTIN bei mehreren Materialien',
        verletzt: (z, alle) => !!z.gtin && alle.filter((x) => x.gtin === z.gtin).length > 1 },
      { id: 'offen', text: 'Materialart nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.materialart).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Neue Materialien in Kilogramm erfasst',
      beschreibung:
        'Die Migration läuft in Wellen; bis zur Umstellung werden neue Materialien in Moosbach erfasst und jede Nacht nachgeladen. ' +
        'Eine neue Mitarbeiterin im Einkauf Moosbach legt zwei neue Materialien an. Sie kennt das Konzern-ERP und erfasst das Gewicht deshalb <strong>in Kilogramm</strong>, ' +
        'obwohl das Feld in Moosbach «Nettogewicht (g)» heisst. Das alte ERP prüft nur, ob eine Zahl drinsteht. Niemand informiert das Migrationsteam.',
      datensaetze: datensaetzeA.concat([
        { _id: 'A9', mat_nr: '70015', bezeichnung: 'Zink Brausetabletten 20 Stk', ean: '7612345000053', me: 'Stk', mat_art: 'F', gewicht_g: '0.092', haltbarkeit_mt: '24', lagerung: '15–25 °C', status: 'in Prüfung', qs_bemerkung: '' },
        { _id: 'A10', mat_nr: '52019', bezeichnung: 'Faltschachtel Zink Brause 20 Stk', ean: '', me: 'Stk', mat_art: 'V', gewicht_g: '0.018', haltbarkeit_mt: '', lagerung: '15–25 °C', status: 'freigegeben', qs_bemerkung: '' },
      ]),
      betroffen: ['A9', 'A10'],
      zeigeQuelle: 'gewicht_g',
      zeigeZiel: 'nettogewicht',
      wirkung:
        'Die Umwandlung teilt wie vereinbart durch 1000. Aus 0.092 kg werden 0.000 kg. Das Konzern-ERP übernimmt den Wert ohne Murren, alle Qualitätsregeln bleiben grün. ' +
        'Auffallen wird es erst, wenn Lieferscheine und Frachtpapiere mit falschem Gewicht gedruckt werden oder die Palettenplanung nicht mehr aufgeht. Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, in welcher Einheit Gewichte erfasst werden, und Änderungen an die Migration melden',
        hinweis: 'Typisch: der Data Owner des Materialstamms Moosbach (Fachbereich Quelle), unterstützt vom Data Steward. Wichtiger als die Einheit selbst: Die Einheit gehört in die Daten oder in einen Datenvertrag, nicht nur in einen Feldnamen.' },
      { id: 'z2', entscheid: 'Plausibilitätsprüfungen einbauen (z. B. Gewicht pro Stück zwischen 1 g und 5 kg), die bei Ausreissern Alarm schlagen',
        hinweis: 'Geteilt: Der Data Steward definiert die Regel, die IT baut die Prüfung, und jemand muss den Alarm auch lesen und darauf reagieren.' },
      { id: 'z3', entscheid: 'Entscheiden, wo der Qualitätsstatus «freigegeben» im Konzern-ERP abgebildet wird',
        hinweis: 'Die Qualitätssicherung, zusammen mit dem Einkauf des Konzerns. In einem GMP-Umfeld entscheidet über die Freigabe für die Produktion immer die QS. Das darf kein Nebeneffekt eines Mappings sein.' },
      { id: 'z4', entscheid: 'Entscheiden, was mit den QS-Bemerkungen geschieht',
        hinweis: 'Die Qualitätssicherung, bei laufenden Streitfällen mit dem Rechtsdienst (in der Rollenliste am ehesten «Datenschutz / Compliance»). Was Abweichungen und Reklamationen betrifft, gehört ins QS-System, nicht in die Migration.' },
      { id: 'z5', entscheid: 'Die Dublette 70003 / 70009 (eine GTIN, zwei Materialnummern) bereinigen',
        hinweis: 'An der Quelle: Fachbereich Moosbach, vor der Migration. Ein Zielsystem, das Dubletten «zusammenmappt», versteckt das Problem nur.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass neue Materialien plötzlich praktisch nichts mehr wiegen?',
      optionen: [
        { id: 'logistik', text: 'Die Logistik oder ein Spediteur, wenn Frachtpapiere und tatsächliches Gewicht nicht zusammenpassen',
          einordnung: 'So passiert es in der Praxis oft: Wochen später, ausgelöst an der Rampe. Dann sind schon Lieferscheine mit falschen Gewichten draussen.' },
        { id: 'monitoring', text: 'Eine automatische Plausibilitätsprüfung: «Gewicht pro Stück ausserhalb des üblichen Bereichs → Alarm»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Qualitätsregel definiert hat und der Alarm jemandem gehört.' },
        { id: 'vertrag', text: 'Das Migrationsteam, weil Moosbach Änderungen an der Erfassung melden muss',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt einen Datenvertrag voraus, mit Feldern, Einheiten, Owner und Meldepflicht.' },
        { id: 'audit', text: 'Ein Kunde oder eine Behörde bei der nächsten Inspektion',
          einordnung: 'Möglich, aber spät, und dann als Feststellung im Bericht. Bei GMP-relevanten Stammdaten wiegt eine solche Feststellung schwer.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Konzern-Materialstamm mit verbindlichen Codelisten und GS1-Identifikation',
      text: 'Das Konzern-ERP wird führend; Moosbach übernimmt dessen Materialarten und Einheiten, statt eigene weiterzuführen. Für Einheiten gibt es die UN/CEFACT-Empfehlung Nr. 20 (z. B. KGM für Kilogramm), für Verkaufseinheiten die GTIN nach GS1. Anforderungen an Stammdatenqualität und deren Austausch beschreibt die Normenreihe ISO 8000.',
    },
    notizImpulse: [
      'Woran haben Sie erkannt, dass zwei Einträge dasselbe Material sind? Würde ein Computer das auch erkennen, und würde die QS zustimmen?',
      'Welches Feld hat Sie am längsten beschäftigt, und war das Problem technisch oder fachlich?',
      'Der Algorithmus war beim «Status» sehr sicher. Welchem Vorschlag hätten Sie blind vertraut?',
      'Wer würde bei Ihnen merken, dass neue Materialien falsche Gewichte haben, und wer würde es beheben?',
      'Ist Mapping bei Ihnen nach Übernahmen eine Dauerlösung geworden? Wer müsste sich bewegen, damit es anders wird?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
