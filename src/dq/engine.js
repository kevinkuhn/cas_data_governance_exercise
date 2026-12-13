/* Datenqualitäts-Übung – reine Logik (ohne DOM). Browser: globalThis.DQEngine, Node: module.exports. */
(function (root) {
  'use strict';

  const DIMENSIONEN = [
    { id: 'vollstaendigkeit', label: 'Vollständigkeit', text: 'Ist der Wert vorhanden, wo er nötig ist?' },
    { id: 'gueltigkeit', label: 'Gültigkeit', text: 'Hält der Wert Format und erlaubten Wertebereich ein (z. B. PLZ 4-stellig, Datum möglich)?' },
    { id: 'eindeutigkeit', label: 'Eindeutigkeit', text: 'Gibt es jedes Objekt nur einmal, ohne Dubletten?' },
    { id: 'konsistenz', label: 'Konsistenz', text: 'Passen Werte zueinander und sind gleich geschrieben (PLZ zu Ort, gleiche Schreibweise)?' },
    { id: 'aktualitaet', label: 'Aktualität', text: 'Ist der Wert noch aktuell genug für den Zweck?' },
    { id: 'genauigkeit', label: 'Genauigkeit', text: 'Stimmt der Wert mit der Wirklichkeit überein? Oft nur mit externem Wissen prüfbar.' },
  ];
  const dimLabel = (id) => (DIMENSIONEN.find((d) => d.id === id) || { label: id || '–' }).label;

  const SCHRITTE = [
    { nr: 1, titel: 'Datenbestand ansehen', min: 8 },
    { nr: 2, titel: 'Messen', min: 10 },
    { nr: 3, titel: 'Bereinigen', min: 12 },
    { nr: 4, titel: 'Wo wird bereinigt?', min: 8 },
    { nr: 5, titel: 'Datenhygiene', min: 10 },
  ];

  const LEITER = [
    { id: 'excel', label: 'Excel von Hand', wiederholbar: 'Nein, jedes Mal neu', sichtbar: 'Kaum, niemand sieht, was geändert wurde', zustaendig: 'Wer gerade Zeit hat' },
    { id: 'makro', label: 'Makro (VBA) / Power Query', wiederholbar: 'Ja, auf Knopfdruck', sichtbar: 'Teilweise, in einer Datei versteckt', zustaendig: 'Die Person, die es gebaut hat' },
    { id: 'skript', label: 'Skript / Jupyter Notebook', wiederholbar: 'Ja', sichtbar: 'Ja, wenn der Code abgelegt und versioniert ist', zustaendig: 'Analystin oder Data Scientist' },
    { id: 'pipeline', label: 'ETL-/ELT-Pipeline (z. B. mit Airflow geplant)', wiederholbar: 'Ja, automatisch und regelmässig', sichtbar: 'Ja, mit Protokoll', zustaendig: 'Data-Engineering-Team' },
    { id: 'dwh', label: 'Data Warehouse (Tests und Kennzahlen)', wiederholbar: 'Ja', sichtbar: 'Ja, als Kennzahl für alle', zustaendig: 'BI-Team mit Data Steward' },
    { id: 'quelle', label: 'Quellsystem (Prüfung bei der Erfassung)', wiederholbar: 'Ja, bei jeder Eingabe', sichtbar: 'Ja, der Fehler entsteht gar nicht erst', zustaendig: 'Fachbereich als Data Owner, umgesetzt von der IT' },
  ];
  const AGENT = { id: 'agent', label: 'Agentic Workflow (KI-Agent schlägt Korrekturen vor)', wiederholbar: 'Ja', sichtbar: 'Nur mit Protokoll und Freigabe', zustaendig: 'Wer die Vorschläge freigibt' };
  const leiterLabel = (id) => ([...LEITER, AGENT].find((l) => l.id === id) || { label: '–' }).label;

  const BUDGET = 10;
  const MASSNAHMEN = [
    { id: 'eingabe', label: 'Eingabeprüfung und Pflichtfelder im Quellsystem', kosten: 3, neu: 0.6, ort: 'Quelle' },
    { id: 'auswahl', label: 'Auswahlliste statt Freitext', kosten: 2, neu: 0.75, ort: 'Quelle' },
    { id: 'dubletten', label: 'Dublettenprüfung bei der Erfassung', kosten: 2, neu: 0.85, ort: 'Quelle' },
    { id: 'schulung', label: 'Schulung der Erfassenden', kosten: 1, neu: 0.85, ort: 'Quelle' },
    { id: 'vertrag', label: 'Datenvertrag mit Lieferant oder Schnittstelle', kosten: 2, neu: 0.8, ort: 'Quelle' },
    { id: 'owner', label: 'Data Owner benennen', kosten: 2, ort: 'Organisation' },
    { id: 'monitoring', label: 'DQ-Kennzahl mit Schwellenwert und Alarm', kosten: 2, ort: 'Messung' },
    { id: 'periodisch', label: 'Bereinigung jedes Quartal', kosten: 3, ort: 'Hinterher' },
  ];
  const kosten = (ids) => (ids || []).reduce((s, id) => s + ((MASSNAHMEN.find((m) => m.id === id) || {}).kosten || 0), 0);

  const key = (zeile, feld) => `${zeile}:${feld}`;
  const kopie = (zeilen) => zeilen.map((z) => ({ ...z }));

  /* ---------- Schritt 1 ---------- */
  function pruefeMarkierungen(fall, keys) {
    const set = new Set(keys || []);
    const gefunden = [], verpasst = [];
    fall.maengel.forEach((m) => (set.has(key(m.zeile, m.feld)) ? gefunden : verpasst).push(m.id));
    const mKeys = new Set(fall.maengel.map((m) => key(m.zeile, m.feld)));
    const fehlalarme = [...set].filter((k) => !mKeys.has(k));
    return { gefunden, verpasst, fehlalarme };
  }
  function pruefeDimensionen(fall, antworten) {
    const r = {};
    fall.maengel.forEach((m) => {
      const a = (antworten || {})[m.id];
      const ok = a && (a === m.dimension || (m.alternativ || []).includes(a));
      r[m.id] = { status: !a ? 'offen' : ok ? 'richtig' : 'falsch', erklaerung: m.erklaerung };
    });
    return r;
  }

  /* ---------- Schritt 2 ---------- */
  function auswerten(fall, regelIds, zeilen) {
    const daten = zeilen || fall.datensatz.zeilen;
    const aktiv = fall.regeln.filter((r) => (regelIds || []).includes(r.id));
    const regeln = [], dim = {}, felder = {};
    const add = (obj, k, ok) => { obj[k] = obj[k] || { ok: 0, total: 0 }; obj[k].total++; if (ok) obj[k].ok++; };
    const gesamt = { ok: 0, total: 0 };
    aktiv.forEach((r) => {
      const verletzt = [];
      daten.forEach((z) => {
        let ok;
        try { ok = !!r.pruefe(z, daten); } catch (e) { ok = false; }
        if (!ok) verletzt.push(z._id);
        add(dim, r.dimension, ok); add(felder, r.feld, ok);
        gesamt.total++; if (ok) gesamt.ok++;
      });
      regeln.push({ id: r.id, ok: daten.length - verletzt.length, total: daten.length, verletzt });
    });
    const score = (o) => { o.score = o.total ? Math.round((o.ok / o.total) * 1000) / 1000 : null; };
    Object.values(dim).forEach(score); Object.values(felder).forEach(score); score(gesamt);
    return { regeln, dim, gesamt, felder };
  }
  function scoreKritisch(fall, regelIds, felderListe, zeilen) {
    const a = auswerten(fall, regelIds, zeilen);
    let ok = 0, total = 0;
    (felderListe || fall.kritischeFelder).forEach((f) => { if (a.felder[f]) { ok += a.felder[f].ok; total += a.felder[f].total; } });
    return total ? Math.round((ok / total) * 1000) / 1000 : null;
  }
  function unentdeckt(fall, regelIds) {
    const a = auswerten(fall, regelIds);
    return fall.maengel.filter((m) => !fall.regeln.some((r) => (regelIds || []).includes(r.id) && r.feld === m.feld &&
      a.regeln.find((x) => x.id === r.id).verletzt.includes(m.zeile))).map((m) => m.id);
  }

  /* ---------- Schritt 3 ---------- */
  function bereinige(fall, opIds) {
    const original = kopie(fall.datensatz.zeilen);
    let zeilen = kopie(original);
    const behoben = new Set(), schaeden = [];
    fall.operationen.filter((o) => (opIds || []).includes(o.id)).forEach((o) => {
      zeilen = kopie(o.wirkung(kopie(zeilen)));
      (o.behebt || []).forEach((id) => behoben.add(id));
      if (o.schaden) schaeden.push({ op: o.id, text: o.schaden });
    });
    const ids = new Set(zeilen.map((z) => z._id));
    const entfernt = original.filter((z) => !ids.has(z._id)).map((z) => z._id);
    const geaendert = new Set();
    zeilen.forEach((z) => {
      const o = original.find((x) => x._id === z._id);
      if (!o) return;
      fall.datensatz.felder.forEach((f) => { if (String(o[f.id] ?? '') !== String(z[f.id] ?? '')) geaendert.add(key(z._id, f.id)); });
    });
    return { zeilen, geaendert, entfernt, behoben: fall.maengel.map((m) => m.id).filter((id) => behoben.has(id)), schaeden };
  }

  /* ---------- Schritt 4 ---------- */
  function pruefeLeiter(fall, antworten) {
    const r = {};
    fall.leiterSituationen.forEach((s) => {
      const a = (antworten || {})[s.id];
      const status = !a ? 'offen' : a === s.ideal ? 'ideal' : (s.akzeptabel || []).includes(a) ? 'akzeptabel' : 'weit';
      r[s.id] = { status, erklaerung: s.erklaerung };
    });
    return r;
  }

  /* ---------- Schritt 5 ---------- */
  function simuliere(fall, ids) {
    const h = fall.hygiene || {};
    const neu0 = h.neuProMonat || 0.03;
    const start = h.nachBereinigung || 0.04; // Mängelquote direkt nach der einmaligen Bereinigung
    const lauf = (massnahmen) => {
      const set = new Set(massnahmen);
      let neu = neu0;
      MASSNAHMEN.forEach((m) => { if (set.has(m.id) && m.neu) neu *= m.neu; });
      let fix = 0.02;
      if (set.has('owner') && set.has('monitoring')) fix = 0.4;
      else if (set.has('monitoring')) fix = 0.07;
      else if (set.has('owner')) fix = 0.1;
      let d = start;
      const werte = [1 - d];
      for (let t = 1; t <= 12; t++) {
        d = d + neu * (1 - d) - fix * d;
        if (set.has('periodisch') && t % 3 === 0) d = Math.min(d, start);
        d = Math.min(1, Math.max(0, d));
        werte.push(Math.round((1 - d) * 1000) / 1000);
      }
      return werte;
    };
    return { nurBereinigung: lauf([]), ihre: lauf(ids || []) };
  }

  /* ---------- Zustand ---------- */
  function leererZustand() {
    return {
      s1: { markiert: [], aufgeloest: false, dims: {}, dimsErst: null, dimsLetzt: null },
      s2: { regeln: [], kritisch: [], ausgewertet: false, unentdeckt: null, kennzahl: null },
      s3: { ops: [], bewertet: false },
      s4: { antworten: {}, geprueft: false },
      s5: { massnahmen: [], haltung: '' },
      notizen: { 1: '', 2: '', 3: '', 4: '', 5: '' },
      ueberrascht: '',
    };
  }
  const PREFIX = 'dg-qualitaet:';
  function ladeZustand(storage, id) {
    const leer = leererZustand();
    try {
      const raw = storage.getItem(PREFIX + id);
      if (!raw) return leer;
      const z = JSON.parse(raw);
      Object.keys(leer).forEach((k) => {
        if (z[k] == null) return;
        leer[k] = typeof leer[k] === 'object' && !Array.isArray(leer[k]) ? { ...leer[k], ...z[k] } : z[k];
      });
      return leer;
    } catch (e) { return leer; }
  }
  function speichereZustand(storage, id, z) {
    try { storage.setItem(PREFIX + id, JSON.stringify(z)); return true; } catch (e) { return false; }
  }

  const pct = (x) => (x == null ? '–' : Math.round(x * 100) + ' %');
  function zusammenfassung(fall, z) {
    const L = [], offen = 'noch nicht bearbeitet';
    const feld = (id) => (fall.datensatz.felder.find((f) => f.id === id) || { name: id }).name;
    const mText = (id) => { const m = fall.maengel.find((x) => x.id === id); return m ? `${feld(m.feld)} (${m.zeile})` : id; };
    L.push('MEINE ERKENNTNISSE – Übung Datenqualität, CAS Data Governance');
    L.push(`Fall ${fall.nr || ''}: ${fall.titel}${fall.firma ? ' – ' + fall.firma : ''}`);
    L.push('');
    L.push('Was hat mich am meisten überrascht?');
    L.push((z.ueberrascht || '').trim() || '(noch offen)');
    L.push('');
    L.push('ERGEBNISSE');
    if (z.s1.aufgeloest) {
      const r = pruefeMarkierungen(fall, z.s1.markiert);
      L.push(`- Schritt 1, Mängel finden: ${r.gefunden.length} von ${fall.maengel.length} gefunden, ${r.fehlalarme.length} Fehlalarm(e).`);
      if (z.s1.dimsErst) {
        const v = Object.values(z.s1.dimsErst);
        L.push(`  Dimensionen beim ersten Prüfen: ${v.filter((x) => x.status === 'richtig').length} von ${v.length} richtig.`);
      }
      if (r.verpasst.length) L.push('  Übersehen: ' + r.verpasst.map(mText).join(', ') + '.');
    } else L.push('- Schritt 1, Mängel finden: ' + offen + '.');
    if (z.s2.ausgewertet) {
      const a = auswerten(fall, z.s2.regeln);
      L.push(`- Schritt 2, Messen: ${z.s2.regeln.length} Regeln gewählt, Gesamtscore ${pct(a.gesamt.score)}. Mit allen Regeln: gesamt ${pct(auswerten(fall, fall.regeln.map((r) => r.id)).gesamt.score)}, aber fachlich kritische Felder nur ${pct(scoreKritisch(fall, fall.regeln.map((r) => r.id)))}.`);
    } else L.push('- Schritt 2, Messen: ' + offen + '.');
    if (z.s3.bewertet) {
      const b = bereinige(fall, z.s3.ops);
      const alle = fall.regeln.map((r) => r.id);
      const ops = fall.operationen.filter((o) => z.s3.ops.includes(o.id));
      L.push(`- Schritt 3, Bereinigen: Score ${pct(auswerten(fall, alle).gesamt.score)} → ${pct(auswerten(fall, alle, b.zeilen).gesamt.score)}; wirklich behoben ${b.behoben.length} von ${fall.maengel.length} Mängeln; ${b.schaeden.length} neue Schäden.`);
      if (ops.length) L.push('  Gewählt: ' + ops.map((o) => o.text + (o.art === 'fallstrick' ? ' (Fallstrick)' : '')).join('; ') + '.');
    } else L.push('- Schritt 3, Bereinigen: ' + offen + '.');
    if (z.s4.geprueft) {
      const r = pruefeLeiter(fall, z.s4.antworten);
      const v = Object.values(r);
      L.push(`- Schritt 4, Wo wird bereinigt: ${v.filter((x) => x.status === 'ideal').length} von ${v.length} ideal zugeordnet.`);
    } else L.push('- Schritt 4, Wo wird bereinigt: ' + offen + '.');
    if (z.s5.massnahmen.length) {
      const s = simuliere(fall, z.s5.massnahmen);
      L.push(`- Schritt 5, Datenhygiene: ${z.s5.massnahmen.map((id) => (MASSNAHMEN.find((m) => m.id === id) || {}).label).join(', ')}.`);
      L.push(`  Qualität nach 12 Monaten: ${pct(s.ihre[12])} (nur einmalige Bereinigung: ${pct(s.nurBereinigung[12])}).`);
      if ((z.s5.haltung || '').trim()) L.push('  Wer müsste sich bewegen: ' + z.s5.haltung.trim());
    } else L.push('- Schritt 5, Datenhygiene: ' + offen + '.');
    L.push('');
    L.push('MEINE NOTIZEN');
    SCHRITTE.forEach((s) => L.push(`Schritt ${s.nr} – ${s.titel}: ` + ((z.notizen[s.nr] || '').trim() || '–')));
    return L.join('\n');
  }

  const DQEngine = { DIMENSIONEN, dimLabel, SCHRITTE, LEITER, AGENT, leiterLabel, BUDGET, MASSNAHMEN, kosten,
    pruefeMarkierungen, pruefeDimensionen, auswerten, scoreKritisch, unentdeckt, bereinige, pruefeLeiter, simuliere,
    leererZustand, ladeZustand, speichereZustand, zusammenfassung, pct };
  root.DQEngine = DQEngine;
  if (typeof module !== 'undefined' && module.exports) module.exports = DQEngine;
})(typeof globalThis !== 'undefined' ? globalThis : this);
