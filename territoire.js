'use strict';
/* Deux scènes : analyse multicritère (AGILE) et descente de l'espace jusqu'aux réseaux enterrés. */
(()=>{
const{calme,anglais,T,borne,doux,nombre,veille,ajuste,police,rond,chargerTerre,fondGlobe,inverse,preparer,reticule,lonlat}=window.Scenes;
const hasard=g=>()=>(g=(g*48271)%2147483647)/2147483647;
const mel=(a,b,t)=>a+(b-a)*t;
const langue=f=>new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

/* ---------- Analyse multicritère ---------- */
const CRITERES=[
 {n:['Terrains de l’État','State-owned land'],s:['Fichiers fonciers du Cerema','Cerema land files'],c:'#6b8f7d',ko:['hors foncier de l’État','not state-owned']},
 {n:['Hors zones bâties','Away from buildings'],s:['BD TOPO de l’IGN','IGN BD TOPO'],c:'#e68d68',ko:['proche du bâti','near buildings']},
 {n:['Hors espaces protégés','Outside protected areas'],s:['Flux WFS INPN','INPN WFS service'],c:'#89c5a2',ko:['espace protégé','protected area']},
 {n:['Hors zones à risque','Outside risk areas'],s:['Géorisques','Géorisques'],c:'#aebfb1',ko:['zone à risque','risk area']},
 {n:['Près du réseau électrique','Close to the power grid'],s:['Réseaux d’énergie RTE','RTE energy networks'],c:'#e3b28f',ko:['trop loin du réseau','too far from the grid']}];
function analyse(){
 const cv=document.querySelector('#criteres');if(!cv)return;
 const g=cv.getContext('2d'),r=hasard(77),NX=15,NY=10,LX=1500,LY=1000;let W=1,H=1,k=1;
 const actif=[0,0,0,0,0],force=[0,0,0,0,0];let km=4,auto=!calme,horloge=0,tour=0;
 const S=[];for(let j=0;j<=NY;j++){S.push([]);for(let i=0;i<=NX;i++)S[j].push([i*100+(i%NX?(r()-.5)*46:0),j*100+(j%NY?(r()-.5)*44:0)])}
 const riv=x=>640+130*Math.sin(x/260+.5)+50*Math.sin(x/110),ligne=[[-20,330],[260,250],[560,330],[850,210],[1160,300],[1520,190]];
 const village=[1130,690],bois=[[250,800,205,130],[690,80,190,105]];
 const dl=(x,y)=>{let m=1e9;for(let i=1;i<ligne.length;i++){const[a,b]=ligne[i-1],[c,d]=ligne[i],t=borne(((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2),0,1);m=Math.min(m,Math.hypot(x-a-t*(c-a),y-b-t*(d-b)))}return m};
 const P=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){
  const q=[S[j][i],S[j][i+1],S[j+1][i+1],S[j+1][i]],x=q.reduce((a,p)=>a+p[0],0)/4,y=q.reduce((a,p)=>a+p[1],0)/4;let s=0;q.forEach((p,n)=>{const o=q[(n+1)%4];s+=p[0]*o[1]-o[0]*p[1]});
  P.push({q,x,y,ha:Math.abs(s)/2/10000*13,teinte:['#2f5f4e','#3e6b59','#2c5a4a','#436f5e','#2f5f4e'][Math.floor(r()*5)],ok:[r()<.46&&x>290&&x<1210,Math.hypot(x-village[0],y-village[1])>190,!bois.some(([a,b,c,d])=>((x-a)/c)**2+((y-b)/d)**2<1.15),Math.abs(y-riv(x))>85],d:dl(x,y)/42,v:1,or:0})}
 P.forEach((p,i)=>p.id=i+1);
 const maisons=Array.from({length:46},()=>{const a=r()*6.283,d=Math.sqrt(r())*125;return[village[0]+Math.cos(a)*d,village[1]+Math.sin(a)*d*.8,13+r()*13,10+r()*9,r()*1.5]});
 const arbres=bois.flatMap(([a,b,c,d])=>Array.from({length:85},()=>{const t=r()*6.283,q=Math.sqrt(r());return[a+Math.cos(t)*c*q*.9,b+Math.sin(t)*d*q*.9,9+r()*9]}));
 const bon=(p,i)=>i<4?p.ok[i]:p.d<=km;
 let garde=[],top=[];
 const liste=document.querySelector('#listeCriteres'),res=document.querySelector('#resultat'),rang=document.querySelector('#classement'),cur=document.querySelector('#distance'),val=document.querySelector('#valeur');
 const calcul=()=>{
  garde=P.filter(p=>actif.every((a,i)=>!a||bon(p,i)));
  P.forEach(p=>p.s=100-p.d*7+Math.min(15,p.ha));top=garde.length<P.length?[...garde].sort((a,b)=>b.s-a.s).slice(0,3):[];
  const n=garde.length;res.innerHTML='<strong>'+n+'</strong> '+(n>1?T('terrains retenus sur ','plots kept out of '):T('terrain retenu sur ','plot kept out of '))+P.length;
  rang.innerHTML=top.map((p,i)=>'<li><b>'+(i+1)+'</b><span>'+T('Terrain ','Plot ')+String(p.id).padStart(3,'0')+'</span><em>'+nombre(p.ha)+' ha · '+p.d.toLocaleString(anglais()?'en-GB':'fr-FR',{maximumFractionDigits:1,minimumFractionDigits:1})+T(' km du réseau',' km from the grid')+'</em></li>').join('')||'<li class="vide">'+T('Activez un critère pour filtrer les terrains.','Turn on a criterion to filter the plots.')+'</li>';
  liste.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',!!actif[i]));val.textContent=km+' km';cur.disabled=!actif[4];
 };
 const ecrire=()=>{liste.innerHTML=CRITERES.map((c,i)=>'<button type="button" data-i="'+i+'" style="--c:'+c.c+'"><i></i><span><b>'+T(...c.n)+'</b><small>'+T(...c.s)+'</small></span></button>').join('');cur.setAttribute('aria-label',T('Distance maximale au réseau électrique','Maximum distance to the power grid'));calcul()};
 const courbe=pts=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
 const eau=[];for(let x=-20;x<=1520;x+=20)eau.push([x,riv(x)]);
 const peindre=()=>{
  const e=Math.max(W/LX,H/LY),ox=(W-LX*e)/2,oy=(H-LY*e)/2;g.setTransform(k*e,0,0,k*e,k*ox,k*oy);g.clearRect(-900,-900,4000,4000);
  g.lineJoin=g.lineCap='round';
  for(const p of P){g.fillStyle=p.teinte;g.strokeStyle='#1d4539';g.lineWidth=2.5;courbe(p.q);g.closePath();g.fill();g.stroke()}
  g.strokeStyle='#749684';g.lineWidth=15;courbe(eau);g.stroke();
  for(const[x,y,q]of arbres){g.fillStyle='#255042';g.beginPath();g.arc(x,y,q,0,7);g.fill()}
  for(const[x,y,a,b,t]of maisons){g.save();g.translate(x,y);g.rotate(t);g.fillStyle='#d0dacc';g.fillRect(-a/2,-b/2,a,b);g.restore()}
  // couches de critères
  const f=force;
  if(f[3]>.01){g.globalAlpha=.36*f[3];g.strokeStyle='#aebfb1';g.lineWidth=170*f[3];g.lineCap='butt';courbe(eau);g.stroke();g.lineCap='round'}
  if(f[2]>.01)for(const[a,b,c,d]of bois){g.globalAlpha=.4*f[2];g.fillStyle='#89c5a2';g.beginPath();g.ellipse(a,b,c*1.07*f[2],d*1.07*f[2],0,0,7);g.fill();g.globalAlpha=f[2];g.strokeStyle='#abdfc1';g.lineWidth=3;g.setLineDash([10,8]);g.stroke();g.setLineDash([])}
  if(f[1]>.01){g.globalAlpha=.33*f[1];g.fillStyle='#e68d68';g.beginPath();g.arc(...village,190*f[1],0,7);g.fill();g.globalAlpha=f[1];g.strokeStyle='#d69c75';g.lineWidth=3;g.stroke()}
  if(f[4]>.01){g.globalAlpha=.2*f[4];g.strokeStyle='#e3b28f';g.lineWidth=km*84*f[4];g.lineCap='butt';courbe(ligne);g.stroke();g.lineCap='round'}
  g.globalAlpha=.55+.45*f[4];g.strokeStyle='#e3b28f';g.lineWidth=4;courbe(ligne);g.stroke();for(const[x,y]of ligne){g.fillStyle='#1d4539';g.fillRect(x-9,y-9,18,18);g.strokeRect(x-9,y-9,18,18)}
  g.globalAlpha=1;
  // terrains écartés et retenus
  for(const p of P){
   if(p.v<.99){g.globalAlpha=(1-p.v)*.7;g.fillStyle='#193f34';courbe(p.q);g.closePath();g.fill()}
   const filtre=Math.max(...f),a=p.v*filtre;if(a>.02){g.globalAlpha=a*.42;g.fillStyle='#dae1d6';courbe(p.q);g.closePath();g.fill();g.globalAlpha=a;g.strokeStyle='#f2f3ee';g.lineWidth=3.5;g.stroke()}
   if(p.or>.02){g.globalAlpha=p.or*.8;g.fillStyle='#e3b08d';courbe(p.q);g.closePath();g.fill();g.globalAlpha=p.or;g.strokeStyle='#f3f3ee';g.lineWidth=5;g.stroke()}
  }
  g.globalAlpha=1;const u=1/e;
  top.forEach((p,i)=>{if(p.or<.3)return;g.globalAlpha=p.or;g.fillStyle='#173d32';g.beginPath();g.arc(p.x,p.y,15*u,0,7);g.fill();g.fillStyle='#e3b08d';g.textAlign='center';police(g,17*u);g.fillText(i+1,p.x,p.y+6*u)});g.globalAlpha=1;
 };
 const image=dt=>{
  if(auto){horloge+=dt;const n=Math.floor((horloge-.9)/1.25);if(n>=tour&&tour<5){actif[tour++]=1;calcul()}if(tour>=5)auto=false}
  let bouge=auto;const v=Math.min(1,dt*4.2);
  force.forEach((x,i)=>{const d=actif[i]-x;if(Math.abs(d)>.004){force[i]+=d*v;bouge=true}else force[i]=actif[i]});
  for(const p of P){const a=garde.includes(p)?1:0,b=top.includes(p)&&!auto?1:0;if(Math.abs(a-p.v)>.004){p.v+=(a-p.v)*v;bouge=true}else p.v=a;if(Math.abs(b-p.or)>.004){p.or+=(b-p.or)*v;bouge=true}else p.or=b}
  peindre();return bouge;
 };
 const fige=()=>{force.forEach((_,i)=>force[i]=actif[i]);P.forEach(p=>{p.v=+garde.includes(p);p.or=+top.includes(p)});peindre()};
 if(calme)actif.fill(1);
 ecrire();langue(()=>{ecrire();peindre()});
 const relance=veille(cv,image,.3),rafraichir=()=>{calcul();calme?fige():relance()};
 liste.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(auto){auto=false}const i=+b.dataset.i;actif[i]=actif[i]?0:1;rafraichir()};
 cur.oninput=()=>{auto=false;km=+cur.value;rafraichir()};
 new ResizeObserver(()=>{k=Math.min(devicePixelRatio||1,2);[W,H]=ajuste(cv,k);calme?fige():peindre()}).observe(cv);
 reticule(cv,(x,y)=>{const e=Math.max(W/LX,H/LY),X=(x-(W-LX*e)/2)/e,Y=(y-(H-LY*e)/2)/e;const p=P.find(({q})=>{let d=false;for(let i=0,j=3;i<4;j=i++)if((q[i][1]>Y)!==(q[j][1]>Y)&&X<(q[j][0]-q[i][0])*(Y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])d=!d;return d});if(!p)return'';const i=actif.findIndex((a,n)=>a&&!bon(p,n));return T('Terrain ','Plot ')+String(p.id).padStart(3,'0')+' · '+nombre(p.ha)+' ha'+(i>=0?' · '+T(...CRITERES[i].ko):actif.some(Boolean)?' · '+T('retenu','kept'):'')});
}

/* ---------- De l'espace aux réseaux ---------- */
const DUREES=[7,6.5,7.5,7.5],DEBUT=[0,7,13.5,21],FIN=28.5;
const ETAPES=[
 {n:['De l’espace à la parcelle','From space to the plot'],x:['On part de la Terre pour arriver sur un quartier.','Starting from Earth, down to a neighbourhood.']},
 {n:['Dessin cadastral','Cadastral drawing'],x:['Les limites se dessinent, puis les informations foncières s’affichent.','Boundaries are drawn, then land records appear.']},
 {n:['Jumeau numérique','Digital twin'],x:['Voiries, bâtiments et arbres se construisent en 3D.','Roads, buildings and trees are built in 3D.']},
 {n:['Radiographie du sol','Below the ground'],x:['Le sol devient transparent et montre l’eau, le gaz et l’électricité.','The ground turns transparent to show water, gas and electricity.']}];
function territoire(){
 const zone=document.querySelector('#territoire'),cv=zone.querySelector('.ville'),ciel=zone.querySelector('.ciel'),gl=cv.getContext('webgl',{alpha:false,antialias:true}),c2=ciel.getContext('2d');
 if(!gl){zone.hidden=true;return}
 const fiche=zone.querySelector('.fiche'),legende=zone.querySelector('.reseaux'),boutons=zone.querySelector('.etapes'),texte=zone.querySelector('.legende');
 const r=hasard(2027),lots={};
 const lot=n=>lots[n]??={p:[],c:[],d:[]};
 const som=(L,p,c,d,q)=>{L.p.push(...p);L.c.push(...c.map(v=>borne(v,0,255)));L.d.push(d,q)};
 const tri=(L,a,b,c,co,d=[0,0,0],q=0)=>{som(L,a,co,d[0],q);som(L,b,co,d[1],q);som(L,c,co,d[2],q)};
 const quad=(L,a,b,c,e,co,d=[0,0,0,0],q=0)=>{tri(L,a,b,c,co,[d[0],d[1],d[2]],q);tri(L,a,c,e,co,[d[0],d[2],d[3]],q)};
 const l=(c,f)=>c.map(v=>v*f);
 const boite=(L,x,z,w,p,h,co,toit,de,y0=0)=>{const a=x-w/2,b=x+w/2,c=z-p/2,e=z+p/2,D=[de,de,de,de];
  quad(L,[a,y0,e],[b,y0,e],[b,h,e],[a,h,e],l(co,1),D);quad(L,[b,y0,c],[a,y0,c],[a,h,c],[b,h,c],l(co,.62),D);quad(L,[b,y0,e],[b,y0,c],[b,h,c],[b,h,e],l(co,.82),D);quad(L,[a,y0,c],[a,y0,e],[a,h,e],[a,h,c],l(co,.7),D);if(toit)quad(L,[a,h,e],[b,h,e],[b,h,c],[a,h,c],toit,D)};
 // campagne autour du quartier
 const CH=[[111,130,84],[150,142,100],[92,122,84],[168,156,116],[128,116,88],[100,132,96],[142,140,98],[84,112,82]];
 const sol=lot('sol'),G=22,gs=[];for(let j=0;j<=G;j++){gs.push([]);for(let i=0;i<=G;i++)gs[j].push([(i-G/2)*170+(r()-.5)*80,0,(j-G/2)*150+(r()-.5)*70])}
 for(let j=0;j<G;j++)for(let i=0;i<G;i++)quad(sol,gs[j][i],gs[j][i+1],gs[j+1][i+1],gs[j+1][i],l(CH[Math.floor(r()*8)],.8+r()*.12));
 const BX=74,BZ=58,RU=13,NB=3,X0=i=>i*(BX+RU),Z0=j=>j*(BZ+RU),bx=NB*(BX+RU)+BX/2+RU,bz=NB*(BZ+RU)+BZ/2+RU;
 const pl=lot('plan');quad(pl,[-bx,.1,-bz],[bx,.1,-bz],[bx,.1,bz],[-bx,.1,bz],[122,134,116]);
 const HERBE=[[126,146,108],[138,152,116],[116,138,104],[146,154,122],[132,144,120]];
 // parcelles, bâtiments, arbres
 const lim=lot('limites'),bat=lot('bati'),arb=lot('arbres'),bra=lot('branches');let cible=null;
 const trait=(L,a,b,co,w,s0,s1,y)=>{const dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1,u=-dz/n*w,v=dx/n*w;quad(L,[a[0]+u,y,a[1]+v],[b[0]+u,y,b[1]+v],[b[0]-u,y,b[1]-v],[a[0]-u,y,a[1]-v],co,[s0,s1,s1,s0])};
 const MURS=[[233,221,196],[214,200,178],[226,232,228],[202,168,140],[190,204,206],[238,230,212]],TOITS=[[176,92,66],[92,122,136],[150,80,62],[120,146,152],[196,204,200]];
 for(let j=-NB;j<=NB;j++)for(let i=-NB;i<=NB;i++){
  const cx=X0(i),cz=Z0(j),D=Math.hypot(i,j)/4.6,n=i===0&&j===0?4:3+Math.floor(r()*2),parc=i===-1&&j===1;
  if(parc){quad(pl,[cx-BX/2,.16,cz-BZ/2],[cx+BX/2,.16,cz-BZ/2],[cx+BX/2,.16,cz+BZ/2],[cx-BX/2,.16,cz+BZ/2],[96,150,98]);const c=[[cx-BX/2,cz-BZ/2],[cx+BX/2,cz-BZ/2],[cx+BX/2,cz+BZ/2],[cx-BX/2,cz+BZ/2]];c.forEach((a,q)=>trait(lim,a,c[(q+1)%4],[245,250,246],.42,D*.6+q*.09,D*.6+q*.09+.09,.4));for(let t=0;t<34;t++)arbre(cx+(r()-.5)*(BX-8),cz+(r()-.5)*(BZ-8),D);continue}
  for(let rg=0;rg<2;rg++){let co=[0];for(let q=1;q<n;q++)co.push(q/n+(r()-.5)*.1);co.push(1);
   for(let q=0;q<n;q++){
    const a=cx-BX/2+co[q]*BX,b=cx-BX/2+co[q+1]*BX,z0=rg?cz+(r()-.5)*0:cz-BZ/2,z1=rg?cz+BZ/2:cz,vise=i===0&&j===0&&rg===1&&q===1;
    quad(pl,[a,.16,z0],[b,.16,z0],[b,.16,z1],[a,.16,z1],l(HERBE[Math.floor(r()*5)],.94+r()*.1));
    const c=[[a,z0],[b,z0],[b,z1],[a,z1]],s0=D*.62;c.forEach((p,e)=>trait(lim,p,c[(e+1)%4],[245,250,246],.42,s0+e*.09,s0+(e+1)*.09,.4));
    const w=b-a,p=z1-z0,mx=(a+b)/2,mz=(z0+z1)/2,de=.06+D*.62+r()*.08;
    if(vise){cible={a,b,z0,z1,mx,mz};}
    const tour=!vise&&Math.hypot(i-1.4,j+1.2)<1.5&&r()<.62,h=vise?15:tour?26+r()*34:7+r()*11,bw=w*(tour?.62:.66+r()*.14),bp=p*(tour?.62:.5+r()*.12),bz0=rg?z1-bp/2-2.5:z0+bp/2+2.5;
    const mur=vise?[224,169,131]:MURS[Math.floor(r()*6)],to=vise?[243,220,203]:TOITS[Math.floor(r()*5)];
    if(tour||h>12.5||vise){boite(bat,mx,bz0,bw,bp,h,mur,to,de);boite(bat,mx+bw*.12,bz0,bw*.3,bp*.36,h+2.4,l(mur,.85),l(to,.9),de+.02,h);
     for(let y=2.4;y<h-1.6;y+=3.3)for(const s of[1,-1]){const zf=bz0+s*(bp/2+.06);quad(bat,[mx-bw*.44,y,zf],[mx+bw*.44,y,zf],[mx+bw*.44,y+1.5,zf],[mx-bw*.44,y+1.5,zf],s>0?[62,108,124]:[44,78,92],[de,de,de,de]);const xf=mx+s*(bw/2+.06);quad(bat,[xf,y,bz0-bp*.42],[xf,y,bz0+bp*.42],[xf,y+1.5,bz0+bp*.42],[xf,y+1.5,bz0-bp*.42],s>0?[54,96,112]:[44,78,92],[de,de,de,de])}}
    else{boite(bat,mx,bz0,bw,bp,h,mur,null,de);const x1=mx-bw/2-.5,x2=mx+bw/2+.5,za=bz0-bp/2-.5,zb=bz0+bp/2+.5,f=h+Math.min(5,bp*.36),d4=[de,de,de,de];quad(bat,[x1,h,zb],[x2,h,zb],[x2,f,bz0],[x1,f,bz0],l(to,1.08),d4);quad(bat,[x2,h,za],[x1,h,za],[x1,f,bz0],[x2,f,bz0],l(to,.72),d4);tri(bat,[x1,h,za],[x1,h,zb],[x1,f,bz0],l(mur,.72),[de,de,de]);tri(bat,[x2,h,zb],[x2,h,za],[x2,f,bz0],l(mur,.85),[de,de,de])}
    if(r()<.75)arbre(a+2.5+r()*(w-5),rg?z0+3+r()*4:z1-3-r()*4,D);
    // raccordements enterrés
    const zr=rg?cz+BZ/2+RU/2:cz-BZ/2-RU/2;[[-3.4,-6,[64,170,255]],[0,-9.5,[255,204,48]],[3.4,-3.6,[255,96,84]]].forEach(([o,y,c],e)=>{const x=mx+(e-1)*2.2;tube(bra,[x,y,zr+o],[x,y,bz0],.3,c,0,.2);tube(bra,[x,y,bz0],[x,0,bz0],.3,c,.2,.35)});
   }}}
 function arbre(x,z,D){const h=4+r()*4,w=1.7+r()*1.3,de=.3+D*.55+r()*.1,co=l([70,138,88],.85+r()*.35),d=[de,de,de];boite(arb,x,z,.5,.5,h*.4,[112,88,66],null,de);const b=h*.32,m=h*.62,q=[[w,0],[.31*w,.95*w],[-.81*w,.59*w],[-.81*w,-.59*w],[.31*w,-.95*w]];q.forEach((a,i)=>{const c=q[(i+1)%5],f=.72+.36*Math.max(0,Math.sin(i*1.256+.9));tri(arb,[x+a[0],m,z+a[1]],[x+c[0],m,z+c[1]],[x,h,z],l(co,f+.12),d);tri(arb,[x+c[0],m,z+c[1]],[x+a[0],m,z+a[1]],[x,b,z],l(co,f*.75),d)})}
 function tube(L,a,b,e,co,s0,s1){const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],n=Math.hypot(...d)||1,u=Math.abs(d[1])>n*.7?[1,0,0]:[-d[2]/n,0,d[0]/n],v=[(d[1]*u[2]-d[2]*u[1])/n,(d[2]*u[0]-d[0]*u[2])/n,(d[0]*u[1]-d[1]*u[0])/n];
  const pt=(o,i)=>{const t=i*Math.PI/3;return[0,1,2].map(q=>o[q]+(u[q]*Math.cos(t)+v[q]*Math.sin(t))*e)};for(let i=0;i<6;i++)quad(L,pt(a,i),pt(b,i),pt(b,i+1),pt(a,i+1),l(co,.6+.42*Math.abs(Math.cos(i*Math.PI/3+.6))),[s0,s1,s1,s0],1)}
 // voiries et réseaux
 const rue=lot('rues'),res=lot('reseaux');
 const voie=(v,h)=>{const L=h?bx:bz;for(let s=-1;s<=1;s+=2){const P=(q,o)=>h?[q*L*s,v+o]:[v+o,q*L*s];const de=Math.abs(v)/300*.4;
   const Q=(a,b,c,d,co,y,s0,s1)=>quad(rue,[...P(a,c)].flatMap((x,i)=>i?[y,x]:[x]),[...P(b,c)].flatMap((x,i)=>i?[y,x]:[x]),[...P(b,d)].flatMap((x,i)=>i?[y,x]:[x]),[...P(a,d)].flatMap((x,i)=>i?[y,x]:[x]),co,[s0,s1,s1,s0]);
   const t=.24+(h?.02:0);Q(0,1,-RU/2,RU/2,[188,192,184],t,de,de+.6);Q(0,1,-RU/2+2.2,RU/2-2.2,[70,80,86],t+.05,de,de+.6);for(let q=0;q<L/9;q++){const a=q*9/L,b=(q*9+4.5)/L;if(b<1)Q(a,b,-.18,.18,[236,238,228],t+.12,de+a*.6,de+b*.6)}}
  [[-3.4,-6,[64,170,255],1.1],[0,-9.5,[255,204,48],1],[3.4,-3.6,[255,96,84],.8]].forEach(([o,y,c,e])=>{const n=8;for(let q=-n;q<n;q++){const a=q/n*L,b=(q+1)/n*L;tube(res,h?[a,y,v+o]:[v+o,y,a],h?[b,y,v+o]:[v+o,y,b],e,c,(a+L)/40,(b+L)/40)}})};
 for(let i=-NB;i<=NB+1;i++)voie(X0(i)-(BX+RU)/2,false);for(let j=-NB;j<=NB+1;j++)voie(Z0(j)-(BZ+RU)/2,true);
 // contour et surface de la parcelle visée
 const vis=lot('visee'),vs=lot('surface'),C=cible,cc=[[C.a,C.z0],[C.b,C.z0],[C.b,C.z1],[C.a,C.z1]];cc.forEach((p,e)=>trait(vis,p,cc[(e+1)%4],[180,111,70],.75,e/4,(e+1)/4,.62));quad(vs,[C.a,.5,C.z0],[C.b,.5,C.z0],[C.b,.5,C.z1],[C.a,.5,C.z1],[224,169,131]);

 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`attribute vec3 p;attribute vec3 c;attribute vec2 d;uniform mat4 m;uniform float u,mode;varying vec3 v;varying float s,z,h;
 void main(){vec3 q=p;if(mode>.5&&mode<1.5){float e=clamp((u-d.x)/.22,0.,1.);e=1.-pow(1.-e,3.);q.y*=e;}v=c;s=d.x;h=q.y;gl_Position=m*vec4(q,1.);z=gl_Position.w;}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec3 v;varying float s,z,h;uniform float u,mode,al,t,br;
 void main(){vec3 c=v;if(mode>1.5&&mode<2.5&&s>u)discard;if(mode>.5&&mode<1.5&&h<.02&&al>.98)discard;
 if(mode>2.5){float f=fract(s*.5-t*.55);c+=vec3(.6)*smoothstep(.72,.98,f)*(1.-smoothstep(.98,1.,f));}
 float b=smoothstep(br*.55,br,z);gl_FragColor=vec4(mix(c,vec3(0.090,0.239,0.196),b),al);}`));
 gl.linkProgram(pr);gl.useProgram(pr);
 const A=['p','c','d'].map(n=>gl.getAttribLocation(pr,n)),U=n=>gl.getUniformLocation(pr,n),um=U('m'),uu=U('u'),umo=U('mode'),ual=U('al'),ut=U('t'),ub=U('br');
 for(const n in lots){const L=lots[n];L.n=L.p.length/3;L.b=[[new Float32Array(L.p),3,gl.FLOAT,false],[new Uint8Array(L.c),3,gl.UNSIGNED_BYTE,true],[new Float32Array(L.d),2,gl.FLOAT,false]].map(([d,s,ty,no])=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return[b,s,ty,no]});L.p=L.c=L.d=null}
 A.forEach(a=>gl.enableVertexAttribArray(a));
 const tracer=(n,mode,u,al)=>{if(al<.01)return;const L=lots[n];L.b.forEach(([b,s,ty,no],i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(A[i],s,ty,no,0,0)});gl.uniform1f(umo,mode);gl.uniform1f(uu,u);gl.uniform1f(ual,al);gl.drawArrays(gl.TRIANGLES,0,L.n)};
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0.090,0.239,0.196,1);
 let W=1,H=1,k=1,tps=0,temps=0,etape=-1,joue=!calme,M=null,yaw=0,prise=null,vue=null,pretTerre=false;
 const etoiles=Array.from({length:150},()=>[r(),r(),.4+r()*1.1]);
 const cle=(t,K)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],q=doux((t-a[0])/(b[0]-a[0]));return a.slice(1).map((v,j)=>mel(v,b[j+1],q))};
 // temps, log(distance), site, lacet, hauteur visée
 const CAM=[[3.9,Math.log(1900),1.5,-.5,0],[7,Math.log(200),1.42,-.12,0],[9.5,Math.log(118),1.3,.0,0],[13.3,Math.log(112),1.12,.12,0],[16.5,Math.log(330),.62,.5,4],[21,Math.log(300),.5,.85,6],[24.2,Math.log(150),.5,1.1,-3],[FIN,Math.log(138),.46,1.35,-3]];
 function camera(t){
  const[ld,s,y,ht]=cle(t,CAM),as=W/H,D=Math.exp(ld)*(as<.9?1.35:as<1.3?1.15:1),a=y+yaw+Math.max(0,tps-FIN)*.06;
  const o=[C.mx+0,ht,C.mz],e=[o[0]+D*Math.cos(s)*Math.sin(a),o[1]+D*Math.sin(s),o[2]+D*Math.cos(s)*Math.cos(a)];
  const f=[o[0]-e[0],o[1]-e[1],o[2]-e[2]].map(v=>v/D),u=[Math.cos(a),0,-Math.sin(a)],h=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]];
  const F=1/Math.tan(.36),n=D*.06,l=D*6+900,q=(l+n)/(n-l),w=2*l*n/(n-l),dep=as>1.3?.16:0,V=[u,h,f].map(v=>[...v,-(v[0]*e[0]+v[1]*e[1]+v[2]*e[2])]);
  M=new Float32Array(16);for(let i=0;i<4;i++){M[i*4]=V[0][i]*F/as+dep*V[2][i];M[i*4+1]=V[1][i]*F;M[i*4+2]=-V[2][i]*q+(i===3?w:0);M[i*4+3]=V[2][i]}
  return D;
 }
 const ecran=(x,y,z)=>{const q=[0,1,3].map(i=>M[i]*x+M[4+i]*y+M[8+i]*z+M[12+i]);return[(q[0]/q[2]*.5+.5)*W,(.5-q[1]/q[2]*.5)*H]};
 function peindre(){
  const t=Math.min(tps,FIN),zg=Math.exp(mel(Math.log(.8),Math.log(150),Math.pow(borne((t-.6)/4.3,0,1),1.55)));
  // la Terre
  const al=1-borne((t-4.1)/.8,0,1);ciel.style.opacity=al;
  if(al>0){c2.setTransform(k,0,0,k,0,0);c2.fillStyle='#173d32';c2.fillRect(0,0,W,H);c2.fillStyle='#eef0ea';for(const[x,y,s]of etoiles){c2.globalAlpha=.25+.55*s/1.5;c2.fillRect(x*W,y*H,s,s)}c2.globalAlpha=1;
   if(pretTerre){const q=doux(t/3.4),dx=W>900?W*.16:0;vue={lo:mel(-52,2.35,q),la:mel(8,47.2,q),z:zg*.92,dx:dx*(1-doux((t-2.6)/1.6))};c2.save();ciel.width=ciel.width;c2.setTransform(k,0,0,k,0,0);c2.fillStyle='#173d32';c2.fillRect(0,0,W,H);c2.fillStyle='#eef0ea';for(const[x,y,s]of etoiles){c2.globalAlpha=.25+.55*s/1.5;c2.fillRect(x*W,y*H,s,s)}c2.globalAlpha=1;
    tampon.width=ciel.width;tampon.height=ciel.height;fondGlobe(tg,k,W,H,vue.lo,vue.la,vue.z,n=>n==='France'?doux((t-1.4)/1.2):0,vue.dx);c2.setTransform(1,0,0,1,0,0);c2.drawImage(tampon,0,0);c2.restore();
    const nu=Math.sin(borne((t-3.2)/1.6,0,1)*Math.PI);if(nu>0){c2.setTransform(k,0,0,k,0,0);const f=c2.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.7);f.addColorStop(0,'rgba(237,239,232,'+.3*nu+')');f.addColorStop(1,'rgba(237,239,232,'+.75*nu+')');c2.fillStyle=f;c2.fillRect(0,0,W,H)}}}
  if(al<1){
   const D=camera(t);gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(um,false,M);gl.uniform1f(ut,temps);gl.uniform1f(ub,Math.max(900,D*3));
   const x=doux((t-21.4)/1.8),des=borne((t-7)/3.1,0,1)*1.25,vil=borne((t-13.7)/5.6,0,1)*1.25,ru=borne((t-13.5)/3.4,0,1)*1.1;
   if(x>0){tracer('reseaux',3,1,1);tracer('branches',3,1,1)}
   gl.depthMask(x<=0);const s=1-x*.93;tracer('sol',0,1,x>0?s:1);tracer('plan',0,1,s);tracer('rues',2,ru,ru>0?1-x*.8:0);tracer('surface',0,1,doux((t-9.3)/.8)*(t<14?.62:.62*(1-doux((t-14)/1))));tracer('limites',2,des,1-x*.7);tracer('visee',2,borne((t-8.8)/1.2,0,1),1-x*.3);
   gl.depthMask(true);if(vil>0){tracer('bati',1,vil,1-x*.9);tracer('arbres',1,vil,1-x)}
   const[px,py]=ecran(C.b,1,C.mz),vu=t>9.9&&t<15.2;fiche.classList.toggle('vu',vu);if(vu&&W>700)fiche.style.transform='translate('+borne(px+22,12,W-300)+'px,'+borne(py-110,90,H-290)+'px)';else fiche.style.transform='';
   legende.classList.toggle('vu',t>22.2);
  }else{fiche.classList.remove('vu');legende.classList.remove('vu')}
  let e=3;while(e&&t<DEBUT[e])e--;if(e!==etape){etape=e;marquer()}
 }
 const tampon=document.createElement('canvas'),tg=tampon.getContext('2d');
 const marquer=()=>{boutons.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===etape));texte.textContent=T(...ETAPES[borne(etape,0,3)].x)};
 const ecrire=()=>{boutons.innerHTML=ETAPES.map((e,i)=>'<button type="button" data-i="'+i+'"><b>'+T(...e.n)+'</b></button>').join('');
  fiche.innerHTML='<strong>'+T('Parcelle AB 124','Plot AB 124')+'</strong><dl><div><dt>'+T('Contenance','Area')+'</dt><dd>'+nombre((C.b-C.a)*(C.z1-C.z0))+' m²</dd></div><div><dt>'+T('Zone du PLU','Planning zone')+'</dt><dd>UB</dd></div><div><dt>'+T('Propriétaire','Owner')+'</dt><dd>'+T('Commune','Municipality')+'</dd></div><div><dt>'+T('Dernière mutation','Last transfer')+'</dt><dd>2021</dd></div></dl><small>'+T('Données fictives','Fictional data')+'</small>';
  legende.innerHTML=[['#40aaff',T('Eau','Water')],['#ffcc30',T('Gaz','Gas')],['#ff6054',T('Électricité','Electricity')]].map(([c,n])=>'<span><i style="background:'+c+'"></i>'+n+'</span>').join('');marquer()};
 ecrire();langue(()=>{ecrire();peindre()});
 const relance=veille(cv,dt=>{temps+=dt;if(joue)tps+=dt;if(tps<5&&!pretTerre)tps=Math.min(tps,.3);peindre();return !calme},.25);
 boutons.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;yaw=0;tps=calme?DEBUT[i]+DUREES[i]-(i<3?.6:0):DEBUT[i]+(i?.02:0);peindre();relance()};
 cv.parentElement.addEventListener('pointerdown',e=>{if(e.target!==cv&&e.target!==ciel)return;prise=[e.clientX,yaw];e.target.setPointerCapture(e.pointerId)});
 cv.parentElement.addEventListener('pointermove',e=>{if(prise&&tps>7){yaw=prise[1]-(e.clientX-prise[0])*.006;if(calme)peindre()}});
 for(const e of['pointerup','pointercancel'])cv.parentElement.addEventListener(e,()=>{prise=null});
 new ResizeObserver(()=>{k=Math.min(devicePixelRatio||1,W<800?1.75:1.5);[W,H]=ajuste(cv,k);ciel.width=cv.width;ciel.height=cv.height;if(calme&&tps===0)tps=FIN;peindre()}).observe(cv);
 chargerTerre().then(()=>{pretTerre=true;peindre()});
 reticule(ciel,(x,y)=>{const t=Math.min(tps,FIN);if(t<4.3&&vue){const c=inverse(W,H,vue,x-vue.dx,y);return c?lonlat(...c):''}if(t<5||!M)return'';
  // intersection du rayon avec le sol
  const nx=x/W*2-1,ny=1-y/H*2,a=[M[0]-nx*M[3],M[8]-nx*M[11],nx*M[15]-M[12]],b=[M[1]-ny*M[3],M[9]-ny*M[11],ny*M[15]-M[13]],de=a[0]*b[1]-a[1]*b[0];const X=(a[2]*b[1]-a[1]*b[2])/de,Z=(a[0]*b[2]-a[2]*b[0])/de;if(!isFinite(X)||Math.abs(X)>2500||Math.abs(Z)>2500)return'';
  return'X '+nombre(1000+X)+' m   Y '+nombre(2000-Z)+' m'});
}
preparer('#criteres',analyse);preparer('#territoire',territoire);
})();
