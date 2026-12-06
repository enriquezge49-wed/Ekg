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
