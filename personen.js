import * as T from './three.module.min.js';

// The three figures stay in a fixed local frame (+Z is forward).
// Project the original team atlas from the front and register the other
// photographs to its contours, eye line and soles. All figures share textures.
const shots=[
 ['team',0,               [117,94,104]],
 ['figuren/halbrechts',-45,[112,95,105]],
 ['figuren/halblinks',45, [112,92,98]],
 ['figuren/rechts',-90,   [111,97,105]],
 ['figuren/links',90,     [110,92,98]],
 ['figuren/ruecken',180,  [114,95,106]]
];
const roles=[
 {height:1.69,yaw:-2.89,centre:279,depth:275,split:.585},
 {height:1.84,yaw: 2.44,centre:749,depth:737,split:.574},
 {height:1.73,yaw: 2.99,centre:1237,depth:1206,split:.593}
];
const clamp=T.MathUtils.clamp;
const smooth=T.MathUtils.smoothstep;
const loader=new T.TextureLoader();

function silhouette(pixels,width,height,i,eye){
 const rows=[];
 let top=height,end=0;
 const start=width*i/3,stop=start+width/3;
 for(let y=0;y<height;y++){
  const base=(y*width)*4+3;
  let l=start,r=stop-1;
  while(l<r&&pixels[base+l*4]<176)l++;
  while(r>l&&pixels[base+r*4]<176)r--;
  if(r-l<7)continue;
  top=Math.min(y,top);end=y;
  const mid=(l+r)>>1;
  let a=mid,b=mid;
  if(y>height*.54){
   while(a>l&&pixels[base+a*4]<176)a--;
   while(b<r&&pixels[base+b*4]<176)b++;
  }
  rows[y]={l,r,a,b};
 }
 if(end-top<height*.8)throw Error('Unvollständige Kontur');
 // Avoid isolated strands of hair and the last few pixels of a single heel.
 const foot=end-5;
 // Smooth subpixel hair, fabric and finger edges before lofting. A row
 // intersecting a single stray hair should not pull the whole cheek out.
 const raw=rows.slice();
 for(let y=top;y<=foot;y++){
  const radius=y<top+180?10:5;
  let l=0,r=0,a=0,b=0,w=0;
  for(let j=-radius;j<=radius;j++){
   const q=raw[y+j];
   if(!q)continue;
   const k=radius+1-Math.abs(j);
   l+=q.l*k;r+=q.r*k;a+=q.a*k;b+=q.b*k;w+=k;
  }
  rows[y]={l:l/w,r:r/w,a:a/w,b:b/w};
 }
 function sample(f,leg=0){
  const y=clamp(Math.round(top+(foot-top)*f),top,foot);
  const q=rows[y]||rows[y-1]||rows[y+1];
  const l=leg===1?q.b:q.l,r=leg===-1?q.a:q.r;
  return {x:(l+r)*.5,r:Math.max(1,(r-l)*.5),y};
 }
 return {sample,eye:(eye-top)/(foot-top),size:foot-top,width,height};
}
async function loadView([file,,eyes]){
 const url='./'+file+(file==='team'?'.png':'.webp');
 const texture=await loader.loadAsync(url).catch(()=>loader.loadAsync(url+'?retry=1'));
 texture.colorSpace=T.SRGBColorSpace;
 texture.anisotropy=4;
 const {width,height}=texture.image;
 const canvas=document.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(texture.image,0,0);
 const pixels=ctx.getImageData(0,0,width,height).data;
 const outlines=eyes.map((eye,i)=>silhouette(pixels,width,height,i,eye));
 canvas.width=canvas.height=1;
 return {texture,outlines};
}
function average(section,f,leg){
 const e=f<.185 ? .006 : .002;
 const a=section.sample(f-e,leg),b=section.sample(f,leg),c=section.sample(f+e,leg);
 return {x:(a.x+2*b.x+c.x)/4,r:(a.r+2*b.r+c.r)/4};
}

// Loft horizontal cross sections through front and profile silhouettes.
// The two legs overlap the pelvis and continue independently to floor level.
function meshGeometry(views,i){
 const {height,centre,depth,split}=roles[i];
 const outlines=views.map(v=>v.outlines[i]),front=outlines[0],side=outlines[3];
 const coords=shots.map(()=>[]),positions=[],radial=[],indices=[];
 const directions=shots.map(([,deg])=>[Math.sin(deg*Math.PI/180),Math.cos(deg*Math.PI/180)]);
 const around=56;
 function loft(from,to,steps,leg){
  const first=positions.length/3;
  for(let j=0;j<=steps;j++){
   const f=from+(to-from)*j/steps;
   const shift=smooth(f,0,front.eye)*(1-smooth(f,front.eye,.205));
   const row=outlines.map((o,k)=>{
    const y=f+(o.eye-front.eye)*shift;
    return o.sample(y,(k===3||k===4)?0:k===5?-leg:leg);
   });
   const face=1-smooth(f,.13,.18);
   const F=average(front,f,leg),S=average(side,f+(side.eye-front.eye)*shift,0);
   const sx=height/front.size,sz=height/side.size;
   const cap=!leg&&j===0;
   const rx=cap ? .001:F.r*sx;
   let rz=cap ? .001:S.r*sz;
   let x0=(F.x-centre)*sx,z0=(S.x-depth)*sz;
   if(i===2&&f>.24&&f<.45){
    // Keep the projecting tablet on the front of the jacket.
    const extra=Math.max(0,rz-.157);
    z0-=extra;rz-=extra;
   }
   if(leg){
    const shoe=smooth(f,.918,.965);
    rz*=.86+shoe*.14;
    z0+=leg*[.012,-.018,.014][i]*smooth(f,.59,.94);
   }
   const waist=!leg?smooth(f,split-.015,split+.012):0;
   for(let a=0;a<around;a++){
    const angle=Math.PI*2*a/around,s=Math.sin(angle),c=Math.cos(angle);
    const x=rx*s;
    // Shape cheeks, nose, sleeves and the seam where the trouser legs divide.
    const bridge=Math.exp(-((f-front.eye-.014)**2)/.00018);
    const tip=Math.exp(-((f-front.eye-.018)**2)/.000039);
    const nose=(.005*bridge+.009*tip)*Math.exp(-s*s*22)*Math.max(0,c);
    const cloth=(1-face)*smooth(f,.17,.23)*(1-smooth(f,.42,.55));
    const arm=cloth*Math.exp(-((Math.abs(s)-.67)**2)/.007);
    const z=rz*c*(1-waist*.72*Math.exp(-s*s*10)-arm*.115)+nose;
    positions.push(x0+x,height*(1-f),z0+z);
    radial.push(s,c,face,leg?smooth(f,split,.68):0);
    for(let k=0;k<shots.length;k++){
     const [sin,cos]=directions[k],q=row[k],o=outlines[k];
     const u=(rx*s*cos-rz*c*sin)/Math.hypot(rx*cos,rz*sin);
     const diagonal=k===1||k===2;
     const rounded=s*cos-c*sin;
     const uFace=diagonal?u+(rounded-u)*[.68,.78,.28][i]:u;
     let px=q.x+(u+(uFace-u)*face)*Math.max(.1,q.r-1.6);
     if(face>0){
      const offsetX=F.x-centre,offsetZ=S.x-depth;
      const centreX=[centre,[294,739,1201][i],[325,759,1235][i],depth,[303,755,1236][i],[289,758,1232][i]][k];
      const proj=centreX+(offsetX+rx*s/sx)*cos-(offsetZ+rz*c/sz)*sin;
      const mask=face*(1-smooth(Math.abs(u),.54,.99))*smooth(f,.025,.065);
      px+=(clamp(proj,q.x-q.r+2,q.x+q.r-2)-px)*mask*(k===0||k===3?1:diagonal?0:.28);
     }
     coords[k].push((px+.5)/o.width,1-(q.y+.5)/o.height);
    }
    if(j){
     const n=first+(j-1)*around+a,m=first+(j-1)*around+(a+1)%around;
     indices.push(n,n+around,m,m,n+around,m+around);
    }
   }
  }
  const last=first+steps*around;
  for(let a=1;a<around-1;a++){
   indices.push(first,first+a,first+a+1,last,last+a+1,last+a);
  }
 }
 loft(0,split+.012,177,0);
 for(const leg of [-1,1])loft(split-.018,1,86,leg);
 const geometry=new T.BufferGeometry();
 geometry.setIndex(indices);
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('radial',new T.Float32BufferAttribute(radial,4));
 coords.forEach((v,k)=>geometry.setAttribute('project'+k,new T.Float32BufferAttribute(v,2)));
 geometry.computeBoundingSphere();
 return geometry;
}

// Texture directions are fixed in object space. Sample only the photographs
// facing this part of the surface, with a tighter transition over the eyes.
const vertexShader=`
 attribute vec4 radial;
 attribute vec2 project0,project1,project2,project3,project4,project5;
 varying vec4 section, pairA, pairB, pairC;
 void main(){
  section=radial;
  pairA=vec4(project0,project1);
  pairB=vec4(project2,project3);
  pairC=vec4(project4,project5);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader=`
 uniform sampler2D photo0,photo1,photo2,photo3,photo4,photo5;
 uniform vec2 sight;
 varying vec4 section, pairA, pairB, pairC;
 vec4 total;
 void addView(vec4 pixel,vec2 axis,float strength){
  vec2 normal=normalize(section.xy);
  float face=section.z;
  vec2 dir=normalize(mix(sight,normal,.21-.21*face));
  float matchAngle=max(dot(dir,axis),0.);
  float facing=smoothstep(-.32,.37,dot(normal,axis));
  float power=mix(30.,240.,face);
  // Keep the narrow transition around the eyes, but use a wider
  // falloff across the larger space between the side and back views.
  power=mix(power,17.,smoothstep(.0,.28,-dir.y));
  float weight=pow(matchAngle,power)*(.001+.999*facing)*strength;
  // Do not superimpose eyes or two spectacle frames on the same spot.
  if(face>.92&&dir.y>0.){
   float nearest=max(max(abs(dir.x),dir.y),.707106781*(abs(dir.x)+dir.y));
   if(matchAngle<nearest-.0015)weight*=.00001;
  }
  float opacity=smoothstep(.04,.8,pixel.a);
  total+=vec4(pixel.rgb,1.)*weight*opacity;
 }
 void main(){
  total=vec4(0.);
  const float h=.707106781;
  float quarter=1.-section.w;
  addView(texture2D(photo0,pairA.xy),vec2(0.,1.),1.);
  addView(texture2D(photo1,pairA.zw),vec2(-h,h),quarter);
  addView(texture2D(photo2,pairB.xy),vec2(h,h),quarter);
  addView(texture2D(photo3,pairB.zw),vec2(-1.,0.),1.);
  addView(texture2D(photo4,pairC.xy),vec2(1.,0.),1.);
  addView(texture2D(photo5,pairC.zw),vec2(0.,-1.),1.);
  if(total.a<1.e-21)discard;
  float light=.92+.066*section.x-.04*section.w;
  gl_FragColor=vec4(total.rgb/total.a*light,1.);
  #include <colorspace_fragment>
 }`;

function shadow(root,x,z,width,length,opacity){
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{opacity:{value:opacity}},
  vertexShader:`varying vec2 p;
   void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 p;
   uniform float opacity;
   void main(){
    gl_FragColor=vec4(.023,.018,.016,opacity*pow(max(1.-dot(p,p),0.),2.5));
    #include <colorspace_fragment>
   }`
 });
 const mesh=new T.Mesh(new T.PlaneGeometry(width,length),material);
 mesh.rotation.x=-Math.PI/2;
 mesh.position.set(x,.009,z);
 root.add(mesh);
}

export function people(roots,update){
 let started=false;
 const directions=[];
 async function load(){
  if(started)return;
  started=true;
  try{
   const views=await Promise.all(shots.map(loadView));
   const photos=Object.fromEntries(views.map(({texture},i)=>['photo'+i,{value:texture}]));
   roots.forEach((root,i)=>{
    const sight=new T.Vector2(0,1);
    const mat=new T.ShaderMaterial({uniforms:{...photos,sight:{value:sight}},vertexShader,fragmentShader});
    const body=new T.Mesh(meshGeometry(views,i),mat);
    root.rotation.y=roles[i].yaw;
    root.add(body);
    shadow(root,0,-.055,1.21,.85,.39);
    shadow(root,.045,-.22,.97,1.13,.14);
    for(const leg of [-1,1]){
     const x=leg*[.098,.124,.114][i]-.009;
     shadow(root,x,.038,.34,.50,.70);
     shadow(root,x,.042,.20,.38,.80);
    }
    root.userData.ready=true;
    directions.push({root,sight});
   });
  }catch(error){
   console.warn('Figuren konnten nicht geladen werden',error);
   for(const root of roots)root.userData.failed=true;
  }
  update();
 }
 if('requestIdleCallback' in window)window.requestIdleCallback(load,{timeout:1700});
 else setTimeout(load,700);
 return camera=>{
  load();
  for(const {root,sight} of directions){
   const dx=camera.position.x-root.position.x,dz=camera.position.z-root.position.z;
   const azimuth=Math.atan2(dx,dz)-root.rotation.y;
   sight.set(Math.sin(azimuth),Math.cos(azimuth));
  }
 };
}
