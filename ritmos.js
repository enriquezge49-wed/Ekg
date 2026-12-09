/* Los 36 ritmos del monitor (lista del Dr. Juvenal Rasgado Gurrion).
   Cada ritmo indica qué trazo del motor usa, sus signos vitales de inicio y qué pasa con el pulso:
   pulso 1 = normal, entre 0 y 1 = débil, 0 = sin pulso. «letal» activa la alarma alta. */
'use strict';
const RDEF=(()=>{
const E=window.ECGM, D=id=>E.DEFS.find(d=>d.id===id);
const {sinus,dissoc,normalMorph,P_RETRO,P_ECTOPIC,V}=E;
// Paro sinusal: latidos sinusales y, cada tanto, una pausa larga que termina con un latido de escape de la unión
const paroSinusal={id:'paro_sinusal',params:[],rhythm:function*(g){let t=0.3,last=0.86,i=0;const rr=0.86;
  while(true){if(i%7===5){const gap=3.4;g.ven(t+gap-rr+0.09,'n',gap,{});last=rr;t+=gap;i++;yield;continue}
   g.atr(t,E.P_SINUS);g.ven(t+0.16,'n',last,{pr:160});last=rr;t+=rr;i++;yield}}};
// Reentrada auriculoventricular ortodrómica: QRS estrecho con P retrógrada separada del QRS (dentro del segmento ST)
const trav={id:'trav',params:[],rhythm:g=>dissoc(g,{vrate:()=>200}),
  morph:(p,k)=>{if(k!=='n')return null;const m=normalMorph();m.extras=[{kind:'g',t:175,s:13,a:-0.16,leads:{II:1,III:1.1,aVF:1}},{kind:'g',t:175,s:13,a:0.12,leads:{V1:1,aVR:0.8}}];return m}};
// Taquicardia auricular: P ectópica antes de cada QRS a frecuencia fija
const taqAur={id:'taq_aur',params:[],rhythm:g=>sinus(g,{rate:()=>165,pm:P_ECTOPIC,pr:()=>0.13})};
// Taquicardia ventricular polimórfica (sin QT largo): QRS anchos que cambian de forma latido a latido, irregular
const tvPoli=rate=>({id:'tv_poli',params:[],rhythm:function*(g){let t=0.3,last=60/rate;const ks=['pvc','pvc2'];
  while(true){const rr=60/rate*(0.82+g.rng()*0.36);g.ven(t,ks[Math.floor(g.rng()*2)],last,{sc:0.55+g.rng()*0.75});last=rr;t+=rr;yield}}});
// Ritmo idioventricular: escape ventricular lento sin actividad auricular
const idioV={id:'idiov',params:[],rhythm:g=>dissoc(g,{vrate:()=>34,vk:'pvc2'})};
// Bloqueo de alto grado: dos o más P seguidas no conducen (conducción 3:1)
const altoGrado={id:'alto_grado',params:[],rhythm:g=>sinus(g,{rate:()=>90,pr:()=>0.2,vk:'rbbb',pattern:i=>(i%3===0?'n':'drop')})};
// Ritmo agónico: complejos muy anchos, lentos e irregulares, que van perdiendo amplitud
const agonico={id:'agonico',params:[],rhythm:function*(g){let t=0.6,last=3;
  while(true){const rr=2.2+g.rng()*1.8;g.ven(t,'pvc2',last,{sc:0.35+g.rng()*0.35});last=rr;t+=rr;yield}}};

const S=(fc,pas,pad,sat,co2,fr,temp)=>({fc,pas,pad,sat,co2,fr,temp});
return{
 'Ritmo sinusal normal':{def:D('normal'),p:{rate:75},v:S(75,118,76,98,38,14,36.7),pulso:1},
 'Bradicardia sinusal':{def:D('bradi_sinusal'),p:{rate:46},v:S(46,112,68,98,38,12,36.4),pulso:1},
 'Taquicardia sinusal':{def:D('taqui_sinusal'),p:{rate:124},v:S(124,102,64,96,32,24,38.8),pulso:1},
 'Arritmia sinusal':{def:D('arritmia_sinusal'),p:{rate:72},v:S(72,116,74,99,38,14,36.6),pulso:1},
 'Pausa sinusal':{def:D('pausa'),p:{rate:70},v:S(66,114,72,97,38,14,36.6),pulso:1},
 'Paro sinusal':{def:paroSinusal,p:{},v:S(52,104,66,96,38,14,36.5),pulso:1},
 'Fibrilación auricular':{def:D('fa'),p:{rate:112},v:S(112,130,80,95,36,18,36.6),pulso:1},
 'Flutter auricular':{def:D('flutter'),p:{ratio:2},v:S(150,125,75,91,40,20,36.8),pulso:1},
 'Taquicardia supraventricular sin especificar':{def:D('tsv'),p:{rate:170},v:S(170,108,70,97,36,20,36.6),pulso:0.8},
 'Taquicardia por reentrada intranodal':{def:D('tsv'),p:{rate:185},v:S(185,112,74,98,36,18,36.6),pulso:0.8},
 'Taquicardia por reentrada auriculoventricular':{def:trav,p:{},v:S(200,104,68,98,35,20,36.6),pulso:0.75},
 'Taquicardia auricular':{def:taqAur,p:{},v:S(165,110,70,96,36,20,36.7),pulso:0.85},
 'Taquicardia auricular multifocal':{def:D('tam'),p:{rate:118},v:S(118,126,78,88,48,26,36.8),pulso:1},
 'Extrasístoles auriculares':{def:D('esv'),p:{rate:75,n:4},v:S(76,120,78,98,38,14,36.6),pulso:1},
 'Taquicardia ventricular monomórfica con pulso':{def:D('tv'),p:{rate:170},v:S(170,92,60,94,34,22,36.6),pulso:0.45,alta:true},
 'Taquicardia ventricular monomórfica sin pulso':{def:D('tv'),p:{rate:190},v:S(190,null,null,null,12,0,36.6),pulso:0,letal:true},
 'Taquicardia ventricular polimórfica con pulso':{def:tvPoli(200),p:{},v:S(200,84,54,92,30,24,36.6),pulso:0.35,alta:true},
 'Taquicardia ventricular polimórfica sin pulso':{def:tvPoli(230),p:{},v:S(null,null,null,null,10,0,36.6),pulso:0,letal:true},
 'Torsade de pointes':{def:D('torsade'),p:{},v:S(null,null,null,null,10,0,36.6),pulso:0,letal:true},
 'Fibrilación ventricular':{def:D('fv'),p:{amp:0.3},v:S(null,null,null,null,8,0,36.6),pulso:0,letal:true},
 'Extrasístoles ventriculares':{def:D('ev'),p:{rate:75,n:4},v:S(76,118,76,98,38,14,36.6),pulso:1},
 'Bigeminismo ventricular':{def:D('ev'),p:{rate:75,n:2},v:S(76,110,70,97,38,14,36.6),pulso:1},
 'Trigeminismo ventricular':{def:D('ev'),p:{rate:75,n:3},v:S(76,114,72,97,38,14,36.6),pulso:1},
 'Ritmo idioventricular':{def:idioV,p:{},v:S(34,78,48,92,34,16,36.2),pulso:0.7,alta:true},
 'Ritmo idioventricular acelerado':{def:D('riva'),p:{rate:78},v:S(78,108,68,96,38,16,36.6),pulso:0.85},
 'Bloqueo auriculoventricular de primer grado':{def:D('bav1'),p:{rate:70,pr:300},v:S(70,120,76,98,38,14,36.6),pulso:1},
 'Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)':{def:D('wenck'),p:{rate:78,ciclo:4},v:S(62,116,72,97,38,14,36.6),pulso:1},
 'Bloqueo auriculoventricular de segundo grado Mobitz II':{def:D('mobitz2'),p:{rate:80,ciclo:4},v:S(56,110,70,96,38,14,36.5),pulso:1},
 'Bloqueo auriculoventricular de alto grado':{def:altoGrado,p:{},v:S(30,86,54,94,36,16,36.3),pulso:1,alta:true},
 'Bloqueo auriculoventricular de tercer grado (completo)':{def:D('bav3'),p:{rate:82,vr:36,esc:'pvc2'},v:S(36,88,56,93,36,18,35.9),pulso:0.8,alta:true},
 'Ritmo de escape de la unión':{def:D('union'),p:{rate:48},v:S(48,106,66,97,38,14,36.5),pulso:1},
 'Ritmo de la unión acelerado':{def:D('union'),p:{rate:82},v:S(82,116,72,97,38,14,36.6),pulso:1},
 'Taquicardia de la unión automática':{def:D('union'),p:{rate:132},v:S(132,104,66,96,36,18,36.8),pulso:0.9},
 'Asistolia':{def:D('asistolia'),p:{},v:S(0,null,null,null,6,0,36.1),pulso:0,letal:true},
 'Actividad eléctrica sin pulso':{def:D('normal'),p:{rate:58},v:S(58,null,null,null,10,0,36.5),pulso:0,letal:true},
 'Ritmo agónico sin pulso':{def:agonico,p:{},v:S(18,null,null,null,6,0,35.8),pulso:0,letal:true}
};
})();

/* Versión 1.7: en el monitor los bloqueos auriculoventriculares no se repiten igual. Cambian el latido que no conduce, la proporción,
   la frecuencia y el origen del escape, sin perder el criterio de cada uno. El atlas y la práctica usan los trazos fijos de arriba.
   «cond» es la parte de las ondas P que conduce: sirve para pasar de frecuencia ventricular a auricular. */
const RVAR=(()=>{
const E=window.ECGM,D=id=>E.DEFS.find(d=>d.id===id),{sinus,dissoc}=E;
const az=(a,b)=>a+Math.random()*(b-a),uno=(g,a)=>a[Math.floor(g.rng()*a.length)],S=(fc,pas,pad,sat,co2,fr,temp)=>({fc:Math.round(fc),pas:Math.round(pas),pad:Math.round(pad),sat,co2,fr,temp});
// Mobitz I: el PR se alarga latido a latido, cada vez menos, hasta que una P no conduce; el grupo mide de 3 a 6 ondas P
const wenck={...D('wenck'),rhythm:g=>{let k=0,n=uno(g,[3,4,5,6]),c=0;return sinus(g,{rate:()=>g.p.rate,
  pattern:()=>{if(k===n-1){k=0;const a=n;do{n=uno(g,[3,4,5,6])}while(n===a&&g.rng()<.7);return'drop'}c=k++;return'n'},pr:()=>g.p.pr0+g.p.inc*(1-Math.pow(.45,c))})}};
// Mobitz II: PR fijo; la P que no conduce llega sin aviso después de 2 a 5 latidos
const mob2={...D('mobitz2'),rhythm:g=>{let k=0,n=uno(g,[2,3,4,5]);return sinus(g,{rate:()=>g.p.rate,pr:()=>g.p.prc,vk:g.p.vk,
  pattern:()=>{if(k===n){k=0;const a=n;do{n=uno(g,[2,3,4,5])}while(n===a&&g.rng()<.7);return'drop'}k++;return'n'}})}};
// Alto grado: dos o tres P seguidas sin conducir; a veces conducen dos latidos
const alto={id:'alto_grado',params:[],rhythm:g=>{let q=[];return sinus(g,{rate:()=>g.p.rate,pr:()=>g.p.prc,vk:g.p.vk,
  pattern:()=>{if(!q.length){q=g.rng()<.22?['n','n']:['n'];const m=g.rng()<.68?2:3;for(let i=0;i<m;i++)q.push('drop')}return q.shift()}})}};
return{
 'Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)':()=>{const rate=az(70,92);return{def:wenck,cond:.777,p:{rate,pr0:az(.17,.22),inc:az(.12,.17)},v:S(rate*.777,az(110,122),az(68,76),97,38,14,36.6)}},
 'Bloqueo auriculoventricular de segundo grado Mobitz II':()=>{const rate=az(66,90);return{def:mob2,cond:.777,p:{rate,prc:az(.15,.21),vk:Math.random()<.75?'rbbb':'n'},v:S(rate*.777,az(98,112),az(60,70),96,38,14,36.5)}},
 'Bloqueo auriculoventricular de alto grado':()=>{const rate=az(82,102);return{def:alto,cond:.347,p:{rate,prc:az(.16,.22),vk:Math.random()<.7?'rbbb':'n'},v:S(rate*.347,az(80,92),az(48,58),94,36,16,36.3)}},
 'Bloqueo auriculoventricular de tercer grado (completo)':pv=>{const n=pv&&pv.esc?pv.esc==='n':Math.random()<.45,vr=Math.round(n?az(42,54):az(28,38));
  return{def:D('bav3'),p:{rate:az(68,100),vr,esc:n?'n':Math.random()<.5?'pvc':'pvc2'},v:S(vr,n?az(94,104):az(80,92),n?az(58,66):az(48,58),n?95:93,36,18,36.2)}}
};
})();
