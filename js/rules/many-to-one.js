// ПРАВИЛО: много разных счетов платят одному получателю.
TRACE.rules.push({
  id: 'many_to_one', name: 'Many-to-one transfers', weight: 15,
  description: 'Many different accounts pay the same receiver in a short period.',
  run({ byReceiver, params }) {
    const out = new Map(), span = params.manyWindowHours * 3600000;
    for (const [receiver, list] of byReceiver) {
      const senders = new Map();
      let start = 0, marked = 0;
      for (let end = 0; end < list.length; end++) {
        senders.set(list[end].sender, (senders.get(list[end].sender) || 0) + 1);
        while (list[end].ts - list[start].ts > span) {
          const s = list[start++].sender, left = senders.get(s) - 1;
          if (left) senders.set(s, left); else senders.delete(s);
        }
        if (senders.size >= params.manySenders) {
          for (let i = Math.max(start, marked); i <= end; i++) {
            out.set(list[i].uid, `${receiver} received money from at least ${params.manySenders} accounts within ${params.manyWindowHours} h.`);
          }
          marked = end + 1;
        }
      }
    }
    return out;
  },
});
