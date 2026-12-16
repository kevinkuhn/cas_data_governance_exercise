/* Theorie «Datenqualität bewerten»: Daten aus den Quellen korrekt übernommen, Bewertungslogik stimmt. */
const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('../src/theorie/inhalt.js');
require('../src/dq/faelle/01-bank.js');

test('BIDQI: jede Zeile hat 30 Stimmen (10 Fachleute × 3) und 10 Merkmale', () => {
  T.AUSWIRKUNGEN.forEach((a) => {
    assert.equal(a.stimmen.length, T.MERKMALE.length, a.label);
    assert.equal(a.stimmen.reduce((s, v) => s + v, 0), 30, a.label);
  });
});

test('BIDQI: elf Auswirkungen, Kostenränge 1–11 je einmal', () => {
  assert.equal(T.AUSWIRKUNGEN.length, 11);
  assert.deepEqual(T.AUSWIRKUNGEN.map((a) => a.rang).sort((x, y) => x - y), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
});

test('BIDQI: wichtigste Merkmale für unzufriedene Kunden sind Genauigkeit und Aktualität', () => {
  const i = T.AUSWIRKUNGEN.findIndex((a) => a.en === 'Customer dissatisfaction');
  const top = T.wichtigsteMerkmale(i, 2).map((x) => x.merkmal.id).sort();
  assert.deepEqual(top, ['accuracy', 'timeliness']);
});

test('Selbstcheck-Fragen: richtige Antwort existiert, Bewertung stimmt', () => {
  Object.entries(T.FRAGEN).forEach(([id, f]) => {
    assert.ok(f.optionen.some((o) => o.id === f.richtig), id);
    assert.equal(T.bewerteFrage(id, f.richtig).status, 'richtig');
    assert.equal(T.bewerteFrage(id, f.optionen.find((o) => o.id !== f.richtig).id).status, 'falsch');
    assert.equal(T.bewerteFrage(id, '').status, 'offen');
  });
});

test('Testarten: jede Regel gibt es im Bank-Fall, und alle Regeln des Falls sind eingeordnet', () => {
  const bank = globalThis.DQ_FAELLE.find((f) => f.id === 'bank');
  const ids = bank.regeln.map((r) => r.id).sort();
  assert.deepEqual(T.REGEL_TESTARTEN.map((r) => r.regel).sort(), ids);
  const arten = T.TESTARTEN.map((t) => t.id);
  T.REGEL_TESTARTEN.forEach((r) => {
    assert.ok(arten.includes(r.richtig), r.regel);
    r.vertretbar.forEach((v) => assert.ok(arten.includes(v) && v !== r.richtig, r.regel));
  });
  // Jede Testart kommt vor, sonst lehrt die Übung nichts.
  arten.forEach((a) => assert.ok(T.REGEL_TESTARTEN.some((r) => r.richtig === a), a));
});

test('Testarten: Bewertung zählt richtige und vertretbare Antworten', () => {
  const antworten = {};
  T.REGEL_TESTARTEN.forEach((r, i) => { antworten[i] = r.richtig; });
  let r = T.bewerteTestarten(antworten);
  assert.equal(r.gut, T.REGEL_TESTARTEN.length);
  const plz = T.REGEL_TESTARTEN.findIndex((x) => x.regel === 'r_plz');
  r = T.bewerteTestarten({ [plz]: 'individuell' });
  assert.equal(r.zeilen[plz].status, 'teilweise');
  assert.equal(r.beantwortet, 1);
  r = T.bewerteTestarten({ [plz]: 'inhalt' });
  assert.equal(r.zeilen[plz].status, 'falsch');
  assert.equal(r.gut, 0);
});

test('TDQM: Zuordnung bewertet passt / vertretbar / eher nicht', () => {
  const r = T.bewerteTdqm({ 0: 'define', 1: 'analyze', 2: 'define' });
  assert.deepEqual(r.slice(0, 4).map((x) => x.status), ['richtig', 'teilweise', 'falsch', 'offen']);
});

test('Reifegrad: Stufen bauen aufeinander auf', () => {
  assert.deepEqual(T.reifestufe([]), { stufe: 1, hoeher: false });
  assert.deepEqual(T.reifestufe([true]), { stufe: 2, hoeher: false });
  assert.deepEqual(T.reifestufe([true, true, true]), { stufe: 3, hoeher: false });
  assert.deepEqual(T.reifestufe([true, true, true, true, true, true]), { stufe: 5, hoeher: false });
  // Monitoring ohne dokumentierte Regeln trägt noch nicht
  assert.deepEqual(T.reifestufe([true, false, true, true]), { stufe: 2, hoeher: true });
});

test('Zustand: laden ohne Speicher und mit kaputtem Inhalt ergibt leeren Zustand', () => {
  assert.deepEqual(T.ladeZustand(null), T.leererZustand());
  assert.deepEqual(T.ladeZustand({ getItem: () => '{kaputt' }), T.leererZustand());
  const mem = {}; const store = { getItem: (k) => mem[k] || null, setItem: (k, v) => { mem[k] = v; } };
  const z = T.leererZustand(); z.reife = [true];
  T.speichereZustand(store, z);
  assert.deepEqual(T.ladeZustand(store).reife, [true]);
});
