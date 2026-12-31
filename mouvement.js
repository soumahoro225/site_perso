'use strict';
/* Animations du site : scan LiDAR, tuiles, cheminement topographique, courbes de niveau. */
const Mouvement=(()=>{
const calme=matchMedia('(prefers-reduced-motion: reduce)');
const borne=(x,a,b)=>Math.max(a,Math.min(b,x));

/* 1. Un drone survole le relief : les points tombent, puis le terrain apparaît. */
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
  if(!W)return clore(true);img.style.opacity=1;
  const n=W<520?210:300,m=Math.round(n*H/W),o=document.createElement('canvas');o.width=n;o.height=m;
  const oc=o.getContext('2d',{willReadFrequently:true});let px;
  try{oc.drawImage(img,0,0,n,m);px=oc.getImageData(0,0,n,m).data}catch{return clore(true)}
  // teintes hypsométriques, du bas vers le sommet
  const teintes=['#1f8f98','#2fb5ae','#5fd6c3','#9ce9d6','#d3f5ea','#ffffff'],lots=teintes.map(()=>[]);
  for(let y=0;y<m;y++)for(let x=0;x<n;x++){
   const q=(y*n+x)*4;if(px[q+3]<150||Math.random()>.42)continue;
   const l=(px[q]*.3+px[q+1]*.59+px[q+2]*.11)/255;if(l<.09)continue;
   const c=borne(Math.floor((1-y/m)*3.2+l*4.2-.6),0,5);
   lots[c].push((x+Math.random())/n,(y+Math.random())/m,Math.random());
  }
  cv=document.createElement('canvas');cv.width=W*k;cv.height=H*k;cv.className='nuage';stage.append(cv);
  const g=cv.getContext('2d');g.scale(k,k);
  const taille=W<520?1.5:1.9,duree=W<520?3000:3500;let t0=0,avant=0,ecoule=0;
  const image=now=>{
   if(mort)return;
   ecoule+=Math.min(50,now-(avant||now));avant=now;
   const f=ecoule/duree,front=-.06+f*1.5;
   g.clearRect(0,0,W,H);
   const a=(front-.4)*100,b=(front-.2)*100;
   img.style.maskImage=img.style.webkitMaskImage='linear-gradient(90deg,#000 '+a+'%,transparent '+b+'%)';
   const cibles=[];
   for(let c=0;c<6;c++){
    const L=lots[c];
    for(let i=0;i<L.length;i+=3){
     const d=front-L[i]-L[i+2]*.035;if(d<0||d>.42)continue;
     let y=L[i+1]*H,s=taille;
     if(d<.07){const e=1-d/.07;y-=e*e*H*.1;g.fillStyle='#ffe28a';g.globalAlpha=1-e*.6;s+=.5;if(d<.012&&cibles.length<9&&L[i+2]>.6)cibles.push(L[i]*W,L[i+1]*H)}
     else{g.fillStyle=teintes[c];g.globalAlpha=d>.27?borne((.42-d)/.15,0,1):.92}
     g.fillRect(L[i]*W,y,s,s);
    }
   }
   const dx=front*W,dy=H*.045+Math.sin(ecoule/260)*2,u=borne(W/760,.62,1.1);
   if(front<1.12){
    g.globalAlpha=.55;g.strokeStyle='#ffd044';g.lineWidth=1;g.beginPath();
    for(let i=0;i<cibles.length;i+=2){g.moveTo(dx,dy+8*u);g.lineTo(cibles[i],cibles[i+1])}g.stroke();
    g.globalAlpha=1;g.save();g.translate(dx,dy);g.scale(u,u);g.rotate(.07);
    g.strokeStyle='#f2fbf9';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(-23,-3);g.lineTo(23,-3);g.moveTo(-23,-3);g.lineTo(-23,-9);g.moveTo(23,-3);g.lineTo(23,-9);g.stroke();
    const p=13*Math.abs(Math.cos(ecoule/38))+3;g.lineWidth=1.8;g.globalAlpha=.8;g.beginPath();for(const x of[-23,23]){g.moveTo(x-p,-10);g.lineTo(x+p,-10)}g.stroke();
    g.globalAlpha=1;g.fillStyle='#f2fbf9';g.beginPath();g.roundRect(-10,-8,20,11,4);g.fill();g.fillStyle='#ffd044';g.beginPath();g.arc(0,6,3.6,0,7);g.fill();g.restore();
   }
   g.globalAlpha=1;
   if(f<1)raf=requestAnimationFrame(image);else clore(true);
  };
  raf=requestAnimationFrame(image);
 };
 (img.decode?img.decode():Promise.resolve()).then(partir,()=>clore(true));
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
  g.strokeStyle='rgba(142,236,220,.13)';g.lineWidth=1;g.stroke(fin);g.strokeStyle='rgba(142,236,220,.27)';g.lineWidth=1.5;g.stroke(maitre);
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
