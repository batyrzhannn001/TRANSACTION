// СТРАНИЦА: баллы правил, пороги риска, параметры анализа, сброс данных.
(() => {
  TRACE.pages.settings = {
    render(el) {
      const s = TRACE.app.settings;
      const num = (name, value) => `<input type="number" min="0" data-name="${name}" value="${value}" style="width:90px">`;
      const line = (label, control) => `<p style="display:flex;justify-content:space-between;gap:10px"><span>${label}</span>${control}</p>`;
      el.innerHTML = TRACE.app.title('Settings', 'Saving runs the analysis again.', '<button class="button main" id="save">Save and re-analyse</button><button class="button" id="defaults">Restore defaults</button>') +
        `<div class="grid two"><div class="card"><h2>Rule weights</h2>${TRACE.rules.map((r) => line(`<input type="checkbox" data-on="${r.id}" ${s.off[r.id] ? '' : 'checked'}> ${r.name}`, num('w:' + r.id, TRACE.weightOf(r, s)))).join('')}</div>
        <div><div class="card"><h2>Risk thresholds</h2>${line('Medium from', num('t:medium', s.thresholds.medium))}${line('High from', num('t:high', s.thresholds.high))}</div>
        <div class="card"><h2>Analysis preferences</h2>${Object.entries(s.params).map(([k, v]) => line(k.replace(/([A-Z])/g, ' $1').toLowerCase(), num('p:' + k, v))).join('')}</div>
        <div class="card"><h2>Data</h2><button class="button" id="sample">Load sample data</button> <button class="button" id="reset">Reset dataset</button></div></div></div>`;
      el.querySelector('#save').onclick = () => {
        const next = TRACE.defaultSettings();
        let valid = true;
        el.querySelectorAll('[data-name]').forEach((i) => {
          const [kind, key] = i.dataset.name.split(':'), v = i.value === '' ? NaN : +i.value;
          if (!(v >= 0)) valid = false;
          ({ w: next.weights, t: next.thresholds, p: next.params })[kind][key] = v;
        });
        el.querySelectorAll('[data-on]').forEach((i) => { if (!i.checked) next.off[i.dataset.on] = true; });
        const { medium, high } = next.thresholds;
        if (!valid || !(medium > 0 && high > medium && high <= 100) || Object.entries(next.params).some(([k,v]) => ['nightStart','nightEnd','newRelationshipMinHistory'].includes(k) ? v < 0 : ['transitRatio','nearThresholdRatio'].includes(k) ? !(v > 0 && v <= 1) : v < 1) || next.params.nightStart > 23 || next.params.nightEnd > 23) {
          return TRACE.app.fail('Check parameter ranges and risk thresholds (0 < medium < high <= 100).');
        }
        TRACE.app.saveSettings(next);
      };
      el.querySelector('#defaults').onclick = () => TRACE.app.saveSettings(TRACE.defaultSettings());
      el.querySelector('#sample').onclick = () => TRACE.app.loadSample();
      el.querySelector('#reset').onclick = () => confirm('Remove the dataset?') && TRACE.app.setDataset(null);
    },
  };
})();
