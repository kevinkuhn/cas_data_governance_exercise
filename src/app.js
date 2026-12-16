/* Mapping-Übung – Oberfläche. Nutzt globalThis.Engine und globalThis.FAELLE. */
(function () {
  'use strict';
  const E = window.Engine;
  const FAELLE = (window.FAELLE || []).slice().sort((a, b) => a.nr - b.nr);
  const GEPLANT = [
    { nr: 1, id: 'kunden', titel: 'Kundenstamm', branche: 'Bank · Finanzen' },
    { nr: 2, id: 'material', titel: 'Produkt- und Materialstamm', branche: 'Industrie · Pharma · Lebensmittel' },
    { nr: 3, id: 'gesundheit', titel: 'Spitex und Krankenversicherer', branche: 'Gesundheit' },
    { nr: 4, id: 'gemeinde', titel: 'Gemeindefusion', branche: 'Öffentliche Verwaltung' },
    { nr: 5, id: 'kmu', titel: 'Baufirma', branche: 'KMU · Bau · Immobilien' },
    { nr: 6, id: 'telekom', titel: 'Telekom', branche: 'Telekommunikation' },
    { nr: 7, id: 'versicherung', titel: 'Versicherung', branche: 'Versicherung · Unfall · Kranken' },
    { nr: 8, id: 'immobilien', titel: 'Immobilien', branche: 'Immobilien · Facility Management' },
    { nr: 9, id: 'archiv', titel: 'Forschung und Archiv', branche: 'Forschung · Records Management · Archiv' },
  ];

  /* ---------- Speicher ---------- */
  const mem = {};
  const memStore = { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  let store = memStore;
  try { const t = '__dg_test'; window.localStorage.setItem(t, '1'); window.localStorage.removeItem(t); store = window.localStorage; } catch (e) { store = memStore; }
  let speichernOk = store !== memStore;

  let fall = null, z = null;
  function ladeFall(id) {
    fall = FAELLE.find((f) => f.id === id) || null;
    z = fall ? E.ladeZustand(store, fall.id) : null;
    try { if (fall) store.setItem('dg-mapping:fall', fall.id); } catch (e) { /* egal */ }
  }
  function speichere() {
    if (!fall) return;
    speichernOk = E.speichereZustand(store, fall.id, z) && store !== memStore;
    document.querySelectorAll('[data-saved]').forEach(zeigeGespeichert);
  }
  function zeigeGespeichert(el) {
    el.className = 'saved' + (speichernOk ? '' : ' err');
    el.textContent = speichernOk ? 'Wird automatisch in Ihrem Browser gespeichert.'
      : 'Speichern im Browser nicht möglich (privates Fenster?). Ihre Eingaben gehen beim Schliessen verloren. Kopieren Sie Ihre Notizen am Ende.';
  }

  /* ---------- Helfer ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const app = document.getElementById('app');
  const ST_TEXT = { richtig: '✓ richtig', teilweise: '◐ teilweise', falsch: '✗ falsch', offen: '– offen' };
  const badge = (st) => `<span class="st ${st}">${ST_TEXT[st] || st}</span>`;
  const qFeld = (id) => fall.systemA.felder.find((f) => f.id === id) || { name: id };
  const zFeld = (id) => fall.systemB.felder.find((f) => f.id === id) || { name: id };
  const leerZelle = (v) => (v == null || String(v).trim() === '' ? '<span class="leer">leer</span>' : esc(v));
  function toast(text) {
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }
  function download(name, text, typ) {
    const blob = new Blob([text], { type: typ || 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function kopiere(text) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('In die Zwischenablage kopiert'); } catch (e) { toast('Kopieren nicht möglich – bitte markieren und kopieren'); }
      ta.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => toast('In die Zwischenablage kopiert'), fallback);
    else fallback();
  }
  function recLabel(sys, rec) {
    return sys.felder.slice(0, 6).map((f) => rec[f.id]).filter((v) => v != null && String(v).trim() !== '').slice(0, 5).join(' · ');
  }
  function schrittErledigt(nr) {
    if (!z) return false;
    return { 1: !!z.s1.erst, 2: !!z.s2.erst, 3: !!z.s3.geprueft, 4: !!(Object.keys(z.s4.rollen).length || z.s4.bemerkt), 5: !!z.s5.haltung }[nr];
  }

  /* ---------- Routing ---------- */
  function route() {
    const h = location.hash || '';
    let m = h.match(/^#f\/([a-z0-9-]+)\/(\d|e)$/);
    if (m) return { view: 'fall', id: m[1], schritt: m[2] === 'e' ? 'e' : Number(m[2]) };
    m = h.match(/^#q\/([a-z0-9-]+)\/(\d|e)$/);
    if (m) return { view: 'q', id: m[1], schritt: m[2] === 'e' ? 'e' : Number(m[2]) };
    if (h === '#mapping') return { view: 'start' };
    if (h === '#qualitaet') return { view: 'qstart' };
    m = h.match(/^#theorie(?:\/([a-z]+))?$/);
    if (m) return { view: 'theorie', abschnitt: m[1] || '' };
    return { view: 'hub' };
  }
  const link = (schritt) => `#f/${fall.id}/${schritt}`;

  function render(scroll) {
    const r = route();
    if (r.view === 'q' || r.view === 'qstart' || r.view === 'hub' || r.view === 'theorie') {
      fall = null; z = null;
      const out = r.view === 'hub' ? { html: viewHub(), crumb: 'CAS Data Governance · Selbstlern-Übungen', steps: '', right: '', nav: '', title: '' }
        : r.view === 'theorie' ? window.TheorieApp.render(r) : window.DQApp.render(r);
      if (!out) return;
      app.innerHTML = out.html;
      document.getElementById('crumb').textContent = out.crumb;
      const st = document.getElementById('steps');
      st.innerHTML = out.steps; st.hidden = !out.steps;
      document.getElementById('top-right').innerHTML = out.right;
      document.getElementById('nav').innerHTML = out.nav;
      document.querySelectorAll('[data-saved]').forEach(zeigeGespeichert);
      const ziel = scroll && out.anker && document.getElementById(out.anker);
      if (ziel) ziel.scrollIntoView(); else if (scroll) window.scrollTo(0, 0);
      document.title = (out.title ? out.title + ' · ' : '') + 'Data-Governance-Übungen';
      return;
    }
    if (r.view === 'fall') {
      if (!fall || fall.id !== r.id) ladeFall(r.id);
      if (!fall) { location.hash = '#mapping'; return; }
    }
    let html;
    if (r.view === 'start') { fall = null; z = null; html = viewStart(); }
    else if (r.schritt === 'e') html = viewErkenntnisse();
    else html = [null, viewS1, viewS2, viewS3, viewS4, viewS5][Math.min(5, Math.max(1, r.schritt))]();
    app.innerHTML = html;
    renderTop(r);
    renderNav(r);
    document.querySelectorAll('[data-saved]').forEach(zeigeGespeichert);
    if (scroll) window.scrollTo(0, 0);
    document.title = (fall ? fall.titel + ' · ' : '') + 'Data Catalogue Mapping · Data-Governance-Übungen';
  }
  const rerender = () => { const y = window.scrollY; render(false); window.scrollTo(0, y); };

  function renderTop(r) {
    const crumb = document.getElementById('crumb');
    const steps = document.getElementById('steps');
    const right = document.getElementById('top-right');
    if (!fall) { crumb.textContent = 'Übung 2 · Data Catalogue Mapping'; steps.innerHTML = ''; steps.hidden = true; right.innerHTML = ''; return; }
    crumb.textContent = `Mapping · Fall ${fall.nr}: ${fall.titel}`;
    steps.hidden = false;
    steps.innerHTML = E.SCHRITTE.map((s) => `<a href="${link(s.nr)}" class="${schrittErledigt(s.nr) ? 'done' : ''}" ${r.schritt === s.nr ? 'aria-current="step"' : ''}><span class="n">${schrittErledigt(s.nr) ? '✓' : s.nr}</span>${esc(s.titel)}</a>`).join('') +
      `<a href="${link('e')}" ${r.schritt === 'e' ? 'aria-current="step"' : ''}><span class="n">★</span>Meine Erkenntnisse</a>`;
    right.innerHTML = '<a class="btn-ghost" href="#mapping">Fall wechseln</a><button class="btn-ghost" data-act="reset">Zurücksetzen</button>';
  }
  function renderNav(r) {
    const nav = document.getElementById('nav');
    if (!fall) { nav.innerHTML = ''; return; }
    const ziele = [1, 2, 3, 4, 5, 'e'];
    const i = ziele.indexOf(r.schritt);
    const titel = (s) => (s === 'e' ? 'Meine Erkenntnisse' : E.SCHRITTE[s - 1].titel);
    const prev = i > 0 ? `<a href="${link(ziele[i - 1])}"><span class="k">← Zurück</span><span class="t">${esc(titel(ziele[i - 1]))}</span></a>` : '<a href="#mapping"><span class="k">← Zurück</span><span class="t">Fallauswahl</span></a>';
    const next = i < ziele.length - 1 ? `<a class="next" href="${link(ziele[i + 1])}"><span class="k">Weiter →</span><span class="t">${esc(titel(ziele[i + 1]))}</span></a>` : '';
    nav.innerHTML = `<div class="nav-row">${prev}${next}</div>`;
  }

  function kopf(nr, lead) {
    const s = E.SCHRITTE[nr - 1];
    return `<p class="kicker">Schritt ${nr} von 5 · ca. ${s.min} Minuten · ${esc(fall.firma)}</p><h1>${esc(s.titel)}</h1><p class="lead">${lead}</p>`;
  }
  function notizen(nr) {
    return `<div class="notes no-print"><label for="notiz-${nr}">Meine Notizen zu Schritt ${nr}</label>
      <p class="impuls">${esc(fall.notizImpulse[nr - 1])}</p>
      <textarea id="notiz-${nr}" data-in="notiz" data-nr="${nr}" placeholder="Stichworte genügen – Sie finden sie am Ende in «Meine Erkenntnisse».">${esc(z.notizen[nr])}</textarea>
      <div data-saved></div></div>`;
  }

  /* ---------- Übungsauswahl ---------- */
  function viewHub() {
    const nQ = (window.DQApp && window.DQApp.faelle.length) || 0;
    return `<div class="page cover hub">
      <p class="kicker">CAS Data Governance · Selbstlern-Übungen</p>
      <h1>Data-Governance-Übungen</h1>
      <p class="lead">Praxisnahe Übungen zum Selbststudium. Jede dauert 45–60 Minuten, und Sie wählen jeweils den Fall, der Ihrer Branche am nächsten ist. Dazu ein Theorieteil, der die gängigen Frameworks zur Bewertung von Datenqualität einordnet.</p>
      <div class="meta"><span>🔒 Ihre Eingaben bleiben in Ihrem Browser</span><span>Alle Firmen und Personen sind erfunden</span></div>
      <div class="ex-grid">
        <a class="exercise" href="#qualitaet"><span class="nr">Übung 1</span><h2>Datenqualität</h2><p class="ex-sub">Vom Aufräumen zur Datenhygiene</p>
          <p>Mängel finden, Qualität messen, bereinigen, und herausfinden, warum Bereinigen allein nie reicht. Mit der Frage, was an der Quelle passieren muss.</p>
          <span class="go">Zur Übung →</span><span class="muted small">${nQ >= 9 ? nQ + ' Fälle' : nQ + ' von 9 Fällen verfügbar'}</span></a>
        <a class="exercise" href="#mapping"><span class="nr">Übung 2</span><h2>Data Catalogue Mapping</h2><p class="ex-sub">Zwei Systeme, ein Mapping</p>
          <p>Zwei Systeme mit unterschiedlichen Feldern, Formaten und Codes verbinden, und merken, dass die schwierigen Fragen Governance-Fragen sind.</p>
          <span class="go">Zur Übung →</span><span class="muted small">${FAELLE.length} Fälle</span></a>
        <a class="exercise theorie-karte" href="#theorie"><span class="nr">Theorie</span><h2>Datenqualität bewerten</h2><p class="ex-sub">Fünf Frameworks im Überblick</p>
          <p>DAMA DMBOK, TDQM, Reifegradmodelle, BIDQI und die Testarten nach Günther et al.: Welche Frage beantwortet welches Framework, und wo stecken sie in Übung 1?</p>
          <span class="go">Zur Theorie →</span><span class="muted small">ca. 30 Minuten, mit Selbstchecks</span></a>
      </div></div>`;
  }

  /* ---------- Start ---------- */
  function viewStart() {
    let letzter = null;
    try { letzter = store.getItem('dg-mapping:fall'); } catch (e) { /* egal */ }
    const karten = GEPLANT.map((g) => {
      const f = FAELLE.find((x) => x.id === g.id);
      if (!f) return `<div class="case disabled"><span class="nr">${g.nr}</span><span class="branche">${esc(g.branche)}</span><h3>${esc(g.titel)}</h3><span class="go muted">folgt in Kürze</span></div>`;
      let begonnen = false;
      try { begonnen = !!store.getItem('dg-mapping:' + f.id); } catch (e) { /* egal */ }
      return `<button class="case" data-act="waehle" data-id="${f.id}"><span class="nr">${f.nr}</span><span class="branche">${esc(f.branche)}</span><h3>${esc(f.titel)}</h3>
        <span>${esc(f.kurz)}</span><span class="sys">${esc(f.systemA.name)} → ${esc(f.systemB.name)}</span>
        <span class="go">${begonnen ? (f.id === letzter ? 'Weiterarbeiten →' : 'Begonnen – weiterarbeiten →') : 'Diesen Fall wählen →'}</span></button>`;
    }).join('');
    return `<div class="page cover">
      <p class="kicker">Übung 2 · Data Catalogue Mapping</p>
      <h1>Zwei Systeme, ein Mapping</h1>
      <p class="lead">Zwei Systeme beschreiben dieselben Dinge, aber mit anderen Feldern, Formaten und Codes. Sie bauen die Übersetzung dazwischen und merken dabei: Technisch geht fast alles. Die schwierigen Fragen sind Governance-Fragen.</p>
      <div class="meta"><span>⏱ 45–60 Minuten</span><span>5 Schritte</span><span>🔒 Ihre Eingaben bleiben in Ihrem Browser</span></div>
      <div class="card"><h3 style="margin-top:0">So funktioniert die Übung</h3>
        <ol class="howto">
          <li>Wählen Sie unten den Fall, der Ihrer Branche am nächsten ist.</li>
          <li>Jeder Schritt hat eine Aufgabe. Mit «Prüfen» erhalten Sie sofort eine Rückmeldung.</li>
          <li>Halten Sie am Ende jedes Schritts kurz fest, was Ihnen auffällt.</li>
          <li>«Meine Erkenntnisse» fasst alles zusammen. Im Zoom-Call fragen wir: <strong>Was hat Sie am meisten überrascht?</strong></li>
        </ol></div>
      <h2>Wählen Sie Ihren Fall</h2>
      <div class="cases">${karten}</div>
      <p class="muted small">Alle Firmen und Personen sind erfunden. Es werden keine Daten an einen Server gesendet.</p>
    </div>`;
  }

  /* ---------- Schritt 1 ---------- */
  function sysKarte(sys, art) {
    const wrapIds = sys.felder.filter((f) => /freitext/i.test(f.typ)).map((f) => f.id);
    return `<div class="card"><div class="sys-head"><h3>${esc(sys.name)}</h3><span class="tag ${art}">${art === 'q' ? 'Quelle · System A' : 'Ziel · System B'}</span></div>
      <p class="small muted" style="margin:0.3rem 0 0.6rem">${esc(sys.beschreibung)}</p>
      <details><summary class="small"><strong>Felder und Beschreibungen</strong> (${sys.felder.length})</summary>
        <div class="table-wrap"><table><thead><tr><th>Feld</th><th>Typ</th><th>Beschreibung laut Doku</th></tr></thead><tbody>
        ${sys.felder.map((f) => `<tr><td><strong>${esc(f.name)}</strong></td><td class="small">${esc(f.typ)}</td><td class="small">${esc(f.beschreibung)}</td></tr>`).join('')}
        </tbody></table></div></details>
      <div class="table-wrap"><table class="data"><thead><tr><th></th>${sys.felder.map((f) => `<th>${esc(f.name)}</th>`).join('')}</tr></thead><tbody>
      ${sys.datensaetze.map((d) => `<tr><td class="mono muted">${esc(d._id)}</td>${sys.felder.map((f) => `<td class="${wrapIds.includes(f.id) ? 'wrap' : ''}">${leerZelle(d[f.id])}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div></div>`;
  }
  function viewS1() {
    const m = fall.matchAufgabe;
    const res = z.s1.letzt;
    const optionen = fall.systemB.datensaetze.map((b) => ({ v: b._id, t: `${b._id} – ${recLabel(fall.systemB, b)}` })).concat([{ v: 'keins', t: 'Kein passender Eintrag' }]);
    const zeilen = Object.keys(m.loesung).map((aId) => {
      const a = fall.systemA.datensaetze.find((d) => d._id === aId);
      const r = res && res[aId];
      return `<tr><td><span class="mono muted">${esc(aId)}</span> ${esc(recLabel(fall.systemA, a))}</td>
        <td><select data-ch="match" data-id="${aId}"><option value="">– bitte wählen –</option>${optionen.map((o) => `<option value="${o.v}" ${z.s1.antworten[aId] === o.v ? 'selected' : ''}>${esc(o.t)}</option>`).join('')}</select></td>
        <td>${r ? badge(r.status) + (r.status !== 'offen' ? `<div class="fb">${esc(r.erklaerung)}</div>` : '') : ''}</td></tr>`;
    }).join('');
    const c = res ? E.zaehle(res) : null;
    return `<div class="page">${kopf(1, 'Bevor Sie Felder verbinden: Schauen Sie sich beide Systeme an. Was ist gleich, was nur ähnlich, was fehlt?')}
      <div class="prose">${fall.story}</div>
      ${sysKarte(fall.systemA, 'q')}${sysKarte(fall.systemB, 'z')}
      <div class="card task"><p class="label">Aufgabe</p><h3>${esc(m.frage)}</h3>
        <p class="small muted">Ordnen Sie jedem Datensatz aus ${esc(fall.systemA.name)} den passenden Eintrag in ${esc(fall.systemB.name)} zu. <strong>Ein Eintrag darf mehrfach passen</strong>, zum Beispiel wenn dieselbe Person in der Quelle doppelt vorkommt.</p>
        <div class="table-wrap"><table class="map"><thead><tr><th>${esc(fall.systemA.kurzname)}</th><th>Passt zu</th><th>Rückmeldung</th></tr></thead><tbody>${zeilen}</tbody></table></div>
        <div class="actions"><button class="btn" data-act="pruefe1">Prüfen</button>
        ${c ? `<span class="score">${c.richtig} von ${c.total} richtig</span>` : ''}
        ${z.s1.erst && c ? `<span class="muted small">Erster Versuch: ${E.zaehle(z.s1.erst).richtig} von ${c.total}</span>` : ''}</div>
        ${c ? '<p class="aside">Beachten Sie: Sie haben Namen, Geburtsdaten und Kontaktangaben kombiniert und Abweichungen toleriert. Genau diese Regeln muss jemand festlegen, bevor eine Maschine Datensätze zusammenführen darf.</p>' : ''}
      </div>${notizen(1)}</div>`;
  }

  /* ---------- Schritt 2 ---------- */
  const REGEL_TEXT = {
    uebernehmen: 'Gleiche Bedeutung, gleiches Format.',
    umwandeln: 'Gleiche Bedeutung, anderes Format (Datum, Telefon, Einheit …).',
    aufteilen: 'Ein Quellfeld wird auf mehrere Zielfelder verteilt.',
    zusammenfuehren: 'Mehrere Quellfelder ergeben ein Zielfeld.',
    wertetabelle: 'Codes werden über eine Tabelle übersetzt.',
    entscheid: 'Technisch machbar, aber fachlich oder rechtlich nicht geklärt. Jemand muss entscheiden.',
  };
  function beispielwerte(id) {
    const v = [];
    fall.systemA.datensaetze.forEach((d) => { const x = d[id]; if (x != null && String(x).trim() !== '' && !v.includes(x)) v.push(x); });
    return v.slice(0, 3);
  }
  function viewS2() {
    const res = z.s2.letzt;
    const qOpts = (sel) => '<option value="">–</option>' + fall.systemA.felder.map((f) => `<option value="${f.id}" ${sel === f.id ? 'selected' : ''}>${esc(f.name)}</option>`).join('');
    const rOpts = (sel) => '<option value="">– Regel wählen –</option>' + E.REGELN.map((r) => `<option value="${r.id}" ${sel === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('');
    const zeilen = fall.zielfelder.map((f) => {
      const a = z.s2.antworten[f.id] || { quellen: [], regel: '' };
      const r = res && res.mapping[f.id];
      const offen = z.s2.loesungOffen['m:' + f.id];
      let fb = '';
      if (r) {
        fb = badge(r.status);
        if (r.status === 'teilweise' || r.status === 'falsch') fb += `<div class="fb">${esc(r.hinweis)}</div>`;
        if (r.status === 'richtig') fb += `<div class="fb">${esc(f.erklaerung)}</div>`;
        else fb += offen ? `<div class="loesung"><strong>Musterlösung:</strong> ${f.quellen.map((q) => esc(qFeld(q).name)).join(' + ')} → ${esc(E.regelLabel(f.regel))}<br>${esc(f.erklaerung)}</div>`
          : `<div><button class="linkbtn" data-act="loesung" data-k="m:${f.id}">Lösung zeigen</button></div>`;
      }
      return `<tr><td class="zf"><strong>${esc(f.label)}</strong><span class="muted">${esc(zFeld(f.id).beschreibung || '')}</span></td>
        <td><select data-ch="quelle" data-id="${f.id}" data-i="0" aria-label="Quellfeld für ${esc(f.label)}">${qOpts(a.quellen[0])}</select>
            <select class="q2" data-ch="quelle" data-id="${f.id}" data-i="1" aria-label="Zweites Quellfeld (optional)">${qOpts(a.quellen[1]).replace('<option value="">–</option>', '<option value="">+ weiteres Feld (optional)</option>')}</select></td>
        <td><select data-ch="regel" data-id="${f.id}" aria-label="Regel für ${esc(f.label)}">${rOpts(a.regel)}</select></td>
        <td style="min-width:14rem">${fb}</td></tr>`;
    }).join('');
    const wt = fall.wertetabelle;
    const wOpts = (sel) => '<option value="">– wählen –</option>' + wt.zielwerte.map((v) => `<option ${sel === v ? 'selected' : ''}>${esc(v)}</option>`).join('') +
      `<option value="entscheid" ${sel === 'entscheid' ? 'selected' : ''}>Kein passender Wert – Entscheid nötig</option>`;
    const wZeilen = wt.quellwerte.map((q) => {
      const r = res && res.werte[q.code];
      const offen = z.s2.loesungOffen['w:' + q.code];
      let fb = '';
      if (r) {
        fb = badge(r.status);
        if (r.status === 'richtig') fb += `<div class="fb">${esc(r.erklaerung)}</div>`;
        else if (r.status === 'falsch') fb += offen ? `<div class="loesung"><strong>Musterlösung:</strong> ${esc(wt.loesung[q.code] === 'entscheid' ? 'Entscheid nötig' : wt.loesung[q.code])}<br>${esc(r.erklaerung)}</div>`
          : `<div><button class="linkbtn" data-act="loesung" data-k="w:${q.code}">Lösung zeigen</button></div>`;
      }
      return `<tr><td class="mono"><strong>${esc(q.code)}</strong></td><td>${esc(q.label)}</td><td><select data-ch="wert" data-code="${esc(q.code)}">${wOpts(z.s2.werte[q.code])}</select></td><td style="min-width:14rem">${fb}</td></tr>`;
    }).join('');
    const c = res ? E.zaehle(res.mapping) : null, cw = res ? E.zaehle(res.werte) : null;
    const erst = z.s2.erst ? E.zaehle(z.s2.erst.mapping) : null;
    return `<div class="page">${kopf(2, `Erstellen Sie die Mapping-Tabelle für das Integrationsteam: Woher kommt jedes Feld in <strong>${esc(fall.systemB.name)}</strong>, und mit welcher Regel?`)}
      <h3>Die sechs Regelarten</h3>
      <ul class="legend">${E.REGELN.map((r) => `<li><strong>${esc(r.label)}:</strong> ${esc(REGEL_TEXT[r.id])}</li>`).join('')}</ul>
      <details class="card" open><summary><strong>Spick: Felder von ${esc(fall.systemA.name)} mit Beispielwerten</strong></summary>
        <div class="table-wrap"><table><thead><tr><th>Feld</th><th>Beschreibung</th><th>Beispielwerte</th></tr></thead><tbody>
        ${fall.systemA.felder.map((f) => `<tr><td><strong>${esc(f.name)}</strong></td><td class="small">${esc(f.beschreibung)}</td><td class="small mono">${beispielwerte(f.id).map(esc).join(' | ') || '<span class="leer">leer</span>'}</td></tr>`).join('')}
        </tbody></table></div></details>
      <div class="card task"><p class="label">Aufgabe A</p><h3>Felder zuordnen</h3>
        <div class="table-wrap"><table class="map"><thead><tr><th>Zielfeld in ${esc(fall.systemB.kurzname)}</th><th>Quellfeld(er) in ${esc(fall.systemA.kurzname)}</th><th>Regel</th><th>Rückmeldung</th></tr></thead><tbody>${zeilen}</tbody></table></div>
      </div>
      <div class="card task"><p class="label">Aufgabe B</p><h3>${esc(wt.titel)}</h3>
        <p class="small muted">«${esc(qFeld(wt.quellFeld).name)}» in ${esc(fall.systemA.kurzname)} → «${esc(zFeld(wt.zielFeld).name)}» in ${esc(fall.systemB.kurzname)}. ${esc(zFeld(wt.zielFeld).beschreibung || '')}</p>
        <div class="table-wrap"><table class="map"><thead><tr><th>Code</th><th>Bedeutung</th><th>Wird im Ziel zu</th><th>Rückmeldung</th></tr></thead><tbody>${wZeilen}</tbody></table></div>
      </div>
      <div class="actions"><button class="btn" data-act="pruefe2">Alles prüfen</button>
        ${c ? `<span class="score">${c.richtig} von ${c.total} Feldern richtig${c.teilweise ? `, ${c.teilweise} teilweise` : ''} · Codes ${cw.richtig} von ${cw.total}</span>` : ''}
        ${erst ? `<span class="muted small">Erster Versuch: ${erst.richtig} von ${erst.total}</span>` : ''}
        <button class="btn secondary" data-act="csv">Mapping als CSV herunterladen</button></div>
      <p class="muted small">Sie können beliebig oft prüfen. Für die Zusammenfassung zählt der erste Versuch, weil er zeigt, was schwierig war.</p>
      ${c ? '<p class="aside">Die einfachen Felder waren schnell erledigt. Die Zeit ging in die Felder, bei denen Sie wissen mussten, was die Daten <em>bedeuten</em> und wer sie sehen darf. Das steht in keiner Feldliste.</p>' : ''}
      ${notizen(2)}</div>`;
  }

  /* ---------- Schritt 3 ---------- */
  function viewS3() {
    const v = E.autoMapping(fall);
    const korrekt = E.pruefeMapping(fall, Object.fromEntries(v.map((x) => [x.ziel, { quellen: [x.quelle], regel: x.regel }])));
    const eigene = z.s2.letzt ? z.s2.letzt.mapping : null;
    const g = z.s3.geprueft;
    let inhalt = '';
    if (!z.s3.berechnet) {
      inhalt = '<div class="actions"><button class="btn accent" data-act="berechne">Vorschlag berechnen</button></div>';
    } else {
      const zeilen = v.map((x) => `<tr><td><strong>${esc(fall.zielfelder.find((f) => f.id === x.ziel).label)}</strong></td>
        <td>${esc(qFeld(x.quelle).name)} <span class="muted">→ ${esc(E.regelLabel(x.regel))}</span></td>
        <td><span class="st ${x.konfidenz}">${x.konfidenz}</span> <span class="muted small mono">${Math.round(x.score * 100)}%</span></td>
        <td style="text-align:center"><input type="checkbox" data-ch="vertraue" data-id="${x.ziel}" ${z.s3.vertraut.includes(x.ziel) ? 'checked' : ''} ${g ? 'disabled' : ''} aria-label="blind übernehmen"></td>
        ${g ? `<td>${badge(korrekt[x.ziel].status)}</td><td>${eigene ? badge(eigene[x.ziel].status) : '<span class="muted small">nicht geprüft</span>'}</td>` : ''}</tr>`).join('');
      const kz = E.zaehle(korrekt);
      const vertrautFalsch = z.s3.vertraut.filter((id) => korrekt[id].status !== 'richtig');
      inhalt = `<div class="card task"><p class="label">Aufgabe</p><h3>Welchen Vorschlägen hätten Sie blind vertraut?</h3>
        <p class="small muted">Kreuzen Sie an, was Sie ohne weitere Prüfung übernommen hätten. Schauen Sie dazu auch auf die Konfidenz. Dann «Auflösen».</p>
        <div class="table-wrap"><table class="map"><thead><tr><th>Zielfeld</th><th>Vorschlag des Algorithmus</th><th>Konfidenz</th><th>Blind übernehmen?</th>${g ? '<th>Vorschlag korrekt?</th><th>Ihr Mapping (Schritt 2)</th>' : ''}</tr></thead><tbody>${zeilen}</tbody></table></div>
        <div class="actions">${g ? '' : '<button class="btn" data-act="aufloesen">Auflösen</button>'}</div>
        ${g ? `<div class="${vertrautFalsch.length ? 'warn' : 'good'}"><strong>Der Algorithmus hat ${kz.richtig} von ${kz.total} Feldern richtig.</strong> Sie hätten ${z.s3.vertraut.length} Vorschlägen blind vertraut, davon ${vertrautFalsch.length ? `<strong>${vertrautFalsch.length} falschen</strong> (${vertrautFalsch.map((id) => esc(fall.zielfelder.find((f) => f.id === id).label)).join(', ')})` : 'keinem falschen'}.
          Beachten Sie die Vorschläge mit hoher Konfidenz, die trotzdem falsch sind: Gleicher Name oder gleiches Format heisst nicht gleiche Bedeutung.</div>` : ''}
      </div>`;
      if (g) {
        const t = E.transformiere(fall, fall.systemA.datensaetze);
        const spalten = fall.zielfelder.filter((f) => f.regel !== 'entscheid');
        const nicht = fall.zielfelder.filter((f) => f.regel === 'entscheid').map((f) => f.label);
        const fehlerZeilen = new Set(t.verstoesse.map((x) => x.zeile));
        inhalt += `<h2>Vorschau: Die Datensätze laufen durch die Musterlösung</h2>
          <p class="prose">So sähen die Daten nach einer Nachtladung im Ziel aus. Nicht übertragen, weil ein Entscheid fehlt: <strong>${nicht.map(esc).join(', ')}</strong>. Markierte Zeilen verletzen eine Qualitätsregel.</p>
          <div class="table-wrap card"><table class="data"><thead><tr><th>aus</th>${spalten.map((f) => `<th>${esc(f.label)}</th>`).join('')}</tr></thead><tbody>
          ${t.zeilen.map((r, i) => `<tr class="${fehlerZeilen.has(i + 1) ? 'hl' : ''}"><td class="mono muted">${esc(r._quelle)}</td>${spalten.map((f) => `<td>${leerZelle(r[f.id])}</td>`).join('')}</tr>`).join('')}
          </tbody></table></div>
          ${t.verstoesse.length ? `<h3>Qualitätsregeln schlagen an</h3><ul class="small">${t.verstoesse.map((x) => `<li><span class="mono">${esc(x.quelle)}</span>: ${esc(x.text)}</li>`).join('')}</ul>` : ''}
          ${fall.wertetabelle.standardHinweis ? `<p class="aside"><strong>Detail aus der Umsetzung:</strong> ${esc(fall.wertetabelle.standardHinweis)} Merken Sie sich das für Schritt 4.</p>` : ''}
          <h3>Und mit KI?</h3>
          <p class="prose">Ein Sprachmodell (LLM) macht bessere Vorschläge als dieser einfache Algorithmus. Es versteht Synonyme, Abkürzungen und Beschreibungen und kann sogar Umwandlungsregeln vorschlagen. Die Grenze bleibt dieselbe: Ob ein Feld übertragen werden <em>darf</em>, ob zwei Codes dasselbe <em>bedeuten</em> und wer für die Übersetzung <em>geradesteht</em>, kann es nicht entscheiden. Ein Vorschlag ist noch kein Entscheid.</p>`;
      }
    }
    return `<div class="page">${kopf(3, 'Mapping lässt sich zu einem guten Teil automatisieren. Ein einfacher Algorithmus schlägt für jedes Zielfeld ein Quellfeld vor. Wie gut ist er?')}
      <div class="card"><h3 style="margin-top:0">So rechnet der Algorithmus</h3>
        <ul class="small" style="margin:0;padding-left:1.2rem">
          <li><strong>Namensähnlichkeit (50 %):</strong> Wie ähnlich sind die Feldnamen? Dazu kommt eine kleine Synonymliste.</li>
          <li><strong>Wertmuster (30 %):</strong> Sehen die Werte gleich aus (Datum, PLZ, E-Mail, Code …)?</li>
          <li><strong>Überlappung (20 %):</strong> Kommen dieselben Werte in beiden Systemen vor?</li>
        </ul><p class="small muted" style="margin:0.6rem 0 0">Daraus entsteht ein Score und eine Konfidenz: hoch ab 70 %, mittel ab 45 %. Kommerzielle Werkzeuge arbeiten nach demselben Prinzip, nur mit mehr Signalen.</p></div>
      ${inhalt}${notizen(3)}</div>`;
  }

  /* ---------- Schritt 4 ---------- */
  function viewS4() {
    const a = fall.aenderung;
    const qf = a.zeigeQuelle || fall.wertetabelle.quellFeld;
    const zf = a.zeigeZiel || fall.wertetabelle.zielFeld;
    const vorher = E.transformiere(fall, fall.systemA.datensaetze);
    const nachher = E.transformiere(fall, a.datensaetze);
    const zeilen = a.betroffen.map((id) => {
      const qa = fall.systemA.datensaetze.find((d) => d._id === id);
      const qn = a.datensaetze.find((d) => d._id === id);
      const za = vorher.zeilen.find((x) => x._quelle === id);
      const zn = nachher.zeilen.find((x) => x._quelle === id);
      const alt = vorher.verstoesse.filter((x) => x.quelle === id).map((x) => x.regel);
      const alarm = nachher.verstoesse.some((x) => x.quelle === id && !alt.includes(x.regel));
      return `<tr><td class="wrap"><span class="mono muted">${esc(id)}</span> ${esc(recLabel(fall.systemA, qn || qa))}</td>
        <td>${qa ? leerZelle(qa[qf]) : '<span class="leer">neu</span>'}</td><td class="chg">${leerZelle(qn && qn[qf])}</td>
        <td>${za ? leerZelle(za[zf]) : '<span class="leer">–</span>'}</td><td class="chg">${leerZelle(zn && zn[zf])}</td>
        <td>${alarm ? '<span class="st falsch">Alarm</span>' : '<span class="st offen">kein Alarm</span>'}</td></tr>`;
    }).join('');
    const rollenOpts = (sel) => '<option value="">– wählen –</option>' + E.ROLLEN.map((r) => `<option value="${r.id}" ${sel === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('');
    const zust = fall.zustaendigkeit.map((e) => `<tr><td>${esc(e.entscheid)}</td><td><select data-ch="rolle" data-id="${e.id}">${rollenOpts(z.s4.rollen[e.id])}</select>
      ${z.s4.geprueft ? `<div class="loesung">${esc(e.hinweis)}</div>` : ''}</td></tr>`).join('');
    const bem = fall.bemerkt.optionen.map((o) => `<label class="radio ${z.s4.bemerkt === o.id ? 'sel' : ''}"><input type="radio" name="bemerkt" value="${o.id}" data-ch="bemerkt" ${z.s4.bemerkt === o.id ? 'checked' : ''}>
      <span>${esc(o.text)}${z.s4.bemerkt ? `<span class="einordnung">${esc(o.einordnung)}</span>` : ''}</span></label>`).join('');
    return `<div class="page">${kopf(4, 'Ihr Mapping läuft. Jede Nacht, fehlerfrei. Bis sich auf einer Seite etwas ändert.')}
      <div class="warn"><strong>${esc(a.titel)}.</strong> ${a.beschreibung}</div>
      <h2>Was passiert in der nächsten Nachtladung?</h2>
      <div class="card table-wrap"><table class="data"><thead><tr><th>Datensatz</th><th>${esc(fall.systemA.kurzname)}: ${esc(qFeld(qf).name)} vorher</th><th>nachher</th><th>${esc(fall.systemB.kurzname)}: ${esc(zFeld(zf).name)} vorher</th><th>nachher</th><th>Neuer Alarm?</th></tr></thead><tbody>${zeilen}</tbody></table></div>
      <p class="prose">${esc(a.wirkung)}</p>
      <div class="aside"><strong>Mapping-Schuld.</strong> Jede Übersetzung zwischen zwei Systemen ist ein Versprechen, das gepflegt werden muss: Bei jeder neuen Codeliste, jedem neuen Feld, jeder Formatänderung auf einer der beiden Seiten. Diese Pflege steht in keinem Projektbudget. Sie gehört oft niemandem.</div>
      <div class="card task"><p class="label">Aufgabe A · Einschätzung, kein richtig oder falsch</p><h3>Wer ist zuständig?</h3>
        <p class="small muted">Wählen Sie, wer das in einer gut organisierten Firma tun sollte. Oder wer es bei Ihnen tatsächlich tut. Dann «Einordnung zeigen».</p>
        <div class="table-wrap"><table class="map"><thead><tr><th>Entscheid / Aufgabe</th><th>Zuständig</th></tr></thead><tbody>${zust}</tbody></table></div>
        <div class="actions">${z.s4.geprueft ? '' : '<button class="btn" data-act="einordnen">Einordnung zeigen</button>'}</div>
        ${z.s4.geprueft ? '<p class="small muted"><strong>Data Owner</strong> verantwortet Bedeutung und Nutzung der Daten. <strong>Data Steward</strong> pflegt Definitionen, Regeln und Qualität. <strong>Data Custodian</strong> (meist IT) betreibt und setzt technisch um.</p>' : ''}
      </div>
      <div class="card task"><p class="label">Aufgabe B</p><h3>${esc(fall.bemerkt.frage)}</h3>${bem}</div>
      ${notizen(4)}</div>`;
  }

  /* ---------- Schritt 5 ---------- */
  function viewS5() {
    const t = E.tendenz(z.s5.fragen);
    const max = Math.max(1, ...Object.values(t.punkte).map((x) => Math.abs(x)));
    const opts = E.OPTIONEN.map((o) => `<div class="opt ${o.id === t.option && Object.keys(z.s5.fragen).length ? 'tendenz' : ''}"><h3>${esc(o.label)}</h3><p style="margin:0">${esc(o.text)}</p>
      ${o.id === 'standard' ? `<p class="small" style="margin:0.5rem 0 0"><strong>In diesem Fall:</strong> ${esc(fall.standard.name)}. ${esc(fall.standard.text)}</p>` : ''}
      <dl><dt>Dafür</dt><dd>${esc(o.pro)}</dd><dt>Dagegen</dt><dd>${esc(o.contra)}</dd><dt>Verantwortung</dt><dd>${esc(o.verantwortung)}</dd></dl></div>`).join('');
    const fragen = E.TENDENZ_FRAGEN.map((f) => `<div class="q-row"><span>${esc(f.frage)}</span><span class="seg">
      ${['ja', 'nein'].map((v) => `<button data-act="frage" data-id="${f.id}" data-v="${v}" aria-pressed="${z.s5.fragen[f.id] === v}">${v === 'ja' ? 'Ja' : 'Nein'}</button>`).join('')}</span></div>`).join('');
    const bars = E.OPTIONEN.map((o) => { const p = t.punkte[o.id]; return `<div class="bar ${o.id === t.option ? 'top' : ''}"><span>${esc(o.label)}</span><span class="track"><span class="fill" style="width:${Math.max(0, p) / max * 100}%"></span></span><span class="mono">${p}</span></div>`; }).join('');
    const haltung = E.OPTIONEN.map((o) => `<label class="radio ${z.s5.haltung === o.id ? 'sel' : ''}"><input type="radio" name="haltung" value="${o.id}" data-ch="haltung" ${z.s5.haltung === o.id ? 'checked' : ''}><span><strong>${esc(o.label)}</strong></span></label>`).join('');
    const beantwortet = Object.keys(z.s5.fragen).length;
    return `<div class="page">${kopf(5, 'Sie haben gesehen: Das Mapping ist technisch machbar. Aber ist es <strong>Ihre Aufgabe</strong>, es dauerhaft zu bauen und zu pflegen? Oder müssten sich die Systeme angleichen?')}
      <p class="prose">In vielen Organisationen bewegen sich beide Seiten seit Jahren nicht, und die Integration übersetzt still dazwischen. Es gibt vier grundsätzliche Wege:</p>
      <div class="opts">${opts}</div>
      <div class="card task"><p class="label">Entscheidungshilfe</p><h3>Beantworten Sie sechs Fragen für Ihren Fall</h3>
        <p class="small muted">Denken Sie an die Situation der ${esc(fall.firma)}, oder an Ihre eigene Organisation.</p>
        ${fragen}
        ${beantwortet ? `<div class="bars">${bars}</div><p class="small muted" style="margin-top:0.6rem">Tendenz nach ${beantwortet} von 6 Antworten: <strong>${esc(E.optionLabel(t.option))}</strong>. Das ist eine Tendenz, kein Urteil. Die Punkte zeigen nur, welche Argumente in Ihrer Lage schwerer wiegen.</p>` : ''}
      </div>
      <div class="card task"><p class="label">Ihre Haltung</p><h3>Was würden Sie für diesen Fall empfehlen?</h3>
        ${haltung}
        <label for="begr" class="small"><strong>Warum?</strong> (1–3 Sätze)</label>
        <textarea id="begr" data-in="begruendung">${esc(z.s5.begruendung)}</textarea>
        <label for="eig" class="small" style="display:block;margin-top:0.9rem"><strong>Und in Ihrer eigenen Organisation: Wer müsste sich bewegen?</strong></label>
        <textarea id="eig" data-in="eigene">${esc(z.s5.eigene)}</textarea>
        <div data-saved></div>
      </div>${notizen(5)}</div>`;
  }

  /* ---------- Erkenntnisse ---------- */
  function viewErkenntnisse() {
    const fehlend = E.SCHRITTE.filter((s) => !schrittErledigt(s.nr));
    return `<div class="page"><p class="kicker">${esc(fall.firma)} · Fall ${fall.nr}: ${esc(fall.titel)}</p><h1>Meine Erkenntnisse</h1>
      <p class="lead">Alles, was Sie notiert und entschieden haben, auf einer Seite. Damit sind Sie für die Diskussion im Zoom-Call vorbereitet.</p>
      <div class="hard"><label for="schwer">Was hat Sie an dieser Übung am meisten überrascht?</label>
        <p class="small muted" style="margin:0 0 0.6rem">Diese Frage stellen wir im Call. Ein, zwei Sätze genügen. War es etwas Technisches, Fachliches oder eine Frage der Zuständigkeit?</p>
        <textarea id="schwer" data-in="schwierigste" placeholder="Am meisten überrascht hat mich …">${esc(z.schwierigste)}</textarea><div data-saved></div></div>
      ${fehlend.length ? `<div class="warn no-print">Noch nicht bearbeitet: ${fehlend.map((s) => `<a href="${link(s.nr)}">Schritt ${s.nr} (${esc(s.titel)})</a>`).join(', ')}. Die Zusammenfassung funktioniert trotzdem.</div>` : ''}
      <div class="actions"><button class="btn accent" data-act="kopieren">In Zwischenablage kopieren</button>
        <button class="btn secondary" data-act="drucken">Drucken / als PDF speichern</button>
        <button class="btn secondary" data-act="txt">Als Textdatei herunterladen</button>
        <button class="btn secondary" data-act="csv">Mapping als CSV</button></div>
      <pre class="summary" id="summary">${esc(E.zusammenfassung(fall, z))}</pre>
      <p class="no-print" style="margin-top:2rem"><a href="#mapping">← Einen anderen Fall ausprobieren</a> · <a href="#">Zur Übungsauswahl</a></p></div>`;
  }

  /* ---------- Ereignisse ---------- */
  const aktionen = {
    waehle: (el) => { ladeFall(el.dataset.id); location.hash = link(1); },
    reset: () => {
      if (!confirm(`Alle Eingaben und Notizen für den Fall «${fall.titel}» löschen?`)) return;
      z = E.leererZustand(); speichere(); location.hash = link(1); rerender();
    },
    pruefe1: () => {
      const r = E.pruefeMatches(fall, z.s1.antworten);
      z.s1.letzt = r;
      if (!z.s1.erst && E.zaehle(r).offen < E.zaehle(r).total) z.s1.erst = r;
      speichere(); rerender();
    },
    pruefe2: () => {
      const r = { mapping: E.pruefeMapping(fall, z.s2.antworten), werte: E.pruefeWerte(fall, z.s2.werte) };
      z.s2.letzt = r;
      const beantwortet = E.zaehle(r.mapping).total - E.zaehle(r.mapping).offen;
      if (!z.s2.erst && beantwortet > 0) z.s2.erst = r;
      speichere(); rerender();
    },
    loesung: (el) => { z.s2.loesungOffen[el.dataset.k] = true; speichere(); rerender(); },
    csv: () => download(`mapping-${fall.id}.csv`, E.mappingCsv(fall, z), 'text/csv;charset=utf-8'),
    berechne: () => { z.s3.berechnet = true; speichere(); rerender(); },
    aufloesen: () => { z.s3.geprueft = true; speichere(); rerender(); },
    einordnen: () => { z.s4.geprueft = true; speichere(); rerender(); },
    frage: (el) => { z.s5.fragen[el.dataset.id] = el.dataset.v; speichere(); rerender(); },
    kopieren: () => kopiere(E.zusammenfassung(fall, z)),
    drucken: () => window.print(),
    txt: () => download(`erkenntnisse-${fall.id}.txt`, E.zusammenfassung(fall, z)),
  };
  const aenderungen = {
    match: (el) => { z.s1.antworten[el.dataset.id] = el.value; },
    quelle: (el) => {
      const a = z.s2.antworten[el.dataset.id] || (z.s2.antworten[el.dataset.id] = { quellen: [], regel: '' });
      const q = [a.quellen[0] || '', a.quellen[1] || ''];
      q[Number(el.dataset.i)] = el.value;
      a.quellen = q.filter((x, i) => x && q.indexOf(x) === i);
    },
    regel: (el) => {
      const a = z.s2.antworten[el.dataset.id] || (z.s2.antworten[el.dataset.id] = { quellen: [], regel: '' });
      a.regel = el.value;
    },
    wert: (el) => { z.s2.werte[el.dataset.code] = el.value; },
    vertraue: (el) => {
      const id = el.dataset.id;
      z.s3.vertraut = z.s3.vertraut.filter((x) => x !== id);
      if (el.checked) z.s3.vertraut.push(id);
    },
    rolle: (el) => { z.s4.rollen[el.dataset.id] = el.value; },
    bemerkt: (el) => { z.s4.bemerkt = el.value; return true; },
    haltung: (el) => { z.s5.haltung = el.value; return true; },
  };
  const eingaben = {
    notiz: (el) => { z.notizen[el.dataset.nr] = el.value; },
    begruendung: (el) => { z.s5.begruendung = el.value; },
    eigene: (el) => { z.s5.eigene = el.value; },
    schwierigste: (el) => {
      z.schwierigste = el.value;
      const s = document.getElementById('summary');
      if (s) s.textContent = E.zusammenfassung(fall, z);
    },
  };
  window.Shell = {
    esc, toast, download, kopiere, rerender,
    store: () => store,
    gespeichert: (ok) => { speichernOk = ok && store !== memStore; document.querySelectorAll('[data-saved]').forEach(zeigeGespeichert); },
  };
  const DQ = window.DQApp || { aktionen: {}, aenderungen: {}, eingaben: {} };
  const TH = window.TheorieApp || { aktionen: {}, aenderungen: {} };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const fn = aktionen[el.dataset.act] || DQ.aktionen[el.dataset.act] || TH.aktionen[el.dataset.act];
    if (fn) { e.preventDefault(); fn(el, e); }
  });
  document.addEventListener('keydown', (e) => {
    const el = e.target.closest && e.target.closest('[data-act="dq-zelle"], [data-act="th-bidqi"]');
    if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); (DQ.aktionen[el.dataset.act] || TH.aktionen[el.dataset.act])(el, e); }
  });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-ch]');
    if (el && DQ.aenderungen[el.dataset.ch]) { if (DQ.aenderungen[el.dataset.ch](el, e)) rerender(); return; }
    if (el && TH.aenderungen[el.dataset.ch]) { if (TH.aenderungen[el.dataset.ch](el, e)) rerender(); return; }
    if (!el || !z || !aenderungen[el.dataset.ch]) return;
    const neu = aenderungen[el.dataset.ch](el, e);
    speichere();
    if (neu) rerender(); else renderTop(route());
  });
  document.addEventListener('input', (e) => {
    const el = e.target.closest('[data-in]');
    if (el && DQ.eingaben[el.dataset.in]) { DQ.eingaben[el.dataset.in](el, e); return; }
    if (!el || !z || !eingaben[el.dataset.in]) return;
    eingaben[el.dataset.in](el, e);
    speichere();
  });
  window.addEventListener('hashchange', () => render(true));
  render(true);
})();
