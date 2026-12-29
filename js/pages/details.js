// ОКНО РАССЛЕДОВАНИЯ: причины оценки, статус, заметки, связанные операции.
(() => {
  const { esc, money, when } = TRACE.u;
  const panel = () => document.querySelector('#panel');

  TRACE.details = {
    uid: null,
    close() { this.uid = null; panel().hidden = true; },
    show(uid) { this.uid = uid; TRACE.app.selectedTransactionId = uid; this.render(); },
    render() {
      const t = TRACE.app.rows.find((r) => r.uid === this.uid);
      if (!t) return this.close();
      const accounts = TRACE.accounts(TRACE.app.rows), c = TRACE.app.caseOf(t), names = [...new Set([t.sender, t.receiver])];
      const related = TRACE.app.rows.filter((r) => r.uid !== t.uid && (names.includes(r.sender) || names.includes(r.receiver)))
        .sort((a, b) => Math.abs(a.ts - t.ts) - Math.abs(b.ts - t.ts)).slice(0, 10);
      const facts = [['Sender', t.sender], ['Receiver', t.receiver], ['Date and time', when(t.ts)], ['Type', t.type], ['Channel', t.channel || '—'], ['Transaction city', t.location || '—'], ['Risk score', `${t.score} / 100`]];
      panel().hidden = false;
      panel().innerHTML = `<div class="sheet" data-id="${t.uid}">
        <div class="title"><h1>${esc(t.id)}</h1><button class="button" id="close">Close ✕</button></div>
        <div class="card"><div class="big">${money(t.amount)} ${esc(t.currency)} ${TRACE.app.badge(t.level)}</div>
          <div class="facts">${facts.map(([k, v]) => `<div><div class="label">${k}</div>${esc(v)}</div>`).join('')}</div></div>
        ${TRACE.buildHumanExplanation(t, t.hits)}
        <div class="card"><h2>Account activity</h2><div class="facts">${names.map((n) => { const a = accounts.get(n); return `<div><a href="#network?${encodeURIComponent(n)}" class="go">${esc(n)}</a> ${TRACE.app.badge(a.level)}<div class="muted">${a.sent} sent · ${a.received} received · ${a.peers.size} counterparties · ${a.flagged} flagged</div></div>`; }).join('')}</div></div>
        <div class="card"><div class="row" style="justify-content:space-between"><h2>Review</h2><button class="button" id="pin-evidence">📌 В расследование</button></div><label>Status<select id="status">${Object.entries(TRACE.STATUSES).map(([v, l]) => `<option value="${v}" ${c.status === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
          <p><textarea id="note" rows="4" placeholder="Analyst notes">${esc(c.note)}</textarea></p>
          <div class="row"><button class="button main" id="save">Save</button><button class="button" id="summary">Download summary</button><span id="saved" class="LOW"></span></div></div>
        <div class="card"><h2>Correct this record</h2><div class="row"><input id="amount" value="${t.amount}" aria-label="Amount"><button class="button" id="update">Update amount</button><button class="button" id="delete">Remove</button></div></div>
        <div class="card"><h2>Related transactions</h2>${TRACE.app.list(related)}</div></div>`;

      const $ = (s) => panel().querySelector(s);
      const save = () => TRACE.app.saveCase(t, { status: $('#status').value, note: $('#note').value });
      $('#close').onclick = () => this.close();
      $('#pin-evidence').onclick = () => { TRACE.app.pinEvidence('transaction', t.uid, `${t.id} · ${t.sender} → ${t.receiver}`); $('#pin-evidence').textContent = '✓ Добавлено'; }; 
      panel().onclick = (e) => e.target === panel() && this.close();
      panel().querySelectorAll('.go').forEach((a) => a.addEventListener('click', () => this.close()));
      $('#save').onclick = () => { if (save()) { TRACE.app.render(); $('#saved').textContent = 'Saved'; } };
      $('#summary').onclick = () => { save(); TRACE.export.summary([t]); };
      $('#update').onclick = () => {
        const v = TRACE.csv.amount($('#amount').value);
        if (!(v > 0)) return TRACE.app.fail('Enter a positive amount.');
        TRACE.app.setDataset(TRACE.app.dataset.name, TRACE.app.dataset.transactions.map((x) => (x.uid === t.uid ? { ...x, amount: v } : x)));
      };
      $('#delete').onclick = () => {
        if (!confirm('Remove this transaction?')) return;
        const rest = TRACE.app.dataset.transactions.filter((x) => x.uid !== t.uid);
        this.close();
        TRACE.app.setDataset(rest.length ? TRACE.app.dataset.name : null, rest);
      };
    },
  };
})();
