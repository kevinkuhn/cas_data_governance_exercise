# Design: Selbstlern-Übung «Zwei Systeme, ein Mapping» (CAS Data Governance, HSLU)

Stand: 2026-12-11 · Einsatz: Unterricht am 2026-12-12 (Zoom, remote)

## Absicht und Warum

Teilnehmende des CAS Data Governance (HSLU) haben nach einem Beispiel und einer Übung gefragt, wie man zwei
Systeme mit unterschiedlichen Attributen aufeinander abbildet. Die Übung soll zeigen:

1. **Mapping ist technisch lösbar** – von Hand, und zu einem guten Teil auch automatisierbar.
2. **Die eigentliche Frage ist eine Governance-Frage:** Ist es unsere Aufgabe, Mappings dauerhaft zu bauen und
   zu pflegen – oder sollten wir auf Standardisierung an der Quelle drängen? Die Teilnehmenden kennen die Lage,
   in der sich beide Seiten seit Jahren nicht bewegen.

Im anschliessenden Zoom-Call fragt der Dozent: **«Was war für Sie das Schwierigste an dieser Übung?»** Die
Teilnehmenden sollen ihre Antwort und ihre Beobachtungen bereit haben.

## Rahmen

- Selbststudium, jede Person allein zu Hause, kein Dozent verfügbar während der Übung → die Seite muss sich
  selbst erklären und sofort Rückmeldung geben.
- Dauer 45–60 Minuten.
- Sprache: nur Deutsch (Schweizer Hochdeutsch: «ss» statt «ß», «…»-Anführungszeichen). Kein EN/DE-Umschalter.
- Klasse (nur Organisationen, ca. 20 Personen): Banken (4), Industrie/Produktion inkl. Pharma und Lebensmittel (4),
  öffentliche Hand (4–5), Gesundheit/Krankenversicherung (2), Telekom (2), Bau/Immobilien (2), Beratung (1).

## Ziele

- Die Teilnehmenden wählen einen von **fünf Fällen**, der ihrer Branche am nächsten ist.
- Sie durchlaufen **fünf Schritte** (gleich für alle Fälle), bekommen bei jeder Aufgabe sofort eine begründete
  Rückmeldung und schreiben pro Schritt Notizen.
- Am Ende sehen sie auf einen Klick eine **Zusammenfassung** ihrer Ergebnisse, Notizen, Haltung und ihrer
  Antwort auf «Was war das Schwierigste?» – zum Kopieren, Drucken/PDF und Herunterladen.

## Nicht-Ziele

- Kein Backend, kein Login, keine Datensammlung. Antworten verlassen den Browser nicht.
- Kein Englisch.
- Kein echter LLM-/KI-Aufruf. «Automatisch mappen» ist ein transparenter Algorithmus im Browser; KI-gestütztes
  Mapping wird im Text erwähnt, nicht ausgeführt.
- Kein Excel-Export der Beispieldaten (CSV genügt).

## Anti-Ziele (wäre ein Misserfolg, auch wenn es technisch läuft)

- Die Governance-Fragen fühlen sich an wie ein Quiz mit genau einer richtigen Antwort. Bei Verantwortung und
  «Mappen oder standardisieren?» gibt es Einordnung, keine «falsch»-Markierung.
- Fachlich unglaubwürdige Fälle (z. B. falsche Tarif- oder Identifikatorbegriffe). Die Fälle müssen für Leute aus
  der Branche realistisch klingen.
- Echte Firmennamen der Teilnehmenden-Organisationen in den Fällen. Alle Firmen sind fiktiv.
- Teilnehmende verlieren ihre Eingaben (Reload, Tab zu, Schritt wechseln).
- Die Übung ist nach 60 Minuten nicht machbar.

## Ansätze (entschieden)

- **A – Multi-Page wie forecasting_demo mit angepasstem `build.py`:** identische Struktur, aber `build.py` ist auf
  Kapiteltext und Zweisprachigkeit ausgelegt; Zustand über mehrere Seiten ist fehleranfälliger. Verworfen.
- **B – Eine Übungs-App in einer HTML-Datei, gestaltet wie forecasting_demo:** schnell zu bauen, robust, Fälle als
  separate Datendateien. **Gewählt** (Termin morgen; eine Übung mit Zustand, Feedback und Zusammenfassung ist eher
  App als Kurs).
- Verworfen ohne Detail: Streamlit/stlite (wurde in forecasting_demo bereits verlassen, schwer für Remote-Teilnehmende),
  alles mit Server.

## Technik (entschieden bzw. Calls des Assistenten, korrigierbar)

- Reines JavaScript, kein Framework, keine Build-Abhängigkeiten ausser Python 3 (Standardbibliothek).
- Gestaltung: Design-Tokens, Schriften (Archivo, IBM Plex Sans/Mono via Google Fonts mit System-Fallback) und
  Grundstil aus `../forecasting_demo/src/assets/style.css` übernehmen. **Nur helles Design** (kein
  `prefers-color-scheme`).
- Quellen in `src/`: `src/app.js`, `src/style.css`, `src/faelle/01-kunden.js` … `05-kmu.js`, `src/build.py`.
  `build.py` fügt alles zu **einer** Datei `index.html` im Repo-Root zusammen (GitHub Pages und Offline-Version sind
  dieselbe Datei).
- Zustand in `localStorage`, Schlüssel pro Fall (`dg-mapping:<fall-id>`), plus zuletzt gewählter Fall. Button
  «Alles zurücksetzen» mit Bestätigung.
- Navigation innerhalb der Seite: Start → Schritt 1–5 → Erkenntnisse; Fortschrittsleiste oben, Zurück/Weiter
  unten. Fall jederzeit wechselbar (Eingaben bleiben pro Fall gespeichert).
- Repo: `kevinkuhn/cas_data_governance_exercise`, GitHub Pages ab `main` / Root, `.nojekyll`. README, CHANGELOG,
  Version v0.1.0. Keine KI-Attribution in Commits.
- Browser: aktuelle Chrome, Edge, Firefox, Safari auf Laptop. Mobil nur «nicht kaputt».

## Aufbau der Übung

Richtzeiten stehen sichtbar bei jedem Schritt. Jeder Schritt endet mit einem Notizfeld **«Meine Notizen»** und
einem Leitimpuls (fallspezifisch oder generisch).

### Start (≈ 3 Min.)
Kurze Einführung: Worum geht es, wie lange, «Ihre Eingaben bleiben nur in Ihrem Browser», am Ende im Call die
Frage nach dem Schwierigsten. Fünf Fall-Karten (Branche, Systeme, eine Zeile Ausgangslage) zur Auswahl.

### Schritt 1 – Die Ausgangslage (≈ 7 Min.)
- Story: fiktive Firma, Anlass (z. B. Integration, Reporting, Fusion), Ziel des Mappings, wer betroffen ist.
- Beide Systeme nebeneinander: Feldliste (Feldname, Typ, Beispielwert, Beschreibung laut System-Doku) und
  6–8 Beispieldatensätze pro System.
- Aufgabe: **Welche Datensätze beschreiben dasselbe Objekt?** (Paare zuordnen; mind. ein Fall mit abweichender
  Schreibweise, ein Dublette-Fall, ein Datensatz ohne Gegenstück). Sofortiges Feedback mit Erklärung.
- Notiz-Impuls z. B.: «Woran haben Sie erkannt, dass es dasselbe Objekt ist – und würde ein Computer das auch?»

### Schritt 2 – Von Hand mappen (≈ 15 Min.)
- Ziel-Felder (ca. 8–10) des Zielsystems als Zeilen. Pro Zeile wählen: **Quellfeld(er)** (Dropdown, mehrere möglich)
  und **Art der Regel**: `1:1 übernehmen` · `Format umwandeln` · `Aufteilen` · `Zusammenführen` · `Wertetabelle`
  · `Nicht migrieren / Entscheid nötig`.
- Zusätzlich eine **Wertetabelle** für eine Codeliste (z. B. Status-Codes): Quellwert → Zielwert per Dropdown, inkl.
  mindestens einem Quellwert ohne sinnvolles Gegenstück.
- «Prüfen»: pro Zeile richtig / teilweise / falsch, mit Begründung. Pflichtbestandteile jedes Falls:
  einfache 1:1-Felder (Erfolgserlebnis), ein Aufteilen/Zusammenführen, eine Formatumwandlung (Datum/Einheit/Telefon),
  eine Wertetabelle, **ein Definitionskonflikt** (gleicher Name, andere Bedeutung) und **ein heikles Feld**
  (Freitext mit besonders schützenswerten Daten o. Ä.), dessen korrekte Antwort «Nicht migrieren / Entscheid nötig» ist.
- Download «Mapping-Spezifikation (CSV)» mit den eigenen Antworten + Musterlösung.
- Die Ergebnisse (Anzahl richtig, schwierigste Zeilen) fliessen in die Zusammenfassung.

### Schritt 3 – Automatisch mappen (≈ 10 Min.)
- Button «Vorschlag berechnen». Ein sichtbarer, erklärter Algorithmus schlägt pro Zielfeld ein Quellfeld vor:
  - Namensähnlichkeit (normalisiert; Trigramm- oder Levenshtein-Ähnlichkeit) plus eine kleine Synonymliste pro Fall,
  - Wertmuster (Typ, Format-Regex wie Datum, PLZ, IBAN, E-Mail),
  - Überlappung der Beispielwerte.
  Gesamtscore → Konfidenz (hoch / mittel / tief).
- Tabelle: Vorschlag des Algorithmus vs. Ihre Antwort vs. Musterlösung. Die Fälle sind so gebaut, dass der
  Algorithmus die einfachen Felder richtig hat, aber **Definitionskonflikt, Aufteilen und heikles Feld** verfehlt
  oder falsch sicher ist.
- **Vorschau-Transformation:** die Beispieldatensätze laufen durch die Musterlösung → Zieltabelle, mit
  Qualitätsregeln (z. B. Pflichtfeld leer, ungültiges Format, Dublette) markiert.
- Kernaussage im Text: «Automatisierung erledigt den Grossteil, die Entscheide bleiben menschlich.» Kurzer Absatz zu
  KI-gestütztem Mapping (gleiche Grenze: Vorschlag ≠ Entscheid).
- Kleine Frage: «Welchem Vorschlag hätten Sie blind vertraut?» (Mehrfachauswahl, Rückmeldung zeigt, welche davon falsch waren).

### Schritt 4 – Der Preis des Mappings (≈ 10 Min.)
- **Änderungsereignis** (fallspezifisch), z. B. ein System führt einen neuen Code ein, ein Feld wird aufgeteilt, eine
  Einheit ändert. Die Vorschau aus Schritt 3 läuft erneut: Datensätze fallen still auf Standardwert/leer,
  Kennzahlen weichen ab. Vorher/Nachher sichtbar.
- Aufgabe A (Einordnung, kein richtig/falsch): **Wer ist zuständig?** Für 3–4 Entscheide je eine Rolle wählen:
  Fachbereich System A · Fachbereich System B · IT/Integration · Data Governance Office / Data Steward ·
  Datenschutz/Compliance · Niemand definiert. Danach Einordnung mit Hinweisen (Data Owner vs. Steward vs. Custodian).
- Aufgabe B: Wer hätte den Bruch bemerkt, und wann? (Auswahl + Einordnung: Monitoring, Datenqualitätsregeln,
  Datenvertrag/Schnittstellenvertrag.)
- Begriff **«Mapping-Schuld»** einführen: jede Übersetzung ist dauerhafte Pflege.

### Schritt 5 – Mappen oder standardisieren? (≈ 10 Min.)
- Vier Optionen mit Vor-/Nachteilen und wer die Verantwortung trägt:
  1. Dauerhaft mappen (Integrationsschicht übersetzt),
  2. Eine Seite standardisiert sich auf die andere,
  3. Gemeinsamer Standard in der Mitte (kanonisches Datenmodell / Branchenstandard, fallspezifisch genannt),
  4. Bewusst nichts tun (Risiko akzeptieren, dokumentieren).
- Entscheidungshilfe: 5–6 Ja/Nein-Fragen (Wie viele Systeme konsumieren die Daten? Wie oft ändern sich Codes?
  Regulatorische Pflicht? Gibt es einen Branchenstandard? Hat jemand die Entscheidungskompetenz für beide Seiten?
  Lebensdauer der Systeme?) → Tendenz mit Begründung, ausdrücklich als Tendenz, nicht als Urteil.
- Teilnehmende wählen ihre Haltung für den Fall und begründen sie in 1–3 Sätzen. Zusatzfrage:
  «Und in Ihrer eigenen Organisation – wer müsste sich bewegen?»

### Erkenntnisse (≈ 5 Min.)
- Oben, hervorgehoben: **«Was war für Sie das Schwierigste an dieser Übung?»** mit Textfeld und Hinweis, dass der
  Dozent diese Frage im Call stellt.
- Darunter automatisch zusammengestellt: gewählter Fall; Ergebnisse (Schritt 1 Zuordnung, Schritt 2 x von y
  richtig + die verfehlten Felder, Schritt 3 welchen falschen Vorschlägen vertraut wurde); Zuständigkeiten aus
  Schritt 4; Haltung und Begründung aus Schritt 5; alle Notizen.
- Buttons: «In Zwischenablage kopieren» (Klartext), «Drucken / als PDF speichern» (Druck-CSS), «Als Textdatei
  herunterladen».
- Unvollständige Schritte werden genannt («Schritt 3 noch nicht bearbeitet»), aber die Zusammenfassung funktioniert
  trotzdem.

## Die fünf Fälle (alle Firmen fiktiv)

| # | Fall | Systeme | Governance-Kern |
|---|---|---|---|
| 1 | **Kundenstamm – Bank, Versicherung, Telko** | CRM Vertrieb ↔ Kernbanken-/Bestandessystem | KYC, nDSG, Haushalt vs. Person, «Wer ist der Kunde?», Golden Record |
| 2 | **Produkt- und Materialstamm – Industrie, Pharma, Lebensmittel** | z. B. nach Übernahme ERP Werk A ↔ ERP Werk B (oder ERP ↔ PIM) | Einheiten, Materialklassen, Chargen-/GxP-Anforderungen, «welcher Stamm ist führend?» |
| 3 | **Gesundheit – Spitex ↔ Krankenversicherer** | Pflegedokumentation/Leistungserfassung ↔ Abrechnung an Versicherer | besonders schützenswerte Daten, Tarif-/Leistungscodes, regulatorische Vorgaben |
| 4 | **Öffentliche Verwaltung – Gemeindefusion** | Register/Fachanwendung Gemeinde A ↔ Gemeinde B | beide halten ihre Lösung für richtig, Archivierungs- und Aufbewahrungspflichten, amtliche Identifikatoren |
| 5 | **KMU – Baufirma mit Immobilienbezug** | Offerttool ↔ Buchhaltungssoftware (+ Excel als drittes System) | kein Data Owner, «der Chef entscheidet», Liegenschafts-IDs (EGID/EWID) bei Verwaltungskunden |

Pro Fall als Datendatei (`src/faelle/NN-name.js`, ein Objekt, gleiche Struktur):
`id, titel, branche, kurz, story, systemA {name, felder[], datensaetze[]}, systemB {…}, matchAufgabe,
zielfelder[] (je: korrekte Quellfelder, Regelart, akzeptierte Alternativen, Begründung, Hinweise für «teilweise»),
wertetabelle {quellwerte, zielwerte, loesung, begruendungen}, synonyme, qualitaetsregeln[], aenderung {beschreibung,
geaenderte Daten, erwarteter Effekt}, zustaendigkeitsentscheide[], standardOption (fallspezifischer Branchenstandard),
notizImpulse[5]`.

## Reihenfolge (von Kevin entschieden)

1. App-Gerüst + **Fall 1 (Kundenstamm)** vollständig → Kevin testet ihn heute Abend von Anfang bis Ende.
2. Danach Fälle 2–5 (Datendateien, gleiche Struktur); Kevin liest sie vor Versand des Links quer.
3. Mechanik-Korrekturen aus Kevins Test fliessen ein, bevor die Fälle 2–5 fertig sind.

## Calls des Assistenten (nach Builder-Check)

- **Prüfen:** beliebig oft möglich. Musterlösung pro Zeile erst nach dem ersten Prüfen, hinter «Lösung zeigen».
  Die Zusammenfassung zählt den **ersten Versuch** (zeigt ehrlich, was schwierig war); gespeichert werden erster
  und letzter Stand.
- **Richtung:** System A ist immer Quelle, System B immer Ziel. Fall 4: Ziel ist die Fachanwendung der grösseren
  Gemeinde B; Schritt 5 stellt genau diese Wahl in Frage. Fall 5: Excel ist Teil der Story (Schattenliste, taucht
  im Änderungsereignis in Schritt 4 auf), kein drittes Datenmodell.

## Was beim Builder liegt

- Konkreter Inhalt jedes Falls (Felder, Datensätze, Codes, Begründungen) – fachlich plausibel, Schweizer Kontext.
  Kevin liest die Fälle vor dem Einsatz quer.
- Genaue Gewichtung des Auto-Mapping-Scores, solange die Lehrwirkung (einfache richtig, heikle falsch) eintritt.
- Layout im Detail, innerhalb der forecasting_demo-Gestaltung.
- Ob die Dateien zusätzlich unter `src/` als Einzelseiten testbar sind.

## Erfolg

- Eine Person ohne Vorwissen über die Seite kommt in 45–60 Minuten ohne Hilfe durch einen Fall.
- Nach Reload ist nichts verloren.
- Die Erkenntnisse-Seite liefert einen kopierbaren Text, mit dem man im Call 1–2 Minuten sprechen kann.
- Live auf GitHub Pages vor dem Unterricht am 2026-12-12.
