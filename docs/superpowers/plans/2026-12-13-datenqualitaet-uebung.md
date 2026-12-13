# Datenqualitäts-Übung Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Übungsauswahl plus neue Übung «Datenqualität» (9 Fälle × 5 Schritte) in derselben `index.html`, ohne die Mapping-Übung oder ihre Links zu brechen.

**Architecture:** Reine DQ-Logik in `src/dq/engine.js` (`globalThis.DQEngine`), Fälle in `src/dq/faelle/NN-*.js` (`globalThis.DQ_FAELLE`), Oberfläche in `src/dq/app.js` (`window.DQApp`, nutzt zur Laufzeit `window.Shell`). `src/app.js` bleibt Router und stellt `window.Shell` bereit (esc, badge, toast, download, kopiere, store, rerender, link-Helfer). Build-Reihenfolge: engine, faelle, dq/engine, dq/faelle, dq/app, app.

**Tech Stack:** Vanilla JS, CSS, Python 3 (Build), Node ≥ 18 (`node --test`).

**Spec:** `docs/superpowers/specs/2026-12-13-datenqualitaet-uebung-design.md`

## Global Constraints

- Deutsch, Schweizer Hochdeutsch («ss», «…»), Anrede «Sie». Alle Firmen fiktiv, gleiche Firmen wie Mapping.
- Nur helles Design, `noindex` bleibt. Keine Netzwerkaufrufe ausser Fonts.
- Routen: `''` Übungsauswahl · `#mapping` Mapping-Fallauswahl · `#f/<id>/<n|e>` unverändert · `#qualitaet` DQ-Fallauswahl · `#q/<id>/<n|e>`.
- Speicher: `dg-qualitaet:<id>`; `dg-mapping:*` unverändert.
- Dimensionen-IDs: `vollstaendigkeit, gueltigkeit, eindeutigkeit, konsistenz, aktualitaet, genauigkeit`.
- Leiter-IDs: `excel, makro, skript, pipeline, dwh, quelle` + quer `agent`. Budget Schritt 5: 10 Punkte.

## Review Focus

- Alter Link `#f/kunden/2` öffnet weiterhin Mapping Schritt 2 mit gespeicherten Eingaben (Browser-Test).
- Bereinigungsoperationen verändern die Falldaten nicht dauerhaft (Deep Copy; Test: zweimal `bereinige` liefert gleiches Ergebnis).
- Löschen/Zusammenführen entfernt Zeilen, auf die Mängel verweisen → Zählung «behoben/Schaden» wirft nicht (Test).
- Zusammenfassung mit leerem Zustand nennt fehlende Schritte (Test).
- Simulation: alle Massnahmenkombinationen liefern Werte in [0,1], Budget wird erzwungen (Test).

---

### Task 1: DQ-Engine + Tests
**Files:** `src/dq/engine.js`, `tests/dq-engine.test.js`
**Produces (`DQEngine`):** `DIMENSIONEN, SCHRITTE, LEITER, MASSNAHMEN, BUDGET, dimLabel(id)`,
`pruefeMarkierungen(fall, keys:string[]) → {gefunden:id[], verpasst:id[], fehlalarme:key[]}` (key = `"<zeilenId>:<feld>"`),
`pruefeDimensionen(fall, {mangelId:dim}) → {id:{status, erklaerung}}`,
`auswerten(fall, regelIds, zeilen?) → {regeln:[{id,ok,total,verletzt[]}], dim:{id:{ok,total,score}}, gesamt:{ok,total,score}, felder:{feld:{ok,total,score}}}`,
`unentdeckt(fall, regelIds) → mangelId[]`,
`bereinige(fall, opIds) → {zeilen, geaendert:Set("id:feld"), entfernt:id[], behoben:mangelId[], schaeden:[{op,text}]}`,
`pruefeLeiter(fall, {situationId:leiterId}) → {id:{status:'ideal'|'akzeptabel'|'weit'|'offen', erklaerung}}`,
`simuliere(fall, massnahmenIds) → {nurBereinigung:number[13], ihre:number[13]}`, `kosten(ids)`,
`leererZustand(), ladeZustand(storage,id), speichereZustand(storage,id,z), zusammenfassung(fall,z)`.
- [ ] Tests (Markierung, Dimension, Auswertung, Bereinigung ohne Mutation, Leiter, Simulationslehre, Zusammenfassung leer) → FAIL → implementieren → PASS → commit.

### Task 2: DQ-Fall 1 (Bank Rosenau) + Integritätstest
**Files:** `src/dq/faelle/01-bank.js`, `tests/dq-faelle.test.js`
Integrität: Felder/Zeilen existieren; ≥1 Mangel `regelErkennbar:false` und von keiner Regel gefunden; alle anderen von vollem Katalog gefunden; Gesamtscore ≥ Score kritischer Felder + 3 Punkte; ≥2 Fallstrick-Operationen erhöhen den Score und haben Schaden; ≥1 gute Operation; Leiter-IDs gültig; Simulationslehre mit Fallparametern.
- [ ] Test → Fall schreiben → PASS → commit.

### Task 3: Übungsauswahl, Router, DQ-Oberfläche, Build
**Files:** `src/app.js` (Router, Shell, Hub, Links auf `#mapping`), `src/dq/app.js`, `src/style.css`, `src/build.py`
- [ ] Hub, `#qualitaet`-Fallauswahl (Fälle 2–9 «folgt in Kürze»), Schritte 1–5 + Erkenntnisse gemäss Spec, SVG-Linien­diagramm Schritt 5.
- [ ] Build, Browser-Durchklick DQ-Fall 1, Regression Mapping (`#f/kunden/2`), commit, Push (Ausrollen wie Mapping).

### Task 4: DQ-Fälle 2–9 (parallel, je eine Datei, Integritätstest) · Task 5: README, CHANGELOG 0.4.0, Tag, Push.
