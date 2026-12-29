// СТРАНИЦА: таблица всех операций с поиском, фильтрами и сортировкой.
(() => {
  const { esc, money, when, day } = TRACE.u;
  const empty = () => ({ q: '', level: '', status: '', min: '', max: '', from: '', to: '' });
  let f = empty(), sort = { key: 'ts', dir: -1 }, page = 0;
  const SIZE = 25;
  const COLUMNS = [['id', 'Transaction ID'], ['sender', 'Sender'], ['receiver', 'Receiver'], ['amount', 'Amount'], ['currency', 'Currency'], ['ts', 'Date and time'], ['score', 'Score'], ['level', 'Level'], ['status', 'Status'], ['reasons', 'Detection reasons']];

  function filtered() {
    const q = f.q.trim().toLowerCase(), status = (t) => TRACE.app.caseOf(t).status;
    const value = (t) => sort.key === 'status' ? status(t) : sort.key === 'level' ? t.score : sort.key === 'reasons' ? t.hits.length : t[sort.key];
    return TRACE.app.rows.filter((t) =>
      (!q || [t.id, t.sender, t.receiver].some((v) => v.toLowerCase().includes(q))) &&
      (!f.level || (f.level === 'SUSPICIOUS' ? t.level !== 'LOW' : t.level === f.level)) &&
      (!f.status || status(t) === f.status) &&
      (!f.min || t.amount >= +f.min) && (!f.max || t.amount <= +f.max) &&
      (!f.from || day(t.ts) >= f.from) && (!f.to || day(t.ts) <= f.to))
      .sort((a, b) => {
        const x = value(a), y = value(b);
        return sort.dir * (typeof x === 'number' ? x - y : x.localeCompare(y, undefined, { numeric: true }));
      });
  }

  // Перерисовываем только таблицу, чтобы поле поиска не теряло курсор
  function table(el) {
    const list = filtered(), pages = Math.max(1, Math.ceil(list.length / SIZE));
    page = Math.min(page, pages - 1);
    const box = el.querySelector('#table');
    box.innerHTML = `<p class="muted" id="count">${list.length} of ${TRACE.app.rows.length} shown. Click a row to investigate.</p>
      <div class="card scroll"><table><tr>${COLUMNS.map(([k, l]) => `<th data-sort="${k}">${l}${sort.key === k ? (sort.dir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr>
      ${list.slice(page * SIZE, (page + 1) * SIZE).map((t) => `<tr data-tx="${t.uid}" data-id="${t.uid}"><td class="mono">${esc(t.id)} <button type="button" class="button pin-tx" data-pin-tx="${t.uid}" title="В расследование">📌</button></td><td>${esc(t.sender)}</td><td>${esc(t.receiver)}</td><td>${money(t.amount)}</td><td>${esc(t.currency)}</td><td>${when(t.ts)}</td><td>${t.score}</td><td>${TRACE.app.badge(t.level)}</td><td>${TRACE.STATUSES[TRACE.app.caseOf(t).status]}</td><td class="reasons" title="${esc(t.hits.map((h) => h.text).join('\n'))}">${esc(t.hits.map((h) => h.name).join(', ') || '—')}</td></tr>`).join('')}
      </table>${list.length ? '' : '<p class="muted">No transactions match.</p>'}</div>
      <div class="row"><button class="button" id="prev" ${page ? '' : 'disabled'}>Previous</button><span>Page ${page + 1} of ${pages}</span><button class="button" id="next" ${page < pages - 1 ? '' : 'disabled'}>Next</button></div>`;
    box.querySelector('#prev').onclick = () => { page--; table(el); };
    box.querySelector('#next').onclick = () => { page++; table(el); };
    box.querySelectorAll('[data-sort]').forEach((th) => (th.onclick = () => {
      sort = { key: th.dataset.sort, dir: sort.key === th.dataset.sort ? -sort.dir : 1 };
      page = 0; table(el);
    }));
  }

  TRACE.pages.transactions = {
    needsData: true,
    render(el) {
      const input = (key, label, type) => `<label>${label}<input type="${type}" data-filter="${key}" value="${esc(f[key])}"></label>`;
      const select = (key, label, options) => `<label>${label}<select data-filter="${key}">${options.map(([v, l]) => `<option value="${v}" ${f[key] === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>`;
      el.innerHTML = TRACE.app.title('Transactions', 'Search, filter and sort.', '<button class="button" id="export">Export filtered CSV</button>') +
        `<div class="card row">${input('q', 'Search ID or account', 'search')}
          ${select('level', 'Risk level', [['', 'All'], ['SUSPICIOUS', 'Medium + High'], ['HIGH', 'High'], ['MEDIUM', 'Medium'], ['LOW', 'Low']])}
          ${select('status', 'Status', [['', 'All'], ...Object.entries(TRACE.STATUSES)])}
          ${input('min', 'Min amount', 'number')}${input('max', 'Max amount', 'number')}${input('from', 'From date', 'date')}${input('to', 'To date', 'date')}
          <button class="button" id="clear">Clear</button></div><div id="table"></div>`;
      el.querySelectorAll('[data-filter]').forEach((i) => (i.oninput = () => { f[i.dataset.filter] = i.value; page = 0; table(el); }));
      el.querySelector('#clear').onclick = () => { f = empty(); TRACE.app.render(); };
      el.querySelector('#export').onclick = () => TRACE.export.csv(filtered(), 'filtered');
      table(el);
    },
  };
})();
