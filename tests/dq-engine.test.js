const test = require('node:test');
const assert = require('node:assert/strict');
const E = require('../src/dq/engine.js');

const fall = {
  id: 't', titel: 'Test', firma: 'Test AG',
  datensatz: {
    felder: [{ id: 'name', name: 'Name' }, { id: 'plz', name: 'PLZ' }, { id: 'geb', name: 'Geburtsdatum' }],
    zeilen: [
      { _id: 'R1', name: 'Anna', plz: '8001', geb: '1980' },
      { _id: 'R2', name: 'Beat', plz: '80O1', geb: '1975' },
      { _id: 'R3', name: '', plz: '3011', geb: '1990' },
      { _id: 'R4', name: 'Anna', plz: '8001', geb: '1980' },
      { _id: 'R5', name: 'Cla', plz: '7000', geb: '1966' },
    ],
  },
  maengel: [
    { id: 'm1', zeile: 'R2', feld: 'plz', dimension: 'gueltigkeit', erklaerung: 'Buchstabe O', regelErkennbar: true },
    { id: 'm2', zeile: 'R3', feld: 'name', dimension: 'vollstaendigkeit', alternativ: [], erklaerung: 'leer', regelErkennbar: true },
    { id: 'm3', zeile: 'R4', feld: 'name', dimension: 'eindeutigkeit', erklaerung: 'Dublette', regelErkennbar: true },
    { id: 'm4', zeile: 'R5', feld: 'geb', dimension: 'genauigkeit', alternativ: ['gueltigkeit'], erklaerung: 'falsch', regelErkennbar: false },
  ],
  regeln: [
    { id: 'r_plz', feld: 'plz', dimension: 'gueltigkeit', text: 'PLZ 4-stellig', pruefe: (z) => /^\d{4}$/.test(z.plz) },
    { id: 'r_name', feld: 'name', dimension: 'vollstaendigkeit', text: 'Name ausgefüllt', pruefe: (z) => !!z.name },
    { id: 'r_dub', feld: 'name', dimension: 'eindeutigkeit', text: 'keine Dublette',
      pruefe: (z, alle) => alle.findIndex((x) => x.name === z.name && x.geb === z.geb) === alle.indexOf(z) },
  ],
  kritischeFelder: ['plz'],
  operationen: [
    { id: 'o_fix', text: 'PLZ korrigieren', art: 'gut', behebt: ['m1'], aufwand: 'klein', begruendung: 'gut',
      wirkung: (zs) => zs.map((z) => (z.plz === '80O1' ? { ...z, plz: '8001' } : z)) },
    { id: 'o_del', text: 'Ungültige löschen', art: 'fallstrick', behebt: [], schaden: 'Kunde fehlt', aufwand: 'klein', begruendung: 'schlecht',
      wirkung: (zs) => zs.filter((z) => z.name) },
  ],
  leiterSituationen: [{ id: 's1', text: 'PLZ verhindern', ideal: 'quelle', akzeptabel: ['pipeline'], erklaerung: 'an der Quelle' }],
  hygiene: { neuProMonat: 0.03 },
};

test('pruefeMarkierungen: gefunden, verpasst, Fehlalarm', () => {
  const r = E.pruefeMarkierungen(fall, ['R2:plz', 'R1:name']);
  assert.deepEqual(r.gefunden, ['m1']);
  assert.deepEqual(r.verpasst, ['m2', 'm3', 'm4']);
  assert.deepEqual(r.fehlalarme, ['R1:name']);
});

test('pruefeDimensionen mit Alternativen', () => {
  const r = E.pruefeDimensionen(fall, { m1: 'gueltigkeit', m2: 'konsistenz', m4: 'gueltigkeit' });
  assert.equal(r.m1.status, 'richtig');
  assert.equal(r.m2.status, 'falsch');
  assert.equal(r.m3.status, 'offen');
  assert.equal(r.m4.status, 'richtig');
});

test('auswerten: Scores pro Regel, Dimension, Feld, gesamt', () => {
  const a = E.auswerten(fall, ['r_plz', 'r_name', 'r_dub']);
  assert.equal(a.gesamt.total, 15);
  assert.equal(a.gesamt.ok, 12);
  assert.equal(a.felder.plz.score, 0.8);
  assert.equal(a.dim.gueltigkeit.ok, 4);
  assert.equal(a.dim.genauigkeit, undefined);
  assert.deepEqual(a.regeln.find((r) => r.id === 'r_plz').verletzt, ['R2']);
});

test('unentdeckt: Genauigkeit bleibt unentdeckt', () => {
  assert.deepEqual(E.unentdeckt(fall, fall.regeln.map((r) => r.id)), ['m4']);
  assert.deepEqual(E.unentdeckt(fall, ['r_plz']).sort(), ['m2', 'm3', 'm4']);
});

test('bereinige: keine Mutation, behoben, entfernt, Schaden', () => {
  const vorher = JSON.stringify(fall.datensatz.zeilen);
  const r = E.bereinige(fall, ['o_fix', 'o_del']);
  assert.equal(JSON.stringify(fall.datensatz.zeilen), vorher);
  assert.deepEqual(r.entfernt, ['R3']);
  assert.ok(r.geaendert.has('R2:plz'));
  assert.deepEqual(r.behoben, ['m1']);
  assert.equal(r.schaeden.length, 1);
  assert.equal(JSON.stringify(E.bereinige(fall, ['o_fix', 'o_del']).zeilen), JSON.stringify(r.zeilen));
});

test('pruefeLeiter', () => {
  assert.equal(E.pruefeLeiter(fall, { s1: 'quelle' }).s1.status, 'ideal');
  assert.equal(E.pruefeLeiter(fall, { s1: 'pipeline' }).s1.status, 'akzeptabel');
  assert.equal(E.pruefeLeiter(fall, { s1: 'excel' }).s1.status, 'weit');
  assert.equal(E.pruefeLeiter(fall, {}).s1.status, 'offen');
});

test('simuliere: Lehrwirkung des Modells', () => {
  const nur = E.simuliere(fall, []).nurBereinigung;
  assert.equal(nur.length, 13);
  assert.ok(nur[12] < nur[0] - 0.1, 'einmalige Bereinigung verpufft');
  const gut = E.simuliere(fall, ['eingabe', 'auswahl', 'owner', 'monitoring']).ihre;
  assert.ok(gut[12] >= 0.92, `Quelle+Owner+Monitoring hält hoch (${gut[12]})`);
  const ohneOwner = E.simuliere(fall, ['eingabe', 'auswahl', 'monitoring']).ihre;
  assert.ok(ohneOwner[12] < gut[12] - 0.02, 'Monitoring ohne Owner behebt nicht');
  const per = E.simuliere(fall, ['periodisch']).ihre;
  assert.ok(per.some((v, i) => i > 0 && v > per[i - 1]), 'Sägezahn');
  for (const ids of [[], ['vertrag'], ['schulung', 'dubletten', 'periodisch']]) {
    E.simuliere(fall, ids).ihre.forEach((v) => assert.ok(v >= 0 && v <= 1));
  }
  assert.equal(E.kosten(['eingabe', 'owner']), 5);
});

test('Zusammenfassung mit leerem Zustand und Speichern', () => {
  const s = E.zusammenfassung(fall, E.leererZustand());
  assert.match(s, /am meisten überrascht/);
  assert.match(s, /noch nicht bearbeitet/);
  const mem = {};
  const st = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } };
  const z = E.leererZustand(); z.notizen[3] = 'x';
  assert.ok(E.speichereZustand(st, 't', z));
  assert.ok('dg-qualitaet:t' in mem);
  assert.equal(E.ladeZustand(st, 't').notizen[3], 'x');
});
