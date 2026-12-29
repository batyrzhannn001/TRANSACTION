// СТРАНИЦА: схема «кто кому переводил».
(() => {
  const { esc, short } = TRACE.u;
  const COLOR = { LOW: '#10B981', MEDIUM: '#F59E0B', HIGH: '#EF4444' };
  const RANK = { LOW: 0, MEDIUM: 1, HIGH: 2 };
  const show = { LOW: true, MEDIUM: true, HIGH: true };

  TRACE.pages.network = {
    needsData: true,
    render(el, arg) {
      let picked = arg ? decodeURIComponent(arg) : '';
      el.innerHTML = TRACE.app.title('Network Graph', 'Arrows go from sender to receiver. Drag nodes, scroll to zoom, click an account.',
          `<input type="search" id="find" placeholder="Find account…">${Object.keys(show).map((l) => `<button class="button ${l}" data-level="${l}" style="opacity:${show[l] ? 1 : 0.35}">${l}</button>`).join('')}<button class="button" id="fit">Fit</button>`) +
        '<p class="warn" id="limit"></p><div class="card" id="graph"></div><div id="account"></div>';
      const $ = (s) => el.querySelector(s);
      let cy;

      const info = () => {
        cy.elements().style('opacity', 1);
        const node = cy.getElementById('n:' + picked);
        if (node.length) cy.elements().not(node.closedNeighborhood()).style('opacity', 0.1);
        const list = TRACE.app.rows.filter((t) => t.sender === picked || t.receiver === picked).slice(-20).reverse();
        $('#account').innerHTML = picked ? `<div class="card"><h2>Account ${esc(picked)}</h2>${TRACE.app.list(list)}</div>` : '';
      };

      const draw = () => {
        const q = $('#find').value.trim().toLowerCase(), edges = new Map();
        for (const t of TRACE.app.rows) {
          if (!show[t.level] || (q && !`${t.sender}\n${t.receiver}`.toLowerCase().includes(q))) continue;
          const key = JSON.stringify([t.sender, t.receiver]);
          if (!edges.has(key)) edges.set(key, { source: t.sender, target: t.receiver, total: {}, level: 'LOW', count: 0 });
          const e = edges.get(key);
          e.count++; e.total[t.currency] = (e.total[t.currency] || 0) + t.amount;
          if (RANK[t.level] > RANK[e.level]) e.level = t.level;
        }
        const all = [...edges.values()].sort((a, b) => RANK[b.level] - RANK[a.level] || b.count - a.count), shown = all.slice(0, 300);
        $('#limit').textContent = all.length > shown.length ? `Showing ${shown.length} of ${all.length} connections, riskiest first. Use search to narrow.` : '';
        const accounts = TRACE.accounts(TRACE.app.rows), names = new Set(shown.flatMap((e) => [e.source, e.target]));
        cy?.destroy();
        cy = cytoscape({
          container: $('#graph'),
          elements: [
            ...[...names].map((n) => ({ data: { id: 'n:' + n, label: n, color: COLOR[accounts.get(n).level] } })),
            ...shown.map((e, i) => ({ data: { id: 'e' + i, source: 'n:' + e.source, target: 'n:' + e.target, color: e.level === 'LOW' ? '#94A3B8' : COLOR[e.level], label: Object.entries(e.total).map(([c, v]) => `${short(v)} ${c}`).join(' + ') } })),
          ],
          style: [
            { selector: 'node', style: { 'background-color': '#FFFFFF', 'border-width': 3, 'border-color': 'data(color)', width: 26, height: 26, label: 'data(label)', color: '#0F172A', 'font-size': 9, 'text-valign': 'bottom', 'text-margin-y': 4 } },
            { selector: 'edge', style: { width: 1.6, 'line-color': 'data(color)', 'target-arrow-color': 'data(color)', 'target-arrow-shape': 'triangle', 'curve-style': 'bezier', label: 'data(label)', color: '#64748B', 'font-size': 8, 'min-zoomed-font-size': 8 } },
          ],
          layout: { name: 'cose', animate: false, nodeRepulsion: () => 9000, padding: 30 },
        });
        TRACE.app.graph = cy;
        cy.on('tap', 'node', (e) => { picked = e.target.data('label'); info(); });
        cy.on('tap', (e) => { if (e.target === cy) { picked = ''; info(); } });
        info();
      };

      el.querySelectorAll('[data-level]').forEach((b) => (b.onclick = () => { show[b.dataset.level] = !show[b.dataset.level]; b.style.opacity = show[b.dataset.level] ? 1 : 0.35; draw(); }));
      $('#find').oninput = draw;
      $('#fit').onclick = () => cy.fit(undefined, 30);
      draw();
    },
  };
})();
