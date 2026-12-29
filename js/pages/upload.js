// СТРАНИЦА: загрузка CSV (выбор файла -> колонки -> просмотр -> подтверждение).
(() => {
  const { esc, money, when } = TRACE.u;
  let draft = null; // { name, headers, rows, map, order }
  let job = 0;

  async function open(file) {
    if (!file) return;
    const id = ++job;
    draft = null;
    if (!/\.(csv|tsv|txt)$/i.test(file.name)) return TRACE.app.fail(`"${file.name}" is not a CSV file.`);
    if (!file.size || file.size > 50 * 1024 * 1024) return TRACE.app.fail('The file is empty or larger than 50 MB.');
    document.querySelector('#progress').textContent = 'Reading file…';
    try {
      const parsed = await TRACE.csv.parse(file);
      if (id !== job) return;
      const map = TRACE.csv.autoMap(parsed.headers);
      const order = TRACE.csv.guessOrder(parsed.rows.map((r) => r[map.timestamp] || ''));
      draft = { name: file.name, ...parsed, map, order };
      TRACE.app.render();
    } catch (e) { TRACE.app.fail('Could not read the file: ' + e.message); }
  }

  function preview() {
    const missing = TRACE.csv.FIELDS.filter((f) => f.required && !draft.map[f.key]);
    if (missing.length) return `<p class="warn">Map these required columns to continue: ${missing.map((f) => f.label).join(', ')}.</p>`;
    const r = (draft.result = TRACE.csv.normalize(draft.rows, draft.map, draft.order));
    return `<p><b class="LOW">${r.transactions.length} valid</b>${r.skipped ? ` · <b class="warn">${r.skipped} invalid rows will be skipped</b>` : ''}</p>
      ${r.errors.map((e) => `<div class="muted">${esc(e)}</div>`).join('')}
      <div class="scroll"><table><tr><th>ID</th><th>Sender</th><th>Receiver</th><th>Amount</th><th>Currency</th><th>Date</th></tr>
      ${r.transactions.slice(0, 10).map((t) => `<tr><td>${esc(t.id)}</td><td>${esc(t.sender)}</td><td>${esc(t.receiver)}</td><td>${money(t.amount)}</td><td>${esc(t.currency)}</td><td>${when(t.ts)}</td></tr>`).join('')}</table></div>
      <p><button class="button main" id="confirm" ${r.transactions.length ? '' : 'disabled'}>Confirm import and analyse</button></p>`;
  }

  TRACE.pages.upload = {
    render(el) {
      const { dataset } = TRACE.app;
      el.innerHTML = TRACE.app.title('Upload Data', 'The file is processed in this browser and is not sent anywhere.',
          '<button class="button" id="get-sample">Download sample CSV</button><button class="button" id="use-sample">Load sample data</button>') +
        (dataset ? `<div class="card">Current dataset: <b>${esc(dataset.name)}</b> (${dataset.transactions.length} transactions). <button class="button" id="remove">Remove</button></div>` : '') +
        `<label class="drop" id="drop"><b>Drag a CSV file here or click to choose</b><span>header row required · up to 50 MB</span><input type="file" id="file" accept=".csv,.tsv,.txt" hidden></label>
        <p id="progress"></p>` +
        (draft ? `<div class="card"><h2>Column mapping: ${esc(draft.name)}</h2><div class="row">
          ${TRACE.csv.FIELDS.map((f) => `<label>${f.label}${f.required ? ' *' : ''}<select data-field="${f.key}"><option value="">— none —</option>${draft.headers.map((h) => `<option ${draft.map[f.key] === h ? 'selected' : ''}>${esc(h)}</option>`).join('')}</select></label>`).join('')}
          <label>Dates like 03/04/2026<select id="order"><option value="DMY">Day first</option><option value="MDY" ${draft.order === 'MDY' ? 'selected' : ''}>Month first</option></select></label>
          <button class="button" id="cancel">Cancel file</button></div></div><div class="card"><h2>Preview</h2>${preview()}</div>` : '');

      const $ = (s) => el.querySelector(s), on = (s, ev, fn) => $(s) && $(s).addEventListener(ev, fn);
      on('#file', 'change', (e) => open(e.target.files[0]));
      on('#drop', 'dragover', (e) => { e.preventDefault(); $('#drop').classList.add('over'); });
      on('#drop', 'dragleave', () => $('#drop').classList.remove('over'));
      on('#drop', 'drop', (e) => { e.preventDefault(); $('#drop').classList.remove('over'); open(e.dataTransfer.files[0]); });
      el.querySelectorAll('[data-field]').forEach((s) => (s.onchange = () => { draft.map[s.dataset.field] = s.value; TRACE.app.render(); }));
      on('#order', 'change', (e) => { draft.order = e.target.value; TRACE.app.render(); });
      on('#cancel', 'click', () => { draft = null; job++; TRACE.app.render(); });
      on('#confirm', 'click', () => { const d = draft; draft = null; location.hash = 'dashboard'; TRACE.app.setDataset(d.name, d.result.transactions); });
      on('#get-sample', 'click', () => TRACE.export.download('sample_transactions.csv', TRACE.SAMPLE_CSV, 'text/csv'));
      on('#use-sample', 'click', () => TRACE.app.loadSample());
      on('#remove', 'click', () => confirm('Remove the current dataset?') && TRACE.app.setDataset(null));
    },
  };
})();
