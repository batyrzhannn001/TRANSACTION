// СТРАНИЦА: главная панель.
(() => {
  const { esc, short, when } = TRACE.u;
  let currency = '';

  TRACE.pages.dashboard = {
    needsData: true,
    render(el) {
      const { stats: s, rows } = TRACE.app, currencies = Object.keys(s.volume);
      if (!currencies.includes(currency)) currency = currencies[0];
      const open = rows.filter((t) => t.level !== 'LOW' && TRACE.app.caseOf(t).status !== 'closed').length;
      const cards = [
        ['Total transactions', s.total], ['Total volume', currencies.map((c) => `${short(s.volume[c])} ${esc(c)}`).join(' · ')],
        ['Suspicious', s.suspicious], ['High risk', s.HIGH, 'HIGH'], ['Medium risk', s.MEDIUM, 'MEDIUM'], ['Low risk', s.LOW, 'LOW'],
        ['Open cases', open],
      ];
      el.innerHTML = TRACE.app.title('Financial Intelligence Overview', 'Monitor transactions, identify anomalies, and investigate financial activity.', '<a class="button main" href="#upload">Upload Dataset</a>') +
        `<div class="grid stats">${cards.map(([l, v, c]) => `<div class="card" data-stat="${l}"><div class="label">${l}</div><div class="big ${c || ''}">${v}</div></div>`).join('')}</div>
        <div class="grid two">
          <div class="card"><h2>Transaction activity</h2><div class="chart"><canvas id="c-activity"></canvas></div></div>
          <div class="card"><h2>Risk distribution</h2><div class="chart"><canvas id="c-risk"></canvas></div></div>
          <div class="card"><h2>Daily volume <select id="currency">${currencies.map((c) => `<option ${c === currency ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></h2><div class="chart"><canvas id="c-volume"></canvas></div></div>
          <div class="card"><h2>Latest analysis</h2><p class="muted">${when(TRACE.app.analyzedAt)} · ${s.total} rows</p>
            ${Object.entries(s.hits).sort((a, b) => b[1] - a[1]).map(([n, v]) => `<div style="display:flex;justify-content:space-between"><span>${esc(n)}</span><b>${v}</b></div>`).join('') || '<p class="muted">No rules triggered.</p>'}</div>
        </div>
        <div class="card"><h2>Recent suspicious transactions</h2>${TRACE.app.list(rows.filter((t) => t.level !== 'LOW').slice(-8).reverse())}</div>`;

      el.querySelector('#currency').onchange = (e) => { currency = e.target.value; TRACE.app.render(); };
      const days = Object.keys(s.days).sort();
      const scales = { x: { ticks: { color: '#64748B' }, grid: { display: false } }, y: { beginAtZero: true, ticks: { color: '#64748B' }, grid: { color: '#E2E8F0' } } };
      const chart = (id, type, data, extra = {}) => TRACE.app.charts.push(new Chart(el.querySelector(id), {
        type, data, options: { maintainAspectRatio: false, animation: false, plugins: { legend: { labels: { color: '#0F172A' } } }, ...extra },
      }));
      chart('#c-activity', 'line', { labels: days, datasets: [
        { label: 'All', data: days.map((d) => s.days[d].count), borderColor: '#10B981', backgroundColor: '#10B98122', fill: true },
        { label: 'Suspicious', data: days.map((d) => s.days[d].flagged), borderColor: '#EF4444', backgroundColor: '#EF444422', fill: true },
      ] }, { scales });
      chart('#c-risk', 'doughnut', { labels: ['LOW', 'MEDIUM', 'HIGH'], datasets: [{ data: [s.LOW, s.MEDIUM, s.HIGH], backgroundColor: ['#10B981', '#F59E0B', '#EF4444'], borderWidth: 0 }] });
      chart('#c-volume', 'bar', { labels: days, datasets: [{ label: `Volume, ${currency}`, data: days.map((d) => s.days[d].volume[currency] || 0), backgroundColor: '#059669' }] }, { scales });
    },
  };
})();
