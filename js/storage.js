// СОХРАНЕНИЕ в браузере: большой набор данных — IndexedDB, мелочи — localStorage.
(() => {
  const run = (mode, action) => new Promise((resolve, reject) => {
    const open = indexedDB.open('trace-lite-simple', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('kv');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction('kv', mode), req = action(tx.objectStore('kv'));
      tx.oncomplete = () => { open.result.close(); resolve(req.result); };
      tx.onerror = () => { open.result.close(); reject(tx.error); };
    };
  });
  TRACE.storage = {
    saveDataset: (d) => run('readwrite', (s) => (d ? s.put(d, 'dataset') : s.delete('dataset'))),
    loadDataset: () => run('readonly', (s) => s.get('dataset')),
    get: (key, fallback) => { try { return JSON.parse(localStorage.getItem('tls:' + key)) ?? fallback; } catch { return fallback; } },
    set: (key, value) => { try { localStorage.setItem('tls:' + key, JSON.stringify(value)); return true; } catch { return false; } },
    remove: (key) => { try { localStorage.removeItem('tls:' + key); return true; } catch { return false; } },
  };
})();
