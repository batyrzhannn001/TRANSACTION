// ГЛАВНЫЙ ФАЙЛ: хранит данные, переключает страницы и соединяет всё вместе.
(() => {
  const { esc, money, when } = TRACE.u;
  const saved = TRACE.storage.get('settings', {}), base = TRACE.defaultSettings();

  const app = (TRACE.app = {
    dataset: null, rows: [], stats: null, analyzedAt: 0, charts: [], graph: null, selectedTransactionId: null,
    settings: { weights: saved.weights || {}, off: saved.off || {}, thresholds: { ...base.thresholds, ...saved.thresholds }, params: { ...base.params, ...saved.params } },
    cases: TRACE.storage.get('cases', {}), // статусы и заметки
    investigations: TRACE.storage.get('investigations', { activeId: null, items: [] }),
    saveInvestigations() { return TRACE.storage.set('investigations', app.investigations); },
    activeInvestigation() { return app.investigations.items.find((c) => c.id === app.investigations.activeId) || null; },
    createInvestigation(data) { const c = { id: 'CASE-' + Date.now().toString(36).toUpperCase(), title: data.title, priority: data.priority || 'Medium', status: data.status || 'Open', description: data.description || '', evidence: [], notes: [], createdAt: Date.now() }; app.investigations.items.unshift(c); app.investigations.activeId = c.id; app.saveInvestigations(); return c; },
    pinEvidence(type, ref, label) { let c = app.activeInvestigation(); if (!c) c = app.createInvestigation({ title: 'Untitled investigation' }); if (!c.evidence.some((e) => e.type === type && String(e.ref) === String(ref))) c.evidence.push({ id: 'EV-' + Date.now().toString(36), type, ref, label: label || String(ref), addedAt: Date.now() }); app.saveInvestigations(); return c; },

    fail(text) { const m = document.querySelector('#message'); m.textContent = text + '  (click to close)'; m.hidden = false; },

    analyze() {
      app.rows = app.dataset ? TRACE.analyze(app.dataset.transactions, app.settings) : [];
      app.stats = TRACE.stats(app.rows);
      app.analyzedAt = Date.now();
    },
    setDataset(name, transactions) {
      app.dataset = name ? { name, transactions } : null;
      TRACE.storage.saveDataset(app.dataset).catch(() => app.fail('Could not save in the browser. Data stays until you close the page.'));
      app.analyze(); app.render();
      if (TRACE.details.uid !== null) TRACE.details.render();
    },
    async loadSample() {
      const { headers, rows } = await TRACE.csv.parse(TRACE.SAMPLE_CSV);
      const result = TRACE.csv.normalize(rows, TRACE.csv.autoMap(headers), 'DMY');
      location.hash = 'dashboard';
      app.setDataset('sample_transactions.csv (synthetic demo)', result.transactions);
    },
    saveSettings(s) { app.settings = s; TRACE.storage.set('settings', s); app.analyze(); app.render(); },

    caseKey: (t) => JSON.stringify([app.dataset.name, t.id]),
    caseOf: (t) => app.cases[app.caseKey(t)] || { status: 'new', note: '' },
    saveCase(t, value) {
      app.cases[app.caseKey(t)] = value;
      if (TRACE.storage.set('cases', app.cases)) return true;
      app.fail('Could not save the note in this browser.'); return false;
    },

    // Общие кусочки интерфейса
    title: (name, sub, buttons = '') => `<div class="title"><div><h1>${name}</h1><p>${sub}</p></div><div class="row">${buttons}</div></div>`,
    badge: (level) => `<span class="badge ${level}">${level}</span>`,
    list: (rows) => rows.length ? `<div class="scroll"><table><tr><th>ID</th><th>From → To</th><th>Amount</th><th>Date</th><th>Risk</th></tr>${rows.map((t) => `<tr data-tx="${t.uid}" data-id="${t.uid}"><td class="mono">${esc(t.id)}</td><td>${esc(t.sender)} → ${esc(t.receiver)}</td><td>${money(t.amount)} ${esc(t.currency)}</td><td>${when(t.ts)}</td><td><span class="badge ${t.level}">${t.level} ${t.score}</span></td></tr>`).join('')}</table></div>` : '<p class="muted">Nothing here yet.</p>',

    render() {
      const [name, arg] = location.hash.slice(1).split('?');
      const key = TRACE.pages[name] ? name : 'dashboard', page = TRACE.pages[key], el = document.querySelector('#page');
      app.charts.splice(0).forEach((c) => c.destroy());
      app.graph?.destroy(); app.graph = null;
      TRACE.geo?.destroy();
      document.querySelectorAll('#menu a').forEach((a) => a.classList.toggle('active', a.hash === '#' + key));
      document.querySelector('#ds-name').textContent = app.dataset?.name || 'No dataset';
      document.querySelector('#ds-count').textContent = `${app.rows.length} txns`;
      if (page.needsData && !app.dataset) {
        el.innerHTML = '<div class="card" style="text-align:center;padding:50px"><h2>No dataset yet</h2><p><button class="button main" id="empty-sample">Load sample data</button> <a class="button" href="#upload">Upload CSV</a></p></div>';
        el.querySelector('#empty-sample').onclick = () => app.loadSample();
      } else page.render(el, arg);
    },
  });

  window.addEventListener('hashchange', () => { TRACE.details.close(); app.render(); window.scrollTo(0, 0); });
  document.addEventListener('click', (e) => { const pin = e.target.closest('[data-pin-tx]'); if (pin) { e.preventDefault(); e.stopPropagation(); const t = app.rows.find((x) => x.uid === +pin.dataset.pinTx); if (t) { app.pinEvidence('transaction', t.uid, `${t.id} · ${t.sender} → ${t.receiver}`); pin.textContent = '✓'; } return; } const row = e.target.closest('tr[data-tx]'); if (row) TRACE.details.show(+row.dataset.tx); });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && TRACE.details.close());
  document.querySelector('#message').onclick = (e) => (e.target.hidden = true);

  TRACE.storage.loadDataset().catch(() => null).then((d) => { app.dataset = d || null; app.analyze(); app.render(); });
})();
