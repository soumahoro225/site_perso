'use strict';
/* Animations du site : faisceau d’ouverture, tuiles, cheminement topographique, courbes de niveau. */
const Mouvement=(()=>{
const calme=matchMedia('(prefers-reduced-motion: reduce)');
const borne=(x,a,b)=>Math.max(a,Math.min(b,x));

/* 1. Un faisceau lumineux révèle la carte à plat, puis le terrain prend du volume. */
const traces=new Image;traces.src='visuels/courbes-relief.webp';
function scan(stage,fin){
 const img=stage.querySelector('img');
 let raf=0,mort=false,cv=null;
 const clore=ok=>{
  if(mort)return;mort=true;cancelAnimationFrame(raf);cv?.remove();
  img.style.opacity=img.style.maskImage=img.style.webkitMaskImage='';stage.classList.remove('scan');
  if(ok){stage.classList.add('trace');fin?.()}
 };
 if(calme.matches){mort=true;fin?.();return{stop(){}}}
 stage.classList.remove('trace');stage.classList.add('scan');
 const secours=setTimeout(()=>{if(!cv)clore(true)},6000);
 const partir=()=>{
  if(mort)return;clearTimeout(secours);
  const r=stage.getBoundingClientRect(),W=r.width,H=r.height,k=Math.min(devicePixelRatio||1,1.75);
  if(!W)return clore(true);
  const toile=()=>{const c=document.createElement('canvas');c.width=W*k;c.height=H*k;return c};
  const nette=toile(),jour=toile();nette.getContext('2d').drawImage(traces,0,0,nette.width,nette.height);
  jour.getContext('2d').drawImage(img,0,0,jour.width,jour.height);
  cv=toile();cv.className='nuage';stage.append(cv);
  const g=cv.getContext('2d'),duree=W<520?5200:5900,u=borne(W/760,.62,1.1),L=cv.width,T=cv.height;let avant=0,ecoule=0;
  // chaque colonne du relief passe de la carte à plat au terrain en volume
  const ligne=(P,x)=>{let n=1;while(n<P.length-1&&x>P[n][0])n++;const[a,b]=P[n-1],[c,d]=P[n];return b+(d-b)*borne((x-a)/(c-a),0,1)};
  const AV=[[22,597],[770,862],[1280,460]].map(([a,b])=>[a/1300,b/946]),AR=[[22,597],[540,402],[1280,460]].map(([a,b])=>[a/1300,b/946]);
  const n=Math.ceil(L/(W<520?3:4)),lc=L/n,cols=[];
  {const o=document.createElement('canvas');o.width=n;o.height=T/3|0;const c=o.getContext('2d',{willReadFrequently:true});c.drawImage(img,0,0,n,o.height);let px;try{px=c.getImageData(0,0,n,o.height).data}catch{return clore(true)}
   for(let x=0;x<n;x++){const X=(x+.5)/n,av=ligne(AV,X)*T;let y=0;while(y<o.height&&px[(y*n+x)*4+3]<110)y++;const ci=Math.min(y/o.height*T,av-2);cols.push([X,ci,av,Math.max(ligne(AR,X)*T,ci)])}}
  const image=now=>{
   if(mort)return;
   ecoule+=Math.min(50,now-(avant||now));avant=now;
   const f=ecoule/duree,front=-.1+f*1.92,sx=front*L;
   g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,L,T);
      for(let i=0;i<n;i++){
    const[X,ci,av,ar]=cols[i];if(X>front+.14)break;if(X<.012||X>.99)continue;
    const d=front-X,q0=borne((d-.2)/.56,0,1),q=q0*q0*(3-2*q0),haut=ar+(ci-ar)*q+(q>0&&q<1?Math.sin(q*9+X*14)*T*.006*(1-q):0);
    if(d<0)continue;const x=i*lc,l=lc+.6;
    g.globalAlpha=.62*(1-q);g.fillStyle='#273a73';g.fillRect(x,haut,l,av-haut);
    if(q>0){g.globalAlpha=q;g.drawImage(jour,x,ci,lc,av-ci,x,haut,l,av-haut);g.drawImage(jour,x,av,lc,T-av,x,av,l,T-av)}
    g.globalAlpha=borne(1.5-q*1.5,0,1);if(q<1)g.drawImage(nette,x,ci,lc,av-ci,x,haut,l,av-haut);
   }
   g.globalAlpha=1;
   if(front<1.04){
    const vif=borne((1.04-front)/.16,0,1)*borne((front+.1)/.08,0,1);
    const ay=(H*.045+Math.sin(ecoule/260)*2)*k,ax=sx,bas=T*.94,large=L*.135;
    // le relief en pleine lumière, dans le cône
    g.save();g.beginPath();g.moveTo(ax,ay+6*k);g.lineTo(ax+large,bas);g.ellipse(ax,bas,large,T*.035,0,0,Math.PI);g.closePath();g.clip();
    for(let i=Math.max(0,Math.floor((ax-large)/lc));i<Math.min(n,(ax+large)/lc);i++){const[X,ci,av,ar]=cols[i];if(X<.012||X>.99)continue;const x=i*lc,l=lc+.6;g.globalAlpha=.8*vif;g.drawImage(jour,x,ci,lc,av-ci,x,ar,l,av-ar);g.globalCompositeOperation='lighter';g.globalAlpha=vif;g.drawImage(nette,x,ci,lc,av-ci,x,ar,l,av-ar);g.globalCompositeOperation='source-over'}
    g.globalCompositeOperation='lighter';
    const c=g.createLinearGradient(0,ay,0,bas);c.addColorStop(0,'rgba(239,242,248,.8)');c.addColorStop(.25,'rgba(255,196,227,.3)');c.addColorStop(.7,'rgba(255,180,218,.12)');c.addColorStop(1,'rgba(255,180,218,0)');g.globalAlpha=vif;g.fillStyle=c;g.fillRect(ax-large,ay,2*large,T);
    const h=g.createRadialGradient(ax,T*.6,0,ax,T*.6,large*1.1);h.addColorStop(0,'rgba(245,247,250,.26)');h.addColorStop(1,'rgba(245,247,250,0)');g.fillStyle=h;g.fillRect(ax-large*1.1,0,large*2.2,T);g.restore();
    // halo et drone
    g.globalCompositeOperation='lighter';const o=g.createRadialGradient(ax,ay+6*k,0,ax,ay+6*k,46*k*u);o.addColorStop(0,'rgba(239,242,248,.75)');o.addColorStop(1,'rgba(255,163,209,0)');g.fillStyle=o;g.fillRect(ax-60*k,ay-60*k,120*k,120*k);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.save();
    g.translate(ax,ay);g.scale(u*k,u*k);g.rotate(.07);g.globalAlpha=vif;
    g.strokeStyle='#ffffff';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(-23,-3);g.lineTo(23,-3);g.moveTo(-23,-3);g.lineTo(-23,-9);g.moveTo(23,-3);g.lineTo(23,-9);g.stroke();
    const p=13*Math.abs(Math.cos(ecoule/38))+3;g.lineWidth=1.8;g.globalAlpha=.8*vif;g.beginPath();for(const x of[-23,23]){g.moveTo(x-p,-10);g.lineTo(x+p,-10)}g.stroke();
    g.globalAlpha=vif;g.fillStyle='#ffffff';g.beginPath();g.roundRect(-10,-8,20,11,4);g.fill();g.fillStyle='#f3f5f9';g.beginPath();g.arc(0,6,4.5,0,7);g.fill();g.restore();
   }
   if(f<1)raf=requestAnimationFrame(image);else clore(true);
  };
  raf=requestAnimationFrame(image);
 };
 const pret=i=>i.decode?i.decode():Promise.resolve();
 Promise.all([pret(img),pret(traces)]).then(partir,()=>clore(true));
 return{stop(){clearTimeout(secours);clore(false)}};
}

/* 2. Les images des missions se chargent en tuiles, comme un fond de carte. */
const vues=new Set();
const guetteur=new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return;guetteur.unobserve(e.target);
 const x=e.target.querySelector('.tuiles');if(!x)return;
 vues.add(e.target.dataset.id);x.classList.add('go');setTimeout(()=>x.remove(),1500);
}),{threshold:.3});
function tuiles(){
 if(calme.matches)return;
 document.querySelectorAll('.mission').forEach(m=>{
  if(vues.has(m.dataset.id))return;
  const s=document.createElement('span');s.className='tuiles';s.setAttribute('aria-hidden','true');
  for(let i=0;i<18;i++){const d=Math.hypot(i%6-2.5,Math.floor(i/6)-1)*105+Math.random()*260;const c=document.createElement('i');c.style.animationDelay=Math.round(d)+'ms';s.append(c)}
  m.querySelector('.poster').append(s);guetteur.observe(m);
 });
}

/* 3. Les croquis des piliers se dessinent à l'arrivée, puis au survol. */
function croquis(){
 const jouer=a=>{a.classList.remove('joue');void a.offsetWidth;a.classList.add('joue')};
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);jouer(e.target)}}),{threshold:.6});
 document.querySelectorAll('.pillars article').forEach(a=>{if(!calme.matches){a.classList.add('pret');o.observe(a)}a.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!calme.matches)jouer(a)})});
}

/* 4. Cheminement polygonal : une station par étape du parcours. */
function cheminement(){
 const z=document.querySelector('.chronicle');if(!z)return;
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','chemin');svg.setAttribute('aria-hidden','true');z.prepend(svg);
 let pts=[],cumul=[],total=0,trait,tete,bornes=[],attente=false;
 const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);svg.append(e);return e};
 const poser=()=>{
  const r=z.getBoundingClientRect(),large=parseFloat(getComputedStyle(z).paddingLeft);
  svg.replaceChildren();svg.setAttribute('width',large);svg.setAttribute('height',r.height);
  pts=[...z.querySelectorAll('article')].map((a,i)=>{const h=a.querySelector('span').getBoundingClientRect();return[i%2?large-20:9,h.top-r.top+h.height/2]});
  cumul=[0];for(let i=1;i<pts.length;i++)cumul[i]=cumul[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);total=cumul.at(-1);
  const d=pts.map(p=>p.join()).join(' ');
  el('polyline',{points:d,class:'vise'});trait=el('polyline',{points:d,class:'leve','stroke-dasharray':total});
  bornes=pts.map(([x,y])=>el('path',{d:`M${x} ${y-8}l8 13.5h-16Z`,class:'station'}));
  tete=el('circle',{r:4.5,class:'prisme'});avancer();
 };
 const avancer=()=>{
  attente=false;const r=z.getBoundingClientRect(),y=calme.matches?1e6:innerHeight*.68-r.top;
  let i=0,l=0;while(i<pts.length-1&&y>pts[i+1][1])i++;
  if(y>pts[0][1])l=i>=pts.length-1?total:cumul[i]+(cumul[i+1]-cumul[i])*(y-pts[i][1])/(pts[i+1][1]-pts[i][1]);
  trait.setAttribute('stroke-dashoffset',total-l);
  const j=Math.min(i,pts.length-2),f=borne((l-cumul[j])/(cumul[j+1]-cumul[j]),0,1);
  tete.setAttribute('cx',pts[j][0]+(pts[j+1][0]-pts[j][0])*f);tete.setAttribute('cy',pts[j][1]+(pts[j+1][1]-pts[j][1])*f);
  tete.style.opacity=l>0&&l<total?1:0;
  bornes.forEach((b,k)=>b.classList.toggle('levee',y>pts[k][1]));
 };
 new ResizeObserver(poser).observe(z);
 addEventListener('scroll',()=>{if(!attente){attente=true;requestAnimationFrame(avancer)}},{passive:true});
}

/* 5. Courbes de niveau vivantes : une colline suit le curseur. */
function courbes(zone){
 const cv=document.createElement('canvas');cv.className='courbes';cv.setAttribute('aria-hidden','true');zone.prepend(cv);
 const g=cv.getContext('2d');let W=0,H=0,k=1,cols=0,rows=0,P=16,v,raf=0,visible=false,temps=40,avant=0,sx=.72,sy=.4,cx=.72,cy=.4,force=0,cible=0;
 const taille=()=>{
  const r=zone.getBoundingClientRect();W=r.width;H=r.height;k=Math.min(devicePixelRatio||1,1.5);P=W<700?14:17;
  cv.width=W*k;cv.height=H*k;cols=Math.ceil(W/P)+1;rows=Math.ceil(H/P)+1;v=new Float32Array(cols*rows);dessiner();
 };
 const dessiner=()=>{
  const s=temps*.09,hx=cx*W,hy=cy*H;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const x=i*P/260,y=j*P/260;
   let h=Math.sin(x*1.15+s*.7)*Math.cos(y*1.5-s*.45)+.55*Math.sin(x*2.1-y*1.7+s*.5)+.3*Math.cos(x*3.3+y*2.6-s*.8);
   const a=i*P-hx,b=j*P-hy;h+=force*1.9*Math.exp(-(a*a+b*b)/26000);v[j*cols+i]=h*5;
  }
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);
  const fin=new Path2D,maitre=new Path2D;
  for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
   const a=v[j*cols+i],b=v[j*cols+i+1],c=v[(j+1)*cols+i+1],d=v[(j+1)*cols+i],lo=Math.ceil(Math.min(a,b,c,d)),hi=Math.max(a,b,c,d);
   for(let n=lo;n<=hi;n++){
    const p=[],x=i*P,y=j*P;
    if(a<n!==b<n)p.push(x+P*(n-a)/(b-a),y);if(b<n!==c<n)p.push(x+P,y+P*(n-b)/(c-b));
    if(d<n!==c<n)p.push(x+P*(n-d)/(c-d),y+P);if(a<n!==d<n)p.push(x,y+P*(n-a)/(d-a));
    const t=n%5?fin:maitre;for(let q=0;q+3<p.length;q+=4){t.moveTo(p[q],p[q+1]);t.lineTo(p[q+2],p[q+3])}
   }
  }
  g.strokeStyle='rgba(211,219,240,.13)';g.lineWidth=1;g.stroke(fin);g.strokeStyle='rgba(211,219,240,.27)';g.lineWidth=1.5;g.stroke(maitre);
 };
 const boucle=now=>{
  raf=0;if(!visible)return;raf=requestAnimationFrame(boucle);
  if(now-avant<32)return;const dt=Math.min(.06,(now-avant)/1000);avant=now;temps+=dt;
  cx+=(sx-cx)*.09;cy+=(sy-cy)*.09;force+=(cible-force)*.06;dessiner();
 };
 new ResizeObserver(taille).observe(zone);
 if(calme.matches)return;
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!raf)raf=requestAnimationFrame(boucle)}).observe(zone);
 zone.addEventListener('pointermove',e=>{const r=zone.getBoundingClientRect();sx=(e.clientX-r.left)/r.width;sy=(e.clientY-r.top)/r.height;if(force<.05){cx=sx;cy=sy}cible=1});
 zone.addEventListener('pointerleave',()=>{cible=0});
}
return{scan,tuiles,croquis,cheminement,courbes,calme};
})();
