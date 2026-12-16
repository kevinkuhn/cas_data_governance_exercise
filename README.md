# Data-Governance-Übungen

Selbstlern-Übungen für den CAS Data Governance (HSLU), eine Seite mit Übungsauswahl:

- **Übung 1 – Datenqualität: vom Aufräumen zur Datenhygiene.** Mängel finden, mit sechs Dimensionen messen, bereinigen
  (inkl. Fallstricke), einordnen, wo bereinigt wird (Excel bis Quellsystem, Agentic Workflows), und in einer
  12-Monats-Simulation sehen, warum Massnahmen an der Quelle wirken. Neun Fälle, gleiche fiktive Firmen wie Übung 2.
- **Übung 2 – Data Catalogue Mapping: Zwei Systeme, ein Mapping.**
- **Theorie – Datenqualität bewerten: fünf Frameworks im Überblick.** DAMA DMBOK, TDQM, Reifegradmodelle (DQMM),
  BIDQI (Spruit & van der Linden 2019) und die Testarten nach Günther et al. (2019): welche Frage jedes Framework
  beantwortet, mit Bezug zu Übung 1, Selbstchecks und einer interaktiven BIDQI-Matrix. Route `#theorie`,
  Abschnitte direkt per `#theorie/<abschnitt>`.

Zu Übung 2: Teilnehmende bauen ein Mapping zwischen zwei Systemen mit
unterschiedlichen Feldern, Formaten und Codes – und merken dabei, dass die schwierigen Fragen Governance-Fragen sind
(Bedeutung, Zuständigkeit, Datenschutz, «mappen oder standardisieren?»).

Live-Site (GitHub Pages): https://kevinkuhn.github.io/cas_data_governance_exercise/

- 45–60 Minuten, allein, ohne Dozent. Sofortige Rückmeldung bei jeder Aufgabe.
- Neun Fälle zur Auswahl: Kundenstamm (Bank), Produkt- und Materialstamm (Industrie/Pharma/Lebensmittel),
  Spitex und Krankenversicherer, Gemeindefusion, Baufirma (KMU), Telekom, Versicherung, Immobilien, Forschung und Archiv.
- Fünf Schritte: Ausgangslage → von Hand mappen → automatisch mappen → der Preis des Mappings → mappen oder standardisieren?
- «Meine Erkenntnisse» fasst Ergebnisse und Notizen zusammen (kopieren, drucken, herunterladen) – mit der Frage für den
  Call: «Was hat Sie am meisten überrascht?»
- Eingaben bleiben im Browser (`localStorage`). Kein Server, keine Datensammlung. Alle Firmen und Personen sind fiktiv.

Gleiche Gestaltung wie das Schwesterprojekt [Forecasting verstehen](https://kevinkuhn.github.io/forecasting_demo/).

## Aufbau

- `index.html` – die ganze Übung als eine Datei (erzeugt; GitHub Pages und Offline-Version zugleich).
- `src/dq/` – Übung Datenqualität: `engine.js` (Logik), `app.js` (Oberfläche), `faelle/` (ein Fall pro Datei).
- `src/theorie/` – Theorieteil: `inhalt.js` (Daten aus den Quellen und Bewertungslogik), `app.js` (Oberfläche).
- `src/engine.js` – Mapping: reine Logik: Prüfen, Auto-Mapping, Transformation, Zusammenfassung, Speichern.
- `src/app.js` – Oberfläche (Vanilla JS, kein Framework).
- `src/style.css` – Gestaltung, nur helles Design.
- `src/faelle/NN-*.js` – ein Fall pro Datei, gleiche Struktur (siehe `01-kunden.js`).
- `tests/` – je Übung ein Logik- und ein Fall-Integritätstest (`engine`, `faelle`, `dq-engine`, `dq-faelle`), dazu `theorie` (Quellendaten und Bewertung).
- `docs/superpowers/` – Design und Umsetzungsplan.

## Bearbeiten und bauen

    node --test tests/          # Node 18 oder neuer
    python3 src/build.py        # schreibt index.html

Danach committen und pushen; GitHub Pages aktualisiert sich innert ein, zwei Minuten.

Ein neuer Fall: Datei in `src/faelle/` nach dem Muster von `01-kunden.js` anlegen, in `GEPLANT` in `src/app.js` eintragen,
Tests laufen lassen. Der Integritätstest prüft u. a., dass das Auto-Mapping die einfachen Felder trifft und die
governance-relevanten (Aufteilen, Definitionskonflikt, heikles Feld) verfehlt – das ist die Kernbotschaft der Übung.
