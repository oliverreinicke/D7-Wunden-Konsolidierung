import {team,tafeln,fall} from './wissen.js';
import {keys,question,correct,record,stats} from './werten.js';
import {mountFilm,filmSeconds} from './film.js?v=atelier4';
import {casePanel,selectLens,knowledgePanel,drawPhases,reveal} from './tafeln.js?v=atelier4';

const $=id=>document.getElementById(id);
const body=document.body,desk=$('desk'),key='D7-Atelier5-v1';
let log={},pauseFilm,walk=false,saved=true,lastSpeaker=-1;
const ids=i=>keys.filter(k=>k[0]===String(i));
const inRoom=()=>body.dataset.room==='3'&&body.dataset.plan!=='true';
const title=(s)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const tag=(s)=>`<span class="eyebrow">${s}</span>`;
const portrait=i=>`<span aria-hidden="true" class="avatar a${i}"></span>`;
const mainBtn=(s,a)=>`<button class="mainbtn" data-a="${a}">${s} <b>→</b></button>`;
const quiet=(s,a)=>`<button class="quiet" data-a="${a}">${s}</button>`;
const progress=(x,y)=>`<div class="line"><i style="width:${(100*x/y)||0}%"></i></div>`;
const all=()=>stats(log);
try{
 const old=JSON.parse(localStorage.getItem(key)||'{}');
 // Preserve the order of the learner's responses when restoring the latest conversation.
 for(const k of Object.keys(old))if(keys.includes(k)&&old[k]){
  record(log,k,old[k].first);
  if(log[k]&&old[k].fixed===true)log[k].fixed=true;
 }
}catch{saved=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(log));saved=true}catch{saved=false}
 refresh();
}
function refresh(){
 let s=all(),active=inRoom(),map=body.dataset.plan==='true',inMenu=!$('menu').hidden||!$('help').hidden;
 $('mission').hidden=map||inMenu||active||walk||body.dataset.room!=='0';
 $('way').hidden=map||inMenu||active||!$('mission').hidden;
 $('hud').hidden=!active||inMenu;
 $('markers').classList.toggle('conceal',inMenu);
 body.classList.toggle('learning',active);
 body.classList.toggle('welcome',!$('mission').hidden);
 if(!active&&desk.open)desk.close();
 $('result').innerHTML=`<b>✓ ${s.right} richtig</b><small>${s.count} / ${s.total} beantwortet</small>${progress(s.count,s.total)}`;
 $('result').setAttribute('aria-label',`Ergebnis · ${s.right} richtig · ${s.count} von ${s.total} beantwortet`);
 $('stations').innerHTML='Stationen <span>⌄</span>';
 for(let b of $('markers').children){
  const i=+b.dataset.station;
  if(i<3){const p=stats(log,ids(i));b.classList.toggle('done',p.count===p.total);b.firstElementChild.textContent=p.count===p.total?'✓':'…'}
 }
}
new MutationObserver(refresh).observe(body,{attributes:true,attributeFilter:['data-room','data-mode','data-plan']});
for(let id of ['menu','help'])new MutationObserver(refresh).observe($(id),{attributes:true,attributeFilter:['hidden']});
$('walk').onclick=()=>{walk=true;refresh()};
$('way').onclick=()=>$('jump').click();
$('jump').addEventListener('click',()=>{walk=true});
$('stations').onclick=stations;
$('result').onclick=()=>summary();
addEventListener('station',e=>openStation(e.detail));
addEventListener('keydown',e=>{
 if(!inRoom()||desk.open||e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='INPUT')return;
 if(e.code==='KeyE'){e.preventDefault();stations()}
});
function stop(){if(pauseFilm){pauseFilm();pauseFilm=null}}
desk.addEventListener('close',()=>{if(!desk.open){stop();refresh()}});
function page(label,html,actions={},accent='#155c56',wide=false){
 if(!inRoom())return;
 stop();
 if(!desk.open){dispatchEvent(new Event('pauseWalk'));desk.showModal()}
 desk.style.setProperty('--accent',accent);desk.classList.toggle('wide',wide);
 desk.innerHTML=`<div class="strip"><button data-a="list" aria-label="Alle Lernstationen" class="plain"><span class="gridicon">⠿</span> Atelier 5</button><div>${label}</div><button class="cross" data-a="close" aria-label="Schliessen">×</button></div><div id="sheet">${html}</div>`;
 const tab={list:stations,close:()=>desk.close(),summary,reset:resetPrompt,...actions};
 desk.onclick=e=>{
  const el=e.target.closest('[data-a]');if(!el||el.disabled)return;
  tab[el.dataset.a]?.(el);
 };
 const topic=$('topic');if(topic){topic.tabIndex=-1;topic.focus({preventScroll:true})}
 desk.scrollTop=0;
}
function openStation(i){
 if(!inRoom())return;
 if(i<3)conversation(i);else board(i-3);
}
function stationButton(i){
 const p=team[i],s=stats(log,ids(i)),done=s.count===s.total;
 return `<button class="entry" data-a="open" data-index="${i}">${portrait(i)}
 <span><b>${p.name}</b><small>${p.thema}</small>${progress(s.count,s.total)}</span>
 <em>${done?'✓ ':''}${s.count}/${s.total}</em><strong aria-hidden="true">›</strong></button>`;
}
function stations(){
 const s=all();
 const recent=Object.keys(log).reverse().map(k=>+k[0]);
 const i=[lastSpeaker,...recent,...team.map((_,n)=>n)].find(n=>n>=0&&ids(n).some(k=>!log[k]));
 const next=i==null?null:ids(i).find(k=>!log[k]);
 const started=next&&(i===lastSpeaker||recent.includes(i));
 const label=!next?s.open.length?'Fehlertraining · '+s.open.length:'Antworten ansehen'
   :started?'Weiter mit '+team[i].name:s.count?'Zu '+team[i].name:'Mit dem Fall starten';
 function proceed(){
   if(!next)return s.open.length?ask(s.open[0],true):review(keys,0);
   if(started)return ask(next);
   if(s.count)return conversation(i);
   board(0);
 }
 const symbol=path=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
 page('Lernstationen',`<div class="directory">
 <div class="courseHead"><h2 id="topic">Der Fall Germanier</h2>${tag('D7 · Tag 1')}</div>
 <button class="scoreLink" data-a="summary"><span>${s.count} von ${s.total} beantwortet</span><strong>${s.right} richtig</strong><b>Mein Ergebnis <span aria-hidden="true">›</span></b>${progress(s.count,s.total)}</button>
 <h3><span>1</span>Fall und Fachwissen</h3>
 <div class="boardrow">
 <button data-a="b0" aria-label="01 Fall &amp; Umfeld">${symbol('M2.5 20v-1a6 6 0 0 1 12 0v1M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 5h6M16 9h6M18 13h4')}<span>Fall &amp; Umfeld<small>Whiteboard 1</small></span></button>
 <button data-a="b1" aria-label="02 Wundwissen">${symbol('M3 4h18v13H3zM8 21l2-4m6 4-2-4M7 9h10M7 12.5h6')}<span>Wundwissen<small>Whiteboard 2</small></span></button>
 <button data-a="film">${symbol('M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M10 8l6 4-6 4z')}<span>Lernfilm<small>${filmSeconds} Sekunden</small></span></button>
 </div>
 <h3><span>2</span>Gespräche und Fragen</h3>
 ${team.map((_,j)=>stationButton(j)).join('')}
 <p class="guide">Du kannst jederzeit wechseln. Für die Wertung zählt der erste Versuch.</p>
 <div class="row">${quiet('Zurück in den Raum','close')}${mainBtn(label,'proceed')}</div></div>`,
 {open:b=>conversation(+b.dataset.index),b0:()=>board(0),b1:()=>board(1),film:()=>board(1,true,2),proceed});
}
// Nachschlagen bewahrt die ursprüngliche Auswahl samt Feedback und Scrollposition.
const lookup=[
 ['alltag','fall','druck','umgebung','druck','seele','heilung','seele','teilhabe','teilhabe'],
 ['arten','arten','schluss','schluss','verlauf','arten','schluss','schluss','verlauf','schluss'],
 ['phasen','reinigung','aufbau','vergleich','heilung','gerinnung','gefaesse','narbe','fluessigkeit','druck']
];
const targets={
 alltag:['Alltag',0],fall:['Fall Germanier',0],druck:['Körper und Druck',1],seele:['Seele und Intimsphäre',2],
 teilhabe:['Soziale Teilhabe',3],umgebung:['Wohnumgebung',4],
 arten:['Wundarten',-1,0],verlauf:['Akut oder chronisch?',-1,3],schluss:['Wundverschluss',-1,1],
 phasen:['Heilungsphasen',-1,2],vergleich:['Film und Fall vergleichen',-1,2],heilung:['Einflüsse auf die Heilung',-1,2],
 reinigung:['Abwehrzellen',-1,2,2],aufbau:['Granulation',-1,2,3],gefaesse:['Neue Gefässe',-1,2,4],
 gerinnung:['Blutstillung',-1,2,0],narbe:['Narbenreifung',-1,2,8],fluessigkeit:['Wundflüssigkeit',-1,2,1]
};
const material=k=>lookup[+k[0]][+k[2]];
const hint=k=>{
 const [name,,,cue]=targets[material(k)];
 return `<button data-a="resource" class="studyLink">${cue!=null?'▶ Film':'Whiteboard'} · ${name} <span>↗</span></button>`;
};
let resume=null;
desk.addEventListener('cancel',e=>{
 if(resume&&!desk.classList.contains('cinema')){e.preventDefault();resume()}
});
desk.addEventListener('close',()=>{resume=null});
function rememberPage(trigger){
 const state={nodes:Array.from(desk.childNodes),handler:desk.onclick,offset:desk.scrollTop,
  accent:desk.style.getPropertyValue('--accent'),wide:desk.classList.contains('wide')};
 return ()=>{
   stop();
   desk.replaceChildren(...state.nodes);desk.onclick=state.handler;
   desk.classList.toggle('wide',state.wide);desk.style.setProperty('--accent',state.accent);
   desk.scrollTop=state.offset;trigger?.focus({preventScroll:true});
 };
}
function resource(k){
 const code=material(k),[,lens,tab=0,cue]=targets[code];
 const restore=rememberPage(desk.querySelector('[data-a="resource"]'));
 resume=()=>{resume=null;restore()};
 board(lens<0?1:0,cue!=null,tab,0,cue);
 if(lens>=0)selectLens(desk.querySelector('[data-a="lens"][data-i="'+lens+'"]'));
 if(code==='heilung'||code==='verlauf')desk.querySelector('.wbMore').open=true;
 const focus=code==='heilung'?'.wbMore':code==='vergleich'?'.wbCaption':code==='verlauf'?'.wbCompare':
  lens>=0&&code!=='fall'?'.wbTabs':null;
 if(focus)desk.querySelector(focus)?.scrollIntoView({block:lens>=0?'start':'center'});
}
function board(i,film=false,tab=0,start=0,cue=start*3,previous=null){
 // Keep the learner's open cards, focus and scroll position when coming back from a chapter.
 const watch=(button,index=0)=>board(1,true,tab,index,index*3,resume?null:rememberPage(button));
 const t=tafeln[i],sub=i?(tab===2||film?'Auftrag 1.3 · Phasen der Wundheilung':'Auftrag 1.2 · Wundarten'):t.sub;
 page(film?'Lernfilm':'Whiteboard '+(i+1),`${tag(sub)}<h2 id="topic">${film?'So schliesst sich die Wunde':t.title}</h2>
 ${film?`<div id="movie"></div><p class="note">${t.foot}</p>`:`${i?knowledgePanel(tab):casePanel()}<p class="ref">Zum Nachlesen gemäss Auftrag · Band 7, ${i?'Abschnitte 2.4 und 2.5':'S. 122–123'}</p>`}
 <div class="row">${resume?mainBtn('Zurück zur Antwort','resume'):quiet(film?'Zum Whiteboard':'Alle Stationen',film?'back':'list')}${resume?'':mainBtn(film||tab===2?'Zur Fallbesprechung':i?'Mit Noah sprechen':'Mit Lara sprechen','talk')}</div>`,
 {resume,close:resume||(()=>desk.close()),list:resume||stations,talk:()=>conversation(film||tab===2?2:i),play:b=>watch(b),back:previous||(()=>board(i,false,tab)),lens:selectLens,reveal,
  scene:b=>watch(b,+b.dataset.i),topic:b=>{
   board(1,false,+b.dataset.i);
   desk.querySelector('.topics [aria-pressed="true"]')?.focus({preventScroll:true});
   if(innerHeight<560)desk.querySelector('.topics')?.scrollIntoView({block:'start'});
  }},'#116157',true);
 if(resume){
   const back=desk.querySelector('[data-a="list"]');
   back.innerHTML='← Zur Antwort';back.setAttribute('aria-label','Zurück zur Antwort');
   desk.querySelector('.cross').hidden=true;
 }
 if(film)pauseFilm=mountFilm($('movie'),start,cue);
 else if(tab===2)drawPhases();
}
const who=i=>`<div class="by">${portrait(i)}<span><b>${team[i].name}</b><small>${team[i].rolle}</small></span></div>`;
function conversation(i){
 const p=team[i],list=ids(i),s=stats(log,list),next=list.find(k=>!log[k]);
 page('Gespräch · '+(i+1)+'/3',`<div class="meet"><div class="portrait p${i}"></div><div>${tag(p.rolle)}
 <h2 id="topic">${p.name}</h2><h3>${p.thema}</h3><p>«${p.intro}»</p></div></div>
 <details class="ask"><summary>${p.nachfrage}</summary><p>«${p.antwort}»</p></details>
 <div class="muted">${s.count} / 10 beantwortet · ${s.right} richtig im ersten Versuch</div>${progress(s.count,10)}
 <div class="row">${quiet(i===0?'Fall & Umfeld':i===1?'Wundwissen':'Phasen','info')}${mainBtn(next?s.count?'Weitermachen':'Gespräch beginnen':'Antworten ansehen',next?'go':'see')}</div>`,
 {go:()=>ask(next),info:()=>board(i===0?0:1,false,i===2?2:0),see:()=>review(list,0)},p.farbe);
}
function shuffle(q){
 let arr=q.optionen.map((v,i)=>i);
 for(let i=arr.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 if(q.art==='folge'&&arr.every((x,i)=>x===i))arr.push(arr.shift());
 return arr;
}
function solution(q){
 return q.loesung.map(a=>q.optionen[a]).join(q.art==='folge'?' → ':' · ');
}
function ask(k,training=false){
 if(!k){summary();return}
 if(!training&&log[k])return conversation(+k[0]);
 const i=Number(k[0]),j=Number(k[2]),q=question(k),p=team[i],chosen=[],order=shuffle(q),single=q.art==='wahl',seq=q.art==='folge';
 if(!training)lastSpeaker=i;
 const rule=single?'Wähle eine Antwort.':seq?'Tippe die Begriffe in der richtigen Reihenfolge an.':'Wähle genau '+q.loesung.length+' Antworten.';
 const track=training?'':`<div class="qtrack" aria-hidden="true">${ids(i).map((id,n)=>`<i class="${j===n?'current':log[id]?'answered':''}"></i>`).join('')}</div>`;
 let answered=false;
 function select(b){
  if(answered)return;
  let a=+b.dataset.val,index=chosen.indexOf(a);
  if(index!==-1)chosen.splice(index,1);
  else if(single)chosen.splice(0,1,a);
  else if(chosen.length<q.loesung.length)chosen.push(a);
  else return;
  for(let btn of $('options').children){
   const idx=chosen.indexOf(+btn.dataset.val);
   btn.setAttribute('aria-pressed',String(idx>=0));
   btn.querySelector('i').textContent=idx>=0?(seq?String(idx+1):'✓'):'';
   btn.disabled=!single&&idx===-1&&chosen.length===q.loesung.length;
  }
  $('submit').disabled=chosen.length!==q.loesung.length;
  if(!single)$('tally').textContent=chosen.length+' / '+q.loesung.length;
 }
 function check(){
  if(answered||chosen.length!==q.loesung.length)return;
  answered=true;const ok=correct(k,chosen);
  record(log,k,chosen);save();
  for(let b of $('options').children){
   b.disabled=true;const a=+b.dataset.val;
   const yes=seq?chosen.indexOf(a)===q.loesung.indexOf(a):q.loesung.includes(a);
   b.classList.add(yes?'good':chosen.includes(a)?'bad':'passive');
   if(!seq)b.querySelector('i').textContent=yes?'✓':chosen.includes(a)?'×':'';
  }
  const s=all();
  $('foot').innerHTML=`<div id="explain" role="status" tabindex="-1" class="feedback ${ok?'':'miss'}"><b>${ok?'Richtig!':'Noch nicht ganz.'}</b>${ok?'':`<p><strong>Richtig ist</strong><br>${solution(q)}</p>`}<p>${q.grund}</p></div>
   ${ok?'':hint(k)}
   <div class="row"><div class="muted">${s.right} von ${s.count} im ersten Versuch richtig${training?' · Übung':''}</div>${mainBtn(training?(ok?'Weiter':'Erneut üben'):j%5===4?'Bilanz':'Nächste Frage','next')}</div>`;
  $('explain').focus({preventScroll:true});
  $('foot').scrollIntoView({block:'nearest'});
 }
 function next(){
  if(!answered)return;
  if(training)return ask(all().open[0],true);
  const list=ids(i),nextQ=list.find(a=>!log[a]);
  if(!nextQ||j===4)return checkpoint(i,j);
  ask(nextQ);
 }
 page(training?'Fehlertraining':`Frage ${j+1} / 10`,
 `<div class="qintro">${who(i)}${tag(q.tag)}</div>${track}<h2 class="question" id="topic">${title(q.frage)}</h2>
 <details class="case"><summary>Fall Germanier nachlesen</summary><p>${fall}</p></details>
 <div class="rule"><span>${rule}${single?'':' <small>Erneut antippen, um die Auswahl zu ändern.</small>'}</span>${single?'':`<strong id="tally" aria-live="polite">0 / ${q.loesung.length}</strong>`}</div><div id="options" class="${q.art}">${order.map(a=>`<button data-a="pick" data-val="${a}" aria-pressed="false"><i></i><span>${q.optionen[a]}</span></button>`).join('')}</div>
 <div id="foot"><div class="row">${quiet('Pause','list')}<button id="submit" data-a="check" class="mainbtn" disabled>Antwort prüfen <b>→</b></button></div></div>`,
 {pick:select,check,next,resource:()=>resource(k)},p.farbe);
}
function checkpoint(i,j){
 const list=ids(i),s=stats(log,list.slice(j-4,j+1)),n=list.find(k=>!log[k]),other=team.findIndex((p,r)=>ids(r).some(k=>!log[k]));
 page('Zwischenbilanz',`${who(i)}<h2 id="topic">${s.right} von 5 im ersten Versuch richtig</h2>
 <p>${j===4?'Du bist mit der ersten Hälfte des Gesprächs fertig.':'Dieses Gespräch ist abgeschlossen.'} ${s.open.length?'Die offenen Fragen findest du im Fehlertraining.':s.wrong.length?'Alle Fehler dieser Etappe hast du bereits nachgeübt.':'Alle fünf Antworten stimmen.'}</p>
 <div class="row">${quiet('Zurück in den Raum','close')}${mainBtn(n?'Weitere fünf Fragen':other>=0?'Weiter zu '+team[other].name:'Gesamtergebnis','go')}</div>`,
 {go:()=>n?ask(n):other>=0?conversation(other):summary()},team[i].farbe);
}
function review(list,at){
 const k=list[at],q=question(k),a=log[k],ok=correct(k,a.first);
 page(`Rückblick · ${at+1}/${list.length}`,`${tag(team[+k[0]].name+' · '+q.tag)}<h2 id="topic" class="question">${q.frage}</h2>
 <div class="feedback ${ok?'':'miss'}"><b>${ok?'Richtig':a.fixed?'Nachgeübt':'Noch offen'}</b><p>Deine erste Antwort<br>${a.first.map(x=>q.optionen[x]).join(q.art==='folge'?' → ':' · ')}</p>${ok?'':`<p><strong>Lösung</strong><br>${solution(q)}</p>`}<p>${q.grund}</p></div>
 ${ok?'':hint(k)}
 <div class="row">${quiet(at?'Vorherige':'Ergebnis',at?'prev':'summary')}${mainBtn(at+1===list.length?'Ergebnis':'Weiter',at+1===list.length?'summary':'next')}</div>`,
 {resource:()=>resource(k),prev:()=>review(list,at-1),next:()=>review(list,at+1)});
}
function summary(){
 const s=all(),done=keys.filter(k=>log[k]);
 function breakdown(rows){
  return `<div class="breakdown">${rows.map(([t,items])=>{
   const x=stats(log,items);
   return `<div><b>${t}</b><span>${x.count?x.right+' / '+x.count+' richtig':'Noch offen'}</span>${progress(x.right,x.count)}</div>`;
  }).join('')}</div>`;
 }
 page('Mein Ergebnis',`${tag('ERSTER VERSUCH')}<h2 id="topic">${s.count?s.right+' von '+s.count+' richtig':'Noch keine Antwort'}</h2>
 <p>${s.count} von ${s.total} beantwortet · ${s.total-s.count} ausstehend</p>
 <h3 class="split">Nach Gespräch</h3>${breakdown(team.map((p,i)=>[p.thema,ids(i)]))}
 <h3 class="split">Nach Fragetyp</h3>${breakdown(['Wissen','Vernetzen'].map(t=>[t,keys.filter(k=>question(k).tag===t)]))}
 <p class="note">${s.wrong.length?`${s.wrong.length-s.open.length} von ${s.wrong.length} Fehlern nachgeübt. Der erste Versuch bleibt sichtbar.`:'Jede vollständig richtige Antwort zählt einmal.'} ${saved?'Dein Stand bleibt in diesem Browser gespeichert.':'Speichern ist hier deaktiviert. Dein Stand bleibt bis zum Schliessen oder Neuladen erhalten.'}</p>
 <div class="row">${s.count?quiet('Antworten ansehen','review'):''}${s.open.length?mainBtn('Fehlertraining · '+s.open.length,'train'):mainBtn(s.count===s.total?'Zurück ins Atelier':'Weiterlernen',s.count===s.total?'close':'list')}</div>
 ${s.count?'<button class="reset" data-a="reset">Neuen Durchgang starten</button>':''}`,
 {train:()=>ask(s.open[0],true),review:()=>review(done,0)});
}
function resetPrompt(){
 page('Neuer Durchgang',`<h2 id="topic">Spielstand zurücksetzen?</h2><p>Alle bisherigen Antworten und Übungsergebnisse in diesem Browser werden gelöscht.</p>
 <div class="row">${quiet('Abbrechen','summary')}${mainBtn('Ja, neu starten','clear')}</div>`,{clear:()=>{log={};lastSpeaker=-1;save();stations()}});
}
refresh();
