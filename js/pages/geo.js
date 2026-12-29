// TRACE Geo — offline-first Kazakhstan transaction map.
// City means transaction location only. Coordinates are city reference points, never account locations.
(() => {
  const { esc, money, when } = TRACE.u;
  const norm = s => String(s || '').trim().toLocaleLowerCase().replace(/[ё]/g,'е').replace(/\s+/g,' ');
  const cleanCity = s => norm(s).replace(/^(г\.?\s*|город\s+|қ\.?\s*|қаласы\s+)/,'').replace(/,?\s*(казахстан|қазақстан|kazakhstan)$/,'').trim();
  const aliases = new Map();
  const addCity = (names, lat, lon) => names.forEach(n => aliases.set(cleanCity(n), {lat, lon, label:names[0]}));
  // Reference-point coordinates compiled from GeoNames / published city-coordinate gazetteers.
  addCity(['Almaty','Алматы'],43.25249,76.91150);
  addCity(['Astana','Астана','Nur-Sultan','Нур-Султан'],51.18010,71.44598);
  addCity(['Shymkent','Шымкент'],42.30988,69.60042);
  addCity(['Aktobe','Aqtobe','Актобе','Ақтөбе'],50.27969,57.20718);
  addCity(['Karagandy','Karaganda','Қарағанды','Караганда'],49.80187,73.10211);
  addCity(['Taraz','Тараз'],42.89799,71.37334);
  addCity(['Kyzylorda','Qyzylorda','Қызылорда','Кызылорда'],44.85278,65.50917);
  addCity(['Oral','Uralsk','Орал','Уральск'],51.24601,51.42558);
  addCity(['Pavlodar','Павлодар'],52.27601,76.96881);
  addCity(['Oskemen','Öskemen','Ust-Kamenogorsk','Усть-Каменогорск','Өскемен'],49.97143,82.60586);
  addCity(['Semey','Семей'],50.42064,80.25025);
  addCity(['Atyrau','Атырау'],47.10480,51.88427);
  addCity(['Aktau','Ақтау','Актау'],43.66105,51.17392);
  addCity(['Balkhash','Балқаш','Балхаш'],46.85,74.95);
  addCity(['Zhezkazgan','Jezkazghan','Жезқазған','Жезказган'],47.80,67.71);
  addCity(['Kokshetau','Көкшетау','Кокшетау'],53.28414,69.39364);
  addCity(['Kostanay','Qostanay','Қостанай','Костанай'],53.21435,63.62463);
  addCity(['Petropavl','Petropavlovsk','Петропавл','Петропавловск'],54.87343,69.15065);
  addCity(['Taldykorgan','Taldyqorghan','Талдықорған','Талдыкорган'],45.01556,78.37389);
  addCity(['Ekibastuz','Екібастұз','Экибастуз'],51.72371,75.32287);
  addCity(['Turkistan','Түркістан','Туркестан'],43.29458,68.25685);
  addCity(['Temirtau','Теміртау','Темиртау'],50.05096,72.96607);
  addCity(['Rudny','Rudnyy','Рудный'],52.97184,63.11283);

  const countryPath = 'M 984.8 212.0 L 966.6 232.8 L 946.9 235.8 L 945.7 267.1 L 932.5 281.2 L 885.2 270.9 L 868.1 326.9 L 855.9 333.8 L 808.7 346.3 L 830.1 400.6 L 813.8 408.7 L 815.7 426.6 L 801.0 422.0 L 789.1 410.7 L 714.3 406.6 L 705.6 410.1 L 671.7 396.9 L 658.2 403.4 L 654.5 421.8 L 615.3 411.1 L 599.7 415.5 L 594.3 429.2 L 549.3 456.7 L 538.9 479.1 L 530.0 479.3 L 523.5 464.5 L 493.2 463.5 L 488.3 437.9 L 476.7 437.7 L 478.5 406.3 L 450.0 383.5 L 381.3 390.5 L 358.5 362.3 L 297.7 325.4 L 236.4 343.9 L 237.3 459.1 L 225.1 460.6 L 208.5 436.1 L 192.4 427.4 L 165.3 433.9 L 154.8 444.3 L 153.5 436.7 L 159.3 423.6 L 154.8 412.7 L 127.2 402.1 L 116.5 374.0 L 103.3 366.1 L 102.5 355.9 L 125.7 358.9 L 126.6 336.1 L 146.8 331.0 L 167.6 335.7 L 171.9 305.2 L 167.7 285.8 L 143.9 287.4 L 123.6 279.7 L 73.8 300.0 L 61.7 295.0 L 64.2 278.9 L 49.0 258.0 L 31.3 258.9 L 11.1 237.7 L 24.8 214.0 L 17.9 207.6 L 36.9 173.3 L 61.4 191.4 L 64.3 168.6 L 113.5 134.6 L 150.7 133.8 L 231.4 168.1 L 256.6 154.9 L 294.4 154.3 L 324.8 170.5 L 331.7 161.2 L 365.2 162.5 L 371.1 147.7 L 332.6 126.2 L 355.4 111.0 L 351.0 102.5 L 373.8 94.4 L 356.6 73.0 L 367.5 62.3 L 456.6 51.4 L 468.3 43.7 L 527.8 32.2 L 549.2 19.2 L 592.0 25.9 L 599.5 58.3 L 624.4 50.7 L 655.0 61.4 L 653.0 78.4 L 675.8 76.7 L 735.5 47.2 L 726.8 57.0 L 757.2 81.1 L 810.4 160.5 L 823.1 144.1 L 855.9 162.1 L 890.1 154.1 L 903.2 159.7 L 914.7 177.8 L 931.3 183.8 L 941.5 197.1 L 972.1 192.9 L 984.8 212.0 Z';
  let mode = 'activity', selected = '', page = 0, zoom = 1;
  let filters = { city:'', from:'', to:'', min:'', max:'', level:'', channel:'' };
  const PAGE = 20;
  const suspicious = t => t.level === 'MEDIUM' || t.level === 'HIGH';
  const cityKey = t => norm(t.location);
  const option = (v, label, current) => `<option value="${esc(v)}" ${v === current ? 'selected' : ''}>${esc(label)}</option>`;
  const localTime = v => v ? new Date(v).getTime() : null;
  const pointFor = name => aliases.get(cleanCity(name)) || null;
  const xy = p => ({x:(p.lon-46)/(88-46)*1000, y:(56-p.lat)/(56-40)*500});
  function filtered() {
    const f=filters, from=localTime(f.from), to=localTime(f.to);
    return TRACE.app.rows.filter(t => (!f.city || cityKey(t)===f.city) && (!f.level || (f.level==='SUSPICIOUS'?suspicious(t):t.level===f.level)) && (!f.channel || norm(t.channel)===f.channel) && (from===null || t.ts>=from) && (to===null || t.ts<=to) && (f.min==='' || t.amount>=+f.min) && (f.max==='' || t.amount<=+f.max));
  }
  function aggregate(rows) {
    const groups=new Map();
    for(const t of rows){const k=cityKey(t);if(!k)continue;if(!groups.has(k))groups.set(k,{key:k,name:t.location,rows:[],flagged:0,high:0});const g=groups.get(k);g.rows.push(t);if(suspicious(t))g.flagged++;if(t.level==='HIGH')g.high++;}
    return [...groups.values()].sort((a,b)=>b.rows.length-a.rows.length||a.name.localeCompare(b.name));
  }
  const stat=(label,value)=>`<div class="card"><div class="label">${label}</div><div class="big">${esc(value)}</div></div>`;
  TRACE.geo={destroy(){}};
  TRACE.pages.geo={needsData:true,render(el){
    const allCities=aggregate(TRACE.app.rows), channels=[...new Set(TRACE.app.rows.map(t=>norm(t.channel)).filter(Boolean))].sort();
    el.innerHTML=TRACE.app.title('TRACE Geo','Explore transaction activity by city in Kazakhstan. City denotes the transaction location, not an account address.')+
      `<div class="card geo-filters"><div class="row">
      <label>City<select data-g="city">${option('','All cities',filters.city)}${allCities.map(g=>option(g.key,g.name,filters.city)).join('')}</select></label>
      <label>From<input type="datetime-local" data-g="from" value="${esc(filters.from)}"></label><label>To<input type="datetime-local" data-g="to" value="${esc(filters.to)}"></label>
      <label>Min amount<input type="number" min="0" data-g="min" value="${esc(filters.min)}"></label><label>Max amount<input type="number" min="0" data-g="max" value="${esc(filters.max)}"></label>
      <label>Risk<select data-g="level">${[['','All'],['SUSPICIOUS','Suspicious'],['LOW','Low'],['MEDIUM','Medium'],['HIGH','High']].map(([v,l])=>option(v,l,filters.level)).join('')}</select></label>
      <label>Channel<select data-g="channel">${option('','All channels',filters.channel)}${channels.map(c=>option(c,c,filters.channel)).join('')}</select></label><button class="button" id="geo-clear">Clear</button></div></div>
      <div id="geo-stats" class="grid stats"></div>
      <div class="card geo-map-card"><div class="row geo-modes">${[['activity','Activity Map'],['risk','Risk Map'],['transaction','Transaction Map']].map(([v,l])=>`<button class="button ${mode===v?'main':''}" data-mode="${v}">${l}</button>`).join('')}</div>
      <p class="muted" id="geo-note"></p><div id="geo-map" role="group" aria-label="Offline interactive map of Kazakhstan"></div><div id="geo-lookup"></div></div>
      <div class="geo-bottom"><div class="card"><h2>City ranking</h2><div id="geo-ranking"></div></div><div class="card"><h2>City activity</h2><div id="geo-city"></div></div></div>`;
    const $=s=>el.querySelector(s);
    const detail=()=>{
      const g=aggregate(filtered()).find(x=>x.key===selected), target=$('#geo-city');
      if(!g){target.innerHTML='<p class="muted">Select a city on the map or in the ranking.</p>';return;}
      const pages=Math.ceil(g.rows.length/PAGE);page=Math.min(page,Math.max(0,pages-1));
      const rows=[...g.rows].sort((a,b)=>b.ts-a.ts).slice(page*PAGE,(page+1)*PAGE);
      target.innerHTML=`<h3>${esc(g.name)}</h3><p>${g.rows.length} transactions · ${g.flagged} suspicious</p><div class="scroll"><table><thead><tr><th>ID</th><th>Time</th><th>Amount</th><th>Sender</th><th>Receiver</th><th>Channel</th><th>Risk</th></tr></thead><tbody>${rows.map(t=>`<tr data-tx="${t.uid}" tabindex="0"><td class="mono">${esc(t.id)}</td><td>${when(t.ts)}</td><td>${money(t.amount)} ${esc(t.currency)}</td><td>${esc(t.sender)}</td><td>${esc(t.receiver)}</td><td>${esc(t.channel||'—')}</td><td>${TRACE.app.badge(t.level)} ${t.score}</td></tr>`).join('')}</tbody></table></div><div class="row geo-pager"><button class="button" id="geo-prev" ${page===0?'disabled':''}>Previous</button><span>${page+1} / ${pages}</span><button class="button" id="geo-next" ${page+1>=pages?'disabled':''}>Next</button></div>`;
      $('#geo-prev').onclick=()=>{page--;detail();};$('#geo-next').onclick=()=>{page++;detail();};
    };
    const pick=k=>{selected=k;page=0;detail();drawMap();};
    function drawMap(){
      const rows=filtered(), groups=aggregate(rows), missing=rows.filter(t=>!cityKey(t)).length;
      const located=groups.filter(g=>pointFor(g.name));
      const unlocated=groups.filter(g=>!pointFor(g.name));
      const map=$('#geo-map');
      const vbW=1000/zoom,vbH=500/zoom,vbX=(1000-vbW)/2,vbY=(500-vbH)/2;
      const grid=[];for(let x=0;x<=1000;x+=100)grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="500" class="geo-gridline"/>`);for(let y=0;y<=500;y+=100)grid.push(`<line x1="0" y1="${y}" x2="1000" y2="${y}" class="geo-gridline"/>`);
      const markers=located.map(g=>{
        const p=xy(pointFor(g.name)),count=mode==='risk'?g.flagged:g.rows.length;if(mode==='risk'&&!count)return '';
        const fill=mode==='risk'?(g.high?'#EF4444':'#F59E0B'):'#10B981';
        const radius=Math.min(27,8+Math.sqrt(Math.max(1,count))*1.8),active=g.key===selected;
        const title=`${g.name}: ${count} ${mode==='risk'?'suspicious':'transactions'}`;
        return `<g class="geo-city-marker ${active?'is-selected':''}" data-city="${esc(g.key)}" tabindex="0" role="button" aria-label="${esc(title)}"><circle cx="${p.x}" cy="${p.y}" r="${radius+8}" class="geo-marker-halo"/><circle cx="${p.x}" cy="${p.y}" r="${radius}" fill="${fill}" class="geo-marker-core"/><text x="${p.x}" y="${p.y+4}" class="geo-marker-count">${count}</text><text x="${p.x}" y="${p.y+radius+18}" class="geo-city-label">${esc(g.name)}</text></g>`;
      }).join('');
      map.innerHTML=`<div class="geo-map-toolbar"><button type="button" data-zoom="in" aria-label="Zoom in">+</button><button type="button" data-zoom="out" aria-label="Zoom out">−</button><button type="button" data-zoom="reset" aria-label="Reset map">Reset</button></div><svg class="geo-svg-map" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" role="img" aria-label="Schematic geographic outline of Kazakhstan with transaction city markers"><defs><linearGradient id="geo-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#E8F0F4"/></linearGradient></defs>${grid.join('')}<path d="${countryPath}" class="geo-country"/><text x="500" y="260" class="geo-country-label">KAZAKHSTAN</text>${markers}</svg><div class="geo-map-footer"><span>Offline vector overview · city reference points</span><span>${located.length} / ${groups.length} cities mapped</span></div>`;
      map.querySelectorAll('[data-city]').forEach(node=>{node.addEventListener('click',()=>pick(node.dataset.city));node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(node.dataset.city);}});});
      map.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{const v=b.dataset.zoom;if(v==='in')zoom=Math.min(2.5,zoom*1.25);else if(v==='out')zoom=Math.max(1,zoom/1.25);else zoom=1;drawMap();});
      $('#geo-note').textContent=`${located.length} of ${groups.length} cities have verified reference coordinates · ${missing} transactions without a city. ${unlocated.length?`${unlocated.length} city names are not in the built-in gazetteer and are intentionally not plotted.`:''} Suspicious = MEDIUM + HIGH. ${mode==='transaction'?'Select a city marker, then open an individual transaction in the list.':mode==='risk'?'Marker size reflects suspicious count; red indicates at least one HIGH operation.':'Marker size reflects total transaction activity.'}`;
      $('#geo-lookup').innerHTML=unlocated.length?`<p class="muted">Not mapped: ${unlocated.map(g=>esc(g.name)).join(', ')}. These names remain in the statistics and ranking. No guessed coordinates are used.</p>`:'';
      detail();
    }
    function draw(){
      const rows=filtered(),groups=aggregate(rows);
      $('#geo-stats').innerHTML=stat('Total transactions',rows.length.toLocaleString())+stat('Cities',groups.length)+stat('Top city',groups[0]?.name||'—')+stat('Suspicious',rows.filter(suspicious).length.toLocaleString());
      if(!groups.some(g=>g.key===selected)){selected='';page=0;}
      $('#geo-ranking').innerHTML=groups.length?`<div class="geo-rank-list">${groups.map((g,i)=>`<button class="geo-rank ${selected===g.key?'active':''}" data-city="${esc(g.key)}"><span>${i+1}. ${esc(g.name)}</span><b>${g.rows.length}</b></button>`).join('')}</div>`:'<p class="muted">No cities in this selection.</p>';
      $('#geo-ranking').querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>pick(b.dataset.city));
      drawMap();
    }
    el.querySelectorAll('[data-g]').forEach(i=>i.onchange=()=>{filters[i.dataset.g]=i.value;page=0;draw();});
    $('#geo-clear').onclick=()=>{filters={city:'',from:'',to:'',min:'',max:'',level:'',channel:''};selected='';page=0;TRACE.app.render();};
    el.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;el.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('main',x.dataset.mode===mode));draw();});
    draw();
  }};
})();
