import {fall,tafeln} from './wissen.js';
import {phaseImage,filmSeconds} from './film.js?v=atelier4';

const lenses=[
 ['Bedeutung','Eine Wunde kann selbstverständliche Dinge verändern. Wer beim Waschen oder Aufstehen Hilfe braucht, erlebt den eigenen Alltag anders.','Herr Germanier bedauert, dass er so viel Zeit im Bett verbringt. Was ihm besonders fehlt, ist noch offen.','Was würden Sie gerne wieder selbst machen?'],
 ['Körper','Langer Druck kann die Versorgung des Gewebes beeinträchtigen. Beim Herabrutschen im Bett können zusätzlich Scherkräfte wirken.','Er konnte das Bett nach der Grippe nur selten verlassen. Kläre, wie er seine Position wechseln kann und ob er dabei Schmerzen hat.','Wie gelingt es Ihnen, sich im Bett auf die Seite zu drehen?'],
 ['Seele','Gedanken, Scham oder Sorgen können beeinflussen, wie eine Person mit der Wunde und der Pflege umgeht.','Er hat seine eingeschränkte Mobilität angesprochen. Über Angst oder Scham hat er bisher nichts gesagt. Achte beim Verbandwechsel auf seine Intimsphäre.','Was beschäftigt Sie im Moment am meisten?'],
 ['Teilhabe','Soziale Kontakte, Gewohnheiten, verfügbare Mittel und der Zugang zu Hilfsmitteln beeinflussen die Teilhabe. Auch Regeln zur Kostenübernahme können eine Rolle spielen.','Wir wissen noch wenig über seine Kontakte oder seine finanziellen Möglichkeiten. Kläre, was ihm wichtig ist, bevor du Unterstützung organisierst.','Wer oder was könnte Ihnen helfen, wieder an Ihren gewohnten Treffen teilzunehmen?'],
 ['Umgebung','Platz, Beleuchtung und Hindernisse beeinflussen, wie sicher jemand vom Bett zum Sessel gelangt.','Daniela begleitet ihn ins Wohnzimmer. Sie kann mit ihm prüfen, ob der Weg frei ist und ob er den Sessel gut erreicht.','An welcher Stelle auf dem Weg fühlen Sie sich noch unsicher?']
];
export function casePanel(){
 return `<div class="wb"><div class="wbCase"><figure class="wbPhoto"><img src="./gespraech.png" alt="Fiktive Szene mit Herrn Germanier im Gespräch mit der FaGe Daniela Stüssi"><figcaption>Herr Germanier · 79 Jahre</figcaption></figure>
 <p>${fall}</p></div>
 <details class="wbMore"><summary>Wie geht es nach der Körperpflege weiter?</summary><p>Daniela bittet Herrn Germanier, sich auf die Seite zu drehen. Sie beurteilt die Wunde, wechselt den Verband gemäss Vorgabe und dokumentiert ihre Beobachtungen. Dann hilft sie ihm beim Aufstehen und begleitet ihn ins Wohnzimmer. Dort reicht sie ihm ein Getränk und die Fernbedienung.</p></details>
 <h3>Eine Situation, fünf Blickwinkel</h3>
 <div class="wbTabs lenses" role="group" aria-label="Blickwinkel wählen">${lenses.map(([name],i)=>`<button data-a="lens" data-i="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>
 <div id="lensDetail" aria-live="polite">${lensPanel(0)}</div>
 <p class="note">Was hast du beobachtet? Was vermutest du? Was möchtest du noch erfragen?</p></div>`;
}
function lensPanel(k){
 let [,general,example,prompt]=lenses[k];
 return `<div class="wbCompare"><div><b>Allgemein</b><p>${general}</p></div><div><b>Bei Herrn Germanier</b><p>${example}</p></div></div>
 <details class="wbMore"><summary>Welche Frage würdest du ihm stellen?</summary><p>«${prompt}»</p></details>`;
}
export function selectLens(button){
 for(const b of button.parentElement.children)b.setAttribute('aria-pressed',String(b===button));
 document.getElementById('lensDetail').innerHTML=lensPanel(+button.dataset.i);
}

// Diagrams show the shape and route through tissue, not measurements of a patient.
function injury(i){
 const defects=['M27 12 L37 20 L47 17 L54 23 L67 20 L75 24 L85 20 L100 22 L109 18 L119 20 L134 12','M62 13 L82 63 L96 13','M73 13 L100 86 L82 13'];
 const shape=defects[i];
 const textures=Array.from({length:20},(_,j)=>`<ellipse cx="${(j%10)*17}" cy="${j<10?79:95}" rx="9" ry="9" fill="#ffe4a1" stroke="#e5b45e"/>`).join('');
 return `<svg viewBox="0 0 160 100" aria-hidden="true"><path fill="#f1b594" d="M0 19H160V72H0Z"/>
 <path d="M0 19H160" stroke="#b35747" stroke-width="11"/><path d="M0 14H160" stroke="#e89c73" stroke-width="4"/>
 <path fill="#f2c87a" d="M0 70H160V100H0Z"/>${textures}
 <path stroke="#bc5152" stroke-width="2.5" fill="none" d="M0 61Q33 55 48 61T160 57M20 57Q33 22 39 33T36 56M144 58Q130 31 137 31T149 45"/>
 <path stroke="#876382" stroke-width="2.5" fill="none" d="M0 65Q35 60 68 64T160 62M126 64Q120 45 123 38"/>
 <path d="${shape} L${[134,96,82][i]} 0 H${[27,62,73][i]} Z" fill="#fbf9f3" stroke="none"/><path d="${shape}" fill="none" stroke="#963939" stroke-width="3" stroke-linejoin="round"/></svg>`;
}
const kinds=[
 ['Schürfwunde','Sturz auf Asphalt','Reibung trägt die Haut flächig ab. Oft ist nur die Oberfläche betroffen.'],
 ['Schnittwunde','Scharfe Glasscherbe','Eine scharfe Kante trennt Gewebe. Die Wundränder sind häufig glatt.'],
 ['Stichwunde','Tritt auf einen Nagel','Eine kleine Öffnung kann einen tiefen Stichkanal verbergen. Fachlich beurteilen lassen.']
];
function types(){
 return `<p class="wbTask">Vergleiche die Verletzungen im Querschnitt. Wo kann eine kleine Öffnung täuschen?</p>
 <div class="wbTriptych">${kinds.map(([name,what,how],i)=>`<article>${injury(i)}<div><h3>${name}</h3><b>${what}</b><p>${how}</p></div></article>`).join('')}</div>
 <p class="wbCaption">Schematische Beispiele · Die Tiefe kann variieren.</p>
 <button class="nextTopic" data-a="topic" data-i="3">Weiter zum Verlauf <span aria-hidden="true">→</span></button>`;
}
function course(){
 return `<h3>Akut oder chronisch?</h3>
 <div class="wbCompare"><div><b>Akut</b><p>Eine frische Schnittverletzung oder eine neue OP-Wunde heilt bei ungestörtem Verlauf in den üblichen Schritten ab.</p></div><div><b>Chronisch</b><p>Nach der Definition der ICW gilt eine nach acht Wochen noch offene Wunde als chronisch. Manche Wunden zählen wegen ihrer Ursache von Beginn an dazu.</p></div></div>
 <details class="wbMore"><summary>Was bedeutet das für Herrn Germanier?</summary><p>Sein Dekubitus gilt nach der Initiative Chronische Wunden (ICW) von Beginn an als chronisch. Um die Ursache anzugehen, braucht er eine individuell geplante Druckentlastung.</p></details>
 <button class="nextTopic" data-a="topic" data-i="1">Weiter zum Verschluss <span aria-hidden="true">→</span></button>`;
}
function closureStage(primary,stage){
 const g=primary?[3,2,0][stage]:[52,34,0][stage];
 const channel=primary?'M76 17L84 17L82 77L78 77Z':'M28 17Q34 84 80 84Q126 84 132 17';
 const low=primary?'M77 17H83L81 77H79Z':stage===2?'M49 17Q51 79 80 79Q109 79 111 17Z':'M28 17Q34 84 80 84Q126 84 132 17Z';
 const stitch='<path d="M60 17Q80 4 100 17Q80 59 60 17ZM73 6l15 9M87 6l-14 9" fill="none" stroke="#334558" stroke-width="2.8"/>';
 const vessels=stage===1&&!primary?'<path d="M54 76q-4-25 3-21t6 24M74 86q-4-36 3-30t7 30M95 82q2-31 8-30t5 23" stroke="#a13b45" stroke-width="2.5" fill="none"/>':'';
 const cavity=primary?'M77 17H83L81 68H79Z':stage===0?channel:'M46 17Q53 46 80 46Q107 46 114 17';
 return `<svg viewBox="0 0 160 96" aria-hidden="true"><rect x="0" y="18" width="160" height="78" fill="#f5b995"/>
 <path stroke="#eca483" d="M0 42Q40 33 80 42T160 42 M0 57Q40 48 80 57T160 57 M0 72Q40 63 80 72T160 72" fill="none" stroke-width="3"/>
 <path d="${low}" fill="${stage===2?'#f4d1c1':stage===1?'#dd7973':'#a9484b'}"/>
 ${g?`<path fill="${primary?'#bd6056':'#fbf9f3'}" stroke="#984142" stroke-width="2" d="${cavity}"/>`:''}
 <path stroke="#b56251" stroke-width="10" d="M0 18H${80-g} M${80+g} 18H160"/>
 <path stroke="#f4a87c" stroke-width="4" d="M0 14H${80-g} M${80+g} 14H160"/>
 ${vessels}${primary&&stage===0?stitch:''}</svg>`;
}
function closure(){
 const data=[
 ['Primäre Heilung','Die Ränder liegen eng aneinander. Der Körper überbrückt einen schmalen Spalt.','Eine unkomplizierte OP-Naht oder eine frische, fachgerecht geklebte Schnittwunde.',['Ränder anliegend','Spalt heilt','Feine Narbe']],
 ['Sekundäre Heilung','Der Defekt heilt offen. Bei tieferem Gewebeverlust füllt Granulationsgewebe die Lücke. Die Ränder nähern sich an und Epithel bedeckt die Fläche.','Eine offen heilende Unfallwunde mit Gewebeverlust oder eine offen heilende Wunde nach Eröffnung und Entleerung eines Abszesses.',['Offener Defekt','Gewebeaufbau','Verschluss']]
 ];
 return `<p class="wbTask">Schau zuerst auf die Wundränder. Wie viel Gewebe muss der Körper ersetzen?</p>${data.map(([name,explain,examples,stages],i)=>`<article class="wbSeq"><h3>${name}</h3><div>${stages.map((label,j)=>`<figure>${closureStage(i===0,j)}<figcaption>${label}</figcaption></figure>`).join('')}</div><p>${explain}</p><details><summary>Zwei Beispiele</summary><p>${examples}</p></details></article>`).join('')}
 <p class="note">Akut oder chronisch beschreibt den Verlauf. Primär oder sekundär beschreibt, wie sich die Wunde schliesst. Eine frische Wunde kann also akut sein und sekundär heilen.</p>
 <button class="nextTopic" data-a="topic" data-i="2">Weiter zu den Phasen <span aria-hidden="true">→</span></button>`;
}
const phases=[
 ['Exsudation','Reinigung','Flüssigkeit tritt aus kleinen Gefässen aus. Abwehrzellen nehmen Keime und Zellreste auf.','Helle Abwehrzellen im Wundbereich'],
 ['Granulation','Gewebeaufbau','Bindegewebe und feine Gefässe entstehen. Das neue Gewebe füllt die tiefe Wunde von unten her.','Rotes Gewebe und neue Gefässe am Wundgrund'],
 ['Epithelisierung','Oberflächenverschluss','Zellen der Oberhaut wandern von den Rändern über das neue Gewebe. Die frische Haut bleibt zunächst empfindlich.','Dünne neue Hautschicht von den Rändern her']
];
function healing(){
 return `<p class="wbTask">Wie heissen die drei Phasen? Nenne zuerst den Fachbegriff. Tippe dann auf das Bild und vergleiche. Diese Übung gibt keine Punkte.</p>
 <div class="wbTriptych wbPhases">${phases.map(([phase,task,explain,alt],i)=>`<article><button class="flip" data-a="reveal" aria-expanded="false" aria-controls="phase${i}"><canvas role="img" aria-label="${alt}" data-phase="${i}"></canvas><strong>${i+1} · ${task}</strong><small>Begriff aufdecken</small></button>
 <div hidden id="phase${i}"><h3>${phase}</h3><p>${explain}</p><button class="scenelink" data-a="scene" data-i="${i}">▶ Zum Kapitel</button></div></article>`).join('')}</div>
 <p class="note">Die Phasen überlappen sich. Die Blutstillung beginnt unmittelbar nach der Verletzung. Nach dem Verschluss reift das Narbengewebe weiter.</p><details class="wbMore"><summary>Was unterstützt die Heilung?</summary><p>Gute Durchblutung, ausreichend Energie und Eiweiss sowie die Behandlung der Ursache sind wichtig. Bei Herrn Germanier gehört die geplante Druckentlastung dazu. Neue Schmerzen, Rötung oder Wärme gibst du zeitnah an die zuständige Pflegefachperson weiter.</p></details>
 <p class="wbCaption">${tafeln[1].foot}</p>`;
}
// Preserve existing links to closure (1) and the film chapters (2).
const topics=[[0,'Wundarten',types],[3,'Verlauf',course],[1,'Verschluss',closure],[2,'Phasen',healing]];
export function knowledgePanel(tab){
 return `<div class="wb">
 <button class="watch" data-a="play"><span>▶</span><div>Lernfilm ansehen<small>${filmSeconds} Sekunden · Ton und Untertitel</small></div><b>↗</b></button>
 <div class="wbTabs topics" role="group" aria-label="Inhalt des Whiteboards">${topics.map(([i,name])=>`<button data-a="topic" data-i="${i}" aria-pressed="${tab===i}">${name}</button>`).join('')}</div>${topics.find(([i])=>i===tab)[2]()}</div>`;
}
export function drawPhases(){
 for(const canvas of document.querySelectorAll('#sheet [data-phase]'))phaseImage(canvas,+canvas.dataset.phase);
}
export function reveal(button){
 const part=document.getElementById(button.getAttribute('aria-controls'));
 part.hidden=!part.hidden;button.setAttribute('aria-expanded',String(!part.hidden));
 button.querySelector('small').textContent=part.hidden?'Begriff aufdecken':'Begriff ausblenden';
}
