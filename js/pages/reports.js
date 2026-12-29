// СТРАНИЦА: отчёты и экспорт.
(() => {
  const { esc, money } = TRACE.u;
  TRACE.pages.reports = {
    needsData: true,
    render(el) {
      const { rows, stats: s, dataset } = TRACE.app;
      const flagged = rows.filter((t) => t.level !== 'LOW').sort((a, b) => b.score - a.score);
      el.innerHTML = TRACE.app.title('Reports', TRACE.DISCLAIMER,
          `<button class="button main" id="pdf">PDF report</button><button class="button" id="all">All (CSV)</button><button class="button" id="sus" ${flagged.length ? '' : 'disabled'}>Suspicious (CSV)</button><button class="button" id="sum" ${flagged.length ? '' : 'disabled'}>Summaries</button>`) +
        `<div class="card">Dataset: <b>${esc(dataset.name)}</b><br>Transactions: ${s.total}<br>Volume: ${Object.entries(s.volume).map(([c, v]) => `${money(v)} ${esc(c)}`).join(', ')}<br>High ${s.HIGH} · Medium ${s.MEDIUM} · Low ${s.LOW}</div>
        <div class="card"><h2>Suspicious transactions (${flagged.length})</h2>${TRACE.app.list(flagged.slice(0, 50))}</div>`;
      el.querySelector('#pdf').onclick = () => { try { TRACE.export.pdf(); } catch (e) { TRACE.app.fail('PDF failed: ' + e.message); } };
      el.querySelector('#all').onclick = () => TRACE.export.csv(rows, 'analyzed');
      el.querySelector('#sus').onclick = () => TRACE.export.csv(flagged, 'suspicious');
      el.querySelector('#sum').onclick = () => TRACE.export.summary(flagged);
    },
  };
})();
