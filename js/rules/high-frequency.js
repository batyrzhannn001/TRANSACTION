// ПРАВИЛО: слишком много переводов одного отправителя за окно времени.
TRACE.rules.push({
  id: 'high_frequency', name: 'High transaction frequency', weight: 20,
  description: 'One sender makes many transfers inside a time window.',
  run({ bySender, params }) {
    const out = new Map(), span = params.frequencyWindowMin * 60000;
    for (const [sender, list] of bySender) {
      let start = 0, marked = 0;
      for (let end = 0; end < list.length; end++) {
        while (list[end].ts - list[start].ts > span) start++;
        if (end - start + 1 >= params.frequencyCount) {
          for (let i = Math.max(start, marked); i <= end; i++) {
            out.set(list[i].uid, `${sender} sent at least ${params.frequencyCount} transfers within ${params.frequencyWindowMin} minutes.`);
          }
          marked = end + 1;
        }
      }
    }
    return out;
  },
});
