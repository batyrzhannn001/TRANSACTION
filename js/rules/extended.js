// Additional heuristic indicators. Missing optional fields are not evidence of risk.
// Windows use the browser's local time; thresholds are configurable in Settings.
Object.assign(TRACE.defaultSettings().params, {});
const originalDefaults = TRACE.defaultSettings;
TRACE.defaultSettings = () => {
  const s = originalDefaults();
  Object.assign(s.params, { nightStart: 0, nightEnd: 5, transitHours: 1, transitRatio: 0.9,
    newAccountDays: 7, largeFlowAmount: 100000, fanoutCount: 5, fanoutHours: 6,
    repeatCount: 3, repeatHours: 24, roundThreshold: 50000, nearThresholdRatio: 0.98,
    channelHistory: 4, geoHistory: 4 });
  return s;
};
const addRule = (id, name, weight, description, run) => TRACE.rules.push({id, name, weight, description, run});
addRule('night_activity','Night activity', 5, 'Transfers during configured local night hours.', ({transactions,params:p}) => {
  const out = new Map();
  for (const t of transactions) { const h = new Date(t.ts).getHours();
    if (p.nightStart < p.nightEnd ? h >= p.nightStart && h < p.nightEnd : p.nightStart > p.nightEnd && (h >= p.nightStart || h < p.nightEnd)) out.set(t.uid, `Transfer during night hours (${h}:00 local).`);
  } return out;
});
addRule('near_threshold','Near-threshold amount', 10, 'Amount just below a configured round threshold, in the same currency units.', ({transactions,params:p}) => {
  const out = new Map(); for (const t of transactions) if (t.amount < p.roundThreshold && t.amount >= p.roundThreshold * p.nearThresholdRatio) out.set(t.uid, `Amount just below ${p.roundThreshold} ${t.currency}; review context.`); return out;
});
addRule('fan_out','One-to-many transfers', 15, 'One sender pays many distinct recipients in a short window.', ({bySender,params:p}) => {
  const out = new Map(), span = p.fanoutHours*3600000;
  for (const list of bySender.values()) { let start=0, marked=0; const counts=new Map();
    for(let end=0;end<list.length;end++){const t=list[end]; counts.set(t.receiver,(counts.get(t.receiver)||0)+1);
      while(t.ts-list[start].ts>span){const k=list[start++].receiver,n=counts.get(k)-1;if(n)counts.set(k,n);else counts.delete(k);}
      if(counts.size>=p.fanoutCount){for(let i=Math.max(start,marked);i<=end;i++)out.set(list[i].uid,`At least ${p.fanoutCount} distinct recipients in ${p.fanoutHours} h.`);marked=end+1;}
    }
  } return out;
});
addRule('repeated_amount','Repeated equal amounts', 10, 'Same sender repeats an amount in the same currency.', ({bySender,params:p}) => {
  const out=new Map(), groups=new Map();
  for(const list of bySender.values()){groups.clear();for(const t of list){const key=JSON.stringify([t.currency,t.amount]);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t);}
    for(const list of groups.values()){let start=0,marked=0;for(let end=0;end<list.length;end++){while(list[end].ts-list[start].ts>p.repeatHours*3600000)start++;if(end-start+1>=p.repeatCount){for(let i=Math.max(start,marked);i<=end;i++)out.set(list[i].uid,`Repeated identical amount at least ${p.repeatCount} times within ${p.repeatHours} h.`);marked=end+1;}}}
  }return out;
});
addRule('channel_change','Unusual channel change', 10, 'Previously unseen channel after sufficient sender history; requires channel column.', ({bySender,params:p}) => {
  const out=new Map();for(const list of bySender.values()){const seen=new Set();let n=0;for(const t of list){if(!t.channel)continue;if(n>=p.channelHistory&&!seen.has(t.channel))out.set(t.uid,`New transaction channel: ${t.channel}.`);seen.add(t.channel);n++;}}return out;
});
addRule('geo_change','Unusual geographic activity', 10, 'New location after sufficient sender history; requires location column.', ({bySender,params:p}) => {
  const out=new Map();for(const list of bySender.values()){const seen=new Set();let n=0;for(const t of list){if(!t.location)continue;if(n>=p.geoHistory&&!seen.has(t.location))out.set(t.uid,`New location: ${t.location}.`);seen.add(t.location);n++;}}return out;
});
addRule('young_account','New account large outgoing', 15, 'Large outgoing transfer shortly after account opening; requires opening date and prior incoming funds.', ({transactions,byReceiver,params:p}) => {
  const out=new Map();for(const t of transactions){if(!Number.isFinite(t.opened)||t.ts<t.opened||t.ts-t.opened>p.newAccountDays*86400000||t.amount<p.largeFlowAmount)continue;
    const incoming=byReceiver.get(t.sender)||[];let lo=0,hi=incoming.length;while(lo<hi){const m=(lo+hi)>>1;if(incoming[m].ts<t.ts)lo=m+1;else hi=m;}
    // bounded lookback to keep analysis practical
    for(let i=lo-1;i>=Math.max(0,lo-100);i--){const r=incoming[i];if(r.ts<t.opened)break;if(r.currency===t.currency&&r.amount>=p.largeFlowAmount){out.set(t.uid,'Recently opened account received and sent large amounts.');break;}}
  }return out;
});
addRule('pass_through','Pass-through account', 20, 'Large incoming transfer followed by outgoing transfers covering most of it within the time window.', ({transactions,bySender,params:p}) => {
  const out=new Map();for(const t of transactions){if(t.amount<p.largeFlowAmount||t.sender===t.receiver)continue;const list=bySender.get(t.receiver)||[];let lo=0,hi=list.length;while(lo<hi){const m=(lo+hi)>>1;if(list[m].ts<=t.ts)lo=m+1;else hi=m;}
    let sum=0;const hits=[];for(let i=lo;i<Math.min(list.length,lo+200);i++){const x=list[i];if(x.ts-t.ts>p.transitHours*3600000)break;if(x.currency!==t.currency||x.receiver===t.receiver)continue;sum+=x.amount;hits.push(x);if(sum>=t.amount*p.transitRatio){out.set(t.uid,'Incoming funds followed by substantial outgoing transfers.');for(const h of hits)out.set(h.uid,'Outgoing transfer in possible pass-through activity.');break;}}
  }return out;
});
