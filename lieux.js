// Petite carte de localisation des fiches projet, commune à l'accueil et à la page carte.
// Clé : lieu tel qu'il figure dans la fiche. Fond, tirage, étiquette, légende courte, position en % (absente si le lieu précis n'est pas connu).
const LIEUX={
'Abidjan, Côte d’Ivoire':['ci','abidjan','Abidjan','Abidjan',73,74.9],
'Bondoukou, Côte d’Ivoire':['ci','bondoukou','Bondoukou','Bondoukou',82.8,42.2],
'Côte d’Ivoire':['ci','cote-divoire','Côte d’Ivoire','Côte d’Ivoire'],
'Tunis, Tunisie':['tunisie','tunis','Tunis','Tunis',61.6,19.7],
'Caen la mer, France':['france','caen','Caen','Caen',46.1,24.3],
'Niort Agglo, France':['france','niort','Niort','Niort',45.8,49.8],
'Fuveau, France':['france','fuveau','Fuveau','Fuveau',69.8,73.9],
'Paris, France':['france','paris','Paris','Paris',57,27.2],
'Paris La Défense':['france','paris','Paris La Défense','La Défense',56.6,27],
'Boulogne-Billancourt, France':['france','boulogne','Boulogne-Billancourt','Boulogne',56.6,27.5],
'Valenciennes, France':['france','valenciennes','Valenciennes','Valenciennes',61.7,13.3],
'France':['france','france','France','France']};
function carteLieu(lieu,an,en){const l=LIEUX[lieu];if(!l)return'';const[f,t,nom,court,x,y]=l,pt=x!==undefined;
const alt=pt?(en?'Location map: ':'Carte de localisation : ')+nom:(en?'Map of the country: ':'Carte du pays : ')+nom;
return`<div class="lieu"><img class="vue" src="visuels/cartes/vue-${f}.webp" width="1200" height="800" alt="${alt}">${pt?`<span class="pt${x>61.65?' g':nom.length>12?' h':''}" style="left:${x}%;top:${y}%" aria-hidden="true"><b>${nom}</b></span>`:''}<span class="photo" aria-hidden="true"><img src="visuels/cartes/lieu-${t}.webp" width="720" height="600" alt=""><i>${court}${an?' · '+an:''}</i></span></div>`}
document.head.insertAdjacentHTML('beforeend',`<style>
.tete{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,46%);gap:20px clamp(28px,3vw,48px);align-items:start;margin-bottom:34px}
.tete>div:first-child>:last-child{margin-bottom:0}
.lieu{position:relative;margin:4px 0 14px 14px;container-type:inline-size}
.lieu .vue{display:block;width:100%;height:auto;border-radius:0;background:#cddad4}
.lieu .pt{position:absolute;width:0;height:0}
.lieu .pt::before{content:'';position:absolute;left:-9px;top:-9px;width:12px;height:12px;border:3px solid #fff;border-radius:50%;background:#b46f46;box-shadow:0 1px 5px #17322880}
.lieu .pt::after{content:'';position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;box-shadow:0 0 0 2px #b46f46;animation:onde 2.4s ease-out 3}
@keyframes onde{from{transform:scale(1);opacity:.9}to{transform:scale(3);opacity:0}}
.lieu .pt b{position:absolute;left:16px;top:-15px;padding:5px 10px;border-radius:4px;background:#173d32e6;color:#fff;font:700 15px/20px DMSans,Arial,sans-serif;white-space:nowrap}
.lieu .pt.g b{left:auto;right:16px}
.lieu .pt.h b{left:0;top:auto;bottom:14px;transform:translateX(-50%);padding-block:3px}
.lieu .photo{position:absolute;left:-14px;bottom:-14px;width:31%;padding:1.5cqw 1.5cqw 1cqw;background:#fffefa;box-shadow:0 1px 2px #17322826,0 12px 26px -8px #17322873;transform:rotate(-4deg)}
.lieu .photo img{display:block;width:100%;height:auto;border-radius:0}
.lieu .photo i{display:block;padding:1.2cqw 0 .6cqw;font:400 max(13.5px,3.8cqw)/1.2 GreatVibes,cursive;color:#173d32;text-align:center;white-space:nowrap}
@media(max-width:900px){.tete{grid-template-columns:minmax(0,1fr)}.lieu{max-width:560px}.lieu .photo{width:37%}}
@media(prefers-reduced-motion:reduce){.lieu .pt::after{animation:none;opacity:0}}
</style>`);
