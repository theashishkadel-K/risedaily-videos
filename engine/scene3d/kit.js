import {THREE,cl,lerp,ss,key,rng,M,figure,mixPose,glow,captions} from './lib.js';
export {THREE,cl,lerp,ss,key,rng,M,figure,mixPose,glow};
export const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,$=i=>document.getElementById(i);
export const bl=(t,k,w=.16)=>1-Math.max(0,1-Math.abs(t-k)/w);            // a blink at time k
export const blink=(t,p=2.7)=>{const m=t%p;return 1-Math.max(0,1-Math.abs(m-.2)/.11)};
export function stage(W){
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(810,1440,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;$('gl').appendChild(r.domElement);
  const cam=new THREE.PerspectiveCamera(42,9/16,.05,260),cc=captions(W.words,$('cap'),W.chunks);
  const I=(n,k=0)=>{let c=0;for(const w of W.words)if(w[0].toLowerCase().replace(/[^a-z0-9'£]/g,'')===n&&c++===k)return w[1];throw Error('word '+n+' '+k)};
  const look=(p,q,f=40)=>{cam.position.set(...p);cam.lookAt(...q);cam.fov=f};
  const run=(shots,every)=>t=>{for(const i of['cd','big','tag','send','dark','flash','hud'])$(i).style.opacity=0;every&&every(t);let k=0;while(k+1<shots.length&&t>=shots[k+1][0])k++;const a=shots[k][0],b=k+1<shots.length?shots[k+1][0]:W.dur;const s=shots[k][1](t,cl((t-a)/(b-a)),t-a);cam.updateProjectionMatrix();r.render(s,cam);cc(t)};
  const big=(h,sm,c='#fff')=>{$('big').style.opacity=1;$('big').style.color=c;$('big').innerHTML=h+(sm?`<small>${sm}</small>`:'')},tag=x=>{$('tag').style.opacity=1;$('tag').textContent=x};
  const send=(t,t0)=>{const u=ss(t0+.15,t0+.5,t);$('send').style.opacity=t>t0+.1?1:0;$('send').style.transform=`scale(${u*(1+.05*Math.sin(t*8))})`};
  return{r,cam,I,look,run,big,tag,send}}
export function world(bg,near,far,{hemi=.6,sky='#bcd4ff',gnd='#2a2a30',sun='#ffffff',si=2.2,sp=[6,10,6],range=9,point=0}={}){
  const s=new THREE.Scene();s.background=new THREE.Color(bg);s.fog=new THREE.Fog(bg,near,far);s.hemi=new THREE.HemisphereLight(sky,gnd,hemi);s.add(s.hemi);
  const d=new THREE.DirectionalLight(sun,si);d.position.set(...sp);d.castShadow=true;d.shadow.mapSize.set(2048,2048);d.shadow.bias=-.0006;d.shadow.normalBias=.02;const c=d.shadow.camera;c.left=c.bottom=-range;c.right=c.top=range;c.near=.5;c.far=60;s.add(d,d.target);s.sun=d;
  s.follow=(x,z)=>{d.position.set(sp[0]+x,sp[1],sp[2]+z);d.target.position.set(x,0,z)};return s}
export const add=(p,g,m,x=0,y=0,z=0,cast=true)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o};
export const box=(p,w,h,d,c,x,y,z,o)=>add(p,new THREE.BoxGeometry(w,h,d),c.isMaterial?c:M(c,.75,0,o||{}),x,y,z);
export const cyl=(p,a,b,h,c,x,y,z,o)=>add(p,new THREE.CylinderGeometry(a,b,h,28),c.isMaterial?c:M(c,.6,0,o||{}),x,y,z);
export const sph=(p,r,c,x,y,z,o)=>add(p,new THREE.SphereGeometry(r,22,16),c.isMaterial?c:M(c,.6,0,o||{}),x,y,z);
export const floor=(s,c,w=200,d=200,y=0,rough=.85)=>{const m=add(s,new THREE.PlaneGeometry(w,d),c.isMaterial?c:M(c,rough),0,y,0,false);m.rotation.x=-PI/2;return m};
export const canvasTex=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
export function screen(p,w,h,x,y,z,px=512){const k=document.createElement('canvas');k.width=px;k.height=Math.round(px*h/w);const c=k.getContext('2d'),t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));m.position.set(x,y,z);p.add(m);m.draw=f=>{f(c,k.width,k.height);t.needsUpdate=true};return m}
export function people(s,seats,seed=3,pal=null){const R=rng(seed),n=seats.length,m=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.2,.4,3,8),new THREE.MeshStandardMaterial({roughness:.9}),n),h=new THREE.InstancedMesh(new THREE.SphereGeometry(.14,10,8),new THREE.MeshStandardMaterial({roughness:.8}),n),c=new THREE.Color(),q=new THREE.Matrix4(),ph=seats.map(()=>R()*6);
  seats.forEach((_,i)=>{pal?c.set(pal[Math.floor(R()*pal.length)]):c.setHSL(R(),.4,.2+R()*.25);m.setColorAt(i,c);c.set(['#e0b08f','#b57f5a','#8a5a3c','#f0c9a8'][Math.floor(R()*4)]);h.setColorAt(i,c)});m.frustumCulled=h.frustumCulled=false;s.add(m,h);
  const g={set visible(v){m.visible=h.visible=v},upd(t,e=0){seats.forEach((p,i)=>{const y=p[1]+Math.abs(Math.sin(t*6+ph[i]))*.28*e;q.makeTranslation(p[0],y+.4,p[2]);m.setMatrixAt(i,q);q.makeTranslation(p[0],y+.92,p[2]);h.setMatrixAt(i,q)});m.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=true}};g.upd(0);return g}
export function dots(s,n,size,color,f,op=.9,seed=5,add_=false){const R=rng(seed),d=[...Array(n)].map(()=>[R(),R(),R(),R()]),p=new Float32Array(n*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const k=document.createElement('canvas');k.width=k.height=32;const x=k.getContext('2d');x.fillStyle='#fff';x.beginPath();x.arc(16,16,14,0,7);x.fill();const m=new THREE.Points(g,new THREE.PointsMaterial({color,size,transparent:true,opacity:op,depthWrite:false,map:new THREE.CanvasTexture(k),alphaTest:.05,blending:add_?THREE.AdditiveBlending:THREE.NormalBlending}));m.frustumCulled=false;s.add(m);m.upd=t=>{d.forEach((q,i)=>{const v=f(q,t,i);p[i*3]=v[0];p[i*3+1]=v[1];p[i*3+2]=v[2]});g.attributes.position.needsUpdate=true};m.upd(0);return m}
export function confetti(s,n=300,cols=['#ffcf3f','#ffffff','#2b6df0','#ff5a4d'],spread=6){const R=rng(9),c=new THREE.Color(),m=new THREE.InstancedMesh(new THREE.PlaneGeometry(.09,.15),new THREE.MeshStandardMaterial({side:2,roughness:.4}),n),d=[...Array(n)].map((_,i)=>{c.set(cols[i%cols.length]);m.setColorAt(i,c);return[(R()-.5)*spread,R()*9,(R()-.5)*spread,R()*6,1+R()]});m.frustumCulled=false;s.add(m);const o=new THREE.Object3D();
  m.upd=(t,x,z,cam)=>{m.visible=t>0;d.forEach((q,i)=>{const y=Math.max(.03,6.5+q[1]-t*q[4]*2.2);o.position.set(x+q[0]+Math.sin(t*2+q[3])*.3,y,z+q[2]);o.rotation.set(t*4+q[3],t*3+q[3],0);o.scale.setScalar(o.position.distanceTo(cam.position)<2.3?0:1);if(y<=.03)o.rotation.set(PI/2,0,q[3]);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true};return m}
// ---- poses
const A0=[[6,8,10],[6,8,10]];
export const stand=(t=0,o={})=>({th:[2,2],kn:[4,4],sp:[4,4],all:1,t:1.5+Math.sin(t*2),look:0,a:A0,...o});
export const gait=(ph,A=26,K=48,e=22,lean=5,o={})=>{const s=Math.sin(ph),c=Math.cos(ph);return{th:[A*s+3,-A*s+3],kn:[6+K*Math.max(0,c),6+K*Math.max(0,-c)],sp:[2,2],all:1,t:lean,tw:s*A*.22,look:lean*.6,a:[[-A*s*.9,7,e],[A*s*.9,7,e]],...o}};
export const run_=(ph,o)=>gait(ph,44,82,88,13,o),shuffle=(ph,o)=>gait(ph,19,30,30,14,{a:[[-6+9*Math.sin(ph),9,58],[-6-9*Math.sin(ph),9,58]],...o});
export const sit=(o={})=>({th:[88,84],kn:[90,86],sp:[6,6],all:1,h:.6,t:6,look:0,a:[[38,8,42],[38,8,42]],...o});
export const slump=(o={})=>sit({t:32,look:-10,a:[[52,8,42],[46,8,44]],...o});
export const floorSit=(o={})=>({th:[118,112],kn:[128,122],sp:[7,7],all:1,h:.17,t:18,look:-14,a:[[72,-14,48],[72,-14,48]],...o});
export const kneel=(o={})=>({th:[95,-5],kn:[95,95],sp:[4,4],all:1,h:.56,t:12,look:0,a:[[40,6,40],[40,6,40]],...o});
export const up=(t,o={})=>({th:[4,6],kn:[6,10],sp:[8,8],all:1,t:-3,look:-10,a:[[172,-30,10+4*Math.sin(t*7)],[172,-30,10+4*Math.cos(t*7)]],...o});
export const put=(f,x,y,z,ry=0,p,fc)=>{f.root.visible=true;f.root.position.set(x,y,z);f.root.rotation.set(0,ry,0);f.body.rotation.set(0,0,0);f.head.rotation.y=0;p&&f.pose(p);fc&&f.face(fc)};
export const hide=(...f)=>f.forEach(x=>x.root.visible=false);
