// A seekable cross-section.  Time is film time, never a clinical timetable.
// Background: https://www.ncbi.nlm.nih.gov/books/NBK535406/
// https://www.ncbi.nlm.nih.gov/books/NBK248356/ (Phases of Normal Wound Healing)
const points=[0,7.669,12.282,18.356,23.676,28.903,33.012,39.008,43.493,47.741];
const duration=points.at(-1);
const frames=[0,5.5,11,16,21.5,27,32,37.5,43,48];
const chapters = ['Exsudation','Granulation','Epithelisierung'];
const labels=['Blutstillung','Wundflüssigkeit','Abwehrzellen','Granulationsgewebe','Neue Gefässe','Wundränder','Neues Epithel','Hautbarriere','Narbenreifung'];
const captions=[
  "Schau mal, hier unten in der Wunde. Blutplättchen und ein Netz aus Fibrin bilden ein Gerinnsel. Dadurch hört die Blutung auf.",
  "Aus kleinen Gefässen tritt Flüssigkeit aus. Das nennt man Exsudation.",
  "Siehst du die hellen Zellen? Das sind Abwehrzellen. Sie nehmen Keime und Zellreste auf.",
  "Jetzt kommt die Granulation. Die Wunde füllt sich von unten her mit neuem Bindegewebe.",
  "Darin wachsen feine Blutgefässe. Sie bringen Sauerstoff und Nährstoffe ins Gewebe.",
  "Schau dir die Wundränder an. Sie rücken langsam näher zusammen.",
  "Von beiden Seiten schieben sich Zellen der Oberhaut über das neue Gewebe. Das ist die Epithelisierung.",
  "Jetzt ist die Oberfläche geschlossen. Doch die junge Haut ist noch empfindlich.",
  "Und obwohl die Haut schon zu ist, reift die Narbe darunter weiter."
].map((s,i)=>[points[i],labels[i],s]);
export const filmSeconds=Math.ceil(duration);
function cueAt(t){return captions.reduce((m,c,i)=>t>=c[0]?i:m,0)}
function pictureAt(t,i){
  const relative=clamp((t-points[i])/(points[i+1]-points[i]));
  return frames[i]+relative*(frames[i+1]-frames[i]);
}
const clamp = x => Math.max(0, Math.min(1,x));
function step(a,b,t){ const k=clamp((t-a)/(b-a));return k*k*(3-2*k); }
const wave = Math.sin;
const icon = p => '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">'+p+'</svg>';
const pause=icon('<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>');
const play=icon('<path d="M6 3.5v17l14-8.5z"/>');
const replay=icon('<path d="M5.3 7.6A8 8 0 1 1 4 14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/><path d="M2 3v8h8z"/>');
const loud=icon('<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>');
const quiet=icon('<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="m15 9 6 6m0-6-6 6" fill="none" stroke="currentColor" stroke-width="2"/>');
let rate=1,muted=false;
const expand=icon('<path d="M3 10V3h7M14 3h7v7M21 14v7h-7M10 21H3v-7" fill="none" stroke="currentColor" stroke-width="2"/>');
const shrink=icon('<path d="M3 9h6V3M15 3v6h6M21 15h-6v6M9 21v-6H3" fill="none" stroke="currentColor" stroke-width="2"/>');
const clock=t=>'0:'+String(Math.floor(t)).padStart(2,'0');
const template=`
<style>
:host{display:block;width:100%;max-width:100%;text-align:left;--ink:#123e40;color:var(--ink);font:500 15px/1.38 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
*{box-sizing:border-box}
section{background:#f8f8f2;border:1px solid #d0ded8;border-radius:16px;overflow:hidden}
header{display:flex;align-items:baseline;gap:8px;justify-content:space-between;padding:11px 14px 4px}
strong{font-size:16px;letter-spacing:-.4px}
small{font-size:11.5px;line-height:1.25;color:#456765}
header small{white-space:nowrap}
nav{display:grid;grid-template-columns:1fr 1fr 1.17fr;padding:4px 10px;gap:4px}
button,input{touch-action:manipulation;font:inherit;color:inherit;cursor:pointer;border:0;background:none;margin:0}
button:focus-visible,input:focus-visible{outline:3px solid #b45829;outline-offset:2px}
nav button{border-radius:8px;background:#e7efeb;font-weight:640;padding:6px 0;min-height:34px;font-size:13px}
nav button:hover{background:#d7e7e0}
nav button[aria-pressed=true]{background:#123e40;color:white}
figure{margin:0}canvas{width:100%;display:block}
figcaption{border-top:1px solid #e6d4c4;padding:9px 14px 6px;min-height:58px;font-weight:515;text-wrap:pretty;letter-spacing:-.06px}
footer{display:flex;gap:7px;padding:4px 10px 10px;align-items:center}
footer button{display:flex;align-items:center;justify-content:center;border-radius:50%;min-width:35px;height:35px;background:#e7efeb}
footer button:hover{box-shadow:0 0 0 2px #78b7ac}
footer button:first-child{background:#126d64;color:white}
input{flex:1;min-width:18px;width:40px;height:32px;accent-color:#14736c}
time{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}
#status{font-size:13px;background:#fff0d5;padding:9px 12px;margin:0 10px 10px;border-radius:8px}
footer button:disabled{opacity:.5;cursor:default}
aside{font-size:12px;margin:6px 3px;color:#456765;text-align:center}
@container movie (max-width:420px){
header{padding:9px 8px 5px}strong{font-size:14px}
nav{padding:3px 5px;gap:3px}nav button{font-size:11.5px}
figcaption{font-size:14px;padding:8px 11px 2px;min-height:87px}
footer{padding:4px 7px 8px;gap:4px}
footer button{padding:0;min-width:33px;height:33px}time{font-size:11px}
}
canvas{margin:auto}
header{align-items:center;padding:8px 12px 5px}
#focus{display:flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;font:600 12px system-ui;padding:7px 9px;border-radius:9px;background:#e1eee8;min-height:35px}
#focus:hover{background:#cce3db}
#focus svg{width:18px;height:18px}
#rate{border:0;background:#e7efeb;color:#123e40;font:600 13px system-ui;border-radius:9px;height:33px;padding:0 4px;cursor:pointer}
#rate:focus-visible{outline:3px solid #b45829;outline-offset:1px}
:host(.stage) section{border-radius:0;border-color:transparent}
:host(.stage) aside{display:none}
:host(.stage) header{padding:8px 17px 6px}
:host(.stage) strong{font-size:clamp(17px,1.85vw,31px)}
:host(.stage) nav{grid-template-columns:repeat(3,1fr)}
:host(.stage) nav button{font-size:clamp(14px,1.5vw,25px)}
:host(.stage) figcaption{font-weight:600;text-align:center;font-size:clamp(17px,2.3vw,38px);text-wrap:balance;padding:8px 3%;min-height:calc(2.76em + 16px)}
:host(.stage) footer{padding:4px 17px 10px;gap:9px}
:host(.stage) footer button{min-width:44px;height:44px}
:host(.stage) time,:host(.stage) #rate{font-size:16px}
@container movie (max-width:510px){
 header,:host(.stage) header{padding:8px 8px 6px;gap:3px}
 #focus{padding:4px 5px;font-size:11px}
 #rate{font-size:12px;padding:0 1px;width:49px}
 :host(.stage) nav{grid-template-columns:1fr 1fr 1.17fr}
 :host(.stage) nav button{font-size:12px;min-height:40px}
 :host(.stage) figcaption{font-size:19px;min-height:calc(4.14em + 16px)}
 :host(.stage) footer{padding:4px 7px 8px;gap:4px}
 :host(.stage) footer button{min-width:33px;height:33px}
 :host(.stage) time,:host(.stage) #rate{font-size:12px}
}
@container movie (max-width:340px){
 #focus svg{display:none}
 header strong,:host(.stage) strong{font-size:13px}
 nav button,:host(.stage) nav button{font-size:10.5px}
 footer,:host(.stage) footer{gap:2px;padding:4px}
 footer button,:host(.stage) footer button{min-width:28px;height:30px}
 time,:host(.stage) time{font-size:10px}
}
@media(max-height:550px) and (orientation:landscape){
 :host(.stage) header{padding:3px 10px 1px}
 :host(.stage) strong{font-size:17px}
 :host(.stage) #focus{min-height:27px;padding:3px 7px}
 :host(.stage) nav{padding:3px 10px}
 :host(.stage) nav button{font-size:13px;padding:3px;min-height:26px}
 :host(.stage) figcaption{font-size:15px;min-height:49px;line-height:1.3;padding:4px 16px}
 :host(.stage) footer{padding:2px 10px 4px;gap:6px}
 :host(.stage) footer button{min-width:34px;height:34px}
 :host(.stage) time,:host(.stage) #rate{font-size:13px}
}
</style>
<div style="container:movie / inline-size">
<section aria-label="Lernfilm zur sekundären Wundheilung">
<header><strong>Sekundäre Wundheilung</strong><button id="focus" type="button" aria-pressed="false">${expand} Grossansicht</button></header>
<nav aria-label="Kapitel auswählen">${chapters.map(c=>'<button type="button">'+c+'</button>').join('')}</nav>
<figure>
<canvas role="img" aria-label="Schema eines tiefen Hautdefekts"></canvas>
<figcaption aria-live="polite" aria-atomic="true"></figcaption>
</figure>
<footer>
<button type="button" aria-label="Abspielen">${play}</button>
<button type="button" aria-label="Zurück zum Anfang" title="Zurück zum Anfang">${replay}</button>
<input type="range" aria-label="Filmposition" min="0" max="${duration}" step="0.1" value="0">
<time>0:00 / ${clock(filmSeconds)}</time>
<select id="rate" aria-label="Abspieltempo" title="Abspieltempo">
<option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option>
</select>
<button type="button" id="sound" aria-label="Ton ausschalten">${loud}</button>
</footer>
<div id="status" role="status" hidden></div>
<audio preload="auto" src="./wundheilung.mp3"></audio>
</section>
<aside>Schematisches Beispiel einer tiefen Wunde · Die Phasen überlappen sich.</aside>
</div>`;

function crossSection(ctx,t,cue,width){
  const w=width, mid=w/2;
  const fill=step(13,34,t), cover=step(27,42,t), mature=step(40,48,t);
  const radius=153-46*step(19,39,t);
  const x0=mid-radius,x1=mid+radius;
  const base=x=>96+2*wave(x*.046)+.7*wave(x*.19);
  const depth=x=>Math.max(0,1-Math.pow(Math.abs(x-mid)/radius,3))**1.82;
  const floor=x=>base(x)+depth(x)*121;
  const bed=x=>base(x)+depth(x)*(121*(1-fill)+6*fill+fill*(1-mature)*2*wave(x*.27));
  const skin=x=>base(x)-22;
  const epi=x=>bed(x)-(5+13*step(38,48,t));
  const curve=(a,b,fn)=>{
    const n=Math.ceil(Math.abs(b-a)/2);
    for(let i=0;i<=n;i++){const x=a+(b-a)*i/(n||1);ctx.lineTo(x,fn(x));}
  };
  function ribbon(a,b,top,bottom,color){
    ctx.beginPath();curve(a,b,top);curve(b,a,bottom);ctx.closePath();ctx.fillStyle=color;ctx.fill();
  }
  function line(points,stroke,size){
    ctx.beginPath();ctx.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
    ctx.strokeStyle=stroke;ctx.lineWidth=size;ctx.stroke();
  }
  function oval(x,y,r,h,color,rotation=0){
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,r,h,rotation,0,2*Math.PI);ctx.fill();
  }
  function fade(a,draw){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;draw();ctx.restore()}
  function gradient(a,b,...colors){
    const g=ctx.createLinearGradient(0,a,0,b);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function artery(path,color,hi,size){
    const p=new Path2D(path);
    ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke(p);
    ctx.save();ctx.translate(-.8,-.8);ctx.strokeStyle=hi;ctx.lineWidth=size*.29;ctx.stroke(p);ctx.restore();
  }
  ctx.clearRect(0,0,w,295);
  ctx.lineCap=ctx.lineJoin='round';
  // Cells in the subcutaneous layer, interlaced dermal fibres and vascular plexus.
  ctx.fillStyle='#f4d38a';ctx.fillRect(0,220,w,75);
  for(let j=0;j<3;j++)for(let i=0;i<w/37+2;i++){
    const x=i*37-19*(j%2), y=237+j*26+wave(i*3)*4;
    oval(x,y,20,16,'#e9b969',.19*wave(i));oval(x,y,18,14,'#ffe6a5');oval(x-4,y-5,8,3,'#fff2c9');
  }
  const fat=x=>235+4*wave(x*.054)+2*wave(x*.13);
  ribbon(0,w,base,fat,gradient(85,242,'#f5bf9c','#f3a589','#f8be8e'));
  ctx.save();ctx.clip();
  for(let j=0;j<13;j++)for(let i=-1;i<w/39+1;i++){
    const x=39*i+13*wave(j), y=100+11*j+6*wave(i+j);
    ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+15,y+12,x+27,y-11,x+44,y+3);
    ctx.strokeStyle=(i+j)%3?'#ffe6c661':'#c9656040';ctx.lineWidth=2;ctx.stroke();
    if((i+j)%3===0)oval(x+5,y+1,5,1.7,'#b3575777',.53*wave(i+j));
  }
  ctx.restore();
  artery(`M-4 237 Q${mid/2} 219 ${mid} 238 T${w+5} 227`,'#ac3c4b','#fc847b',9);
  artery(`M-4 222 Q${mid/2} 248 ${mid} 225 T${w+5} 236`,'#56648b','#9fa3cb',7);
  for(let side of [-1,1]){
    ctx.save();ctx.translate(mid,0);ctx.scale(side,1);
    for(let i=0;i<5;i++){
      const x=radius+22+i*58;
      artery(`M${x} 231 q18 -39 1 -78 q-13 -46 0 -46 q10 0 9 19`,'#bd4a51','#f69385',4.7);
      artery(`M${x+14} 233 q-7 -19 1 -57 q7 -17 -5 -50`,'#73618c','#a59ec7',3.8);
      artery(`M${x+5} 164 q17 -9 23 -27 t17 -16`,'#d35a55','#ffc099',2.9);
    }
    ctx.restore();
  }
  // Cut edges of the original epidermis.
  for(let [a,b] of [[0,x0],[x1,w]]){
    ribbon(a,b,skin,x=>base(x)+2*wave(.31*x),gradient(70,100,'#f8c091','#dd8a66','#b05a58'));
    ctx.save();ctx.clip();
    for(let x=a;x<b;x+=12)for(let i=0;i<2;i++){
      oval(x+5*i,skin(x)+9+8*i,6.1,4.8,i?'#c67561':'#e69b78');
      oval(x+5*i,skin(x)+9+8*i,2.5,1.6,'#974549a8');
    }
    ctx.restore();
    ribbon(a,b,x=>skin(x)-2,x=>skin(x)+3,'#f7caa0');
  }
  // The original defect is kept open above the evolving wound bed.
  ribbon(x0,x1,()=>58,floor,'#f8f8f2');
  if(fill>0){
    ribbon(x0,x1,bed,floor,gradient(95,222,'#df5d56','#ed8271','#e28675'));
    ctx.save();ctx.clip();
    for(let i=0;i<108;i++){
      let x=mid+146*wave(i*61.77),y=95+(i*31.44)%125;
      oval(x,y,6+wave(i),3.5,'#f9af8a8f',wave(i));
      oval(x,y,3.3,1.25,'#a6334a99',wave(i));
    }
    fade(mature*.71,()=>{ctx.fillStyle='#f6bcaa';ctx.fillRect(0,95,w,155)});
    ctx.restore();
    fade(step(15,20,t)*(1-.69*mature),()=>{
      for(let i=-4;i<=4;i++){
        const x=mid+radius*i*.176, start=floor(x)+7;
        const h=Math.max(0,start-bed(x)-15)*step(15+Math.abs(i),31,t);
        if(h<3)continue;
        const y=start-h;
        artery(`M${x-4} ${start} Q${x-15} ${start-h*.5} ${x-7} ${y} Q${x} ${y-11} ${x+6} ${y}`,'#b72f43','#ff9380',4.7);
        artery(`M${x+6} ${y} Q${x+14} ${start-h*.72} ${x+8} ${start}`,'#76507a','#b693bd',3.9);
      }
    });
    fade(step(14,21,t)*(1-step(30,39,t)),()=>{
      for(let x=x0+20;x<x1-12;x+=11){
        const r=Math.min(6,(floor(x)-bed(x))*.32);
        if(r>0){oval(x,bed(x)+2,r,r*.8,'#dc5c52');oval(x-1,bed(x),r*.55,r*.29,'#f99781')}
      }
    });
  }
  // Fibrin and wound fluid gradually clear. Cell paths are fully reversible on seek.
  fade(1-step(7,16,t),()=>{
    const top=x=>bed(x)-depth(x)*(24+25*step(0,4,t));
    ribbon(x0,x1,top,bed,gradient(144,215,'#a43548','#8d2842'));
    ctx.save();ctx.clip();
    for(let i=0;i<40;i++){
      const x=mid+105*wave(49*i),y=bed(x)-(bed(x)-top(x))*(i%9+.5)/10;
      oval(x,y,6.3,4.3,'#d65650',i);oval(x,y,3.7,2.1,'#a63742',i);
    }
    fade(step(0,4,t),()=>{for(let i=-14;i<15;i++){const x=mid+10*i;
      line([x-25,92,x+20,221],'#f6bf9490',1.6);line([x+25,115,x-20,230],'#f6bf9490',1.6);
    }});
    ctx.restore();
  });
  fade(step(4,9,t)*(1-step(13,22,t)),()=>{
    const top=x=>bed(x)-depth(x)*(62+wave(t+x*.08)*1.7);
    ribbon(x0,x1,top,bed,gradient(129,204,'#f5ce77b0','#d88635dc'));
    ribbon(x0,x1,x=>top(x)-.7,x=>top(x)+1.3,'#e8ad47');
  });
  fade(step(5.5,10,t)*(1-step(14,21,t)),()=>{
    for(let i=-3;i<=3;i++){
      const x=mid+32*i+3*wave(t*.91+i), y=bed(x)+20-step(6+Math.abs(i),13,t)*(31+12*(i%2===0))+.9*wave(t+i);
      const r=8+wave(i*.79);
      oval(x,y,r+1,r+1,'#82759b');oval(x,y,r,r,'#f6edea');
      for(let a of [0,2.1,4.2])oval(x+3.1*wave(a+t*.44),y+3.1*Math.cos(a+t*.44),3.2,2.5,'#725687',a);
      fade(1-step(11,15,t),()=>oval(x-4,y-4-11*(1-step(11,15,t)),3.2,1.7,'#78512e',.5));
    }
  });
  // The new epithelium advances from both surviving edges over the new tissue.
  if(cover>0){
    for(let [a,b] of [[x0,mid-radius*(1-cover)],[mid+radius*(1-cover),x1]]){
      ribbon(a,b,epi,x=>bed(x)+1,gradient(74,122,'#f48f89','#d16170'));
      ctx.save();ctx.clip();
      for(let x=a;x<b;x+=11)oval(x,epi(x)+3.5,3,1.6,'#ab435b');
      ctx.restore();
      ribbon(a,b,x=>epi(x)-1,x=>epi(x)+2,'#ffbb9b');
    }
  }
  if(cue<0)return;
  // A single pointer, synchronised to the subtitle.
  const targets=[[mid,bed(mid)-17],[mid+12,bed(mid)-53],[mid+3*wave(t*.91),bed(mid)-22],[mid,bed(mid)+5],[mid,bed(mid)+27],[x0,85],[x0+radius*cover*.63,epi(x0+radius*cover*.63)+3],[mid,epi(mid)+3],[mid,149]];
  const [px,py]=targets[cue], label=captions[cue][1];
  ctx.font='650 '+(w<550?20:18)+'px system-ui, sans-serif';
  const half=ctx.measureText(label).width*.5+15;
  const lx=Math.max(half+8,Math.min(w-half-8,px+(px>mid?-36:36)));
  line([lx,45,lx,53,px,py],'#fffaf0',4.5);
  line([lx,45,lx,53,px,py],'#175653',1.9);
  oval(px,py,6,6,'#fffaf0');oval(px,py,3.8,3.8,'#116965');
  ctx.fillStyle='#123e40';ctx.beginPath();ctx.roundRect(lx-half,9,half*2,36,18);ctx.fill();
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#fff';ctx.fillText(label,lx,27);
}

// Reuse the film's actual drawings on the two surfaces of the whiteboard.
export function phaseImage(canvas,phase){
  const ctx=canvas.getContext('2d');
  canvas.width=904;canvas.height=464;
  ctx.setTransform(2,0,0,2,0,-126);
  ctx.fillStyle='#f8f8f2';ctx.fillRect(0,0,452,295);
  crossSection(ctx,[12.6,24.8,37.2][phase],-1,452);
}
export function mountFilm(element,start=0,cueIndex=start*3){
  const host=document.createElement('div'),box=host.attachShadow({mode:'open'});
  box.innerHTML=template;
  element.replaceChildren(host);
  const get=s=>box.querySelector(s);
  const canvas=get('canvas'),ctx=canvas.getContext('2d');
  const toggle=get('footer button'),back=get('footer button + button'),slider=get('input'),time=get('time');
  const buttons=[...box.querySelectorAll('nav button')], track=get('audio'),sound=get('#sound'),status=get('#status');
  let width=700,seconds=points[cueIndex]||0,playing=false,origin=0,frame=0,lastCue=-1,lastDraw=-1;
  let gone=false,silent=false,seq=0,large=false;
  const dialog=element.closest('dialog'),focus=get('#focus'),speed=get('#rate');
  speed.value=String(rate);track.defaultPlaybackRate=rate;track.playbackRate=rate;track.muted=muted;
  speed.onchange=()=>{
    if(silent&&playing){sync(performance.now());origin=performance.now()-seconds*1000/Number(speed.value)}
    rate=Number(speed.value);track.playbackRate=rate;track.defaultPlaybackRate=rate;
  };
  let scroll=0;
  function present(on){
    if(!dialog||gone)return;
    if(on)scroll=dialog.scrollTop;
    large=on;dialog.classList.toggle('cinema',large);host.classList.toggle('stage',large);
    focus.setAttribute('aria-pressed',String(on));
    focus.innerHTML=on?shrink+' Verkleinern':expand+' Grossansicht';
    size();dialog.scrollTop=on?0:scroll;
    focus.focus({preventScroll:true});
  }
  const cancel=e=>{if(large){e.preventDefault();present(false)}};
  dialog?.addEventListener('cancel',cancel);
  focus.onclick=()=>present(!large);
  function message(s=''){status.textContent=s;status.hidden=!s}
  function draw(){
    const cue=cueAt(seconds);
    if(cue!==lastCue){
      lastCue=cue;
      get('figcaption').textContent=captions[cue][2];
      canvas.setAttribute('aria-label','Hautquerschnitt · '+captions[cue][1]);
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.floor(cue/3))));
    }
    crossSection(ctx,pictureAt(seconds,cue),cue,width);
    time.textContent=clock(seconds>=duration?filmSeconds:seconds)+' / '+clock(filmSeconds);
    slider.value=String(seconds);
    slider.setAttribute('aria-valuetext',(seconds>=duration?filmSeconds:Math.floor(seconds))+' von '+filmSeconds+' Sekunden');
  }
  function size(){
    if(gone)return;
    const css=Math.max(215,host.clientWidth-2);
    const isFlat=innerHeight<=550&&innerWidth>innerHeight;
    const spare=isFlat?170:css<500?302:Math.max(276,innerWidth*.088+154);
    const available=Math.max(138,innerHeight-spare);
    const targetHeight=large?Math.min(css*295/455,available):Math.max(130,Math.min(243,css*295/455));
    const span=Math.min(css,Math.round(targetHeight*3.2));
    width=Math.max(452,span*295/targetHeight);
    const scale=Math.max(1.25,Math.min(3,window.devicePixelRatio||1)*span/width);
    canvas.width=Math.round(width*scale);canvas.height=Math.round(295*scale);
    canvas.style.height=Math.round(span*295/width)+'px';canvas.style.width=span+'px';
    ctx.setTransform(scale,0,0,scale,0,0);draw();
  }
  function update(){
    const label=playing?'Pause':seconds>=duration?'Nochmals abspielen':'Abspielen';
    toggle.setAttribute('aria-label',label);toggle.title=label;
    toggle.innerHTML=playing?pause:seconds>=duration?replay:play;
  }
  function sync(now){
    if(!playing)return;
    seconds=Math.max(0,Math.min(duration,silent?(now-origin)*rate/1000:track.currentTime));
  }
  function finish(){
    if(gone)return;
    seconds=duration;playing=false;seq++;cancelAnimationFrame(frame);
    track.pause();draw();update();
  }
  function tick(now){
    if(gone||!playing)return;
    sync(now);
    if(seconds>=duration){finish();return}
    if(now-lastDraw>=32){draw();lastDraw=now}
    frame=requestAnimationFrame(tick);
  }
  function run(yes){
    if(gone)return;
    const token=++seq;
    cancelAnimationFrame(frame);
    if(yes){
      if(seconds>=duration)seek(0);
      playing=true;
      if(silent){origin=performance.now()-seconds*1000/rate}
      else{
        message();
        if(Math.abs(track.currentTime-seconds)>.04)track.currentTime=seconds;
        track.play().catch(err=>{
          if(gone||token!==seq||err.name==='AbortError')return;
          if(err.name==='NotAllowedError'){
            run(false);message('Tippe auf Abspielen, um den Film mit Ton zu starten.');
          }else unavailable();
        });
      }
      frame=requestAnimationFrame(tick);
    }else{
      sync(performance.now());playing=false;track.pause();draw();
    }
    update();
  }
  function seek(value){
    if(gone)return;
    seconds=Math.max(0,Math.min(duration,value));
    if(seconds>=duration){finish();return}
    if(!silent)track.currentTime=seconds;
    origin=performance.now()-seconds*1000/rate;draw();update();
  }
  function unavailable(){
    if(gone||silent)return;
    seq++;silent=true;track.pause();sound.disabled=true;
    sound.innerHTML=quiet;sound.setAttribute('aria-label','Ton nicht verfügbar');
    origin=performance.now()-seconds*1000/rate;
    message('Ton konnte nicht geladen werden. Der Film läuft mit Untertiteln. Öffne ihn für einen neuen Versuch erneut.');
  }
  function volume(){
    sound.innerHTML=track.muted?quiet:loud;
    sound.title=track.muted?'Ton einschalten':'Ton ausschalten';
    sound.setAttribute('aria-label',sound.title);
  }
  track.onended=finish;
  // Keep scrubbing usable while the first load still waits for media metadata.
  track.onloadedmetadata=()=>{if(!silent&&!gone&&seconds>0&&Math.abs(track.currentTime-seconds)>.04)track.currentTime=seconds};
  track.onerror=unavailable;
  track.onwaiting=()=>{if(playing&&!silent)message('Ton wird geladen …')};
  track.onplaying=()=>{if(!silent)message()};
  track.onpause=()=>{if(playing&&!silent&&!gone&&track.paused&&!track.ended)run(false)};
  buttons.forEach((b,i)=>b.onclick=()=>seek(points[i*3]));
  toggle.onclick=()=>run(!playing);
  back.onclick=()=>seek(0);
  sound.onclick=()=>{muted=track.muted=!track.muted;volume()};
  slider.step='0.001';slider.oninput=()=>seek(Number(slider.value));
  const hide=()=>{if(document.hidden)run(false)};
  document.addEventListener('visibilitychange',hide);
  window.addEventListener("resize",size);const observer=new ResizeObserver(size);observer.observe(host);volume();size();
  if(track.error)unavailable();
  if(seconds>0)seek(seconds);
  run(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  return ()=>{
    dialog?.classList.remove('cinema');dialog?.removeEventListener('cancel',cancel);
    window.removeEventListener('resize',size);
    gone=true;seq++;playing=false;cancelAnimationFrame(frame);
    track.onpause=track.onended=track.onloadedmetadata=track.onerror=track.onwaiting=track.onplaying=null;
    track.pause();track.removeAttribute('src');track.load();
    observer.disconnect();document.removeEventListener('visibilitychange',hide);host.remove();
  };
}
