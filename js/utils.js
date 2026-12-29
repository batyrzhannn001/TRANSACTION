// Маленькие помощники, которые нужны во всех файлах.
(() => {
  const two = (n) => String(n).padStart(2, '0');
  TRACE.u = {
    // Защита: текст из CSV нельзя вставлять в страницу без этой функции
    esc: (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    money: (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    short: (n) => Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n),
    day: (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; },
    when: (ts) => { const d = new Date(ts); return `${TRACE.u.day(ts)} ${two(d.getHours())}:${two(d.getMinutes())}`; },
    median: (list) => {
      if (!list.length) return 0;
      const s = [...list].sort((a, b) => a - b), m = s.length >> 1;
      return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
    },
    group: (list, key) => {
      const map = new Map();
      for (const item of list) {
        const k = key(item);
        if (!map.has(k)) map.set(k, []);
        map.get(k).push(item);
      }
      return map;
    },
  };
})();
