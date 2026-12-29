// ЧТЕНИЕ CSV: поиск колонок, проверка строк, перевод в числа и даты.
(() => {
  const FIELDS = [
    { key: 'id', label: 'Transaction ID', names: ['transaction_id', 'id', 'txn_id', 'tx_id'] },
    { key: 'sender', label: 'Sender account', required: true, names: ['sender_account', 'sender', 'from_account', 'from'] },
    { key: 'receiver', label: 'Receiver account', required: true, names: ['receiver_account', 'receiver', 'to_account', 'to'] },
    { key: 'amount', label: 'Amount', required: true, names: ['amount', 'value', 'transaction_amount'] },
    { key: 'currency', label: 'Currency', names: ['currency', 'ccy'] },
    { key: 'timestamp', label: 'Date / time', required: true, names: ['timestamp', 'date', 'datetime'] },
    { key: 'type', label: 'Transaction type', names: ['transaction_type', 'type'] },
    { key: 'channel', label: 'Transaction channel', names: ['channel', 'transaction_channel'] },
    { key: 'opened', label: 'Sender account opening date', names: ['account_opened', 'sender_account_opened', 'account_open_date'] },
    { key: 'location', label: 'Transaction city', names: ['city', 'location'] },
    { key: 'age', label: 'Sender account age (days)', names: ['sender_account_age_days'] },
  ];
  const clean = (s) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

  const autoMap = (headers) => {
    const map = {};
    for (const f of FIELDS) {
      for (const name of f.names) {
        const h = headers.find((x) => clean(x) === name);
        if (h) { map[f.key] = h; break; }
      }
    }
    return map;
  };

  const amount = (raw) => {
    let s = raw.replace(/[\s']/g, '').replace(/^[$€£₸₽]|[$€£₸₽]$/g, '');
    if (!/^\+?[\d.,]+$/.test(s)) return NaN;
    const c = s.lastIndexOf(','), d = s.lastIndexOf('.');
    if (c >= 0 && d >= 0) s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    else if (c >= 0) s = /^\+?[1-9]\d{0,2}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
    else if ((s.match(/\./g) || []).length > 1) s = s.replace(/\./g, '');
    return Number(s);
  };

  const build = (y, mo, d, h = 0, mi = 0, sec = 0) => {
    const x = new Date(y, mo - 1, d, h, mi, sec);
    return x.getFullYear() === +y && x.getMonth() === mo - 1 && x.getDate() === +d && h < 24 && mi < 60 ? x.getTime() : NaN;
  };

  // order: 'DMY' (день первым) или 'MDY' (месяц первым)
  const date = (raw, order = 'DMY') => {
    const v = raw.trim();
    if (/^\d{10}$/.test(v)) return v * 1000;
    if (/^\d{13}$/.test(v)) return +v;
    const time = '(?:[T ,]+(\\d{1,2}):(\\d{2})(?::(\\d{2})(?:\\.\\d+)?)?)?';
    let m = v.match(new RegExp(`^(\\d{4})[-/.](\\d{1,2})[-/.](\\d{1,2})${time}$`));
    if (m) return build(m[1], +m[2], +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
    m = v.match(new RegExp(`^(\\d{1,2})[./-](\\d{1,2})[./-](\\d{4})${time}$`));
    if (m) {
      const [d, mo] = order === 'DMY' ? [m[1], m[2]] : [m[2], m[1]];
      return build(m[3], +mo, +d, +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
    }
    return /^\d{4}-\d{2}-\d{2}T.*(Z|[+-]\d{2}:?\d{2})$/.test(v) ? Date.parse(v) : NaN;
  };

  const guessOrder = (values) => {
    for (const v of values) {
      const m = String(v).match(/^(\d{1,2})[./-](\d{1,2})[./-]\d{4}/);
      if (m && +m[2] > 12) return 'MDY';
      if (m && +m[1] > 12) return 'DMY';
    }
    return 'DMY';
  };

  const normalize = (rows, map, order) => {
    const transactions = [], errors = [];
    let skipped = 0;
    rows.forEach((row, i) => {
      const get = (k) => (map[k] ? String(row[map[k]] ?? '').trim() : '');
      const t = {
        uid: i, id: get('id') || `ROW-${i + 2}`, sender: get('sender'), receiver: get('receiver'),
        amount: amount(get('amount')), ts: date(get('timestamp'), order),
        currency: get('currency').toUpperCase() || 'UNSPECIFIED',
        type: get('type').toLowerCase() || 'transfer', location: get('location'),
        channel: get('channel').toLowerCase(), senderAccountAgeDays: get('age') !== '' && Number.isFinite(Number(get('age'))) && Number(get('age')) >= 0 ? Number(get('age')) : null, opened: get('opened') ? date(get('opened'), order) : null,
      };
      const bad = [];
      if (!t.sender) bad.push('missing sender');
      if (!t.receiver) bad.push('missing receiver');
      if (!(t.amount > 0 && Number.isFinite(t.amount))) bad.push(`bad amount "${get('amount')}"`);
      if (!Number.isFinite(t.ts)) bad.push(`bad date "${get('timestamp')}"`);
      if (bad.length) { skipped++; if (errors.length < 30) errors.push(`Line ${i + 2}: ${bad.join(', ')}`); }
      else transactions.push(t);
    });
    return { transactions, errors, skipped };
  };

  // file может быть настоящим файлом или строкой
  const parse = (file) => new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true, skipEmptyLines: 'greedy',
      complete: (r) => {
        const headers = (r.meta.fields || []).filter(Boolean);
        if (headers.length < 2 || !r.data.length) reject(new Error('The file needs a header row and at least one data row.'));
        else resolve({ headers, rows: r.data });
      },
      error: reject,
    });
  });

  TRACE.csv = { FIELDS, autoMap, amount, date, guessOrder, normalize, parse };
})();
