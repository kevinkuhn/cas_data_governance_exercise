# Design: Übung 1 «Datenqualität: vom Aufräumen zur Datenhygiene» (CAS Data Governance, HSLU)

Stand: 2026-12-13 · Ergänzt die bestehende Mapping-Übung (siehe `2026-12-11-mapping-uebung-design.md`)

## Absicht und Warum

Feedback der Klasse nach dem ersten Einsatz: Die branchenbezogenen Selbstlern-Übungen kamen sehr gut an (praxisnah,
greifbar, Branche wählbar, Zeit zum Selbstversuch). Gefehlt hat **Datenqualität**: Mehrere erwarteten es als
Hauptthema, eine Person vermisste explizit «wie man das bewertet». Gleichzeitig: Themensprünge waren anstrengend,
einige fühlten sich überfordert («weniger wäre mehr»).

Die neue Übung soll zeigen:
1. Datenqualität lässt sich **messen**, nicht nur fühlen – mit wenigen, klar erklärten Dimensionen.
2. Bereinigen hilft kurzfristig, hat aber **Fallstricke**, und manches lässt sich gar nicht bereinigen.
3. Dauerhafte Qualität entsteht durch **Datenhygiene an der Quelle**: Regeln bei der Erfassung, ein Owner, Messung
   über die Zeit – statt immer wieder hinterherzuputzen.
4. Nebenbei: **wo** Bereinigung typischerweise passiert (Excel bis Quellsystem) und warum näher an der Quelle besser ist.

## Rahmen

- Selbststudium, 45–60 Minuten, remote, ohne Dozent. Einsatz bei der nächsten Session bzw. mit der nächsten Kohorte.
- **Muss allein funktionieren** (neue Kohorte kennt die Mapping-Übung nicht). Gleiche fiktive Firmen wie in der
  Mapping-Übung – wer sie kennt, hat einen Bonus, nötig ist es nicht.
- Kein gemeinsames Vokabular voraussetzen: Die Übung bringt ihr eigenes mit und erwähnt, dass Frameworks (DAMA DMBOK,
  ISO 8000) es leicht anders schneiden.
- Sprache: Deutsch (Schweizer Hochdeutsch, «ss», «…»), Anrede «Sie» wie in der Mapping-Übung.
- Gleiche Gestaltung und Mechanik wie die Mapping-Übung: sofortige Rückmeldung, Notizen pro Schritt,
  «Meine Erkenntnisse» mit der Schlussfrage **«Was hat Sie an dieser Übung am meisten überrascht?»**

## Ziele

- Eintrittsseite mit Übungsauswahl: **Übung 1 – Datenqualität**, **Übung 2 – Data Catalogue Mapping** (die bestehende
  Übung). Weitere Übungen sollen später ohne Umbau dazukommen können.
- Übung 1 mit **neun Fällen** (gleiche Branchen und fiktiven Firmen wie die Mapping-Übung) und **fünf Schritten**.
- Ein roter Faden ohne Themensprünge: finden → messen → bereinigen → wo bereinigen → Hygiene.

## Nicht-Ziele

- Kein Backend, keine Datensammlung, kein Login. Kein echter KI-Aufruf.
- Keine echte Werkzeug-Schulung (kein Excel-, SQL- oder Airflow-Tutorial); die Werkzeuge werden eingeordnet, nicht bedient.
- Keine statistische Profiling-Tiefe (Verteilungen, Ausreisser-Statistik).
- Keine Umbenennung oder inhaltliche Änderung der Mapping-Übung ausser der Einbettung in die Übungsauswahl.

## Anti-Ziele

- Ein Sammelsurium von DQ-Themen, das wieder überfordert. Jeder Schritt baut auf dem Datensatz aus Schritt 1 auf.
- Ein DQ-Score, der als Wahrheit dasteht. Die Übung muss zeigen, dass ein Score täuschen kann.
- Bereinigung als Happy End. Die Übung muss zeigen, dass Bereinigung ohne Ursachenbehebung verpufft.
- Bestehende Links (`…/#f/kunden/2`) oder gespeicherte Eingaben der Mapping-Übung gehen kaputt.
- Echte Firmennamen; fachlich falsche Aussagen.

## Ansätze (entschieden)

- **A – Ein Repo, eigene Seite pro Übung** (`/mapping/`, `/datenqualitaet/`): sauber getrennt, aber Umleitung für alte
  Links nötig.
- **B – Ein Repo, beide Übungen in einer Seite:** am wenigsten Aufwand, alte Links und Speicherstände bleiben
  unverändert, eine Offline-Datei. Nachteil: Datei und App-Logik wachsen mit jeder Übung. **Gewählt von Kevin.**
- **C – Eigenes Repo pro Übung:** zwei URLs, doppelter Code, Übungsauswahl hätte keinen natürlichen Ort. Verworfen.

## Technik (Variante B)

- Weiterhin **eine** `index.html`, gebaut von `src/build.py`, Vanilla JS, keine Abhängigkeiten.
- **Routen** (Hash):
  - `#` bzw. leer → **Übungsauswahl** (neu).
  - `#mapping` → Fallauswahl der Mapping-Übung (bisher die Startseite).
  - `#f/<fall>/<schritt>` → Mapping-Übung, **unverändert** (alte Links funktionieren).
  - `#qualitaet` → Fallauswahl der DQ-Übung; `#q/<fall>/<schritt>` mit Schritt 1–5 oder `e` → DQ-Übung.
- **Dateien:** Gemeinsames (Routing, Kopfzeile, Speichern, Notizen, Kopieren/Download, Toast) wird aus `src/app.js` in
  `src/shell.js` herausgelöst, soweit nötig. Mapping bleibt in `src/engine.js` / `src/app.js` / `src/faelle/`.
  Neu: `src/dq/engine.js` (reine Logik, testbar mit `node --test`), `src/dq/app.js` (Oberfläche),
  `src/dq/faelle/NN-*.js` (ein Fall pro Datei, registriert in `globalThis.DQ_FAELLE`).
- **Speichern:** `localStorage`-Schlüssel `dg-qualitaet:<fall-id>`; bestehende Schlüssel `dg-mapping:*` unverändert.
- Kopfzeile: Titel verlinkt auf die Übungsauswahl; Schrittleiste je nach Übung.
- Tests: `tests/dq-engine.test.js` und `tests/dq-faelle.test.js` (Struktur und Lehrwirkung, analog Mapping).
- Nur helles Design; `noindex` bleibt.

## Aufbau der Übung (pro Fall gleich)

Ein Fall = ein **Datensatz** der fiktiven Firma: eine Tabelle mit 12–15 Zeilen und 7–9 Spalten (z. B. Kundenstamm der
Bank Rosenau, Materialstamm Talgrund, Leistungen Spitex Lärchenhof …), mit 8–10 **eingebauten Mängeln**.

### Die sechs Dimensionen (in der Übung erklärt, wo sie gebraucht werden)

Vollständigkeit · Gültigkeit · Eindeutigkeit · Konsistenz · Aktualität · Genauigkeit – je ein Satz Definition und ein
Beispiel aus dem Fall. Hinweis: Frameworks zählen und benennen leicht anders.

### Schritt 1 – Datenbestand ansehen (≈ 8 Min.)
- Kurze Story: Wer erfasst diese Daten, wofür werden sie gebraucht, wer klagt gerade über die Qualität.
- Aufgabe A: **Verdächtige Zellen anklicken** (markieren). «Auflösen» zeigt die eingebauten Mängel: gefunden x von y,
  plus «falscher Alarm»-Hinweis für markierte, aber korrekte Zellen.
- Aufgabe B: Jedem Mangel eine **Dimension** zuordnen (Dropdown), sofortige Rückmeldung mit Erklärung.
  Mindestens ein Mangel ist **Genauigkeit** (plausibel, aber falsch – z. B. falsches Geburtsdatum), der nur mit Wissen
  über die Realität erkennbar ist (der Fall liefert diesen Hinweis in der Story oder einer Zusatzinfo).

### Schritt 2 – Messen (≈ 10 Min.)
- **Regelkatalog** (≈ 8 Regeln pro Fall), jede mit Feld und Dimension, z. B. «E-Mail hat gültiges Format»,
  «PLZ ist 4-stellig und existiert», «Keine zwei Einträge mit gleicher AHV-Nr.».
- Teilnehmende aktivieren Regeln und markieren **kritische Felder**. Ergebnis: Score pro Dimension und gesamt.
- Eingebaute Fallstricke, die die Übung explizit auflöst:
  1. **Gesamtscore täuscht:** z. B. 94 % gesamt, aber das kritische Feld liegt bei 60 %.
  2. **Genauigkeit ist mit Regeln nicht messbar:** Ein Mangel aus Schritt 1 bleibt bei allen Regeln unentdeckt.
  3. **Man misst, was leicht zu messen ist**, nicht was für den Zweck zählt.
- Aufgabe: «Welcher Mangel aus Schritt 1 wird von keiner Regel gefunden?» und «Welche Kennzahl würden Sie dem
  Management zeigen?» (Einordnung, kein richtig/falsch bei der zweiten Frage).

### Schritt 3 – Bereinigen (≈ 12 Min.)
- **Bereinigungsoperationen** (≈ 6 pro Fall), einzeln an-/abschaltbar, Datentabelle und Scores aktualisieren sich live.
  Typisch, je fallspezifisch formuliert:
  - Standardisieren (z. B. Telefon, Schreibweisen) – gut.
  - Mit Referenzdaten abgleichen (z. B. PLZ-Verzeichnis, Codeliste) – gut.
  - Dubletten automatisch zusammenführen (nach Name) – **Fallstrick:** führt zwei verschiedene Personen/Objekte zusammen.
  - Lücken mit Platzhalter füllen («unbekannt», 01.01.1900) – **Fallstrick:** Vollständigkeit steigt, Daten werden schlechter.
  - Ungültige Datensätze löschen – **Fallstrick:** Score steigt, Datensätze fehlen (z. B. ein echter Kunde).
  - Rückfrage bei der erfassenden Stelle / manuell korrigieren – gut, aber teuer (Aufwand wird angezeigt).
- Rückmeldung pro Operation (gut / Fallstrick, mit Begründung). Hinweis, dass der Score die Fallstricke belohnt.
- **Grundsätze**-Box: Original nicht überschreiben · jede Änderung dokumentieren (Lineage) · Regeln statt Handarbeit ·
  Platzhalter sind keine Daten · im Zweifel zurück an die Quelle.

### Schritt 4 – Wo wird bereinigt? (≈ 8 Min.)
- **Werkzeugleiter** von «weit weg von der Quelle» bis «an der Quelle»:
  Excel von Hand → Makro (VBA) / Power Query → Skript / Jupyter Notebook → ETL-/ELT-Pipeline (z. B. mit Airflow geplant)
  → Data Warehouse (Tests und Kennzahlen) → Quellsystem (Prüfung bei der Erfassung).
  Quer dazu: **Agentic Workflow** (KI-Agent schlägt Korrekturen vor; braucht Freigabe und Protokoll).
- Pro Sprosse drei Merkmale: **wiederholbar? sichtbar/nachvollziehbar? wer ist zuständig?**
- Aufgabe: 4 fallspezifische Situationen (z. B. «Telefonnummern vereinheitlichen», «Dubletten verhindern») der
  Sprosse zuordnen, wo sie **idealerweise** gelöst werden. Einordnung mit «akzeptabel / ideal»; mehrere Antworten
  können vertretbar sein.

### Schritt 5 – Datenhygiene (≈ 10 Min.)
- Kurz: **Ursachen** der Mängel aus Schritt 1 an der Quelle (Freitext statt Auswahl, kein Pflichtfeld, Import aus
  Excel, zwei Erfassungsstellen, niemand zuständig …), pro Fall konkret.
- **Simulation über 12 Monate:** Linie «nur einmalige Bereinigung» (springt hoch, sinkt wieder, weil laufend neue
  Mängel entstehen) vs. «Ihre Massnahmen».
- Massnahmen mit Kostenpunkten, **Budget begrenzt** (z. B. 10 Punkte): Eingabeprüfung/Pflichtfeld, Auswahlliste statt
  Freitext, Dublettenprüfung bei der Erfassung, Data Owner benennen, DQ-Kennzahl mit Schwellenwert und Alarm,
  Schulung der Erfassenden, periodische Bereinigung, Datenvertrag mit Lieferant/Schnittstelle. Fallspezifische
  Bezeichnungen erlaubt; Wirkungen modellhaft (neue Mängel pro Monat sinken, Entdeckungs-/Behebungsrate steigt).
- Lehrwirkung: Massnahmen an der Quelle + Owner + Monitoring halten die Kurve oben; periodische Bereinigung erzeugt
  ein Sägezahnmuster; Monitoring ohne Owner entdeckt, behebt aber nicht.
- Abschluss: Haltung «Wer müsste sich bei Ihnen bewegen, damit Sie nicht mehr hinterherputzen?» (Freitext).

### Meine Erkenntnisse (≈ 5 Min.)
- Oben: «Was hat Sie an dieser Übung am meisten überrascht?»
- Darunter: Fall, gefundene Mängel, Dimensionen richtig, gewählte Regeln und Score, gewählte Operationen inkl.
  Fallstricke, Werkzeug-Zuordnungen, gewählte Hygiene-Massnahmen und Score nach 12 Monaten, alle Notizen.
- Kopieren, Drucken/PDF, Textdatei.

## Die neun Fälle (gleiche fiktive Firmen wie in der Mapping-Übung)

| # | Fall | Datensatz (Vorschlag) |
|---|---|---|
| 1 | Bank Rosenau AG | Kundenstamm (Partner) |
| 2 | Talgrund Gruppe AG | Materialstamm |
| 3 | Spitex Lärchenhof | Klientenstamm / Leistungserfassung |
| 4 | Gemeinde Brunnwil | Einwohnerregister |
| 5 | Hagmatt Bau AG | Debitoren / Offerten |
| 6 | Alvra Telecom AG | Abonnemente |
| 7 | Brückenstein Versicherungen AG | Schadenfälle |
| 8 | Sonnhalde Immobilien AG | Mietobjekte |
| 9 | Hochschule Lindenberg | Archivmetadaten |

Fallobjekt (Vorschlag für den Builder): `id, nr, titel, branche, firma, kurz, story, datensatz {name, felder[], zeilen[]},
maengel[{id, zeile, feld, dimension, erklaerung, regelErkennbar}], regeln[{id, feld, dimension, text, pruefe(zeile, alle)}],
kritischeFelder[], operationen[{id, text, art:'gut'|'fallstrick', wirkung(zeilen)→zeilen, begruendung, aufwand}],
leiterSituationen[{id, text, ideal, akzeptabel[], erklaerung}], ursachen[{mangelIds, ursache, massnahme}],
massnahmen (generisch + fallspezifische Labels), notizImpulse[5]`.

## Reihenfolge

1. Übungsauswahl + Routing + DQ-Engine + **Fall 1 (Bank)** vollständig → Kevin testet.
2. Fälle 2–9 (parallel schreibbar, gleicher Integritätstest).
3. Release, Push.

## Calls des Assistenten (nach Builder-Check)

- **Regeln und kritische Felder (Schritt 2):** Teilnehmende wählen frei. Der Fall definiert zusätzlich das fachlich
  kritische Feld (`kritischeFelder[]`) als Lösungsschlüssel: Nach «Auswerten» zeigt die Übung immer **beide** Sichten –
  «Ihre Auswahl» und «alle Regeln, fachlich kritische Felder» – samt Rückmeldung («Sie haben X markiert; für den Zweck
  zählt Y»). So tritt die Lehrwirkung (Gesamtscore täuscht, Genauigkeit nicht messbar) unabhängig von der Wahl ein.
- **Schritt 3** rechnet immer auf den **Originaldaten** mit dem **vollen Regelkatalog**, damit sichtbar bleibt, dass
  der Score die Fallstricke belohnt.
- **Schritt 5** startet mit festen, fallspezifischen Ausgangswerten (vorhersagbar, testbar). Der Score der Teilnehmenden
  aus Schritt 3 erscheint nur als Referenzmarke.
- **Ausrollen wie beim Mapping:** Übungsauswahl und DQ-Fall 1 gehen live; die DQ-Fälle 2–9 erscheinen bis dahin als
  «folgt in Kürze». Die Mapping-Übung bleibt voll nutzbar.
- **Name der Gesamtseite:** «Data-Governance-Übungen» (Kopfzeile, `<title>`, README). Die Übungen behalten ihre Titel:
  «Datenqualität: vom Aufräumen zur Datenhygiene» und «Data Catalogue Mapping: Zwei Systeme, ein Mapping».
  Version **0.4.0** (neue Funktion, nichts Bestehendes bricht).

## Was beim Builder liegt

- Konkreter Inhalt jedes Falls (fachlich plausibel, Schweizer Kontext, fiktiv).
- Genaues Simulationsmodell in Schritt 5, solange die Lehrwirkung eintritt (Test sichert sie).
- Wie viel aus `app.js` in `shell.js` wandert.
- Layout im Detail innerhalb der bestehenden Gestaltung.

## Erfolg

- Eine Person ohne DQ-Vorwissen kommt in 45–60 Minuten allein durch einen Fall.
- Nach der Übung kann sie die sechs Dimensionen an einem eigenen Beispiel erklären, mindestens zwei Bereinigungs-
  Fallstricke nennen und begründen, warum Massnahmen an der Quelle wirksamer sind.
- Alle bisherigen Mapping-Links und Speicherstände funktionieren weiter.
