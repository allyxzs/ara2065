export const AGENT="ara2065"; export const PORT=20650; export const NAME="Democracy and AI Notebook";
export const DIMS=[{"key": "official_info", "label": "Official information access", "weight": 3, "risk": false, "demo": 4}, {"key": "ad_transparency", "label": "Political ad transparency", "weight": 3, "risk": false, "demo": 3}, {"key": "media_plurality", "label": "Media plurality", "weight": 2, "risk": false, "demo": 4}, {"key": "election_admin", "label": "Election administration trust", "weight": 3, "risk": false, "demo": 4}, {"key": "platform_accountability", "label": "Platform accountability", "weight": 2, "risk": false, "demo": 2}, {"key": "synthetic_campaigns", "label": "Synthetic campaign pressure", "weight": 3, "risk": true, "demo": 4}];
export const NOTE="Educational notebook only. It does not judge real elections, candidates or outlets; use official electoral authorities for facts.";
export const BANDS=["Fragile information environment", "Contested but resilient", "Strong democratic signals"];
export function assess(values:any){
  const vals:any={}; let num=0,den=0;
  for(const d of DIMS){let v=Number(values?.[d.key]??d.demo); if(!Number.isFinite(v))v=d.demo; v=Math.max(0,Math.min(5,v)); vals[d.key]=v; num+=d.weight*(d.risk?5-v:v); den+=d.weight;}
  const score=Math.round(1000*num/(5*den))/10;
  const band=score<40?"low":score<70?"mid":"high";
  const eff=(d:any)=>d.risk?5-vals[d.key]:vals[d.key];
  const drivers=[...DIMS].sort((x,y)=>y.weight*eff(y)-x.weight*eff(x)).slice(0,3).map(d=>d.key);
  const recommendations=[...DIMS].sort((x,y)=>eff(x)-eff(y)).slice(0,3).map(d=>d.key);
  return {agent:AGENT,values:vals,score,band,bandLabel:BANDS[["low","mid","high"].indexOf(band)],drivers,recommendations,note:NOTE};
}
export function demo(){const v:any={}; for(const d of DIMS)v[d.key]=d.demo; return assess(v);}
export function demoText(){const r=demo(); const lines=[`${AGENT} ${NAME} — demo (fictional, 2026-12-18)`];
  for(const d of DIMS)lines.push(`- ${d.label}: ${d.demo}/5${d.risk?" (risk)":""}`);
  lines.push(`Index: ${r.score.toFixed(1)}/100 — ${r.bandLabel}`,"Next actions:");
  for(const k of r.recommendations){const d=DIMS.find(x=>x.key===k)!; lines.push("- "+(d.risk?`Reduce ${d.label.toLowerCase()} with explicit safeguards and review.`:`Strengthen ${d.label.toLowerCase()} before relying on this scenario.`));}
  lines.push("Note: "+NOTE); return lines.join("\n");}
