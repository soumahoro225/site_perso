// Profil LiDAR : un relief en 3D et sa coupe, calculés à partir du même terrain simulé.
// Le point du relief et celui du graphique lisent la même mesure (S[i]) : position, distance et altitude correspondent toujours.
function relief(pin){
const LX=500,LZ=340,still=matchMedia('(prefers-reduced-motion:reduce)').matches,bo=(x,z,a,b,r,s)=>Math.exp(-(((x-a)/r)**2+((z-b)/s)**2));
// Altitude en mètres au point (x, z), en mètres.
const alt=(x,z)=>92+118*bo(x,z,300,105,92,78)+58*bo(x,z,135,75,75,60)+34*bo(x,z,430,235,80,70)-17*bo(x,z,175,235,95,55)+5*Math.sin(x/31+z/47)+3.2*Math.sin(x/17-z/23)+2*Math.cos(x/11+z/9.5);
// Tracé : courbe lissée passant par ces points, puis mesures à pas constant le long du sol projeté.
const K=[[18,205],[95,228],[170,190],[232,142],[296,128],[350,168],[405,214],[482,196]],S=[];
{const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),F=[];for(let i=0;i<K.length-1;i++)for(let j=0;j<200;j++){const q=[-1,0,1,2].map(o=>K[Math.max(0,Math.min(K.length-1,i+o))]);F.push([cr(...q.map(p=>p[0]),j/200),cr(...q.map(p=>p[1]),j/200)])}F.push(K[K.length-1]);
let d=0,n=0;const PAS=2;F.forEach((p,i)=>{if(i){const a=F[i-1],l=Math.hypot(p[0]-a[0],p[1]-a[1]);while(n<=d+l){const k=(n-d)/l,x=a[0]+(p[0]-a[0])*k,z=a[1]+(p[1]-a[1])*k;S.push({d:n,x,z,y:alt(x,z)});n+=PAS}d+=l}})}
const N=S.length-1,ys=S.map(p=>p.y),lo=Math.floor((Math.min(...ys)-8)/10)*10,hi=Math.ceil((Math.max(...ys)+6)/10)*10;
let root=null,cv,g,of=document.createElement('canvas'),og=of.getContext('2d'),W=1,H=1,r=1,sc=1,oy=0,yaw=-.42,ty=-.42,pt=[],raf=0,i=0,rev=0,auto=true,t0=0,dirty=true,seen=true,vx=0;
const LUT=[];{const C=[[20,88,98],[47,127,131],[111,179,168],[190,224,208],[246,250,244]];for(let e=0;e<16;e++)for(let s=0;s<12;s++){const v=e/15*3.999,a=C[v|0],b=C[(v|0)+1],k=v%1,l=.5+s/11*.62;LUT.push(`rgb(${a.map((c,j)=>Math.min(255,(c+(b[j]-c)*k)*l)|0).join()})`)}}
function sow(){const nx=W<560?104:168,nz=Math.round(nx*LZ/LX);let q=9;const rn=()=>(q=(q*16807)%2147483647)/2147483647;pt=[];for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const x=(a+.2+rn()*.6)*LX/nx,z=(b+.2+rn()*.6)*LZ/nz,y=alt(x,z),gx=(alt(x+2,z)-y)/2,gz=(alt(x,z+2)-y)/2,sh=(.62*-gx+-.35*-gz+.72)/Math.hypot(gx,gz,1)/1.01;
pt.push([x-LX/2,y-lo,z-LZ/2,Math.max(0,Math.min(15,Math.round((y-78)/130*15)))*12+Math.max(0,Math.min(11,Math.round(sh*11)))])}pt.sp=LX/nx}
// Projection commune aux points, au tracé et au repère.
const P=(x,y,z)=>{const c=Math.cos(yaw),s=Math.sin(yaw),X=x*c-z*s,Z=x*s+z*c,D=1150,f=D/(D-Z*.8-y*.55);return[W/2+X*f*sc,oy+(Z*.56-y*.83)*f*sc,Z,f]};
const PS=k=>{const p=S[k];return P(p.x-LX/2,p.y-lo,p.z-LZ/2)};
// En mouvement sur petit écran, un point sur deux suffit ; l'image complète revient à l'arrêt.
function cloud(){const st=W<560&&(rev<1||yaw!==ty)?2:1;og.setTransform(r,0,0,r,0,0);og.clearRect(0,0,W,H);const c=Math.cos(yaw),s=Math.sin(yaw);for(const p of pt)p.k=p[0]*s+p[2]*c;pt.sort((a,b)=>a.k-b.k);const e=pt.sp*sc*(st>1?1.8:1.3),fr=rev*(LX+60)-LX/2-30;for(let n=0;n<pt.length;n+=st){const p=pt[n];if(p[0]>fr)continue;const[a,b,,f]=P(p[0],p[1],p[2]),hot=rev<1&&fr-p[0]<14,w=e*f*(hot?1.25:1);og.fillStyle=hot?'#ff4b2b':LUT[p[3]];og.fillRect(a-w/2,b-w/2,w,w)}}
function draw(now){raf=0;if(!root)return;const el=(now-t0)/1000;
if(rev<1){rev=still?1:Math.min(1,el/1.5);dirty=true}
if(auto&&rev===1){const k=still?1:Math.min(1,(el-1.5)/2.6),e=k*k*(3-2*k);set(Math.round(e*N*.52));if(k===1)auto=false}
if(Math.abs(ty-yaw)>.0008){yaw=still?ty:yaw+(ty-yaw)*.16;dirty=true}else if(yaw!==ty){yaw=ty;dirty=true}
if(dirty){cloud();dirty=false}
g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.drawImage(of,0,0);g.setTransform(r,0,0,r,0,0);
const n=Math.floor(N*Math.max(0,Math.min(1,(rev-.15)/.85)));if(n>1){
g.beginPath();for(let k=0;k<=n;k++){const[a,b]=PS(k);k?g.lineTo(a,b):g.moveTo(a,b)}g.lineJoin=g.lineCap='round';g.strokeStyle='#06262f';g.lineWidth=7;g.stroke();g.strokeStyle='#ffd02e';g.lineWidth=3.5;g.stroke()}
if(rev===1){const[a,b]=PS(i);g.beginPath();g.arc(a,b,6,0,7);g.fillStyle='#ff4b2b';g.fill();g.lineWidth=2.5;g.strokeStyle='#fff';g.stroke();pin(g,a,b-5,W<560?18:24)}
if(rev<1||auto||yaw!==ty)ask()}
function ask(){if(!raf&&root&&seen)raf=requestAnimationFrame(draw)}
const nf=(v,d)=>v.toLocaleString(en?'en':'fr',{minimumFractionDigits:d,maximumFractionDigits:d});
const CX=k=>44+k/N*(600-56),CY=y=>10+(hi-y)/(hi-lo)*110;
function set(k){i=Math.max(0,Math.min(N,k));const p=S[i],a=root.querySelector('input'),x=CX(i),y=CY(p.y);a.value=i;const d=nf(p.d,0)+' m',h=nf(p.y,1)+' m';a.setAttribute('aria-valuetext',`${en?'Distance':'Distance'} ${d}, ${en?'elevation':'altitude'} ${h}`);root.querySelector('#rd').textContent=d;root.querySelector('#ra2').textContent=h;
const l=root.querySelector('#rl');l.setAttribute('d',`M${x} 10V120`);const c=root.querySelector('#rc');c.setAttribute('cx',x);c.setAttribute('cy',y);ask()}
const stop=()=>{if(auto){auto=false;if(rev<1){rev=1;dirty=true}}};
const html=()=>{const T=en?['Simulated terrain','LiDAR profile','Move the cursor along the section: the point follows on the relief.','Distance','Elevation','Position along the section','See the real ZTN assignment for Idex Énergies','3D relief of a simulated terrain. Drag sideways to rotate it.']:['Terrain simulé','Profil LiDAR','Déplacez le curseur sur la coupe : le point suit sur le relief.','Distance','Altitude','Position le long de la coupe','Voir la mission réelle ZTN pour Idex Énergies','Relief en 3D d’un terrain simulé. Glissez sur le côté pour le tourner.'];
const line=S.map((p,k)=>CX(k).toFixed(1)+','+CY(p.y).toFixed(1)).join(' '),L=S[N].d,tk=[];for(let y=lo;y<=hi;y+=hi-lo>100?40:20)tk.push(y);
return`<div class="rh"><h2>${T[1]}</h2><b class="sim">${T[0]}</b></div><canvas id="r3" role="img" aria-label="${T[7]}"></canvas><p class="rt">${T[2]}</p><div class="rv"><span>${T[3]} <b id="rd"></b></span><span>${T[4]} <b id="ra2"></b></span></div><svg id="rs" viewBox="0 0 600 146" aria-hidden="true">${tk.map(y=>`<path d="M44 ${CY(y)}H588" stroke="#d3dfe1"/><text x="38" y="${CY(y)+5}" text-anchor="end">${y}</text>`).join('')}<polygon points="44,120 ${line} 588,120" fill="#a5d0c3"/><polyline points="${line}" fill="none" stroke="#06262f" stroke-width="2.5" stroke-linejoin="round"/><path id="rl" stroke="#06262f" stroke-width="1.5" stroke-dasharray="4 3"/><circle id="rc" r="8" fill="#ff4b2b" stroke="#fff" stroke-width="3"/><text x="44" y="141">0 m</text><text x="588" y="141" text-anchor="end">${nf(L,0)} m</text></svg><input type="range" min="0" max="${N}" step="1" aria-label="${T[5]}"><button type="button" class="btn o" data-id="ztn-reseaux">${T[6]}</button>`};
function size(){if(!root)return;const b=cv.getBoundingClientRect();if(!b.width)return;const a=W;W=b.width;H=b.height;r=Math.min(devicePixelRatio||1,W<560?1.75:2);for(const c of[cv,of]){c.width=W*r;c.height=H*r}{const m=W<560?50:64;sc=Math.min(W/585,(H-m)/258);oy=m+132*sc+(H-m-258*sc)/2}if(!pt.length||a<560!==W<560)sow();dirty=true;ask()}
addEventListener('resize',size);
return{ask,S,P:PS,get i(){return i},mount(n){const first=!root;root=n;root.innerHTML=html();cv=root.querySelector('#r3');g=cv.getContext('2d');
const inp=root.querySelector('input'),sv=root.querySelector('#rs');inp.oninput=()=>{stop();set(+inp.value)};
const to=e=>{const b=sv.getBoundingClientRect();stop();set(Math.round(((e.clientX-b.left)/b.width*600-44)/544*N))};sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);to(e)};sv.onpointermove=e=>{if(sv.hasPointerCapture(e.pointerId))to(e)};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);vx=e.clientX};cv.onpointermove=e=>{if(!cv.hasPointerCapture(e.pointerId))return;ty=Math.max(-1.15,Math.min(.75,ty+(e.clientX-vx)*.006));vx=e.clientX;ask()};
new IntersectionObserver(a=>{seen=a[0].isIntersecting;if(seen)ask()}).observe(cv);
if(first){if(still||location.hash)rev=1;t0=performance.now()}set(i);size()}}}
