// СТРАНИЦА: сколько раз сработало каждое правило и какие счета смотреть первыми.
(() => {
  const { esc } = TRACE.u;
  TRACE.pages.risk = {
    needsData: true,
    render(el) {
      const { rows, settings } = TRACE.app;
      const accounts = [...TRACE.accounts(rows).values()].filter((a) => a.flagged).sort((a, b) => b.score - a.score || b.flagged - a.flagged).slice(0, 15);
      el.innerHTML = TRACE.app.title('Risk Analysis', TRACE.DISCLAIMER, '<a class="button" href="#settings">Adjust rules</a>') +
        `<div class="grid four">${TRACE.rules.map((r) => `<div class="card"><h2>${r.name}</h2><div class="big">${rows.filter((t) => t.hits.some((h) => h.id === r.id)).length}</div><div class="muted">${r.description}</div><span class="chip">${settings.off[r.id] ? 'off' : '+' + TRACE.weightOf(r, settings)}</span></div>`).join('')}</div>
        <div class="grid two"><div class="card"><h2>Accounts to review first</h2>${accounts.map((a) => `<p><a href="#network?${encodeURIComponent(a.name)}">${esc(a.name)}</a> ${TRACE.app.badge(a.level)} <span class="muted">${a.flagged} flagged</span></p>`).join('') || '<p class="muted">None.</p>'}</div>
        <div class="card"><h2>Highest scores</h2>${TRACE.app.list(rows.filter((t) => t.level !== 'LOW').sort((a, b) => b.score - a.score).slice(0, 15))}</div></div>`;
    },
  };
})();
