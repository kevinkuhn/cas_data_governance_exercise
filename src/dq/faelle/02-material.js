/* DQ-Fall 2 – Talgrund Gruppe AG (fiktiv): Materialstamm vor dem Start der automatischen Bestellplanung */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const datum = (s) => { const m = String(s || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/); return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null; };
  const ME_CODES = ['KG', 'ST'];
  const LAGER = ['15–25 °C', '2–8 °C'];
  const ARTEN = ['Rohstoff', 'Verpackung', 'Fertigerzeugnis'];
  const zahl = (s) => (String(s || '').trim() === '' ? NaN : Number(s));
  // GS1-Prüfziffer (Modulo 10) für GTIN-13: Gewichte 1 und 3 abwechselnd von links
  const gtinOk = (s) => {
    if (!/^\d{13}$/.test(String(s || ''))) return false;
    let t = 0;
    for (let i = 0; i < 12; i++) t += Number(s[i]) * (i % 2 ? 3 : 1);
    return (10 - (t % 10)) % 10 === Number(s[12]);
  };
  const gewichtOk = (z) => {
    const g = zahl(z.nettogewicht);
    if (Number.isNaN(g)) return false;
    return z.basis_me === 'KG' ? g === 1 : g > 0 && g <= 5;
  };
  const braucht = (z) => z.materialart === 'Rohstoff' || z.materialart === 'Fertigerzeugnis';
  const haltbarkeitOk = (z) => { if (String(z.haltbarkeit || '').trim() === '') return true; const h = zahl(z.haltbarkeit); return h >= 90 && h <= 3650; };

  FAELLE.push({
    id: 'material',
    nr: 2,
    titel: 'Materialstamm',
    branche: 'Industrie · Pharma · Lebensmittel',
    firma: 'Talgrund Gruppe AG (fiktiv)',
    kurz: 'Bevor das ERP Bestellungen selbst vorschlägt: Taugt der Materialstamm dafür?',
    story:
      '<p>Die <strong>Talgrund Gruppe AG</strong> stellt Nahrungsergänzungsmittel her und produziert im Lohnauftrag für Pharmakunden. ' +
      'Das übernommene <strong>Werk Moosbach</strong> ist seit kurzem auf das <strong>Konzern-ERP</strong> umgestellt. ' +
      'Seine Materialien kamen per Migration aus dem alten ERP, einige hat der Konzerneinkauf seither von Hand angelegt.</p>' +
      '<p>Ab Februar soll das Konzern-ERP für Moosbach <strong>Bestellvorschläge automatisch rechnen</strong>. Die Disposition freut sich, ' +
      'das Lager ist skeptisch: Auf den ersten Lieferscheinen standen seltsame Gewichte. Die Leiterin Supply Chain bittet Sie, ' +
      '«vorher kurz die Datenqualität zu prüfen». Vor Ihnen liegt ein Auszug aus dem Materialstamm: Rohstoffe, Verpackungen und Fertigerzeugnisse.</p>',
    zweck: 'Das ERP soll selbständig berechnen, welches Material wann in welcher Menge bestellt wird. Daraus folgen auch die Verfalldaten jeder Charge, ' +
      'die Frage, ob eine Lieferung gekühlt eingelagert wird, und die Frachtplanung. Ein falscher Wert führt hier direkt zu falschen Bestellungen oder verdorbener Ware.',
    hinweisGenauigkeit: 'Zusatzinfo aus dem Lager Moosbach: Beim Kommissionieren wurde eine Dose Elektrolyt Pulver nachgewogen. Inhalt 500 g, so steht es auch auf der Etikette.',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R10:kurztext': 'Zwei verschiedene Produkte mit gleichem Kurztext: Vitamin C Brausetabletten zu 20 und zu 10 Stück, jedes mit eigener GTIN und eigenem Gewicht. Im Konzern-ERP steht die Packungsgrösse bewusst nicht im Kurztext. Ungewohnt, aber korrekt.',
      'R03:haltbarkeit': '540 Tage (rund 18 Monate) sind kurz, aber für eine lebende Bakterienkultur nicht ungewöhnlich. Der Wert stammt aus der Spezifikation des Lieferanten.',
      'R06:haltbarkeit': 'Für Verpackungen führt Talgrund keine Haltbarkeit, das Feld bleibt bewusst leer. Eine Regel «Haltbarkeit immer ausgefüllt» würde hier Fehlalarme erzeugen.',
      'R07:haltbarkeit': 'Für Verpackungen führt Talgrund keine Haltbarkeit, das Feld bleibt bewusst leer.',
      'R01:gtin': 'Rohstoffe haben keine GTIN: Sie werden nicht im Handel verkauft. Das leere Feld ist hier richtig.',
    },
    datensatz: {
      name: 'Materialstamm Werk Moosbach (Auszug aus dem Konzern-ERP)',
      felder: [
        { id: 'material_nr', name: 'Materialnummer' },
        { id: 'kurztext', name: 'Kurztext' },
        { id: 'materialart', name: 'Materialart' },
        { id: 'basis_me', name: 'Basis-ME' },
        { id: 'nettogewicht', name: 'Nettogewicht (kg)' },
        { id: 'gtin', name: 'GTIN' },
        { id: 'haltbarkeit', name: 'Haltbarkeit (Tage)' },
        { id: 'lagerbedingung', name: 'Lagerbedingung' },
        { id: 'geprueft', name: 'Zuletzt geprüft am' },
      ],
      zeilen: [
        { _id: 'R01', material_nr: 'M-100231', kurztext: 'L-Ascorbinsäure Pulver', materialart: 'Rohstoff', basis_me: 'KG', nettogewicht: '1.000', gtin: '', haltbarkeit: '1095', lagerbedingung: '15–25 °C', geprueft: '12.03.2026' },
        { _id: 'R02', material_nr: 'M-100377', kurztext: 'Mikrokristalline Cellulose', materialart: 'Rohstoff', basis_me: 'KG', nettogewicht: '1.000', gtin: '', haltbarkeit: '1825', lagerbedingung: '15–25 °C', geprueft: '04.06.2025' },
        { _id: 'R03', material_nr: 'M-100412', kurztext: 'Probiotika-Kultur Pulver', materialart: 'Rohstoff', basis_me: 'KG', nettogewicht: '1.000', gtin: '', haltbarkeit: '540', lagerbedingung: '2-8°C', geprueft: '20.10.2026' },
        { _id: 'R04', material_nr: 'M-100455', kurztext: 'Magnesiumcitrat Pulver', materialart: 'Rohstoff', basis_me: '', nettogewicht: '1.000', gtin: '', haltbarkeit: '1095', lagerbedingung: '15–25 °C', geprueft: '15.01.2026' },
        { _id: 'R05', material_nr: 'M-300140', kurztext: 'Elektrolyt Pulver Dose', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.050', gtin: '7612345000077', haltbarkeit: '730', lagerbedingung: '15–25 °C', geprueft: '02.04.2026' },
        { _id: 'R06', material_nr: 'M-200540', kurztext: 'Faltschachtel Magnesium-Brause', materialart: 'Verpackung', basis_me: 'ST', nettogewicht: '18', gtin: '', haltbarkeit: '', lagerbedingung: '15–25 °C', geprueft: '11.11.2025' },
        { _id: 'R07', material_nr: 'M-200551', kurztext: 'Alu-Röhrchen Brausetabletten', materialart: 'Verpackung', basis_me: 'Stk', nettogewicht: '0.009', gtin: '', haltbarkeit: '', lagerbedingung: '15–25 °C', geprueft: '11.11.2025' },
        { _id: 'R08', material_nr: 'M-300118', kurztext: 'Magnesium Brausetabletten', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.095', gtin: '7612345000039', haltbarkeit: '730', lagerbedingung: '15–25 °C', geprueft: '05.05.2026' },
        { _id: 'R09', material_nr: 'M-300121', kurztext: 'Vitamin C Brausetabletten', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.090', gtin: '7612345000046', haltbarkeit: '730', lagerbedingung: '15–25 °C', geprueft: '05.05.2026' },
        { _id: 'R10', material_nr: 'M-300122', kurztext: 'Vitamin C Brausetabletten', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.045', gtin: '7612345000053', haltbarkeit: '730', lagerbedingung: '15–25 °C', geprueft: '30.06.2023' },
        { _id: 'R11', material_nr: 'M-300129', kurztext: 'Magnesium Brausetabletten', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.095', gtin: '7612345000039', haltbarkeit: '730', lagerbedingung: '15–25 °C', geprueft: '14.02.2026' },
        { _id: 'R12', material_nr: 'M-300133', kurztext: 'Zink Lutschtabletten', materialart: 'Fertigerzeugnis', basis_me: 'ST', nettogewicht: '0.040', gtin: '7612345000094', haltbarkeit: '24', lagerbedingung: '15–25 °C', geprueft: '19.08.2026' },
        { _id: 'R13', material_nr: 'M-100390', kurztext: 'Inulin Pulver', materialart: 'Rohstoff', basis_me: 'KG', nettogewicht: '1.000', gtin: '', haltbarkeit: '', lagerbedingung: '15–25 °C', geprueft: '22.07.2025' },
        { _id: 'R14', material_nr: 'M-100302', kurztext: 'Zinkgluconat', materialart: 'Rohstoff', basis_me: 'KG', nettogewicht: '1.000', gtin: '', haltbarkeit: '1095', lagerbedingung: '', geprueft: '17.09.2025' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R04', feld: 'basis_me', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Die Basis-ME fehlt. Ohne Einheit weiss das ERP nicht, ob «500» bei Magnesiumcitrat 500 Kilogramm oder 500 Stück bedeutet. Eine automatische Bestellung ist so nicht möglich.' },
      { id: 'M02', zeile: 'R07', feld: 'basis_me', dimension: 'konsistenz', alternativ: ['gueltigkeit'], regelErkennbar: true,
        erklaerung: '«Stk» statt «ST»: dieselbe Einheit, aber nicht der Code aus der Konzern-Codeliste. Ein Überbleibsel aus dem alten ERP Moosbach. Schnittstellen und Auswertungen, die «ST» erwarten, übersehen dieses Material.' },
      { id: 'M03', zeile: 'R06', feld: 'nettogewicht', dimension: 'gueltigkeit', alternativ: ['genauigkeit', 'konsistenz'], regelErkennbar: true,
        erklaerung: '18 kg für eine Faltschachtel ist unmöglich. Gemeint sind 18 Gramm (0.018 kg): Im alten ERP wurde in Gramm erfasst, im Konzern-ERP in Kilogramm. Eine Plausibilitätsregel findet das.' },
      { id: 'M04', zeile: 'R05', feld: 'nettogewicht', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: '0.050 kg sieht für eine Dose Pulver plausibel aus, ist aber falsch: Das Lager hat 500 g nachgewogen, richtig wären 0.500 kg. Vermutlich eine verrutschte Kommastelle. Keine Regel findet das, nur der Blick auf die Wirklichkeit.' },
      { id: 'M05', zeile: 'R12', feld: 'gtin', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Die letzte Ziffer einer GTIN-13 ist eine Prüfziffer, nach GS1 aus den ersten zwölf Ziffern berechnet. Bei 7612345000094 müsste sie 1 lauten. Vermutlich ein Tippfehler: Die Kasse des Handelspartners würde den Strichcode ablehnen.' },
      { id: 'M06', zeile: 'R11', feld: 'material_nr', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Die Magnesium Brausetabletten gibt es zweimal (M-300118 und M-300129): gleicher Text, gleiche GTIN, gleiches Gewicht. Das ERP plant den Bedarf auf zwei Materialnummern verteilt und bestellt Verpackung womöglich doppelt.' },
      { id: 'M07', zeile: 'R12', feld: 'haltbarkeit', dimension: 'konsistenz', alternativ: ['gueltigkeit', 'genauigkeit'], regelErkennbar: true,
        erklaerung: '24 Tage für Lutschtabletten sind unrealistisch. Gemeint sind 24 Monate: Das alte ERP führte die Haltbarkeit in Monaten, das Konzern-ERP in Tagen (rund 730). Das ERP würde jede Charge nach drei Wochen als verfallen sperren.' },
      { id: 'M08', zeile: 'R13', feld: 'haltbarkeit', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Bei einem Rohstoff fehlt die Haltbarkeit. Ohne sie kann das ERP kein Verfalldatum für die Charge rechnen, und niemand merkt, wenn Ware abläuft.' },
      { id: 'M09', zeile: 'R10', feld: 'geprueft', dimension: 'aktualitaet', regelErkennbar: true,
        erklaerung: 'Zuletzt im Juni 2023 geprüft. Die QS von Talgrund hat festgelegt, dass Materialstammdaten alle zwei Jahre überprüft werden. Die 10er-Packung wurde seit Juni 2023 nicht mehr angeschaut. Ob Gewicht, Haltbarkeit und GTIN noch zum aktuellen Produkt passen, weiss niemand.' },
      { id: 'M10', zeile: 'R03', feld: 'lagerbedingung', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: '«2-8°C» meint dasselbe wie «2–8 °C», ist aber anders geschrieben. Wenn das Lager per Filter alle Kühlware sucht, fehlt ausgerechnet die empfindliche Probiotika-Kultur.' },
      { id: 'M11', zeile: 'R14', feld: 'lagerbedingung', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Keine Lagerbedingung. Bei der Anlage von Hand wurde das Feld übersprungen. Das Lager muss bei jeder Lieferung nachfragen, oder es rät.' },
    ],
    regeln: [
      { id: 'r_matnr', feld: 'material_nr', dimension: 'gueltigkeit', text: 'Materialnummer hat das Format M- und 6 Ziffern', pruefe: (z) => /^M-\d{6}$/.test(z.material_nr) },
      { id: 'r_kurztext', feld: 'kurztext', dimension: 'vollstaendigkeit', text: 'Kurztext ist ausgefüllt', pruefe: (z) => !!String(z.kurztext || '').trim() },
      { id: 'r_art', feld: 'materialart', dimension: 'gueltigkeit', text: 'Materialart ist Rohstoff, Verpackung oder Fertigerzeugnis', pruefe: (z) => ARTEN.includes(z.materialart) },
      { id: 'r_me', feld: 'basis_me', dimension: 'gueltigkeit', text: 'Basis-ME ist ausgefüllt und stammt aus der Konzern-Codeliste (KG, ST)', pruefe: (z) => ME_CODES.includes(z.basis_me) },
      { id: 'r_gewicht', feld: 'nettogewicht', dimension: 'gueltigkeit', text: 'Nettogewicht ist plausibel (bei KG genau 1, sonst über 0 und höchstens 5 kg pro Stück)', pruefe: gewichtOk },
      { id: 'r_gtin', feld: 'gtin', dimension: 'gueltigkeit', text: 'GTIN hat 13 Ziffern und eine korrekte Prüfziffer (wenn vorhanden)', pruefe: (z) => !z.gtin || gtinOk(z.gtin) },
      { id: 'r_dublette', feld: 'material_nr', dimension: 'eindeutigkeit', text: 'Keine zwei Materialien mit derselben GTIN',
        pruefe: (z, alle) => !z.gtin || alle.findIndex((x) => x.gtin === z.gtin) === alle.indexOf(z) },
      { id: 'r_halt_voll', feld: 'haltbarkeit', dimension: 'vollstaendigkeit', text: 'Haltbarkeit ist bei Rohstoffen und Fertigerzeugnissen ausgefüllt', pruefe: (z) => !braucht(z) || String(z.haltbarkeit || '').trim() !== '' },
      { id: 'r_halt_bereich', feld: 'haltbarkeit', dimension: 'gueltigkeit', text: 'Haltbarkeit liegt zwischen 90 und 3650 Tagen (wenn vorhanden)', pruefe: haltbarkeitOk },
      { id: 'r_lager', feld: 'lagerbedingung', dimension: 'konsistenz', text: 'Lagerbedingung ist einer der Standardwerte («15–25 °C», «2–8 °C»)', pruefe: (z) => LAGER.includes(z.lagerbedingung) },
      { id: 'r_geprueft', feld: 'geprueft', dimension: 'aktualitaet', text: 'In den letzten 2 Jahren geprüft',
        pruefe: (z) => { const d = datum(z.geprueft); return !!d && d >= new Date(2024, 11, 1); } },
    ],
    kritischeFelder: ['basis_me', 'nettogewicht', 'haltbarkeit', 'lagerbedingung'],
    operationen: [
      { id: 'o_codes', art: 'gut', text: 'Schreibweisen auf die Codelisten abbilden («Stk» → «ST», «2-8°C» → «2–8 °C»)', behebt: ['M02', 'M10'], aufwand: 'Klein, eine Zuordnungstabelle für alle',
        begruendung: 'Sicher und regelbasiert: Jede Variante bedeutet eindeutig denselben Wert, es geht keine Information verloren. Die Zuordnungstabelle lässt sich dokumentieren und bei jeder Lieferung wiederverwenden.',
        wirkung: (zs) => zs.map((z) => ({ ...z,
          basis_me: { Stk: 'ST', kg: 'KG', Kg: 'KG' }[z.basis_me] || z.basis_me,
          lagerbedingung: { '2-8°C': '2–8 °C', '2-8 °C': '2–8 °C', '15-25°C': '15–25 °C', '15-25 °C': '15–25 °C' }[z.lagerbedingung] || z.lagerbedingung })) },
      { id: 'o_gtin', art: 'gut', text: 'GTIN mit der eigenen GTIN-Vergabeliste abgleichen (Referenzdaten)', behebt: ['M05'], aufwand: 'Klein bis mittel',
        begruendung: 'Talgrund vergibt seine GTIN aus dem eigenen GS1-Nummernkreis und führt dazu eine Vergabeliste. Dort steht für die Zink Lutschtabletten 7612345000091. Der Abgleich mit Referenzdaten korrigiert, statt zu raten.',
        wirkung: (zs) => zs.map((z) => (z._id === 'R12' ? { ...z, gtin: '7612345000091' } : z)) },
      { id: 'o_platz', art: 'fallstrick', text: 'Lücken mit Standardwerten füllen (Basis-ME «ST», Haltbarkeit 3650 Tage, Lagerung «15–25 °C»)', behebt: [], aufwand: 'Klein',
        schaden: 'Magnesiumcitrat wird jetzt in Stück geplant statt in Kilogramm, und Inulin gilt zehn Jahre als haltbar. Die Kennzahl Vollständigkeit meldet 100 %, aber das ERP rechnet mit erfundenen Werten.',
        begruendung: 'Ein Standardwert ist eine Behauptung ohne Quelle. Er versteckt die Lücke vor jeder Messung, und die automatische Planung vertraut ihm blind.',
        wirkung: (zs) => zs.map((z) => ({ ...z,
          basis_me: z.basis_me || 'ST',
          haltbarkeit: braucht(z) && !z.haltbarkeit ? '3650' : z.haltbarkeit,
          lagerbedingung: z.lagerbedingung || '15–25 °C' })) },
      { id: 'o_del', art: 'fallstrick', text: 'Materialien mit ungültigen Werten löschen', behebt: [], aufwand: 'Klein',
        schaden: 'Magnesiumcitrat, die Faltschachtel, das Alu-Röhrchen und die Zink Lutschtabletten sind weg. Für sie gibt es keine Bestellvorschläge mehr, und die Brausetabletten-Linie steht still, weil keine Verpackung nachbestellt wird.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Die Materialien werden weiterhin gebraucht. Löschen ist fast nie die richtige Bereinigung für Stammdaten.',
        wirkung: (zs) => zs.filter((z) => ME_CODES.includes(z.basis_me) && gewichtOk(z) && (!z.gtin || gtinOk(z.gtin)) && haltbarkeitOk(z)) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleicher Kurztext)', behebt: ['M06'], aufwand: 'Klein',
        schaden: 'Die Vitamin C Brausetabletten zu 10 Stück (eigene GTIN) werden mit der 20er-Packung verschmolzen. Das Produkt verschwindet aus der Planung, obwohl der Handel es weiter bestellt.',
        begruendung: 'Die echte Dublette bei den Magnesium Brausetabletten ist weg, aber die Regel war zu grob. Gleicher Text heisst nicht gleiches Material. Zusammenführen braucht ein verlässliches Merkmal wie die GTIN und im Zweifel einen Menschen.',
        wirkung: (zs) => zs.filter((z, i) => zs.findIndex((x) => String(x.kurztext).toLowerCase() === String(z.kurztext).toLowerCase()) === i) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei QS und Lager: fehlende und verdächtige Werte prüfen und bestätigen lassen', behebt: ['M01', 'M03', 'M04', 'M07', 'M08', 'M09', 'M11'],
        aufwand: 'Hoch: rund zwei Personentage für diese vierzehn Materialien. Für 3000 Materialien nur mit einem Prozess machbar, nicht als Aktion.',
        begruendung: 'Die einzige Operation, die auch das falsche Gewicht der Elektrolyt-Dose findet, weil sie die Wirklichkeit fragt: Das Lager wiegt nach, die QS bestätigt Haltbarkeit und Lagerung aus der Spezifikation. Gut, aber teuer.',
        wirkung: (zs) => zs.map((z) => {
          const fix = { R04: { basis_me: 'KG' }, R05: { nettogewicht: '0.500' }, R06: { nettogewicht: '0.018' }, R12: { haltbarkeit: '730' },
            R13: { haltbarkeit: '1095' }, R10: { geprueft: '01.12.2026' }, R14: { lagerbedingung: '15–25 °C' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass Einheiten oder Lagerbedingungen als Freitext erfasst werden', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Auswahlliste im Konzern-ERP kostet einmal wenig, und der Fehler entsteht gar nicht erst. In der Migrations-Pipeline liesse sich nur noch übersetzen, was jemand vorher vorhergesehen hat.' },
      { id: 's2', text: 'Die GTIN-Prüfziffer kontrollieren, wenn ein neues Fertigerzeugnis angelegt wird', ideal: 'quelle', akzeptabel: ['dwh'],
        erklaerung: 'Die Prüfziffer lässt sich bei der Eingabe in Millisekunden berechnen. Wer es erst im Data Warehouse prüft, findet den Fehler, nachdem schon Etiketten gedruckt wurden.' },
      { id: 's3', text: 'Jeden Monat messen, wie viele Materialien seit mehr als zwei Jahren nicht geprüft wurden', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl gehört dorthin, wo alle sie sehen und der Verlauf gespeichert wird. Das ist typischerweise das Data Warehouse mit einem Dashboard für QS und Supply Chain.' },
      { id: 's4', text: 'Einmalig alle migrierten Gewichte und Haltbarkeiten aus Moosbach auf Gramm-statt-Kilo- und Monate-statt-Tage-Fehler prüfen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige Prüfung nach der Migration passt ein dokumentiertes Skript: wiederholbar und nachvollziehbar, ohne gleich eine Pipeline zu bauen. Von Hand in Excel geht bei einigen tausend Materialien etwas verloren.' },
      { id: 's5', text: 'Mögliche Dubletten anhand ähnlicher Kurztexte, GTIN und Gewichte vorschlagen', ideal: 'agent', akzeptabel: ['skript', 'dwh'],
        erklaerung: 'Ein KI-Agent findet auch Dubletten mit abweichender Schreibweise, etwa «Magnesium-Brausetabl.» neben «Magnesium Brausetabletten». Entscheiden muss trotzdem ein Mensch, denn zwei Packungsgrössen mit gleichem Text sind keine Dublette. Jeder Vorschlag und jede Freigabe gehört ins Protokoll.' },
    ],
    ursachen: [
      { mangelIds: ['M02', 'M10'], ursache: 'Basis-ME und Lagerbedingung waren im alten ERP Freitextfelder, und die Migration hat die Werte unverändert übernommen.', massnahme: 'auswahl' },
      { mangelIds: ['M03', 'M07'], ursache: 'Die Migrationsschnittstelle hat Gramm und Monate aus dem alten ERP nicht umgerechnet. Niemand hatte festgehalten, in welcher Einheit welches Feld geliefert wird.', massnahme: 'vertrag' },
      { mangelIds: ['M01', 'M05', 'M08', 'M11'], ursache: 'Beim Anlegen von Hand prüft das Konzern-ERP weder Pflichtfelder je Materialart noch die GTIN-Prüfziffer.', massnahme: 'eingabe' },
      { mangelIds: ['M06'], ursache: 'Der Einkauf legt neue Materialien an, ohne nach bestehenden mit gleicher GTIN zu suchen.', massnahme: 'dubletten' },
      { mangelIds: ['M09'], ursache: 'Die Zwei-Jahres-Prüfung ist zwar festgelegt, aber niemand ist für die Materialien aus Moosbach zuständig.', massnahme: 'owner' },
    ],
    hygiene: { neuProMonat: 0.035, nachBereinigung: 0.05 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie der Leiterin Supply Chain zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hat trotzdem geschadet?',
      'Wo wird bei Ihnen heute bereinigt, und wo müsste es eigentlich passieren?',
      'Wer müsste bei Ihnen vor einer Migration festlegen, in welcher Einheit welches Feld geliefert wird?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
