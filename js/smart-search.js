// Глобальный поиск TRACE Lite: транзакции, участники, правила и страницы.
(() => {
  const pages = [
    ['Dashboard', 'dashboard', 'Overview and key metrics'], ['Transactions', 'transactions', 'All transactions'],
    ['Network', 'network', 'Account relationship graph'], ['Geo', 'geo', 'Transaction locations'],
    ['Risk', 'risk', 'Risk rules and alerts'], ['Reports', 'reports', 'Exports and reports'],
    ['Settings', 'settings', 'Analysis settings'], ['Investigation', 'investigation', 'Cases, evidence and analyst notes'],
  ];
  const norm = (v) => String(v ?? '').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const distance = (a, b) => { if (Math.abs(a.length-b.length)>2) return 9; let p=Array.from({length:b.length+1},(_,i)=>i); for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(q[j-1]+1,p[j]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q;}return p[b.length]; };
  const fuzzy = (hay, q) => { const h=norm(hay), n=norm(q); if(!n)return true; if(h.includes(n))return true; return n.length>=4 && h.split(/[^\p{L}\p{N}]+/u).some(w=>distance(w,n)<=1); };
  const highlight = (s,q) => { const safe=esc(s); const n=norm(q); if(!n || n.length<2)return safe; const i=norm(s).indexOf(n); return i<0?safe:esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+n.length))+'</mark>'+esc(s.slice(i+n.length)); };
  let selected=0, results=[], input;
  function data() {
    const app=TRACE.app; if(!app)return [];
    const out=[];
    app.rows.forEach(t=>out.push({group:'Transactions',title:t.id,sub:`${t.sender} → ${t.receiver} · ${TRACE.u.money(t.amount)} ${t.currency} · ${TRACE.u.when(t.ts)} · ${t.level} ${t.score}`,search:[t.id,t.sender,t.receiver,t.amount,t.currency,t.ts,t.location,t.country,t.type,t.level,t.hits.map(h=>h.name+' '+h.text).join(' ')].join(' '),kind:'transaction',ref:t.uid,amount:+t.amount,level:t.level,location:[t.location,t.country].filter(Boolean).join(' ')}));
    const entities=TRACE.accounts(app.rows);
    entities.forEach((a,name)=>out.push({group:'Участники / счета',title:name,sub:`${a.sent} отправлено · ${a.received} получено · ${a.flagged} подозрительных · риск ${a.level}`,search:[name,a.level,a.sent,a.received,a.flagged].join(' '),kind:'entity',ref:name,level:a.level}));
    TRACE.rules.forEach(r=>out.push({group:'Риск-алерты',title:r.name,sub:r.description,search:[r.id,r.name,r.description].join(' '),kind:'rule',ref:r.id}));
    pages.forEach(([title,route,sub])=>out.push({group:'Страницы',title,sub,search:[title,route,sub].join(' '),kind:'page',ref:route}));
    return out;
  }
  function parse(q){let rest=q.trim(), amount=null, risk=null, location=null; const m=rest.match(/(?:сумма|amount)?\s*(>=|<=|>|<)\s*([\d.,]+)/i); if(m){amount={op:m[1],v:Number(m[2].replace(',','.'))};rest=rest.replace(m[0],' ');} const r=rest.match(/(?:risk|риск)\s*:\s*(low|medium|high|critical|низк\w*|средн\w*|высок\w*)/i);if(r){risk=r[1].toLowerCase();rest=rest.replace(r[0],' ');} const l=rest.match(/(?:страна|город|country|city|location)\s*:\s*([^,]+)/i);if(l){location=l[1].trim();rest=rest.replace(l[0],' ');} return {text:rest.trim(),amount,risk,location};}
  function search(q){const f=parse(q);return data().filter(x=>{if(f.amount){if(x.kind!=='transaction')return false;const a=x.amount,v=f.amount.v,op=f.amount.op;if(!(op==='>'?a>v:op==='>='?a>=v:op==='<'?a<v:a<=v))return false;}if(f.risk){const wanted=/high|высок|critical/.test(f.risk)?['HIGH','CRITICAL']: /medium|средн/.test(f.risk)?['MEDIUM']:['LOW'];if(!wanted.includes(x.level))return false;}if(f.location&&!fuzzy(x.location||x.search,f.location))return false;if(f.text&&!f.text.split(/\s+/).every(term=>fuzzy(x.search,term)))return false;return true;}).slice(0,80);}
  function open(){if(document.querySelector('#smart-search-modal'))return;const modal=document.createElement('div');modal.id='smart-search-modal';modal.className='smart-search-backdrop';modal.innerHTML=`<section class="smart-search-dialog" role="dialog" aria-modal="true" aria-label="Умный поиск"><div class="smart-search-head"><span>⌕</span><input id="smart-search-input" type="search" placeholder="Поиск транзакций, счетов, правил и страниц…" autocomplete="off"><kbd>ESC</kbd></div><div id="smart-search-results" class="smart-search-results"><p class="smart-search-hint">Начните вводить запрос. Примеры: <b>&gt; 10000</b>, <b>risk: high</b>, <b>город: Astana</b></p></div><footer>↑ ↓ навигация <span>↵ открыть</span><span>Ctrl K / ⌘ K</span></footer></section>`;document.body.append(modal);input=modal.querySelector('input');input.focus();input.oninput=()=>render(input.value);modal.addEventListener('mousedown',e=>{if(e.target===modal)close();});}
  function close(){document.querySelector('#smart-search-modal')?.remove();input=null;}
  function render(q){results=search(q);selected=0;const box=document.querySelector('#smart-search-results');if(!box)return;const groups=[...new Set(results.map(x=>x.group))];box.innerHTML=results.length?groups.map(g=>`<div class="smart-search-group"><div class="smart-search-label">${esc(g)}</div>${results.filter(x=>x.group===g).map(x=>{const i=results.indexOf(x);return `<button class="smart-search-result ${i===selected?'selected':''}" data-result="${i}"><span><b>${highlight(x.title,q)}</b><small>${esc(x.sub)}</small></span><kbd>↵</kbd></button>`;}).join('')}</div>`).join(''):'<p class="smart-search-hint">Ничего не найдено. Попробуйте изменить запрос.</p>';box.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>activate(+b.dataset.result));}
  function activate(i){const x=results[i];if(!x)return;close();if(x.kind==='transaction'){location.hash='transactions';setTimeout(()=>TRACE.details?.show(x.ref),0);}else if(x.kind==='entity')location.hash='network?'+encodeURIComponent(x.ref);else if(x.kind==='rule')location.hash='risk';else location.hash=x.ref;}
  document.addEventListener('click',e=>{if(e.target.closest('#smart-search-trigger'))open();});
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open();return;}if(!document.querySelector('#smart-search-modal'))return;if(e.key==='Escape'){close();return;}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();selected=(selected+(e.key==='ArrowDown'?1:-1)+results.length)%Math.max(results.length,1);document.querySelectorAll('.smart-search-result').forEach(b=>b.classList.toggle('selected',+b.dataset.result===selected));document.querySelector('.smart-search-result.selected')?.scrollIntoView({block:'nearest'});}if(e.key==='Enter')activate(selected);});
  TRACE.smartSearch={open,close,search};
})();
