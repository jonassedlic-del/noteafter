// Grįžus atgal puslapis atsidaro ten, kur žmogus buvo sustojęs (na-sc)
(()=>{const K='na-sc';let P={};try{P=JSON.parse(sessionStorage.getItem(K))||{}}catch{}
const put=()=>{try{const k=Object.keys(P);if(k.length>60)k.sort((a,b)=>a-b).slice(0,k.length-60).forEach(x=>delete P[x]);sessionStorage.setItem(K,JSON.stringify(P))}catch{}};
const mark=()=>{const n=Date.now();try{history.replaceState({...history.state,na:n},'')}catch{}return n};
try{history.scrollRestoration='manual'}catch{}
let old=history.state?.na,id=old||mark(),h=location.hash,from=null,back=0,stop=()=>{};
// Turinys gali dar krautis, todėl bandome, kol pasiekiame vietą arba žmogus pats ima slinkti
const to=y=>{stop();if(!(y>0))return;let on=1,t0=performance.now();stop=()=>{on=0};const f=()=>{if(!on)return;scrollTo({top:y,behavior:'instant'});if(performance.now()-t0<(Math.abs(scrollY-y)<2?500:3000))setTimeout(f,60);else on=0};f()};
for(const e of['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>stop(),{passive:true,capture:true});
const keep=()=>{if(location.hash===h)P[id]=Math.round(scrollY)};
addEventListener('scroll',keep,{passive:true});
document.addEventListener('click',e=>{keep();back=e.target.closest?.('.nf a.lnk,[data-a=fback],[data-a=cret]')?1:0},true);
addEventListener('pagehide',()=>{keep();put()});
addEventListener('hashchange',()=>{const s=history.state?.na,prev={id,h};h=location.hash;if(s){id=s;from=null;to(P[id])}else{id=mark();const y=back&&from&&from.h===h?P[from.id]:0;P[id]=y||0;from=prev;to(y)}back=0;put()});
if(old)to(P[id])})();
