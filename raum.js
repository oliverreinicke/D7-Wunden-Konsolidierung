import * as T from './three.module.min.js';
export const solids=[[.55,14.15],[-3.66,13.83],[-1.12,15.12]];
const anchors=[...solids,[2.425,16.21],[-6.055,14.09]];
const names=['Lara','Noah','Frau Keller','Fall & Umfeld','Wundwissen'];
const activate=i=>window.dispatchEvent(new CustomEvent('station',{detail:i}));
import {phaseImage,filmSeconds} from './film.js?v=atelier3';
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
 const raw=new T.TextureLoader().load('./team.png',()=>update());raw.colorSpace=T.SRGBColorSpace;
 const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=128;
 const ctx=shadowCanvas.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64);
 gradient.addColorStop(0,'rgba(8,7,6,.96)');gradient.addColorStop(.4,'rgba(20,18,16,.42)');gradient.addColorStop(1,'rgba(25,20,17,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
 const shadow=new T.CanvasTexture(shadowCanvas);
 const actors=[],buttons=[],ray=new T.Raycaster(),markers=document.getElementById('markers');
 anchors.forEach(([x,z],i)=>{
   const person=i<3, h=[1.7,1.84,1.74,1.14,1.14][i];
   let tex=person?raw.clone():board(i,update);
   if(person){
    tex.offset.set([.182,.49,.811][i]-.145,.014);
    tex.repeat.set(.29,.974);tex.anisotropy=4;tex.needsUpdate=true;
    const floor=new T.Mesh(new T.PlaneGeometry(1.20,.84),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}));
    floor.rotation.x=-Math.PI*.5;floor.position.set(x,.024,z);group.add(floor);
   }
   const mat=new T.MeshBasicMaterial({map:tex,alphaTest:person?.47:0,side:T.DoubleSide,color:person?0xe9e9e8:0xf5f3ec});
   const mesh=new T.Mesh(new T.PlaneGeometry(person?h*.447:1.459,h),mat);
   mesh.position.set(x,person?h/2:1.39,z);mesh.userData.station=i;actors.push(mesh);group.add(mesh);
   if(!person)mesh.rotation.y=(i===3?-1:1)*Math.PI/2;
   let btn=document.createElement('button');btn.className=person?'person':'board';btn.innerHTML='<span>'+(person?'…':i===3?'✎':'▶')+'</span><strong>'+names[i]+'</strong>';
   btn.setAttribute('aria-label',(person?'Gespräch mit ':'Whiteboard ')+names[i]);
   btn.onclick=()=>activate(i);btn.hidden=true;btn.dataset.station=i;markers.append(btn);buttons.push(btn);
 });
 let previous=-2;
 function refresh(camera,active){
   group.visible=!!active;markers.hidden=!active;
   if(!active)return;
   camera.updateMatrixWorld();let occupied=[];
   const order=[0,1,2,3,4].sort((a,b)=>Math.floor(a/3)-Math.floor(b/3)||camera.position.distanceTo(actors[a].position)-camera.position.distanceTo(actors[b].position));
   for(let i of order){
    let b=buttons[i],m=actors[i],pos=m.position.clone();
    if(i<3)m.rotation.y=Math.atan2(camera.position.x-pos.x,camera.position.z-pos.z);
    pos.y=i<3?2*m.position.y+.16:1.57;
    const d=pos.distanceTo(camera.position);
    const p=pos.project(camera);
    const px=(p.x+1)*innerWidth/2, py=(1-p.y)*innerHeight/2;
    const half=innerWidth<650?(i===2?55:i>=3?65:39):i===2?65:i>=3?80:49;
    b.hidden=p.z>1||p.z<0||px<0||px>innerWidth||py>innerHeight-86||py<0||d>10;
    if(b.hidden)continue;
    const bx=Math.max(half+4,Math.min(innerWidth-half-4,px));let by=Math.max(innerHeight<=540?108:innerWidth<=900?188:120,py);
    for(let k=0;k<5&&occupied.some(([xx,yy,hw])=>Math.abs(bx-xx)<hw+half+5&&Math.abs(by-yy)<45);k++)by+=46;
    b.hidden=by>innerHeight-100;if(b.hidden)continue;
    occupied.push([bx,by,half]);b.style.left=bx+'px';b.style.top=by+'px';
   }
 }
 refresh.pick=(camera,x,y)=>{
  if(!group.visible)return;
  ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera);
  const hit=ray.intersectObjects(actors,false)[0];
  if(hit)activate(hit.object.userData.station);
 };
 return refresh;
}
