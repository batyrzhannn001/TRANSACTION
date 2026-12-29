// ПРАВИЛО: первый перевод этому получателю (у отправителя уже есть история).
TRACE.rules.push({
  id: 'new_relationship', name: 'New account relationship', weight: 5,
  description: 'First transfer between this pair, for a sender with history.',
  run({ bySender, params }) {
    const out = new Map();
    for (const [sender, list] of bySender) {
      const seen = new Set();
      list.forEach((t, i) => {
        if (!seen.has(t.receiver) && i >= params.newRelationshipMinHistory) {
          out.set(t.uid, `First transfer from ${sender} to ${t.receiver} after ${i} earlier transfers.`);
        }
        seen.add(t.receiver);
      });
    }
    return out;
  },
});
