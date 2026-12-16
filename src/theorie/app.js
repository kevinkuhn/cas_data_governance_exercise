/* Theorie «Datenqualität bewerten» – Oberfläche. Wird vom Router in src/app.js aufgerufen; nutzt window.Shell und window.TheorieInhalt. */
(function () {
  'use strict';
  const T = window.TheorieInhalt;
  const S = () => window.Shell;
  const esc = (s) => S().esc(s);
  let z = null;
  const zustand = () => { if (!z) z = T.ladeZustand(S().store()); return z; };
  const speichere = () => S().gespeichert(T.speichereZustand(S().store(), z));

  const ST = { richtig: '✓ passt', teilweise: '◐ vertretbar', falsch: '✗ eher nicht', offen: '– offen' };
  const badge = (st, text) => `<span class="st ${st}">${esc(text || ST[st])}</span>`;
  const abschnitt = (id, kicker, titel, quelle, inhalt) => `<section class="th-unit" id="th-${id}">
    <p class="kicker">${kicker}</p><h2>${titel}</h2>${quelle ? `<p class="th-src">${quelle}</p>` : ''}${inhalt}</section>`;
  const bezug = (html) => `<div class="th-bezug"><strong>Bezug zu Übung 1</strong>${html}</div>`;
  const proCon = (pro, con) => `<div class="th-two"><div class="th-pro"><h4>Stärken</h4><ul>${pro.map((p) => `<li>${p}</li>`).join('')}</ul></div>
    <div class="th-con"><h4>Grenzen</h4><ul>${con.map((p) => `<li>${p}</li>`).join('')}</ul></div></div>`;

  function frage(id) {
    const f = T.FRAGEN[id], a = zustand().fragen[id] || '', r = T.bewerteFrage(id, a);
    return `<div class="card task"><p class="label">Selbstcheck</p><h3>${esc(f.frage)}</h3>
      <div class="th-opts">${f.optionen.map((o) => `<label><input type="radio" name="th-${id}" value="${o.id}" data-ch="th-frage" data-id="${id}" ${a === o.id ? 'checked' : ''}> ${esc(o.text)}</label>`).join('')}</div>
      ${r.status !== 'offen' ? `<div class="th-fb ${r.status}">${esc(r.text)}</div>` : ''}</div>`;
  }

  /* ---------- Abschnitte ---------- */
  function ueberblick() {
    const k = (id, q, n, d) => `<a href="#theorie/${id}"><span class="q">${q}</span><span class="n">${n}</span><span class="d">${d}</span></a>`;
    return `<section class="th-unit th-first" id="th-ueberblick">
      <h2>Überblick: Welche Frage beantwortet welches Framework?</h2>
      <p>Das Wichtigste vorweg: Die fünf Ansätze konkurrieren nicht miteinander. Sie liegen auf verschiedenen Ebenen.
        DAMA DMBOK ist der Rahmen, die anderen beantworten je eine Teilfrage.</p>
      <div class="th-frame"><span class="fl">Rahmen: DAMA DMBOK, Datenqualität als eines von elf Wissensgebieten des Datenmanagements</span>
        <div class="th-map">
          ${k('dama', 'Was messen wir?', 'Dimensionen (DAMA)', 'Sechs Kerndimensionen, genau die sechs aus Übung 1.')}
          ${k('testarten', 'Wie prüfen wir?', 'Testarten (Günther et al.)', 'Individuell → formbezogen → inhaltsbezogen: Wie viel Kontextwissen braucht ein Test?')}
          ${k('tdqm', 'In welcher Reihenfolge?', 'TDQM-Zyklus (Wang)', 'Define → Measure → Analyze → Improve, immer wieder.')}
          ${k('dqmm', 'Wie weit sind wir?', 'Reifegradmodell (DQMM)', 'Von «Einzelne putzen von Hand» bis «Qualität ist im Prozess eingebaut».')}
          ${k('bidqi', 'Warum lohnt es sich?', 'BIDQI (Spruit &amp; van der Linden)', 'Welche Qualitätsmerkmale welche Geschäftsschäden verursachen.')}
        </div></div>
      <p class="small muted">Ein Satz zum Merken: <em>DAMA sagt, was dazugehört, Dimensionen sagen, was wir messen, Testarten sagen, wie wir prüfen,
        TDQM sagt, in welcher Reihenfolge wir arbeiten, das Reifegradmodell sagt, wo die Organisation steht, und BIDQI sagt, warum sich das lohnt.</em></p>
    </section>`;
  }

  function dama() {
    const zeilen = [
      ['Completeness', 'Vollständigkeit', 'Der Wert ist vorhanden, wo er nötig ist.', 'Strasse fehlt bei Frau Nguyen'],
      ['Validity', 'Gültigkeit', 'Format und Wertebereich stimmen.', 'PLZ «80O1» mit Buchstabe O'],
      ['Uniqueness', 'Eindeutigkeit', 'Jedes Objekt gibt es nur einmal.', 'Anna Muster ist doppelt erfasst'],
      ['Consistency', 'Konsistenz', 'Werte passen zueinander und sind einheitlich.', 'PLZ 8001, Ort Bern'],
      ['Timeliness', 'Aktualität', 'Der Wert ist aktuell genug für den Zweck.', 'Adresse zuletzt 2016 bestätigt'],
      ['Accuracy', 'Genauigkeit', 'Der Wert stimmt mit der Wirklichkeit überein.', 'Geburtsdatum Keller: Zahlendreher'],
    ];
    return abschnitt('dama', 'Rahmen', 'DAMA DMBOK: das Nachschlagewerk des Datenmanagements',
      'DAMA International (2017): <em>DAMA-DMBOK – Data Management Body of Knowledge</em>, 2. Aufl. Dimensionen: DAMA UK Working Group (2013): <em>The Six Primary Dimensions for Data Quality Assessment</em>.',
      `<h3>Kernidee</h3>
      <p>Das DMBOK ist kein Verfahren, sondern ein <strong>Wissenskörper</strong>: Es beschreibt, was gutes Datenmanagement umfasst,
        mit gemeinsamen Begriffen, Rollen und Aktivitäten. Im «DAMA-Rad» steht <strong>Data Governance</strong> in der Mitte,
        rundherum zehn weitere Wissensgebiete, etwa Datenarchitektur, Datenmodellierung, Stamm- und Referenzdaten, Metadaten und Datensicherheit.
        <strong>Datenqualität</strong> ist eines davon. Wer «nach DAMA» arbeitet, übernimmt vor allem dessen Vokabular und Rollenverständnis.</p>
      <h3>Was das DMBOK zur Datenqualität sagt</h3>
      <ul>
        <li><strong>Dimensionen</strong> als gemeinsame Sprache. Verbreitet sind die sechs Kerndimensionen von DAMA UK (siehe Tabelle). Eine einzig richtige Liste gibt es nicht.</li>
        <li><strong>Verbesserungszyklus</strong> nach Shewhart und Deming: <strong>Plan – Do – Check – Act</strong>. Plan: Probleme einschätzen, Ursachen finden, Massnahmen planen. Do: Ursachen beheben, Kontrollen einbauen. Check: messen, ob die Schwellenwerte eingehalten sind. Act: bei Abweichung handeln, dann von vorn.</li>
        <li><strong>Rollen</strong>: Data Owner (fachlich verantwortlich), Data Steward (kümmert sich im Alltag um Definitionen, Regeln und Mängel), Data Producer und Data Consumer.</li>
        <li><strong>Prävention vor Korrektur</strong>: Fehler an der Quelle zu verhindern ist billiger, als hinterher zu bereinigen.</li>
      </ul>
      <div class="table-wrap"><table><thead><tr><th>DAMA UK (2013)</th><th>In Übung 1</th><th>Kurzdefinition</th><th>Beispiel Bank Rosenau</th></tr></thead>
        <tbody>${zeilen.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      ${bezug('<p>Übung 1 arbeitet mit genau diesen sechs DAMA-UK-Dimensionen. Auch die Haltung «Prävention vor Korrektur» ist der Kern von Schritt 5 (Datenhygiene), und der Data Owner taucht dort als Massnahme auf.</p>')}
      ${proCon(['Gemeinsame Sprache über Firmen- und Ländergrenzen', 'Ordnet Datenqualität in das ganze Datenmanagement ein (Governance, Metadaten, Stammdaten)', 'Basis für die Zertifizierung CDMP und viele Behörden-Frameworks'],
        ['Beschreibt <em>was</em>, kaum <em>wie konkret</em>: kein Rezept', 'Umfangreich, für KMU schnell überdimensioniert', 'Dimensionen-Listen variieren je nach Quelle (bei BIDQI fehlen z. B. Gültigkeit und Eindeutigkeit)'])}
      ${frage('dama')}`);
  }

  function tdqm() {
    const zz = zustand();
    const r = T.bewerteTdqm(zz.tdqm);
    const opts = (sel) => '<option value="">– wählen –</option>' + T.PHASEN.map((p) => `<option value="${p.id}" ${sel === p.id ? 'selected' : ''}>${p.label}</option>`).join('');
    const ph = (nr, en, de, text) => `<div class="ph"><b>${nr} · ${en}</b><i>${de}</i><br>${text}</div>`;
    return abschnitt('tdqm', 'Prozess', 'TDQM: Total Data Quality Management',
      'Wang, R. Y. (1998): A Product Perspective on Total Data Quality Management. <em>Communications of the ACM</em> 41(2), 58–65. Entstanden im TDQM-Programm am MIT.',
      `<h3>Kernidee</h3>
      <p>TDQM überträgt <strong>Total Quality Management</strong> aus der Fertigung auf Daten. Der Schlüsselgedanke:
        Informationen sind ein <strong>Produkt</strong> (Information Product, IP). Wie ein Auto entsteht es aus Rohmaterial (Rohdaten) in einem
        Herstellungsprozess, und über seine Qualität urteilt am Ende der <strong>Konsument</strong>, nicht die IT. Ziel ist, hochwertige
        Informationsprodukte an die Nutzenden zu liefern, und zwar <strong>laufend</strong>, nicht als einmaliges Projekt.</p>
      <h3>Aufbau: vier Phasen, ein Kreislauf</h3>
      <div class="th-cycle">
        ${ph(1, 'Define', 'Definieren', 'Was ist das Informationsprodukt, wofür wird es gebraucht, welche Qualitätsdimensionen sind wichtig?')}<span class="arr">→</span>
        ${ph(2, 'Measure', 'Messen', 'Qualitätsmetriken entwickeln und erheben, auch die Sicht der Nutzenden (Fragebogen).')}<span class="arr">→</span>
        ${ph(3, 'Analyze', 'Analysieren', 'Ursachen der Probleme finden und die Auswirkungen schlechter Qualität berechnen.')}<span class="arr">→</span>
        ${ph(4, 'Improve', 'Verbessern', 'Massnahmen entlang der wichtigen Dimensionen, dann zurück zu Define.')}<span class="arr">↺</span>
      </div>
      <p>Wang nennt vier <strong>Rollen</strong> rund um ein Informationsprodukt:</p>
      <ul>
        <li><strong>Information Suppliers</strong> erfassen oder sammeln die Daten (Bank: Filialen, Kundenberatung).</li>
        <li><strong>Information Manufacturers</strong> bauen und betreiben Systeme und Datenflüsse (IT, Data Engineering).</li>
        <li><strong>Information Consumers</strong> nutzen das Produkt in ihrer Arbeit (Operations, das den AGB-Versand macht).</li>
        <li><strong>IP Managers</strong> verantworten den ganzen Herstellungsprozess (am ehesten der Data Owner).</li>
      </ul>
      <div class="aside">Ein schönes Detail aus Wangs Fallbeispiel: Die «Hersteller» bewerteten die Vollständigkeit eines Datenprodukts mit 7,6 von 10, die Konsumenten sahen das ganz anders. Qualität ist relativ zum Zweck.</div>
      <h3>Verwandte Zyklen</h3>
      <div class="table-wrap"><table><thead><tr><th>Zyklus</th><th>Herkunft</th><th>Phasen</th><th>Unterschied</th></tr></thead><tbody>
        <tr><td>TDQM</td><td>Wang 1998 (MIT)</td><td>Define · Measure · Analyze · Improve</td><td>Daten als Produkt, Sicht der Nutzenden</td></tr>
        <tr><td>PDCA</td><td>Shewhart/Deming, im DMBOK</td><td>Plan · Do · Check · Act</td><td>Allgemeiner Verbesserungszyklus</td></tr>
        <tr><td>DMAIC</td><td>Six Sigma</td><td>Define · Measure · Analyze · Improve · <strong>Control</strong></td><td>Wie TDQM plus «Control»: die Verbesserung absichern</td></tr>
      </tbody></table></div>
      ${bezug('<p>Die fünf Schritte von Übung 1 sind im Kern ein TDQM-Durchlauf. Der Zweck aus der Story ist das «Define», Schritt 5 mit Monitoring und Owner schliesst den Kreis. Probieren Sie die Zuordnung selbst.</p>')}
      <div class="card task"><p class="label">Selbstcheck</p><h3>Welcher TDQM-Phase entspricht jeder Schritt von Übung 1 am ehesten?</h3>
        <div class="table-wrap"><table><thead><tr><th>Schritt in Übung 1</th><th>TDQM-Phase</th>${zz.tdqmGeprueft ? '<th>Rückmeldung</th>' : ''}</tr></thead><tbody>
        ${T.TDQM_ZUORDNUNG.map((s, i) => `<tr><td>${esc(s.schritt)}</td><td><select data-ch="th-tdqm" data-i="${i}" aria-label="Phase für Schritt ${i + 1}">${opts(zz.tdqm[i])}</select></td>
          ${zz.tdqmGeprueft ? `<td style="min-width:16rem">${badge(r[i].status)}${r[i].status !== 'offen' ? `<div class="fb">${esc(r[i].erklaerung)}</div>` : ''}</td>` : ''}</tr>`).join('')}
        </tbody></table></div>
        <div class="actions"><button class="btn" data-act="th-tdqm-pruefen">Prüfen</button></div></div>
      ${proCon(['Klare, leicht vermittelbare Reihenfolge', 'Sicht der Nutzenden statt der IT: Qualität heisst Eignung für den Zweck', 'Betont das Dauerhafte: ein Kreislauf, kein Projekt'],
        ['Sagt wenig zu Organisation und Reifegrad', 'Ursprünglich akademisch, die Messung per Fragebogen ist aufwendig', 'Ohne «Control» (wie bei DMAIC) verpufft die Verbesserung leicht'])}`);
  }

  function dqmm() {
    const zz = zustand();
    const hatAntwort = zz.reife.some(Boolean);
    const r = T.reifestufe(zz.reife);
    const s = T.STUFEN[r.stufe - 1];
    return abschnitt('dqmm', 'Organisation', 'Reifegradmodelle (DQMM): Wie weit ist die Organisation?',
      'Es gibt nicht <em>das</em> DQMM, sondern mehrere Modelle, die sich am Capability Maturity Model (CMM) der Softwareentwicklung orientieren. Häufig zitiert: Ryu, Park &amp; Park (2006), A Data Quality Management Maturity Model, <em>ETRI Journal</em> 28(2), 191–204; ausserdem Loshin (2011) sowie Modelle von Beratungs- und Softwarefirmen.',
      `<h3>Kernidee</h3>
      <p>Ein Reifegradmodell misst nicht die Daten, sondern die <strong>Fähigkeit der Organisation</strong>, gute Daten hervorzubringen.
        Es beschreibt Stufen von «zufällig und personenabhängig» bis «gemessen, gesteuert und laufend verbessert». Der Nutzen:
        eine ehrliche Standortbestimmung und eine <strong>Roadmap</strong>. Man springt nicht von Stufe 1 auf 5, sondern nimmt die nächste Stufe.</p>
      <h3>Aufbau: typische fünf Stufen (nach der CMM-Logik)</h3>
      <div class="th-stairs">${T.STUFEN.map((st) => `<div class="${hatAntwort && st.nr === r.stufe ? 'on' : ''}" style="--h:${4 + st.nr * 1.5}rem"><b>${st.nr} · ${st.name}</b>${esc(st.text)}</div>`).join('')}</div>
      <div class="aside"><strong>Varianten:</strong> Ryu et al. (2006) haben nur <strong>vier</strong> Stufen (Initial, Defined, Managed, Optimized) und meinen damit die Reife im Umgang mit der <em>Datenstruktur</em>: Stufe 1 = Regeln im Datenbankkatalog, 2 = logisches und physisches Datenmodell, 3 = unternehmensweite Standardisierung über Metadaten, 4 = Management der Datenarchitektur. Wer «DQMM» liest, sollte also nachfragen, welches Modell gemeint ist.</div>
      ${bezug(`<p>Die <strong>Werkzeugleiter</strong> (Schritt 4) und die <strong>Hygiene-Massnahmen</strong> (Schritt 5) erzählen eine Reifegrad-Geschichte:</p>
        <ul><li>Excel von Hand, «Bereinigung jedes Quartal» ≈ Stufe 1–2 (Sägezahn in der Simulation)</li>
        <li>Skript oder Pipeline mit dokumentierten Regeln ≈ Stufe 3</li>
        <li>DQ-Kennzahl mit Schwellenwert und Alarm <em>plus</em> Data Owner ≈ Stufe 4 (Monitoring ohne Owner entdeckt nur, behebt aber nicht)</li>
        <li>Prüfung im Quellsystem, Datenvertrag, Dublettenprüfung bei der Erfassung ≈ Stufe 5</li></ul>`)}
      <div class="card task"><p class="label">Selbsteinschätzung</p><h3>Wo steht Ihre Organisation oder ein Team, das Sie kennen?</h3>
        <p class="small muted">Kreuzen Sie an, was heute <em>wirklich</em> gelebt wird. Es gibt kein Richtig oder Falsch.</p>
        <div class="th-opts">${T.AUSSAGEN.map((a, i) => `<label><input type="checkbox" data-ch="th-reife" data-i="${i}" ${zz.reife[i] ? 'checked' : ''}> ${esc(a.text)}</label>`).join('')}</div>
        ${hatAntwort ? `<div class="th-fb teilweise">Ihre Einschätzung: <strong>Stufe ${r.stufe} · ${s.name}</strong>. ${esc(s.naechst)}${r.hoeher ? '<br><span class="small">Sie haben auch Aussagen höherer Stufen angekreuzt. Reife baut aufeinander auf: Monitoring ohne dokumentierte Regeln oder ohne Owner trägt noch nicht.</span>' : ''}</div>` : ''}</div>
      ${proCon(['Spricht die Sprache des Managements: Standort und Roadmap', 'Lenkt den Blick von den Daten auf Prozesse und Verantwortung', 'Fortschritt über Jahre vergleichbar'],
        ['Viele Modelle, uneinheitliche Stufen', 'Selbsteinschätzungen fallen gern zu gut aus', 'Eine höhere Stufe heisst nicht automatisch bessere Daten für <em>diesen</em> Zweck'])}`);
  }

  function bidqi() {
    const zz = zustand();
    const farbe = (v) => {
      if (!v) return 'background:#fff;color:#c4c8d0';
      const l = 96 - (v / 9) * 62;
      return `background:hsl(0 55% ${l}%);color:${l < 55 ? '#fff' : '#12151c'}`;
    };
    const sel = zz.bidqi;
    const a = sel === null || sel === undefined ? null : T.AUSWIRKUNGEN[sel];
    const top = a ? T.wichtigsteMerkmale(sel, 3) : [];
    const tabelle = `<table class="th-heat"><thead><tr><th>Auswirkung</th><th title="Kostenrang laut Fachleuten">Rang</th>
      ${T.MERKMALE.map((m) => `<th class="rot" title="${esc(m.en)}: ${esc(m.text)}"><span>${esc(m.label)}</span></th>`).join('')}</tr></thead><tbody>
      ${T.AUSWIRKUNGEN.map((w, i) => `<tr class="row ${sel === i ? 'sel' : ''}" data-act="th-bidqi" data-i="${i}" tabindex="0" role="button" aria-pressed="${sel === i}">
        <td class="imp" title="${esc(w.en)}">${esc(w.label)}</td><td class="rank">${w.rang}</td>
        ${w.stimmen.map((v) => `<td class="v" style="${farbe(v)}">${v || '·'}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    return abschnitt('bidqi', 'Geschäftswirkung', 'BIDQI: Welche Mängel verursachen welche Schäden?',
      'Spruit, M. &amp; van der Linden, V. (2019): <em>BIDQI: The Business Impacts of Data Quality Interdependencies model</em>. Technical Report UU-CS-2019-001, Universität Utrecht.',
      `<h3>Kernidee</h3>
      <p>Datenqualität bekommt nur Budget, wenn sie in <strong>Kosten und Folgen</strong> ausgedrückt wird. BIDQI verbindet deshalb
        <strong>zehn Qualitätsmerkmale</strong> mit <strong>elf Geschäftsauswirkungen</strong>. Die Verbindungen stammen aus Interviews:
        Zehn Fachleute wählten per Kartensortierung für jede Auswirkung die drei wichtigsten Merkmale, pro Zeile ergibt das 30 Stimmen.
        Das Modell beantwortet: <em>«Wenn wir Problem X im Geschäft haben, auf welche Qualitätsmerkmale sollten wir schauen?»</em> und umgekehrt.</p>
      <h3>Bausteine</h3>
      <div class="th-two">
        <div class="card"><strong>Zehn Qualitätsmerkmale</strong> <span class="small muted">(nach Wang &amp; Strong 1996; jene, die in mindestens der Hälfte von zwölf untersuchten Frameworks vorkommen)</span>
          <p class="small" style="margin:0.5rem 0 0">${T.MERKMALE.map((m) => `${esc(m.label)} <span class="muted">(${esc(m.en)})</span>`).join(' · ')}</p>
          <p class="small muted" style="margin:0.4rem 0 0">Glaubwürdigkeit und Reputation wurden bewusst weggelassen: Sie seien <em>Folgen</em> von Datenqualität, keine Merkmale.</p></div>
        <div class="card"><strong>Elf Geschäftsauswirkungen</strong> <span class="small muted">(aus 13 Beratungsfällen, Herstellerberichten und einer TDWI-Umfrage)</span>
          <p class="small" style="margin:0.5rem 0 0">${T.AUSWIRKUNGEN.map((w) => esc(w.label)).join(' · ')}</p></div>
      </div>
      <h3>Die Matrix, interaktiv</h3>
      <p class="small">Zahl = wie viele der zehn Fachleute das Merkmal zu den drei wichtigsten für diese Auswirkung zählten. Klicken Sie auf eine Zeile.
        Rang = Kostenrangfolge der Auswirkungen laut denselben Fachleuten (1 = teuerste).</p>
      <div class="table-wrap">${tabelle}</div>
      <div class="th-fb teilweise">${a ? `<strong>${esc(a.label)}</strong> <span class="muted">(${esc(a.en)}, Kostenrang ${a.rang} von 11)</span>: zuerst auf ${top.map((x) => `<strong>${esc(x.merkmal.label)}</strong> (${x.stimmen} von 10)`).join(', ')} schauen.` : 'Klicken Sie auf eine Auswirkung, um die wichtigsten Merkmale zu sehen.'}</div>
      <div class="warn small"><strong>Lesehinweis zum Original:</strong> In Tabelle 7 des Reports steht die Spalte «Accuracy» zweimal, ganz links und ganz rechts, mit identischen Werten.
        Es ist eine Doppelung im Layout: Ohne die zweite Spalte ergibt jede Zeile genau 30 Stimmen. Hier ist die Spalte nur einmal dargestellt.</div>
      <h3>Was man ablesen kann</h3>
      <ul>
        <li><strong>Genauigkeit und Aktualität</strong> sind fast überall wichtig: Sie tragen die meisten Auswirkungen.</li>
        <li><strong>Relevanz</strong> dominiert bei Verkaufschancen und Entscheidungen: Die Daten müssen zur Frage passen.</li>
        <li><strong>Knappheit, Konsistenz und Verständlichkeit</strong> zählen vor allem bei <strong>verzögerten Projekten</strong> (Migrationen!), <strong>Sicherheit</strong> bei der <strong>Compliance</strong>.</li>
        <li>Nach Kosten setzten die Fachleute <strong>entgangene Verkaufschancen</strong> und <strong>ineffiziente Abläufe</strong> zuoberst, Compliance und Projektverzögerungen zuunterst. Das ist die Einschätzung von zehn Personen aus den Niederlanden, keine Messung. Für eine Bank sähe die Compliance-Zeile wohl anders aus.</li>
      </ul>
      <div class="aside">Für einige Auswirkungen liefert der Report einfache <strong>Rechenwege</strong>, z. B. Kundendienstkosten = Vollzeitstellen, die Daten korrigieren, × Lohn (+ Kosten für DQ-Software), oder Kundenverlust = datenbedingte Reklamationen × Abwanderungsrate × Customer Lifetime Value. Für Compliance und Entscheidungen hält er eine Berechnung kaum für möglich.</div>
      ${bezug('<p>Die Story jedes Falls beschreibt eigentlich eine BIDQI-Auswirkung. Bei der Bank Rosenau: nicht zugestellte AGB (Compliance-Risiko), Rücksendungen (ineffiziente Abläufe), ein Brief an «Herrn MÜLLER» (unzufriedene Kunden). BIDQI hilft bei der Frage in Schritt 2, welche Kennzahl man dem Management zeigt: Das Management versteht Auswirkungen besser als Dimensionen.</p>')}
      ${frage('bidqi')}
      ${proCon(['Übersetzt Qualitätsmerkmale in Geschäftssprache', 'Hilft, versteckte Kosten zu finden (Moral, Schatten-Excel)', 'Gute Gesprächsgrundlage mit dem Management'],
        ['Kleine Basis: zehn Fachleute, eine Fallstudie', 'Einschätzungen, keine gemessenen Zusammenhänge', 'Andere Merkmale als bei DAMA: Gültigkeit und Eindeutigkeit fehlen'])}`);
  }

  function testarten() {
    const zz = zustand();
    const r = T.bewerteTestarten(zz.testarten);
    const opts = (sel) => '<option value="">– wählen –</option>' + T.TESTARTEN.map((t) => `<option value="${t.id}" ${sel === t.id ? 'selected' : ''}>${t.label}</option>`).join('');
    const stufe = (titel, tag, breite, text, dim) => `<div><b>${titel}</b><span class="tag">${tag}</span><div class="meter"><span style="width:${breite}%"></span></div>${text}<br><span class="small muted">${dim}</span></div>`;
    const stText = (z) => (z.status === 'falsch' ? '✗ eher ' + T.testartLabel(z.richtig).toLowerCase() : z.status === 'richtig' ? '✓ richtig' : undefined);
    return abschnitt('testarten', 'Prüfen', 'Testarten nach Günther et al.: Wie viel Wissen braucht ein Test?',
      'Günther, L. C., Colangelo, E., Wiendahl, H.-H. &amp; Bauer, C. (2019): Data quality assessment for improved decision-making: a methodology for small and medium-sized enterprises. <em>Procedia Manufacturing</em> 29, 583–591. Fraunhofer IPA.',
      `<h3>Kernidee</h3>
      <p>Die meisten Methoden beginnen mit der Frage «Welche Dimensionen gibt es?». Günther et al. drehen das um:
        <strong>Zuerst die Daten beschreiben</strong> («Wie lassen sich die Daten charakterisieren?»), dann die Ergebnisse zu Dimensionen verdichten.
        Sie schlagen 20 Testkriterien in drei Kategorien vor, geordnet nach steigendem <strong>Kontextwissen</strong>,
        von objektiv und automatisierbar bis subjektiv und fachlich. Gedacht ist das für KMU: Man kann mit den einfachen Tests beginnen, auch ohne Fachexpertin.
        Jeder Test liefert einen Wert zwischen 0 und 1, den Anteil der Werte, die die Bedingung erfüllen.</p>
      <h3>Aufbau: drei Testkategorien</h3>
      <div class="th-ladder">
        ${stufe('Individuelle Tests', 'objektiv', 20, 'Prüfen jeden Wert einzeln gegen eine feste Bedingung, ohne andere Werte oder Attribute. Beispiele: leere Zellen, Null- oder 0-Werte.', 'Dimension im Paper: Vollständigkeit')}
        ${stufe('Formbezogene Tests', 'objektiv und subjektiv', 55, 'Beschreiben Merkmale und Verteilung der Werte eines Attributs, abhängig von den <em>anderen</em> Werten desselben Attributs. Beispiele: Zeichenmuster, Ausreisser, auffällig «runde» Werte. Brauchen eine Festlegung, etwa ab wann etwas ein Ausreisser ist.', 'Dimensionen: Genauigkeit, Relevanz, Aktualität')}
        ${stufe('Inhaltsbezogene Tests', 'subjektiv', 90, 'Vergleichen die Werte mit <em>zusätzlichen</em> Daten: Referenzwerte, Standard- und Platzhalterwerte, andere Attribute, Geschäftsregeln. Brauchen Fach- und Kontextwissen.', 'Dimensionen: Konsistenz, Plausibilität')}
      </div>
      <p>Die Methode hat fünf Schritte: <strong>Input sammeln</strong> (Anwendungsfall, Kontextwissen, Datenmodell, Testkriterien) →
        <strong>Daten und Testkriterien auswählen</strong> → <strong>Metriken anpassen</strong> → <strong>Datenmerkmale automatisch berechnen</strong> →
        <strong>zu Dimensionen verdichten und interpretieren</strong>. Die Verbesserung gehört ausdrücklich nicht zur Methode.
        Im Praxisbeispiel (ein Blechbearbeiter, ein Jahr ERP-Daten) fehlte bei etwa 30 % der Arbeitsgänge die Rüstzeit, und 60 % der vorhandenen Rüstzeiten waren möglicherweise nicht plausibel.</p>
      <div class="aside"><strong>Feinheit:</strong> In Unterlagen steht oft «formbezogen = Syntax, Muster, Länge». Im Paper ist «formbezogen» enger gefasst: Es sind <em>vergleichende</em> Tests über die Verteilung eines Attributs (Muster, Ausreisser, runde Werte). Ein fester Formatcheck wie «PLZ hat 4 Ziffern» liegt auf der Grenze: Er prüft jeden Wert einzeln (individuell), aber gegen ein Muster (formbezogen). Beides ist vertretbar. Entscheidend ist das Prinzip: Je mehr Kontext ein Test braucht, desto weiter rechts steht er.</div>
      ${bezug('<p>Der Regelkatalog in Schritt 2 enthält alle drei Testarten. Und die Genauigkeit (Zahlendreher im Geburtsdatum von Frau Keller) liegt sogar <em>jenseits</em> der inhaltsbezogenen Tests: Sie braucht Wissen über die Wirklichkeit, das in keinem Datensatz steht.</p>')}
      <div class="card task"><p class="label">Übung</p><h3>Ordnen Sie die elf Regeln der Bank Rosenau einer Testart zu</h3>
        <div class="table-wrap"><table><thead><tr><th>Regel aus Schritt 2</th><th>Testart</th>${zz.testartenGeprueft ? '<th>Rückmeldung</th>' : ''}</tr></thead><tbody>
        ${T.REGEL_TESTARTEN.map((rg, i) => `<tr><td>${esc(rg.text)}</td><td><select data-ch="th-testart" data-i="${i}" aria-label="Testart für: ${esc(rg.text)}">${opts(zz.testarten[i])}</select></td>
          ${zz.testartenGeprueft ? `<td style="min-width:16rem">${badge(r.zeilen[i].status, stText(r.zeilen[i]))}${r.zeilen[i].status !== 'offen' ? `<div class="fb">${esc(r.zeilen[i].erklaerung)}</div>` : ''}</td>` : ''}</tr>`).join('')}
        </tbody></table></div>
        <div class="actions"><button class="btn" data-act="th-testart-pruefen">Prüfen</button>
          ${zz.testartenGeprueft && r.beantwortet ? `<span class="muted small">${r.gut} von ${r.beantwortet} beantworteten richtig oder vertretbar</span>` : ''}</div></div>
      ${proCon(['Pragmatisch: Start mit automatischen Tests ohne Fachwissen', 'Macht sichtbar, welche Prüfungen Fachleute brauchen', 'Ergebnisse als Kennzahl zwischen 0 und 1, über die Zeit vergleichbar'],
        ['Nur Bewertung, keine Verbesserung, keine Kosten', 'Das Verdichten zu Dimensionen verliert Information (sagen die Autoren selbst)', 'An Fertigungsdaten entwickelt und geprüft'])}`);
  }

  function synthese() {
    const zeilen = [
      ['Was gehört zum Datenqualitäts-Management?', 'DAMA DMBOK', 'Rahmen, Begriffe, Rollen', 'Die sechs Dimensionen, der Data Owner'],
      ['Was messen wir?', 'Dimensionen (DAMA UK)', 'Daten', 'Schritte 1 und 2'],
      ['Wie prüfen wir?', 'Testarten (Günther et al.)', 'Daten und Regeln', 'Der Regelkatalog in Schritt 2'],
      ['In welcher Reihenfolge arbeiten wir?', 'TDQM (bzw. PDCA, DMAIC)', 'Prozess', 'Der Ablauf der fünf Schritte'],
      ['Wie reif ist die Organisation?', 'Reifegradmodell (DQMM)', 'Organisation', 'Werkzeugleiter (Schritt 4) und Hygiene (Schritt 5)'],
      ['Was kostet schlechte Qualität?', 'BIDQI', 'Geschäft', 'Story und Zweck jedes Falls, Management-Kennzahl in Schritt 2'],
    ];
    return abschnitt('synthese', 'Zusammenführen', 'Synthese', '',
      `<div class="table-wrap"><table><thead><tr><th>Frage</th><th>Framework</th><th>Ebene</th><th>Wo Sie es in Übung 1 finden</th></tr></thead>
        <tbody>${zeilen.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <p>Wer das Gelernte ausprobieren möchte: <a href="#qualitaet">Übung 1 – Datenqualität</a> führt einmal durch den ganzen Kreislauf, vom Finden über das Messen bis zur Hygiene an der Quelle.</p>
      <h3>Quellen</h3>
      <ul class="small th-quellen">
        <li>DAMA International (2017): <em>DAMA-DMBOK: Data Management Body of Knowledge</em>, 2nd ed. Basking Ridge: Technics Publications.</li>
        <li>DAMA UK Working Group (2013): <em>The Six Primary Dimensions for Data Quality Assessment</em>. White Paper.</li>
        <li>Wang, R. Y. (1998): A Product Perspective on Total Data Quality Management. <em>Communications of the ACM</em> 41(2), 58–65.</li>
        <li>Wang, R. Y. &amp; Strong, D. M. (1996): Beyond Accuracy: What Data Quality Means to Data Consumers. <em>Journal of Management Information Systems</em> 12(4), 5–33.</li>
        <li>Ryu, K.-S., Park, J.-S. &amp; Park, J.-H. (2006): A Data Quality Management Maturity Model. <em>ETRI Journal</em> 28(2), 191–204.</li>
        <li>Loshin, D. (2011): <em>The Practitioner’s Guide to Data Quality Improvement</em>. Morgan Kaufmann.</li>
        <li>Spruit, M. &amp; van der Linden, V. (2019): <em>BIDQI: The Business Impacts of Data Quality Interdependencies model</em>. Technical Report UU-CS-2019-001, Utrecht University. <a href="https://ics-archive.science.uu.nl/research/techreps/repo/CS-2019/2019-001.pdf" target="_blank" rel="noopener">PDF</a></li>
        <li>Günther, L. C., Colangelo, E., Wiendahl, H.-H. &amp; Bauer, C. (2019): Data quality assessment for improved decision-making: a methodology for small and medium-sized enterprises. <em>Procedia Manufacturing</em> 29, 583–591.</li>
        <li>Ataccama (2024): What is a data quality framework? <a href="https://www.ataccama.com/blog/what-is-data-quality-framework" target="_blank" rel="noopener">Blog</a>. <span class="muted">Text eines Softwareherstellers; nennt TDQM, DQMM, DAMA DMBOK, ISO 8000, Six Sigma und weitere in je ein, zwei Sätzen.</span></li>
      </ul>`);
  }

  /* ---------- Rahmen ---------- */
  function render(r) {
    zustand();
    const html = `<div class="page theorie">
      <p class="kicker">Theorie · ca. 30 Minuten</p>
      <h1>Datenqualität bewerten: fünf Frameworks im Überblick</h1>
      <p class="lead">Fünf Ansätze, die oft in einem Atemzug genannt werden, aber ganz verschiedene Fragen beantworten.
        Jeder Abschnitt erklärt einen Ansatz, zeigt seinen Aufbau, verbindet ihn mit Übung 1 (Fall Bank Rosenau) und prüft das Verständnis mit einer kurzen Frage.</p>
      ${ueberblick()}${dama()}${tdqm()}${dqmm()}${bidqi()}${testarten()}${synthese()}
      <p class="no-print" style="margin-top:2.5rem"><a href="#">← Zur Übungsauswahl</a></p></div>`;
    const aktiv = r.abschnitt || '';
    const steps = T.ABSCHNITTE.map((a, i) => `<a href="#theorie/${a.id}" ${aktiv === a.id ? 'aria-current="step"' : ''}><span class="n">${i === 0 ? '◎' : i === T.ABSCHNITTE.length - 1 ? '★' : i}</span>${esc(a.titel)}</a>`).join('');
    return {
      html, steps, crumb: 'Theorie · Datenqualität bewerten', right: '',
      nav: '<div class="nav-row"><a href="#"><span class="k">← Zurück</span><span class="t">Übungsauswahl</span></a><a class="next" href="#qualitaet"><span class="k">Weiter →</span><span class="t">Übung 1 – Datenqualität</span></a></div>',
      title: 'Theorie: Datenqualität bewerten',
      anker: aktiv && T.ABSCHNITTE.some((a) => a.id === aktiv) ? 'th-' + aktiv : null,
    };
  }

  const aktionen = {
    'th-tdqm-pruefen': () => { zustand().tdqmGeprueft = true; speichere(); S().rerender(); },
    'th-testart-pruefen': () => { zustand().testartenGeprueft = true; speichere(); S().rerender(); },
    'th-bidqi': (el) => { zustand().bidqi = Number(el.dataset.i); speichere(); S().rerender(); },
  };
  const aenderungen = {
    'th-frage': (el) => { zustand().fragen[el.dataset.id] = el.value; speichere(); return true; },
    'th-tdqm': (el) => { zustand().tdqm[el.dataset.i] = el.value; speichere(); return zustand().tdqmGeprueft; },
    'th-testart': (el) => { zustand().testarten[el.dataset.i] = el.value; speichere(); return zustand().testartenGeprueft; },
    'th-reife': (el) => { zustand().reife[Number(el.dataset.i)] = el.checked; speichere(); return true; },
  };

  window.TheorieApp = { render, aktionen, aenderungen };
})();
