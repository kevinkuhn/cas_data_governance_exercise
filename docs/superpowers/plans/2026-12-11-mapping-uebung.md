# Mapping-Übung Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Selbstlern-Web-App (Deutsch) mit 5 Fällen × 5 Schritten zum Mapping zweier Systeme und der Governance-Frage «mappen oder standardisieren?», ausgeliefert als eine `index.html` auf GitHub Pages.

**Architecture:** Reine Logik in `src/engine.js` (testbar mit `node --test`), UI in `src/app.js`, Fälle als Datendateien `src/faelle/NN-*.js`, die sich in `globalThis.FAELLE` eintragen. `src/build.py` fügt CSS + JS inline in `index.html` (Root).

**Tech Stack:** Vanilla JS (ES2020), CSS, Python 3 Standardbibliothek, Node ≥ 18 nur für Tests.

**Spec:** `docs/superpowers/specs/2026-12-11-mapping-uebung-design.md`

## Global Constraints

- Nur Deutsch, Schweizer Hochdeutsch: «ss» statt «ß», Anführungszeichen «…».
- Nur helles Design, kein `prefers-color-scheme`; Tokens aus `../forecasting_demo/src/assets/style.css`.
- Keine Netzwerkaufrufe ausser Google Fonts; Eingaben nur in `localStorage` (`dg-mapping:<fall-id>`, `dg-mapping:fall`).
- Alle Firmen fiktiv. Keine KI-Attribution in Commits.
- Regel-IDs fix: `uebernehmen`, `umwandeln`, `aufteilen`, `zusammenfuehren`, `wertetabelle`, `entscheid`.

## Review Focus

- Reload mitten in Schritt 2 → alle Dropdowns/Notizen wieder da (Test: state round-trip in engine tests via `ladeZustand/speichereZustand` mit Fake-Storage).
- Zusammenfassung bei unvollständigen Schritten → nennt fehlende Schritte, wirft nicht (Test `zusammenfassung` mit leerem Zustand).
- Änderungsereignis mit unbekanntem Code → kein Absturz, Wert fällt still auf Standard und wird markiert (Fall-Integritätstest).
- `localStorage` blockiert (Safari privat) → App läuft ohne Speichern, Hinweis sichtbar (try/catch in `speichereZustand`).
- Fallwechsel → Zustand des anderen Falls bleibt erhalten (Test: zwei Fälle, getrennte Schlüssel).

---

### Task 1: Engine (pure Logik) + Tests

**Files:** Create `src/engine.js`, `tests/engine.test.js`

**Interfaces – Produces (`globalThis.Engine`, auch `module.exports`):**
- `aehnlichkeit(a: string, b: string, synonyme: string[][]): number` – 0..1, Trigramm-Dice auf normalisierten Namen; Synonympaar → 1.
- `muster(wert): 'datum'|'plz'|'email'|'iban'|'telefon'|'zahl'|'code'|'text'|'leer'`
- `autoMapping(fall): {ziel, quelle, score, konfidenz:'hoch'|'mittel'|'tief', regel}[]` – Score = 0.5·Name + 0.3·Muster + 0.2·Wertüberlappung; hoch ≥ 0.7, mittel ≥ 0.45.
- `pruefeMapping(fall, antworten:{[zielId]:{quellen:string[], regel}}): {[zielId]:{status:'richtig'|'teilweise'|'falsch'|'offen', erklaerung}}`
- `pruefeWerte(fall, antworten:{[code]:string}): {[code]:{status, erklaerung}}`
- `pruefeMatches(fall, antworten:{[aId]:string|'keins'}): {[aId]:{status, erklaerung}}`
- `transformiere(fall, datensaetze): {zeilen: object[], verstoesse: {zeile, regel, text}[]}`
- `tendenz(antworten:{[frageId]:'ja'|'nein'}): {option, punkte:{mappen,angleichen,standard,nichts}}`; `TENDENZ_FRAGEN`, `OPTIONEN`.
- `zusammenfassung(fall, zustand): string` (Klartext); `mappingCsv(fall, zustand): string` (Semikolon, UTF-8 BOM).
- `leererZustand(): Zustand`; `ladeZustand(storage, fallId)`, `speichereZustand(storage, fallId, z): boolean`.

- [ ] Tests schreiben: Ähnlichkeit (`plz`~`postleitzahl` via Synonym = 1), Muster (`'01.02.1980'`→datum, `'8001'`→plz), pruefeMapping richtig/teilweise/falsch/entscheid, tendenz-Summe, zusammenfassung mit leerem Zustand enthält «noch nicht bearbeitet», Zustand round-trip und Fallisolation.
- [ ] `node --test tests/` → FAIL, implementieren, → PASS, commit.

### Task 2: Fall 1 Kundenstamm + Integritätstest

**Files:** Create `src/faelle/01-kunden.js`, `tests/faelle.test.js`

Fallobjekt-Struktur (gilt für alle Fälle): `id, nr, titel, branche, kurz, firma, story, systemA{name, beschreibung, felder[{id,name,typ,beispiel,beschreibung}], datensaetze[{_id,…}]}, systemB{…}, matchAufgabe{frage, loesung{aId:bId|'keins'}, erklaerungen{}}, zielfelder[{id, label, quellen[], regel, alternativ[{quellen,regel}], teilweise, erklaerung, transform(rec)}], wertetabelle{quellFeld, zielFeld, quellwerte[{code,label}], zielwerte[], loesung{code:ziel|'entscheid'}, erklaerungen{}}, synonyme[[a,b]], qualitaetsregeln[{id,text,verletzt(zeile)}], aenderung{titel, beschreibung, datensaetze[], wirkung}, zustaendigkeit[{id, entscheid, hinweis}], bemerkt{frage, optionen[{id,text,einordnung}]}, standard{name,text}, notizImpulse[5]`.

- [ ] Integritätstest für jeden Fall in `FAELLE`: alle Quellfeld-IDs existieren; `transformiere` läuft auf Datensätzen und Änderung ohne Fehler; Auto-Mapping trifft ≥ 50 % der `uebernehmen`-Felder und verfehlt mind. ein Feld mit Regel `aufteilen|zusammenfuehren|entscheid`; Änderung erzeugt ≥ 1 Unterschied oder Verstoss; 5 Notizimpulse.
- [ ] Fall 1 schreiben → Test PASS, commit.

### Task 3: UI, Styles, Build

**Files:** Create `src/app.js`, `src/style.css`, `src/build.py`, `.nojekyll`; Output `index.html`

- [ ] Ansichten: Start (Fall-Karten), Schritt 1–5, Erkenntnisse gemäss Spec; Fortschrittsleiste, Zurück/Weiter, Fallwechsel, «Alles zurücksetzen», Notizfeld pro Schritt (Speichern bei `input`), Druck-CSS.
- [ ] `python3 src/build.py` erzeugt `index.html` mit inline CSS/JS; Hash-Navigation `#fall/<id>/<schritt>`.
- [ ] Im Browser (Playwright) Fall 1 durchklicken, Reload-Test, Screenshot prüfen; commit.

### Task 4: Fälle 2–5

**Files:** Create `src/faelle/02-material.js`, `03-gesundheit.js`, `04-gemeinde.js`, `05-kmu.js`

- [ ] Je Fall schreiben, Integritätstest PASS, Build, kurzer Klicktest; commit pro Fall.

### Task 5: Release

- [ ] README (Aufbau, Bearbeiten, Bauen), CHANGELOG `0.1.0`, Tag `v0.1.0`, Push nach Rückfrage, GitHub Pages aktivieren.
