import * as THREE from 'three';
export {THREE};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
export const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const u=ss(K[i-1][0],K[i][0],t),a=K[i-1][1],b=K[i][1];return Array.isArray(a)?a.map((v,j)=>lerp(v,b[j],u)):lerp(a,b,u)}return K[K.length-1][1]};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const D=Math.PI/180,PI2=Math.PI*2;
const M=(c,r=.5,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});
export {M};
const cap=(r,l,m)=>{const g=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,6,14),m);g.position.y=-l/2;g.castShadow=true;return g};
// jointed figure: faces +z, feet at y=0
export function figure(main,accent,blades=true,o={}){
  const skin=o.skin||'#d9a98a',lidc=o.lid||(o.skin?'#'+new THREE.Color(o.skin).multiplyScalar(.82).getHexString():'#c9936f');
  const root=new THREE.Group(),body=new THREE.Group();root.add(body);
  const A=M(main,.45),B=M(accent,.45),K=M(o.shoe||'#15171c',.5),HN=M(o.glove||(o.skin||o.bare?skin:'#15171c'),.6),S=M('#dfe7ee',.2,.9),V=M('#0b0d12',.15,.4);
  const hips=new THREE.Group();body.add(hips);
  const pel=new THREE.Mesh(new THREE.SphereGeometry(.17,18,14),A);pel.scale.set(1.05,.85,1);pel.castShadow=true;hips.add(pel);
  const torso=new THREE.Group();hips.add(torso);
  const chest=new THREE.Mesh(new THREE.CapsuleGeometry(.175,.3,8,18),A);chest.position.y=.29;chest.scale.set(1.12,1,.82);chest.castShadow=true;torso.add(chest);
  const st=new THREE.Mesh(new THREE.CapsuleGeometry(.179,.05,8,18),B);st.position.y=.36;st.scale.set(1.13,1,.84);torso.add(st);
  const head=new THREE.Group();head.position.y=.72;torso.add(head);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.125,20,16),M(skin,.6));h.castShadow=true;head.add(h);
  const hel=new THREE.Mesh(new THREE.SphereGeometry(.148,22,16,0,7,0,1.75),B);hel.position.y=.02;hel.rotation.x=-.25;hel.castShadow=true;head.add(hel);
  const gl=new THREE.Mesh(new THREE.TorusGeometry(.118,.028,8,20,2.6),V);gl.rotation.x=Math.PI/2;gl.rotation.z=.27;gl.position.y=.015;head.add(gl);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.138,22,16,0,7,0,1.45),M(o.hair||'#4a2f1c',.9));hair.rotation.x=-.45;hair.position.y=.012;hair.visible=false;head.add(hair);
  const F=new THREE.Group();head.add(F);const W=M('#ffffff',.3),I_=M('#1b1512',.25),SK=M(lidc,.6),BR=M('#3a2414',.9),eyes=[],brows=[];
  for(const q of[1,-1]){const e=new THREE.Group();e.position.set(q*.047,.012,.107);const w=new THREE.Mesh(new THREE.SphereGeometry(.027,16,12),W);w.scale.z=.6;const p=new THREE.Mesh(new THREE.SphereGeometry(.0155,12,10),I_);p.position.z=.0125;p.scale.z=.55;const gl_=new THREE.Mesh(new THREE.SphereGeometry(.0045,8,6),new THREE.MeshBasicMaterial({color:'#fff'}));gl_.position.set(.006,.007,.021);e.add(w,p,gl_);const lid=new THREE.Mesh(new THREE.SphereGeometry(.0295,16,10,0,7,0,PI2/4),SK);lid.scale.z=.72;e.add(lid);F.add(e);eyes.push([e,p,gl_,lid]);const b=new THREE.Mesh(new THREE.CapsuleGeometry(.0065,.036,4,8),BR);b.position.set(q*.047,.056,.121);F.add(b);brows.push([b,q])}
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.016,12,10),SK);nose.position.set(0,-.018,.13);nose.scale.set(.85,1.1,1);F.add(nose);
  const mo=new THREE.Mesh(new THREE.TorusGeometry(.03,.0052,8,18,2.2),M('#7a3b30',.6));F.add(mo);
  const tears=[1,-1].map(q=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.0075,10,8),new THREE.MeshPhysicalMaterial({color:'#dff2ff',roughness:0,emissive:'#7fb8e6',emissiveIntensity:.5}));m.scale.y=1.6;m.visible=false;F.add(m);return m});
  // open 0..1, sad -1..1 (brow), smile -1..1, look [x,y], tear 0..1
  const face=({open=1,sad=0,smile=0,look=[0,0],tear=0}={})=>{eyes.forEach(([e,p,g,l])=>{l.rotation.x=lerp(1.55,-.35,open);p.position.x=look[0]*.009;p.position.y=look[1]*.009;g.position.set(p.position.x+.006,p.position.y+.007,.0215)});brows.forEach(([b,q])=>{b.rotation.z=Math.PI/2-q*sad*.42;b.position.y=.056+Math.max(0,sad)*.004});const up=smile<0;mo.scale.set(1,Math.max(.12,Math.abs(smile)),1);mo.rotation.z=up?(Math.PI-2.2)/2:Math.PI+(Math.PI-2.2)/2;mo.position.set(0,up?-.078:-.048,.106);tears.forEach((m,i)=>{const q=i?-1:1,u=(tear*1.5-i*.3);m.visible=u>0&&u<1.2;m.position.set(q*(.05+.006*u),-.012-.085*Math.min(1,u),.122-.02*Math.min(1,u))})};
  const bare=v=>{hel.visible=!v;gl.visible=!v;hair.visible=v;F.visible=v};bare(!!o.bare);if(o.child){head.scale.setScalar(1.45);head.position.y=.76;root.scale.setScalar(o.child)}
  const arms=[],legs=[];
  for(const s of[1,-1]){
    const a=new THREE.Group();a.position.set(.225*s,.5,0);a.add(cap(.06,.25,A));const f=new THREE.Group();f.position.y=-.29;f.add(cap(.05,.23,A));const g=new THREE.Mesh(new THREE.SphereGeometry(.062,12,10),HN);g.position.y=-.28;f.add(g);a.add(f);torso.add(a);arms.push([a,f,s]);
    const l=new THREE.Group();l.position.set(.1*s,-.03,0);l.add(cap(.098,.36,A));const k=new THREE.Group();k.position.y=-.43;k.add(cap(.068,.36,B));const ft=new THREE.Group();ft.position.y=-.42;
    const b=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.15,6,12),K);b.rotation.x=Math.PI/2;b.position.z=.05;b.castShadow=true;ft.add(b);
    if(blades){const bl=new THREE.Mesh(new THREE.BoxGeometry(.012,.05,.42),S);bl.position.set(0,-.085,.05);ft.add(bl)}
    k.add(ft);l.add(k);hips.add(l);legs.push([l,k,ft,s]);
  }
  // p: th[2],kn[2],sp[2] (deg), torso, arms:[[pitch,side,elbow],..], hip height auto
  const pose=p=>{let hh=0;legs.forEach(([l,k,ft,s],i)=>{const th=p.th[i],kn=p.kn[i],sp=(p.sp||[0,0])[i];l.rotation.set(-th*D,0,s*sp*D,'ZXY');k.rotation.x=kn*D;ft.rotation.set((th-kn)*D,0,-s*sp*D*(p.all?1:.5));
      if(sp<12||p.all)hh=Math.max(hh,(.43*Math.cos(th*D)+.42*Math.cos((kn-th)*D))*Math.cos(sp*D)+.14)});
    hips.position.y=p.h??hh;torso.rotation.set(p.t*D,(p.tw||0)*D,0);head.rotation.x=-(p.look??p.t*.75)*D;arms.forEach(([a,f,s],i)=>{const q=p.a[i];a.rotation.set(-q[0]*D,0,s*q[1]*D,'ZXY');f.rotation.x=-q[2]*D})};
  return{root,body,pose,face,bare,head,torso,hips,legs,arms,mats:[A,B]};
}
export const skate=(ph,c=1)=>{const e=[Math.max(0,Math.sin(ph)),Math.max(0,-Math.sin(ph))];return{th:e.map(x=>lerp(72,38,x)*c+8*(1-c)),kn:e.map(x=>lerp(108,40,x)*c+14*(1-c)),sp:e.map(x=>x*38*c),h:.62*c+.98*(1-c),t:58*c+6*(1-c),tw:Math.sin(ph)*9,a:[[-55+45*Math.sin(ph),14,25],[-55-45*Math.sin(ph),14,25]]}};
export const cheer=(t)=>({th:[6,14],kn:[10,24],sp:[9,9],all:1,t:-4,look:-14,a:[[172+5*Math.sin(t*7),-30,10],[172+5*Math.cos(t*7),-30,10]]});
export const mixPose=(a,b,u)=>{const m=(x,y)=>Array.isArray(x)?x.map((v,i)=>m(v,y[i])):lerp(x,y,u);return{th:m(a.th,b.th),kn:m(a.kn,b.kn),sp:m(a.sp||[0,0],b.sp||[0,0]),t:m(a.t,b.t),tw:m(a.tw||0,b.tw||0),look:m(a.look??a.t*.75,b.look??b.t*.75),a:m(a.a,b.a),h:a.h!=null&&b.h!=null?m(a.h,b.h):undefined,all:1}};
export function glow(c,s,o=1){const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,c);g.addColorStop(.4,c+'55');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,128,128);const m=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(k),transparent:true,depthWrite:false,opacity:o,blending:THREE.AdditiveBlending}));m.scale.setScalar(s);return m}
// word-timed captions, 2-4 word chunks, current word coloured
export function captions(words,el,chunks){let i=0;const C=chunks.map(s=>{const w=s.split(' ');const st=words[i][1];const T=w.map((x,j)=>words[i+j][1]);i+=w.length;return{w,st,T}});C.forEach((c,k)=>c.en=C[k+1]?C[k+1].st:c.T[c.T.length-1]+1.2);if(i!==words.length)throw Error('caption words '+i+' vs '+words.length);
  return t=>{const c=C.find(c=>t>=c.st-.04&&t<c.en-.04)||(t<C[0].st?C[0]:null);if(!c){el.innerHTML='';return}const u=ss(0,.12,t-c.st+.05);el.style.transform=`scale(${t<.2?1:lerp(.88,1,u)})`;el.innerHTML=c.w.map((w,j)=>`<span class="${t>=c.T[j]-.05&&(j==c.w.length-1||t<c.T[j+1]-.05)?'on':''}">${w.replace(/_/g,' ')}</span>`).join(' ')}}
