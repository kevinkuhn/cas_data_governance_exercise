/* DQ-Fall 9 – Hochschule Lindenberg (fiktiv): Archivmetadaten vor der Veröffentlichung im Forschungskatalog */
(function (root) {
  const FAELLE = (root.DQ_FAELLE = root.DQ_FAELLE || []);

  const STICHTAG = '2026-12-01'; // 01.12.2026, ISO-Daten lassen sich als Text vergleichen
  const istIso = (s) => {
    const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return false;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
  };
  // ORCID: Prüfziffer nach ISO 7064 MOD 11-2 über die ersten 15 Ziffern; Rest 10 wird als «X» geschrieben.
  const orcidOk = (o) => {
    const s = String(o || '').replace(/-/g, '');
    if (!/^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(String(o || ''))) return false;
    let t = 0;
    for (const c of s.slice(0, 15)) t = (t + Number(c)) * 2;
    const r = (12 - (t % 11)) % 11;
    return (r === 10 ? 'X' : String(r)) === s[15];
  };
  const ISO639_1 = ['de', 'fr', 'it', 'rm', 'en', 'es', 'pt'];
  const SPRACHE = { deutsch: 'de', französisch: 'fr', italienisch: 'it', rätoromanisch: 'rm', englisch: 'en' };
  const ZUGANG = ['offen', 'eingeschränkt', 'gesperrt'];
  const beschraenkt = (z) => z.zugang === 'eingeschränkt' || z.zugang === 'gesperrt';
  const fristOk = (z) => (beschraenkt(z) ? istIso(z.schutzfrist_bis) : !z.schutzfrist_bis || istIso(z.schutzfrist_bis));

  FAELLE.push({
    id: 'archiv',
    nr: 9,
    titel: 'Archivmetadaten',
    branche: 'Forschung · Archiv',
    firma: 'Hochschule Lindenberg (fiktiv)',
    kurz: 'Vor dem Start des öffentlichen Forschungskatalogs: Darf jedes Dossier so erscheinen, wie es erfasst ist?',
    story:
      '<p>Das Institut für Regionalgeschichte der <strong>Hochschule Lindenberg</strong> hat ein Oral-History-Projekt zur Uhrenindustrie abgeschlossen. ' +
      'Interviews, Transkripte, Fotografien und Berichte liegen im <strong>Langzeitrepositorium</strong> der Hochschule. Im Februar geht der neue <strong>öffentliche Forschungskatalog</strong> online, ' +
      'der die Metadaten aller Dossiers anzeigt und freie Inhalte direkt zum Herunterladen anbietet.</p>' +
      '<p>Die Metadaten erfassen die Forschenden bei der Ablieferung in einem Webformular. Einige Dossiers hat eine Kuratorin während eines Pilots von Hand nachgetragen, ältere stammen aus einem Vorgängersystem. ' +
      'Die Leiterin der Bibliothek möchte vor dem Start wissen: «Können wir die Daten so freischalten?» Vor Ihnen liegt ein Auszug aus dem Repositorium.</p>',
    zweck: 'Ab Februar zeigt der öffentliche Forschungskatalog alle Dossiers und bietet freie Inhalte zum Herunterladen an. Geschützte Interviews dürfen dabei nicht öffentlich werden, und was frei ist, soll der Forschung nicht unnötig verschlossen bleiben. Der Geldgeber verlangt zudem, dass jedes Dossier mit dem Profil der verantwortlichen Forscherin oder des Forschers verknüpft ist.',
    hinweisGenauigkeit: 'Zusatzinfo, E-Mail der Projektleiterin Lea Brunner: «Die Interviews mit den Uhrmacherinnen im Jura hat Sophie Haller geführt und ausgewertet. Ich war in dieser Zeit im Mutterschaftsurlaub.»',
    stichtag: '01.12.2026',
    fehlalarmHinweise: {
      'R09:sprache': '«rm» ist korrekt: Rätoromanisch hat in ISO 639-1 den Code «rm». Ungewohnt heisst nicht falsch.',
      'R10:sprache': '«rm» ist korrekt: Die Bildlegenden sind rätoromanisch, und «rm» ist der ISO-639-1-Code dafür.',
      'R09:orcid': 'Die ORCID endet mit «X», und das ist richtig: Ergibt die Prüfziffer den Wert 10, schreibt ORCID ein X. Die Prüfziffer stimmt.',
      'R10:orcid': 'Die ORCID endet mit «X», und das ist richtig: Ergibt die Prüfziffer den Wert 10, schreibt ORCID ein X. Die Prüfziffer stimmt.',
      'R08:orcid': 'Leer ist hier korrekt: Walter Zbinden hat die Aufnahmen 1985 gemacht, ORCID gibt es erst seit 2012. Nicht jede Lücke ist ein Mangel, darum prüft die Regel die ORCID nur, wenn eine vorhanden ist.',
      'R05:schutzfrist_bis': 'Leer ist hier korrekt: Der Projektbericht ist offen zugänglich und hat keine Schutzfrist.',
      'R13:orcid': 'Die ORCID ist formal gültig und gehört zu Lea Brunner. Falsch ist die Urheberschaft; dieser Mangel ist bei «Urheber/in» erfasst. Wer die Person korrigiert, muss die ORCID mitkorrigieren.',
    },
    datensatz: {
      name: 'Dossiers im Langzeitrepositorium (Auszug)',
      felder: [
        { id: 'dossier_id', name: 'Dossier-ID' },
        { id: 'titel', name: 'Titel' },
        { id: 'urheber', name: 'Urheber/in' },
        { id: 'orcid', name: 'ORCID' },
        { id: 'sprache', name: 'Sprache (ISO 639-1)' },
        { id: 'erstellt', name: 'Erstellt (ISO 8601)' },
        { id: 'zugang', name: 'Zugang' },
        { id: 'schutzfrist_bis', name: 'Schutzfrist bis' },
        { id: 'geprueft', name: 'Zuletzt geprüft' },
      ],
      zeilen: [
        { _id: 'R01', dossier_id: 'IRG-2019-014-01', titel: 'Interview mit Rosa Steiner, Uhrmacherin', urheber: 'Brunner, Lea', orcid: '0000-0002-4817-3256', sprache: 'de', erstellt: '2019-05-14', zugang: 'gesperrt', schutzfrist_bis: '2071-12-31', geprueft: '2026-03-10' },
        { _id: 'R02', dossier_id: 'IRG-2019-014-02', titel: 'Interview mit einem Werkmeister (anonymisiert)', urheber: 'Brunner, Lea', orcid: '0000-0002-4817-3256', sprache: 'fr', erstellt: '2019-06-03', zugang: 'gesperrt', schutzfrist_bis: '', geprueft: '2026-03-10' },
        { _id: 'R03', dossier_id: 'IRG-2019-014-03', titel: 'Transkripte und Codierung, Projekt Uhrenindustrie', urheber: 'Okafor, Daniel', orcid: '0000-0003-0592-1186', sprache: 'de', erstellt: '2020-11-30', zugang: 'eingeschränkt', schutzfrist_bis: '2051-12-31', geprueft: '2026-03-10' },
        { _id: 'R04', dossier_id: 'IRG-2021-099-01', titel: 'Transkripte und Codierung, Projekt Uhrenindustrie', urheber: 'Okafor, Daniel', orcid: '0000-0003-0592-1186', sprache: 'de', erstellt: '2020-11-30', zugang: 'eingeschränkt', schutzfrist_bis: '2051-12-31', geprueft: '2025-06-02' },
        { _id: 'R05', dossier_id: 'IRG-2020-007-01', titel: 'Projektbericht «Uhrenindustrie im Wandel»', urheber: 'Brunner, Lea', orcid: '0000-0002-4817-3256', sprache: 'de', erstellt: '2022-02-15', zugang: 'offen', schutzfrist_bis: '', geprueft: '2026-05-02' },
        { _id: 'R06', dossier_id: 'IRG-2020-007-02', titel: 'Gruppengespräch ehemalige Lehrlinge', urheber: 'Haller, Sophie', orcid: '0000-0001-7730-2646', sprache: 'Deutsch', erstellt: '2021-10-02', zugang: 'eingeschränkt', schutzfrist_bis: '2052-12-31', geprueft: '2026-05-02' },
        { _id: 'R07', dossier_id: 'IRG-2021-003-01', titel: 'Interview mit Marco Ferrari, Gewerkschaftssekretär', urheber: 'Okafor, Daniel', orcid: '0000-0003-0592-1187', sprache: 'it', erstellt: '2021-03-09', zugang: 'gesperrt', schutzfrist_bis: '2073-12-31', geprueft: '2026-05-02' },
        { _id: 'R08', dossier_id: 'IRG-1985-002-01', titel: 'Tonbandaufnahmen Fabrikfest 1984', urheber: 'Zbinden, Walter', orcid: '', sprache: 'de', erstellt: '1985-06-14', zugang: 'gesperrt', schutzfrist_bis: '2015-12-31', geprueft: '2024-02-01' },
        { _id: 'R09', dossier_id: 'IRG-2022-011-01', titel: 'Interview mit Gion Caduff, Senn', urheber: 'Cathomen, Ursina', orcid: '0000-0002-5093-101X', sprache: 'rm', erstellt: '2022-08-19', zugang: 'gesperrt', schutzfrist_bis: '2072-12-31', geprueft: '2026-05-02' },
        { _id: 'R10', dossier_id: 'IRG-2022-011-02', titel: 'Fotografien Alpbetrieb mit Bildlegenden', urheber: 'Cathomen, Ursina', orcid: '0000-0002-5093-101X', sprache: 'rm', erstellt: '2022-08-19', zugang: 'eingeschränkt', schutzfrist_bis: '31.12.2052', geprueft: '2026-05-02' },
        { _id: 'R11', dossier_id: 'IRG-2023-004-01', titel: 'Umfrage Arbeitsbedingungen Uhrenindustrie, Rohdaten', urheber: 'Okafor, Daniel', orcid: '0000-0003-0592-1186', sprache: 'de', erstellt: '2023-05-12', zugang: 'offen', schutzfrist_bis: '2053-12-31', geprueft: '2026-05-02' },
        { _id: 'R12', dossier_id: 'IRG-2023-004-02', titel: 'Fragebogen und Codebuch zur Umfrage', urheber: 'Okafor, Daniel', orcid: '0000-0003-0592-1186', sprache: 'de', erstellt: '2023-05-12', zugang: '', schutzfrist_bis: '', geprueft: '2026-05-02' },
        { _id: 'R13', dossier_id: 'IRG-2024-001-01', titel: 'Interviews mit Uhrmacherinnen im Jura', urheber: 'Brunner, Lea', orcid: '0000-0002-4817-3256', sprache: 'fr', erstellt: '2024-04-22', zugang: 'gesperrt', schutzfrist_bis: '2074-12-31', geprueft: '2026-05-02' },
      ],
    },
    maengel: [
      { id: 'M01', zeile: 'R06', feld: 'sprache', dimension: 'gueltigkeit', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: '«Deutsch» ist kein ISO-639-1-Code; richtig wäre «de». Der Katalog filtert nach Codes, dieses Dossier fehlt darum bei der Suche nach deutschsprachigen Quellen.' },
      { id: 'M02', zeile: 'R07', feld: 'orcid', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: 'Die letzte Stelle einer ORCID ist eine Prüfziffer (ISO 7064 MOD 11-2). Bei «…-1187» geht die Rechnung nicht auf, richtig wäre «…-1186» wie in den übrigen Dossiers von Daniel Okafor. Ein Tippfehler, und die Verknüpfung zum Profil zeigt ins Leere.' },
      { id: 'M03', zeile: 'R10', feld: 'schutzfrist_bis', dimension: 'gueltigkeit', regelErkennbar: true,
        erklaerung: '«31.12.2052» ist das Schweizer Datumsformat, nicht ISO 8601 (2052-12-31). Der Katalog kann das Datum nicht lesen und weiss nicht, bis wann die Fotos geschützt sind.' },
      { id: 'M04', zeile: 'R04', feld: 'dossier_id', dimension: 'eindeutigkeit', regelErkennbar: true,
        erklaerung: 'Dieselben Transkripte stehen zweimal im Repositorium: R03 und R04 haben gleichen Titel, gleiche Urheberschaft und gleiches Datum, aber zwei IDs. Die Kuratorin hatte das Dossier im Pilot von Hand erfasst, später kam es mit dem Import nochmals.' },
      { id: 'M05', zeile: 'R02', feld: 'schutzfrist_bis', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Das Interview ist gesperrt, aber die Schutzfrist fehlt. Niemand kann sagen, wann es frei wird, und eine automatische Freigabe nach Fristablauf ist unmöglich.' },
      { id: 'M06', zeile: 'R12', feld: 'zugang', dimension: 'vollstaendigkeit', regelErkennbar: true,
        erklaerung: 'Kein Zugangscode. Der Katalog weiss nicht, ob er Fragebogen und Codebuch zeigen darf. Je nach Einstellung erscheinen sie gar nicht oder ungewollt offen.' },
      { id: 'M07', zeile: 'R11', feld: 'zugang', dimension: 'konsistenz', regelErkennbar: true,
        erklaerung: 'Die Rohdaten der Umfrage sind als «offen» erfasst, haben aber eine Schutzfrist bis 2053. Beides zusammen geht nicht. Ist «offen» falsch, landen geschützte Rohdaten im öffentlichen Katalog, und das ist für diesen Zweck der schwerste Fehler.' },
      { id: 'M08', zeile: 'R08', feld: 'schutzfrist_bis', dimension: 'aktualitaet', alternativ: ['konsistenz'], regelErkennbar: true,
        erklaerung: 'Die Schutzfrist ist Ende 2015 abgelaufen, das Dossier ist trotzdem noch gesperrt. Niemand hat nach Fristablauf nachgeführt. Die Aufnahmen bleiben der Forschung unnötig verschlossen.' },
      { id: 'M09', zeile: 'R13', feld: 'urheber', dimension: 'genauigkeit', regelErkennbar: false,
        erklaerung: '«Brunner, Lea» sieht korrekt aus, sie leitet ja das Projekt. Laut ihrer E-Mail hat aber Sophie Haller diese Interviews geführt. Mit der Person ist auch die ORCID dieser Zeile falsch. Keine Regel findet das, nur das Wissen der Beteiligten.' },
    ],
    regeln: [
      { id: 'r_id', feld: 'dossier_id', dimension: 'gueltigkeit', text: 'Dossier-ID im Format IRG-JJJJ-NNN-NN', pruefe: (z) => /^IRG-\d{4}-\d{3}-\d{2}$/.test(z.dossier_id) },
      { id: 'r_urheber', feld: 'urheber', dimension: 'vollstaendigkeit', text: 'Urheber/in ist ausgefüllt', pruefe: (z) => !!String(z.urheber || '').trim() },
      { id: 'r_orcid', feld: 'orcid', dimension: 'gueltigkeit', text: 'ORCID hat Format und Prüfziffer nach ISO 7064 MOD 11-2 (wenn vorhanden)', pruefe: (z) => !z.orcid || orcidOk(z.orcid) },
      { id: 'r_sprache', feld: 'sprache', dimension: 'gueltigkeit', text: 'Sprache ist ein Code nach ISO 639-1 (zwei Kleinbuchstaben)', pruefe: (z) => ISO639_1.includes(z.sprache) },
      { id: 'r_erstellt', feld: 'erstellt', dimension: 'gueltigkeit', text: 'Erstelldatum ist ein gültiges Datum im Format JJJJ-MM-TT (ISO 8601)', pruefe: (z) => istIso(z.erstellt) && z.erstellt <= STICHTAG },
      { id: 'r_dublette', feld: 'dossier_id', dimension: 'eindeutigkeit', text: 'Keine zwei Dossiers mit gleichem Titel, gleicher Urheberschaft und gleichem Erstelldatum',
        pruefe: (z, alle) => { const k = (x) => `${x.titel}|${x.urheber}|${x.erstellt}`.toLowerCase(); return alle.findIndex((x) => k(x) === k(z)) === alle.indexOf(z); } },
      { id: 'r_zugang', feld: 'zugang', dimension: 'vollstaendigkeit', text: 'Zugang ist ausgefüllt', pruefe: (z) => !!String(z.zugang || '').trim() },
      { id: 'r_zugang_frist', feld: 'zugang', dimension: 'konsistenz', text: '«offen» nur, wenn keine Schutzfrist mehr läuft',
        pruefe: (z) => z.zugang !== 'offen' || !istIso(z.schutzfrist_bis) || z.schutzfrist_bis < STICHTAG },
      { id: 'r_frist', feld: 'schutzfrist_bis', dimension: 'gueltigkeit', text: 'Schutzfrist im Format JJJJ-MM-TT, Pflicht bei «eingeschränkt» und «gesperrt»', pruefe: fristOk },
      { id: 'r_frist_aktuell', feld: 'schutzfrist_bis', dimension: 'aktualitaet', text: 'Eingeschränkt oder gesperrt nur, solange die Schutzfrist läuft',
        pruefe: (z) => !beschraenkt(z) || !istIso(z.schutzfrist_bis) || z.schutzfrist_bis >= STICHTAG },
      { id: 'r_geprueft', feld: 'geprueft', dimension: 'aktualitaet', text: 'Metadaten in den letzten 3 Jahren geprüft', pruefe: (z) => istIso(z.geprueft) && z.geprueft >= '2023-12-01' },
    ],
    kritischeFelder: ['orcid', 'zugang', 'schutzfrist_bis'],
    operationen: [
      { id: 'o_sprache', art: 'gut', text: 'Sprachangaben auf ISO-639-1-Codes abbilden («Deutsch» → de)', behebt: ['M01'], aufwand: 'Klein, eine Zuordnungstabelle für alle',
        begruendung: 'Sicher und regelbasiert: Zu «Deutsch» gibt es genau einen Code. Die Zuordnungstabelle lässt sich dokumentieren und bei jedem Import wiederverwenden. Bei «Mundart» oder «gemischt» müsste ein Mensch entscheiden, die Tabelle darf solche Werte nicht raten.',
        wirkung: (zs) => zs.map((z) => (SPRACHE[String(z.sprache).toLowerCase()] ? { ...z, sprache: SPRACHE[String(z.sprache).toLowerCase()] } : z)) },
      { id: 'o_datum', art: 'gut', text: 'Datumsangaben ins Format ISO 8601 umwandeln (TT.MM.JJJJ → JJJJ-MM-TT)', behebt: ['M03'], aufwand: 'Klein',
        begruendung: 'Eindeutig: «31.12.2052» kann nur 2052-12-31 bedeuten. Heikel wäre nur ein Format wie 03/04/2052, das je nach Land März oder April heisst. Die Umwandlung protokollieren, das Original aufbewahren.',
        wirkung: (zs) => zs.map((z) => { const m = String(z.schutzfrist_bis).match(/^(\d{2})\.(\d{2})\.(\d{4})$/); return m ? { ...z, schutzfrist_bis: `${m[3]}-${m[2]}-${m[1]}` } : z; }) },
      { id: 'o_orcid', art: 'gut', text: 'Ungültige ORCID im ORCID-Register nachschlagen (Name und Institution)', behebt: ['M02'], aufwand: 'Mittel, einige Minuten pro Eintrag',
        begruendung: 'Die Prüfziffer sagt nur, dass etwas falsch ist, nicht was richtig wäre. Erst der Abgleich mit dem Register zeigt, dass Daniel Okafor die ID …-1186 hat. Raten wäre gefährlich: Eine andere gültige ID gehört vielleicht einer fremden Person.',
        wirkung: (zs) => zs.map((z) => (z._id === 'R07' ? { ...z, orcid: '0000-0003-0592-1186' } : z)) },
      { id: 'o_rueck', art: 'gut', text: 'Rückfrage bei Projektleitung und Data Steward: Zugang, Schutzfrist und Urheberschaft klären', behebt: ['M04', 'M05', 'M06', 'M07', 'M08', 'M09'],
        aufwand: 'Hoch: rund ein Personentag für diese 13 Dossiers, dazu Wartezeit auf Antworten. Für 4000 Dossiers nur mit einem Prozess machbar, nicht als Aktion.',
        begruendung: 'Die einzige Operation, die auch die falsche Urheberschaft und den widersprüchlichen Zugang löst, weil sie bei den Menschen nachfragt, die es wissen. Ob die Rohdaten offen sein dürfen, entscheidet die Projektleitung mit Blick auf die Einwilligungen, kein Algorithmus. Gut, aber teuer.',
        wirkung: (zs) => zs.filter((z) => z._id !== 'R04').map((z) => {
          const fix = { R02: { schutzfrist_bis: '2071-12-31' }, R12: { zugang: 'offen' }, R11: { zugang: 'eingeschränkt' }, R08: { zugang: 'offen', geprueft: '2026-12-01' },
            R13: { urheber: 'Haller, Sophie', orcid: '0000-0001-7730-2646' } }[z._id];
          return fix ? { ...z, ...fix } : z;
        }) },
      { id: 'o_platz', art: 'fallstrick', text: 'Leere Felder mit Platzhaltern füllen (Zugang «unbekannt», Schutzfrist 9999-12-31)', behebt: [], aufwand: 'Klein',
        schaden: 'Der Katalog kennt den Code «unbekannt» nicht und zeigt Fragebogen und Codebuch je nach Einstellung gar nicht oder offen an. Und das Werkmeister-Interview ist mit 9999-12-31 faktisch für immer gesperrt, obwohl das Reglement eine Frist vorsieht.',
        begruendung: 'Platzhalter sind keine Daten. Die Vollständigkeit steigt auf 100 %, aber die eigentliche Frage «Darf das öffentlich sein?» ist so offen wie vorher, nur nicht mehr sichtbar.',
        wirkung: (zs) => zs.map((z) => {
          const zugang = z.zugang || 'unbekannt';
          const frist = (zugang === 'eingeschränkt' || zugang === 'gesperrt') && !z.schutzfrist_bis ? '9999-12-31' : z.schutzfrist_bis;
          return { ...z, zugang, schutzfrist_bis: frist };
        }) },
      { id: 'o_del', art: 'fallstrick', text: 'Dossiers mit ungültigen oder fehlenden Werten nicht in den Katalog übernehmen', behebt: [], aufwand: 'Klein',
        schaden: 'Fünf Dossiers fehlen im Katalog, darunter das Gruppengespräch, das Interview mit Marco Ferrari und Fragebogen und Codebuch der Umfrage. Der Geldgeber verlangt, dass alle Forschungsdaten auffindbar sind.',
        begruendung: 'Der Score steigt, weil die Fehler aus der Messung verschwinden, nicht aus der Welt. Und die gefährlichen Fälle bleiben drin: Die Rohdaten mit «offen» trotz Schutzfrist haben formal gültige Werte.',
        wirkung: (zs) => zs.filter((z) => z.zugang && ZUGANG.includes(z.zugang) && fristOk(z) && ISO639_1.includes(z.sprache) && (!z.orcid || orcidOk(z.orcid))) },
      { id: 'o_dub', art: 'fallstrick', text: 'Dubletten automatisch zusammenführen (gleiche Urheberschaft und gleiches Erstelldatum)', behebt: ['M04'], aufwand: 'Klein',
        schaden: 'Die echte Dublette der Transkripte ist weg, aber auch die Fotografien gehen im Interview mit Gion Caduff auf, und Fragebogen und Codebuch verschwinden in den Rohdaten der Umfrage. Zwei eigenständige Dossiers sind aus dem Katalog verschwunden.',
        begruendung: 'Die Regel war zu grob: Wer an einem Tag zwei Dossiers abliefert, hat nicht zweimal dasselbe abgeliefert. Zusammenführen braucht mehrere Merkmale, mindestens den Titel, und im Zweifel einen Menschen.',
        wirkung: (zs) => zs.filter((z, i) => zs.findIndex((x) => `${x.urheber}|${x.erstellt}` === `${z.urheber}|${z.erstellt}`) === i) },
    ],
    leiterSituationen: [
      { id: 's1', text: 'Verhindern, dass Sprachangaben als Freitext («Deutsch», «Franz.») erfasst werden', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Auswahlliste mit ISO-639-1-Codes im Ablieferungsformular kostet einmal wenig, und der Fehler entsteht nicht mehr. In der Pipeline lässt er sich nur übersetzen, solange der Freitext eindeutig ist.' },
      { id: 's2', text: 'ORCID bei der Ablieferung prüfen, damit sie zur abliefernden Person gehört', ideal: 'quelle', akzeptabel: ['pipeline'],
        erklaerung: 'Am besten übernimmt das Formular die ORCID per Anmeldung bei ORCID, statt sie abtippen zu lassen. Dann stimmen Prüfziffer und Person. Später lässt sich nur noch die Prüfziffer kontrollieren.' },
      { id: 's3', text: 'Jeden Monat melden, welche Dossiers noch gesperrt sind, obwohl ihre Schutzfrist abgelaufen ist', ideal: 'dwh', akzeptabel: ['pipeline'],
        erklaerung: 'Eine Kennzahl mit Liste gehört dorthin, wo der Data Steward sie sieht und der Verlauf gespeichert wird. Entscheiden, ob ein Dossier frei wird, muss trotzdem ein Mensch.' },
      { id: 's4', text: 'Einmalig 4000 Altdossiers aus dem Vorgängersystem vor dem Katalogstart auf ISO-Codes und ISO-Daten umstellen', ideal: 'skript', akzeptabel: ['pipeline', 'makro'],
        erklaerung: 'Für eine einmalige, grosse Umstellung passt ein dokumentiertes Skript: wiederholbar, nachvollziehbar und mit Protokoll, welche Werte geändert wurden. Von Hand in Excel wäre bei 4000 Dossiers fehleranfällig und ohne Spur.' },
      { id: 's5', text: 'Einwilligungserklärungen (PDF) lesen und einen Zugangscode für Dossiers ohne Angabe vorschlagen', ideal: 'agent', akzeptabel: ['quelle'],
        erklaerung: 'Ein KI-Agent kann Einwilligungen gut zusammenfassen und einen Code vorschlagen. Weil ein Fehler Personendaten öffentlich machen kann, muss ein Mensch jeden Vorschlag freigeben, und alles wird protokolliert. Noch besser: Der Zugang ist bei der Ablieferung ein Pflichtfeld.' },
    ],
    ursachen: [
      { mangelIds: ['M01', 'M03'], ursache: 'Sprache und Datum waren im alten Ablieferungsformular Freitextfelder ohne Vorgabe.', massnahme: 'auswahl' },
      { mangelIds: ['M02', 'M05', 'M06'], ursache: 'Zugang und Schutzfrist sind keine Pflichtfelder, und die ORCID wird abgetippt statt geprüft übernommen.', massnahme: 'eingabe' },
      { mangelIds: ['M04'], ursache: 'Im Pilot hat die Kuratorin Dossiers von Hand erfasst; der spätere Import hat nicht geprüft, ob es sie schon gibt.', massnahme: 'dubletten' },
      { mangelIds: ['M07', 'M08'], ursache: 'Niemand ist dafür zuständig, Zugang und Schutzfristen zu überwachen und nach Fristablauf nachzuführen.', massnahme: 'owner' },
      { mangelIds: ['M09'], ursache: 'Das Formular füllt die Projektleitung als Urheberin vor, und die Abliefernden ändern das selten.', massnahme: 'schulung' },
    ],
    hygiene: { neuProMonat: 0.03, nachBereinigung: 0.04 },
    notizImpulse: [
      'Welchen Mangel hätten Sie im Alltag übersehen, und warum?',
      'Welche Zahl würden Sie der Bibliotheksleitung zeigen, und welche würde Sie selbst beunruhigen?',
      'Welche Bereinigung sah gut aus und hätte trotzdem Dossiers verschwinden lassen oder falsch freigegeben?',
      'Wo werden bei Ihnen Metadaten heute korrigiert, und wo müsste es eigentlich passieren?',
      'Wer müsste bei Ihnen für Zugang und Fristen zuständig sein, damit niemand mehr hinterherputzt?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
