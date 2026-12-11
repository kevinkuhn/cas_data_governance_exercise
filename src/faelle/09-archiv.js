/* Fall 9 – Forschung und Archiv: Projektablage → Langzeitrepositorium (fiktive Hochschule Lindenberg) */
(function (root) {
  const FAELLE = (root.FAELLE = root.FAELLE || []);

  const ZUGANG = { O: 'offen', R: 'eingeschränkt', S: 'gesperrt', K: '⚠ Entscheid offen' };
  const SPRACHE = { deutsch: 'de', mundart: 'de', französisch: 'fr', italienisch: 'it', englisch: 'en', rätoromanisch: 'rm' };
  const datumISO = (ch) => {
    const m = String(ch || '').match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  };
  // Schutzfrist endet am 31.12. des Jahres «Abschlussjahr + Jahre». Leere Frist = 0 Jahre, «damit nichts abbricht».
  const schutzfristBis = (r) => {
    const m = String(r.abschluss || '').match(/(\d{4})$/);
    if (!m) return '';
    return `${Number(m[1]) + (Number(r.schutzfrist) || 0)}-12-31`;
  };

  const datensaetzeA = [
    { _id: 'A1', dossier_nr: 'IRG-2019-014-01', titel: 'Interview mit Rosa Steiner, Uhrmacherin', autoren: 'Brunner, Lea; Okafor, Daniel', orcid: '0000-0002-4817-3256', sprache: 'Deutsch', datum: '04.11.2024', abschluss: '30.06.2021', schutzfrist: '50', freigabe: 'S', beschreibung: 'Lebensgeschichtliches Interview (2 h 10 min) über Lehre und Arbeit in einer Uhrenfabrik. Ab Min. 85 spricht sie über die psychische Erkrankung ihres Ehemanns.' },
    { _id: 'A2', dossier_nr: 'IRG-2019-014-02', titel: 'Interview mit einem Werkmeister (anonymisiert)', autoren: 'Brunner, Lea', orcid: '0000-0002-4817-3256', sprache: 'Französisch', datum: '04.11.2024', abschluss: '30.06.2021', schutzfrist: '50', freigabe: 'K', beschreibung: 'Einwilligung nur für das Transkript, nicht für das Audio. Wünscht Anonymisierung. Klarname und Adresse in der Teilnehmendenliste (Ordner 99).' },
    { _id: 'A3', dossier_nr: 'IRG-2019-014-03', titel: 'Transkripte und Codierung, Projekt Uhrenindustrie', autoren: 'Okafor, Daniel; Brunner, Lea', orcid: '0000-0003-0592-1186', sprache: 'Deutsch', datum: '04.11.2024', abschluss: '15.09.2021', schutzfrist: '30', freigabe: 'R', beschreibung: 'Transkripte aller 24 Interviews, pseudonymisiert, mit Codierschema.' },
    { _id: 'A4', dossier_nr: 'IRG-2019-014-03a', titel: 'Transkripte und Codierung, Projekt Uhrenindustrie (korrigierte Fassung)', autoren: 'Okafor, Daniel; Brunner, Lea', orcid: '0000-0003-0592-1186', sprache: 'Deutsch', datum: '06.11.2024', abschluss: '15.09.2021', schutzfrist: '30', freigabe: 'R', beschreibung: 'Korrigierte Fassung: In drei Transkripten waren Namen von Drittpersonen nicht ersetzt.' },
    { _id: 'A5', dossier_nr: 'IRG-2020-007-01', titel: 'Projektbericht «Uhrenindustrie im Wandel»', autoren: 'Brunner, Lea; Okafor, Daniel; Haller, Sophie', orcid: '0000-0002-4817-3256', sprache: 'Deutsch', datum: '04.11.2024', abschluss: '28.02.2022', schutzfrist: '0', freigabe: 'O', beschreibung: 'Schlussbericht an den Geldgeber, 84 Seiten, PDF/A.' },
    { _id: 'A6', dossier_nr: 'IRG-2020-007-02', titel: 'Gruppengespräch ehemalige Lehrlinge', autoren: 'Haller, Sophie', orcid: '0000-0001-7730-2646', sprache: 'Mundart', datum: '12.10.2024', abschluss: '31.03.2022', schutzfrist: '30', freigabe: 'R', beschreibung: 'Gruppengespräch auf Berndeutsch mit fünf ehemaligen Lehrlingen. Namen im Transkript ersetzt.' },
    { _id: 'A7', dossier_nr: 'IRG-2021-003-01', titel: 'Interview mit Marco Ferrari, Gewerkschaftssekretär', autoren: 'Okafor, Daniel', orcid: '0000-0003-0592-118', sprache: 'Italienisch', datum: '07.11.2024', abschluss: '30.11.2023', schutzfrist: '50', freigabe: 'S', beschreibung: 'Erwähnt ein laufendes Strafverfahren gegen seinen früheren Arbeitgeber. Audio erst nach Rücksprache freigeben.' },
  ];

  FAELLE.push({
    id: 'archiv',
    nr: 9,
    titel: 'Forschung und Archiv',
    branche: 'Forschung · Records Management · Archiv',
    kurz: 'Abgeschlossene Forschungsdossiers sollen mit ihren Metadaten aus der Projektablage ins Langzeitrepositorium.',
    firma: 'Hochschule Lindenberg, Institut für Regionalgeschichte (fiktiv)',
    story:
      '<p>Das <strong>Institut für Regionalgeschichte</strong> der Hochschule Lindenberg hat ein Oral-History-Projekt zur Uhrenindustrie abgeschlossen. ' +
      'Interviews, Transkripte und Berichte liegen in der <strong>Projektablage</strong> des Instituts. Dort hat das Projektteam jahrelang gearbeitet, dort stehen auch Freigaben und Schutzfristen.</p>' +
      '<p>Der Geldgeber verlangt, dass die Forschungsdaten langfristig erhalten und nach den <strong>FAIR-Prinzipien</strong> auffindbar sind. Sie gehen darum ins <strong>Langzeitrepositorium</strong> der Hochschule. ' +
      'Ein paar Dossiers hat eine Kuratorin dort schon während eines Pilots von Hand erfasst. Jetzt soll der Rest automatisch übergeben werden, danach wird die Projektablage gemäss Aufbewahrungsregeln bereinigt. ' +
      'Das Repositorium fragt: <em>«Schicken Sie uns die Feldzuordnung, dann laden wir alles.»</em> Sie sollen diese Zuordnung erstellen.</p>' +
      '<p class="muted small">Gleich gelagert bei der Ablieferung abgeschlossener Dossiers aus einem GEVER- oder Records-Management-System an ein Archiv, etwa bei einer öffentlich-rechtlichen Versicherung.</p>',
    systemA: {
      name: 'Projektablage Institut',
      kurzname: 'Projektablage',
      rolle: 'Quelle',
      beschreibung: 'Ablage des Projektteams. Massgeblich für Inhalt, Einwilligungen, Freigabe und Schutzfrist.',
      felder: [
        { id: 'dossier_nr', name: 'Dossier-Nr.', typ: 'Text', beschreibung: 'Eindeutige Nummer des Dossiers im Ordnungssystem des Instituts.' },
        { id: 'titel', name: 'Titel', typ: 'Text', beschreibung: 'Titel des Dossiers.' },
        { id: 'autoren', name: 'Autor/innen', typ: 'Text', beschreibung: 'Format «Nachname, Vorname», mehrere Personen durch Semikolon getrennt.' },
        { id: 'orcid', name: 'ORCID', typ: 'Text', beschreibung: 'ORCID iD der erstgenannten Person, 16 Zeichen in vier Vierergruppen (0000-0000-0000-000X). Die letzte Stelle ist eine Prüfziffer und kann «X» sein.' },
        { id: 'sprache', name: 'Sprache', typ: 'Auswahl', beschreibung: 'Sprache des Inhalts, ausgeschrieben (Deutsch, Mundart, Französisch …).' },
        { id: 'datum', name: 'Datum', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Letzte Änderung am Dossier. Wird vom System bei jedem Speichern gesetzt.' },
        { id: 'abschluss', name: 'Abschluss', typ: 'Datum (TT.MM.JJJJ)', beschreibung: 'Tag, an dem das Dossier geschlossen wurde.' },
        { id: 'schutzfrist', name: 'Schutzfrist (Jahre)', typ: 'Zahl', beschreibung: 'Anzahl Jahre ab Abschluss, während denen der Zugang beschränkt ist. Reglement des Instituts: 30 Jahre, bei Personendaten 50 Jahre.' },
        { id: 'freigabe', name: 'Freigabe', typ: 'Code', beschreibung: 'O = öffentlich, R = nach Registrierung, S = gesperrt bis Ende Schutzfrist, K = Klärung ausstehend (Einwilligung unvollständig).' },
        { id: 'beschreibung', name: 'Beschreibung', typ: 'Freitext', beschreibung: 'Freie Notiz des Projektteams zu Inhalt und Umgang mit dem Dossier.' },
      ],
      datensaetze: datensaetzeA,
    },
    systemB: {
      name: 'Langzeitrepositorium der Hochschule',
      kurzname: 'Repositorium',
      rolle: 'Ziel',
      beschreibung: 'Langfristige Erhaltung und Nachweis. Metadaten sind öffentlich und werden von Suchportalen eingesammelt (Harvesting).',
      felder: [
        { id: 'quell_id', name: 'Dossier-Nr. (Quelle)', typ: 'Text', beschreibung: 'Nummer im abliefernden System, für die Provenienz. Leer bei Piloterfassungen.' },
        { id: 'titel', name: 'Titel', typ: 'Text', beschreibung: 'Pflichtfeld. Öffentlich sichtbar.' },
        { id: 'urheber', name: 'Urheber/innen', typ: 'Text', beschreibung: 'Pflichtfeld. Format «Nachname, Vorname», mehrere durch Semikolon getrennt.' },
        { id: 'orcid', name: 'ORCID iD', typ: 'Text (URL)', beschreibung: 'Als vollständige URL: https://orcid.org/0000-0000-0000-000X.' },
        { id: 'sprache', name: 'Sprache', typ: 'Code (ISO 639-1)', beschreibung: 'Zweistelliger Sprachcode: de, fr, it, en, rm.' },
        { id: 'datum', name: 'Datum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Entstehung des Inhalts, z. B. Tag des Interviews. Erscheint in der Zitierempfehlung.' },
        { id: 'abschlussdatum', name: 'Abschlussdatum', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'Abschluss des Dossiers in der Quelle. Beginn der Schutzfrist.' },
        { id: 'schutzfrist_bis', name: 'Schutzfrist bis', typ: 'Datum (JJJJ-MM-TT)', beschreibung: 'An diesem Tag hebt das Repositorium die Zugangsbeschränkung automatisch auf.' },
        { id: 'zugang', name: 'Zugang', typ: 'Auswahl', beschreibung: 'offen = frei herunterladbar · eingeschränkt = nur nach Antrag und Nutzungsvereinbarung · gesperrt = kein Zugang bis Ende Schutzfrist.' },
        { id: 'beschreibung', name: 'Beschreibung', typ: 'Freitext', beschreibung: 'Öffentliches Abstract. Wird an Suchportale weitergegeben.' },
      ],
      datensaetze: [
        { _id: 'B1', quell_id: 'IRG-2019-014-01', titel: 'Interview mit Rosa Steiner, Uhrmacherin', urheber: 'Brunner, Lea; Okafor, Daniel', orcid: 'https://orcid.org/0000-0002-4817-3256', sprache: 'de', datum: '2019-05-14', abschlussdatum: '2021-06-30', schutzfrist_bis: '2071-12-31', zugang: 'gesperrt', beschreibung: 'Lebensgeschichtliches Interview über Lehre und Arbeit in einer Uhrenfabrik.' },
        { _id: 'B2', quell_id: '', titel: 'Transkripte Uhrenindustrie', urheber: 'Okafor, D.; Brunner, L.', orcid: 'https://orcid.org/0000-0003-0592-1186', sprache: 'de', datum: '2020-11-30', abschlussdatum: '2021-09-15', schutzfrist_bis: '2051-12-31', zugang: 'eingeschränkt', beschreibung: 'Pseudonymisierte Transkripte von 24 Interviews.' },
        { _id: 'B3', quell_id: 'IRG-2020-007-01', titel: 'Projektbericht «Uhrenindustrie im Wandel»', urheber: 'Brunner, Lea; Okafor, Daniel; Haller, Sophie', orcid: 'https://orcid.org/0000-0002-4817-3256', sprache: 'de', datum: '2022-02-15', abschlussdatum: '2022-02-28', schutzfrist_bis: '2022-12-31', zugang: 'offen', beschreibung: 'Schlussbericht des Projekts, 84 Seiten.' },
        { _id: 'B4', quell_id: '', titel: 'Ferrari, Marco: Interview (Gewerkschaft)', urheber: 'Okafor, Daniel', orcid: '', sprache: 'it', datum: '2021-03-09', abschlussdatum: '', schutzfrist_bis: '', zugang: 'gesperrt', beschreibung: '' },
        { _id: 'B5', quell_id: '', titel: 'Lehrlinge in der Uhrenindustrie – Gruppengespräch', urheber: 'Haller, Sophie', orcid: 'https://orcid.org/0000-0001-7730-2646', sprache: 'de', datum: '2021-10-02', abschlussdatum: '2022-03-31', schutzfrist_bis: '2052-12-31', zugang: 'eingeschränkt', beschreibung: 'Gruppengespräch mit ehemaligen Lehrlingen.' },
        { _id: 'B6', quell_id: 'KGS-2017-002', titel: 'Fotosammlung Uhrenatelier Jeanneret', urheber: 'Imhof, Ruth', orcid: '', sprache: 'fr', datum: '1972-01-01', abschlussdatum: '2018-12-31', schutzfrist_bis: '2018-12-31', zugang: 'offen', beschreibung: 'Digitalisierte Werkstattfotografien 1955–1980.' },
      ],
    },
    matchAufgabe: {
      frage: 'Welcher Eintrag im Repositorium beschreibt dasselbe Dossier wie der Eintrag in der Projektablage?',
      loesung: { A1: 'B1', A2: 'keins', A3: 'B2', A4: 'B2', A5: 'B3', A6: 'B5', A7: 'B4' },
      erklaerungen: {
        A1: 'Gleiche Dossier-Nr., gleicher Titel. Eindeutig, weil der Pilot die Nummer aus der Quelle mitgeführt hat.',
        A2: 'Kein Gegenstück. Das Dossier hat die Freigabe «K»: Die Einwilligung ist nicht geklärt, darum wurde es im Pilot bewusst nicht erfasst.',
        A3: 'Die «Transkripte Uhrenindustrie» ohne Dossier-Nr. Erkennbar an Abschlussdatum und Inhalt. Die Urheber sind abgekürzt erfasst (Okafor, D.), ein exakter Vergleich würde scheitern.',
        A4: 'Ebenfalls B2: Das ist eine korrigierte Fassung desselben Datensatzes. Ein Eintrag im Repositorium passt hier richtigerweise zu zwei Dossiers der Quelle. Aber: Soll die korrigierte Fassung die alte ersetzen oder als neue Version daneben stehen? Die alte enthält ungeschwärzte Namen von Drittpersonen.',
        A5: 'Gleiche Dossier-Nr., gleicher Titel.',
        A6: 'Gleiche Urheberin, gleiches Abschlussdatum, gleiche ORCID iD, aber anderer Titel und keine Dossier-Nr. Dass «Mundart» und «de» dasselbe meinen, erkennt nur, wer die Übersetzung kennt.',
        A7: 'Marco Ferrari, erfasst als «Ferrari, Marco: Interview». Titel umgestellt, ohne Nummer, ohne Abschlussdatum. Für einen Menschen klar, für einen Algorithmus schwierig.',
      },
    },
    zielfelder: [
      { id: 'quell_id', label: 'Dossier-Nr. (Quelle)', quellen: ['dossier_nr'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1. Die Nummer aus der Quelle hält die Provenienz fest: Woher kommt das Dossier, in welchem Zusammenhang ist es entstanden? Fehlt sie wie bei den Piloterfassungen, lässt sich das später kaum mehr rekonstruieren.',
        transform: (r) => r.dossier_nr },
      { id: 'titel', label: 'Titel', quellen: ['titel'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, gleiche Bedeutung, gleiches Format. Aber der Titel ist im Repositorium öffentlich: Darf der Name einer interviewten Person im Titel stehen?',
        transform: (r) => r.titel },
      { id: 'urheber', label: 'Urheber/innen', quellen: ['autoren'], regel: 'uebernehmen', alternativ: [],
        erklaerung: '1:1, beide Systeme verwenden «Nachname, Vorname; Nachname, Vorname». Diesmal haben sich die Systeme auf dasselbe Format geeinigt, darum ist nichts zu tun.',
        transform: (r) => r.autoren },
      { id: 'orcid', label: 'ORCID iD', quellen: ['orcid'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber das Repositorium will die ORCID iD als vollständige URL.',
        erklaerung: '0000-0002-4817-3256 wird zu https://orcid.org/0000-0002-4817-3256. Eine sichere Umwandlung, solange die Quelle gültig ist. Bei A7 fehlt eine Ziffer: Die Umwandlung macht daraus eine URL, die auf nichts zeigt.',
        transform: (r) => (r.orcid ? 'https://orcid.org/' + r.orcid : '') },
      { id: 'sprache', label: 'Sprache', quellen: ['sprache'], regel: 'umwandeln', alternativ: [{ quellen: ['sprache'], regel: 'wertetabelle' }],
        teilweise: 'Richtiges Feld, aber «Deutsch» und «de» sind nicht dasselbe Format.',
        erklaerung: '«Deutsch» wird zum Code «de» nach ISO 639-1 (als Wertetabelle ebenfalls richtig). Heikel ist «Mundart»: ISO 639-1 kennt keinen Code für Schweizerdeutsch, er wird zu «de» und die Information geht verloren. ISO 639-2 und 639-3 hätten dafür «gsw», aber das Repositorium akzeptiert nur zweistellige Codes.',
        transform: (r) => SPRACHE[String(r.sprache || '').toLowerCase()] || '' },
      { id: 'datum', label: 'Datum', quellen: ['datum'], regel: 'entscheid', alternativ: [],
        hinweis: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        teilweise: 'Gleicher Feldname, aber lesen Sie die Beschreibungen beider Felder.',
        erklaerung: 'Gleicher Name, andere Bedeutung: In der Projektablage ist «Datum» die letzte Änderung (fast alle Dossiers: November 2024, als das Team vor der Übergabe aufgeräumt hat). Das Repositorium meint die Entstehung des Inhalts, etwa den Interviewtag. Übernommen würde jede Zitierempfehlung falsch. Die Projektablage hat das gesuchte Datum gar nicht, es muss beim Projektteam erfragt werden.' },
      { id: 'abschlussdatum', label: 'Abschlussdatum', quellen: ['abschluss'], regel: 'umwandeln', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Formate unterscheiden sich (TT.MM.JJJJ vs. JJJJ-MM-TT).',
        erklaerung: 'Gleicher Inhalt, anderes Format: 30.06.2021 wird zu 2021-06-30 (ISO 8601). Eine einfache, sichere Umwandlung.',
        transform: (r) => datumISO(r.abschluss) },
      { id: 'schutzfrist_bis', label: 'Schutzfrist bis', quellen: ['abschluss', 'schutzfrist'], regel: 'zusammenfuehren', alternativ: [],
        teilweise: 'Ein Teil stimmt. Das Repositorium will ein Enddatum, die Quelle liefert eine Dauer. Was braucht es noch, um das Datum zu berechnen?',
        erklaerung: 'Aus zwei Feldern wird eines: Abschlussjahr plus Schutzfrist in Jahren, Ende am 31.12. (so die Regel des Repositoriums). 2021 + 50 ergibt 2071-12-31. Die Rechnung ist einfach, aber sie hängt davon ab, dass beide Felder immer gefüllt und gleich gemeint sind.',
        transform: schutzfristBis },
      { id: 'zugang', label: 'Zugang', quellen: ['freigabe'], regel: 'wertetabelle', alternativ: [],
        teilweise: 'Richtiges Feld, aber die Codes sind verschieden (O/R/S/K vs. offen/eingeschränkt/gesperrt). Welche Regel übersetzt Codes?',
        erklaerung: 'Codes werden über eine Wertetabelle übersetzt. Die Tabelle unten zeigt, dass nicht jeder Code ein Gegenstück hat.',
        transform: (r) => ZUGANG[r.freigabe] || 'gesperrt' },
      { id: 'beschreibung', label: 'Beschreibung', quellen: ['beschreibung'], regel: 'entscheid', alternativ: [],
        hinweis: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Beschreibung im Repositorium sieht.',
        teilweise: 'Technisch passt es. Lesen Sie die Beispielwerte und wer die Beschreibung im Repositorium sieht.',
        erklaerung: 'Nicht migrieren, bis Projektleitung und Datenschutz entschieden haben. Die Notizen mischen Inhaltsbeschreibung mit Gesundheitsangaben (psychische Erkrankung), einem Strafverfahren und dem Hinweis, wo der Klarname einer anonymisierten Person liegt. Im Repositorium ist die Beschreibung öffentlich und wird von Suchportalen eingesammelt: Ein Zurückholen ist danach praktisch unmöglich. Es braucht ein eigens geschriebenes Abstract.' },
    ],
    wertetabelle: {
      quellFeld: 'freigabe',
      zielFeld: 'zugang',
      titel: 'Freigabe-Codes übersetzen',
      quellwerte: [
        { code: 'O', label: 'öffentlich' },
        { code: 'R', label: 'nach Registrierung' },
        { code: 'S', label: 'gesperrt bis Ende Schutzfrist' },
        { code: 'K', label: 'Klärung ausstehend' },
      ],
      zielwerte: ['offen', 'eingeschränkt', 'gesperrt'],
      loesung: { O: 'offen', R: 'eingeschränkt', S: 'gesperrt', K: 'entscheid' },
      erklaerungen: {
        O: 'Eindeutig.',
        R: '«Eingeschränkt» ist die nächste Stufe, aber nicht dasselbe: Registrierung heisst Login, «eingeschränkt» heisst Antrag und Nutzungsvereinbarung. Die strengere Stufe ist die sichere Wahl. Ob das Projektteam das so will, sollte es bestätigen.',
        S: 'Eindeutig, solange «Schutzfrist bis» korrekt berechnet ist. Danach hebt das Repositorium die Sperre automatisch auf.',
        K: 'Kein Zielwert passt. Die Einwilligung der interviewten Person ist nicht geklärt, also ist offen, ob das Dossier überhaupt aufbewahrt und weitergegeben werden darf. «Gesperrt» klingt sicher, ist aber auch eine Bearbeitung von Personendaten. Das entscheiden Projektleitung und Datenschutz, nicht das Integrationsteam.',
      },
      standardHinweis: 'Das Integrationsteam hat programmiert: Unbekannte Freigabe-Codes werden zu «gesperrt». Und: Ist die Schutzfrist leer, rechnet die Übergabe mit 0 Jahren, damit die Berechnung nie abbricht. Beides ist gut gemeint.',
    },
    synonyme: [['autoren', 'urheber'], ['autorinnen', 'urheberinnen'], ['freigabe', 'zugang']],
    qualitaetsregeln: [
      { id: 'pflicht', text: 'Pflichtfeld leer (Titel oder Urheber/innen)', verletzt: (z) => !z.titel || !z.urheber },
      { id: 'orcid', text: 'ORCID iD ungültig (nicht https://orcid.org/ plus 16 Zeichen)',
        verletzt: (z) => !!z.orcid && !/^https:\/\/orcid\.org\/\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(z.orcid) },
      { id: 'offen', text: 'Zugang nicht übersetzbar, Entscheid offen', verletzt: (z) => String(z.zugang).indexOf('Entscheid') >= 0 },
    ],
    aenderung: {
      titel: 'Release 5.0: leere Schutzfrist heisst neu «Standardfrist»',
      beschreibung:
        'Kurz vor der Übergabe erhält die Projektablage ein Update. Neu wird die <strong>Schutzfrist nur noch exportiert, wenn sie vom Reglement abweicht</strong>. ' +
        'Leer bedeutet jetzt: Standardfrist von 30 Jahren. Für das Projektteam ändert sich nichts, die Maske zeigt weiterhin «30». ' +
        'Die Änderung steht in den Release Notes der Projektablage. Das Repositorium und das Integrationsteam lesen sie nicht. Gleichzeitig kommt ein weiteres gesperrtes Interview dazu.',
      datensaetze: datensaetzeA.map((d) => (d.schutzfrist === '30' ? { ...d, schutzfrist: '' } : d))
        .concat([{ _id: 'A8', dossier_nr: 'IRG-2021-003-02', titel: 'Interview mit Hedwig Sutter, Heimarbeiterin', autoren: 'Okafor, Daniel', orcid: '0000-0003-0592-1186', sprache: 'Deutsch', datum: '08.11.2024', abschluss: '31.10.2024', schutzfrist: '', freigabe: 'S', beschreibung: 'Spricht über Schulden und eine Betreibung in den 1970er-Jahren.' }]),
      betroffen: ['A3', 'A4', 'A6', 'A8'],
      zeigeQuelle: 'schutzfrist',
      zeigeZiel: 'schutzfrist_bis',
      wirkung:
        'Die leere Schutzfrist wird still als 0 Jahre gerechnet. «Schutzfrist bis» liegt damit für alle vier Dossiers in der Vergangenheit, und das Repositorium hebt die Beschränkung sofort auf: ' +
        'Zwei Fassungen der Transkripte, ein Gruppengespräch und ein gesperrtes Interview mit Angaben zu Schulden sind frei herunterladbar. ' +
        'Jedes Datum ist gültig, jedes Pflichtfeld gefüllt. Kein Job bricht ab, kein Alarm geht los.',
    },
    zustaendigkeit: [
      { id: 'z1', entscheid: 'Festlegen, was eine leere Schutzfrist bedeutet und wie das Repositorium sie zu lesen hat',
        hinweis: 'Die Bedeutung legt die Quelle fest: Institutsleitung bzw. Records Management als Data Owner, gestützt auf das Reglement. Das Repositorium muss sie kennen. Die IT setzt um, entscheidet aber nicht über eine Schutzfrist.' },
      { id: 'z2', entscheid: 'Entscheiden, ob Dossiers mit Freigabe «K» übergeben, gesperrt oder gelöscht werden',
        hinweis: 'Datenschutz / Compliance zusammen mit der Projektleitung. Je nach Projekt auch die Ethikkommission, die es begutachtet hat. Eine reine Technikfrage ist das nie.' },
      { id: 'z3', entscheid: 'Klären, welches «Datum» das Repositorium erwartet und woher es kommen soll',
        hinweis: 'Das Repositorium (Fachbereich Ziel) definiert sein Feld. Der Data Steward sorgt dafür, dass die Definition in einem gemeinsamen Glossar steht und beide Seiten sie gleich verstehen.' },
      { id: 'z4', entscheid: 'Festlegen, was nach der Übergabe in der Projektablage gelöscht wird',
        hinweis: 'Records Management bzw. der Data Owner der Quelle, gestützt auf Aufbewahrungsregeln und Datenschutz. Die Teilnehmendenliste mit Klarnamen ist der heikelste Kandidat: Wer sie löscht, verliert den Schlüssel zur Pseudonymisierung. Die IT löscht, entscheidet aber nicht.' },
    ],
    bemerkt: {
      frage: 'Wer hätte bemerkt, dass gesperrte Interviews plötzlich frei herunterladbar sind?',
      optionen: [
        { id: 'betroffen', text: 'Eine interviewte Person oder ihre Familie, die sich im Netz findet',
          einordnung: 'Der schlimmste Weg: Der Schaden ist da, bevor jemand reagieren kann. Bei Forschungsdaten steht damit auch das Vertrauen künftiger Interviewpartner auf dem Spiel.' },
        { id: 'pruefung', text: 'Eine automatische Prüfung: «Schutzfrist leer = Fehler» oder «Sperre endet vor der Übergabe»',
          einordnung: 'Richtig, wenn es sie gibt. Sie entsteht nur, wenn jemand die Regel definiert hat und der Alarm jemandem gehört.' },
        { id: 'kuration', text: 'Die Kuratorin des Repositoriums bei der Stichprobe nach der Übergabe',
          einordnung: 'Möglich, wenn die Übergabe eine Kontrolle mit Stichproben vorsieht. Bei hunderten Dossiers fällt ein falsches Datum aber kaum auf.' },
        { id: 'vertrag', text: 'Niemand muss es bemerken: Die Übergabevereinbarung verlangt, dass Formatänderungen vorher gemeldet werden',
          einordnung: 'Der beste Weg: Der Bruch entsteht gar nicht erst. Das setzt eine Übergabevereinbarung mit Owner, Feldbedeutungen und Meldepflicht voraus.' },
        { id: 'niemand', text: 'Ehrlich gesagt: niemand',
          einordnung: 'Die ehrlichste Antwort in vielen Organisationen. Genau das ist «Mapping-Schuld»: Die Übersetzung lebt weiter, aber niemand pflegt sie.' },
      ],
    },
    standard: {
      name: 'Gemeinsames Metadatenprofil auf Basis eines Metadatenstandards',
      text: 'Projektablage und Repositorium verwenden dasselbe Metadatenprofil, gestützt auf einen anerkannten Standard: das DataCite Metadata Schema oder Dublin Core für Forschungsdaten, ISAD(G) des Internationalen Archivrats für die archivische Verzeichnung. DataCite verlangt zum Beispiel beim Datum ausdrücklich die Angabe, welche Art gemeint ist (erstellt, aktualisiert …), genau der Konflikt aus diesem Fall. Zugang und Schutzfristen gehören als eigene, verbindliche Felder ins Profil. FAIR heisst nicht «offen», sondern: klar beschriebene Zugangsbedingungen.',
    },
    notizImpulse: [
      'Welche Dossiers waren schwer zuzuordnen? Würde eine persistente Kennung (Dossier-Nr., DOI) das Problem lösen?',
      'Beim «Datum» und bei der «Beschreibung» passt technisch alles. Woran haben Sie gemerkt, dass es fachlich nicht passt?',
      'Der Algorithmus war bei «Datum» und «Beschreibung» sicher. Was würden Sie vor dem Laden eines Archivbestands zwingend von Hand prüfen?',
      'Wer hätte bei Ihnen die Release Notes der Quelle lesen müssen? Und wer trägt die Folgen, wenn Gesperrtes öffentlich wird?',
      'Ist die Übergabe an Archiv oder Repositorium bei Ihnen ein einmaliges Projekt oder eine Daueraufgabe? Wer müsste sich auf einen Standard einigen?',
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
