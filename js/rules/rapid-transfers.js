// ПРАВИЛО: цепочка переводов с очень короткими паузами.
TRACE.rules.push({
  id: 'rapid_transfers', name: 'Rapid successive transfers', weight: 20,
  description: 'Transfers from one sender with very short gaps between them.',
  run({ bySender, params }) {
    const out = new Map(), gap = params.rapidGapMin * 60000;
    for (const [sender, list] of bySender) {
      let start = 0;
      for (let i = 1; i <= list.length; i++) {
        if (i < list.length && list[i].ts - list[i - 1].ts <= gap) continue;
        const n = i - start;
        if (n >= params.rapidCount) {
          for (let j = start; j < i; j++) out.set(list[j].uid, `Part of a chain of ${n} transfers from ${sender}, each at most ${params.rapidGapMin} min apart.`);
        }
        start = i;
      }
    }
    return out;
  },
});
