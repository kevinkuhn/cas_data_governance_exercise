/* Integritätstest für alle Fälle in src/faelle/: prüft Struktur und die beabsichtigte Lehrwirkung. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../src/engine.js');

const dir = path.join(__dirname, '..', 'src', 'faelle');
fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().forEach((f) => require(path.join(dir, f)));
const FAELLE = globalThis.FAELLE || [];

test('es gibt mindestens einen Fall', () => assert.ok(FAELLE.length >= 1));

FAELLE.forEach((fall) => {
  test(`Fall ${fall.id}: Struktur`, () => {
    for (const k of ['id', 'nr', 'titel', 'branche', 'kurz', 'firma', 'story', 'systemA', 'systemB', 'matchAufgabe',
      'zielfelder', 'wertetabelle', 'qualitaetsregeln', 'aenderung', 'zustaendigkeit', 'bemerkt', 'standard', 'notizImpulse']) {
      assert.ok(fall[k] != null, `fehlt: ${k}`);
    }
    assert.equal(fall.notizImpulse.length, 5);
    const qIds = fall.systemA.felder.map((x) => x.id);
    const zIds = fall.systemB.felder.map((x) => x.id);
    fall.zielfelder.forEach((z) => {
      assert.ok(zIds.includes(z.id), `Zielfeld ${z.id} nicht in systemB.felder`);
      z.quellen.forEach((q) => assert.ok(qIds.includes(q), `Quellfeld ${q} unbekannt (${z.id})`));
      (z.alternativ || []).forEach((a) => a.quellen.forEach((q) => assert.ok(qIds.includes(q), `Alternative ${q} unbekannt`)));
      assert.ok(E.REGELN.some((r) => r.id === z.regel), `Regel ${z.regel}`);
      assert.ok(z.erklaerung && z.erklaerung.length > 20, `Erklärung zu kurz: ${z.id}`);
      if (z.regel !== 'entscheid') assert.equal(typeof z.transform, 'function', `transform fehlt: ${z.id}`);
    });
    const regeln = new Set(fall.zielfelder.map((z) => z.regel));
    for (const r of ['uebernehmen', 'umwandeln', 'wertetabelle', 'entscheid']) assert.ok(regeln.has(r), `Regelart fehlt: ${r}`);
    assert.ok(regeln.has('aufteilen') || regeln.has('zusammenfuehren'), 'Aufteilen/Zusammenführen fehlt');
    const aIds = fall.systemA.datensaetze.map((d) => d._id);
    const bIds = fall.systemB.datensaetze.map((d) => d._id);
    Object.entries(fall.matchAufgabe.loesung).forEach(([a, b]) => {
      assert.ok(aIds.includes(a), `Match-Quelle ${a}`);
      assert.ok(b === 'keins' || bIds.includes(b), `Match-Ziel ${b}`);
      assert.ok(fall.matchAufgabe.erklaerungen[a], `Match-Erklärung ${a}`);
    });
    const wt = fall.wertetabelle;
    assert.ok(qIds.includes(wt.quellFeld));
    wt.quellwerte.forEach((q) => {
      const l = wt.loesung[q.code];
      assert.ok(l === 'entscheid' || wt.zielwerte.includes(l), `Wertetabelle ${q.code}`);
      assert.ok(wt.erklaerungen[q.code], `Werte-Erklärung ${q.code}`);
    });
    assert.ok(Object.values(wt.loesung).includes('entscheid'), 'Wertetabelle braucht einen Code ohne Gegenstück');
    assert.ok(fall.zustaendigkeit.length >= 3);
    assert.ok(fall.bemerkt.optionen.length >= 3);
  });

  test(`Fall ${fall.id}: Transformation läuft, Änderung bricht sichtbar`, () => {
    const vorher = E.transformiere(fall, fall.systemA.datensaetze);
    assert.equal(vorher.zeilen.length, fall.systemA.datensaetze.length);
    vorher.zeilen.forEach((z) => Object.values(z).forEach((v) => assert.notEqual(v, '#FEHLER')));
    const nachher = E.transformiere(fall, fall.aenderung.datensaetze);
    nachher.zeilen.forEach((z) => Object.values(z).forEach((v) => assert.notEqual(v, '#FEHLER')));
    assert.ok(Array.isArray(fall.aenderung.betroffen) && fall.aenderung.betroffen.length >= 1, 'aenderung.betroffen fehlt');
  });

  test(`Fall ${fall.id}: Auto-Mapping hat einfache Felder richtig und heikle falsch`, () => {
    const v = E.autoMapping(fall);
    const r = E.pruefeMapping(fall, Object.fromEntries(v.map((x) => [x.ziel, { quellen: [x.quelle], regel: x.regel }])));
    const einfach = fall.zielfelder.filter((z) => z.regel === 'uebernehmen');
    const einfachRichtig = einfach.filter((z) => r[z.id].status === 'richtig').length;
    assert.ok(einfachRichtig / einfach.length >= 0.5, `nur ${einfachRichtig}/${einfach.length} einfache richtig`);
    const gesamt = Object.values(r).filter((x) => x.status === 'richtig').length;
    assert.ok(gesamt / fall.zielfelder.length >= 0.55, `Auto-Mapping nur ${gesamt}/${fall.zielfelder.length} richtig – Botschaft «grösstenteils automatisierbar» trägt nicht`);
    const heikel = fall.zielfelder.filter((z) => ['aufteilen', 'zusammenfuehren', 'entscheid'].includes(z.regel));
    assert.ok(heikel.every((z) => r[z.id].status !== 'richtig'), 'Auto-Mapping sollte heikle Felder verfehlen');
    const sicherFalsch = v.filter((x) => x.konfidenz !== 'tief' && r[x.ziel].status !== 'richtig');
    assert.ok(sicherFalsch.length >= 1, 'mind. ein Vorschlag sollte falsch, aber sicher sein');
  });
});
