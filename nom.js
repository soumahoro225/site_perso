// Le nom de l'accueil est levé comme un terrain : les points tombent et dessinent les lettres,
// des points numérotés reliés par des visées les encadrent, puis le texte se remplit.
(()=>{
const h=document.querySelector('.hero h1'),racine=document.documentElement;if(!h)return;
const fin=()=>{racine.classList.remove('leve');h.style.clipPath='';h.style.opacity=''};
const calme=matchMedia('(prefers-reduced-motion: reduce)');
let cv=null,raf=0;
const stop=()=>{cancelAnimationFrame(raf);raf=0;if(cv)cv.remove();cv=null;fin()};
// Chaque lettre est dessinée là où le navigateur la place, puis échantillonnée.
function semis(W,H,mx,my){
 const k=2,c=document.createElement('canvas');c.width=W*k;c.height=H*k;const g=c.getContext('2d',{willReadFrequently:true}),o=h.getBoundingClientRect(),r=document.createRange(),P=[],Z=[];let ln=-1;
 const tw=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);g.scale(k,k);
 for(let n;n=tw.nextNode();){
  if(!n.data.trim())continue;ln++;const s=getComputedStyle(n.parentElement),rep=document.createElement('span');rep.style.cssText='display:inline-block;width:0;height:0';n.parentElement.insertBefore(rep,n);const base=rep.getBoundingClientRect().bottom-o.top+my;rep.remove();
  g.font=s.fontStyle+' '+s.fontWeight+' '+s.fontSize+' '+s.fontFamily;g.fillStyle=s.color;
  for(let i=0;i<n.data.length;i++){r.setStart(n,i);r.setEnd(n,i+1);const b=r.getBoundingClientRect();if(b.width){g.fillText(n.data[i],b.left-o.left+mx,base);if(/\p{L}/u.test(n.data[i]))Z.push({g:b.left-o.left+mx,d:b.right-o.left+mx,base,ln,haut:parseFloat(s.fontSize)})}}
 }
 const d=g.getImageData(0,0,c.width,c.height).data,pas=W<500?2:2.5;
 for(let y=0;y<H;y+=pas)for(let x=0;x<W;x+=pas){const q=((y*k|0)*c.width+(x*k|0))*4;if(d[q+3]>110)P.push({x,y,c:'rgb('+d[q]+','+d[q+1]+','+d[q+2]+')',dx:(Math.random()-.5)*70,dy:-50-Math.random()*150,a:Math.random()*.32,v:Math.random()<.3})}
 // Un point levé par lettre, pris sur son contour : en haut, puis en bas, en alternance.
 const S=[];Z.forEach((z,i)=>{const e=P.filter(p=>p.x>=z.g&&p.x<z.d&&p.y<z.base+2&&p.y>z.base-z.haut);if(e.length)S.push({...e.reduce((a,p)=>(i%2?p.y>a.y:p.y<a.y)?p:a),bas:i%2,ln:z.ln,no:101+i})});
 return[P,S];
}
function lever(){
 stop();const mx=30,my=110,W=h.offsetWidth+2*mx,H=h.offsetHeight+my+30,[P,S]=semis(W,H,mx,my);if(!P.length)return;
 const re=Math.min(devicePixelRatio||1,2);cv=document.createElement('canvas');cv.width=W*re;cv.height=H*re;cv.setAttribute('aria-hidden','true');
 cv.style.cssText='position:absolute;pointer-events:none;z-index:3;width:'+W+'px;height:'+H+'px;left:'+(h.offsetLeft-mx)+'px;top:'+(h.offsetTop-my)+'px';h.after(cv);
 const g=cv.getContext('2d'),x0=Math.min(...P.map(p=>p.x)),x1=Math.max(...P.map(p=>p.x)),L=x1-x0,SCAN=1.5,VOL=.8,t0=performance.now();
 racine.classList.remove('leve');h.style.opacity=1;
 const pas=n=>{
  const t=(n-t0)/1000,bord=x0+L*(t-1.25)/SCAN,ligne=x0+L*t/SCAN;g.setTransform(re,0,0,re,0,0);g.clearRect(0,0,W,H);
  h.style.clipPath='inset(-20% '+Math.max(-40,h.offsetWidth+mx-bord)+'px -20% -8%)';
  for(const p of P){
   const q=(t-(p.x-x0)/L*SCAN-p.a)/VOL;if(q<=0)continue;const e=1-Math.pow(1-Math.min(1,q),3),s=1-Math.max(0,bord-p.x)/70;if(s<=0)continue;
   g.globalAlpha=Math.min(1,q*4)*s;g.fillStyle=p.v&&q<.85?'#e0a983':p.c;g.fillRect(p.x+p.dx*(1-e)-.6,p.y+p.dy*(1-e)-.6,1.7,1.7);
  }
  if(t<SCAN+.25){const f=Math.min(1,t*5)*Math.min(1,(SCAN+.25-t)*5),d=g.createLinearGradient(0,my-70,0,H);d.addColorStop(0,'#b46f4600');d.addColorStop(.35,'#b46f46');d.addColorStop(1,'#b46f4600');g.globalAlpha=f;g.fillStyle=d;g.fillRect(ligne,my-70,1.5,H);
   const u=g.createLinearGradient(ligne-70,0,ligne,0);u.addColorStop(0,'#e0a98300');u.addColorStop(1,'#e0a98340');g.fillStyle=u;g.beginPath();g.moveTo(ligne,my-70);g.lineTo(ligne,H-24);g.lineTo(ligne-70,H-24);g.fill()}
  // Visées et points numérotés
  const pose=p=>(t-(p.x-x0)/L*SCAN-.12)/.3,reste=p=>1-Math.max(0,Math.min(1,(bord-p.x-20)/90));
  g.lineWidth=1;g.strokeStyle='#173d32';
  for(let i=1;i<S.length;i++){const a=S[i-1],b=S[i],q=Math.min(1,pose(b));if(a.ln!==b.ln||q<=0)continue;g.globalAlpha=.75*reste(a);g.setLineDash([5,4]);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(a.x+(b.x-a.x)*q,a.y+(b.y-a.y)*q);g.stroke()}
  g.setLineDash([]);g.font='600 11px DMSans,Arial,sans-serif';g.textAlign='center';
  for(const p of S){const q=pose(p);if(q<=0)continue;const k=Math.min(1,q),R=3.6+7*(1-k);g.globalAlpha=k*reste(p);g.fillStyle='#fbfaf7';g.strokeStyle=p.ln?'#173d32':'#b46f46';g.lineWidth=1.6;g.beginPath();g.arc(p.x,p.y,R,0,7);g.fill();g.stroke();g.fillStyle='#173d32';if(p.ln===0&&!p.bas||p.ln&&p.bas)g.fillText(p.no,p.x,p.y+(p.bas?17:-9))}
  g.globalAlpha=1;if(bord>x1+75)return stop();raf=requestAnimationFrame(pas)};
 raf=requestAnimationFrame(pas);
}
addEventListener('resize',()=>{if(cv&&Math.abs(cv.offsetWidth-60-h.offsetWidth)>1)stop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&cv)stop()});
h.addEventListener('click',()=>{if(!calme.matches&&!cv)lever()});
if(calme.matches||scrollY>200||document.hidden)return fin();
const s=getComputedStyle(h),e=getComputedStyle(h.querySelector('em')),f=x=>x.fontStyle+' '+x.fontWeight+' '+x.fontSize+' '+x.fontFamily;
Promise.race([Promise.all([document.fonts.load(f(s),'Ibrahim'),document.fonts.load(f(e),'SOUMAHORO.')]),new Promise(r=>setTimeout(r,1500))]).then(lever).catch(stop);
})();
