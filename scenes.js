'use strict';
/* Trois scènes : bâtiment en nuage de points, flux de données, globe du parcours. */
(()=>{
const calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
const anglais=()=>document.documentElement.lang==='en',T=(a,b)=>anglais()?b:a;
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),doux=t=>{t=borne(t,0,1);return t*t*(3-2*t)};
const nombre=n=>Math.round(n).toLocaleString(anglais()?'en-GB':'fr-FR').replace(/[\u202f\u00a0]/g,' ');
/* Boucle qui ne tourne que si la scène est visible. */
function veille(zone,dessin,seuil=.15){
 let vu=false,raf=0,avant=0;
 const pas=n=>{raf=0;if(!vu)return;const dt=Math.min(.05,(n-(avant||n))/1000);avant=n;if(dessin(dt)!==false)raf=requestAnimationFrame(pas)};
 const lancer=()=>{if(vu&&!raf){avant=0;raf=requestAnimationFrame(pas)}};
 new IntersectionObserver(([e])=>{vu=e.isIntersecting;lancer()},{threshold:seuil}).observe(zone);
 return lancer;
}
const ajuste=(cv,k)=>{const r=cv.getBoundingClientRect();cv.width=Math.round(r.width*k);cv.height=Math.round(r.height*k);return[r.width,r.height]};

/* ---------- 1. Bâtiment ---------- */
function batiment(){
 const cv=document.querySelector('#nuage');if(!cv)return;
 const gl=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'high-performance'});
 if(!gl){cv.closest('.scene').hidden=true;return}
 const petit=innerWidth<800,N=petit?120000:260000;
 const pos=new Float32Array(N*3),col=new Uint8Array(N*3),alea=new Float32Array(N);let n=0,g=7;
 const r=()=>(g=(g*48271)%2147483647)/2147483647;
 const point=(x,y,z,c,l=1)=>{if(n>=N)return;const b=(l*(.9+r()*.2));pos.set([x+(r()-.5)*.05,y+(r()-.5)*.05,z+(r()-.5)*.05],n*3);for(let i=0;i<3;i++)col[n*3+i]=borne(c[i]*b,0,255);alea[n++]=r()};
 const PIERRE=[232,221,196],VERRE=[43,92,110],OMBRE=[150,139,118],ARDOISE=[92,124,140],ZINC=[140,166,176],FER=[36,52,58],BRIQUE=[186,104,74],FEUILLE=[74,142,96],SOL=[74,98,104],BORD=[176,184,178];
 const LX=13,LZ=7.5,ETAGE=3.3,REZ=4.4,HAUT=REZ+4*ETAGE;
 // façade : o origine, d direction, m normale
 const facade=(o,d,m,L,q,lum)=>{
  const tr=Math.round(L/2.6),pas=L/tr;
  for(let i=0;i<q;i++){
   const u=r()*L,y=r()*HAUT,a=(u%pas)-pas/2,et=y<REZ?-1:Math.floor((y-REZ)/ETAGE),v=y<REZ?y:(y-REZ)%ETAGE;
   let c=PIERRE,p=0,l=lum;
   if(et<0){const ar=Math.abs(a)<.88&&v<2.6+Math.sqrt(Math.max(0,.78-a*a));if(ar){p=-.35;c=VERRE;if(Math.abs(a)>.78||Math.abs(a)<.05){p=-.2;c=FER}}else if((v*2.2)%1<.1){c=OMBRE}}
   else{const f=Math.abs(a)<.58&&v>.35&&v<2.62;if(f){p=-.28;c=VERRE;if(Math.abs(a)<.05||Math.abs(a)>.5||Math.abs(v-1.9)<.05){c=[205,214,208];p=-.2}else l*=.8+.5*r()}else if(Math.abs(a)<.78&&v>.2&&v<2.85){p=.1;l*=1.1}}
   if(Math.abs(y-REZ)<.22||Math.abs(y-HAUT)<.3){p=.42;c=PIERRE;l*=1.12}else if(et>0&&v<.12){p=.16;l*=1.08}
   point(o[0]+d[0]*u+m[0]*p,y,o[1]+d[1]*u+m[1]*p,c,l);
  }
  for(const e of[1,4])for(let i=0;i<q*.05;i++){const u=r()*L,b=REZ+(e-1)*ETAGE,t=r();let y=b+.95;if(t<.62){y=b+r()*.95;if((u*5)%1>.32)continue}else if(t<.75)y=b;const p=t>=.62&&t<.75?r()*.75:.75;point(o[0]+d[0]*u+m[0]*p,y,o[1]+d[1]*u+m[1]*p,t>=.62&&t<.75?PIERRE:FER,1.1)}
 };
 const Q=N/260000;
 facade([-LX,LZ],[1,0],[0,1],2*LX,62000*Q,1);facade([-LX,-LZ],[1,0],[0,-1],2*LX,34000*Q,.72);
 facade([LX,-LZ],[0,1],[1,0],2*LZ,33000*Q,.84);facade([-LX,-LZ],[0,1],[-1,0],2*LZ,24000*Q,.66);
 // comble mansardé, toit, cheminées
 const TH=4,RE=1.7;
 for(let i=0;i<34000*Q;i++){const c=r(),t=r(),s=RE*Math.pow(t,1.3),y=HAUT+.2+t*TH,ax=LX-s,az=LZ-s;let x,z,l,u,L;
  if(c<.34){u=(r()*2-1)*ax;x=u;z=az;l=1;L=1}else if(c<.6){u=(r()*2-1)*ax;x=u;z=-az;l=.7;L=1}else if(c<.8){u=(r()*2-1)*az;x=ax;z=u;l=.85;L=0}else{u=(r()*2-1)*az;x=-ax;z=u;l=.66;L=0}
  point(x,y,z,(t*14)%1<.16?[66,92,106]:ARDOISE,l)}
 for(const[sz,l]of[[1,1.05],[-1,.75]])for(let k=0;k<5;k++){const x0=-10.4+k*5.2;for(let i=0;i<1150*Q;i++){const a=r()*2-1,v=r()*2.5,t=r();if(t<.6)point(x0+a*.85,HAUT+.5+v,sz*(LZ-.15),Math.abs(a)<.62&&v>.25&&v<2.1?VERRE:PIERRE,l*1.05);else if(t<.85)point(x0+(a>0?.85:-.85),HAUT+.5+v,sz*(LZ-.15-r()*1.2),ARDOISE,l*.8);else point(x0+a*1,HAUT+3+.25*(1-a*a),sz*(LZ+.05-r()*1.5),ZINC,l)}}
 for(let i=0;i<14000*Q;i++){const x=(r()*2-1)*(LX-RE),z=(r()*2-1)*(LZ-RE);point(x,HAUT+.2+TH+.7*(1-Math.abs(z)/(LZ-RE)),z,(Math.abs(x)*1.1)%1<.09?[108,132,142]:ZINC,z>0?1.05:.85)}
 for(const[x0,z0]of[[-9.6,-1],[-3.4,1.2],[3.6,-1],[9.6,1]])for(let i=0;i<1900*Q;i++){const f=r()*4|0,a=r()*2-1,y=HAUT+TH+r()*2.9;f<2?point(x0+(f?1:-1)*1.15,y,z0+a*.45,BRIQUE,f?.9:.7):point(x0+a*1.15,y,z0+(f-2?1:-1)*.45,BRIQUE,f-2?1.05:.7)}
 // abords
 const arbres=[[-17.5,11],[-9,14],[9,14.2],[18,10.5],[18.6,-3]];
 for(const[x0,z0]of arbres)for(let i=0;i<4300*Q;i++){if(r()<.07){point(x0+(r()-.5)*.35,r()*2.8,z0+(r()-.5)*.35,[122,96,72]);continue}const a=r()*6.283,b=Math.acos(2*r()-1),bo=1+.22*Math.sin(a*3+b*4+x0)+.12*Math.sin(a*7-b*5),R=(1.15+r()*.75)*bo;const ny=Math.cos(b);point(x0+Math.sin(b)*Math.cos(a)*R,4.4+ny*R*1.3,z0+Math.sin(b)*Math.sin(a)*R,FEUILLE,.75+.45*(ny*.5+.5))}
 while(n<N){const a=r()*6.283,R=25*Math.sqrt(r()),x=R*Math.cos(a),z=R*Math.sin(a);if(Math.abs(x)<LX&&Math.abs(z)<LZ){continue}if(r()<(R-19)/7)continue;const e=Math.max(Math.abs(x)-LX,Math.abs(z)-LZ);let c=SOL;if(e<3.2)c=(x%1.3+1.3)%1.3<.07||(z%1.3+1.3)%1.3<.07?[112,130,130]:BORD;else if(e<3.45)c=[214,214,200];else if(Math.abs(e-6.5)<.12&&((x+z)%3+3)%3<1.6)c=[230,230,220];point(x,e<3.45?.14:0,z,c,.8)}
 // ordre mélangé : un appareil lent peut n’afficher qu’une partie des points
 for(let i=N-1;i>0;i--){const j=Math.floor(r()*(i+1));for(let q=0;q<3;q++){let v=pos[i*3+q];pos[i*3+q]=pos[j*3+q];pos[j*3+q]=v;v=col[i*3+q];col[i*3+q]=col[j*3+q];col[j*3+q]=v}const v=alea[i];alea[i]=alea[j];alea[j]=v}
 let actifs=N,lent=0;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p;attribute vec3 c;attribute float a;uniform mat4 m;uniform float t,k,mo;varying vec4 v;
 float f(float n){return fract(sin(n)*43758.5453);}
 void main(){float d=clamp(p.y/24.,0.,1.)*.62+a*.16;float q=clamp((t-d)/.2,0.,1.);float e=1.-pow(1.-q,3.);
 float n=a*917.;float an=f(n)*6.2832+t*.7;float ra=15.+f(n+1.)*17.;vec3 s=vec3(cos(an)*ra,2.+f(n+2.)*26.,sin(an)*ra);
 vec3 w=mix(s,p,e);w.y+=sin(e*3.1416)*2.;if(mo>.5){float b=clamp((t-clamp(p.y/24.,0.,1.)*.55-a*.1)/.3,0.,1.);e=1.;w=vec3(p.x,p.y*b*b*(3.-2.*b),p.z);q=0.;}gl_Position=m*vec4(w-vec3(0.,9.6,0.),1.);
 float flash=q*(1.-smoothstep(.0,.22,t-d-.2))*step(t,1.05);
 vec3 co=mix(vec3(.68,.8,.72),c,e);v=vec4(mix(co,vec3(.88,.66,.51),flash*.5),1.);
 gl_PointSize=max(1.,k*mix(.62*step(.45,f(n+3.)),1.,e)/gl_Position.w);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 v;void main(){gl_FragColor=v;}'));
 gl.linkProgram(pr);gl.useProgram(pr);
 const at={t:[]},att=(nom,d,s,ty,no)=>{const b=gl.createBuffer(),l=gl.getAttribLocation(pr,nom);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);at[nom]=l;at.t.push([l,b,s,ty,no])};
 att('p',pos,3,gl.FLOAT,false);att('c',col,3,gl.UNSIGNED_BYTE,true);att('a',alea,1,gl.FLOAT,false);
 const u=x=>gl.getUniformLocation(pr,x),um=u('m'),ut=u('t'),uk=u('k'),umo=u('mo');gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 // orthophoto : le même nuage, vu du dessus
 const TO=512,DE=26,oc=document.createElement('canvas');oc.width=oc.height=TO;{const c=oc.getContext('2d'),im=c.createImageData(TO,TO),zb=new Float32Array(TO*TO).fill(-1);for(let i=0;i<N;i++){const x=Math.floor((pos[i*3]+DE)/(2*DE)*TO),y=Math.floor((pos[i*3+2]+DE)/(2*DE)*TO);for(let b=0;b<2;b++)for(let a=0;a<2;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=TO||Y>=TO)continue;const q=Y*TO+X;if(pos[i*3+1]>=zb[q]){zb[q]=pos[i*3+1];im.data[q*4]=col[i*3];im.data[q*4+1]=col[i*3+1];im.data[q*4+2]=col[i*3+2];im.data[q*4+3]=255}}}
  for(let q=0;q<TO*TO;q++)if(!im.data[q*4+3]){im.data[q*4]=66;im.data[q*4+1]=88;im.data[q*4+2]=92;im.data[q*4+3]=255}c.putImageData(im,0,0)}
 const p2=gl.createProgram();gl.attachShader(p2,sh(gl.VERTEX_SHADER,'attribute vec2 s;uniform mat4 m;uniform vec4 z;uniform vec4 o;varying vec2 u,e;void main(){e=s;vec2 c=z.xy+s*z.zw;u=c;vec2 g=(c-.5)*52.;vec2 mi=(z.xy+.5*z.zw-.5)*52.;vec2 d=(g-mi)*o.w;gl_Position=m*vec4(mi.x+d.x*cos(o.z)-d.y*sin(o.z)+o.x,o.y-9.55,mi.y+d.x*sin(o.z)+d.y*cos(o.z),1.);}'));
 gl.attachShader(p2,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 u,e;uniform sampler2D i;uniform float b,al;void main(){vec2 d=min(e,1.-e);float c=step(min(d.x,d.y),.035)*b;gl_FragColor=vec4(mix(texture2D(i,u).rgb,vec3(1.),c),al);}'));
 gl.linkProgram(p2);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,oc);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const u2=x=>gl.getUniformLocation(p2,x),vm=u2('m'),vz=u2('z'),vo=u2('o'),vb=u2('b'),va=u2('al'),ls=gl.getAttribLocation(p2,'s');
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 const CO=6,LI=4,PH=Array.from({length:CO*LI},(_,i)=>{const l=Math.floor(i/CO),c=l%2?CO-1-i%CO:i%CO;return[c/CO,l/LI,(r()-.5)*.5]});
 const drone=document.querySelector('#aeronef'),scene=cv.parentElement;let mode=0,tp=0,ennui=0,libre=!calme;
 let W=1,H=1,k=1,yaw=-.62,site=.2,t=calme?1.2:0,temps=0,prise=null,vit=0;
 const compteur=document.querySelector('#points');
 const peindre=()=>{
  gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  const as=W/H,f=1/Math.tan(.27),D=Math.max(64,76/as),c=Math.cos(yaw),s=Math.sin(yaw),pente=mode?site+(.72-Math.min(site,.72))*(1-doux((tp-7.6)/3.8)):site,C=Math.cos(pente),S=Math.sin(pente),z0=10,z1=200,A=(z1+z0)/(z0-z1),B=2*z1*z0/(z0-z1);
  // projection * recul * site * lacet, en colonnes
  const V=[[c,S*s,-C*s],[0,C,S],[s,-S*c,C*c]],M=new Float32Array(16);
  V.forEach(([x,y,z],i)=>{M[i*4]=x*f/as;M[i*4+1]=y*f;M[i*4+2]=z*A;M[i*4+3]=-z});M[14]=-D*A+B;M[15]=D;
  const lev=(tp-7.6)/4.6;
  if(mode&&lev<.95){
   gl.useProgram(p2);gl.enable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disableVertexAttribArray(at.p);gl.disableVertexAttribArray(at.c);gl.disableVertexAttribArray(at.a);gl.enableVertexAttribArray(ls);gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.vertexAttribPointer(ls,2,gl.FLOAT,false,0,0);gl.uniformMatrix4fv(vm,false,M);
   PH.forEach(([x,y,a],i)=>{const q=doux((tp-.5-i*.235)/.75);if(q<=0)return;const m=.018*(1-doux((tp-6.5)/.7));gl.uniform4f(vz,x-m,y-m,1/CO+2*m,1/LI+2*m);gl.uniform4f(vo,0,(1-q)*19,a*(1-q)+a*.16*(1-doux((tp-6.4)/.8)),.25+.75*q);gl.uniform1f(vb,1-doux((tp-6.4)/.8));gl.uniform1f(va,1-doux((lev-.12)/.6));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)});
   gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.disableVertexAttribArray(ls);gl.useProgram(pr);
  }
  let pn=Math.floor(borne((tp-.5)/.235,-1,PH.length-1));const vol=mode&&tp<7;drone.style.opacity=vol?borne(tp*3,0,1)*borne((6.9-tp)*2,0,1):0;
  if(vol){const w=borne((tp-.5)/.235,0,PH.length-1),i=Math.floor(w),A=PH[i],B=PH[Math.min(i+1,PH.length-1)],h=w-i,X=((A[0]+(B[0]-A[0])*h)+.5/CO-.5)*52+Math.max(0,tp-6.2)*50,Z=((A[1]+(B[1]-A[1])*h)+.5/LI-.5)*52,Y=11.5+Math.sin(tp*5)*.25,q=[0,1,3].map(n=>M[n]*X+M[4+n]*Y+M[8+n]*Z+M[12+n]);drone.style.transform='translate('+(cv.offsetLeft+(q[0]/q[2]*.5+.5)*W-34)+'px,'+(cv.offsetTop+(.5-q[1]/q[2]*.5)*H-22)+'px) scale('+borne(62/q[2]*W/760,.55,1.5)+')'}
  for(const[n,b,s,ty,no]of at.t){gl.enableVertexAttribArray(n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(n,s,ty,no,0,0)}
  gl.uniformMatrix4fv(um,false,M);gl.uniform1f(umo,mode);gl.uniform1f(ut,mode?lev*1.1:t);gl.uniform1f(uk,k*H*(petit?.32:.235));if(!mode||lev>0)gl.drawArrays(gl.POINTS,0,actifs);
  const fait=borne((t-.08)/.9,0,1);if(mode&&lev<=0)compteur.textContent=tp>6.7?T('Orthophoto assemblée','Orthophoto complete'):T('Photo ','Photo ')+Math.max(0,pn+1)+T(' sur ',' of ')+PH.length;else compteur.textContent=nombre(Math.round(actifs*(mode?doux(lev):doux(fait))/100)*100)+' '+T('points','points');
 };
 const image=dt=>{
  lent=dt>.038?lent+1:Math.max(0,lent-1);if(lent>14&&actifs>60000){actifs=Math.round(actifs*.65/1000)*1000;lent=0}
  if(!calme){if(mode)tp=Math.min(14,tp+dt);else t=Math.min(1.25,t+dt/5.6);if(libre&&!mode&&t>=1.25&&(ennui+=dt)>4.5){libre=false;choisir(1)}temps+=dt}
  if(!prise){vit*=Math.exp(-dt*2.5);yaw+=vit*dt+(calme?0:.075*dt)}
  peindre();return !calme||Math.abs(vit)>.01||!!prise;
 };
 const choix=document.querySelector('#modes');
 function choisir(m){mode=m;tp=calme?14:0;t=calme?1.2:0;ennui=0;choix.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===m));}
 choix.onclick=e=>{const b=e.target.closest('button');if(!b)return;libre=false;choisir(+b.dataset.m);peindre();lancer()};
 const lancer=veille(cv,image,.25);
 new ResizeObserver(()=>{k=Math.min(devicePixelRatio||1,petit?2:1.75);[W,H]=ajuste(cv,k);peindre()}).observe(cv);
 cv.addEventListener('pointerdown',e=>{libre=false;prise=[e.clientX,e.clientY,yaw,site,performance.now()];vit=0;cv.setPointerCapture(e.pointerId);lancer()});
 cv.addEventListener('pointermove',e=>{if(!prise)return;const y=prise[2]-(e.clientX-prise[0])*.007,n=performance.now();vit=borne((y-yaw)/Math.max(.008,(n-prise[4])/1000),-3,3);prise[4]=n;yaw=y;if(e.pointerType==='mouse')site=borne(prise[3]+(e.clientY-prise[1])*.004,.03,.9);if(calme)peindre()});
 for(const e of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(e,()=>{prise=null});
 const b=document.querySelector('#rebatir');if(calme)b.hidden=true;b.onclick=()=>{t=tp=ennui=0;lancer()};
 cv.addEventListener('webglcontextlost',()=>{cv.closest('.scene').hidden=true});
}

/* ---------- 2. Flux de données ---------- */
const AQUA='#dae1d6',OR='#e3b28f',CLAIR='#f2f3ee',GRIS='#a2b6a8',FOND='#1b4236',BRUT='#b46f46';
function rond(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function cylindre(g,x,y,w,h,plein,c){
 const e=w*.17;g.lineWidth=2;
 g.fillStyle='#1f483c';g.beginPath();g.moveTo(x-w/2,y-h/2);g.lineTo(x-w/2,y+h/2);g.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);g.lineTo(x+w/2,y-h/2);g.fill();
 if(plein>.005){const t=y+h/2-h*plein;g.fillStyle=c;g.globalAlpha=.78;g.beginPath();g.moveTo(x-w/2,t);g.lineTo(x-w/2,y+h/2);g.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);g.lineTo(x+w/2,t);g.ellipse(x,t,w/2,e,0,0,Math.PI,false);g.fill();g.globalAlpha=1;g.fillStyle=c;g.beginPath();g.ellipse(x,t,w/2,e,0,0,7);g.fill()}
 g.strokeStyle=c;g.beginPath();g.ellipse(x,y-h/2,w/2,e,0,0,7);g.moveTo(x-w/2,y-h/2);g.lineTo(x-w/2,y+h/2);g.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);g.lineTo(x+w/2,y-h/2);g.stroke();
}
const police=(g,t,m)=>{g.font=(m?'400 ':'700 ')+t+'px '+('DMSans,Arial,sans-serif')};
function migration(g,W,H,s){
 const D=9,p=s%(D+2.4),f=borne(p/D,0,1),cy=H*.45,w=Math.min(92,W*.23),h=H*.4,mg=W>340?26:14,x0=w/2+mg,x1=W-w/2-mg;
 const vague=Math.min(2,Math.floor(f*3)),dans=f*3-vague;
 const recu=(vague+borne((dans-.18)/.82,0,1))/3;
 for(let i=0;i<3;i++){
  const y=cy-h*.42+i*h*.42,on=i===vague&&f<1,a=x0+w/2+8,b=x1-w/2-8,X=q=>a+(b-a)*q,Y=q=>y-Math.sin(q*Math.PI)*14*(1-i);
  g.strokeStyle=on||i<vague||f>=1?AQUA:'#2f5f4e';g.globalAlpha=on?.9:.5;g.lineWidth=1.5;g.setLineDash([3,5]);g.beginPath();for(let q=0;q<=1.001;q+=.05)g.lineTo(X(q),Y(q));g.stroke();g.setLineDash([]);g.globalAlpha=1;
  if(on)for(let k=0;k<11;k++){const q=dans*1.55-k*.052;if(q<0||q>1)continue;const x=X(q),yy=Y(q);g.fillStyle=q<.5?BRUT:AQUA;const e=5.5;g.beginPath();if(k%3===0)g.rect(x-e/1.2,yy-e/1.2,e*1.7,e*1.7);else if(k%3===1)g.arc(x,yy,e*.85,0,7);else{g.moveTo(x,yy-e);g.lineTo(x+e,yy+e*.8);g.lineTo(x-e,yy+e*.8);g.closePath()}g.fill()}
 }
 cylindre(g,x0,cy,w,h,.92,BRUT);cylindre(g,x1,cy,w,h,recu*.92,AQUA);
 g.textAlign='center';g.fillStyle=CLAIR;police(g,15);g.fillText('Oracle',x0,cy+h/2+w*.17+24);g.fillText('PostgreSQL',x1,cy+h/2+w*.17+24);g.fillText('PostGIS',x1,cy+h/2+w*.17+43);
 police(g,13,1);g.fillStyle=f>=1?AQUA:GRIS;g.fillText(f>=1?T('3 vagues sur 3','3 waves of 3'):T('Vague ','Wave ')+(vague+1)+T(' sur 3',' of 3'),W/2,cy+h/2+w*.17+24);
 police(g,Math.min(17,W*.047));g.fillStyle=CLAIR;g.fillText(nombre(3104*recu)+' '+T('objets','objects'),W/2,cy+h/2+w*.17+47);
}
const CODE=['import arcpy','',['for point in reseau:','for point in network:'],['  z = mnt.altitude(point)','  z = dem.elevation(point)'],['  point.z = z','  point.z = z']];
function python(g,W,H,s){
 const p=s%10,hc=Math.min(128,H*.47),m=6;
 g.fillStyle='#173d32';rond(g,m,6,W-2*m,hc,9);g.fill();g.strokeStyle='#2f5f4e';g.lineWidth=1;g.stroke();
 for(let i=0;i<3;i++){g.fillStyle=['#e68d68','#e3b28f','#dae1d6'][i];g.beginPath();g.arc(m+16+i*13,20,3.6,0,7);g.fill()}
 const ta=Math.min(13.5,(W-40)/27/.61);police(g,ta,1);g.textAlign='left';let lu=borne(p/2.6,0,1)*78;
 const lh=(hc-38)/5,passe=borne((p-2.8)/5,0,1),n=14,act=passe>0&&passe<1?3+(Math.floor(passe*n*2)%2):-1;
 CODE.forEach((l,i)=>{const x=typeof l==='string'?l:T(l[0],l[1]),y=44+i*lh;if(i===act){g.fillStyle='#e3b28f22';g.fillRect(m+1,y-lh*.72,W-2*m-2,lh)}const vu=x.slice(0,Math.max(0,Math.floor(lu)));lu-=x.length;g.fillStyle=i===act?OR:i===0?AQUA:CLAIR;g.fillText(vu,m+16,y)});
 // les points bruts rejoignent le profil du terrain
 const yb=H-22,ha=H-hc-62,Z=q=>.5+.3*Math.sin(q*5.2+.6)+.17*Math.sin(q*11),X=i=>26+(W-52)*i/(n-1),Yt=i=>yb-ha*borne(Z(i/(n-1)),.05,1);
 g.fillStyle='#285546';g.beginPath();g.moveTo(X(0),yb+8);for(let q=0;q<=n-1;q+=.25)g.lineTo(X(q),Yt(q));g.lineTo(X(n-1),yb+8);g.fill();
 const c=passe*n;g.strokeStyle=AQUA;g.lineWidth=2;g.beginPath();for(let q=0;q<=Math.min(n-1,c-.5);q+=.1)g.lineTo(X(q),Yt(q));g.stroke();
 for(let i=0;i<n;i++){const e=doux(borne(c-i,0,1)),b=yb-ha*(.35+.75*((i*.618)%1)),y=b+(Yt(i)-b)*e;if(c>i&&c<i+1){g.strokeStyle=OR;g.lineWidth=1.3;g.beginPath();g.moveTo(X(i),hc+8);g.lineTo(X(i),y);g.stroke();police(g,12.5,1);g.fillStyle=OR;g.textAlign=i>n/2?'right':'left';g.fillText('z = '+nombre(180+240*Z(i/(n-1)))+' m',X(i)+(i>n/2?-9:9),hc+24)}
  g.fillStyle=e>=1?AQUA:e>0?OR:BRUT;g.beginPath();g.arc(X(i),y,4.6,0,7);g.fill()}
}
function automate(g,W,H,s){
 const cx=W/2,cy=H*.5,R=Math.min(H*.335,W*.31),tour=6,q=(s%tour)/tour,noms=[T('Données','Data'),T('Contrôle','Checks'),T('Carte','Map'),T('Rapport','Report')];
 g.lineWidth=2;g.strokeStyle='#2f5f4e';g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
 const an=-Math.PI/2+q*2*Math.PI;for(let i=0;i<26;i++){g.globalAlpha=(1-i/26)*.9;g.strokeStyle=OR;g.lineWidth=3;g.beginPath();g.arc(cx,cy,R,an-(i+1)*.035,an-i*.035);g.stroke()}g.globalAlpha=1;
 g.fillStyle=OR;g.beginPath();g.arc(cx+Math.cos(an)*R,cy+Math.sin(an)*R,6,0,7);g.fill();
 for(let i=0;i<4;i++){
  const a=-Math.PI/2+i*Math.PI/2,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R,d=((q*4-i)%4+4)%4,on=Math.max(0,1-d/1.1),b=25+on*3;
  g.fillStyle=FOND;g.beginPath();g.arc(x,y,b+4,0,7);g.fill();g.fillStyle=on>0?'#44705e':'#224c3f';g.strokeStyle=on>.02?OR:AQUA;g.lineWidth=2;g.beginPath();g.arc(x,y,b,0,7);g.fill();g.stroke();
  g.save();g.translate(x,y);g.strokeStyle=CLAIR;g.lineWidth=2;g.lineJoin=g.lineCap='round';g.beginPath();
  if(i===0){g.ellipse(0,-7,9,3.4,0,0,7);g.moveTo(-9,-7);g.lineTo(-9,7);g.ellipse(0,7,9,3.4,0,Math.PI,0,true);g.lineTo(9,-7);g.moveTo(-9,0);g.ellipse(0,0,9,3.4,0,Math.PI,0,true)}
  if(i===1){g.moveTo(-9,1);g.lineTo(-3,7);g.lineTo(9,-6)}
  if(i===2){g.moveTo(-11,-6);g.lineTo(-4,-9);g.lineTo(4,-6);g.lineTo(11,-9);g.lineTo(11,6);g.lineTo(4,9);g.lineTo(-4,6);g.lineTo(-11,9);g.closePath();g.moveTo(-4,-9);g.lineTo(-4,6);g.moveTo(4,-6);g.lineTo(4,9)}
  if(i===3){g.rect(-8,-10,16,20);g.moveTo(-4,4);g.lineTo(-4,6);g.moveTo(0,-1);g.lineTo(0,6);g.moveTo(4,-5);g.lineTo(4,6)}
  g.stroke();g.restore();
  police(g,14);g.fillStyle=on>.1?OR:CLAIR;g.textAlign='center';g.fillText(noms[i],x,i===2?y-38:y+46);
 }
}
function flux(){
 const f={migration,python,automate};
 document.querySelectorAll('[data-flux]').forEach(cv=>{
  const g=cv.getContext('2d'),dessin=f[cv.dataset.flux];let W=1,H=1,k=1,s=calme?{migration:9.5,python:9,automate:3.2}[cv.dataset.flux]:0;
  const peindre=()=>{g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);dessin(g,W,H,s)};
  new ResizeObserver(()=>{k=Math.min(devicePixelRatio||1,2);[W,H]=ajuste(cv,k);peindre()}).observe(cv);
  document.fonts?.ready.then(peindre);
  if(calme)new MutationObserver(peindre).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  else veille(cv,dt=>{s+=dt;peindre()},.3);
 });
}

/* ---------- 3. Globe du parcours ---------- */
const R=Math.PI/180,vec=(lo,la)=>[Math.cos(la*R)*Math.sin(lo*R),Math.sin(la*R),Math.cos(la*R)*Math.cos(lo*R)];
let terre=[],chargement;
const chargerTerre=()=>chargement??=new Promise(ok=>{const s=document.createElement('script');s.src='fond.js';s.onload=()=>{preparerRelief();
 terre=LAND.features.map(f=>{const an=f.geometry.coordinates.flat().map(a=>a.map(c=>vec(c[0],c[1]))),c=[0,0,0];an.forEach(a=>a.forEach(v=>v.forEach((x,i)=>c[i]+=x)));const l=Math.hypot(...c)||1,ce=c.map(x=>x/l);let ra=0;an.forEach(a=>a.forEach(v=>ra=Math.max(ra,Math.hypot(v[0]-ce[0],v[1]-ce[1],v[2]-ce[2]))));return{n:f.properties.n,anneaux:an,centre:ce,rayon:ra}});relief.pret.then(ok)};document.head.append(s)});
/* Relief réel drapé sur la sphère. Sans WebGL 2, le globe garde ses aplats. */
let relief=null;
const TUILES=[['monde'],['ci',"Côte d'Ivoire",-8.8,4.2,-2.3,10.9],['tunisie','Tunisia',7.3,30,11.8,37.7],['france','France',-5.4,41.2,9.8,51.3]];
const merc=l=>Math.log(Math.tan(Math.PI/4+l*R/2));
function preparerRelief(){
 if(relief)return relief.pret;const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{premultipliedAlpha:true,preserveDrawingBuffer:true});relief={cv,gl,ok:false};
 if(!gl)return relief.pret=Promise.resolve();
 const sh=(t,c)=>{const q=gl.createShader(t);gl.shaderSource(q,'#version 300 es\nprecision highp float;'+c);gl.compileShader(q);return q},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2[](vec2(-1,-1),vec2(3,-1),vec2(-1,3))[gl_VertexID],0,1);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`uniform vec2 c;uniform float r,lo,la,h;uniform vec3 f;uniform vec4 b[3];uniform sampler2D t0,t1,t2,t3;out vec4 o;const float PI=3.14159265;
 void main(){vec2 q=vec2(gl_FragCoord.x,h-gl_FragCoord.y)-c;q=vec2(q.x,-q.y)/r;float d=dot(q,q);if(d>1.){o=vec4(0);return;}
 float w=sqrt(1.-d),y=q.y*cos(la)+w*sin(la),n=w*cos(la)-q.y*sin(la),L=lo+atan(q.x,n),A=asin(clamp(y,-1.,1.)),m=log(tan(PI/4.+A/2.));L=mod(L+PI,2.*PI)-PI;
 vec2 g=vec2(L/(2.*PI)+.5,.5-A/PI);vec3 k=textureLod(t0,g,max(0.,log2(3072./(2.*PI*r)))).rgb;
 vec2 u;vec4 e;
 u=vec2((L-b[0].x)/(b[0].z-b[0].x),(b[0].w-m)/(b[0].w-b[0].y));if(u==clamp(u,0.,1.)){e=textureLod(t1,u,max(0.,log2(1183./6.5/(r*.01745))));k=mix(k,e.rgb,e.a*f.x);}
 u=vec2((L-b[1].x)/(b[1].z-b[1].x),(b[1].w-m)/(b[1].w-b[1].y));if(u==clamp(u,0.,1.)){e=textureLod(t2,u,max(0.,log2(819./4.5/(r*.01745))));k=mix(k,e.rgb,e.a*f.y);}
 u=vec2((L-b[2].x)/(b[2].z-b[2].x),(b[2].w-m)/(b[2].w-b[2].y));if(u==clamp(u,0.,1.)){e=textureLod(t3,u,max(0.,log2(2000./15.2/(r*.01745))));k=mix(k,e.rgb,e.a*f.z);}
 float s=.62+.38*smoothstep(0.,.75,w)+.06*dot(vec3(q,w),normalize(vec3(-.5,.6,.6)));k*=min(s,1.06);float a=smoothstep(0.,2./r,1.-sqrt(d));o=vec4(k*a,a);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return relief.pret=Promise.resolve();gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n);
 relief.u={c:U('c'),r:U('r'),lo:U('lo'),la:U('la'),h:U('h'),f:U('f')};gl.uniform4fv(U('b'),TUILES.slice(1).flatMap(t=>[t[2]*R,merc(t[3]),t[4]*R,merc(t[5])]));
 return relief.pret=Promise.all(TUILES.map((t,i)=>new Promise((ok,non)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,i?gl.CLAMP_TO_EDGE:gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U('t'+i),i);ok()};m.onerror=non;m.src='visuels/cartes/'+t[0]+'.webp'}))).then(()=>{relief.ok=true},()=>{});
}
function draper(g,k,W,H,cx,cy,r,lo,la,vif){
 const{cv,gl,u,ok}=relief||{};if(!ok||gl.isContextLost())return false;const w=Math.round(W*k),h=Math.round(H*k);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
 gl.uniform2f(u.c,cx*k,cy*k);gl.uniform1f(u.r,r*k);gl.uniform1f(u.h,h);gl.uniform1f(u.lo,lo*R);gl.uniform1f(u.la,la*R);gl.uniform3f(u.f,...TUILES.slice(1).map(t=>borne(vif(t[1]),0,1)));gl.drawArrays(gl.TRIANGLES,0,3);g.drawImage(cv,0,0,W,H);return true;
}
function fondGlobe(g,k,W,H,lo,la,z,vif,dx=0){
  const r=Math.min(W,H)*.45*z,cx=W/2+dx,cy=H/2,sl=Math.sin(lo*R),cl=Math.cos(lo*R),sa=Math.sin(la*R),ca=Math.cos(la*R);
  const P=([x,y,w],h=1)=>{const a=x*cl-w*sl,b=x*sl+w*cl;return[cx+a*r*h,cy-(y*ca-b*sa)*r*h,y*sa+b*ca]};
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
  if(z<2.4){const o=g.createRadialGradient(cx,cy,r*.96,cx,cy,r*1.09);o.addColorStop(0,'rgba(61,106,89,.32)');o.addColorStop(1,'rgba(61,106,89,0)');g.fillStyle=o;g.fillRect(0,0,W,H)}
  g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();
  const f=g.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);f.addColorStop(0,'#2f5f4e');f.addColorStop(1,'#1d463a');g.fillStyle=f;g.fillRect(0,0,W,H);const vrai=draper(g,k,W,H,cx,cy,r,lo,la,vif);
  g.strokeStyle=vrai?'#173d3224':'#fbfaf71a';g.lineWidth=1;g.beginPath();const gr=z>2.4?5:15;
  for(let o=-180;o<180;o+=gr){let l=0;for(let a=-75;a<=75;a+=5){const p=P(vec(o,a));if(p[2]>0){l?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);l=1}else l=0}}
  for(let a=-75;a<=75;a+=gr){let l=0;for(let o=-180;o<=180;o+=5){const p=P(vec(o,a));if(p[2]>0){l?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);l=1}else l=0}}g.stroke();
  g.lineJoin='round';
  for(const t of terre){
   const c=P(t.centre);if(c[2]<-.35-t.rayon||(z>2&&Math.hypot(c[0]-cx,c[1]-cy)>W*.75+r*t.rayon))continue;
   g.beginPath();for(const an of t.anneaux){let vu=0;const pts=[];for(const v of an){const p=P(v);if(p[2]<0){const d=Math.hypot(p[0]-cx,p[1]-cy)||1;p[0]=cx+(p[0]-cx)/d*r*1.01;p[1]=cy+(p[1]-cy)/d*r*1.01}else vu=1;pts.push(p)}if(!vu)continue;pts.forEach((p,j)=>j?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}
   const e=vif(t.n);
   if(vrai){g.strokeStyle='#5f7c6b';g.lineWidth=.7;g.stroke();if(e>.01){g.globalAlpha=e;g.strokeStyle='#8f5433';g.lineWidth=1.5;g.stroke();g.globalAlpha=1}continue}
   g.fillStyle='#58806e';g.fill();if(e>.01){g.globalAlpha=e;g.fillStyle='#dde3d8';g.fill();g.globalAlpha=1}g.strokeStyle='#1d463a';g.lineWidth=.8;g.stroke();
  }
  g.restore();g.strokeStyle='#285446';g.lineWidth=1.5;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
  return{P,r,cx,cy};
}
/* longitude et latitude sous un point de l'écran */
function inverse(W,H,{lo,la,z},px,py){const r=Math.min(W,H)*.45*z,a=(px-W/2)/r,u=(H/2-py)/r,q=1-a*a-u*u;if(q<0)return null;const w=Math.sqrt(q),sa=Math.sin(la*R),ca=Math.cos(la*R),y=u*ca+w*sa,b=w*ca-u*sa;return[(((lo+Math.atan2(a,b)/R)+540)%360)-180,Math.asin(borne(y,-1,1))/R]}
const LIEUX=[
 {c:[-4.01,5.35],z:1,pays:"Côte d'Ivoire",n:['Abidjan','Abidjan'],d:['2015 – 2018','2015 – 2018'],x:['Géomaticien et topographe au Cabinet de géomètre expert SOLAM','GIS and surveying technician at SOLAM, licensed land surveying firm'],a:[6]},
 {c:[10.18,36.8],z:1.06,pays:'Tunisia',n:['Tunis','Tunis'],d:['2018 – 2021','2018 – 2021'],x:['Diplôme d’ingénieur à l’ESAT et stage en topographie chez CET','Engineering degree at ESAT and surveying internship at CET'],a:[4,5]},
 {c:[2.17,48.71],z:1.9,pays:'France',n:['Paris-Saclay','Paris-Saclay'],d:['2021 – 2022','2021 – 2022'],x:['Mastère spécialisé SILAT à AgroParisTech, en alternance chez Groupe NAT','Advanced Master’s in GIS (SILAT) at AgroParisTech, work-study at Groupe NAT'],a:[2,3]},
 {c:[2.6,46.7],z:4.6,pays:'France',n:['Missions','Projects'],d:['Depuis 2023','Since 2023'],x:['Paris La Défense, Boulogne-Billancourt, Niort, Valenciennes et Fuveau','Paris La Défense, Boulogne-Billancourt, Niort, Valenciennes and Fuveau'],a:[0,1]}];
['abidjan','tunis','saclay','france'].forEach((v,i)=>LIEUX[i].v=v);
const MISSIONS=[[2.24,48.89,'Paris La Défense',1],[2.24,48.835,'Boulogne-Billancourt',-1],[-.46,46.32,'Niort',1],[3.52,50.36,'Valenciennes',1],[5.54,43.48,'Fuveau',1]];
let vueGlobe=null;
const lonlat=(lo,la)=>{const f=v=>Math.abs(v).toLocaleString(anglais()?'en-GB':'fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});return f(la)+'° '+(la<0?'S':'N')+'  '+f(lo)+'° '+(lo<0?T('O','W'):'E')};
/* Réticule topographique : suit la souris, ou s'affiche au toucher. */
function reticule(cv,lire){
 if(!cv)return;const b=document.createElement('div');b.className='reticule';b.setAttribute('aria-hidden','true');b.innerHTML='<i></i><i></i><b></b><span></span>';
 const p=cv.parentElement;if(getComputedStyle(p).position==='static')p.style.position='relative';p.append(b);cv.classList.add('vise-carte');let fin=0;
 const montrer=e=>{const r=cv.getBoundingClientRect(),q=p.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(x<0||y<0||x>r.width||y>r.height){b.classList.remove('vu');return}
  const l=lire(x,y,r.width,r.height);b.style.cssText='left:'+(r.left-q.left)+'px;top:'+(r.top-q.top)+'px;width:'+r.width+'px;height:'+r.height+'px;--x:'+x+'px;--y:'+y+'px';
  b.lastChild.textContent=l||'';b.classList.toggle('gauche',x>r.width*.5);b.classList.toggle('haut',y>r.height-60);b.classList.add('vu');clearTimeout(fin);if(e.pointerType!=='mouse')fin=setTimeout(()=>b.classList.remove('vu'),2600)};
 cv.addEventListener('pointermove',montrer);cv.addEventListener('pointerdown',montrer);cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')b.classList.remove('vu')});
}
function globe(){
 const zone=document.querySelector('.globe');if(!zone)return;
 const cv=zone.querySelector('canvas'),g=cv.getContext('2d'),pas=zone.querySelector('.etapes'),texte=zone.querySelector('.legende');
 let W=1,H=1,k=1,etape=0,pos=0,joue=!calme,attente=0,pret=false,arcs=[],demande=()=>{};
 const articles=[...document.querySelectorAll('.chronicle article')];
 const pile=zone.querySelector('.pile'),tirage=i=>{if(!pile)return;if(!pile.children.length)pile.innerHTML=LIEUX.map(l=>'<figure class="tirage"><img src="visuels/cartes/lieu-'+l.v+'.webp" width="720" height="600" alt="" loading="lazy"><figcaption></figcaption></figure>').join('');[...pile.children].forEach((f,j)=>{f.classList.toggle('vu',j===i);f.lastChild.textContent=j===3?'France · '+T(...LIEUX[j].d).replace(/^D/,'d').replace(/^S/,'s'):LIEUX[j].n[0]+' · '+(j===2?'2021':LIEUX[j].d[0])})};
 const ecrire=()=>{
  pas.innerHTML=LIEUX.map((l,i)=>'<button type="button" aria-pressed="'+(i===etape)+'" data-i="'+i+'"><b>'+T(...l.n)+'</b><span>'+T(...l.d)+'</span></button>').join('');
  texte.textContent=T(...LIEUX[etape].x);tirage(etape);
 };
 const aller=i=>{etape=i;attente=0;pas.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));texte.textContent=T(...LIEUX[i].x);tirage(i);articles.forEach((a,j)=>a.classList.toggle('ici',LIEUX[i].a.includes(j)));if(calme){pos=i;peindre()}demande()};
 pas.onclick=e=>{const b=e.target.closest('button');if(b){joue=false;aller(+b.dataset.i)}};
 function peindre(){
  const i=Math.min(LIEUX.length-2,Math.floor(pos)),q=doux(pos-i),A=LIEUX[i],B=LIEUX[i+1];
  const lo=A.c[0]+(B.c[0]-A.c[0])*q,la=A.c[1]+(B.c[1]-A.c[1])*q-6/Math.max(1,A.z+(B.z-A.z)*q),z=Math.exp(Math.log(A.z)+(Math.log(B.z)-Math.log(A.z))*q);
  const{P}=fondGlobe(g,k,W,H,lo,la,z,n=>Math.max(n===A.pays?1-q:0,n===B.pays?q:0));vueGlobe={lo,la,z};
  // trajets en arc
  arcs.forEach((ar,j)=>{const m=doux(borne(pos-j,0,1));if(m<=0)return;g.strokeStyle='#b46f46';g.lineWidth=3.2;g.lineCap='round';g.shadowColor='#fffefa';g.shadowBlur=5*k;g.beginPath();let fin;ar.forEach((v,n)=>{const h=n/(ar.length-1);if(h>m)return;const p=P(v,1+Math.sin(h*Math.PI)*.09);n?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);fin=p});g.globalAlpha=z>3?.55:1;g.stroke();g.globalAlpha=1;g.shadowBlur=0;if(m<1&&fin){g.fillStyle='#fbfaf7';g.beginPath();g.arc(fin[0],fin[1],5,0,7);g.fill()}});
  const fm=borne((pos-2.55)/.45,0,1);
  const marque=(lo,la,nom,fort,sens,al)=>{const p=P(vec(lo,la));al*=borne((H-26-p[1])/18,0,1);if(p[2]<.05||al<=0)return;g.globalAlpha=al;g.fillStyle=fort?'#b46f46':'#173d32';g.strokeStyle='#fffefa';g.lineWidth=2.5;g.beginPath();g.arc(p[0],p[1],fort?7:5,0,7);g.fill();g.stroke();
   police(g,W<420?13.5:15);const w=g.measureText(nom).width+16,x=sens<0?p[0]-w-12:p[0]+12,y=p[1]-13+(sens<0?10:-4);g.fillStyle='#173d32dd';rond(g,borne(x,4,W-w-4),y,w,26,6);g.fill();g.fillStyle='#fbfaf7';g.textAlign='left';g.fillText(nom,borne(x,4,W-w-4)+8,y+18);g.globalAlpha=1};
  LIEUX.slice(0,3).forEach((l,j)=>marque(...l.c,l.n[0],j===Math.round(pos),1,Math.min(j<=pos+.3?1:.0,1-fm)));
  MISSIONS.forEach(m=>marque(m[0],m[1],m[2],1,m[3],fm));
 }
 const image=dt=>{
  if(!pret)return;const e=etape-pos;
  if(Math.abs(e)>.0005){pos+=Math.sign(e)*Math.min(Math.abs(e),dt/(Math.abs(e)>1?.75:1.9))}
  else{pos=etape;if(joue&&(attente+=dt)>1.9){if(etape<LIEUX.length-1)aller(etape+1);else joue=false}else if(!joue){peindre();return false}}
  peindre();
 };
 const charger=()=>{
  chargerTerre().then(()=>{
   arcs=[0,1].map(i=>{const a=vec(...LIEUX[i].c),b=vec(...LIEUX[i+1].c),w=Math.acos(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]);return Array.from({length:49},(_,n)=>{const t=n/48;return a.map((v,j)=>(Math.sin((1-t)*w)*v+Math.sin(t*w)*b[j])/Math.sin(w))})});
   pret=true;if(calme)pos=etape;peindre();demande();
  });
 };
 new ResizeObserver(()=>{k=Math.min(devicePixelRatio||1,2);[W,H]=ajuste(cv,k);if(pret)peindre()}).observe(cv);
 new MutationObserver(()=>{ecrire();if(pret)peindre()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 ecrire();aller(calme?3:0);demande=veille(cv,image,.35);
 const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){io.disconnect();charger()}},{rootMargin:'900px'});io.observe(zone);
}
/* Chaque scène se prépare juste avant d'arriver à l'écran. */
const preparer=(q,f)=>{const z=document.querySelector(q);if(!z)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();f()}},{rootMargin:'700px'});o.observe(z)};
preparer('#nuage',batiment);flux();globe();
window.Scenes={calme,anglais,T,borne,doux,nombre,veille,ajuste,police,rond,chargerTerre,fondGlobe,inverse,preparer,reticule,lonlat};
reticule(document.querySelector('.globe canvas'),(x,y,W,H)=>{const c=vueGlobe&&inverse(W,H,vueGlobe,x,y);return c&&lonlat(...c)});
})();
