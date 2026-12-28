import {THREE,cl,lerp,ss,key,rng,M,figure,skate,cheer,mixPose,glow,captions} from './lib.js';
const R=8.5,L=14.4,PI=Math.PI,CR=PI*R,FIN=CR+10;
const at=(s,o=0)=>{if(s<0)return{x:L+s,z:R+o,h:PI/2,c:0};if(s<CR){const a=s/R;return{x:L+(R+o)*Math.sin(a),z:(R+o)*Math.cos(a),h:PI/2+a,c:1}}return{x:L-(s-CR),z:-(R+o),h:PI*1.5,c:0}};
export function make(W){
  const T=n=>W.words.find((w,i)=>i>=(n[1]||0)&&w[0].toLowerCase().replace(/[^a-z0-9']/g,'')===n[0])[1];
  const I=(n,k=0)=>{let c=0;for(const w of W.words)if(w[0].toLowerCase().replace(/[^a-z0-9']/g,'')===n&&c++===k)return w[1];throw Error(n+k)};
  const tDown=I('falls')-.25,tGlide=I('glides'),tGold=I('gold',1),tYears=I('years'),tPeople=tYears-1,tBlade=I('blade'),tCut=I('cut'),t111=I('111'),tSt=I('stitches'),tThen2=I('then',1),tBroke=I('broke'),tDoc=I('doctors'),tBack=I('came')-.2,tTw=I('and',2),tC=I("he's")-.05,tFeet=I('you'),tWait=I('just',1)-.05,tSend=I('send'),tOnly=tWait;
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(810,1440,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;document.getElementById('gl').appendChild(r.domElement);
  const cam=new THREE.PerspectiveCamera(42,9/16,.05,140),rnd=rng(7);
  // ---- rink
  const A=new THREE.Scene();A.background=new THREE.Color('#050a18');A.fog=new THREE.Fog('#050a18',26,75);
  A.add(new THREE.HemisphereLight('#a9c8ff','#20304c',.75));
  const sun=new THREE.SpotLight('#ffffff',900,70,.62,.5,1.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.camera.near=8;sun.shadow.camera.far=45;A.add(sun,sun.target);
  const rim=new THREE.DirectionalLight('#6fa8ff',1.3);rim.position.set(-10,8,-14);A.add(rim);
  const k=document.createElement('canvas');k.width=2048;k.height=1024;const x=k.getContext('2d'),sx=2048/64,sy=1024/32,X=v=>(v+32)*sx,Y=v=>(v+16)*sy;
  x.fillStyle='#cfe3f4';x.fillRect(0,0,2048,1024);
  for(let i=0;i<2600;i++){x.strokeStyle=`rgba(255,255,255,${.12+rnd()*.35})`;x.lineWidth=.5+rnd()*1.2;const a=rnd()*2048,b=rnd()*1024,l=10+rnd()*70,q=rnd()*6.3;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+l*.5*Math.cos(q),b+l*.5*Math.sin(q)+4,a+l*Math.cos(q),b+l*Math.sin(q));x.stroke()}
  const oval=(rr,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X(-L),Y(rr));x.lineTo(X(L),Y(rr));x.arc(X(L),Y(0),rr*sx,PI/2,-PI/2,true);x.lineTo(X(-L),Y(-rr));x.arc(X(-L),Y(0),rr*sx,-PI/2,PI/2,true);x.stroke()};
  oval(R-1.6,'rgba(40,90,200,.55)',5);oval(R+3.2,'rgba(40,90,200,.25)',3);
  for(let i=0;i<9;i++){const a=-PI/2+PI*i/8;for(const s of[1,-1]){x.fillStyle='#16181d';x.beginPath();x.arc(X(s*(L+(R-1.6)*Math.cos(a))),Y((R-1.6)*Math.sin(a)),5,0,7);x.fill()}}
  const fx=L-(FIN-CR);x.fillStyle='#e2242f';x.fillRect(X(fx)-6,Y(-R-3.6),12,sy*5.4);
  const tex=new THREE.CanvasTexture(k);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;
  const ice=new THREE.Mesh(new THREE.PlaneGeometry(64,32),new THREE.MeshStandardMaterial({map:tex,roughness:.28,metalness:.05}));ice.rotation.x=-PI/2;ice.receiveShadow=true;A.add(ice);
  const pad=M('#1b4fd1',.7),padY=M('#ffd23c',.7);const wall=(w,d,X,Z)=>{const n=Math.round(Math.max(w,d)/2);for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(w>d?w/n-.06:d,1.15,w>d?d:d/n-.06),i%4==2?padY:pad);if(w<d)m.geometry=new THREE.BoxGeometry(w,1.15,d/n-.06);m.position.set(w>d?X-w/2+(i+.5)*w/n:X,.575,w>d?Z:Z-d/2+(i+.5)*d/n);m.receiveShadow=true;A.add(m)}};
  wall(64,.7,0,-16);wall(64,.7,0,16);wall(.7,32,32,0);wall(.7,32,-32,0);
  const N=2600,cr=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.2,.35,3,7),new THREE.MeshStandardMaterial({roughness:.9}),N),m4=new THREE.Matrix4(),col=new THREE.Color(),seats=[];
  for(let i=0;i<N;i++){const row=Math.floor(rnd()*13),side=rnd();let px,pz;if(side<.36){px=-32+rnd()*64;pz=-17.6-row*.95}else if(side<.72){px=-32+rnd()*64;pz=17.6+row*.95}else{pz=-16+rnd()*32;px=(side<.86?1:-1)*(33.6+row*.95)}seats.push([px,1.5+row*.62,pz,rnd()*6]);col.setHSL(rnd(),.35,.12+rnd()*.22);cr.setColorAt(i,col)}A.add(cr);
  const fl=[];for(let i=0;i<26;i++){const s=seats[i*90],g=glow('#ffffff',1.5,0);g.position.set(s[0],s[1]+.4,s[2]);A.add(g);fl.push([g,rnd()*3])}
  const cols=[['#d8232f','#ffffff'],['#1f6fe5','#ffffff'],['#eef1f5','#c81f2d'],['#0fa37a','#10131a']],Ls=cols.map(c=>{const f=figure(...c);A.add(f.root);return f}),me=figure('#ffb800','#0c6b43');A.add(me.root);
  const pal=figure('#7a3cff','#ffffff');A.add(pal.root);const halo=glow('#ffcf4a',5,0);A.add(halo);
  const arrow=new THREE.Mesh(new THREE.ConeGeometry(.2,.42,4),new THREE.MeshBasicMaterial({color:'#ffc928',depthTest:false,fog:false}));arrow.rotation.x=PI;arrow.renderOrder=9;A.add(arrow);
  const lead=t=>key(t,[[0,-7],[tDown-.35,CR-5.5]])*1,LS=t=>lerp(-7,CR-5.5,cl(t/(tDown-.35)));
  const mine=t=>t<tDown?LS(Math.min(t,tDown-.35))-15+Math.max(0,t-tDown+.35)*5:0;
  const s0=mine(tDown-.001),meS=t=>{if(t<tDown)return mine(t);const d=tGold-tDown,u=(t-tDown)/d;return u<1?lerp(s0,FIN,u*.62+u*u*.38):FIN+(1-Math.exp(-(t-tGold)*.9))*9};
  // ice spray + confetti
  const NP=700,pg=new THREE.BufferGeometry(),pp=new Float32Array(NP*3),pd=[...Array(NP)].map((_,i)=>({k:i%4,t:rnd()*1.1,v:[(rnd()-.75)*5,1+rnd()*3.2,(rnd()-.7)*4]}));pg.setAttribute('position',new THREE.BufferAttribute(pp,3));const spray=new THREE.Points(pg,new THREE.PointsMaterial({color:'#ffffff',size:.075,transparent:true,opacity:.9,depthWrite:false}));spray.frustumCulled=false;A.add(spray);
  const NC=420,cf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.09,.15),new THREE.MeshStandardMaterial({side:2,roughness:.3,metalness:.5,emissive:'#6b4300',emissiveIntensity:.5}),NC),cd=[...Array(NC)].map((_,i)=>{col.set(['#ffcf3f','#ffb000','#fff1b8','#19a86a'][i%4]);cf.setColorAt(i,col);return[(rnd()-.5)*7,rnd()*9,(rnd()-.5)*7,rnd()*6,1+rnd()*1.2]});cf.frustumCulled=false;A.add(cf);
  const down=[{x:8.2,z:-13.9,h:1.2},{x:11.4,z:-14.6,h:2.6},{x:9.9,z:-12.3,h:4.2},{x:13.6,z:-13.4,h:5.4}],off=[-.5,.45,-.2,.6],lag=[0,-1.5,-2.7,-3.9];
  const fallen=i=>({th:[[70,20,95,35][i],[25,80,40,88][i]],kn:[[50,20,120,45][i],[30,95,60,70][i]],sp:[18,24],h:.2,t:[10,25,-12,32][i],look:0,a:[[120,40,30],[40,60,50]]});
  function rink(t,mode){
    const cr_=tDown-.3;
    Ls.forEach((f,i)=>{const t0=cr_+i*.13,s=LS(t)+lag[i],b=skate(t*6.2+i*1.3);
      if(mode=='race'&&t<t0){const p=at(s,off[i]);f.root.position.set(p.x,0,p.z);f.root.rotation.set(0,p.h,0);f.body.rotation.set(0,0,p.c*ss(-1,4,s)*.5);f.pose(b)}
      else{const p=at(LS(Math.min(t0,tDown-.35))+lag[i],off[i]),q=down[i],u=mode=='race'?1-Math.pow(1-cl((t-t0)/2.1),2.6):1,z=mode=='race'?cl((t-t0)/.5):1;
        f.root.position.set(lerp(p.x,q.x,u),Math.sin(z*PI)*.28,lerp(p.z,q.z,u));f.root.rotation.set(0,p.h+(q.h+(i%2?5:-5))*u,0);f.body.rotation.set([-1.45,1.4,-1.5,1.35][i]*z,0,lerp(.5,[.2,-.3,.1,.3][i],z));f.pose(mixPose(b,fallen(i),ss(0,1,z)))}});
    if(mode=='race'){const s=meS(t),p=at(s,0),up=ss(tGold-.35,tGold+.35,t);me.root.position.set(p.x,0,p.z);me.root.rotation.set(0,p.h,0);me.body.rotation.set(0,0,p.c*ss(-1,4,s)*(1-ss(CR-6,CR,s))*.5);me.pose(mixPose(skate(t*(t<tDown?5.6:3),1-.55*ss(tDown,tGlide,t)),cheer(t),up))}
    const e=t-cr_;spray.visible=mode=='race'&&e>0&&e<3;if(spray.visible){pd.forEach((d,i)=>{const f=Ls[d.k].root.position,a=e-d.t-d.k*.13;if(a<0||a>.9){pp[i*3+1]=-5;return}pp[i*3]=f.x+d.v[0]*a;pp[i*3+1]=Math.max(.02,.1+d.v[1]*a-4.9*a*a);pp[i*3+2]=f.z+d.v[2]*a});pg.attributes.position.needsUpdate=true}
    fl.forEach(([g,o])=>g.material.opacity=Math.max(0,Math.sin((t*1.7+o)*4)-.9)*10*.8);
    const hype=mode=='hero'?1:ss(tDown,tGold,t);for(let i=0;i<N;i++){const s=seats[i];m4.makeTranslation(s[0],s[1]+Math.abs(Math.sin(t*6+s[3]))*.3*hype,s[2]);cr.setMatrixAt(i,m4)}cr.instanceMatrix.needsUpdate=true;
    const ct=mode=='hero'?t-tOnly+2:t-tGold;cf.visible=ct>0;if(cf.visible){const o=new THREE.Object3D(),c=me.root.position;cd.forEach((d,i)=>{const y=7.5+d[1]-ct*d[4]*2.4;o.position.set(c.x+d[0]+Math.sin(ct*2+d[3])*.3,y<.03?.03:y,c.z+d[2]);o.rotation.set(ct*4+d[3],ct*3+d[3],0);if(y<.03)o.rotation.set(PI/2,0,d[3]);o.updateMatrix();cf.setMatrixAt(i,o.matrix)});cf.instanceMatrix.needsUpdate=true}
  }
  const light=(p,h=17,i=900)=>{sun.position.set(p.x+5,h,p.z+7);sun.target.position.copy(p);sun.intensity=i};
  // ---- injury scenes
  const B=new THREE.Scene();B.background=new THREE.Color('#1c0a10');B.add(new THREE.HemisphereLight('#ffe9e2','#2a1216',.9));const bl=new THREE.SpotLight('#fff1ea',120,20,.6,.6,1.6);bl.position.set(2.2,4.5,4);bl.castShadow=true;bl.shadow.mapSize.set(1024,1024);B.add(bl,bl.target);const br=new THREE.PointLight('#ff3b3b',25,12);br.position.set(-3,1,-2);B.add(br);
  const leg=new THREE.Group();B.add(leg);const LM=M('#e9e4df',.55);const th=new THREE.Mesh(new THREE.CylinderGeometry(.44,.31,2.3,48),LM);th.rotation.z=PI/2;th.castShadow=true;leg.add(th);const kn=new THREE.Mesh(new THREE.SphereGeometry(.33,32,24),LM);kn.position.x=1.2;leg.add(kn);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.29,.2,2.2,40),LM);sh.position.set(1.55,-1.05,0);sh.rotation.z=.32;leg.add(sh);const hp=new THREE.Mesh(new THREE.SphereGeometry(.44,32,24),LM);hp.position.x=-1.15;leg.add(hp);
  const surf=u=>{const X=lerp(-.85,.85,u),rr=lerp(.44,.31,(X+1.15)/2.3),a=.95+Math.sin(u*4)*.12;return new THREE.Vector3(X,Math.cos(a)*rr,Math.sin(a)*rr)};
  const seg=[];for(let i=0;i<60;i++){const p=surf(i/59),m=new THREE.Mesh(new THREE.SphereGeometry(.024,8,6),new THREE.MeshBasicMaterial({color:'#e5252f'}));m.position.copy(p).multiplyScalar(1);leg.add(m);seg.push(m)}
  const sts=[];for(let i=0;i<37;i++){const p=surf((i+.5)/37),m=new THREE.Mesh(new THREE.CapsuleGeometry(.0085,.15,3,6),M('#121214',.4));m.position.copy(p).multiply(new THREE.Vector3(1,1.035,1.035));m.lookAt(p.x,0,0);m.rotateX(0);leg.add(m);sts.push(m)}
  const bg=new THREE.Group(),blade=new THREE.Mesh(new THREE.BoxGeometry(1.7,.16,.02),new THREE.MeshStandardMaterial({color:'#f4f9ff',roughness:.35,metalness:.3,emissive:'#9fc4e6',emissiveIntensity:.55}));const boot=new THREE.Mesh(new THREE.CapsuleGeometry(.2,.7,8,16),M('#3c4656',.35));boot.rotation.z=PI/2;boot.position.y=.42;for(const q of[-.4,.4]){const c=new THREE.Mesh(new THREE.BoxGeometry(.1,.25,.08),M('#8d99a6',.3,.8));c.position.set(q,.18,0);bg.add(c)}bg.add(blade,boot);B.add(bg);
  const C=new THREE.Scene();C.background=new THREE.Color('#050a12');C.add(new THREE.HemisphereLight('#bfe0ff','#04070d',.55));const c1=new THREE.SpotLight('#ffffff',110,20,.7,.6,1.6);c1.position.set(3,4,4);c1.castShadow=true;C.add(c1,c1.target);const c2=new THREE.PointLight('#3e8bff',30,12);c2.position.set(-3,2,-2);C.add(c2);
  const sp=[];for(let i=0;i<11;i++){const g=new THREE.Group(),bm=M('#ece6d8',.6);const b=new THREE.Mesh(new THREE.CylinderGeometry(.27+i*.012,.29+i*.012,.2,32),bm);b.scale.z=.8;b.castShadow=true;const s=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.3,5,10),bm);s.rotation.x=1.15;s.position.set(0,-.03,-.38);for(const q of[1,-1]){const w=new THREE.Mesh(new THREE.CapsuleGeometry(.06,.18,5,10),bm);w.rotation.z=PI/2;w.position.set(q*.32,0,-.1);g.add(w)}const di=new THREE.Mesh(new THREE.CylinderGeometry(.255+i*.012,.255+i*.012,.09,28),M('#6fa9d8',.4));di.scale.z=.8;di.position.y=-.15;g.add(b,s,di);g.position.set(0,1.25-i*.3,Math.sin(i*.33)*.22);C.add(g);sp.push([g,bm])}
  const hd=new THREE.Mesh(new THREE.SphereGeometry(.72,40,30),new THREE.MeshPhysicalMaterial({color:'#8fc3ff',transparent:true,opacity:.2,roughness:.1,depthWrite:false}));hd.scale.set(.86,1.1,1);hd.position.set(0,2.15,.12);C.add(hd);
  const ring=new THREE.Group();const to=new THREE.Mesh(new THREE.TorusGeometry(1.02,.045,12,60),M('#cfd8e2',.2,1));to.rotation.x=PI/2;ring.add(to);for(let i=0;i<4;i++){const a=PI/4+i*PI/2,p=new THREE.Mesh(new THREE.CylinderGeometry(.022,.012,.42,8),M('#cfd8e2',.2,1));p.position.set(Math.cos(a)*.84,0,Math.sin(a)*.84);p.rotation.z=PI/2;p.rotation.y=-a;ring.add(p);const v=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,3.1,10),M('#aab5c1',.25,1));v.position.set(Math.cos(a)*1.02,-1.55,Math.sin(a)*1.02);ring.add(v)}C.add(ring);
  // ---- overlay
  const $=i=>document.getElementById(i),cc=captions(W.words,$('cap'),W.chunks);
  const rows=[...Array(5)].map((_,i)=>{const d=document.createElement('div');d.className='row';d.innerHTML=`<b></b><i style="background:${i<4?cols[i][0]:'#0c6b43'}"></i><span></span>`;$('hud').appendChild(d);return d});
  const V=(...a)=>new THREE.Vector3(...a);
  const cut=(a,b,u)=>a.clone().lerp(b,u);
  return t=>{
    let sc=A;pal.root.visible=false;const pu=ss(tSend+.15,tSend+.5,t),pf=(t-tSend-.9)/1.1;$('send').style.opacity=t>tSend+.1?1:0;$('send').style.transform=`scale(${pu*(1+.05*Math.sin(t*8))})`;const hud=t>tC&&t<tPeople+.4;$('hud').style.opacity=hud?1:0;$('big').style.opacity=0;$('flash').style.opacity=0;halo.material.opacity=0;
    const w=ss(tDown+.1,tDown+.75,t),v=ss(tGold-.5,tGold,t);rows.forEach((d,i)=>{const y=i<4?i+w*1:lerp(4,0,w);d.style.transform=`translateY(${y*74}px) translateX(${i<4?-w*0:Math.sin(w*PI)*40}px)`;d.style.zIndex=i==4?2:1;d.querySelector('b').textContent=i<4?(w>.5?'':i+1):(w>.5?1:5);const out=i<4&&t>tDown-.25+i*.13;d.style.opacity=out?.5:1;d.querySelector('span').textContent=i<4?(out?'DOWN':['Leader','+0.1 s','+0.2 s','+0.3 s'][i]&&(i?'':'Leader')):(v>.5?'GOLD':w>.5?'':'−15 m');d.className='row'+(i==4?' me':'')});
    for(const f of Ls)f.root.visible=true;me.body.position.y=0;
    const race=(t,rp)=>{rink(t,'race');const m=me.root.position,l=Ls[1].root.position;light(t<tDown-.3?m.clone().lerp(l,.55):m.clone().lerp(V(9,0,-12),.35),18,1100);
      const ph=meS(t);arrow.visible=t<tGold-.4;arrow.position.set(m.x,1.85+Math.abs(Math.sin(t*5))*.22,m.z);arrow.rotation.y=t*2;
      if(rp==='down'){const T=V(13,0,-11),d=T.clone().sub(m);d.y=0;d.normalize();cam.position.set(m.x-d.x*4.6+d.z*.35,2.0,m.z-d.z*4.6-d.x*.35);const q=m.clone().addScaledVector(d,6);cam.lookAt(q.x+d.z*.1,.55,q.z);cam.fov=44}
      else if(rp||t<tC){const b=at(ph-4+(rp?-.8:0),.78-t*.03+(rp?.35:0));cam.position.set(b.x,1.35+t*.12+(rp?.9:0),b.z);const q=at(ph+6.3,-.42);cam.lookAt(q.x,.62,q.z);cam.fov=(rp?46:48-t*1.5)}
      else if(t<tGlide-.6){const u=(t-tC)/(tGlide-.6-tC);cam.position.set(lerp(5.2,3.6,u),lerp(2.3,1.7,u),lerp(-7.2,-9.0,u));const f=t<tDown-.3?at(LS(t)-2):{x:lerp(18,11,ss(tDown-.3,tDown+1,t)),z:lerp(-6,-11.2,ss(tDown-.3,tDown+1,t))};cam.lookAt(f.x,.75,f.z);cam.fov=lerp(27,40,ss(tDown-.6,tDown+.8,t))}
      else{const u=ss(tGold-.2,tPeople+1,t),ang=u;cam.position.set(m.x-lerp(5.4,3.5,u)*Math.cos(ang),lerp(1.15,.75,u),m.z+lerp(1.6,1.3,u)+lerp(0,2.6,u)*Math.sin(ang));cam.lookAt(m.x+lerp(1.2,0,u),lerp(1.0,1.3,u),m.z-.4*(1-u));cam.fov=44;halo.position.set(m.x,1.4,m.z);halo.material.opacity=.45*ss(tGold-.1,tGold+.3,t);$('flash').style.opacity=.75*cl(1-(t-tGold)/.4)*(t>=tGold?1:0)}};
    arrow.visible=false;const left=tGold-t;$('cd').style.opacity=t<tGold+.7?1:0;$('cd').textContent=left>0?Math.min(10,Math.ceil(left)):'0';$('cd').style.transform=`scale(${1+.22*Math.max(0,1-((10-left%1)%1)*4)})`;
    $('plan').style.opacity=t>I('staying')&&t<tFeet-.05?1:0;
    if(t<tYears-.06)race(t);
    else if(t<tThen2-.05){sc=B;const u=(t-tYears)/(tThen2-tYears);leg.rotation.set(-.15,lerp(-.5,-.05,u),lerp(.1,.02,u));cam.fov=38;cam.position.set(lerp(.5,-.05,u),lerp(1.9,1.35,u),lerp(6.4,4.6,u));cam.lookAt(.12,-.12,0);
      const s=(t-tBlade-.15)/(tCut+.35-tBlade-.15);bg.position.set(lerp(3.6,-3.6,s),lerp(1.0,.75,Math.sin(cl(s)*PI)),.75);bg.rotation.set(.75,0,.12);bg.visible=s>-1&&s<1.2;seg.forEach((m,i)=>{m.visible=s>.72-.42*i/59});
      const n=cl((t-t111)/(tSt+.35-t111));const e=1-Math.pow(1-n,1.6);sts.forEach((m,i)=>{m.visible=e*37>i;const q=cl(e*37-i,0,1);m.scale.setScalar(lerp(2,1,q))});if(t>t111-.05){$('big').style.opacity=1;$('big').innerHTML=`${Math.round(e*111)}<small>STITCHES</small>`;$('big').style.color='#fff'}
      if(t<tBlade)$('tag').textContent='MONTREAL',$('tag').style.opacity=1;else $('tag').style.opacity=1}
    else if(t<tBack-.06){sc=C;$('tag').textContent='SYDNEY, 2000';const b=ss(tBroke,tBroke+.12,t),u=(t-tThen2)/(tBack-tThen2);sp.forEach(([g,m],i)=>{const hit=i==3||i==4;m.color.set(hit&&b?'#ff3b36':'#ece6d8');m.emissive.set(hit&&b?'#8a0d08':'#000');m.emissiveIntensity=b*(.7+.3*Math.sin(t*9));g.position.x=i<4?b*.13:0;g.rotation.z=i<4?-b*.09:0});hd.position.x=b*.22;
      const k=ss(tDoc-.1,tDoc+.5,t);ring.visible=k>0;ring.position.set(.1,lerp(4.4,2.45,k),.1);const sk=t>tBroke&&t<tBroke+.3?Math.sin(t*120)*.05*(1-(t-tBroke)/.3):0;const an=lerp(-.55,.75,u);cam.fov=36;const d=lerp(5.3,7.4,ss(tDoc-.3,tDoc+1,t));cam.position.set(Math.sin(an)*d+sk,.7+sk,Math.cos(an)*d);cam.lookAt(0,lerp(.25,.75,k),0);}
    else if(t<tTw-.06){rink(t,'hero');const u=(t-tBack)/(tTw-tBack);const px=lerp(-8,-3,u);me.root.position.set(px,0,8.5);me.root.rotation.set(0,PI/2,0);me.body.rotation.set(0,0,0);const kneel={th:[95,-5],kn:[95,95],sp:[4,4],h:.56,t:28,look:30,a:[[30,8,40],[20,8,40]]};me.pose(mixPose(kneel,skate((t-tBack)*6,.75),ss(.05,.75,u)));cf.visible=false;light(me.root.position,15,1300);cam.fov=40;cam.position.set(px+lerp(3.2,4.2,u),lerp(.6,1.0,u),8.5+lerp(2.0,1.4,u));cam.lookAt(px,lerp(.6,.8,u),8.5);halo.position.set(px-1.5,1,8.2);halo.material.opacity=.35*u}
    else if(t<tFeet-.05)race(lerp(1.2,3.3,(t-tTw)/(tFeet-tTw)),'back');
    else if(t<tWait-.05)race(lerp(tDown-.5,tDown+1.3,(t-tFeet)/(tWait-tFeet)),'down');
    else if(t>tSend-.05){rink(t,'hero');const q=t-tSend;for(const f of Ls)f.root.visible=false;const c=V(6,0,-6);me.root.position.set(5.36,0,-6);me.root.rotation.set(0,.22,0);me.body.rotation.set(0,0,0);pal.root.visible=true;pal.root.position.set(6.64,0,-6);pal.root.rotation.set(0,-.22,0);
      const j=Math.abs(Math.sin(q*5)),A_=cheer(t),B_=cheer(t+.4);me.body.position.y=pal.body.position.y=j*.13;A_.a=[[172,-34,6],[172,-30,10]];B_.a=[[172,-30,10],[172,-34,6]];me.pose(A_);pal.pose(B_);cf.visible=true;light(c,16,1500);cam.position.set(6+Math.sin(q*.35-.35)*1.1,.75,-6+lerp(5.6,5.0,cl(q/2.6)));cam.lookAt(6,1.02,-6);cam.fov=43;halo.position.set(6,1.3,-6.6);halo.material.opacity=.45}
    else{rink(t,'hero');me.root.position.set(8.6,0,-9.6);const u=ss(tWait,tWait+.75,t),q=(t-tOnly)/(W.dur-tOnly);me.root.rotation.set(0,PI*.12,0);me.body.rotation.set(0,0,0);me.pose(cheer(t));cf.visible=t>tOnly;light(V(10,0,-11.5),16,lerp(1100,1500,u));const o=.1+cl(q,0,1.2)*.5;
      const hi=V(10.4,11.5,-9.2),lo=V(8.6+Math.sin(o)*3.5,.62,-9.6+Math.cos(o)*3.7);cam.position.copy(cut(hi,lo,u));cam.up.set(0,1,0);const la=cut(V(10.4,0,-12.2),V(8.6,1.28,-9.6),u);cam.lookAt(la);cam.fov=lerp(46,42,u);halo.position.set(8.6,1.5,-10.1);halo.material.opacity=.5*ss(tOnly-.2,tOnly+.5,t)}
    if(t<tYears-.06||t>tBack-.06)$('tag').style.opacity=0;
    cam.updateProjectionMatrix();if(sc===A&&cf.visible){const M4=new THREE.Matrix4(),P=new THREE.Vector3();for(let i=0;i<NC;i++){cf.getMatrixAt(i,M4);P.setFromMatrixPosition(M4);if(P.distanceTo(cam.position)<2.4){M4.makeScale(0,0,0);cf.setMatrixAt(i,M4)}}cf.instanceMatrix.needsUpdate=true}/*near cam*/r.render(sc,cam);cc(t)}
}
