/* Integritätstest für alle Fälle der Datenqualitäts-Übung: Struktur und beabsichtigte Lehrwirkung. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../src/dq/engine.js');

const dir = path.join(__dirname, '..', 'src', 'dq', 'faelle');
fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().forEach((f) => require(path.join(dir, f)));
const FAELLE = globalThis.DQ_FAELLE || [];
const DIMS = E.DIMENSIONEN.map((d) => d.id);
const LEITER = E.LEITER.map((l) => l.id).concat([E.AGENT.id]);

test('es gibt mindestens einen DQ-Fall', () => assert.ok(FAELLE.length >= 1));

FAELLE.forEach((fall) => {
  const alle = fall.regeln.map((r) => r.id);

  test(`DQ ${fall.id}: Struktur`, () => {
    for (const k of ['id', 'nr', 'titel', 'branche', 'firma', 'kurz', 'story', 'zweck', 'datensatz', 'maengel', 'regeln',
      'kritischeFelder', 'operationen', 'leiterSituationen', 'ursachen', 'hygiene', 'notizImpulse']) assert.ok(fall[k] != null, `fehlt: ${k}`);
    assert.equal(fall.notizImpulse.length, 5);
    const fIds = fall.datensatz.felder.map((f) => f.id);
    const zIds = fall.datensatz.zeilen.map((z) => z._id);
    assert.ok(zIds.length >= 10 && zIds.length <= 16, `Zeilen: ${zIds.length}`);
    assert.equal(new Set(zIds).size, zIds.length, 'Zeilen-IDs eindeutig');
    assert.ok(fall.maengel.length >= 8 && fall.maengel.length <= 12, `Mängel: ${fall.maengel.length}`);
    fall.maengel.forEach((m) => {
      assert.ok(zIds.includes(m.zeile), `Mangel ${m.id}: Zeile ${m.zeile}`);
      assert.ok(fIds.includes(m.feld), `Mangel ${m.id}: Feld ${m.feld}`);
      assert.ok(DIMS.includes(m.dimension), `Mangel ${m.id}: Dimension ${m.dimension}`);
      (m.alternativ || []).forEach((d) => assert.ok(DIMS.includes(d)));
      assert.ok(m.erklaerung && m.erklaerung.length > 20, `Erklärung ${m.id}`);
    });
    const keys = fall.maengel.map((m) => m.zeile + ':' + m.feld);
    assert.equal(new Set(keys).size, keys.length, 'je Zelle höchstens ein Mangel');
    const dimsVorhanden = new Set(fall.maengel.map((m) => m.dimension));
    assert.ok(dimsVorhanden.size >= 5, `mind. 5 Dimensionen vertreten (${[...dimsVorhanden]})`);
    fall.regeln.forEach((r) => { assert.ok(fIds.includes(r.feld), `Regel ${r.id}: Feld`); assert.ok(DIMS.includes(r.dimension)); assert.equal(typeof r.pruefe, 'function'); });
    assert.ok(fall.regeln.length >= 7 && fall.regeln.length <= 11);
    fall.kritischeFelder.forEach((f) => assert.ok(fIds.includes(f)));
    fall.operationen.forEach((o) => { assert.ok(['gut', 'fallstrick'].includes(o.art)); assert.equal(typeof o.wirkung, 'function'); assert.ok(o.begruendung); assert.ok(o.aufwand); });
    fall.leiterSituationen.forEach((s) => { assert.ok(LEITER.includes(s.ideal), `Leiter ${s.ideal}`); (s.akzeptabel || []).forEach((a) => assert.ok(LEITER.includes(a))); assert.ok(s.erklaerung); });
    assert.ok(fall.leiterSituationen.length >= 4);
    fall.ursachen.forEach((u) => { u.mangelIds.forEach((id) => assert.ok(fall.maengel.some((m) => m.id === id), `Ursache → ${id}`)); assert.ok(E.MASSNAHMEN.some((m) => m.id === u.massnahme), `Massnahme ${u.massnahme}`); });
    assert.ok(fall.ursachen.length >= 3);
    assert.ok(fall.hinweisGenauigkeit, 'Hinweis, woher man vom Genauigkeits-Mangel weiss');
    fall.kritischeFelder.forEach((f) => {
      const name = fall.datensatz.felder.find((x) => x.id === f).name;
      assert.ok(!fall.zweck.toLowerCase().includes(name.toLowerCase()), `Zweck verrät kritisches Feld «${name}»`);
    });
  });

  test(`DQ ${fall.id}: Messen täuscht, Genauigkeit unmessbar`, () => {
    const un = E.unentdeckt(fall, alle);
    const erwartet = fall.maengel.filter((m) => !m.regelErkennbar).map((m) => m.id);
    assert.ok(erwartet.length >= 1, 'mind. ein Mangel ohne Regel');
    assert.deepEqual(un.sort(), erwartet.sort(), 'regelErkennbar stimmt mit dem Regelkatalog überein');
    assert.ok(fall.maengel.some((m) => !m.regelErkennbar && m.dimension === 'genauigkeit'), 'ein unentdeckter Genauigkeits-Mangel');
    const g = E.auswerten(fall, alle).gesamt.score;
    const k = E.scoreKritisch(fall, alle);
    assert.ok(g - k >= 0.03, `Gesamtscore (${g}) soll den Score kritischer Felder (${k}) deutlich übertreffen`);
  });

  test(`DQ ${fall.id}: Bereinigung – Fallstricke erhöhen den Score`, () => {
    const vorher = E.auswerten(fall, alle).gesamt.score;
    const fallen = fall.operationen.filter((o) => o.art === 'fallstrick');
    assert.ok(fallen.length >= 2, 'mind. 2 Fallstricke');
    assert.ok(fall.operationen.filter((o) => o.art === 'gut').length >= 2, 'mind. 2 gute Operationen');
    fallen.forEach((o) => assert.ok(o.schaden, `Fallstrick ${o.id} braucht schaden`));
    const steigen = fallen.filter((o) => E.auswerten(fall, alle, E.bereinige(fall, [o.id]).zeilen).gesamt.score > vorher);
    assert.ok(steigen.length >= 2, `mind. 2 Fallstricke erhöhen den Score (${steigen.map((o) => o.id)})`);
    const allesAn = E.bereinige(fall, fall.operationen.map((o) => o.id));
    allesAn.zeilen.forEach((z) => assert.ok(z._id));
    fall.operationen.filter((o) => o.art === 'gut').forEach((o) => assert.ok((o.behebt || []).length >= 1, `gute Operation ${o.id} behebt etwas`));
  });

  test(`DQ ${fall.id}: Hygiene-Simulation`, () => {
    const nur = E.simuliere(fall, []).nurBereinigung;
    assert.ok(nur[12] < nur[0] - 0.1);
    const gut = E.simuliere(fall, ['eingabe', 'auswahl', 'owner', 'monitoring']).ihre;
    assert.ok(gut[12] >= 0.9);
  });
});
