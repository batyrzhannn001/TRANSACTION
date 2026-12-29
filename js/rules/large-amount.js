// ПРАВИЛО: необычно крупная сумма.
// Каждое правило: id, name, description, weight и run(ctx).
// run возвращает Map: номер операции -> объяснение.
TRACE.rules.push({
  id: 'large_amount', name: 'Unusually large amount', weight: 25,
  description: 'Far above the typical (median) amount in the same currency.',
  run({ transactions, byCurrency, params }) {
    const { median, money } = TRACE.u, out = new Map(), stats = new Map();
    for (const [cur, list] of byCurrency) {
      const med = median(list.map((t) => t.amount));
      stats.set(cur, { med, mad: median(list.map((t) => Math.abs(t.amount - med))), count: list.length });
    }
    for (const t of transactions) {
      const s = stats.get(t.currency);
      if (s.count < 8) continue; // слишком мало данных, чтобы понять "обычное"
      const z = s.mad > 0 ? (0.6745 * (t.amount - s.med)) / s.mad : Infinity;
      if (t.amount >= s.med * params.largeMultiplier && z > 3.5) {
        out.set(t.uid, `${money(t.amount)} ${t.currency} is ${(t.amount / s.med).toFixed(1)}x the median of ${money(s.med)}.`);
      }
    }
    return out;
  },
});
