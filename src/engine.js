/* Mapping-Übung – reine Logik (ohne DOM). Läuft im Browser (globalThis.Engine) und in Node (module.exports). */
(function (root) {
  'use strict';

  const REGELN = [
    { id: 'uebernehmen', label: '1:1 übernehmen' },
    { id: 'umwandeln', label: 'Format umwandeln' },
    { id: 'aufteilen', label: 'Aufteilen' },
    { id: 'zusammenfuehren', label: 'Zusammenführen' },
    { id: 'wertetabelle', label: 'Wertetabelle' },
    { id: 'entscheid', label: 'Nicht migrieren / Entscheid nötig' },
  ];
  const regelLabel = (id) => (REGELN.find((r) => r.id === id) || { label: id || '–' }).label;

  const SCHRITTE = [
    { nr: 1, titel: 'Die Ausgangslage', min: 7 },
    { nr: 2, titel: 'Von Hand mappen', min: 15 },
    { nr: 3, titel: 'Automatisch mappen', min: 10 },
    { nr: 4, titel: 'Der Preis des Mappings', min: 10 },
    { nr: 5, titel: 'Mappen oder standardisieren?', min: 10 },
  ];

  const ROLLEN = [
    { id: 'fach_a', label: 'Fachbereich von System A (Quelle)' },
    { id: 'fach_b', label: 'Fachbereich von System B (Ziel)' },
    { id: 'it', label: 'IT / Integrationsteam' },
    { id: 'dgo', label: 'Data Governance Office / Data Steward' },
    { id: 'compliance', label: 'Datenschutz / Compliance' },
    { id: 'niemand', label: 'Ist bei uns niemandem zugeordnet' },
  ];
  const rolleLabel = (id) => (ROLLEN.find((r) => r.id === id) || { label: '–' }).label;

  const OPTIONEN = [
    { id: 'mappen', label: 'Dauerhaft mappen',
      text: 'Eine Integrationsschicht übersetzt laufend zwischen beiden Systemen. Beide Seiten bleiben, wie sie sind.',
      pro: 'Schnell umsetzbar, niemand muss sich bewegen, kein Projekt in den Fachbereichen.',
      contra: 'Die Übersetzung muss bei jeder Änderung nachgezogen werden («Mapping-Schuld»). Fehler entstehen still in der Mitte, wo sich niemand zuständig fühlt.',
      verantwortung: 'Liegt faktisch beim Integrationsteam – oft ohne fachliches Mandat.' },
    { id: 'angleichen', label: 'Eine Seite gleicht sich an',
      text: 'Ein System wird führend; das andere übernimmt dessen Definitionen, Codes und Formate.',
      pro: 'Danach gibt es nichts mehr zu übersetzen. Klare Führung, klarer Owner.',
      contra: 'Braucht einen Entscheid über beiden Fachbereichen; die «verlierende» Seite trägt Aufwand und Widerstand.',
      verantwortung: 'Beim Data Owner des führenden Systems; Entscheid durch eine Instanz über beiden Seiten.' },
    { id: 'standard', label: 'Gemeinsamer Standard in der Mitte',
      text: 'Beide Seiten richten sich nach einem gemeinsamen Modell oder einem Branchen- bzw. Amtsstandard.',
      pro: 'Skaliert auf weitere Systeme und Partner; neutral, niemand «gewinnt».',
      contra: 'Am aufwendigsten; braucht Gremium, Pflege des Standards und Geduld.',
      verantwortung: 'Beim Data Governance Board bzw. bei den Standard-Ownern; Umsetzung in beiden Fachbereichen.' },
    { id: 'nichts', label: 'Bewusst nichts tun',
      text: 'Die Unterschiede bleiben. Das Risiko wird dokumentiert und akzeptiert.',
      pro: 'Kein Aufwand jetzt; sinnvoll, wenn ein System ohnehin bald abgelöst wird.',
      contra: 'Auswertungen bleiben widersprüchlich; Risiko wächst still weiter.',
      verantwortung: 'Bei der Person, die das Risiko formell akzeptiert – das muss jemand unterschreiben.' },
  ];
  const optionLabel = (id) => (OPTIONEN.find((o) => o.id === id) || { label: '–' }).label;

  const TENDENZ_FRAGEN = [
    { id: 'systeme', frage: 'Nutzen mehr als zwei Systeme oder Partner diese Daten?',
      ja: { standard: 2, mappen: -1 }, nein: { mappen: 1 } },
    { id: 'aenderungen', frage: 'Ändern sich Codes, Felder oder Definitionen mehrmals pro Jahr?',
      ja: { angleichen: 1, standard: 1, mappen: -2 }, nein: { mappen: 1 } },
    { id: 'regulatorisch', frage: 'Gibt es eine gesetzliche oder regulatorische Pflicht zu korrekten, nachvollziehbaren Daten?',
      ja: { nichts: -3, standard: 1, angleichen: 1 }, nein: { nichts: 1 } },
    { id: 'standard', frage: 'Gibt es einen anerkannten Branchen- oder Amtsstandard für diese Daten?',
      ja: { standard: 2 }, nein: { angleichen: 1 } },
    { id: 'kompetenz', frage: 'Gibt es eine Person oder ein Gremium mit Entscheidungskompetenz über beide Systeme?',
      ja: { angleichen: 2 }, nein: { mappen: 2, standard: -1 } },
    { id: 'abloesung', frage: 'Wird eines der beiden Systeme in den nächsten zwei bis drei Jahren abgelöst?',
      ja: { mappen: 2, nichts: 1, angleichen: -2 }, nein: { angleichen: 1 } },
  ];

  /* ---------- Textähnlichkeit ---------- */
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/é|è/g, 'e')
      .replace(/[^a-z0-9]/g, '');
  }
  function trigramme(s) {
    const t = '  ' + s + ' ';
    const m = new Map();
    for (let i = 0; i < t.length - 2; i++) { const g = t.slice(i, i + 3); m.set(g, (m.get(g) || 0) + 1); }
    return m;
  }
  function aehnlichkeit(a, b, synonyme) {
    const x = norm(a), y = norm(b);
    if (!x || !y) return 0;
    if (x === y) return 1;
    for (const paar of synonyme || []) {
      const p = paar.map(norm);
      if (p.includes(x) && p.includes(y)) return 1;
    }
    const ga = trigramme(x), gb = trigramme(y);
    let gemeinsam = 0, na = 0, nb = 0;
    ga.forEach((v) => { na += v; });
    gb.forEach((v) => { nb += v; });
    ga.forEach((v, k) => { if (gb.has(k)) gemeinsam += Math.min(v, gb.get(k)); });
    return (2 * gemeinsam) / (na + nb);
  }

  function muster(wert) {
    const s = String(wert == null ? '' : wert).trim();
    if (!s) return 'leer';
    if (/^\d{1,2}\.\d{1,2}\.\d{2,4}$/.test(s) || /^\d{4}-\d{2}-\d{2}$/.test(s)) return 'datum';
    if (/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(s)) return 'email';
    if (/^[A-Z]{2}\d{2}(\s?[0-9A-Z]{1,4}){3,8}$/.test(s)) return 'iban';
    if (/^(\+|0)[\d\s/().-]{8,}$/.test(s)) return 'telefon';
    if (/^\d{4}$/.test(s)) return 'plz';
    if (/^-?\d+([.,']\d+)*$/.test(s)) return 'zahl';
    if (/^[A-Z0-9_-]{1,4}$/.test(s)) return 'code';
    return 'text';
  }
  function haeufigstes(werte) {
    const z = {};
    werte.map(muster).filter((m) => m !== 'leer').forEach((m) => { z[m] = (z[m] || 0) + 1; });
    let best = null, n = 0;
    Object.keys(z).forEach((k) => { if (z[k] > n) { best = k; n = z[k]; } });
    return best;
  }
  const werteVon = (datensaetze, feld) => (datensaetze || []).map((d) => d[feld]).filter((v) => v != null && String(v).trim() !== '');
  function jaccard(a, b) {
    const A = new Set(a.map((v) => norm(v))), B = new Set(b.map((v) => norm(v)));
    if (!A.size || !B.size) return 0;
    let i = 0; A.forEach((v) => { if (B.has(v)) i++; });
    return i / (A.size + B.size - i);
  }

  function form(werte) {
    const z = {};
    werte.forEach((v) => { const f = String(v).trim().replace(/\d/g, '9').replace(/[A-Za-zÀ-ÿ]/g, 'a'); z[f] = (z[f] || 0) + 1; });
    let best = '', n = 0;
    Object.keys(z).forEach((k) => { if (z[k] > n) { best = k; n = z[k]; } });
    return best;
  }

  function autoMapping(fall) {
    const quellen = fall.systemA.felder;
    return fall.zielfelder.map((z) => {
      const zf = (fall.systemB.felder || []).find((f) => f.id === z.id) || { id: z.id, name: z.label };
      const zWerte = werteVon(fall.systemB.datensaetze, z.id);
      const zMuster = haeufigstes(zWerte);
      let best = null;
      quellen.forEach((q) => {
        const name = Math.max(aehnlichkeit(q.name, zf.name, fall.synonyme), aehnlichkeit(q.id, zf.id, fall.synonyme));
        const qWerte = werteVon(fall.systemA.datensaetze, q.id);
        const qMuster = haeufigstes(qWerte);
        const must = zMuster == null || qMuster == null ? 0.5 : (qMuster === zMuster ? 1 : 0);
        const ueber = jaccard(qWerte, zWerte);
        const score = 0.5 * name + 0.3 * must + 0.2 * ueber;
        if (!best || score > best.score) best = { quelle: q.id, score, name, must, ueber, qMuster };
      });
      let regel = 'umwandeln';
      if (best.must === 1) {
        // gleiches Muster: bei formatierten Werten zusätzlich die «Form» vergleichen (2024-01-31 vs. 31.01.2024)
        const formatiert = ['datum', 'telefon', 'zahl', 'plz', 'iban'].includes(best.qMuster);
        const gleich = !formatiert || form(werteVon(fall.systemA.datensaetze, best.quelle)) === form(zWerte);
        regel = gleich ? 'uebernehmen' : 'umwandeln';
      } else if (best.qMuster === 'code' && best.ueber < 0.2) regel = 'wertetabelle';
      const konfidenz = best.score >= 0.7 ? 'hoch' : best.score >= 0.45 ? 'mittel' : 'tief';
      return { ziel: z.id, quelle: best.quelle, score: Math.round(best.score * 100) / 100, konfidenz, regel,
        details: { name: best.name, muster: best.must, ueberlappung: best.ueber } };
    });
  }

  /* ---------- Prüfen ---------- */
  const setGleich = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  function pruefeFeld(z, a) {
    const loesung = { status: 'offen', hinweis: '', erklaerung: z.erklaerung || '' };
    const quellen = (a && a.quellen) || [];
    if (!a || (!a.regel && !quellen.length)) return loesung;
    const kandidaten = [{ quellen: z.quellen, regel: z.regel }].concat(z.alternativ || []);
    for (const k of kandidaten) {
      if (k.regel === 'entscheid' ? a.regel === 'entscheid' : (a.regel === k.regel && setGleich(quellen, k.quellen))) {
        return { ...loesung, status: 'richtig' };
      }
    }
    const ueberlappt = kandidaten.some((k) => k.regel !== 'entscheid' && quellen.some((q) => k.quellen.includes(q)));
    if (ueberlappt) return { ...loesung, status: 'teilweise', hinweis: z.teilweise || 'Die Richtung stimmt – Quellfelder oder Regel sind noch nicht ganz richtig.' };
    return { ...loesung, status: 'falsch', hinweis: z.hinweis || 'Vergleichen Sie die Beispielwerte und die Feldbeschreibungen beider Systeme.' };
  }
  function pruefeMapping(fall, antworten) {
    const r = {};
    fall.zielfelder.forEach((z) => { r[z.id] = pruefeFeld(z, (antworten || {})[z.id]); });
    return r;
  }
  function pruefeWerte(fall, antworten) {
    const r = {};
    const wt = fall.wertetabelle;
    wt.quellwerte.forEach((q) => {
      const a = (antworten || {})[q.code];
      const e = (wt.erklaerungen || {})[q.code] || '';
      r[q.code] = !a ? { status: 'offen', erklaerung: e } : { status: a === wt.loesung[q.code] ? 'richtig' : 'falsch', erklaerung: e };
    });
    return r;
  }
  function pruefeMatches(fall, antworten) {
    const r = {};
    const m = fall.matchAufgabe;
    Object.keys(m.loesung).forEach((id) => {
      const a = (antworten || {})[id];
      const e = (m.erklaerungen || {})[id] || '';
      r[id] = !a ? { status: 'offen', erklaerung: e } : { status: a === m.loesung[id] ? 'richtig' : 'falsch', erklaerung: e };
    });
    return r;
  }
  function zaehle(resultate) {
    const v = Object.values(resultate || {});
    return { total: v.length, richtig: v.filter((x) => x.status === 'richtig').length,
      teilweise: v.filter((x) => x.status === 'teilweise').length, offen: v.filter((x) => x.status === 'offen').length };
  }

  /* ---------- Transformation ---------- */
  function transformiere(fall, datensaetze) {
    const zeilen = [], verstoesse = [];
    (datensaetze || []).forEach((rec, i) => {
      const zeile = { _quelle: rec._id };
      fall.zielfelder.forEach((z) => {
        if (z.regel === 'entscheid' || typeof z.transform !== 'function') return;
        try { zeile[z.id] = z.transform(rec); } catch (e) { zeile[z.id] = '#FEHLER'; }
      });
      zeilen.push(zeile);
      (fall.qualitaetsregeln || []).forEach((q) => {
        let v = false;
        try { v = q.verletzt(zeile, zeilen); } catch (e) { v = true; }
        if (v) verstoesse.push({ zeile: i + 1, quelle: rec._id, regel: q.id, text: q.text });
      });
    });
    return { zeilen, verstoesse };
  }

  /* ---------- Tendenz ---------- */
  function tendenz(antworten) {
    const punkte = { mappen: 1, angleichen: 0, standard: 0, nichts: 0 };
    TENDENZ_FRAGEN.forEach((f) => {
      const a = (antworten || {})[f.id];
      if (a !== 'ja' && a !== 'nein') return;
      Object.entries(f[a]).forEach(([k, v]) => { punkte[k] += v; });
    });
    let option = 'mappen';
    Object.keys(punkte).forEach((k) => { if (punkte[k] > punkte[option]) option = k; });
    return { option, punkte };
  }

  /* ---------- Zustand ---------- */
  function leererZustand() {
    return {
      s1: { antworten: {}, erst: null },
      s2: { antworten: {}, werte: {}, erst: null, loesungOffen: {} },
      s3: { berechnet: false, vertraut: [], geprueft: false },
      s4: { rollen: {}, bemerkt: null, geprueft: false },
      s5: { fragen: {}, haltung: null, begruendung: '', eigene: '' },
      notizen: { 1: '', 2: '', 3: '', 4: '', 5: '' },
      schwierigste: '',
    };
  }
  const PREFIX = 'dg-mapping:';
  function ladeZustand(storage, fallId) {
    const leer = leererZustand();
    try {
      const raw = storage.getItem(PREFIX + fallId);
      if (!raw) return leer;
      const z = JSON.parse(raw);
      Object.keys(leer).forEach((k) => {
        if (z[k] == null) return;
        leer[k] = typeof leer[k] === 'object' && !Array.isArray(leer[k]) ? { ...leer[k], ...z[k] } : z[k];
      });
      return leer;
    } catch (e) { return leer; }
  }
  function speichereZustand(storage, fallId, z) {
    try { storage.setItem(PREFIX + fallId, JSON.stringify(z)); return true; } catch (e) { return false; }
  }

  /* ---------- Zusammenfassung ---------- */
  const feldLabel = (fall, id) => (fall.zielfelder.find((z) => z.id === id) || { label: id }).label;
  function zusammenfassung(fall, z) {
    const L = [];
    const offen = 'noch nicht bearbeitet';
    L.push('MEINE ERKENNTNISSE – Mapping-Übung, CAS Data Governance');
    L.push('Fall ' + fall.nr + ': ' + fall.titel + (fall.firma ? ' – ' + fall.firma : ''));
    L.push('');
    L.push('Was hat mich am meisten überrascht?');
    L.push((z.schwierigste || '').trim() || '(noch offen)');
    L.push('');
    L.push('ERGEBNISSE');
    // Schritt 1
    if (z.s1.erst) {
      const c = zaehle(z.s1.erst);
      L.push(`- Schritt 1, Datensätze zuordnen: ${c.richtig} von ${c.total} beim ersten Prüfen richtig.`);
    } else L.push('- Schritt 1, Datensätze zuordnen: ' + offen + '.');
    // Schritt 2
    if (z.s2.erst) {
      const c = zaehle(z.s2.erst.mapping);
      const schwer = Object.keys(z.s2.erst.mapping).filter((k) => z.s2.erst.mapping[k].status !== 'richtig').map((k) => feldLabel(fall, k));
      const w = zaehle(z.s2.erst.werte);
      L.push(`- Schritt 2, Mapping von Hand: ${c.richtig} von ${c.total} Feldern beim ersten Prüfen richtig, ${c.teilweise} teilweise. Wertetabelle: ${w.richtig} von ${w.total} richtig.`);
      if (schwer.length) L.push('  Schwierig waren: ' + schwer.join(', ') + '.');
      const codes = Object.keys(z.s2.erst.werte).filter((k) => z.s2.erst.werte[k].status !== 'richtig');
      if (codes.length) L.push('  Nicht richtig übersetzte Codes: ' + codes.join(', ') + '.');
    } else L.push('- Schritt 2, Mapping von Hand: ' + offen + '.');
    // Schritt 3
    if (z.s3.geprueft) {
      const vorschlaege = autoMapping(fall);
      const korrekt = pruefeMapping(fall, Object.fromEntries(vorschlaege.map((v) => [v.ziel, { quellen: [v.quelle], regel: v.regel }])));
      const falsch = z.s3.vertraut.filter((id) => korrekt[id] && korrekt[id].status !== 'richtig').map((id) => feldLabel(fall, id));
      L.push(`- Schritt 3, Automatisches Mapping: Ich hätte ${z.s3.vertraut.length} Vorschlägen blind vertraut, davon ${falsch.length} falsch` + (falsch.length ? ' (' + falsch.join(', ') + ').' : '.'));
    } else L.push('- Schritt 3, Automatisches Mapping: ' + offen + '.');
    // Schritt 4
    const rollen = Object.keys(z.s4.rollen || {});
    if (rollen.length || z.s4.bemerkt) {
      L.push('- Schritt 4, Zuständigkeiten nach meiner Einschätzung:');
      (fall.zustaendigkeit || []).forEach((e) => { if (z.s4.rollen[e.id]) L.push(`  ${e.entscheid} → ${rolleLabel(z.s4.rollen[e.id])}`); });
      const b = (fall.bemerkt.optionen || []).find((o) => o.id === z.s4.bemerkt);
      if (b) L.push('  Den Bruch hätte bemerkt: ' + b.text);
    } else L.push('- Schritt 4, Zuständigkeiten: ' + offen + '.');
    // Schritt 5
    if (z.s5.haltung) {
      const t = tendenz(z.s5.fragen);
      L.push(`- Schritt 5, Meine Haltung: ${optionLabel(z.s5.haltung)} (Tendenz der Entscheidungshilfe: ${optionLabel(t.option)}).`);
      if ((z.s5.begruendung || '').trim()) L.push('  Begründung: ' + z.s5.begruendung.trim());
      if ((z.s5.eigene || '').trim()) L.push('  In meiner Organisation: ' + z.s5.eigene.trim());
    } else L.push('- Schritt 5, Mappen oder standardisieren: ' + offen + '.');
    L.push('');
    L.push('MEINE NOTIZEN');
    SCHRITTE.forEach((s) => {
      const n = (z.notizen[s.nr] || '').trim();
      L.push(`Schritt ${s.nr} – ${s.titel}: ` + (n || '–'));
    });
    return L.join('\n');
  }

  function csvZelle(v) {
    const s = String(v == null ? '' : v);
    return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function mappingCsv(fall, z) {
    const zeilen = [['Zielfeld', 'Meine Quellfelder', 'Meine Regel', 'Status (erster Versuch)', 'Musterlösung Quellfelder', 'Musterlösung Regel', 'Begründung']];
    const qName = (id) => (fall.systemA.felder.find((f) => f.id === id) || { name: id }).name;
    fall.zielfelder.forEach((f) => {
      const a = (z.s2.antworten || {})[f.id] || {};
      const st = z.s2.erst && z.s2.erst.mapping[f.id] ? z.s2.erst.mapping[f.id].status : '';
      zeilen.push([f.label, (a.quellen || []).map(qName).join(' + '), a.regel ? regelLabel(a.regel) : '', st,
        f.quellen.map(qName).join(' + '), regelLabel(f.regel), f.erklaerung]);
    });
    return '﻿' + zeilen.map((r) => r.map(csvZelle).join(';')).join('\r\n');
  }

  const Engine = { REGELN, regelLabel, SCHRITTE, ROLLEN, rolleLabel, OPTIONEN, optionLabel, TENDENZ_FRAGEN,
    norm, aehnlichkeit, muster, autoMapping, pruefeMapping, pruefeWerte, pruefeMatches, zaehle, transformiere,
    tendenz, leererZustand, ladeZustand, speichereZustand, zusammenfassung, mappingCsv };
  root.Engine = Engine;
  if (typeof module !== 'undefined' && module.exports) module.exports = Engine;
})(typeof globalThis !== 'undefined' ? globalThis : this);
