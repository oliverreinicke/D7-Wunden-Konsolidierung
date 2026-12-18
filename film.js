// A seekable cross-section.  Time is film time, never a clinical timetable.
// Background: https://www.ncbi.nlm.nih.gov/books/NBK535406/
// https://www.ncbi.nlm.nih.gov/books/NBK248356/ (Phases of Normal Wound Healing)
const duration = 48;
const chapters = ['Exsudation', 'Granulation', 'Epithelisierung'];
const captions = [
  [0, 'Blutstillung', 'Zuerst bilden Blutplättchen und Fibrin ein Gerinnsel. So kommt die Blutung zum Stillstand.'],
  [5.5, 'Wundflüssigkeit', 'Flüssigkeit tritt aus kleinen Gefässen aus. In dieser Reinigungsphase gelangen auch Abwehrzellen zur Wunde.'],
  [11, 'Abwehrzellen', 'Abwehrzellen nehmen Keime und Zellreste auf. Damit bereiten sie den Gewebeaufbau vor.'],
  [16, 'Granulationsgewebe', 'Am Wundgrund wächst neues Bindegewebe. Der Gewebeverlust wird allmählich ausgefüllt.'],
  [21.5, 'Neue Gefässe', 'Feine Blutgefässe wachsen ein. Sie versorgen das neue Gewebe mit Sauerstoff und Nährstoffen.'],
  [27, 'Wundränder', 'Die Wundränder nähern sich an. Während sich die Tiefe noch füllt, beginnt bereits der Verschluss an der Oberfläche.'],
  [32, 'Neues Epithel', 'Vom Wundrand aus wandern Zellen der Oberhaut über das Granulationsgewebe. Die neue Schicht ist noch dünn.'],
  [37.5, 'Hautbarriere', 'Das neue Epithel schliesst die letzte Lücke. Die junge Haut ist zunächst empfindlich.'],
  [43, 'Narbenreifung', 'Die Oberfläche ist geschlossen. Darunter baut sich das Narbengewebe weiter um. Die Phasen überlappen sich.']
];
const clamp = x => Math.max(0, Math.min(1,x));
function step(a,b,t){ const k=clamp((t-a)/(b-a));return k*k*(3-2*k); }
const wave = Math.sin;
const icon = p => '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" fill="currentColor">'+p+'</svg>';
const pause=icon('<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>');
const play=icon('<path d="M6 3.5v17l14-8.5z"/>');
const replay=icon('<path d="M5.3 7.6A8 8 0 1 1 4 14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/><path d="M2 3v8h8z"/>');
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
aside{font-size:12px;margin:6px 3px;color:#456765;text-align:center}
@container movie (max-width:420px){
header{padding:9px 8px 5px}strong{font-size:14px}
nav{padding:3px 5px;gap:3px}nav button{font-size:11.5px}
figcaption{font-size:14px;padding:8px 11px 2px;min-height:87px}
footer{padding:4px 8px 8px;gap:5px}
}
</style>
<div style="container:movie / inline-size">
<section aria-label="Lernfilm zur sekundären Wundheilung">
<header><strong>Sekundäre Wundheilung</strong><small>Haut im Schnitt</small></header>
<nav aria-label="Kapitel auswählen">${chapters.map(c=>'<button type="button">'+c+'</button>').join('')}</nav>
<figure>
<canvas role="img" aria-label="Schema eines tiefen Hautdefekts"></canvas>
<figcaption aria-live="polite" aria-atomic="true"></figcaption>
</figure>
<footer>
<button type="button" aria-label="Abspielen">${play}</button>
<button type="button" aria-label="Zurück zum Anfang" title="Zurück zum Anfang">${replay}</button>
<input type="range" aria-label="Filmposition" min="0" max="48" step="0.1" value="0">
<time>0:00 / 0:48</time>
</footer>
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

export function mountFilm(element){
  const host=document.createElement('div');
  const box=host.attachShadow({mode:'open'});
  box.innerHTML=template;
  element.replaceChildren(host);
  const get=s=>box.querySelector(s);
  const canvas=get('canvas'),ctx=canvas.getContext('2d');
  const toggle=get('footer button'),back=get('footer button + button'),slider=get('input'),time=get('time');
  const buttons=[...box.querySelectorAll('nav button')];
  let width=700,seconds=0,playing=false,origin=0,frame=0,lastCue=-1,lastDraw=-1;
  function draw(){
    const cue=captions.reduce((m,c,i)=>seconds>=c[0]?i:m,0);
    if(cue!==lastCue){
      lastCue=cue;
      get('figcaption').textContent=captions[cue][2];
      canvas.setAttribute('aria-label','Hautquerschnitt · '+captions[cue][1]);
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.floor(cue/3))));
    }
    crossSection(ctx,seconds,cue,width);
    time.textContent=clock(seconds)+' / 0:48';
    slider.value=seconds.toFixed(1);
    slider.setAttribute('aria-valuetext',Math.floor(seconds)+' von 48 Sekunden');
  }
  function size(){
    const css=Math.max(245,host.clientWidth);
    width=Math.max(452,Math.min(1050,css*295/226));
    const scale=Math.max(1.5,Math.min(3,window.devicePixelRatio||1)*css/width);
    canvas.width=Math.round(width*scale);canvas.height=Math.round(295*scale);
    canvas.style.height=Math.round(css*295/width)+'px';
    ctx.setTransform(scale,0,0,scale,0,0);draw();
  }
  function update(){
    const label=playing?'Pause':seconds>=duration?'Nochmals abspielen':'Abspielen';
    toggle.setAttribute('aria-label',label);toggle.title=label;
    toggle.innerHTML=playing?pause:seconds>=duration?replay:play;
  }
  function tick(now){
    if(!playing)return;
    seconds=Math.min(duration,Math.max(0,(now-origin)/1000));
    if(now-lastDraw>=32||seconds===duration){draw();lastDraw=now}
    if(seconds===duration){playing=false;update()}else frame=requestAnimationFrame(tick);
  }
  function run(yes){
    cancelAnimationFrame(frame);
    playing=yes;
    if(playing){
      if(seconds>=duration)seconds=0;
      origin=performance.now()-seconds*1000;frame=requestAnimationFrame(tick);
    }
    update();
  }
  function seek(t){seconds=t;origin=performance.now()-seconds*1000;draw();if(t>=duration)run(false);else update()}
  buttons.forEach((b,i)=>b.onclick=()=>seek(i*16));
  toggle.onclick=()=>run(!playing);
  back.onclick=()=>seek(0);
  slider.oninput=()=>seek(Number(slider.value));
  const hide=()=>{if(document.hidden)run(false)};
  document.addEventListener('visibilitychange',hide);
  const observer=new ResizeObserver(size);observer.observe(host);size();
  run(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  return ()=>{cancelAnimationFrame(frame);playing=false;observer.disconnect();document.removeEventListener('visibilitychange',hide);host.remove()};
}
