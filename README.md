# Zwei Systeme, ein Mapping

Selbstlern-Übung für den CAS Data Governance (HSLU): Teilnehmende bauen ein Mapping zwischen zwei Systemen mit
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
- `src/engine.js` – reine Logik: Prüfen, Auto-Mapping, Transformation, Zusammenfassung, Speichern.
- `src/app.js` – Oberfläche (Vanilla JS, kein Framework).
- `src/style.css` – Gestaltung, nur helles Design.
- `src/faelle/NN-*.js` – ein Fall pro Datei, gleiche Struktur (siehe `01-kunden.js`).
- `tests/` – `engine.test.js` (Logik) und `faelle.test.js` (Struktur und Lehrwirkung jedes Falls).
- `docs/superpowers/` – Design und Umsetzungsplan.

## Bearbeiten und bauen

    node --test tests/          # Node 18 oder neuer
    python3 src/build.py        # schreibt index.html

Danach committen und pushen; GitHub Pages aktualisiert sich innert ein, zwei Minuten.

Ein neuer Fall: Datei in `src/faelle/` nach dem Muster von `01-kunden.js` anlegen, in `GEPLANT` in `src/app.js` eintragen,
Tests laufen lassen. Der Integritätstest prüft u. a., dass das Auto-Mapping die einfachen Felder trifft und die
governance-relevanten (Aufteilen, Definitionskonflikt, heikles Feld) verfehlt – das ist die Kernbotschaft der Übung.
