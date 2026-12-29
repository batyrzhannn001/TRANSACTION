// ПРАВИЛО: сумма намного больше, чем этот отправитель посылал раньше.
TRACE.rules.push({
  id: 'unusual_activity', name: 'Unusual account behaviour', weight: 15,
  description: 'Far above what this sender has sent before.',
  run({ bySender, params }) {
    const { median, money } = TRACE.u, out = new Map();
    for (const [sender, list] of bySender) {
      const history = {}; // валюта -> прошлые суммы
      for (const t of list) {
        const past = (history[t.currency] ||= []);
        if (past.length >= params.behaviorMinHistory) {
          const usual = median(past);
          if (t.amount >= usual * params.behaviorMultiplier) {
            out.set(t.uid, `${money(t.amount)} ${t.currency} is ${(t.amount / usual).toFixed(1)}x the usual ${money(usual)} sent by ${sender}.`);
          }
        }
        past.push(t.amount);
      }
    }
    return out;
  },
});
