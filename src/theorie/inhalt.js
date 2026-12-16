/* Theorie «Datenqualität bewerten» – Daten und reine Logik (ohne DOM). Browser: globalThis.TheorieInhalt, Node: module.exports. */
(function (root) {
  'use strict';

  const ABSCHNITTE = [
    { id: 'ueberblick', titel: 'Überblick' },
    { id: 'dama', titel: 'DAMA DMBOK' },
    { id: 'tdqm', titel: 'TDQM' },
    { id: 'dqmm', titel: 'Reifegrad' },
    { id: 'bidqi', titel: 'BIDQI' },
    { id: 'testarten', titel: 'Testarten' },
    { id: 'synthese', titel: 'Synthese' },
  ];

  /* ---------- Auswahlfragen ---------- */
  const FRAGEN = {
    dama: {
      frage: 'Jemand sagt: «Wir führen jetzt DAMA ein.» Was ist am ehesten gemeint?',
      richtig: 'b',
      optionen: [
        { id: 'a', text: 'Eine Software für Datenqualitäts-Prüfungen wird installiert.',
          fb: 'Nein. DAMA ist keine Software. Werkzeuge kann man danach auswählen, aber das DMBOK beschreibt Wissen, Begriffe und Rollen.' },
        { id: 'b', text: 'Man übernimmt Begriffe, Rollen und Wissensgebiete als Referenzrahmen und richtet die eigene Organisation daran aus.',
          fb: 'Genau. Das DMBOK ist ein Referenzrahmen: gemeinsame Begriffe (z. B. die Dimensionen), Rollen (Owner, Steward) und Wissensgebiete. Wie man es umsetzt, entscheidet jede Organisation selbst.' },
        { id: 'c', text: 'Man durchläuft ein festes Fünf-Phasen-Verfahren mit Abnahme am Schluss.',
          fb: 'Nein. Ein festes Phasenverfahren ist eher TDQM oder DMAIC. Das DMBOK nennt zwar den PDCA-Zyklus, ist aber vor allem ein Nachschlagewerk.' },
      ],
    },
    bidqi: {
      frage: 'Die Bank verliert jedes Jahr Kundinnen, weil Briefe mit falschem Namen oder an alte Adressen gehen. Auf welche Merkmale sollte sie laut BIDQI zuerst schauen?',
      richtig: 'b',
      optionen: [
        { id: 'a', text: 'Sicherheit und Knappheit der Darstellung',
          fb: 'Nicht ganz. In der Zeile «Unzufriedene Kunden» haben Sicherheit und Knappheit keine einzige Stimme.' },
        { id: 'b', text: 'Genauigkeit und Aktualität',
          fb: 'Richtig. In der Zeile «Unzufriedene Kunden» erhalten Genauigkeit und Aktualität je 8 von 10 Stimmen, mit grossem Abstand vor Verständlichkeit (4). Falscher Name = Genauigkeit, alte Adresse = Aktualität.' },
        { id: 'c', text: 'Relevanz und Objektivität',
          fb: 'Nicht ganz. In der Zeile «Unzufriedene Kunden» hat Relevanz nur 1 Stimme und Objektivität 3. Relevanz zählt vor allem bei Verkaufschancen und Entscheidungen.' },
      ],
    },
  };
  function bewerteFrage(id, wert) {
    const f = FRAGEN[id];
    const o = f && f.optionen.find((x) => x.id === wert);
    if (!o) return { status: 'offen', text: '' };
    return { status: wert === f.richtig ? 'richtig' : 'falsch', text: o.fb };
  }

  /* ---------- TDQM: Schritte von Übung 1 zuordnen ---------- */
  const PHASEN = [
    { id: 'define', label: 'Define' },
    { id: 'measure', label: 'Measure' },
    { id: 'analyze', label: 'Analyze' },
    { id: 'improve', label: 'Improve' },
  ];
  const TDQM_ZUORDNUNG = [
    { schritt: '1 · Datenbestand ansehen (Story, Zweck, Mängel finden, Dimensionen zuordnen)', passt: ['define'], vertretbar: ['analyze'],
      erklaerung: 'Zweck und wichtige Dimensionen festlegen ist Define. Das Finden der Mängel hat schon etwas von Analyze.' },
    { schritt: '2 · Messen (Regeln, kritische Felder, Score)', passt: ['measure'], vertretbar: ['analyze'],
      erklaerung: 'Metriken festlegen und anwenden ist Measure. Die Fallstricke (Gesamtscore täuscht, Genauigkeit nicht messbar) sind bereits Analyze.' },
    { schritt: '3 · Bereinigen', passt: ['improve'], vertretbar: [],
      erklaerung: 'Improve, allerdings die schwächste Form: Symptome korrigieren statt Ursachen.' },
    { schritt: '4 · Wo wird bereinigt?', passt: ['improve', 'analyze'], vertretbar: [],
      erklaerung: 'Improve (wo setzt man an?) mit einem Schuss Analyze (warum ist die Quelle der beste Ort?).' },
    { schritt: '5 · Datenhygiene (Ursachen, Massnahmen, Simulation)', passt: ['analyze', 'improve'], vertretbar: ['define', 'measure'],
      erklaerung: 'Ursachen finden ist Analyze, Massnahmen an der Quelle sind Improve. Monitoring und Owner schliessen den Kreis zurück zu Define und Measure.' },
  ];
  function bewerteTdqm(antworten) {
    return TDQM_ZUORDNUNG.map((z, i) => {
      const a = (antworten || {})[i];
      const status = !a ? 'offen' : z.passt.includes(a) ? 'richtig' : z.vertretbar.includes(a) ? 'teilweise' : 'falsch';
      return { status, erklaerung: z.erklaerung };
    });
  }

  /* ---------- Testarten nach Günther et al.: Regeln aus Übung 1, Fall Bank ---------- */
  const TESTARTEN = [
    { id: 'individuell', label: 'Individuell' },
    { id: 'form', label: 'Formbezogen' },
    { id: 'inhalt', label: 'Inhaltsbezogen' },
  ];
  const testartLabel = (id) => (TESTARTEN.find((t) => t.id === id) || { label: '–' }).label;
  // regel = id der Regel im DQ-Fall «bank» (wird im Test geprüft)
  const REGEL_TESTARTEN = [
    { regel: 'r_name', text: 'Nachname und Vorname sind ausgefüllt', richtig: 'individuell', vertretbar: [],
      erklaerung: 'Klassischer individueller Test: jeder Wert einzeln, leer oder nicht. Kein Kontext nötig.' },
    { regel: 'r_strasse', text: 'Strasse ist ausgefüllt', richtig: 'individuell', vertretbar: [],
      erklaerung: 'Individuell: Leer-Prüfung pro Wert. Dass die Strasse für den Postversand ein Muss ist, ist Kontext. Er steckt in der Auswahl des Tests, nicht im Test selbst.' },
    { regel: 'r_email_voll', text: 'E-Mail ist ausgefüllt', richtig: 'individuell', vertretbar: [],
      erklaerung: 'Individuell, wie die anderen Leer-Prüfungen.' },
    { regel: 'r_partnernr', text: 'Partner-Nr. hat 6 Ziffern', richtig: 'form', vertretbar: ['individuell'],
      erklaerung: 'Formbezogen im Sinn vieler Kursunterlagen (Muster, Länge). Streng nach dem Paper ein Grenzfall: fester Formatcheck pro Wert, also auch individuell vertretbar.' },
    { regel: 'r_plz', text: 'PLZ hat genau 4 Ziffern', richtig: 'form', vertretbar: ['individuell'],
      erklaerung: 'Formbezogen: syntaktisches Muster. Auch «individuell» ist vertretbar, weil jeder Wert einzeln gegen eine feste Bedingung geht.' },
    { regel: 'r_email_format', text: 'E-Mail hat ein gültiges Format', richtig: 'form', vertretbar: ['individuell'],
      erklaerung: 'Formbezogen: Zeichenmuster (etwas@etwas.endung). Ob die Adresse existiert, weiss der Test nicht.' },
    { regel: 'r_schreib', text: 'Namen in normaler Gross-/Kleinschreibung', richtig: 'form', vertretbar: [],
      erklaerung: 'Formbezogen im engen Sinn des Papers: «MÜLLER» fällt auf, weil es anders aussieht als alle übrigen Werte des Attributs.' },
    { regel: 'r_geb', text: 'Geburtsdatum ist ein mögliches Datum nach 1905', richtig: 'inhalt', vertretbar: ['form'],
      erklaerung: 'Inhaltsbezogen: Der Test vergleicht mit einem Stichtag und erkennt den Platzhalter 01.01.1900 (Standardwerte nennt das Paper ausdrücklich als inhaltsbezogen). Das Datumsformat allein wäre formbezogen.' },
    { regel: 'r_plz_ort', text: 'Ort passt zur PLZ (amtliches PLZ-Verzeichnis)', richtig: 'inhalt', vertretbar: [],
      erklaerung: 'Inhaltsbezogen par excellence: Abgleich mit Referenzdaten und mit einem anderen Attribut.' },
    { regel: 'r_dublette', text: 'Keine zwei Partner mit gleichem Namen und Geburtsdatum', richtig: 'inhalt', vertretbar: ['form'],
      erklaerung: 'Inhaltsbezogen: Vergleich mit anderen Datensätzen über mehrere Attribute. Welche Merkmale eine Person eindeutig machen, ist Fachwissen.' },
    { regel: 'r_aktuell', text: 'Adresse in den letzten 3 Jahren bestätigt', richtig: 'inhalt', vertretbar: [],
      erklaerung: 'Inhaltsbezogen: Die Grenze von drei Jahren ist eine Geschäftsregel. Ohne Fachentscheid kein Test.' },
  ];
  function bewerteTestarten(antworten) {
    const zeilen = REGEL_TESTARTEN.map((r, i) => {
      const a = (antworten || {})[i];
      const status = !a ? 'offen' : a === r.richtig ? 'richtig' : r.vertretbar.includes(a) ? 'teilweise' : 'falsch';
      return { status, erklaerung: r.erklaerung, richtig: r.richtig };
    });
    const beantwortet = zeilen.filter((z) => z.status !== 'offen').length;
    const gut = zeilen.filter((z) => z.status === 'richtig' || z.status === 'teilweise').length;
    return { zeilen, beantwortet, gut };
  }

  /* ---------- Reifegrad-Selbsteinschätzung ---------- */
  const STUFEN = [
    { nr: 1, name: 'Initial', text: 'Ad hoc. Einzelne Personen putzen bei Bedarf von Hand, niemand ist zuständig.',
      naechst: 'Nächster Schritt: wiederkehrende Bereinigungen festlegen und die häufigsten Mängel aufschreiben.' },
    { nr: 2, name: 'Repeatable', text: 'Wiederkehrende Bereinigungen, erste Regeln, abhängig von einzelnen Personen.',
      naechst: 'Nächster Schritt: Regeln und Definitionen dokumentieren und einen Owner benennen.' },
    { nr: 3, name: 'Defined', text: 'Dimensionen, Regeln und Rollen sind festgelegt und dokumentiert.',
      naechst: 'Nächster Schritt: eine Kennzahl mit Schwellenwert einführen, auf die der Owner reagiert.' },
    { nr: 4, name: 'Managed', text: 'Kennzahlen mit Schwellenwerten, Owner reagieren, Qualität wird gesteuert.',
      naechst: 'Nächster Schritt: die häufigsten Mängel an der Quelle verhindern, statt sie zu melden.' },
    { nr: 5, name: 'Optimized', text: 'Ursachen werden an der Quelle behoben, Qualität ist in die Prozesse eingebaut.',
      naechst: 'Hier geht es ums Halten: Kennzahlen und Ursachenanalyse dauerhaft pflegen.' },
  ];
  const AUSSAGEN = [
    { stufe: 2, text: 'Wir bereinigen regelmässig (z. B. vor jedem Versand oder jedes Quartal), nicht nur im Notfall.' },
    { stufe: 3, text: 'Es gibt dokumentierte Qualitätsregeln und Definitionen, die alle Beteiligten kennen.' },
    { stufe: 3, text: 'Für die wichtigsten Daten ist ein Data Owner oder Data Steward benannt.' },
    { stufe: 4, text: 'Es gibt DQ-Kennzahlen mit Schwellenwerten, und bei Unterschreitung reagiert jemand.' },
    { stufe: 5, text: 'Fehler werden an der Quelle verhindert (Eingabeprüfungen, Auswahllisten, Datenverträge mit Lieferanten).' },
    { stufe: 5, text: 'Ursachen von Mängeln werden systematisch analysiert, und Prozesse werden daraufhin angepasst.' },
  ];
  // Stufe = höchste Stufe, deren Aussagen samt allen darunter erfüllt sind. Reife baut aufeinander auf.
  function reifestufe(angekreuzt) {
    const an = (i) => !!(angekreuzt || [])[i];
    let stufe = 1;
    for (let l = 2; l <= 5; l++) {
      if (AUSSAGEN.every((a, i) => a.stufe > l || an(i))) stufe = l; else break;
    }
    const hoeher = AUSSAGEN.some((a, i) => an(i) && a.stufe > stufe);
    return { stufe, hoeher };
  }

  /* ---------- BIDQI (Spruit & van der Linden 2019) ---------- */
  // Merkmale in der Spaltenreihenfolge von Tabelle 7 (die doppelte Spalte «Accuracy» ganz rechts ist weggelassen).
  const MERKMALE = [
    { id: 'accuracy', label: 'Genauigkeit', en: 'Accuracy', text: 'Daten sind korrekt, verlässlich und frei von Fehlern.' },
    { id: 'accessibility', label: 'Zugänglichkeit', en: 'Accessibility', text: 'Daten sind verfügbar oder leicht und schnell abrufbar.' },
    { id: 'objectivity', label: 'Objektivität', en: 'Objectivity', text: 'Daten sind unverzerrt und unparteiisch.' },
    { id: 'security', label: 'Sicherheit', en: 'Security', text: 'Der Zugriff ist angemessen eingeschränkt.' },
    { id: 'conciseness', label: 'Knappheit', en: 'Conciseness', text: 'Daten sind kompakt dargestellt, ohne zu überfordern.' },
    { id: 'consistency', label: 'Konsistenz', en: 'Consistency', text: 'Daten sind im gleichen Format und mit früheren Daten vereinbar.' },
    { id: 'understandability', label: 'Verständlichkeit', en: 'Understandability', text: 'Daten sind klar, eindeutig und leicht zu verstehen.' },
    { id: 'timeliness', label: 'Aktualität', en: 'Timeliness', text: 'Daten sind aktuell genug für die Aufgabe.' },
    { id: 'relevancy', label: 'Relevanz', en: 'Relevancy', text: 'Daten passen zur Aufgabe und helfen dabei.' },
    { id: 'completeness', label: 'Vollständigkeit', en: 'Completeness', text: 'Daten fehlen nicht und sind breit und tief genug für die Aufgabe.' },
  ];
  // rang = Kostenrangfolge laut Fachleuten (Tabelle 6, 1 = teuerste); stimmen = Tabelle 7 (je 10 Fachleute × 3 Stimmen).
  const AUSWIRKUNGEN = [
    { label: 'Entgangene Verkaufschancen', en: 'Lost sales opportunities', rang: 1, stimmen: [6, 3, 1, 0, 2, 0, 2, 7, 9, 0] },
    { label: 'Kosten im Kundendienst', en: 'Increased customer service costs', rang: 5, stimmen: [6, 2, 2, 0, 1, 4, 3, 6, 2, 4] },
    { label: 'Unzufriedene Kunden', en: 'Customer dissatisfaction', rang: 3, stimmen: [8, 3, 3, 0, 0, 1, 4, 8, 1, 2] },
    { label: 'Entgangener Umsatz', en: 'Lost revenue', rang: 6, stimmen: [6, 3, 0, 0, 2, 1, 2, 7, 3, 6] },
    { label: 'Ineffiziente Abläufe', en: 'Operational inefficiencies', rang: 2, stimmen: [8, 5, 1, 0, 0, 3, 0, 4, 2, 7] },
    { label: 'Verzögerte Projekte', en: 'Delays in project development', rang: 11, stimmen: [1, 3, 0, 2, 7, 6, 5, 1, 2, 3] },
    { label: 'Regulatorische Compliance', en: 'Regulatory compliance', rang: 10, stimmen: [6, 1, 1, 5, 2, 4, 1, 6, 1, 3] },
    { label: 'Schlechte Entscheidungen', en: 'Poor decision making', rang: 9, stimmen: [5, 1, 3, 1, 0, 1, 5, 3, 8, 3] },
    { label: 'Entgangene Geschäftschancen', en: 'Lost business opportunities', rang: 4, stimmen: [4, 5, 2, 0, 0, 0, 4, 6, 7, 2] },
    { label: 'Mitarbeitermoral', en: 'Employee morale', rang: 7, stimmen: [7, 2, 0, 0, 1, 2, 6, 8, 1, 3] },
    { label: 'Glaubwürdigkeit der Systeme', en: 'System credibility', rang: 8, stimmen: [3, 4, 0, 3, 2, 5, 4, 4, 4, 1] },
  ];
  function wichtigsteMerkmale(index, n) {
    const a = AUSWIRKUNGEN[index];
    if (!a) return [];
    return a.stimmen.map((v, i) => ({ stimmen: v, merkmal: MERKMALE[i] })).filter((x) => x.stimmen > 0)
      .sort((x, y) => y.stimmen - x.stimmen).slice(0, n || 3);
  }

  const leererZustand = () => ({ fragen: {}, tdqm: {}, tdqmGeprueft: false, testarten: {}, testartenGeprueft: false, reife: [], bidqi: null });
  function ladeZustand(store) {
    try {
      const roh = store && store.getItem('dg-theorie');
      return roh ? { ...leererZustand(), ...JSON.parse(roh) } : leererZustand();
    } catch (e) { return leererZustand(); }
  }
  function speichereZustand(store, z) {
    try { store.setItem('dg-theorie', JSON.stringify(z)); return true; } catch (e) { return false; }
  }

  const api = {
    ABSCHNITTE, FRAGEN, bewerteFrage, PHASEN, TDQM_ZUORDNUNG, bewerteTdqm,
    TESTARTEN, testartLabel, REGEL_TESTARTEN, bewerteTestarten,
    STUFEN, AUSSAGEN, reifestufe, MERKMALE, AUSWIRKUNGEN, wichtigsteMerkmale,
    leererZustand, ladeZustand, speichereZustand,
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TheorieInhalt = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
