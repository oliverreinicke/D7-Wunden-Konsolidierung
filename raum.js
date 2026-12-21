import {people} from './personen.js?v=atelier5';
import * as T from './three.module.min.js';
export const solids=[[.55,14.15],[-3.66,13.83],[-1.12,15.12]];
const anchors=[...solids,[2.425,16.21],[-6.055,14.09]];
const names=['Lara','Noah','Frau Keller','Fall & Umfeld','Wundwissen'];
const activate=i=>window.dispatchEvent(new CustomEvent('station',{detail:i}));
import {phaseImage,filmSeconds} from './film.js?v=atelier4';
function board(index,update){
 const c=document.createElement('canvas');c.width=1000;c.height=768;
 const x=c.getContext('2d'),b=index===4,ink='#143f3c',tone=b?'#a44427':'#106d61';
 const t=new T.CanvasTexture(c);t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;
 x.fillStyle='#fffef9';x.fillRect(0,0,1000,768);
 x.fillStyle=tone;x.fillRect(55,52,90,10);x.font='bold 34px Helvetica';x.fillText(b?'1.2  /  1.3      WUNDWISSEN':'1.1      FALL & UMFELD',55,119);
 x.fillStyle=ink;x.font='bold 83px Helvetica';x.fillText(b?'Wie heilt Haut?':'Herr Germanier',49,215);
 function strip(img){
   x.save();x.beginPath();x.roundRect(54,256,892,302,24);x.clip();
   const w=img.naturalWidth, h=w*302/892;
   x.drawImage(img,0,(img.naturalHeight-h)*.26,w,h,54,256,892,302);
   x.restore();t.needsUpdate=true;update();
 }
 if(b){
   ['Reinigung','Aufbau','Verschluss'].forEach((label,i)=>{
     const sub=document.createElement('canvas');phaseImage(sub,i);
     x.save();x.beginPath();x.roundRect(50+i*304,269,284,195,17);x.clip();x.drawImage(sub,50+i*304,269,284,195);x.restore();
     x.fillStyle=ink;x.font='bold 40px Helvetica';x.textAlign='center';x.fillText(label,192+i*304,529);
   });
   x.textAlign='left';
 }else{
   const photo=new Image();photo.onload=()=>strip(photo);photo.src='./gespraech.png';
   x.font='46px Helvetica';x.fillText('79 Jahre · Wenig mobil',55,357);x.fillText('Dekubitus am Steissbein',55,434);
 }
 x.fillStyle=b?'#f8e6d0':'#e1f0dd';x.beginPath();x.roundRect(53,606,894,99,23);x.fill();
 x.fillStyle=tone;x.font='bold 42px Helvetica';x.fillText(b?'▶   Lernfilm mit Ton    ·    '+filmSeconds+' s':'Was fehlt ihm im Alltag?',92,671);
 return t;
}
export function install(scene,update){
 const group=new T.Group();scene.add(group);
 const actors=[],buttons=[],ray=new T.Raycaster(),markers=document.getElementById('markers');
 const heights=[1.69,1.84,1.73];
 anchors.forEach(([x,z],i)=>{
   const person=i<3;
   const obj=person?new T.Group():new T.Mesh(new T.PlaneGeometry(1.459,1.14),
    new T.MeshBasicMaterial({map:board(i,update),side:T.DoubleSide,color:0xf5f3ec}));
   obj.position.set(x,person?0:1.39,z);obj.userData.station=i;actors.push(obj);group.add(obj);
   if(!person)obj.rotation.y=(i===3?-1:1)*Math.PI/2;
   let btn=document.createElement('button');btn.className=person?'person':'board';btn.innerHTML='<span>'+(person?'…':i===3?'✎':'▶')+'</span><strong>'+names[i]+'</strong>';
   btn.setAttribute('aria-label',(person?'Gespräch mit ':'Whiteboard ')+names[i]);
   btn.onclick=()=>activate(i);btn.hidden=true;btn.dataset.station=i;markers.append(btn);buttons.push(btn);
 });
 const step=people(actors.slice(0,3),update);
 function refresh(camera,active){
   group.visible=!!active;markers.hidden=!active;
   if(!active)return;
   camera.updateMatrixWorld();step(camera);let occupied=[];
   const order=[0,1,2,3,4].sort((a,b)=>Math.floor(a/3)-Math.floor(b/3)||camera.position.distanceTo(actors[a].position)-camera.position.distanceTo(actors[b].position));
   for(let i of order){
    let b=buttons[i],m=actors[i],pos=m.position.clone();
    pos.y=i<3?heights[i]+.115:2.06;
    const d=pos.distanceTo(camera.position);
    const p=pos.project(camera);
    const px=(p.x+1)*innerWidth/2, py=(1-p.y)*innerHeight/2;
    const half=innerWidth<650?(i===2?55:i>=3?65:39):i===2?65:i>=3?80:49;
    b.hidden=(i<3&&!m.userData.ready&&!m.userData.failed)||p.z>1||p.z<0||px<0||px>innerWidth||py>innerHeight-86||py<0||d>10;
    if(b.hidden)continue;
    const bx=Math.max(half+4,Math.min(innerWidth-half-4,px));let by=Math.max(innerHeight<=540?108:innerWidth<=900?188:120,py);
    for(let k=0;k<5&&occupied.some(([xx,yy,hw])=>Math.abs(bx-xx)<hw+half+5&&Math.abs(by-yy)<45);k++)by-=47;
    b.hidden=by>innerHeight-100||by<(innerWidth<900&&innerHeight>540?162:91);if(b.hidden)continue;
    occupied.push([bx,by,half]);b.style.left=bx+'px';b.style.top=by+'px';
   }
 }
 refresh.pick=(camera,x,y)=>{
  if(!group.visible)return;
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera);
  const hit=ray.intersectObjects(actors,true).find(h=>h.object.geometry.type!=='PlaneGeometry'||h.object.userData.station!==undefined);
  let picked=hit?.object;
  while(picked&&picked.userData.station===undefined)picked=picked.parent;
  if(picked)activate(picked.userData.station);
 };
 return refresh;
}
