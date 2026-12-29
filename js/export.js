// СКАЧИВАНИЕ: CSV, текстовое досье и PDF.
(() => {
  const download = (name, text, type = 'text/plain;charset=utf-8') => {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const base = () => TRACE.app.dataset.name.replace(/\.csv.*$/i, '').replace(/[^\p{L}\p{N}_-]+/gu, '_') || 'dataset';

  const csv = (rows, suffix) => {
    const { when } = TRACE.u;
    const data = rows.map((t) => ({
      'Transaction ID': t.id, 'Sender account / entity': t.sender, 'Receiver account / entity': t.receiver,
      'Amount': t.amount, 'Currency': t.currency, 'Date and time': when(t.ts), 'Transaction type': t.type,
      'City / location': t.location || '', 'Risk score (0-100)': t.score, 'Risk level': t.level,
      'Triggered rule names': t.hits.map((h) => h.name).join(' | '), 'Rule explanations': t.hits.map((h) => h.text).join(' | '),
      'Review status': TRACE.STATUSES[TRACE.app.caseOf(t).status], 'Analyst note': TRACE.app.caseOf(t).note || '',
      'Investigation case IDs': TRACE.app.investigations.items.filter((c) => c.evidence.some((e) => e.type === 'transaction' && String(e.ref) === String(t.uid))).map((c) => c.id).join('; '),
    }));
    // escapeFormulae защищает от вредных формул при открытии в Excel
    download(`${base()}_${suffix}.csv`, '\ufeff' + Papa.unparse(data, { escapeFormulae: true }), 'text/csv;charset=utf-8');
  };

  const summary = (rows) => {
    const { money, when } = TRACE.u;
    const blocks = rows.map((t) => {
      const c = TRACE.app.caseOf(t);
      return [`## ${t.id}: ${t.level} (${t.score}/100), status: ${TRACE.STATUSES[c.status]}`,
        `${t.sender} -> ${t.receiver}, ${money(t.amount)} ${t.currency}, ${when(t.ts)}`,
        ...t.hits.map((h) => `- ${h.name} (+${h.points}): ${h.text}`),
        ...(c.note ? [`Note: ${c.note}`] : [])].join('\n');
    });
    download(`${base()}_investigation.md`, [`# Investigation summary: ${TRACE.app.dataset.name}`, TRACE.DISCLAIMER, ...blocks].join('\n\n'));
  };

  const pdf = () => {
    const { money, when } = TRACE.u, s = TRACE.app.stats;
    const flagged = TRACE.app.rows.filter((t) => t.level !== 'LOW').sort((a, b) => b.score - a.score);
    const doc = new jspdf.jsPDF({ orientation: 'landscape' });
    doc.setFontSize(18); doc.text('TRACE Lite - Analysis Report', 14, 16);
    doc.setFontSize(10);
    const lines = doc.splitTextToSize([
      `Dataset: ${TRACE.app.dataset.name}`, `Analysis date: ${when(Date.now())}`, `Transactions: ${s.total}`,
      `Volume: ${Object.entries(s.volume).map(([c, v]) => `${money(v)} ${c}`).join(', ')}`,
      `Risk: HIGH ${s.HIGH}, MEDIUM ${s.MEDIUM}, LOW ${s.LOW}`, TRACE.DISCLAIMER].join('\n'), 265);
    doc.text(lines, 14, 25);
    doc.autoTable({
      startY: 28 + lines.length * 5,
      head: [['ID', 'Sender', 'Receiver', 'Amount', 'Score', 'Status', 'Explanations']],
      body: flagged.slice(0, 500).map((t) => [t.id, t.sender, t.receiver, `${money(t.amount)} ${t.currency}`, `${t.score} ${t.level}`,
        TRACE.STATUSES[TRACE.app.caseOf(t).status], t.hits.map((h) => `${h.name}: ${h.text}`.replace(/->/g, '>')).join('\n')]),
      styles: { fontSize: 7 }, headStyles: { fillColor: [0, 60, 70] }, columnStyles: { 6: { cellWidth: 110 } },
    });
    if (flagged.length > 500) { doc.addPage(); doc.text(`Only 500 of ${flagged.length} suspicious transactions are listed. Use the CSV export for all.`, 14, 16); }
    doc.save(`${base()}_report.pdf`);
  };

  const caseReport = (c) => {
    const evidence = (c.evidence || []).map((e) => {
      const t = e.type === 'transaction' ? TRACE.app.rows.find((r) => String(r.uid) === String(e.ref)) : null;
      return { ...e, transaction: t ? { id: t.id, sender: t.sender, receiver: t.receiver, amount: t.amount, currency: t.currency, timestamp: whenSafe(t.ts), riskScore: t.score, riskLevel: t.level, rules: t.hits.map((h) => ({ name: h.name, explanation: h.text })) } : undefined };
    });
    const report = { case: { id: c.id, title: c.title, priority: c.priority, status: c.status, description: c.description, createdAt: new Date(c.createdAt).toISOString() }, evidence, timeline: (c.notes || []).slice().sort((a,b) => a.ts-b.ts), transactionChronology: evidence.filter((e) => e.transaction).map((e) => e.transaction).sort((a,b) => new Date(a.timestamp)-new Date(b.timestamp)) };
    download(`${c.id}-investigation.json`, JSON.stringify(report, null, 2), 'application/json;charset=utf-8');
    if (window.jspdf?.jsPDF) {
      const doc = new jspdf.jsPDF(); let y = 16;
      const lines = [`CASE ${c.id}`, c.title, `Priority: ${c.priority} | Status: ${c.status}`, `Description: ${c.description || '-'}`, '', 'EVIDENCE', ...evidence.map((e) => `${e.type}: ${e.label}`), '', 'ANALYST TIMELINE', ...(c.notes || []).slice().sort((a,b)=>a.ts-b.ts).map((n) => `${whenSafe(n.ts)} ${n.tags || ''} ${n.text}`), '', 'TRANSACTION CHRONOLOGY', ...report.transactionChronology.map((t) => `${t.timestamp} | ${t.id} | ${t.sender} -> ${t.receiver} | ${t.amount} ${t.currency} | ${t.riskLevel} ${t.riskScore}`)];
      lines.forEach((line) => { const wrapped = doc.splitTextToSize(line, 180); if (y + wrapped.length * 6 > 280) { doc.addPage(); y = 16; } doc.text(wrapped, 14, y); y += wrapped.length * 6; });
      doc.save(`${c.id}-investigation.pdf`);
    }
  };
  const whenSafe = (ts) => TRACE.u.when(ts);
  TRACE.export = { download, csv, summary, pdf, caseReport };
})();
