// ПРАВИЛО: сразу две привычки нарушены (тип, город, валюта, время суток).
TRACE.rules.push({
  id: 'unusual_pattern', name: 'Unusual transaction pattern', weight: 10,
  description: 'Two or more habits differ: type, location, currency or hour.',
  run({ bySender, params }) {
    const out = new Map();
    for (const list of bySender.values()) {
      const types = new Set(), places = new Set(), currencies = new Set(), hours = new Set();
      list.forEach((t, i) => {
        const hour = new Date(t.ts).getHours();
        if (i >= params.patternMinHistory) {
          const diff = [];
          if (!types.has(t.type)) diff.push(`new type "${t.type}"`);
          if (t.location && places.size && !places.has(t.location)) diff.push(`new location "${t.location}"`);
          if (!currencies.has(t.currency)) diff.push(`new currency ${t.currency}`);
          if (![-2, -1, 0, 1, 2].some((d) => hours.has((hour + d + 24) % 24))) diff.push(`unusual hour ${hour}:00`);
          if (diff.length >= 2) out.set(t.uid, `Differs from this sender's history: ${diff.join(', ')}.`);
        }
        types.add(t.type); currencies.add(t.currency); hours.add(hour);
        if (t.location) places.add(t.location);
      });
    }
    return out;
  },
});
