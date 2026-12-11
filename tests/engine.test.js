const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/engine.js');

const fall = {
  id: 't',
  synonyme: [['plz', 'postleitzahl']],
  systemA: {
    felder: [
      { id: 'vorname', name: 'Vorname' }, { id: 'name', name: 'Name' },
      { id: 'plz', name: 'PLZ' }, { id: 'notiz', name: 'Notiz' }, { id: 'status', name: 'Status' },
    ],
    datensaetze: [
      { _id: 'A1', vorname: 'Anna', name: 'Muster', plz: '8001', notiz: 'krank', status: 'A' },
      { _id: 'A2', vorname: 'Beat', name: '', plz: '30', notiz: '', status: 'Z' },
    ],
  },
  systemB: {
    felder: [{ id: 'name_voll', name: 'Name' }, { id: 'postleitzahl', name: 'Postleitzahl' }, { id: 'stat', name: 'Status' }],
    datensaetze: [{ _id: 'B1', name_voll: 'Anna Muster', postleitzahl: '8001', stat: 'aktiv' }],
  },
  matchAufgabe: { loesung: { A1: 'B1', A2: 'keins' }, erklaerungen: { A1: 'gleich', A2: 'fehlt' } },
  zielfelder: [
    { id: 'name_voll', label: 'Name', quellen: ['vorname', 'name'], regel: 'zusammenfuehren', alternativ: [], teilweise: 'beide', erklaerung: 'zus.',
      transform: (r) => [r.vorname, r.name].filter(Boolean).join(' ') },
    { id: 'postleitzahl', label: 'PLZ', quellen: ['plz'], regel: 'uebernehmen', alternativ: [{ quellen: ['plz'], regel: 'umwandeln' }], erklaerung: '1:1',
      transform: (r) => r.plz },
    { id: 'bemerkung', label: 'Bemerkung', quellen: ['notiz'], regel: 'entscheid', alternativ: [], erklaerung: 'heikel', transform: null },
    { id: 'stat', label: 'Status', quellen: ['status'], regel: 'wertetabelle', alternativ: [], erklaerung: 'codes',
      transform: (r) => ({ A: 'aktiv' })[r.status] || 'aktiv' },
  ],
  wertetabelle: { quellwerte: [{ code: 'A' }, { code: 'Z' }], zielwerte: ['aktiv'], loesung: { A: 'aktiv', Z: 'entscheid' }, erklaerungen: { A: 'a', Z: 'z' } },
  qualitaetsregeln: [{ id: 'plz', text: 'PLZ 4-stellig', verletzt: (z) => !/^\d{4}$/.test(z.postleitzahl || '') }],
};

test('aehnlichkeit: Synonym und Normalisierung', () => {
  assert.equal(E.aehnlichkeit('PLZ', 'Postleitzahl', fall.synonyme), 1);
  assert.equal(E.aehnlichkeit('Kunden_Nr', 'kundennr', []), 1);
  assert.ok(E.aehnlichkeit('Vorname', 'Ort', []) < 0.2);
});

test('muster erkennt Formate', () => {
  assert.equal(E.muster('01.02.1980'), 'datum');
  assert.equal(E.muster('1980-02-01'), 'datum');
  assert.equal(E.muster('8001'), 'plz');
  assert.equal(E.muster('a@b.ch'), 'email');
  assert.equal(E.muster('CH93 0076 2011 6238 5295 7'), 'iban');
  assert.equal(E.muster('+41 44 123 45 67'), 'telefon');
  assert.equal(E.muster(''), 'leer');
  assert.equal(E.muster('Bahnhofstrasse 1'), 'text');
});

test('autoMapping liefert pro Zielfeld einen Vorschlag', () => {
  const v = E.autoMapping(fall);
  assert.equal(v.length, 4);
  const plz = v.find((x) => x.ziel === 'postleitzahl');
  assert.equal(plz.quelle, 'plz');
  assert.equal(plz.konfidenz, 'hoch');
  assert.ok(['hoch', 'mittel', 'tief'].includes(v[0].konfidenz));
});

test('pruefeMapping: richtig, teilweise, falsch, offen, entscheid', () => {
  const r = E.pruefeMapping(fall, {
    name_voll: { quellen: ['vorname'], regel: 'zusammenfuehren' },
    postleitzahl: { quellen: ['plz'], regel: 'umwandeln' },
    bemerkung: { quellen: [], regel: 'entscheid' },
    stat: { quellen: ['notiz'], regel: 'uebernehmen' },
  });
  assert.equal(r.name_voll.status, 'teilweise');
  assert.equal(r.postleitzahl.status, 'richtig');
  assert.equal(r.bemerkung.status, 'richtig');
  assert.equal(r.stat.status, 'falsch');
  assert.equal(E.pruefeMapping(fall, {}).stat.status, 'offen');
});

test('pruefeWerte und pruefeMatches', () => {
  const w = E.pruefeWerte(fall, { A: 'aktiv', Z: 'aktiv' });
  assert.equal(w.A.status, 'richtig');
  assert.equal(w.Z.status, 'falsch');
  const m = E.pruefeMatches(fall, { A1: 'B1' });
  assert.equal(m.A1.status, 'richtig');
  assert.equal(m.A2.status, 'offen');
});

test('transformiere: nicht migrierte Felder und Verstösse', () => {
  const t = E.transformiere(fall, fall.systemA.datensaetze);
  assert.equal(t.zeilen[0].name_voll, 'Anna Muster');
  assert.equal(t.zeilen[0].bemerkung, undefined);
  assert.equal(t.verstoesse.length, 1);
  assert.equal(t.verstoesse[0].zeile, 2);
});

test('tendenz summiert Punkte', () => {
  const t0 = E.tendenz({});
  assert.equal(t0.option, 'mappen');
  const t = E.tendenz({ systeme: 'ja', standard: 'ja', kompetenz: 'nein' });
  assert.ok(t.punkte.standard > 0);
  assert.ok(E.OPTIONEN.find((o) => o.id === t.option));
});

test('zusammenfassung mit leerem Zustand', () => {
  const s = E.zusammenfassung({ ...fall, titel: 'T' }, E.leererZustand());
  assert.match(s, /noch nicht bearbeitet/);
  assert.match(s, /am meisten überrascht/);
});

test('mappingCsv enthält Kopf und Musterlösung', () => {
  const csv = E.mappingCsv(fall, E.leererZustand());
  assert.match(csv, /Zielfeld;/);
  assert.match(csv, /zusammenführen/i);
});

test('Zustand round-trip und Fallisolation', () => {
  const mem = {};
  const st = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  const z = E.leererZustand();
  z.notizen[2] = 'hallo';
  assert.equal(E.speichereZustand(st, 'a', z), true);
  assert.equal(E.ladeZustand(st, 'a').notizen[2], 'hallo');
  assert.equal(E.ladeZustand(st, 'b').notizen[2], '');
  const kaputt = { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } };
  assert.equal(E.speichereZustand(kaputt, 'a', z), false);
  assert.deepEqual(E.ladeZustand(kaputt, 'a'), E.leererZustand());
});
