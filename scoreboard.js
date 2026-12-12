const norm=s=>String(s??"").normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ");
const firstName=r=>Array.isArray(r.accountNames)?(r.accountNames[0]||"Đội chưa đặt tên"):r.accountName||r.teamName||"Đội chưa đặt tên";
const teamKey=r=>{const ids=(r.playerIds||r.accountIds||[]).filter(Boolean).map(String).sort();if(ids.length)return "id:"+ids.join("|");const names=(r.accountNames||[]).map(norm).filter(Boolean).sort();return "name:"+((r.teamName&&norm(r.teamName))||names.join("|")||firstName(r))};
const num=(...v)=>{for(const x of v){const n=Number(x);if(Number.isFinite(n))return n}return 0};
export function normalizeResults(payload){
 const results=payload?.data?.results||payload?.results||[];
 return results.map((item,i)=>({matchId:String(item.matchId??item.id??`GAME-${i+1}`),matchStartTime:item.matchStartTime??item.startTime??null,ranks:item.match?.ranks||item.ranks||[]})).filter(x=>x.ranks.length);
}
export function aggregate(matches){
 const teams=new Map();
 matches.forEach((match,mi)=>match.ranks.forEach(r=>{
  const key=teamKey(r);let t=teams.get(key);
  if(!t){t={key,name:r.teamName||firstName(r),representative:firstName(r),elims:0,booyah:0,pts:0,matches:0,games:[]};teams.set(key,t)}
  const elims=num(r.kill,r.kills,r.elims),wins=num(r.booyah,r.wins),pts=num(r.score,r.pts,r.points),rank=num(r.rank,r.position);
  t.elims+=elims;t.booyah+=wins;t.pts+=pts;t.matches++;t.games.push({game:mi+1,rank,elims,booyah:wins,pts,matchId:match.matchId});
 }));
 return [...teams.values()].sort((a,b)=>b.pts-a.pts||b.booyah-a.booyah||b.elims-a.elims).map((t,i)=>({...t,rank:i+1}));
}
export function demoPayload(){
 const names=["NOVA","DOLLA","VLT","ARES","PHOENIX","WOLVES","ZENITH","TITAN","LEGEND","RAVEN","ORBIT","STORM"];
 const results=Array.from({length:4},(_,g)=>({matchId:`DEMO-${g+1}`,matchStartTime:Date.now()/1000-g*3600,match:{ranks:names.map((name,i)=>{const rank=((i*5+g*3)%12)+1;const kill=(i*3+g*2)%8;const booyah=rank===1?1:0;return{teamName:name,accountNames:[`${name}_Leader`,`${name}_02`,`${name}_03`,`${name}_04`],playerIds:[`demo-${i}-1`,`demo-${i}-2`,`demo-${i}-3`,`demo-${i}-4`],rank,kill,booyah,score:Math.max(0,13-rank)+kill+booyah*5}})}}));
 return {upstreamStatus:200,data:{matchesFound:4,processedMatches:4,results,errors:[],demo:true}};
}