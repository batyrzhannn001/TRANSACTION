// ПРАВИЛО: деньги идут по кругу A -> B -> C -> A.
// Каждый следующий шаг позже предыдущего, та же валюта, сумма 70–110% от прошлой.
TRACE.rules.push({
  id: 'circular_transfers', name: 'Circular transfers', weight: 30,
  description: 'Money returns to the first account through 3 or more steps.',
  run({ transactions, bySender, params }) {
    const out = new Map(), span = params.cycleWindowHours * 3600000;
    for (const first of transactions) {
      let budget = 2000; // ограничение, чтобы большие файлы не зависали
      const walk = (path, visited) => {
        const last = path[path.length - 1];
        const next = bySender.get(last.receiver) || [];
        // двоичный поиск: первая операция позже last
        let lo = 0, hi = next.length;
        while (lo < hi) { const m = (lo + hi) >> 1; if (next[m].ts <= last.ts) lo = m + 1; else hi = m; }
        for (let i = lo; i < next.length && budget-- > 0; i++) {
          const t = next[i];
          if (t.ts - first.ts > span) break;
          if (t.currency !== first.currency || t.amount < last.amount * 0.7 || t.amount > last.amount * 1.1) continue;
          if (t.receiver === first.sender && path.length >= 2) {
            const cycle = [...path, t];
            const route = [...cycle.map((x) => x.sender), first.sender].join(' -> ');
            cycle.forEach((x) => out.set(x.uid, `Money moved in a circle: ${route}.`));
            return true;
          }
          if (!visited.has(t.receiver) && path.length + 1 < params.cycleMaxLength) {
            visited.add(t.receiver);
            const found = walk([...path, t], visited);
            visited.delete(t.receiver);
            if (found) return true;
          }
        }
        return false;
      };
      if (first.sender !== first.receiver) walk([first], new Set([first.sender, first.receiver]));
    }
    return out;
  },
});
