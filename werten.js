import {team} from './wissen.js';
export const keys=team.flatMap((person,i)=>person.aufgaben.map((_,j)=>i+'-'+j));
export const question=k=>team[Number(k[0])].aufgaben[Number(k[2])];
export function correct(k,picks){
 const q=question(k);
 return picks.length===q.loesung.length&&new Set(picks).size===picks.length&&
 (q.art==='folge'?picks.every((x,i)=>x===q.loesung[i]):picks.every(x=>q.loesung.includes(x)));
}
export function record(log,k,picks){
 const q=question(k);if(!Array.isArray(picks)||picks.length!==q.loesung.length||new Set(picks).size!==picks.length||picks.some(a=>!Number.isInteger(a)||a<0||a>=q.optionen.length))return;
 if(!log[k])log[k]={first:[...picks],fixed:false};
 else if(correct(k,picks)&&!correct(k,log[k].first))log[k].fixed=true;
}
export function stats(log,ids=keys){
 const done=ids.filter(k=>log[k]),right=done.filter(k=>correct(k,log[k].first));
 const wrong=done.filter(k=>!right.includes(k)),open=wrong.filter(k=>!log[k].fixed);
 return {count:done.length,right:right.length,wrong,open,total:ids.length};
}
