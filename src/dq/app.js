/* Datenqualitäts-Übung – Oberfläche. Wird vom Router in src/app.js aufgerufen; nutzt window.Shell und window.DQEngine. */
(function () {
  'use strict';
  const D = window.DQEngine;
  const FAELLE = (window.DQ_FAELLE || []).slice().sort((a, b) => a.nr - b.nr);
  const GEPLANT = [
    { nr: 1, id: 'bank', titel: 'Kundenstamm', branche: 'Bank · Finanzen' },
    { nr: 2, id: 'material', titel: 'Materialstamm', branche: 'Industrie · Pharma · Lebensmittel' },
    { nr: 3, id: 'gesundheit', titel: 'Klienten und Leistungen', branche: 'Gesundheit · Spitex' },
    { nr: 4, id: 'gemeinde', titel: 'Einwohnerregister', branche: 'Öffentliche Verwaltung' },
    { nr: 5, id: 'kmu', titel: 'Debitoren und Offerten', branche: 'KMU · Bau' },
    { nr: 6, id: 'telekom', titel: 'Abonnemente', branche: 'Telekommunikation' },
    { nr: 7, id: 'versicherung', titel: 'Schadenfälle', branche: 'Versicherung' },
    { nr: 8, id: 'immobilien', titel: 'Mietobjekte', branche: 'Immobilien' },
    { nr: 9, id: 'archiv', titel: 'Archivmetadaten', branche: 'Forschung · Archiv' },
  ];
  const KENNZAHLEN = [
    { id: 'gesamt', text: 'Ein Gesamtscore über alle Regeln', einordnung: 'Einfach zu kommunizieren, aber er mittelt Wichtiges und Unwichtiges zusammen. Ein guter Gesamtwert kann ein kritisches Problem verstecken.' },
    { id: 'dimension', text: 'Ein Score pro Dimension', einordnung: 'Zeigt, welche Art von Problem besteht. Für das Management oft zu technisch, für Data Stewards sehr nützlich.' },
    { id: 'zweck', text: 'Der Score der fachlich kritischen Felder für diesen Zweck', einordnung: 'Am aussagekräftigsten: Er beantwortet die Frage «Reicht die Qualität für das, was wir vorhaben?». Dafür muss jemand den Zweck und die kritischen Felder festlegen.' },
    { id: 'verlauf', text: 'Der Verlauf über die letzten Monate', einordnung: 'Der Verlauf zeigt, ob es besser oder schlechter wird. Das braucht regelmässige Messung, also genau die Hygiene aus Schritt 5. Zusammen mit dem Zweck-Score die stärkste Kombination.' },
  ];

  let fall = null, z = null;
  const S = () => window.Shell;
  const esc = (s) => S().esc(s);
  function lade(id) {
    fall = FAELLE.find((f) => f.id === id) || null;
    z = fall ? D.ladeZustand(S().store(), fall.id) : null;
  }
  function speichere() { if (fall) S().gespeichert(D.speichereZustand(S().store(), fall.id, z)); }
  const link = (s) => `#q/${fall.id}/${s}`;
  const erledigt = (nr) => !!(z && { 1: z.s1.aufgeloest, 2: z.s2.ausgewertet, 3: z.s3.bewertet, 4: z.s4.geprueft, 5: z.s5.massnahmen.length > 0 }[nr]);
  const feldName = (id) => (fall.datensatz.felder.find((f) => f.id === id) || { name: id }).name;
  const zeile = (id) => fall.datensatz.zeilen.find((x) => x._id === id) || {};
  const pct = D.pct;
  const alleRegeln = () => fall.regeln.map((r) => r.id);
  const leer = (v) => (v == null || String(v).trim() === '' ? '<span class="leer">leer</span>' : esc(v));
  const ST = { richtig: '✓ richtig', falsch: '✗ falsch', offen: '– offen', ideal: '✓ ideal', akzeptabel: '◐ vertretbar', weit: '✗ weit weg von der Quelle' };
  const badge = (st) => `<span class="st ${st === 'ideal' ? 'richtig' : st === 'akzeptabel' ? 'teilweise' : st === 'weit' ? 'falsch' : st}">${ST[st] || st}</span>`;
  const mLabel = (m) => `${feldName(m.feld)} in ${m.zeile}: «${zeile(m.zeile)[m.feld] || 'leer'}»`;

  /* ---------- Bausteine ---------- */
  function kopf(nr, lead) {
    const s = D.SCHRITTE[nr - 1];
    return `<p class="kicker">Übung Datenqualität · Schritt ${nr} von 5 · ca. ${s.min} Minuten · ${esc(fall.firma)}</p><h1>${esc(s.titel)}</h1><p class="lead">${lead}</p>`;
  }
  function notizen(nr) {
    return `<div class="notes no-print"><label for="dqn-${nr}">Meine Notizen zu Schritt ${nr}</label>
      <p class="impuls">${esc(fall.notizImpulse[nr - 1])}</p>
      <textarea id="dqn-${nr}" data-in="dq-notiz" data-nr="${nr}" placeholder="Stichworte genügen. Sie finden sie am Ende in «Meine Erkenntnisse».">${esc(z.notizen[nr])}</textarea>
      <div data-saved></div></div>`;
  }
  function tabelle(zeilen, o) {
    o = o || {};
    const reveal = o.reveal || {};
    return `<div class="table-wrap card"><table class="data dq-tab"><thead><tr><th></th>${fall.datensatz.felder.map((f) => `<th>${esc(f.name)}${(o.kritisch || []).includes(f.id) ? ' <span class="krit" title="fachlich kritisch">★</span>' : ''}</th>`).join('')}</tr></thead><tbody>
      ${zeilen.map((r) => `<tr><td class="mono muted">${esc(r._id)}</td>${fall.datensatz.felder.map((f) => {
        const k = `${r._id}:${f.id}`;
        const cls = [];
        if (o.markierbar) cls.push('zk');
        if (o.markiert && o.markiert.has(k) && !reveal[k]) cls.push('mk');
        if (reveal[k]) cls.push(reveal[k]);
        if (o.geaendert && o.geaendert.has(k)) cls.push('chg');
        const act = o.markierbar ? ` data-act="dq-zelle" data-k="${esc(k)}" role="button" tabindex="0" aria-pressed="${o.markiert && o.markiert.has(k)}"` : '';
        return `<td class="${cls.join(' ')}"${act}>${leer(r[f.id])}</td>`;
      }).join('')}</tr>`).join('')}
      </tbody></table></div>`;
  }
  function dimensionenKarte() {
    return `<div class="card"><h3 style="margin-top:0">Die sechs Dimensionen der Datenqualität</h3>
      <ul class="legend">${D.DIMENSIONEN.map((d) => `<li><strong>${esc(d.label)}:</strong> ${esc(d.text)}</li>`).join('')}</ul>
      <p class="small muted" style="margin:0">Diese sechs sind die Kerndimensionen von DAMA UK. Andere Frameworks wie ISO 8000 zählen und benennen sie leicht anders. Mehr dazu im <a href="#theorie/dama">Theorieteil</a>.</p></div>`;
  }

  /* ---------- Start ---------- */
  function viewStart() {
    const karten = GEPLANT.map((g) => {
      const f = FAELLE.find((x) => x.id === g.id);
      if (!f) return `<div class="case disabled"><span class="nr">${g.nr}</span><span class="branche">${esc(g.branche)}</span><h3>${esc(g.titel)}</h3><span class="go muted">folgt in Kürze</span></div>`;
      let begonnen = false;
      try { begonnen = !!S().store().getItem('dg-qualitaet:' + f.id); } catch (e) { /* egal */ }
      return `<button class="case" data-act="dq-waehle" data-id="${f.id}"><span class="nr">${f.nr}</span><span class="branche">${esc(f.branche)}</span><h3>${esc(f.titel)}</h3>
        <span>${esc(f.kurz)}</span><span class="sys">${esc(f.firma)} · ${esc(f.datensatz.name)}</span>
        <span class="go">${begonnen ? 'Weiterarbeiten →' : 'Diesen Fall wählen →'}</span></button>`;
    }).join('');
    return `<div class="page cover">
      <p class="kicker">Übung 1 · Datenqualität</p>
      <h1>Vom Aufräumen zur Datenhygiene</h1>
      <p class="lead">Sie finden die Mängel in einem echten Datenbestand, messen die Qualität, bereinigen sie und sehen dabei, warum Bereinigen allein nie reicht. Am Schluss entscheiden Sie, was an der Quelle passieren müsste, damit die Qualität dauerhaft hoch bleibt.</p>
      <div class="meta"><span>⏱ 45–60 Minuten</span><span>5 Schritte</span><span>🔒 Ihre Eingaben bleiben in Ihrem Browser</span></div>
      <div class="card"><h3 style="margin-top:0">So funktioniert die Übung</h3>
        <ol class="howto">
          <li>Wählen Sie unten den Fall, der Ihrer Branche am nächsten ist.</li>
          <li>Finden, messen, bereinigen: Jede Aufgabe gibt Ihnen sofort eine Rückmeldung.</li>
          <li>Halten Sie am Ende jedes Schritts kurz fest, was Ihnen auffällt.</li>
          <li>«Meine Erkenntnisse» fasst alles zusammen. Im Call fragen wir: <strong>Was hat Sie am meisten überrascht?</strong></li>
        </ol></div>
      <h2>Wählen Sie Ihren Fall</h2>
      <div class="cases">${karten}</div>
      <p class="muted small">Alle Firmen und Personen sind erfunden. Es werden keine Daten an einen Server gesendet.</p></div>`;
  }

  /* ---------- Schritt 1 ---------- */
  function viewS1() {
    const markiert = new Set(z.s1.markiert);
    let reveal = {}, ergebnis = '';
    if (z.s1.aufgeloest) {
      const r = D.pruefeMarkierungen(fall, z.s1.markiert);
      fall.maengel.forEach((m) => { reveal[`${m.zeile}:${m.feld}`] = r.gefunden.includes(m.id) ? 'hit' : 'miss'; });
      r.fehlalarme.forEach((k) => { reveal[k] = 'fa'; });
      ergebnis = `<div class="actions"><span class="score">${r.gefunden.length} von ${fall.maengel.length} Mängeln gefunden</span><span class="muted small">${r.fehlalarme.length} Fehlalarm(e)</span></div>
        <p class="small"><span class="chip-k hit">gefunden</span> <span class="chip-k miss">übersehen</span> <span class="chip-k fa">Fehlalarm, der Wert ist korrekt</span></p>
        ${r.fehlalarme.length ? `<ul class="small">${r.fehlalarme.map((k) => `<li><strong>${esc(feldName(k.split(':')[1]))} in ${esc(k.split(':')[0])}</strong>: ${esc((fall.fehlalarmHinweise || {})[k] || 'Dieser Wert ist korrekt. Ungewohnt heisst nicht falsch.')}</li>`).join('')}</ul>` : ''}`;
    }
    const dimOpts = (sel) => '<option value="">– Dimension wählen –</option>' + D.DIMENSIONEN.map((d) => `<option value="${d.id}" ${sel === d.id ? 'selected' : ''}>${esc(d.label)}</option>`).join('');
    const res = z.s1.dimsLetzt;
    const aufgabeB = !z.s1.aufgeloest ? '' : `<div class="card task"><p class="label">Aufgabe B</p><h3>Welche Dimension ist jeweils verletzt?</h3>
      <div class="table-wrap"><table class="map"><thead><tr><th>Mangel</th><th>Dimension</th><th>Rückmeldung</th></tr></thead><tbody>
      ${fall.maengel.map((m) => { const r = res && res[m.id]; return `<tr><td>${esc(mLabel(m))}</td><td><select data-ch="dq-dim" data-id="${m.id}">${dimOpts(z.s1.dims[m.id])}</select></td>
        <td style="min-width:16rem">${r ? badge(r.status) + (r.status !== 'offen' ? `<div class="fb">${esc(r.status === 'richtig' ? r.erklaerung : 'Richtig wäre: ' + D.dimLabel(m.dimension) + '. ' + r.erklaerung)}</div>` : '') : ''}</td></tr>`; }).join('')}
      </tbody></table></div>
      <div class="actions"><button class="btn" data-act="dq-pruefe1">Prüfen</button>${res ? `<span class="score">${Object.values(res).filter((x) => x.status === 'richtig').length} von ${fall.maengel.length} richtig</span>` : ''}</div></div>`;
    return `<div class="page">${kopf(1, 'Bevor Sie etwas messen: Schauen Sie sich den Datenbestand selbst an. Was fällt Ihnen auf?')}
      <div class="prose">${fall.story}</div>
      <p class="aside"><strong>Zweck:</strong> ${esc(fall.zweck)}</p>
      ${dimensionenKarte()}
      <div class="card task"><p class="label">Aufgabe A</p><h3>Klicken Sie auf alle Zellen, die Ihnen verdächtig vorkommen</h3>
        <p class="small muted">Ein Klick markiert, ein zweiter hebt die Markierung auf. ${z.s1.aufgeloest ? '' : `Markiert: <strong>${markiert.size}</strong>.`} Stichtag für «aktuell»: ${esc(fall.stichtag || 'heute')}.</p>
        <p class="small"><strong>${esc(fall.hinweisGenauigkeit)}</strong></p>
      </div>
      ${tabelle(fall.datensatz.zeilen, { markierbar: !z.s1.aufgeloest, markiert, reveal })}
      ${z.s1.aufgeloest ? ergebnis : '<div class="actions"><button class="btn" data-act="dq-aufloesen">Auflösen</button><span class="muted small">Es sind mehr Mängel versteckt, als man auf den ersten Blick sieht.</span></div>'}
      ${aufgabeB}${notizen(1)}</div>`;
  }

  /* ---------- Schritt 2 ---------- */
  function scoreBlock(titel, regelIds, kritisch) {
    const a = D.auswerten(fall, regelIds);
    const k = D.scoreKritisch(fall, regelIds, kritisch);
    return `<div class="card"><h3 style="margin-top:0">${titel}</h3>
      <p class="big">${pct(a.gesamt.score)} <span class="muted small">Gesamtscore</span></p>
      <p style="margin:0 0 0.6rem"><strong>${pct(k)}</strong> <span class="muted small">kritische Felder (${kritisch.map(feldName).map(esc).join(', ') || 'keine markiert'})</span></p>
      <div class="bars">${D.DIMENSIONEN.map((d) => { const v = a.dim[d.id]; return `<div class="bar"><span>${esc(d.label)}</span><span class="track"><span class="fill" style="width:${v ? v.score * 100 : 0}%"></span></span><span class="mono">${v ? pct(v.score) : 'nicht gemessen'}</span></div>`; }).join('')}</div></div>`;
  }
  function viewS2() {
    const regelZeilen = fall.regeln.map((r) => `<label class="radio ${z.s2.regeln.includes(r.id) ? 'sel' : ''}"><input type="checkbox" data-ch="dq-regel" value="${r.id}" ${z.s2.regeln.includes(r.id) ? 'checked' : ''}>
      <span>${esc(r.text)} <span class="tag">${esc(D.dimLabel(r.dimension))}</span> <span class="muted small">Feld: ${esc(feldName(r.feld))}</span></span></label>`).join('');
    const kritZeilen = fall.datensatz.felder.map((f) => `<label class="pill"><input type="checkbox" data-ch="dq-kritisch" value="${f.id}" ${z.s2.kritisch.includes(f.id) ? 'checked' : ''}> ${esc(f.name)}</label>`).join('');
    let ergebnis = '';
    if (z.s2.ausgewertet) {
      const alle = alleRegeln();
      const aAlle = D.auswerten(fall, alle);
      const kAlle = D.scoreKritisch(fall, alle);
      const schlechtestes = fall.kritischeFelder.map((f) => ({ f, s: aAlle.felder[f] ? aAlle.felder[f].score : 1 })).sort((x, y) => x.s - y.s)[0];
      const fehltKrit = fall.kritischeFelder.filter((f) => !z.s2.kritisch.includes(f));
      const zuvielKrit = z.s2.kritisch.filter((f) => !fall.kritischeFelder.includes(f));
      const unent = fall.maengel.filter((m) => !m.regelErkennbar);
      const kOpt = KENNZAHLEN.map((k) => `<label class="radio ${z.s2.kennzahl === k.id ? 'sel' : ''}"><input type="radio" name="kennzahl" value="${k.id}" data-ch="dq-kennzahl" ${z.s2.kennzahl === k.id ? 'checked' : ''}><span>${esc(k.text)}${z.s2.kennzahl ? `<span class="einordnung">${esc(k.einordnung)}</span>` : ''}</span></label>`).join('');
      const uOpt = fall.maengel.map((m) => `<label class="radio ${z.s2.unentdeckt === m.id ? 'sel' : ''}"><input type="radio" name="unentdeckt" value="${m.id}" data-ch="dq-unentdeckt" ${z.s2.unentdeckt === m.id ? 'checked' : ''}><span>${esc(mLabel(m))}</span></label>`).join('');
      const uRichtig = z.s2.unentdeckt && unent.some((m) => m.id === z.s2.unentdeckt);
      ergebnis = `<h2>Ergebnis</h2><div class="grid2">${scoreBlock('Ihre Auswahl', z.s2.regeln, z.s2.kritisch)}${scoreBlock('Alle Regeln, fachlich kritische Felder', alle, fall.kritischeFelder)}</div>
        <div class="${fehltKrit.length || zuvielKrit.length ? 'warn' : 'good'}"><strong>Kritische Felder:</strong> ${fehltKrit.length || zuvielKrit.length
          ? `Für den Zweck zählen ${fall.kritischeFelder.map(feldName).map(esc).join(', ')}.${fehltKrit.length ? ` Nicht markiert haben Sie: ${fehltKrit.map(feldName).map(esc).join(', ')}.` : ''}${zuvielKrit.length ? ` Für diesen Zweck weniger wichtig: ${zuvielKrit.map(feldName).map(esc).join(', ')}.` : ''}`
          : 'Genau die Felder, die für den Zweck zählen.'} <span class="small">${esc(fall.zweck)}</span></div>
        <div class="aside"><strong>Fallstrick 1, der Gesamtscore täuscht:</strong> Mit allen Regeln liegt der Gesamtscore bei ${pct(aAlle.gesamt.score)}. Das klingt gut. Für den Zweck zählen aber die kritischen Felder: ${pct(kAlle)}, und «${esc(feldName(schlechtestes.f))}» liegt sogar bei ${pct(schlechtestes.s)}. Ein Durchschnitt über viele unkritische, saubere Felder versteckt das Problem.</div>
        <div class="card task"><p class="label">Frage 1</p><h3>Welcher Mangel aus Schritt 1 wird von keiner Regel gefunden?</h3>${uOpt}
          ${z.s2.unentdeckt ? `<div class="${uRichtig ? 'good' : 'warn'}">${uRichtig ? '✓ Genau.' : '✗ Diesen findet eine Regel.'} Von keiner Regel gefunden: <strong>${unent.map(mLabel).map(esc).join('; ')}</strong>. <strong>Fallstrick 2:</strong> Genauigkeit lässt sich mit Regeln nicht messen. Ein falscher, aber plausibler Wert besteht jede Prüfung. Dafür braucht es den Abgleich mit der Wirklichkeit: Rückfrage, Stichprobe, Referenzquelle.</div>` : ''}</div>
        <div class="card task"><p class="label">Frage 2 · Einschätzung, kein richtig oder falsch</p><h3>Welche Kennzahl würden Sie dem Management zeigen?</h3>${kOpt}
          ${z.s2.kennzahl ? '<p class="small muted"><strong>Fallstrick 3:</strong> Man misst gern, was leicht zu messen ist (Formate, leere Felder), statt was für den Zweck zählt.</p>' : ''}</div>`;
    }
    return `<div class="page">${kopf(2, 'Gefühl ist kein Messinstrument. Wählen Sie Prüfregeln und sehen Sie, was eine Qualitätskennzahl zeigt und was sie verschweigt.')}
      <p class="aside"><strong>Zweck:</strong> ${esc(fall.zweck)}</p>
      <div class="card task"><p class="label">Aufgabe A</p><h3>Welche Regeln würden Sie messen?</h3>
        <p class="small muted">Jede Regel prüft jede Zeile. Der Score ist der Anteil bestandener Prüfungen.</p>${regelZeilen}</div>
      <div class="card task"><p class="label">Aufgabe B</p><h3>Welche Felder sind für den Zweck kritisch?</h3><div class="pills">${kritZeilen}</div></div>
      <div class="actions"><button class="btn" data-act="dq-auswerten">${z.s2.ausgewertet ? 'Neu auswerten' : 'Auswerten'}</button></div>
      ${ergebnis}${notizen(2)}</div>`;
  }

  /* ---------- Schritt 3 ---------- */
  function viewS3() {
    const alle = alleRegeln();
    const b = D.bereinige(fall, z.s3.ops);
    const vorher = D.auswerten(fall, alle).gesamt.score;
    const nachher = D.auswerten(fall, alle, b.zeilen).gesamt.score;
    const ops = fall.operationen.map((o) => {
      const an = z.s3.ops.includes(o.id);
      const fb = z.s3.bewertet ? `<span class="einordnung">${o.art === 'gut' ? '<span class="st richtig">✓ gute Bereinigung</span>' : '<span class="st falsch">✗ Fallstrick</span>'} ${esc(o.begruendung)}${o.schaden ? `<br><strong>Schaden:</strong> ${esc(o.schaden)}` : ''}</span>` : '';
      return `<label class="radio ${an ? 'sel' : ''}"><input type="checkbox" data-ch="dq-op" value="${o.id}" ${an ? 'checked' : ''}><span><strong>${esc(o.text)}</strong><span class="einordnung">Aufwand: ${esc(o.aufwand)}</span>${fb}</span></label>`;
    }).join('');
    const delta = nachher - vorher;
    return `<div class="page">${kopf(3, 'Jetzt wird aufgeräumt. Schalten Sie Bereinigungen ein und beobachten Sie den Score. Dann prüfen Sie, ob die Daten wirklich besser geworden sind.')}
      <div class="card"><h3 style="margin-top:0">Fünf Grundsätze für das Bereinigen</h3>
        <ol class="small" style="margin:0;padding-left:1.2rem">
          <li><strong>Original nicht überschreiben.</strong> Bereinigte Daten daneben ablegen, das Original bleibt unverändert.</li>
          <li><strong>Jede Änderung dokumentieren</strong> (Lineage): was, wann, warum, durch wen.</li>
          <li><strong>Regeln statt Handarbeit:</strong> nur so ist es wiederholbar und prüfbar.</li>
          <li><strong>Platzhalter sind keine Daten.</strong> Eine Lücke bleibt eine Lücke.</li>
          <li><strong>Im Zweifel zurück an die Quelle.</strong> Wer erfasst hat, weiss es meist besser.</li>
        </ol></div>
      <div class="card task"><p class="label">Aufgabe</p><h3>Welche Bereinigungen wenden Sie an?</h3>${ops}
        <div class="actions"><span class="score">Score ${pct(vorher)} → ${pct(nachher)}</span><span class="muted small">${delta > 0 ? `+${Math.round(delta * 1000) / 10} Prozentpunkte` : 'unverändert'} (alle Regeln aus Schritt 2)</span>
        ${z.s3.bewertet ? '' : '<button class="btn" data-act="dq-bewerten">Sind die Daten wirklich besser?</button>'}</div>
        ${z.s3.bewertet ? `<div class="${b.schaeden.length ? 'warn' : 'good'}"><strong>Wirklich behoben: ${b.behoben.length} von ${fall.maengel.length} Mängeln. Neue Schäden: ${b.schaeden.length}.</strong> ${b.schaeden.length ? (delta > 0 ? 'Der Score ist trotzdem gestiegen: Er belohnt Platzhalter, Löschen und grobes Zusammenführen, weil die Fehler aus der Messung verschwinden, nicht aus der Welt.' : 'Der Score hat sich hier kaum bewegt, die Schäden sind trotzdem real. Probieren Sie Platzhalter oder Löschen: Dann steigt der Score, obwohl die Daten schlechter werden.') : 'Saubere Arbeit. Achten Sie auf den Aufwand: Was nur mit Rückfragen lösbar ist, wird bei 40 000 Datensätzen teuer.'}</div>` : ''}
      </div>
      <h3>Der Datenbestand nach Ihrer Bereinigung</h3>
      <p class="small muted">Geänderte Zellen sind markiert.${b.entfernt.length ? ` <strong>Entfernt:</strong> ${b.entfernt.map((id) => `${esc(id)} (${esc(zeile(id).nachname || zeile(id)[fall.datensatz.felder[1].id] || '')})`).join(', ')}.` : ''}</p>
      ${tabelle(b.zeilen, { geaendert: b.geaendert })}
      ${notizen(3)}</div>`;
  }

  /* ---------- Schritt 4 ---------- */
  function viewS4() {
    const res = z.s4.geprueft ? D.pruefeLeiter(fall, z.s4.antworten) : null;
    const leiter = D.LEITER.map((l, i) => `<tr><td class="mono muted">${i + 1}</td><td><strong>${esc(l.label)}</strong></td><td class="small">${esc(l.wiederholbar)}</td><td class="small">${esc(l.sichtbar)}</td><td class="small">${esc(l.zustaendig)}</td></tr>`).join('');
    const opts = (sel) => '<option value="">– wählen –</option>' + D.LEITER.concat([D.AGENT]).map((l) => `<option value="${l.id}" ${sel === l.id ? 'selected' : ''}>${esc(l.label)}</option>`).join('');
    const sit = fall.leiterSituationen.map((s) => `<tr><td>${esc(s.text)}</td><td><select data-ch="dq-leiter" data-id="${s.id}">${opts(z.s4.antworten[s.id])}</select>
      ${res ? `<div style="margin-top:0.4rem">${badge(res[s.id].status)}</div><div class="loesung"><strong>Ideal:</strong> ${esc(D.leiterLabel(s.ideal))}. ${esc(s.erklaerung)}</div>` : ''}</td></tr>`).join('');
    return `<div class="page">${kopf(4, 'Bereinigt wird überall, von der Excel-Liste bis zum Quellsystem. Je näher an der Quelle, desto seltener muss man es wieder tun.')}
      <h2>Die Werkzeugleiter</h2>
      <p class="small muted">Von oben («weit weg von der Quelle») nach unten («an der Quelle»). Die drei Fragen pro Sprosse: Ist es wiederholbar? Ist es sichtbar und nachvollziehbar? Wer ist zuständig?</p>
      <div class="card table-wrap"><table><thead><tr><th></th><th>Wo</th><th>Wiederholbar?</th><th>Sichtbar?</th><th>Zuständig</th></tr></thead><tbody>${leiter}
        <tr class="quer"><td class="mono muted">↔</td><td><strong>${esc(D.AGENT.label)}</strong><br><span class="small muted">quer dazu, auf jeder Sprosse einsetzbar</span></td><td class="small">${esc(D.AGENT.wiederholbar)}</td><td class="small">${esc(D.AGENT.sichtbar)}</td><td class="small">${esc(D.AGENT.zustaendig)}</td></tr></tbody></table></div>
      <div class="card task"><p class="label">Aufgabe · mehrere Antworten können vertretbar sein</p><h3>Wo sollte das idealerweise passieren?</h3>
        <div class="table-wrap"><table class="map"><thead><tr><th>Situation</th><th>Ort</th></tr></thead><tbody>${sit}</tbody></table></div>
        <div class="actions">${z.s4.geprueft ? '' : '<button class="btn" data-act="dq-einordnen">Einordnung zeigen</button>'}</div></div>
      ${notizen(4)}</div>`;
  }

  /* ---------- Schritt 5 ---------- */
  function diagramm(sim) {
    const W = 760, H = 280, L = 48, R = 190, T = 16, B = 34;
    const lo = Math.min(0.5, ...sim.nurBereinigung, ...sim.ihre);
    const y = (v) => T + (1 - (v - lo) / (1 - lo)) * (H - T - B);
    const x = (i) => L + (i / 12) * (W - L - R);
    const pfad = (werte) => werte.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const ticks = [];
    for (let v = Math.ceil(lo * 10) / 10; v <= 1.0001; v += 0.1) ticks.push(Math.round(v * 10) / 10);
    const reihe = (werte, farbe, name) => `<path d="${pfad(werte)}" fill="none" stroke="${farbe}" stroke-width="2" stroke-linejoin="round"/>` +
      werte.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="9" fill="transparent"><title>${name}, Monat ${i}: ${pct(v)}</title></circle><circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${farbe}" stroke="#fff" stroke-width="2" pointer-events="none"/>`).join('') +
      `<text x="${x(12) + 10}" y="${y(werte[12]) + 4}" font-size="12" fill="#12151c">${name}: ${pct(werte[12])}</text>`;
    const nurY = y(sim.nurBereinigung[12]), ihreY = y(sim.ihre[12]);
    const versatz = Math.abs(nurY - ihreY) < 16 ? 9 : 0;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Datenqualität über 12 Monate" class="chart">
      ${ticks.map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#e6e8ed"/><text x="${L - 8}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#868b96">${Math.round(v * 100)} %</text>`).join('')}
      ${[0, 3, 6, 9, 12].map((i) => `<text x="${x(i)}" y="${H - 12}" font-size="11" text-anchor="middle" fill="#868b96">${i === 0 ? 'nach Bereinigung' : 'Monat ' + i}</text>`).join('')}
      <g transform="translate(0,${nurY > ihreY ? versatz : -versatz})">${reihe(sim.nurBereinigung, '#e8590c', 'Nur einmal bereinigt')}</g>
      ${reihe(sim.ihre, '#2743d6', 'Ihre Massnahmen')}
    </svg>`;
  }
  function viewS5() {
    const k = D.kosten(z.s5.massnahmen);
    const sim = D.simuliere(fall, z.s5.massnahmen);
    const set = new Set(z.s5.massnahmen);
    const ursachen = fall.ursachen.map((u) => `<tr><td>${esc(u.ursache)}</td><td class="small">${u.mangelIds.map((id) => esc(mLabel(fall.maengel.find((m) => m.id === id)))).join('<br>')}</td><td class="small"><strong>${esc((D.MASSNAHMEN.find((m) => m.id === u.massnahme) || {}).label)}</strong></td></tr>`).join('');
    const massn = D.MASSNAHMEN.map((m) => {
      const an = set.has(m.id);
      const zuTeuer = !an && k + m.kosten > D.BUDGET;
      return `<label class="radio ${an ? 'sel' : ''} ${zuTeuer ? 'dis' : ''}"><input type="checkbox" data-ch="dq-massnahme" value="${m.id}" ${an ? 'checked' : ''} ${zuTeuer ? 'disabled' : ''}>
        <span><strong>${esc((fall.hygiene.labels || {})[m.id] || m.label)}</strong> <span class="tag">${esc(m.ort)}</span> <span class="muted small">${m.kosten} Punkte</span></span></label>`;
    }).join('');
    let lehre = 'Ohne Massnahmen an der Quelle sinkt die Qualität nach der einmaligen Bereinigung Monat für Monat wieder, weil täglich neue Mängel erfasst werden.';
    if (set.has('monitoring') && !set.has('owner')) lehre = 'Ihr Alarm meldet zuverlässig, aber niemand ist zuständig, die Mängel zu beheben. Monitoring ohne Owner entdeckt, behebt aber nicht.';
    else if (set.has('periodisch') && !set.has('eingabe') && !set.has('auswahl')) lehre = 'Die Quartalsbereinigung erzeugt ein Sägezahnmuster: hoch, sinken, hoch, sinken. Sie putzen dauerhaft hinterher, und das jedes Quartal wieder.';
    else if (set.has('owner') && set.has('monitoring') && (set.has('eingabe') || set.has('auswahl'))) lehre = 'Weniger neue Mängel an der Quelle, dazu jemand, der den Alarm sieht und zuständig ist: Die Qualität bleibt oben. Das ist Datenhygiene.';
    else if (z.s5.massnahmen.length) lehre = 'Schon besser. Probieren Sie, was passiert, wenn Massnahmen an der Quelle, ein Owner und eine Kennzahl mit Alarm zusammenkommen.';
    return `<div class="page">${kopf(5, 'Bereinigung ist eine Momentaufnahme. Dauerhafte Qualität entsteht, wenn Mängel gar nicht erst entstehen und jemand hinschaut.')}
      <h2>Woher kommen die Mängel?</h2>
      <div class="card table-wrap"><table><thead><tr><th>Ursache an der Quelle</th><th>Mängel aus Schritt 1</th><th>Passende Massnahme</th></tr></thead><tbody>${ursachen}</tbody></table></div>
      <div class="card task"><p class="label">Simulation über 12 Monate</p><h3>Wählen Sie Massnahmen. Ihr Budget: ${D.BUDGET} Punkte</h3>
        <p class="small muted">Beide Linien starten direkt nach einer einmaligen Bereinigung. Danach kommen jeden Monat neue Daten dazu, und mit ihnen neue Mängel. Das Modell ist vereinfacht, die Richtung stimmt.</p>
        <div class="massn">${massn}</div><p class="score" style="margin:0.6rem 0 1rem">Verbraucht: ${k} von ${D.BUDGET} Punkten</p>
        <div>${diagramm(sim)}<p class="small muted" style="margin:0.2rem 0 0">Fahren Sie über die Punkte für die Werte. <span class="lg" style="background:#e8590c"></span> Nur einmal bereinigt <span class="lg" style="background:#2743d6"></span> Ihre Massnahmen</p></div>
        <div class="${sim.ihre[12] >= 0.9 ? 'good' : 'warn'}">${esc(lehre)}</div>
        <details class="small"><summary>Werte als Tabelle</summary><div class="table-wrap"><table><thead><tr><th>Monat</th>${sim.ihre.map((_, i) => `<th>${i}</th>`).join('')}</tr></thead><tbody>
          <tr><td>Nur einmal bereinigt</td>${sim.nurBereinigung.map((v) => `<td class="mono">${pct(v)}</td>`).join('')}</tr>
          <tr><td>Ihre Massnahmen</td>${sim.ihre.map((v) => `<td class="mono">${pct(v)}</td>`).join('')}</tr></tbody></table></div></details>
      </div>
      <div class="card task"><p class="label">Ihre Haltung</p><h3>Wer müsste sich bei Ihnen bewegen, damit Sie nicht mehr hinterherputzen?</h3>
        <textarea data-in="dq-haltung" placeholder="Zum Beispiel: Der Fachbereich, der erfasst, müsste …">${esc(z.s5.haltung)}</textarea><div data-saved></div></div>
      ${notizen(5)}</div>`;
  }

  /* ---------- Erkenntnisse ---------- */
  function viewE() {
    const fehlend = D.SCHRITTE.filter((s) => !erledigt(s.nr));
    return `<div class="page"><p class="kicker">Übung Datenqualität · ${esc(fall.firma)}</p><h1>Meine Erkenntnisse</h1>
      <p class="lead">Alles, was Sie gefunden, gemessen und entschieden haben, auf einer Seite. Damit sind Sie für die Diskussion im Call vorbereitet.</p>
      <div class="hard"><label for="dq-ue">Was hat Sie an dieser Übung am meisten überrascht?</label>
        <p class="small muted" style="margin:0 0 0.6rem">Diese Frage stellen wir im Call. Ein, zwei Sätze genügen.</p>
        <textarea id="dq-ue" data-in="dq-ueberrascht" placeholder="Am meisten überrascht hat mich …">${esc(z.ueberrascht)}</textarea><div data-saved></div></div>
      ${fehlend.length ? `<div class="warn no-print">Noch nicht bearbeitet: ${fehlend.map((s) => `<a href="${link(s.nr)}">Schritt ${s.nr} (${esc(s.titel)})</a>`).join(', ')}. Die Zusammenfassung funktioniert trotzdem.</div>` : ''}
      <div class="actions"><button class="btn accent" data-act="dq-kopieren">In Zwischenablage kopieren</button>
        <button class="btn secondary" data-act="dq-drucken">Drucken / als PDF speichern</button>
        <button class="btn secondary" data-act="dq-txt">Als Textdatei herunterladen</button></div>
      <pre class="summary" id="dq-summary">${esc(D.zusammenfassung(fall, z))}</pre>
      <p class="no-print" style="margin-top:2rem"><a href="#qualitaet">← Einen anderen Fall ausprobieren</a> · <a href="#">Zur Übungsauswahl</a></p></div>`;
  }

  /* ---------- Rahmen ---------- */
  function render(r) {
    if (r.view === 'q') {
      if (!fall || fall.id !== r.id) lade(r.id);
      if (!fall) { location.hash = '#qualitaet'; return null; }
    } else { fall = null; z = null; }
    if (!fall) return { html: viewStart(), crumb: 'Übung 1 · Datenqualität', steps: '', right: '', nav: '', title: 'Datenqualität' };
    const html = r.schritt === 'e' ? viewE() : [null, viewS1, viewS2, viewS3, viewS4, viewS5][Math.min(5, Math.max(1, r.schritt))]();
    const steps = D.SCHRITTE.map((s) => `<a href="${link(s.nr)}" class="${erledigt(s.nr) ? 'done' : ''}" ${r.schritt === s.nr ? 'aria-current="step"' : ''}><span class="n">${erledigt(s.nr) ? '✓' : s.nr}</span>${esc(s.titel)}</a>`).join('') +
      `<a href="${link('e')}" ${r.schritt === 'e' ? 'aria-current="step"' : ''}><span class="n">★</span>Meine Erkenntnisse</a>`;
    const ziele = [1, 2, 3, 4, 5, 'e'];
    const i = ziele.indexOf(r.schritt);
    const titel = (s) => (s === 'e' ? 'Meine Erkenntnisse' : D.SCHRITTE[s - 1].titel);
    const prev = i > 0 ? `<a href="${link(ziele[i - 1])}"><span class="k">← Zurück</span><span class="t">${esc(titel(ziele[i - 1]))}</span></a>` : '<a href="#qualitaet"><span class="k">← Zurück</span><span class="t">Fallauswahl</span></a>';
    const next = i < ziele.length - 1 ? `<a class="next" href="${link(ziele[i + 1])}"><span class="k">Weiter →</span><span class="t">${esc(titel(ziele[i + 1]))}</span></a>` : '';
    return { html, crumb: `Datenqualität · Fall ${fall.nr}: ${fall.titel}`, steps,
      right: '<a class="btn-ghost" href="#qualitaet">Fall wechseln</a><button class="btn-ghost" data-act="dq-reset">Zurücksetzen</button>',
      nav: `<div class="nav-row">${prev}${next}</div>`, title: `${fall.titel} · Datenqualität` };
  }

  const toggle = (arr, v, an) => { const s = arr.filter((x) => x !== v); if (an) s.push(v); return s; };
  const aktionen = {
    'dq-waehle': (el) => { lade(el.dataset.id); location.hash = link(1); },
    'dq-reset': () => { if (!confirm(`Alle Eingaben und Notizen für «${fall.titel}» löschen?`)) return; z = D.leererZustand(); speichere(); location.hash = link(1); S().rerender(); },
    'dq-zelle': (el) => { const k = el.dataset.k; z.s1.markiert = toggle(z.s1.markiert, k, !z.s1.markiert.includes(k)); speichere(); S().rerender(); },
    'dq-aufloesen': () => { z.s1.aufgeloest = true; speichere(); S().rerender(); },
    'dq-pruefe1': () => { const r = D.pruefeDimensionen(fall, z.s1.dims); z.s1.dimsLetzt = r; if (!z.s1.dimsErst && Object.values(r).some((x) => x.status !== 'offen')) z.s1.dimsErst = r; speichere(); S().rerender(); },
    'dq-auswerten': () => { z.s2.ausgewertet = true; speichere(); S().rerender(); },
    'dq-bewerten': () => { z.s3.bewertet = true; speichere(); S().rerender(); },
    'dq-einordnen': () => { z.s4.geprueft = true; speichere(); S().rerender(); },
    'dq-kopieren': () => S().kopiere(D.zusammenfassung(fall, z)),
    'dq-drucken': () => window.print(),
    'dq-txt': () => S().download(`erkenntnisse-datenqualitaet-${fall.id}.txt`, D.zusammenfassung(fall, z)),
  };
  const aenderungen = {
    'dq-dim': (el) => { z.s1.dims[el.dataset.id] = el.value; },
    'dq-regel': (el) => { z.s2.regeln = toggle(z.s2.regeln, el.value, el.checked); return z.s2.ausgewertet; },
    'dq-kritisch': (el) => { z.s2.kritisch = toggle(z.s2.kritisch, el.value, el.checked); return z.s2.ausgewertet; },
    'dq-unentdeckt': (el) => { z.s2.unentdeckt = el.value; return true; },
    'dq-kennzahl': (el) => { z.s2.kennzahl = el.value; return true; },
    'dq-op': (el) => { z.s3.ops = toggle(z.s3.ops, el.value, el.checked); return true; },
    'dq-leiter': (el) => { z.s4.antworten[el.dataset.id] = el.value; return z.s4.geprueft; },
    'dq-massnahme': (el) => {
      const neu = toggle(z.s5.massnahmen, el.value, el.checked);
      if (D.kosten(neu) > D.BUDGET) { el.checked = false; S().toast('Budget überschritten'); return false; }
      z.s5.massnahmen = neu; return true;
    },
  };
  const eingaben = {
    'dq-notiz': (el) => { z.notizen[el.dataset.nr] = el.value; },
    'dq-haltung': (el) => { z.s5.haltung = el.value; },
    'dq-ueberrascht': (el) => { z.ueberrascht = el.value; const s = document.getElementById('dq-summary'); if (s) s.textContent = D.zusammenfassung(fall, z); },
  };
  const mitSpeichern = (map) => Object.fromEntries(Object.entries(map).map(([k, fn]) => [k, (el, e) => { const r = fn(el, e); speichere(); return r; }]));

  window.DQApp = { render, aktionen, aenderungen: mitSpeichern(aenderungen), eingaben: mitSpeichern(eingaben), faelle: FAELLE };
})();
