// ДВИЖОК: запускает все правила, считает баллы и статистику.
TRACE.weightOf = (rule, settings) => settings.weights[rule.id] ?? rule.weight;

TRACE.analyze = (input, settings) => {
  const { group } = TRACE.u;
  const transactions = [...input].sort((a, b) => a.ts - b.ts || a.uid - b.uid);
  const ctx = {
    transactions, params: settings.params,
    bySender: group(transactions, (t) => t.sender),
    byReceiver: group(transactions, (t) => t.receiver),
    byCurrency: group(transactions, (t) => t.currency),
  };
  const results = TRACE.rules.filter((r) => !settings.off[r.id]).map((rule) => ({ rule, found: rule.run(ctx) }));
  return transactions.map((t) => {
    const hits = results.filter((x) => x.found.has(t.uid))
      .map((x) => ({ id: x.rule.id, name: x.rule.name, points: TRACE.weightOf(x.rule, settings), text: x.found.get(t.uid) }));
    const score = Math.min(100, hits.reduce((sum, h) => sum + h.points, 0));
    const level = score >= settings.thresholds.high ? 'HIGH' : score >= settings.thresholds.medium ? 'MEDIUM' : 'LOW';
    return { ...t, hits, score, level };
  });
};

const RANK = { LOW: 0, MEDIUM: 1, HIGH: 2 };

// Сводка по каждому счёту: уровень = самый высокий из его операций
TRACE.accounts = (rows) => {
  const map = new Map();
  const add = (name, peer, t, side) => {
    if (!map.has(name)) map.set(name, { name, sent: 0, received: 0, peers: new Set(), level: 'LOW', score: 0, flagged: 0 });
    const a = map.get(name);
    a[side]++; a.peers.add(peer); a.score = Math.max(a.score, t.score);
    if (RANK[t.level] > RANK[a.level]) a.level = t.level;
    if (t.level !== 'LOW') a.flagged++;
  };
  rows.forEach((t) => { add(t.sender, t.receiver, t, 'sent'); add(t.receiver, t.sender, t, 'received'); });
  return map;
};

TRACE.stats = (rows) => {
  const s = { total: rows.length, LOW: 0, MEDIUM: 0, HIGH: 0, volume: {}, days: {}, hits: {} };
  for (const t of rows) {
    s[t.level]++;
    s.volume[t.currency] = (s.volume[t.currency] || 0) + t.amount;
    const d = (s.days[TRACE.u.day(t.ts)] ||= { count: 0, flagged: 0, volume: {} });
    d.count++;
    if (t.level !== 'LOW') d.flagged++;
    d.volume[t.currency] = (d.volume[t.currency] || 0) + t.amount;
    t.hits.forEach((h) => (s.hits[h.name] = (s.hits[h.name] || 0) + 1));
  }
  s.suspicious = s.MEDIUM + s.HIGH;
  return s;
};
