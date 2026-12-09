/* Lecciones y casos de lectura: tomado del documento «Electrocardiograma: lectura paso a paso y casos clínicos»
   del Dr. Genaro Chicatti Enríquez, con su motor de trazos calibrado. */
const LEC=(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={
  get(k,d){try{const v=localStorage.getItem('ekg_lec_'+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},
  set(k,v){try{localStorage.setItem('ekg_lec_'+k,JSON.stringify(v));}catch(e){}}
};
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const sc=(v,k)=>v.map(x=>x*k);
const sig=z=>1/(1+Math.exp(-z));

/* ============================================================
   Motor de trazos: modelo vectorial del corazón proyectado
   sobre las 12 derivaciones (x izquierda, y inferior, z anterior)
   ============================================================ */
const FS=250, DUR=10;
function hp(d){const r=d*Math.PI/180;return[Math.cos(r),0,Math.sin(r)];}
const LEADS=[
  {id:'I',v:[1,0,0],g:1},{id:'II',v:[0.5,0.866,0],g:1},{id:'III',v:[-0.5,0.866,0],g:1},
  {id:'aVR',v:[-0.866,-0.5,0],g:1},{id:'aVL',v:[0.866,-0.5,0],g:1},{id:'aVF',v:[0,1,0],g:1},
  {id:'V1',v:hp(115),g:1.4},{id:'V2',v:hp(90),g:1.8},{id:'V3',v:hp(65),g:1.9},
  {id:'V4',v:hp(45),g:1.9},{id:'V5',v:hp(20),g:1.5},{id:'V6',v:hp(0),g:1.1}
];
const leadName=id=>({I:'DI',II:'DII',III:'DIII'})[id]||id;

function compRange(c){
  if(c.k==='g')return[c.t-4*c.w,c.t+4*c.w];
  if(c.k==='ag')return[c.t-4*c.wl,c.t+4*c.wr];
  return[c.t0-8*c.s,c.t1+8*c.s];
}
function compVal(c,x){
  if(c.k==='g'){const z=(x-c.t)/c.w;return Math.exp(-.5*z*z);}
  if(c.k==='ag'){const z=(x-c.t)/(x<c.t?c.wl:c.wr);return Math.exp(-.5*z*z);}
  return sig((x-c.t0)/c.s)*(1-sig((x-c.t1)/c.s));
}
function synth(cfg,only){
  const dur=cfg.dur||DUR,N=Math.round(dur*FS);
  const leads=only?LEADS.filter(l=>only.includes(l.id)):LEADS;
  const out={};leads.forEach(L=>out[L.id]=new Float32Array(N));
  for(const e of cfg.events){
    for(const c of e.comps){
      const amps=leads.map(L=>(c.v[0]*L.v[0]+c.v[1]*L.v[1]+c.v[2]*L.v[2])*L.g);
      const[a,b]=compRange(c);
      const i0=Math.max(0,Math.floor((e.t+a)*FS)),i1=Math.min(N-1,Math.ceil((e.t+b)*FS));
      for(let i=i0;i<=i1;i++){
        const val=compVal(c,i/FS-e.t);
        if(Math.abs(val)<1e-5)continue;
        for(let j=0;j<leads.length;j++)out[leads[j].id][i]+=amps[j]*val;
      }
    }
  }
  if(cfg.cont)for(const cc of cfg.cont){
    const amps=leads.map(L=>(cc.v[0]*L.v[0]+cc.v[1]*L.v[1]+cc.v[2]*L.v[2])*L.g);
    for(let i=0;i<N;i++){const v=cc.fn(i/FS);for(let j=0;j<leads.length;j++)out[leads[j].id][i]+=amps[j]*v;}
  }
  if(!cfg.clean){
    const r=rng(cfg.seed||7);
    leads.forEach(L=>{const a=out[L.id],ph=r()*6.28,fq=0.18+r()*0.12;for(let i=0;i<N;i++)a[i]+=0.007*(r()-.5)+0.018*Math.sin(6.283*fq*i/FS+ph);});
  }
  return out;
}

/* Componentes del latido */
const P_NORMAL=[{k:'g',t:0.035,w:0.018,v:[0,0.1,0.06]},{k:'g',t:0.068,w:0.018,v:[0.08,0.05,-0.03]}];
const P_FLAT=[{k:'g',t:0.04,w:0.024,v:[0,0.045,0.025]},{k:'g',t:0.08,w:0.024,v:[0.035,0.022,-0.012]}];
const ST_PERI=[0.15,0.2,0.11];
const P_PERI=[...P_NORMAL,{k:'p',t0:0.085,t1:0.165,s:0.008,v:sc(ST_PERI,-0.55)}];
function QRS(s=1){return[
  {k:'g',t:0.012*s,w:0.006*s,v:[-0.2,0.05,0.15]},
  {k:'g',t:0.032*s,w:0.010*s,v:[0.6,0.5,0.15]},
  {k:'g',t:0.050*s,w:0.011*s,v:[0.55,0.25,-0.7]},
  {k:'g',t:0.072*s,w:0.008*s,v:[-0.15,-0.2,-0.15]}];}
function tWave(rr,v,o={}){const qt=o.qt||0.42*Math.sqrt(rr);const f=qt/0.376;const wr=0.032*f,wl=0.05*f;return{k:'ag',t:qt-2.6*wr,wl,wr,v};}
const T_N=[0.25,0.2,0.15];
const V_NORMAL=rr=>[...QRS(),tWave(rr,T_N)];
const V_TSV=rr=>[...QRS(),{k:'g',t:0.079,w:0.009,v:[0,-0.13,0.05]},tWave(rr,T_N)];
const V_STEMI=rr=>{const tw=tWave(rr,T_N);return[{k:'g',t:0.016,w:0.008,v:[0,-0.14,0]},...QRS(),{k:'p',t0:0.07,t1:tw.t+0.02,s:0.006,v:[-0.14,0.42,-0.06]},tw,{k:'g',t:tw.t-0.01,w:0.05,v:[-0.06,0.22,-0.03]}];};
const V_PERI=rr=>{const tw=tWave(rr,[0.25,0.22,0.15]);return[...QRS(),{k:'p',t0:0.075,t1:tw.t,s:0.016,v:ST_PERI},tw];};
const V_HK=rr=>[...QRS(1.22),{k:'g',t:0.285,w:0.029,v:[0.32,0.32,0.42]}];
const V_LBBB=rr=>{const tw=tWave(rr,[-0.22,0.05,0.28],{qt:0.46*Math.sqrt(rr)});return[
  {k:'g',t:0.035,w:0.018,v:[0.55,0.1,-0.35]},{k:'g',t:0.085,w:0.022,v:[0.75,-0.05,-0.75]},{k:'g',t:0.12,w:0.012,v:[0.2,-0.1,-0.2]},
  {k:'p',t0:0.15,t1:tw.t,s:0.02,v:[-0.1,0,0.12]},tw];};
const V_RBBB=rr=>[...QRS(),{k:'g',t:0.105,w:0.017,v:[-0.4,0.05,0.45]},tWave(rr,[0.32,0.2,-0.05],{qt:0.44*Math.sqrt(rr)})];
const V_ESC=rr=>[{k:'g',t:0.045,w:0.02,v:[-0.3,0.8,0.55]},{k:'g',t:0.1,w:0.024,v:[-0.45,0.35,0.7]},tWave(rr,[0.2,-0.25,-0.25],{qt:0.48})];
const V_TV=rr=>[{k:'g',t:0.05,w:0.024,v:[-0.5,-0.65,0.42]},{k:'g',t:0.11,w:0.026,v:[-0.3,-0.35,0.42]},tWave(rr,[0.28,0.26,-0.28],{qt:0.32})];

/* Generadores de ritmo */
function sinus({rate=75,pr=0.16,P=P_NORMAL,vent=V_NORMAL,seed=1,start=-0.25,jitter=0.012}){
  const r=rng(seed),ev=[],rr0=60/rate;let t=start;
  while(t<DUR+0.6){const rr=rr0*(1+(r()-.5)*jitter*2);ev.push({t:t-pr,comps:P});ev.push({t,comps:vent(rr0)});t+=rr;}
  return{events:ev,seed};
}
function regular({rate,vent,seed=1,start=-0.1}){const ev=[],rr=60/rate;for(let t=start;t<DUR+0.6;t+=rr)ev.push({t,comps:vent(rr)});return{events:ev,seed};}
function avBlock({pp=0.8,prs=[0.16],P=P_NORMAL,vent=V_NORMAL,seed=2,start=-0.4}){
  const ev=[];let i=0;
  for(let t=start;t<DUR+0.6;t+=pp,i++){ev.push({t,comps:P});const pr=prs[i%prs.length];if(pr!=null)ev.push({t:t+pr,comps:vent(pp)});}
  return{events:ev,seed};
}
function dissoc({pp,rr,P=P_NORMAL,vent,seed=3,aStart=-0.2,vStart=0.3}){
  const ev=[];for(let t=aStart;t<DUR+0.6;t+=pp)ev.push({t,comps:P});for(let t=vStart;t<DUR+0.6;t+=rr)ev.push({t,comps:vent(rr)});
  return{events:ev,seed};
}
function af({seed=21}){
  const r=rng(seed),ev=[];let t=-0.2;
  while(t<DUR+0.6){const rr=0.32+r()*0.40;ev.push({t,comps:V_NORMAL(Math.max(rr,0.45))});t+=rr;}
  const p=[r()*6,r()*6,r()*6,r()*6];
  return{events:ev,seed,cont:[{v:[0.05,0.3,0.5],fn:x=>0.12*(0.5*Math.sin(6.283*5.3*x+p[0])+0.35*Math.sin(6.283*6.9*x+p[1])+0.3*Math.sin(6.283*8.4*x+p[2]))*(0.7+0.3*Math.sin(6.283*0.37*x+p[3]))}]};
}
function saw(ph){if(ph<0.6)return 0.25-0.5*ph;if(ph<0.8)return -0.05-3.75*(ph-0.6);return -0.8+5.25*(ph-0.8);}
function flutter({seed=31}){
  const ev=[];for(let t=0.13-0.8;t<DUR+0.6;t+=0.4)ev.push({t,comps:V_NORMAL(0.4)});
  return{events:ev,seed,cont:[{v:[0,0.55,-0.3],fn:x=>{let ph=((x+0.05)/0.2)%1;if(ph<0)ph+=1;return saw(ph)+0.08;}}]};
}
const CFG={
  normal:()=>sinus({rate:75,seed:11}),
  fa:()=>af({seed:21}),
  flutter:()=>flutter({seed:31}),
  tsv:()=>regular({rate:182,vent:V_TSV,seed:41}),
  iamInf:()=>sinus({rate:62,vent:V_STEMI,seed:51}),
  peri:()=>sinus({rate:104,P:P_PERI,vent:V_PERI,seed:61}),
  hk:()=>sinus({rate:72,pr:0.22,P:P_FLAT,vent:V_HK,seed:71}),
  bri:()=>sinus({rate:78,vent:V_LBBB,seed:81}),
  mobitz2:()=>avBlock({pp:0.8,prs:[0.2,0.2,0.2,null],vent:V_RBBB,seed:91,start:-0.5}),
  bavc:()=>dissoc({pp:0.75,rr:1.62,vent:V_ESC,seed:101,aStart:-0.3,vStart:0.55}),
  tv:()=>dissoc({pp:0.83,rr:0.353,vent:V_TV,seed:111,aStart:0.1,vStart:-0.1}),
  bav1:()=>avBlock({pp:0.86,prs:[0.30],seed:121}),
  mobitz1:()=>avBlock({pp:0.75,prs:[0.16,0.25,0.30,null],seed:131,start:-0.2}),
  brd:()=>sinus({rate:72,vent:V_RBBB,seed:141})
};
if(window.LEC_EXTRA)Object.assign(CFG,window.LEC_EXTRA.cfg);
const SIG={};
function getSig(k){if(!SIG[k]){const c=CFG[k]();SIG[k]=c&&c.motor&&window.motorSig?motorSig(ECGM.DEFS.find(d=>d.id===c.motor),c.p,c.seed):synth(c);}return SIG[k];}

/* ============================================================
   Dibujo de trazos (unidades en milímetros: 25 milímetros por segundo, 10 milímetros por milivoltio)
   ============================================================ */
function pathD(a,i0,i1,x0,y0){let d='';for(let i=i0;i<i1;i++){const x=x0+(i-i0)/FS*25,y=y0-a[i]*10;d+=(i===i0?'M':'L')+x.toFixed(2)+' '+y.toFixed(2);}return d;}
function calPulse(y){return`<path class="cal" d="M2 ${y}H3V${y-10}H8V${y}H10"/>`;}
function ecg12SVG(s){
  const M=10,W=M+254,H=128,seg=Math.round(2.5*FS);
  const rows=[['I','aVR','V1','V4'],['II','aVL','V2','V5'],['III','aVF','V3','V6']];
  let paths='',labels='',hls='',ticks='';
  rows.forEach((row,r)=>{const y=20+r*30;paths+=calPulse(y);row.forEach((ld,c)=>{
    const x0=M+c*62.5,i0=c*seg,i1=Math.min(i0+seg+1,s[ld].length);
    paths+=`<path class="trace" pathLength="1" d="${pathD(s[ld],i0,i1,x0,y)}"/>`;
    labels+=`<text x="${x0+1.3}" y="${y-10.6}" class="ld">${leadName(ld)}</text>`;
    if(c>0)ticks+=`<path class="tick" d="M${x0} ${y-3}V${y+3}"/>`;
    hls+=`<rect class="hl" data-lead="${ld}" x="${x0+0.4}" y="${y-14.6}" width="61.7" height="29.2" rx="2"/>`;
  });});
  const y=110;paths+=calPulse(y)+`<path class="trace" pathLength="1" d="${pathD(s.II,0,s.II.length,M,y)}"/>`;
  labels+=`<text x="${M+1.3}" y="${y-10.6}" class="ld">DII largo (tira de ritmo)</text>`;
  hls+=`<rect class="hl" data-lead="ritmo" x="${M+0.4}" y="${y-14.6}" width="249.2" height="29.2" rx="2"/>`;
  return`<svg class="ecg12" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" class="paper"/><rect width="${W}" height="${H}" fill="url(#g5)"/>${hls}${paths}${ticks}${labels}</svg>`;
}
function stripSVG(a,{label='',dur=6,t0=0,extra='',H=30,base=18}={}){
  const M=10,W=M+dur*25+2,i0=Math.round(t0*FS),i1=Math.min(a.length,i0+Math.round(dur*FS)+1);
  return`<svg class="strip" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" class="paper"/><rect width="${W}" height="${H}" fill="url(#g5)"/>${calPulse(base)}<path class="trace" pathLength="1" d="${pathD(a,i0,i1,M,base)}"/>${extra}<text x="${M+1.3}" y="4.6" class="ld">${label}</text></svg>`;
}
function animateIn(el){el.classList.remove('anim');void el.offsetWidth;el.classList.add('anim');}

/* ============================================================
   Contenido: casos clínicos
   ============================================================ */
const CASES=[
{id:'fa',cfg:'fa',titulo:'Palpitaciones y disnea',
 vineta:'Mujer de 68 años con hipertensión arterial de 10 años de evolución. Acude por palpitaciones y disnea leve de 2 días. Niega dolor torácico. A la exploración tiene pulso irregular con déficit de pulso: la frecuencia en el ápex es mayor que la del pulso radial.',
 signos:['Presión arterial 130/80 milímetros de mercurio','Frecuencia cardiaca 118 por minuto, irregular','Saturación de oxígeno 95 %','Temperatura 36.6 °C'],
 opciones:['Taquicardia sinusal con extrasístoles auriculares frecuentes','Fibrilación auricular con respuesta ventricular rápida','Flutter auricular con conducción variable','Taquicardia auricular multifocal'],
 correcta:1,diagnostico:'Fibrilación auricular con respuesta ventricular rápida',
 explicacion:'Ritmo irregularmente irregular, ausencia de ondas P y ondas fibrilatorias en la línea de base: es la tríada de la fibrilación auricular. Como la frecuencia ventricular supera 100 por minuto, se describe con respuesta ventricular rápida.',
 hallazgos:[
  {t:'Intervalos R–R irregularmente irregulares, sin ningún patrón que se repita',leads:['ritmo']},
  {t:'No hay ondas P; la línea de base ondula con ondas fibrilatorias finas, mejor vistas en V1',leads:['V1','II']},
  {t:'QRS estrecho (menor de 0.12 segundos): la conducción a los ventrículos es normal',leads:['I','V5']},
  {t:'Frecuencia ventricular promedio cercana a 115 por minuto (cuenta los QRS en 6 segundos y multiplica por 10)',leads:['ritmo']}],
 porque:['La taquicardia sinusal es regular y cada QRS tiene delante una onda P positiva en DII. Aquí no hay ondas P y el ritmo es caótico.',null,'En el flutter se ven ondas F en "dientes de sierra" a unos 300 por minuto, más claras en DII, DIII y aVF. Aquí la línea de base es fina e irregular, sin un patrón organizado.','La taquicardia auricular multifocal también es irregular, pero sí tiene ondas P, de al menos tres morfologías distintas. Suele verse en la enfermedad pulmonar obstructiva crónica descompensada.'],
 conducta:['Valora la estabilidad: si hay hipotensión, choque, edema pulmonar o isquemia, realiza cardioversión eléctrica sincronizada.','Si está estable, controla la frecuencia con un betabloqueador (por ejemplo, metoprolol) o un calcioantagonista no dihidropiridínico (diltiazem o verapamilo), este último solo si no hay insuficiencia cardiaca con fracción de expulsión reducida.','Calcula el riesgo embólico con la escala CHA₂DS₂-VA (insuficiencia cardiaca, hipertensión, edad, diabetes, evento vascular cerebral previo, enfermedad vascular). Ella suma 2 puntos (hipertensión y edad de 65 a 74 años), por lo que se recomienda anticoagulación, de preferencia con un anticoagulante oral directo.','Si lleva más de 48 horas o no se sabe cuándo empezó, no la cardiovertas de forma electiva sin 3 semanas de anticoagulación o un ecocardiograma transesofágico que descarte trombo.'],
 perla:'Ritmo irregularmente irregular sin ondas P es fibrilación auricular hasta demostrar lo contrario. Es la arritmia sostenida más frecuente en el adulto.'},

{id:'flutter',cfg:'flutter',titulo:'Palpitaciones regulares en un paciente con enfermedad pulmonar',
 vineta:'Hombre de 62 años con enfermedad pulmonar obstructiva crónica. Refiere palpitaciones regulares y fatiga desde hace 6 horas. Está consciente, orientado y sin dolor torácico.',
 signos:['Presión arterial 125/75 milímetros de mercurio','Frecuencia cardiaca 150 por minuto, regular','Saturación de oxígeno 91 %','Frecuencia respiratoria 20 por minuto'],
 opciones:['Taquicardia sinusal','Taquicardia por reentrada intranodal','Flutter auricular típico con conducción 2:1','Fibrilación auricular'],
 correcta:2,diagnostico:'Flutter auricular típico con conducción 2:1',
 explicacion:'Taquicardia regular de QRS estrecho a exactamente 150 por minuto con ondas F en "dientes de sierra" negativas en la cara inferior y positivas en V1. Las aurículas van a 300 por minuto y el nodo auriculoventricular deja pasar una de cada dos.',
 hallazgos:[
  {t:'Taquicardia regular de QRS estrecho a 150 por minuto',leads:['ritmo']},
  {t:'Ondas F en "dientes de sierra", negativas en DII, DIII y aVF, sin línea isoeléctrica entre ellas',leads:['II','III','aVF']},
  {t:'Ondas F positivas y bien delimitadas en V1',leads:['V1']},
  {t:'Dos ondas F por cada QRS: una de ellas queda escondida dentro del QRS o de la onda T',leads:['ritmo']}],
 porque:['En la taquicardia sinusal cada QRS tiene una onda P normal, la línea de base entre latidos es plana y la frecuencia sube y baja de forma gradual; es raro que se mantenga fija en 150.','En la reentrada intranodal no se ven ondas auriculares entre los complejos (la P queda dentro o justo al final del QRS) y la línea de base es plana, sin dientes de sierra.',null,'La fibrilación auricular es irregularmente irregular. Aquí el R–R es completamente regular.'],
 conducta:['Valora la estabilidad; si está inestable, cardioversión eléctrica sincronizada (el flutter responde a energías bajas).','Si está estable, controla la frecuencia con betabloqueador o calcioantagonista no dihidropiridínico; en el flutter suele ser más difícil que en la fibrilación auricular.','Las maniobras vagales o la adenosina no lo terminan, pero aumentan el bloqueo de forma transitoria y desenmascaran las ondas F, lo que confirma el diagnóstico.','La anticoagulación sigue los mismos criterios que en la fibrilación auricular.','El tratamiento definitivo es la ablación del istmo cavotricuspídeo, con alta tasa de éxito.'],
 perla:'Taquicardia regular de QRS estrecho a 150 por minuto: busca ondas F. Hasta demostrar lo contrario es un flutter 2:1.'},

{id:'tsv',cfg:'tsv',titulo:'Palpitaciones de inicio súbito',
 vineta:'Mujer de 28 años, sin antecedentes de importancia. Mientras subía escaleras inició de forma súbita con palpitaciones que siente "en el cuello". Ha tenido episodios parecidos que terminan de golpe. Niega dolor torácico y síncope.',
 signos:['Presión arterial 112/74 milímetros de mercurio','Frecuencia cardiaca 182 por minuto, regular','Saturación de oxígeno 98 %','Llenado capilar normal'],
 opciones:['Taquicardia sinusal','Taquicardia por reentrada intranodal','Flutter auricular con conducción 2:1','Taquicardia ventricular'],
 correcta:1,diagnostico:'Taquicardia supraventricular por reentrada intranodal',
 explicacion:'Taquicardia regular de QRS estrecho a unos 180 por minuto, sin ondas P visibles antes del QRS. La P retrógrada se esconde al final del QRS y deja una pseudo-r′ en V1 y una pseudo-S en DII. En una mujer joven con inicio y fin súbitos, es el mecanismo más frecuente.',
 hallazgos:[
  {t:'Taquicardia regular de QRS estrecho a unos 180 por minuto',leads:['ritmo']},
  {t:'No se distinguen ondas P antes de los QRS',leads:['II','aVF']},
  {t:'Pseudo-r′ en V1: es la onda P retrógrada pegada al final del QRS',leads:['V1']},
  {t:'Pseudo-S en DII, DIII y aVF por la misma P retrógrada (negativa en la cara inferior)',leads:['II','III','aVF']}],
 porque:['La taquicardia sinusal en reposo rara vez pasa de 150 por minuto en una persona joven sin estrés fisiológico, inicia y termina de forma gradual y tiene ondas P visibles.',null,'En el flutter 2:1 la frecuencia ventricular suele ser cercana a 150 y aparecen ondas F en dientes de sierra en la cara inferior.','La taquicardia ventricular tiene QRS ancho (0.12 segundos o más). Aquí el QRS es estrecho.'],
 conducta:['Si está estable, empieza con maniobras vagales; la más eficaz es la de Valsalva modificada (soplar con fuerza 15 segundos y luego acostar al paciente con las piernas elevadas).','Si no cede, adenosina 6 miligramos intravenosa en bolo rápido seguida de 20 mililitros de solución salina; si no responde, 12 miligramos. Avisa al paciente que sentirá un malestar breve.','Si está inestable, cardioversión eléctrica sincronizada.','Tratamiento definitivo: ablación con catéter de la vía lenta del nodo, con éxito mayor del 95 %.'],
 perla:'Las palpitaciones "en el cuello" (pulsaciones visibles en la yugular por contracción auricular contra la válvula tricúspide cerrada) orientan a reentrada intranodal.'},

{id:'iam',cfg:'iamInf',titulo:'Dolor torácico opresivo',
 vineta:'Hombre de 58 años con diabetes tipo 2 y tabaquismo activo. Presenta dolor opresivo retroesternal de 1 hora de evolución, irradiado a la mandíbula, acompañado de diaforesis y náusea. Campos pulmonares limpios.',
 signos:['Presión arterial 100/60 milímetros de mercurio','Frecuencia cardiaca 62 por minuto','Saturación de oxígeno 94 %','Ingurgitación yugular leve'],
 opciones:['Pericarditis aguda','Infarto agudo de miocardio con elevación del ST de cara inferior','Infarto agudo de miocardio con elevación del ST de cara anterior','Repolarización precoz'],
 correcta:1,diagnostico:'Infarto agudo de miocardio con elevación del ST de cara inferior',
 explicacion:'Elevación convexa del ST en DII, DIII y aVF con depresión en espejo en DI y aVL, en un paciente con dolor típico. La elevación es mayor en DIII que en DII, lo que apunta a oclusión de la coronaria derecha. La hipotensión con pulmones limpios e ingurgitación yugular obliga a pensar en extensión al ventrículo derecho.',
 hallazgos:[
  {t:'Elevación convexa del ST en DII, DIII y aVF (cara inferior)',leads:['II','III','aVF']},
  {t:'Elevación mayor en DIII que en DII: sugiere coronaria derecha',leads:['III','II']},
  {t:'Depresión recíproca (en espejo) del ST en DI y aVL',leads:['I','aVL']},
  {t:'Ondas Q incipientes en DIII y aVF',leads:['III','aVF']}],
 porque:['La pericarditis da elevación difusa y cóncava en casi todas las derivaciones, sin imagen en espejo salvo en aVR y V1, y con depresión del PR. Aquí la elevación es territorial y con cambios recíprocos.',null,'El infarto anterior eleva el ST en V1 a V4. En este trazo las precordiales no tienen elevación.','La repolarización precoz aparece en jóvenes asintomáticos, con elevación cóncava discreta y muesca en el punto J, sobre todo en precordiales, y nunca da depresión recíproca.'],
 conducta:['Toma derivaciones derechas (V4R): una elevación de 0.5 milímetros o más (1 en hombres menores de 30 años) indica infarto del ventrículo derecho. En ese caso evita nitratos y morfina y, si hay hipotensión, administra solución cristaloide.','Ácido acetilsalicílico 150 a 300 miligramos masticado más un inhibidor P2Y12 (por ejemplo, clopidogrel 600 miligramos o ticagrelor 180 miligramos).','Reperfusión urgente: angioplastia primaria si puede hacerse en menos de 120 minutos desde el diagnóstico; si no, fibrinólisis dentro de los primeros 10 minutos tras el diagnóstico, si no hay contraindicaciones.','Vigila bradicardia y bloqueo auriculoventricular: la coronaria derecha irriga el nodo auriculoventricular en la mayoría de las personas.'],
 perla:'Infarto inferior con hipotensión, ingurgitación yugular y pulmones limpios: piensa en el ventrículo derecho y no des nitratos.'},

{id:'peri',cfg:'peri',titulo:'Dolor torácico que cambia con la postura',
 vineta:'Hombre de 24 años con un cuadro de vías respiratorias altas hace 10 días. Presenta dolor torácico punzante que empeora al inspirar y al acostarse, y mejora al sentarse inclinado hacia adelante. Se ausculta frote pericárdico.',
 signos:['Presión arterial 118/72 milímetros de mercurio','Frecuencia cardiaca 104 por minuto','Temperatura 37.9 °C','Saturación de oxígeno 97 %'],
 opciones:['Infarto agudo de miocardio con elevación del ST anterolateral','Pericarditis aguda','Repolarización precoz','Tromboembolia pulmonar'],
 correcta:1,diagnostico:'Pericarditis aguda',
 explicacion:'Elevación del ST difusa, cóncava ("en silla de montar"), que no respeta un territorio coronario, con depresión del PR. En aVR todo va al revés: depresión del ST y elevación del PR. Junto con el dolor pleurítico postural y el frote, el diagnóstico es claro.',
 hallazgos:[
  {t:'Elevación del ST difusa y cóncava en DI, DII, aVF y V2 a V6',leads:['I','II','aVF','V2','V3','V4','V5','V6']},
  {t:'Depresión del segmento PR, más visible en DII y en las precordiales',leads:['II','V4','V5']},
  {t:'aVR "al revés": depresión del ST y elevación del PR',leads:['aVR']},
  {t:'Taquicardia sinusal',leads:['ritmo']}],
 porque:['El infarto eleva el ST en un territorio coronario, con forma convexa, depresión recíproca en las derivaciones opuestas y, con el tiempo, ondas Q.',null,'La repolarización precoz es asintomática, no deprime el PR y la elevación del ST en V6 es pequeña comparada con la altura de la onda T.','La tromboembolia pulmonar suele dar taquicardia sinusal, patrón S1Q3T3, ondas T invertidas de V1 a V4 o bloqueo de rama derecha, no una elevación difusa del ST.'],
 conducta:['Ibuprofeno 600 miligramos cada 8 horas por 1 a 2 semanas, o ácido acetilsalicílico 750 a 1000 miligramos cada 8 horas, con protección gástrica.','Agrega colchicina 0.5 miligramos cada 12 horas (cada 24 horas si pesa menos de 70 kilogramos) durante 3 meses para reducir recurrencias.','Solicita ecocardiograma para descartar derrame pericárdico y taponamiento.','Restringe el ejercicio intenso hasta que se resuelvan los síntomas y se normalicen los marcadores.','El diagnóstico requiere 2 de 4 criterios: dolor típico, frote, cambios electrocardiográficos característicos o derrame pericárdico nuevo.'],
 perla:'Elevación difusa y cóncava del ST, PR deprimido y aVR al revés: pericarditis.'},

{id:'hk',cfg:'hk',titulo:'Debilidad en un paciente en hemodiálisis',
 vineta:'Hombre de 55 años con enfermedad renal crónica en hemodiálisis. Faltó a sus dos últimas sesiones. Acude por debilidad generalizada y hormigueo en las extremidades.',
 signos:['Presión arterial 150/90 milímetros de mercurio','Frecuencia cardiaca 72 por minuto','Saturación de oxígeno 96 %','Edema de miembros inferiores'],
 opciones:['Infarto hiperagudo de cara anterior','Hiperpotasemia','Hipercalcemia','Hipopotasemia'],
 correcta:1,diagnostico:'Hiperpotasemia',
 explicacion:'Ondas T altas, picudas, estrechas y simétricas, con P aplanadas, PR prolongado y QRS discretamente ancho, en un paciente renal que no se dializó. Es la secuencia típica de la hiperpotasemia moderada a grave.',
 hallazgos:[
  {t:'Ondas T altas, picudas, de base estrecha y simétricas, sobre todo de V2 a V4',leads:['V2','V3','V4']},
  {t:'Ondas P aplanadas y PR prolongado (alrededor de 0.22 segundos)',leads:['II','ritmo']},
  {t:'QRS discretamente ensanchado',leads:['V1','I']}],
 porque:['En el infarto hiperagudo las T también son altas, pero de base ancha y asimétricas, limitadas a un territorio y con dolor torácico; no aplanan la P ni ensanchan el QRS.',null,'La hipercalcemia acorta el intervalo QT; no produce T picudas.','La hipopotasemia hace lo contrario: T aplanadas, onda U prominente, depresión del ST e intervalo QT (U) prolongado.'],
 conducta:['Monitoreo cardiaco continuo y potasio sérico urgente (no esperes el resultado para tratar si el trazo es sugestivo).','Gluconato de calcio al 10 %, 10 mililitros intravenoso en 2 a 3 minutos; repite si persisten los cambios. Estabiliza la membrana, pero no baja el potasio.','Mete el potasio a la célula: insulina rápida 10 unidades intravenosa con 25 gramos de glucosa (50 mililitros de dextrosa al 50 %) y salbutamol nebulizado 10 a 20 miligramos.','Saca el potasio del cuerpo: en este paciente, hemodiálisis urgente. Bicarbonato solo si hay acidosis metabólica.'],
 perla:'Secuencia de la hiperpotasemia: T picuda, luego P aplanada y PR largo, después QRS ancho, onda sinusoidal y finalmente fibrilación ventricular o asistolia.'},

{id:'bri',cfg:'bri',titulo:'Disnea de esfuerzo en un paciente hipertenso',
 vineta:'Hombre de 66 años, hipertenso de larga evolución con mal apego al tratamiento. Refiere disnea de medianos esfuerzos progresiva en los últimos 3 meses. Se le toma electrocardiograma en la consulta. No tiene dolor torácico.',
 signos:['Presión arterial 150/95 milímetros de mercurio','Frecuencia cardiaca 78 por minuto','Saturación de oxígeno 96 %','Choque de punta desplazado'],
 opciones:['Bloqueo de rama derecha del haz de His','Bloqueo de rama izquierda del haz de His','Hipertrofia ventricular izquierda con patrón de sobrecarga','Infarto anterior extenso'],
 correcta:1,diagnostico:'Bloqueo completo de rama izquierda del haz de His',
 explicacion:'QRS ancho (alrededor de 0.15 segundos) con complejo QS profundo en V1, R ancha y mellada sin onda q septal en DI, aVL y V6, y ST-T en sentido opuesto al QRS. El impulso activa primero el ventrículo derecho y después, lentamente, el izquierdo.',
 hallazgos:[
  {t:'QRS ancho, de unos 0.15 segundos',leads:['ritmo']},
  {t:'Complejo QS ancho y profundo en V1 a V3',leads:['V1','V2','V3']},
  {t:'R ancha y mellada, sin onda q septal, en DI, aVL y V6',leads:['I','aVL','V6']},
  {t:'ST-T discordante (en sentido opuesto al QRS): es un cambio secundario esperado',leads:['V1','V6','I']}],
 porque:['El bloqueo de rama derecha da rSR′ ("orejas de conejo") en V1 y S ancha en DI y V6. Aquí V1 es negativo y la lateral tiene R ancha.',null,'La hipertrofia ventricular izquierda aumenta el voltaje, pero el QRS mide menos de 0.12 segundos y conserva la q septal en DI y V6.','El infarto anterior da elevación primaria del ST con dolor y ondas Q en V1 a V4 con QRS de duración normal. Aquí no hay dolor y el patrón completo es de bloqueo de rama.'],
 conducta:['Busca cardiopatía estructural: ecocardiograma para valorar miocardiopatía, cardiopatía hipertensiva o valvulopatía aórtica.','Optimiza el control de la presión arterial.','Si un paciente con bloqueo de rama izquierda llega con dolor torácico, aplica los criterios de Sgarbossa: elevación del ST concordante de 1 milímetro o más, depresión del ST concordante de 1 milímetro o más en V1 a V3, o elevación discordante desproporcionada.','Un bloqueo de rama izquierda con dolor e inestabilidad hemodinámica se maneja como equivalente de infarto con elevación del ST.'],
 perla:'En el bloqueo de rama izquierda el ST-T va en sentido contrario al QRS. Lo anormal, y sospechoso de isquemia, es que vaya en el mismo sentido.'},

{id:'mob2',cfg:'mobitz2',titulo:'Mareo y casi síncope',
 vineta:'Mujer de 74 años con mareo y dos episodios de casi síncope en la última semana. No toma betabloqueadores, calcioantagonistas ni digoxina.',
 signos:['Presión arterial 110/70 milímetros de mercurio','Frecuencia cardiaca 56 por minuto','Saturación de oxígeno 96 %','Glucosa capilar 104 miligramos por decilitro'],
 opciones:['Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Bloqueo auriculoventricular de segundo grado Mobitz II','Bloqueo auriculoventricular completo','Bloqueo auriculoventricular de primer grado'],
 correcta:1,diagnostico:'Bloqueo auriculoventricular de segundo grado Mobitz II',
 explicacion:'Ondas P regulares; los latidos conducidos tienen PR constante y, de pronto, una P no conduce sin alargamiento previo del PR. El QRS ancho con morfología de bloqueo de rama derecha indica enfermedad del sistema de conducción por debajo del haz de His.',
 hallazgos:[
  {t:'Ondas P regulares a 75 por minuto',leads:['ritmo']},
  {t:'PR constante (0.20 segundos) en todos los latidos conducidos',leads:['ritmo','II']},
  {t:'Una onda P no conducida de forma súbita: conducción 4:3',leads:['ritmo']},
  {t:'QRS ancho con morfología de bloqueo de rama derecha: lesión infrahisiana',leads:['V1','I','V6']}],
 porque:['En el Mobitz I el PR se alarga latido a latido hasta que una P no conduce, y el PR que sigue a la pausa es el más corto. Aquí el PR no cambia.',null,'En el bloqueo completo ninguna P conduce: P y QRS van cada uno a su ritmo y el PR varía sin patrón.','En el primer grado todas las P conducen, solo que con PR mayor de 0.20 segundos.'],
 conducta:['Tiene indicación de marcapasos definitivo aun sin síntomas, por el alto riesgo de progresar a bloqueo completo.','Si se vuelve inestable: atropina 1 miligramo intravenosa cada 3 a 5 minutos hasta 3 miligramos (suele ser poco eficaz en bloqueo infrahisiano), marcapasos transcutáneo e infusión de dopamina (5 a 20 microgramos por kilogramo por minuto) o adrenalina (2 a 10 microgramos por minuto).','Descarta causas reversibles: isquemia, hiperpotasemia y fármacos.'],
 perla:'Mobitz II, sobre todo con QRS ancho, es una lesión por debajo del nodo: necesita marcapasos.'},

{id:'bavc',cfg:'bavc',titulo:'Síncope en un adulto mayor',
 vineta:'Hombre de 80 años traído por síncope al levantarse de la cama. Refiere fatiga intensa desde hace varios días. Está pálido y con piel fría.',
 signos:['Presión arterial 88/56 milímetros de mercurio','Frecuencia cardiaca 37 por minuto','Saturación de oxígeno 93 %','Llenado capilar de 4 segundos'],
 opciones:['Bradicardia sinusal','Bloqueo auriculoventricular de segundo grado Mobitz II con conducción 2:1','Bloqueo auriculoventricular completo (tercer grado)','Ritmo idioventricular acelerado'],
 correcta:2,diagnostico:'Bloqueo auriculoventricular completo (tercer grado) con escape ventricular',
 explicacion:'Las ondas P marchan regulares a unos 80 por minuto y los QRS, anchos, van por su lado a 37 por minuto. No hay relación entre ellos (disociación auriculoventricular): ninguna P conduce y el ventrículo late con un ritmo de escape. Con hipotensión y mala perfusión, está inestable.',
 hallazgos:[
  {t:'Ondas P regulares a unos 80 por minuto que "marchan" a través de todo el trazo',leads:['ritmo']},
  {t:'QRS regulares a 37 por minuto, independientes de las P (disociación auriculoventricular)',leads:['ritmo']},
  {t:'PR completamente variable: algunas P caen dentro del QRS o de la onda T',leads:['II','ritmo']},
  {t:'QRS ancho: el escape nace en el ventrículo',leads:['V1','I']}],
 porque:['En la bradicardia sinusal cada QRS va precedido de una P con PR constante.','En el Mobitz II 2:1 hay exactamente dos P por cada QRS y el PR de los latidos conducidos es siempre el mismo.',null,'El ritmo idioventricular acelerado tiene una frecuencia de 40 a 110 por minuto, suele aparecer tras la reperfusión de un infarto y no se acompaña de P regulares más rápidas que los QRS.'],
 conducta:['Está inestable: marcapasos transcutáneo inmediato.','Mientras se prepara: atropina 1 miligramo intravenosa (poco eficaz con escape ventricular) e infusión de dopamina o adrenalina.','Después, marcapasos transvenoso temporal y, si no hay causa reversible, marcapasos definitivo.','Busca causas reversibles: infarto inferior, hiperpotasemia, betabloqueadores, calcioantagonistas y digoxina.'],
 perla:'En el bloqueo completo "las P van por su lado y los QRS por el suyo": mide los P–P y los R–R por separado; ambos son regulares, pero no guardan relación.'},

{id:'tv',cfg:'tv',titulo:'Taquicardia en un paciente con infarto previo',
 vineta:'Hombre de 63 años con infarto de miocardio anterior hace 3 años. Acude por palpitaciones y mareo de 40 minutos de evolución. Está consciente, sin dolor torácico y sin datos de edema pulmonar.',
 signos:['Presión arterial 104/68 milímetros de mercurio','Frecuencia cardiaca 170 por minuto, regular','Saturación de oxígeno 95 %','Ondas a cañón intermitentes en el pulso yugular'],
 opciones:['Taquicardia supraventricular con conducción aberrante','Taquicardia ventricular monomórfica sostenida','Flutter auricular con bloqueo de rama','Fibrilación auricular preexcitada'],
 correcta:1,diagnostico:'Taquicardia ventricular monomórfica sostenida',
 explicacion:'Taquicardia regular de QRS muy ancho con eje extremo (QRS positivo en aVR) y relación R/S menor de 1 en V6. Las ondas a cañón en el pulso yugular delatan disociación auriculoventricular: las aurículas laten por su cuenta. En un paciente con cicatriz de infarto, toda taquicardia de complejo ancho es ventricular hasta demostrar lo contrario.',
 hallazgos:[
  {t:'Taquicardia regular de QRS muy ancho (alrededor de 0.17 segundos) a 170 por minuto',leads:['ritmo']},
  {t:'Eje extremo: QRS negativo en DI y aVF y positivo en aVR',leads:['I','aVF','aVR']},
  {t:'R dominante en V1 y relación R/S menor de 1 en V6',leads:['V1','V6']},
  {t:'Sin ondas P que precedan a los QRS; las ondas a cañón en la yugular indican disociación auriculoventricular',leads:['ritmo','II']}],
 porque:['La aberrancia reproduce una morfología típica de bloqueo de rama, con eje habitualmente normal y sin disociación auriculoventricular. El antecedente de infarto inclina fuertemente hacia origen ventricular.',null,'El flutter con bloqueo de rama suele ir a 150 por minuto y deja ver ondas F en la cara inferior.','La fibrilación auricular preexcitada es irregular, con QRS de anchura cambiante de un latido a otro.'],
 conducta:['Está estable: amiodarona 150 miligramos intravenosa en 10 minutos (se puede repetir), seguida de infusión de 1 miligramo por minuto durante 6 horas; la procainamida es alternativa.','Si se vuelve inestable o no responde: cardioversión eléctrica sincronizada.','No uses verapamilo ni diltiazem en una taquicardia de complejo ancho: pueden causar colapso hemodinámico.','Después: estudio de cardiopatía isquémica y valoración de desfibrilador automático implantable.'],
 perla:'Taquicardia de complejo ancho en un paciente con infarto previo: es taquicardia ventricular hasta demostrar lo contrario, aunque esté estable.'}
];
/* Versión 1.4: casos de lectura nuevos (v14-datos.js) */
if(window.LEC_EXTRA){CASES.push(...window.LEC_EXTRA.cases);}

/* ============================================================
   Estado
   ============================================================ */
const S={cur:0,answers:store.get('answers',{}),review:null,votes:{},fsEntered:false};
const saveAnswers=()=>store.set('answers',S.answers);
const HCOL=['#0a84ff','#ff9f0a','#bf5af2','#30b0c7','#ff375f'];
const LETTERS='ABCD';

/* ============================================================
   Pantallas
   ============================================================ */
const WAVES=[
 {id:'P',name:'Onda P',color:'#0a84ff',r:[0.22,0.335],que:'Despolarización de las aurículas: primero la derecha y luego la izquierda.',normal:'Duración menor de 0.12 segundos (3 cuadritos) y amplitud menor de 2.5 milímetros. Positiva en DI, DII y aVF; negativa en aVR; en V1 puede ser bifásica.',busca:'Que exista, que sea igual en todos los latidos y que cada P vaya seguida de un QRS.',
  como:'Mídela en DII, donde se ve mejor: del inicio al final de la onda y del nivel de la línea de base a su punta.',
  alt:['Alta (2.5 milímetros o más en DII): crecimiento auricular derecho, la «P pulmonar» de la enfermedad pulmonar.','Ancha y mellada (0.12 segundos o más): crecimiento auricular izquierdo, la «P mitral».','Negativa en DII y aVF: ritmo de la unión o auricular bajo; positiva en aVR con DI negativa: electrodos de los brazos invertidos o dextrocardia.','Ausente: fibrilación auricular, ritmo de la unión, hiperpotasemia grave.','Varias formas distintas: taquicardia auricular multifocal o marcapasos migratorio.'],
  perla:'Busca la P en DII y en V1. Si no la encuentras, sospecha que está escondida en la T del latido previo.'},
 {id:'PR',name:'Intervalo PR',color:'#5e5ce6',r:[0.22,0.38],interval:true,que:'Del inicio de la P al inicio del QRS: el tiempo que tarda el impulso en cruzar aurículas, nodo auriculoventricular y sistema de His-Purkinje.',normal:'0.12 a 0.20 segundos (de 3 a 5 cuadritos).',busca:'Largo: bloqueos auriculoventriculares. Corto con onda delta: preexcitación.',
  como:'Del inicio de la onda P al primer movimiento del QRS (sea onda Q o R). Usa la derivación donde el PR se vea más largo.',
  alt:['Mayor de 0.20 segundos y constante: bloqueo auriculoventricular de primer grado.','Se alarga latido a latido hasta que una P no conduce: Mobitz I (Wenckebach).','Menor de 0.12 segundos con onda delta: Wolff-Parkinson-White. Sin onda delta: ritmo de la unión o conducción acelerada.','Variable sin relación entre P y QRS: bloqueo completo o disociación auriculoventricular.'],
  perla:'El PR depende sobre todo del nodo auriculoventricular: se alarga con betabloqueadores, calcioantagonistas, digoxina y tono vagal.'},
 {id:'Seg',lb:'PR',name:'Segmento PR',color:'#64d2ff',r:[0.335,0.378],que:'Del final de la P al inicio del QRS: el impulso cruza el nodo auriculoventricular y el haz de His. Es la línea de base de referencia.',normal:'Isoeléctrico. Sirve de referencia para medir si el ST está elevado o deprimido.',busca:'Depresión del segmento PR: pericarditis aguda (con elevación del PR en aVR).',
  como:'Compáralo con la línea TP (entre la T y la siguiente P). Si los dos están al mismo nivel, úsalo como cero para medir el ST.',
  alt:['Depresión difusa con elevación en aVR: pericarditis aguda.','Depresión en infarto auricular (raro).'],
  perla:'Mide el ST tomando como referencia el segmento PR, no la línea TP, cuando la frecuencia es alta.'},
 {id:'QRS',name:'Complejo QRS',color:'#ff375f',r:[0.378,0.472],que:'Despolarización de los ventrículos. Onda Q: primera deflexión negativa. Onda R: primera positiva. Onda S: negativa después de la R.',normal:'Menor de 0.12 segundos (lo habitual es 0.08 a 0.10 segundos). La R crece de V1 a V6 y la transición (R igual a S) está en V3 o V4.',busca:'Anchura, morfología en V1 y V6, voltaje y ondas Q patológicas.',
  como:'Del primer movimiento después del PR al punto J. Mídelo en la derivación donde se vea más ancho.',
  alt:['0.12 segundos o más: bloqueo de rama, ritmo ventricular, marcapasos, hiperpotasemia o preexcitación.','Voltaje alto: hipertrofia ventricular (Sokolow-Lyon: S en V1 más R en V5 o V6 de 35 milímetros o más).','Voltaje bajo (menos de 5 milímetros en extremidades): derrame pericárdico, obesidad, enfisema, hipotiroidismo.','Onda Q patológica (0.04 segundos o más, o de un cuarto de la R o más, en dos derivaciones contiguas): infarto previo.','Alternancia eléctrica (un QRS alto y uno bajo): derrame pericárdico con taponamiento.'],
  perla:'Mira siempre V1 y V6 juntos: ahí se reconocen los bloqueos de rama de un vistazo.'},
 {id:'ST',name:'Segmento ST',color:'#ff9f0a',r:[0.472,0.55],que:'Del punto J (final del QRS) al inicio de la onda T: los ventrículos están completamente despolarizados.',normal:'Isoeléctrico, a la misma altura que el segmento PR. Puede haber elevación cóncava menor de 1 milímetro en V2 y V3 en jóvenes (repolarización precoz).',busca:'Elevación o depresión: lesión, isquemia o pericarditis.',
  como:'Mide la altura en el punto J (donde termina el QRS) con respecto al segmento PR. Compara siempre dos derivaciones contiguas.',
  alt:['Elevación convexa en un territorio con imagen en espejo: infarto con elevación del ST.','Elevación cóncava y difusa con PR deprimido: pericarditis.','Depresión horizontal o descendente: isquemia subendocárdica o imagen en espejo.','Depresión «en cubeta»: efecto de la digoxina.','Elevación en V1 a V3 en «aleta de tiburón» con T negativa: patrón de Brugada.'],
  perla:'Una depresión del ST en V1 a V3 puede ser un infarto posterior: pide V7, V8 y V9.'},
 {id:'T',name:'Onda T',color:'#30b0c7',r:[0.55,0.758],que:'Repolarización de los ventrículos.',normal:'Asimétrica (sube lento y baja rápido) y en el mismo sentido que el QRS. Positiva en DI, DII y de V3 a V6; negativa en aVR; variable en DIII, aVL y V1. Menor de 5 milímetros en extremidades y de 10 en precordiales.',busca:'T picuda, invertida o aplanada.',
  como:'Observa su forma, su dirección respecto al QRS y su altura. Termina donde la rama descendente toca la línea de base.',
  alt:['Alta, picuda, estrecha y simétrica: hiperpotasemia.','Hiperaguda (ancha y alta): fase muy temprana del infarto.','Invertida y simétrica: isquemia, síndrome de Wellens, tromboembolia pulmonar (V1 a V4), hemorragia subaracnoidea (T gigantes).','Aplanada con onda U: hipopotasemia.','Opuesta al QRS en bloqueo de rama o hipertrofia: cambio secundario esperado.'],
  perla:'Una T nueva invertida en V2 y V3 en un paciente que ya no tiene dolor puede ser Wellens: no le hagas prueba de esfuerzo.'},
 {id:'QT',name:'Intervalo QT',color:'#bf5af2',r:[0.378,0.758],interval:true,que:'Del inicio del QRS al final de la T: toda la actividad eléctrica de los ventrículos.',normal:'QT corregido menor de 0.45 segundos en hombres y de 0.46 segundos en mujeres.',busca:'Prolongado: riesgo de torsade de pointes.',
  como:'Del inicio del QRS al final de la T en DII o V5. Corrígelo con la frecuencia (Bazett: QT entre la raíz cuadrada del intervalo R–R en segundos).',
  alt:['Largo: hipopotasemia, hipomagnesemia, hipocalcemia, fármacos (macrólidos, quinolonas, haloperidol, ondansetrón, amiodarona), síndrome congénito.','Corto: hipercalcemia, digoxina, síndrome de QT corto congénito.'],
  perla:'Regla rápida: con frecuencia de 60 a 100, si el QT ocupa más de la mitad del R–R, probablemente está largo.'}
];
/* Otros elementos del trazo que no se ven en el latido normal ampliado */
const EXTRAS=[
 ['Onda Q','#ff375f','Primera deflexión negativa del QRS. Las q septales pequeñas en DI, aVL, V5 y V6 son normales.','Patológica si dura 0.04 segundos o más, o si su profundidad alcanza un cuarto de la R o más, en dos derivaciones contiguas: necrosis (infarto previo).'],
 ['Punto J','#ff9f0a','Donde termina el QRS y empieza el ST. Ahí se mide la elevación o depresión del ST.','Onda J de Osborn (una joroba en el punto J): hipotermia, hipercalcemia grave.'],
 ['Onda U','#30d158','Pequeña onda después de la T, en el mismo sentido que ella; se ve mejor en V2 y V3 con frecuencias bajas.','Prominente (más de 1 milímetro o mayor que la T): hipopotasemia, fármacos antiarrítmicos. Invertida: isquemia.'],
 ['Onda delta','#5e5ce6','Empastamiento al inicio del QRS que acorta el PR: el impulso entra a los ventrículos por una vía accesoria.','PR corto, onda delta y QRS ancho: patrón de Wolff-Parkinson-White.'],
 ['Intervalo R–R','#8e8e93','Distancia entre dos ondas R. De ahí se calcula la frecuencia: 1500 entre los cuadritos del R–R.','Irregular: fibrilación auricular, extrasístoles, arritmia sinusal (cambia con la respiración).'],
 ['Onda épsilon','#bf5af2','Pequeña muesca al final del QRS en V1 a V3.','Displasia arritmogénica del ventrículo derecho.']];

const STEPS=[
{n:1,id:'ritmo',title:'Ritmo',q:'¿Es ritmo sinusal? ¿Es regular?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Criterios de ritmo sinusal</h4><ul class="clean"><li>Una onda P antes de cada QRS y un QRS después de cada P.</li><li>P positiva en DI, DII y aVF y negativa en aVR.</li><li>Intervalo PR constante.</li><li>Frecuencia entre 60 y 100 por minuto.</li></ul></div>
  <div class="lcard"><h4>¿Regular o irregular?</h4><p>Marca dos R consecutivas en el borde de una hoja y deslízala por la tira de ritmo. Si las distancias R–R coinciden, el ritmo es regular.</p><div class="warn-box"><strong>Irregularmente irregular</strong> (sin ningún patrón): fibrilación auricular, flutter con conducción variable o taquicardia auricular multifocal.</div></div></div>
  <div class="lcard"><h4>Compara los ritmos en DII</h4><div id="cmpRitmo"></div></div>`},
{n:2,id:'frecuencia',title:'Frecuencia',q:'¿A cuántos latidos por minuto van los ventrículos?',
 body:`<div class="grid3">
  <div class="lcard"><h4>Regla del 300</h4><p>Divide 300 entre los cuadros grandes que hay entre dos R.</p><p class="muted small">Secuencia para memorizar: 300, 150, 100, 75, 60, 50.</p></div>
  <div class="lcard"><h4>Regla del 1500</h4><p>Divide 1500 entre los cuadritos entre dos R. Es la más precisa en ritmos regulares rápidos.</p></div>
  <div class="lcard"><h4>Regla de los 6 segundos</h4><p>Cuenta los QRS en 30 cuadros grandes (6 segundos) y multiplica por 10. Úsala en ritmos irregulares.</p></div></div>
  <div class="lcard"><h4>Prueba con el deslizador</h4><input type="range" id="rate" min="40" max="180" step="5" value="75"><div class="strip-wrap" id="rateStrip"></div><div class="result" id="rateOut"></div></div>
  <div class="normal-box"><strong>Normal:</strong> 60 a 100 por minuto. Bradicardia: menos de 60. Taquicardia: más de 100.</div>`},
{n:3,id:'eje',title:'Eje eléctrico',q:'¿Hacia dónde apunta la despolarización ventricular en el plano frontal?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Método de DI y aVF</h4><p>Mira si el QRS es predominantemente positivo o negativo en DI y en aVF. Si DI es positivo y aVF negativo, usa DII para desempatar.</p><div id="axisCtl"></div><div class="result" id="axisOut"></div></div>
  <div class="lcard axis-wrap" id="axisSvg"></div></div>
  <div class="grid2" style="margin-top:18px">
  <div class="lcard"><h4>Desviación a la izquierda (−30° a −90°)</h4><ul class="clean"><li>Hemibloqueo anterior izquierdo (la causa más común).</li><li>Hipertrofia ventricular izquierda.</li><li>Infarto de cara inferior.</li></ul></div>
  <div class="lcard"><h4>Desviación a la derecha (+90° a +180°)</h4><ul class="clean"><li>Hipertrofia ventricular derecha.</li><li>Tromboembolia pulmonar y enfermedad pulmonar obstructiva crónica.</li><li>Hemibloqueo posterior izquierdo.</li><li>Puede ser normal en jóvenes delgados.</li></ul></div></div>
  <div class="normal-box"><strong>Normal:</strong> entre −30° y +90°.</div>`},
{n:4,id:'ppr',title:'Onda P e intervalo PR',q:'¿Las aurículas son normales y el impulso pasa bien a los ventrículos?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Onda P</h4><ul class="clean"><li>Normal: menor de 0.12 segundos y menor de 2.5 milímetros en DII; en V1 puede ser bifásica.</li><li>Crecimiento auricular derecho: P de 2.5 milímetros o más en DII ("P pulmonar").</li><li>Crecimiento auricular izquierdo: P de 0.12 segundos o más y mellada en DII ("P mitral"), con componente negativo terminal en V1 de al menos 1 milímetro de profundidad y 0.04 segundos de duración.</li></ul></div>
  <div class="lcard"><h4>Intervalo PR</h4><ul class="clean"><li>Normal: 0.12 a 0.20 segundos.</li><li>Largo y constante: bloqueo de primer grado.</li><li>Se alarga hasta que falla un QRS: Mobitz I (Wenckebach).</li><li>Constante, con P que de pronto no conducen: Mobitz II.</li><li>P y QRS sin relación: bloqueo completo.</li><li>Corto con onda delta: preexcitación (Wolff-Parkinson-White).</li></ul></div></div>
  <div class="lcard"><h4>Compara los bloqueos auriculoventriculares en DII</h4><div id="cmpPR"></div></div>`},
{n:5,id:'qrs',title:'Complejo QRS',q:'¿Qué tan ancho es, qué forma tiene en V1 y V6, qué voltaje y hay ondas Q?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Anchura y bloqueos de rama</h4><ul class="clean"><li>Normal: menor de 0.12 segundos. Si mide 0.12 segundos o más, piensa en bloqueo de rama, ritmo ventricular, marcapasos, hiperpotasemia o preexcitación.</li><li>Bloqueo de rama derecha: rSR′ en V1 ("orejas de conejo") y S ancha en DI y V6.</li><li>Bloqueo de rama izquierda: QS o rS ancho en V1 y R ancha mellada, sin q septal, en DI, aVL y V6.</li></ul></div>
  <div class="lcard"><h4>Voltaje y ondas Q</h4><ul class="clean"><li>Hipertrofia ventricular izquierda (Sokolow-Lyon): S en V1 más R en V5 o V6 de 35 milímetros o más.</li><li>Cornell: R en aVL más S en V3 mayor de 28 milímetros en hombres o de 20 milímetros en mujeres.</li><li>Q patológica: 0.04 segundos o más de duración, o un cuarto de la R o más de profundidad, en dos derivaciones contiguas.</li><li>Progresión de R: crece de V1 a V6 y la transición (R igual a S) está en V3 o V4.</li></ul></div></div>
  <div class="lcard"><h4>Mira siempre V1 y V6</h4><div id="cmpQRS"></div></div>`},
{n:6,id:'stt',title:'Segmento ST y onda T',q:'¿Hay lesión, isquemia o un trastorno de la repolarización?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Elevación significativa del ST</h4><p class="muted small">Quinta definición universal del infarto (2026), medida en el punto J.</p><ul class="clean"><li>1 milímetro o más en dos derivaciones contiguas.</li><li>En V2 y V3: 2 milímetros o más en hombres de 40 años o más; 2.5 milímetros o más en hombres menores de 40; 1.5 milímetros o más en mujeres.</li><li>Depresión horizontal o descendente de 0.5 milímetros o más, o T invertida mayor de 1 milímetro, nuevas y en dos contiguas: isquemia.</li></ul></div>
  <div class="lcard"><h4>Reconoce el patrón</h4><ul class="clean"><li>Convexa, en un territorio y con imagen en espejo: infarto.</li><li>Cóncava, difusa y con PR deprimido: pericarditis.</li><li>T picudas, estrechas y simétricas: hiperpotasemia.</li><li>ST-T opuesto al QRS en bloqueo de rama o hipertrofia: cambio secundario esperado.</li><li>T normal: positiva en DI, DII y de V3 a V6, negativa en aVR, variable en DIII, aVL y V1.</li></ul></div></div>
  <div class="lcard"><h4>Compara las formas del ST y la T</h4><div id="cmpST"></div></div>`},
{n:7,id:'qt',title:'Intervalo QT',q:'¿La repolarización dura lo que debe para esta frecuencia?',
 body:`<div class="grid2">
  <div class="lcard"><h4>Cómo medirlo</h4><ul class="clean"><li>Del inicio del QRS al final de la onda T, de preferencia en DII o V5.</li><li>Corrígelo según la frecuencia. Bazett: QT ÷ raíz cuadrada del R–R (en segundos). Fridericia es más exacta con frecuencias altas.</li><li>Regla rápida: con frecuencia entre 60 y 100, el QT es normal si mide menos de la mitad del R–R.</li></ul><div class="normal-box"><strong>Normal:</strong> QT corregido menor de 0.45 segundos en hombres y de 0.46 segundos en mujeres. Mayor de 0.50 segundos: alto riesgo de torsade de pointes.</div></div>
  <div class="lcard"><h4>Calculadora de QT corregido</h4><div class="calc"><label>QT medido (milisegundos)<input type="number" id="qtIn" value="400" min="200" max="700"></label><label>Frecuencia cardiaca (por minuto)<input type="number" id="hrIn" value="75" min="30" max="220"></label><label>Sexo<select id="sexIn"><option value="h">Hombre</option><option value="m">Mujer</option></select></label></div><div class="result" id="qtOut"></div></div></div>
  <div class="grid2" style="margin-top:18px"><div class="lcard"><h4>QT largo: causas que debes buscar</h4><ul class="clean"><li>Hipopotasemia, hipomagnesemia e hipocalcemia.</li><li>Fármacos: macrólidos, quinolonas, haloperidol, ondansetrón, amiodarona, antidepresivos tricíclicos.</li><li>Síndrome de QT largo congénito.</li><li>Bradicardia intensa e isquemia.</li></ul></div><div class="lcard"><h4>QT corto</h4><ul class="clean"><li>Hipercalcemia.</li><li>Efecto de la digoxina.</li><li>Síndrome de QT corto congénito (raro).</li></ul></div></div>`}
];

function stepScreen(st){return{id:'paso'+st.n,title:'Paso '+st.n+': '+st.title,group:'Lectura en 7 pasos',
  render:()=>`<div class="step-head"><span class="step-num">${st.n}</span><div><p class="eyebrow">Paso ${st.n} de 7</p><h2>${st.title}</h2><p class="q">${st.q}</p></div></div>${st.body}`,
  init:()=>STEP_INIT[st.id]&&STEP_INIT[st.id]()};}

/* Comparadores */
function comparator(host,opts){
  const root=typeof host==='string'?$(host):host;if(!root)return;
  root.innerHTML=`<div class="seg">${opts.map((o,i)=>`<button data-i="${i}">${o.label}</button>`).join('')}</div><div class="cmp-view strip-wrap"></div><p class="cmp-note"></p>`;
  const view=$('.cmp-view',root),note=$('.cmp-note',root);
  function show(i){$$('.seg button',root).forEach((b,j)=>b.classList.toggle('on',j===i));const o=opts[i],s=getSig(o.cfg);
    view.innerHTML=(o.leads||['II']).map(l=>stripSVG(s[l],{label:leadName(l),dur:o.dur||6,t0:o.t0||0})).join('');note.innerHTML=o.note||'';animateIn(view);}
  $$('.seg button',root).forEach(b=>b.onclick=()=>show(+b.dataset.i));show(0);
}
const STEP_INIT={
 ritmo(){comparator('#cmpRitmo',[
  {label:'Sinusal',cfg:'normal',note:'Cada QRS tiene su P positiva delante, PR constante y R–R regular.'},
  {label:'Fibrilación auricular',cfg:'fa',note:'Sin ondas P, línea de base ondulante y R–R irregularmente irregular.'},
  {label:'Flutter auricular',cfg:'flutter',note:'Ondas F en dientes de sierra a 300 por minuto; aquí conduce una de cada dos.'},
  {label:'Reentrada intranodal',cfg:'tsv',note:'Taquicardia regular de QRS estrecho sin P visibles antes del QRS.'}]);},
 frecuencia(){
  const sl=$('#rate'),view=$('#rateStrip'),out=$('#rateOut');let tmr;
  function upd(){const r=+sl.value,rr=60/r;const s=synth(sinus({rate:r,seed:5,jitter:0,start:0.5}),['II']);
   const x1=10+(0.54)*25,x2=x1+rr*25;
   const extra=`<path d="M${x1} 25.5V27.5H${x2}V25.5" fill="none" stroke="var(--accent)" stroke-width=".35"/><text x="${(x1+x2)/2}" y="29.4" text-anchor="middle" class="ld" style="fill:var(--accent)">${(300/r).toFixed(1)} cuadros grandes</text>`;
   view.innerHTML=stripSVG(s.II,{label:'DII',dur:6,extra,H:31});
   const cls=r<60?'warn':r>100?'warn':'ok';const txt=r<60?'Bradicardia':r>100?'Taquicardia':'Frecuencia normal';
   out.className='result '+cls;
   out.innerHTML=`<div style="display:flex;gap:24px;flex-wrap:wrap;align-items:flex-end"><div><div class="big-num">${r}</div><div class="muted small">por minuto · ${txt}</div></div><div>300 ÷ ${(300/r).toFixed(1)} cuadros grandes = <b>${r}</b><br>1500 ÷ ${(1500/r).toFixed(1)} cuadritos = <b>${r}</b><br>QRS en 6 segundos × 10 ≈ <b>${Math.round(r/10)*10}</b></div></div>`;}
  sl.oninput=()=>{clearTimeout(tmr);tmr=setTimeout(upd,20);};upd();},
 eje(){
  const st={I:1,aVF:1,II:1};
  const ctl=$('#axisCtl');
  ctl.innerHTML=['I','aVF','II'].map(l=>`<div class="axis-row" data-row="${l}"><strong>${leadName(l)}</strong><div class="seg"><button data-l="${l}" data-v="1" class="on">Positivo</button><button data-l="${l}" data-v="-1">Negativo</button></div></div>`).join('');
  const lines=[['DI',0],['DII',60],['DIII',120],['aVF',90],['aVL',-30],['aVR',-150]];
  const P=(a,r)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)];
  const arc=(a1,a2,r)=>{const[x1,y1]=P(a1,r),[x2,y2]=P(a2,r);return`M0 0L${x1} ${y1}A${r} ${r} 0 ${a2-a1>180?1:0} 1 ${x2} ${y2}Z`;};
  $('#axisSvg').innerHTML=`<svg viewBox="-130 -130 260 260"><circle r="92" fill="none" stroke="var(--line)" stroke-width="1"/>
   <path id="axSector" d="${arc(-30,90,92)}" fill="var(--greenbg)" style="transition:all .5s"/>
   ${lines.map(([n,a])=>{const[x1,y1]=P(a+180,92),[x2,y2]=P(a,92),[tx,ty]=P(a,112);return`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--muted)" stroke-width=".8" stroke-dasharray="${n.startsWith('a')?'3 3':''}"/><text x="${tx}" y="${ty+4}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text)">${n} ${a>0?'+':''}${a}°</text>`;}).join('')}
   <g id="axArrow"><line x1="0" y1="0" x2="78" y2="0" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/><path d="M76 -9L94 0L76 9Z" fill="var(--accent)"/></g><circle r="5" fill="var(--accent)"/></svg>`;
  const sectors={n1:[0,90],n2:[-30,0],l:[-90,-30],r:[90,180],x:[-180,-90]};
  function upd(){let ang,txt,cls,sec;
   if(st.I>0&&st.aVF>0){ang=55;sec='n1';cls='ok';txt='<b>Eje normal</b> (entre 0° y +90°).';}
   else if(st.I>0&&st.aVF<0){if(st.II>0){ang=-15;sec='n2';cls='ok';txt='<b>Eje normal</b> (entre 0° y −30°). DII positiva confirma que no hay desviación.';}else{ang=-60;sec='l';cls='warn';txt='<b>Desviación a la izquierda</b> (−30° a −90°). Piensa en hemibloqueo anterior izquierdo, hipertrofia ventricular izquierda o infarto inferior.';}}
   else if(st.I<0&&st.aVF>0){ang=130;sec='r';cls='warn';txt='<b>Desviación a la derecha</b> (+90° a +180°). Piensa en hipertrofia ventricular derecha, tromboembolia pulmonar, enfermedad pulmonar obstructiva crónica o hemibloqueo posterior izquierdo.';}
   else{ang=-135;sec='x';cls='bad';txt='<b>Eje extremo</b> (−90° a ±180°). Piensa en taquicardia ventricular, hiperpotasemia grave o electrodos mal colocados.';}
   $('#axArrow').style.transform=`rotate(${ang}deg)`;$('#axSector').setAttribute('d',arc(sectors[sec][0],sectors[sec][1],92));
   $('#axSector').setAttribute('fill',cls==='ok'?'var(--greenbg)':cls==='warn'?'var(--orangebg)':'var(--redbg)');
   $('[data-row="II"]',ctl).style.display=(st.I>0&&st.aVF<0)?'flex':'none';
   const o=$('#axisOut');o.className='result '+cls;o.innerHTML=txt;
   $$('button',ctl).forEach(b=>b.classList.toggle('on',st[b.dataset.l]===+b.dataset.v));}
  $$('button',ctl).forEach(b=>b.onclick=()=>{st[b.dataset.l]=+b.dataset.v;upd();});upd();},
 ppr(){comparator('#cmpPR',[
  {label:'Primer grado',cfg:'bav1',note:'PR constante de 0.30 segundos (más de 5 cuadritos). Todas las P conducen.'},
  {label:'Mobitz I',cfg:'mobitz1',note:'El PR se alarga latido a latido (0.16, 0.25, 0.30 segundos) hasta que una P no conduce. Después de la pausa, el ciclo se repite.'},
  {label:'Mobitz II',cfg:'mobitz2',note:'PR constante de 0.20 segundos y, de pronto, una P no conducida. QRS ancho por bloqueo de rama asociado.'},
  {label:'Completo',cfg:'bavc',note:'P a 80 por minuto y QRS anchos a 37 por minuto, sin ninguna relación entre ellos.'}]);},
 qrs(){comparator('#cmpQRS',[
  {label:'Normal',cfg:'normal',leads:['V1','V6'],dur:3,note:'V1: r pequeña y S profunda (rS). V6: q septal pequeña y R alta (qR). QRS menor de 0.12 segundos.'},
  {label:'Bloqueo de rama derecha',cfg:'brd',leads:['V1','V6'],dur:3,note:'V1: rSR′ con T invertida. V6: R seguida de S ancha y empastada. QRS de 0.12 segundos o más.'},
  {label:'Bloqueo de rama izquierda',cfg:'bri',leads:['V1','V6'],dur:3,note:'V1: QS ancho y profundo con ST elevado. V6: R ancha y mellada sin q septal, con ST-T opuesto.'}]);},
 stt(){comparator('#cmpST',[
  {label:'Normal (DII)',cfg:'normal',leads:['II'],dur:3,note:'ST isoeléctrico y T asimétrica en el mismo sentido que el QRS.'},
  {label:'Infarto inferior (DIII)',cfg:'iamInf',leads:['III','aVL'],dur:3,note:'DIII: ST elevado y convexo que se funde con la T. aVL: depresión en espejo.'},
  {label:'Pericarditis (DII y aVR)',cfg:'peri',leads:['II','aVR'],dur:3,note:'DII: ST cóncavo elevado con PR deprimido. aVR: exactamente al revés.'},
  {label:'Hiperpotasemia (V3)',cfg:'hk',leads:['V3'],dur:3,note:'T alta, picuda, estrecha y simétrica, más alta que la R.'}]);},
 qt(){const f=()=>{const qt=+$('#qtIn').value/1000,hr=+$('#hrIn').value,sx=$('#sexIn').value;const o=$('#qtOut');
   if(!(qt>0&&hr>0)){o.innerHTML='Escribe el QT y la frecuencia.';return;}
   const rr=60/hr,baz=qt/Math.sqrt(rr),fri=qt/Math.cbrt(rr),lim=sx==='h'?0.45:0.46;
   const cls=baz>0.5?'bad':baz>=lim?'warn':baz<0.34?'warn':'ok';
   const txt=baz>0.5?'QT corregido muy prolongado: alto riesgo de torsade de pointes. Corrige potasio y magnesio y suspende fármacos que lo alarguen.':baz>=lim?'QT corregido prolongado. Revisa electrolitos y medicamentos.':baz<0.34?'QT corregido corto. Piensa en hipercalcemia o efecto de digoxina.':'QT corregido normal.';
   o.className='result '+cls;o.innerHTML=`<div style="display:flex;gap:26px;flex-wrap:wrap;align-items:flex-end"><div><div class="big-num">${Math.round(baz*1000)}</div><div class="muted small">milisegundos (Bazett)</div></div><div>R–R = ${rr.toFixed(2)} s<br>Fridericia: ${Math.round(fri*1000)} milisegundos</div></div><p style="margin:10px 0 0">${txt}</p>`;};
  ['qtIn','hrIn','sexIn'].forEach(id=>$('#'+id).oninput=f);f();}
};

/* Pantallas generales */
function rPapel(){
 const W=60,H=40;
 const svg=`<svg id="papSvg" viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;border-radius:14px"><rect width="${W}" height="${H}" class="paper"/><rect width="${W}" height="${H}" fill="url(#g5)"/>
  <g data-p="cuadrito"><rect x="10" y="10" width="1" height="1" fill="rgba(10,132,255,.55)"/><path d="M10 9.2H11M11.8 10V11" stroke="#0a84ff" stroke-width=".2"/>
  <text x="10.5" y="8.6" font-size="1.6" text-anchor="middle" fill="#0a84ff" font-weight="600">0.04 segundos</text><text x="12.4" y="10.9" font-size="1.6" fill="#0a84ff" font-weight="600">0.1 milivoltios</text></g>
  <g data-p="grande"><rect x="25" y="5" width="5" height="5" fill="rgba(255,55,95,.18)" stroke="#ff375f" stroke-width=".25"/><text x="27.5" y="4.2" font-size="1.6" text-anchor="middle" fill="#ff375f" font-weight="600">0.20 segundos</text><text x="30.7" y="8" font-size="1.6" fill="#ff375f" font-weight="600">0.5 milivoltios</text></g>
  <g data-p="cal"><path d="M40 30H42V20H47V30H55" fill="none" stroke="var(--trace)" stroke-width=".35"/><path d="M48.5 20V30" stroke="#bf5af2" stroke-width=".25" stroke-dasharray=".6 .4"/><text x="47.5" y="33" font-size="1.6" text-anchor="middle" fill="#bf5af2" font-weight="600">10 milímetros = 1 milivoltio</text></g>
  <g data-p="vel"><path d="M5 35H30" stroke="#30b0c7" stroke-width=".3"/><path d="M5 34.2V35.8M30 34.2V35.8" stroke="#30b0c7" stroke-width=".3"/><text x="17.5" y="38.3" font-size="1.6" text-anchor="middle" fill="#30b0c7" font-weight="600">25 milímetros = 1 segundo</text></g></svg>`;
 return`<div class="sec-head"><p class="eyebrow">Fundamentos</p><h2>El papel del electrocardiograma</h2><p class="lsub">Antes de medir cualquier cosa, confirma la velocidad y la calibración.</p></div>
 <div class="grid2"><div class="lcard fig-izq">${svg}</div>
 <div class="lcard"><h4>Lo que vale cada cuadro</h4><ul class="clean"><li><b>Cuadrito (1 milímetro):</b> 0.04 segundos de ancho y 0.1 milivoltios de alto.</li><li><b>Cuadro grande (5 milímetros):</b> 0.20 segundos de ancho y 0.5 milivoltios de alto.</li><li><b>5 cuadros grandes</b> equivalen a 1 segundo.</li><li><b>Velocidad estándar:</b> 25 milímetros por segundo.</li><li><b>Calibración estándar:</b> 10 milímetros = 1 milivoltio (el pulso cuadrado al inicio de cada fila).</li></ul>
 <div class="warn-box">Si la calibración está a la mitad (5 milímetros = 1 milivoltio), todos los voltajes se ven a la mitad y puedes pasar por alto una hipertrofia.</div>
 <p class="muted small" style="margin-top:12px">Unidades usadas en este documento: s (segundos), mm (milímetros), mV (milivoltios), mmHg (milímetros de mercurio), mg (miligramos), mL (mililitros).</p></div></div>`;}

const TERR=[
 {n:'Inferior',l:['II','III','aVF'],c:'#ff375f',a:'Coronaria derecha en la mayoría; a veces circunfleja.',e:'DI y aVL',f:'inf'},
 {n:'Lateral alta',l:['I','aVL'],c:'#ff9f0a',a:'Circunfleja o ramas diagonales de la descendente anterior.',e:'DII, DIII y aVF',f:'lat'},
 {n:'Lateral baja',l:['V5','V6'],c:'#30b0c7',a:'Circunfleja.',e:'DIII y aVF',f:'latb'},
 {n:'Septal',l:['V1','V2'],c:'#0a84ff',a:'Descendente anterior (ramas septales).',e:'—',f:'sep'},
 {n:'Anterior',l:['V3','V4'],c:'#5e5ce6',a:'Descendente anterior.',e:'DII, DIII y aVF',f:'ant'},
 {n:'aVR',l:['aVR'],c:'#bf5af2',a:'Mira la cavidad. Elevación del ST en aVR con depresión difusa: isquemia subendocárdica extensa (tronco o enfermedad de varios vasos).',e:'Depresión difusa en las demás',f:'avr'}];
function heartSVG(){return`<svg class="heart-faces" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Caras del corazón">
 <path d="M58 70C52 36 98 26 124 44c22-20 74-16 80 30 4 34-6 70 4 104 2 8-6 12-14 10-40-8-92-22-120-56-16-20-20-42-16-62z" fill="var(--hf-bg)" stroke="var(--hf-line)" stroke-width="1.4"/>
 <path d="M60 72c14 22 40 30 62 26-2 26 2 54 22 78-30-6-62-22-80-44-10-16-10-40-4-60z" fill="var(--hf-rv)"/>
 <g class="hf" data-f="lat"><path d="M168 46c20 4 34 18 36 38l-2 22-22-6c-2-20-6-36-12-54z"/></g>
 <g class="hf" data-f="latb"><path d="M202 106c-2 26 0 50 6 72l-24-14c-4-24-4-46-4-64z"/></g>
 <g class="hf" data-f="ant"><path d="M146 66c8-10 16-18 22-20 6 18 10 34 12 54 0 18 0 40 4 64l-22-2c-12-24-16-58-16-96z"/></g>
 <g class="hf" data-f="sep"><path d="M124 46c8 4 16 10 22 20 0 38 4 72 16 96l-18 14c-20-24-24-52-22-78 0-22 0-38 2-52z"/></g>
 <g class="hf" data-f="inf"><path d="M66 134c26 26 66 42 104 48l22 2c6 0 12 2 16-4l2 8c-4 6-10 8-16 8-44-6-96-20-124-50z"/></g>
 <g class="hf" data-f="avr"><circle cx="108" cy="78" r="12"/></g>
 <text x="40" y="22" class="hft">Derecha del paciente</text><text x="250" y="22" text-anchor="end" class="hft">Izquierda</text>
 <g class="hfl"><text x="214" y="70" data-f="lat">DI · aVL</text><text x="214" y="150" data-f="latb">V5 · V6</text><text x="154" y="120" text-anchor="middle" data-f="ant">V3 · V4</text><text x="124" y="198" text-anchor="middle" data-f="inf">DII · DIII · aVF</text><text x="134" y="58" text-anchor="middle" data-f="sep">V1 · V2</text><text x="108" y="81.5" text-anchor="middle" data-f="avr">aVR</text></g>
 <text x="78" y="110" class="hft" text-anchor="middle">VD</text><text x="190" y="124" class="hft" text-anchor="middle">VI</text></svg>`;}
const LEADVIEW=[['DI','0°','Lateral alta','Brazo izquierdo menos brazo derecho'],['DII','+60°','Inferior','Pierna izquierda menos brazo derecho; la mejor para la onda P y la tira de ritmo'],['DIII','+120°','Inferior','Pierna izquierda menos brazo izquierdo'],['aVR','−150°','Cavidad','Mira desde el hombro derecho; casi todo es negativo'],['aVL','−30°','Lateral alta','Mira desde el hombro izquierdo'],['aVF','+90°','Inferior','Mira desde abajo (el pie)'],['V1','Plano horizontal','Septal y ventrículo derecho','La mejor para la onda P en el plano horizontal y los bloqueos de rama'],['V2','Plano horizontal','Septal','Espejo de la cara posterior'],['V3','Plano horizontal','Anterior','Zona de transición'],['V4','Plano horizontal','Anterior (punta)','Zona de transición'],['V5','Plano horizontal','Lateral baja',''],['V6','Plano horizontal','Lateral baja','La R más clara de la hipertrofia izquierda']];
function rDeriv(){return`<div class="sec-head"><p class="eyebrow">Fundamentos</p><h2>Las 12 derivaciones</h2><p class="lsub">Doce "cámaras" que miran al corazón desde ángulos distintos. Toca una cara para resaltar sus derivaciones o muestra todas a la vez.</p></div>
 <div class="lcard"><div class="ecg-tools"><div class="terr" id="terr"><button class="chip all" id="terrAll" style="--c:#8668ff">Mostrar todas las caras</button>${TERR.map((t,i)=>`<button class="chip" data-t="${i}" style="--c:${t.c}">${t.n}</button>`).join('')}</div><button class="btn small" data-zoom="#ecgDer">Ampliar</button></div>
 <div class="der-grid"><div class="ecg-scroll" id="ecgDer"></div><div class="hf-wrap" id="hfWrap">${heartSVG()}</div></div>
 <div class="result" id="terrOut" style="margin-top:14px">Electrocardiograma normal: ritmo sinusal a 75 por minuto. Elige una cara o toca «Mostrar todas las caras».</div></div>
 <div class="lcard"><h4>Caras, arterias e imagen en espejo</h4><div class="vtable t4"><div class="th"><b>Cara</b><span>Derivaciones</span><span>Arteria más probable</span><span>Espejo (depresión del ST)</span></div>${TERR.map(t=>`<div><b style="color:${t.c}">${t.n}</b><span>${t.l.map(leadName).join(', ')}</span><span>${t.a.split('.')[0]}</span><span>${t.e}</span></div>`).join('')}<div><b style="color:#8e8e93">Anterior extensa</b><span>V1 a V6, DI y aVL</span><span>Descendente anterior proximal</span><span>DII, DIII y aVF</span></div><div><b style="color:#8e8e93">Posterior</b><span>V7, V8 y V9</span><span>Circunfleja o coronaria derecha</span><span>Depresión del ST con R alta en V1 a V3</span></div><div><b style="color:#8e8e93">Ventrículo derecho</b><span>V3R y V4R</span><span>Coronaria derecha proximal</span><span>—</span></div></div>
 <p class="muted small" style="margin:10px 0 0">Dos derivaciones son <b>contiguas</b> cuando miran la misma cara. Los criterios de infarto siempre piden el cambio en al menos dos contiguas.</p></div>
 <div class="grid2"><div class="lcard"><h4>Plano frontal (extremidades)</h4><ul class="clean"><li><b>Bipolares (triángulo de Einthoven):</b> DI = brazo izquierdo menos brazo derecho; DII = pierna izquierda menos brazo derecho; DIII = pierna izquierda menos brazo izquierdo.</li><li><b>Ley de Einthoven:</b> DII = DI + DIII. Si no se cumple, revisa los electrodos.</li><li><b>Aumentadas:</b> aVR, aVL y aVF comparan un miembro contra el promedio de los otros dos.</li><li>Sirven para el eje y para la cara inferior y lateral alta.</li></ul></div>
 <div class="lcard"><h4>Plano horizontal (precordiales)</h4><ul class="clean"><li>V1: cuarto espacio intercostal, borde esternal derecho. V2: igual, borde izquierdo.</li><li>V4: quinto espacio intercostal, línea medioclavicular. V3: entre V2 y V4.</li><li>V5: línea axilar anterior y V6: línea axilar media, a la altura de V4.</li><li>Míralo todo en la pestaña <a href="#aprender/fundamentos/2" style="color:var(--accent)">Colocación de electrodos</a>.</li></ul></div></div>
 <div class="lcard"><h4>Qué mira cada derivación</h4><div class="leadgrid">${LEADVIEW.map(x=>`<div><b>${x[0]}</b><span class="ang">${x[1]}</span><span>${x[2]}</span>${x[3]?`<small>${x[3]}</small>`:''}</div>`).join('')}</div></div>
 <div class="lcard pearl"><h4>Truco para no perderte</h4><p style="margin:0">Piensa en las derivaciones como fotógrafos: la onda que viene hacia el fotógrafo se ve positiva y la que se aleja, negativa. Por eso aVR, que mira desde el hombro derecho, ve casi todo negativo en un corazón normal.</p></div>`;}
function iDeriv(){const box=$('#ecgDer');box.innerHTML=ecg12SVG(getSig('normal'));animateIn(box);const hf=$('#hfWrap');
 const faces=on=>{$$('.hf',hf).forEach(g=>{const t=TERR.find(x=>x.f===g.dataset.f),o=on.includes(g.dataset.f);g.style.fill=o?t.c:'';g.classList.toggle('on',o)});$$('.hfl text',hf).forEach(t=>t.classList.toggle('on',on.includes(t.dataset.f)))};
 const one=i=>{$$('#terr .chip').forEach(x=>x.classList.remove('on'));if(i<0){setHL(box,[],-1);faces([]);$('#terrOut').innerHTML='Elige una cara o toca «Mostrar todas las caras».';return}
  const t=TERR[i];$(`#terr .chip[data-t="${i}"]`).classList.add('on');setHL(box,[{leads:t.l}],0,[t.c]);faces([t.f]);$('#terrOut').innerHTML=`<b>${t.n}</b> (${t.l.map(leadName).join(', ')}): ${t.a} <span class="muted">Imagen en espejo: ${t.e}.</span>`};
 let cur=-1;$$('#terr .chip[data-t]').forEach(b=>b.onclick=()=>{const i=+b.dataset.t;cur=cur===i?-1:i;one(cur)});
 $$('.hf',hf).forEach(g=>g.onclick=()=>{const i=TERR.findIndex(t=>t.f===g.dataset.f);cur=cur===i?-1:i;one(cur)});
 $('#terrAll').onclick=()=>{const on=!$('#terrAll').classList.contains('on');cur=-1;one(-1);if(on){$('#terrAll').classList.add('on');setHL(box,TERR.map(t=>({leads:t.l})),-1,TERR.map(t=>t.c));faces(TERR.map(t=>t.f));
  $('#terrOut').innerHTML=`<div class="allfaces">${TERR.map(t=>`<span style="--c:${t.c}"><i></i><b>${t.n}</b> ${t.l.map(leadName).join(', ')}</span>`).join('')}</div>`}};}

function rOndas(){return`<div class="sec-head"><p class="eyebrow">Fundamentos</p><h2>Ondas, segmentos e intervalos</h2><p class="lsub">Toca cada parte del latido (derivación DII, ampliada) para ver qué representa, su valor normal, cómo medirla y qué alteraciones buscar.</p></div>
 <div class="lcard"><div class="beat-wrap" id="beat"></div><div class="chips" id="waveChips">${WAVES.map(w=>`<button class="chip" data-w="${w.id}" style="--c:${w.color}">${w.name}</button>`).join('')}</div></div>
 <div class="lcard info" id="waveInfo"></div>
 <div class="lcard"><h4>Valores normales de un vistazo</h4><div class="vtable">${[['Onda P','menor de 0.12 s','menor de 2.5 mm','3 cuadritos'],['Intervalo PR','0.12 a 0.20 s','—','3 a 5 cuadritos'],['Complejo QRS','menor de 0.12 s','—','menos de 3 cuadritos'],['Segmento ST','isoeléctrico','menos de 1 mm','—'],['Onda T','—','menor de 5 mm (extremidades) y 10 mm (precordiales)','—'],['QT corregido','menor de 0.45 s (hombres) y 0.46 s (mujeres)','—','menos de la mitad del R–R'],['Frecuencia','60 a 100 por minuto','—','300 entre cuadros grandes'],['Eje','−30° a +90°','—','DI y aVF positivos']].map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span><span>${r[2]}</span><span>${r[3]}</span></div>`).join('')}</div><p class="muted small" style="margin:10px 0 0">s: segundos · mm: milímetros. Un cuadrito mide 0.04 segundos y 0.1 milivoltios.</p></div>
 <div class="sec-head" style="margin-top:26px"><h2 style="font-size:24px">Otros elementos del trazo</h2><p class="lsub">No aparecen en el latido normal, pero debes reconocerlos.</p></div>
 <div class="grid3">${EXTRAS.map(([n,c,q,a])=>`<div class="lcard xw" style="--c:${c}"><h4 style="color:${c}">${n}</h4><p>${q}</p><p class="muted small" style="margin:0"><b>Cuándo importa:</b> ${a}</p></div>`).join('')}</div>
 <div class="lcard pearl"><h4>Para recordar el orden</h4><p style="margin:0">P (aurículas) → PR (nodo) → QRS (ventrículos se despolarizan) → ST (meseta) → T (se repolarizan) → U (a veces). Todo lo que pasa en el trazo tiene su momento en el latido.</p></div>`;}
function iOndas(){
 const s=synth({events:[{t:0.22,comps:P_NORMAL},{t:0.38,comps:V_NORMAL(0.8)}],dur:0.96,clean:true},['II']);
 const M=2,W=28,H=22,B=14,x=t=>M+t*25;
 function draw(sel){
  let regs='';WAVES.filter(w=>!w.interval).forEach(w=>{const on=sel===w.id;regs+=`<g class="reg" data-w="${w.id}" style="opacity:${sel&&!on?.35:1}"><rect x="${x(w.r[0])}" y="1" width="${x(w.r[1])-x(w.r[0])}" height="${H-2}" fill="${w.color}" fill-opacity="${on?.22:.08}" rx=".4"/><text x="${(x(w.r[0])+x(w.r[1]))/2}" y="${w.id==='ST'?4.6:w.id==='Seg'?6.3:2.9}" font-size="${w.id==='Seg'?.85:1.05}" text-anchor="middle" fill="${w.color}" font-weight="700">${w.lb||w.id}</text></g>`;});
  let br='';const w=WAVES.find(v=>v.id===sel);
  if(w){const a=x(w.r[0]),b=x(w.r[1]);br=`<path d="M${a} 18.6V19.6H${b}V18.6" fill="none" stroke="${w.color}" stroke-width=".22"/><text x="${(a+b)/2}" y="21.2" font-size="1.25" text-anchor="middle" fill="${w.color}" font-weight="700">${(w.r[1]-w.r[0]).toFixed(2)} s</text>`;}
  $('#beat').innerHTML=`<svg viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" class="paper"/><rect width="${W}" height="${H}" fill="url(#g5)"/>${regs}<path class="trace" style="stroke-width:.22" d="${pathD(s.II,0,s.II.length,M,B)}"/>${br}</svg>`;
  $$('#beat .reg').forEach(g=>g.onclick=()=>pick(g.dataset.w));}
 function pick(id){draw(id);$$('#waveChips .chip').forEach(c=>c.classList.toggle('on',c.dataset.w===id));const w=WAVES.find(v=>v.id===id);
  $('#waveInfo').innerHTML=`<h3 style="color:${w.color};margin-bottom:14px">${w.name}</h3><dl><dt>Qué representa</dt><dd>${w.que}</dd><dt>Valor normal</dt><dd>${w.normal}</dd>${w.como?`<dt>Cómo medirla</dt><dd>${w.como}</dd>`:''}<dt>Qué buscar</dt><dd>${w.busca}</dd>${w.alt?`<dt>Alteraciones y sus causas</dt><dd><ul class="clean">${w.alt.map(a=>`<li>${a}</li>`).join('')}</ul></dd>`:''}</dl>${w.perla?`<div class="pearl-in"><b>Perla:</b> ${w.perla}</div>`:''}`;}
 $$('#waveChips .chip').forEach(c=>c.onclick=()=>pick(c.dataset.w));pick('P');}

/* ---------- Colocación de electrodos ---------- */
const COLORES={
 aha:{nom:'Americano (Asociación Americana del Corazón)',RA:['#f2f2f7','Blanco'],LA:['#1d1d1f','Negro'],RL:['#30d158','Verde'],LL:['#ff3b30','Rojo'],V:[['#ff3b30','Rojo'],['#ffd60a','Amarillo'],['#30d158','Verde'],['#0a84ff','Azul'],['#ff9f0a','Naranja'],['#bf5af2','Morado']],
  memo:'«Blanco a la derecha» y «humo sobre fuego»: el negro arriba del rojo en el lado izquierdo; el verde (pasto) en la pierna derecha.'},
 iec:{nom:'Europeo (Comisión Electrotécnica Internacional)',RA:['#ff3b30','Rojo'],LA:['#ffd60a','Amarillo'],RL:['#1d1d1f','Negro'],LL:['#30d158','Verde'],V:[['#ff3b30','Blanco y rojo'],['#ffd60a','Blanco y amarillo'],['#30d158','Blanco y verde'],['#8b5a2b','Blanco y café'],['#1d1d1f','Blanco y negro'],['#bf5af2','Blanco y morado']],
  memo:'«El semáforo»: rojo, amarillo y verde en el sentido de las manecillas del reloj empezando por el brazo derecho; el negro (tierra) en la pierna derecha.'}};
const EPOS={
 V1:[138,141,'Cuarto espacio intercostal, en el borde derecho del esternón.'],V2:[162,141,'Cuarto espacio intercostal, en el borde izquierdo del esternón.'],
 V3:[184,154,'A la mitad del camino entre V2 y V4.'],V4:[206,166,'Quinto espacio intercostal, en la línea medioclavicular izquierda.'],
 V5:[236,168,'Línea axilar anterior izquierda, a la altura de V4 (en línea horizontal, no siguiendo el espacio).'],V6:[258,168,'Línea axilar media izquierda, a la altura de V4 y V5.'],
 RA:[30,212,'Brazo derecho: en la muñeca o en el hombro derecho, sobre piel sin hueso prominente.'],LA:[270,212,'Brazo izquierdo: en la muñeca o en el hombro izquierdo.'],
 RL:[112,330,'Pierna derecha: tobillo o pierna. Es la tierra: no forma parte de ninguna derivación.'],LL:[188,330,'Pierna izquierda: tobillo o pierna.']};
const EDER={V3R:[116,154,'Espejo de V3 en el lado derecho.'],V4R:[94,166,'Quinto espacio intercostal, línea medioclavicular derecha. La más útil para el infarto del ventrículo derecho.'],V5R:[64,168,'Línea axilar anterior derecha.'],V6R:[42,168,'Línea axilar media derecha.']};
const EMON={RA:[96,86,'Debajo de la clavícula derecha.'],LA:[204,86,'Debajo de la clavícula izquierda.'],LL:[206,262,'Abdomen, parte baja del lado izquierdo (sobre el reborde costal o más abajo).'],RL:[94,262,'Abdomen, parte baja del lado derecho (tierra, solo en el de 5 electrodos).'],V:[138,141,'En el de 5 electrodos: el electrodo del pecho, casi siempre en la posición de V1.']};
function torso(){const ics=[95,118,141,164,187];
 return`<path class="tor" d="M150 34c-14 0-22 10-22 22v6c-34 4-60 12-78 24-14 10-22 40-26 80l-4 52c-2 18 2 28 12 30l16 2 6-60 6 14c4 30 4 74 0 110h180c-4-36-4-80 0-110l6-14 6 60 16-2c10-2 14-12 12-30l-4-52c-4-40-12-70-26-80-18-12-44-20-78-24v-6c0-12-8-22-22-22z"/>
 <path class="cla" d="M84 74q30-10 58 2M158 76q28-12 58-2"/><path class="ste" d="M142 76h16l-2 118h-12z"/><path class="lou" d="M140 94h20"/>
 ${ics.map((y,i)=>`<path class="ic2" d="M144 ${y}q-40 6-80 22M156 ${y}q40 6 80 22"/><text x="${i===2||i===3?118:120}" y="${y+3}" class="icl" text-anchor="end">${i+2}.º</text>`).join('')}
 <path class="ln" d="M206 70v170M94 70v170M236 92v150M258 104v130"/>
 <text x="206" y="252" class="lnl" text-anchor="middle">Medioclavicular</text><text x="236" y="262" class="lnl" text-anchor="middle">Axilar anterior</text><text x="262" y="274" class="lnl" text-anchor="middle">Axilar media</text>
 <text x="164" y="92" class="lnl">Ángulo de Louis (2.ª costilla)</text>`}
function rElec(){return`<div class="sec-head"><p class="eyebrow">Fundamentos</p><h2>Colocación de electrodos</h2><p class="lsub">Un electrodo mal puesto cambia el trazo y puede simular un infarto. Toca cada electrodo para ver dónde va y cómo encontrarlo.</p></div>
 <div class="lcard"><div class="ecg-tools"><div class="chips" id="elMode" style="margin:0"><button class="chip on" data-m="doce">12 derivaciones</button><button class="chip" data-m="der">Derechas y posteriores</button><button class="chip" data-m="mon">Monitor de 3 y 5 electrodos</button><button class="chip" data-m="err">Errores de colocación</button></div>
 <div class="seg" id="elCol"><button class="on" data-c="aha">Colores americanos</button><button data-c="iec">Colores europeos</button></div></div>
 <div class="el-grid"><div class="el-svg" id="elSvg"></div><div id="elInfo" class="el-info"></div></div></div>
 <div class="grid2"><div class="lcard"><h4>Cómo encontrar los espacios</h4><ul class="clean"><li>Palpa el <b>ángulo de Louis</b>: el borde que se siente entre el manubrio y el cuerpo del esternón. A su lado está la <b>segunda costilla</b>.</li><li>Justo debajo queda el <b>segundo espacio intercostal</b>. Baja con el dedo: tercero, cuarto (V1 y V2) y quinto (V4).</li><li>Coloca primero V1, V2 y V4; después V3 entre V2 y V4, y V5 y V6 en línea horizontal con V4.</li><li>En mujeres, coloca V4 a V6 <b>debajo de la mama</b>, no encima de ella.</li></ul></div>
 <div class="lcard"><h4>Antes de tomar el trazo</h4><ul class="clean"><li>Piel limpia y seca; rasura si hay mucho vello.</li><li>Paciente acostado, relajado, sin hablar y sin tocar metal.</li><li>Revisa 25 milímetros por segundo y 10 milímetros por milivoltio.</li><li>Anota en el trazo si usaste posiciones distintas (derivaciones derechas, posteriores o electrodos en el tronco).</li></ul></div></div>`;}
function iElec(){let mode='doce',col='aha';
 const dot=(k,x,y,c,lb,cls='')=>`<g class="eld ${cls}" data-k="${k}" tabindex="0"><circle cx="${x}" cy="${y}" r="9" fill="${c[0]}" stroke="${c[0]==='#f2f2f7'||c[0]==='#ffd60a'?'#555':'#fff'}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="15" class="elp"/><text x="${x}" y="${(lb||k).length>4?y+22:y-13}" text-anchor="middle" class="ell">${lb||k}</text></g>`;
 const info=(t,h)=>{$('#elInfo').innerHTML=`<h4>${t}</h4>${h}`};
 function draw(){const C=COLORES[col];let g='',side='';
  if(mode==='doce'||mode==='err'){g+=['V1','V2','V3','V4','V5','V6'].map((k,i)=>dot(k,EPOS[k][0],EPOS[k][1],C.V[i])).join('')+['RA','LA','RL','LL'].map(k=>dot(k,EPOS[k][0],EPOS[k][1],C[k],{RA:'Brazo derecho',LA:'Brazo izquierdo',RL:'Pierna derecha',LL:'Pierna izquierda'}[k])).join('')}
  if(mode==='der'){g+=['V3R','V4R','V5R','V6R'].map(k=>dot(k,EDER[k][0],EDER[k][1],['#ff2d55','#ff2d55'],k,'r')).join('')+['V1','V2'].map((k,i)=>dot(k,EPOS[k][0],EPOS[k][1],C.V[i])).join('');
   side=`<svg viewBox="0 0 300 300" class="el-back"><text x="150" y="20" text-anchor="middle" class="lnl" style="font-size:12px;font-weight:700">Espalda (cara posterior)</text><path class="tor" d="M150 40c-14 0-22 10-22 22v6c-34 4-60 12-78 24-14 10-22 40-26 80l-4 52 260 0-4-52c-4-40-12-70-26-80-18-12-44-20-78-24v-6c0-12-8-22-22-22z"/><path class="ste" d="M147 70h6v160h-6z"/><path class="cla" d="M80 120q26 10 40 40M220 120q-26 10-40 40"/><path class="ln" d="M228 100v140M200 110v130"/>${[['V7',238,176],['V8',204,176],['V9',168,176]].map(([k,x,y])=>dot(k,x,y,['#64d2ff','#64d2ff'],k,'p')).join('')}<text x="232" y="252" class="lnl" text-anchor="middle">Axilar posterior</text><text x="196" y="262" class="lnl" text-anchor="middle">Punta de la escápula</text></svg>`}
  if(mode==='mon'){g+=Object.entries(EMON).map(([k,[x,y]])=>dot(k,x,y,k==='V'?['#bf5af2','#bf5af2']:C[k],{RA:'Brazo derecho',LA:'Brazo izquierdo',LL:'Pierna izquierda',RL:'Pierna derecha',V:'Pecho (V)'}[k])).join('')}
  $('#elSvg').innerHTML=`<svg viewBox="0 0 300 362" class="el-torso">${torso()}${g}</svg>${side}`;
  $$('.eld').forEach(d=>d.onclick=()=>pick(d.dataset.k));
  if(mode==='doce')info('Los 10 electrodos del electrocardiograma de 12 derivaciones',`<p>Seis en el pecho (V1 a V6) y cuatro en las extremidades. Con ellos el aparato calcula las 12 derivaciones.</p><p><b>Código de colores ${C.nom.toLowerCase()}:</b></p><div class="elkeys">${['RA','LA','RL','LL'].map(k=>`<span><i style="background:${C[k][0]}"></i>${{RA:'Brazo derecho',LA:'Brazo izquierdo',RL:'Pierna derecha',LL:'Pierna izquierda'}[k]}: ${C[k][1]}</span>`).join('')}${C.V.map((v,i)=>`<span><i style="background:${v[0]}"></i>V${i+1}: ${v[1]}</span>`).join('')}</div><p class="muted small">${C.memo}</p><p class="muted small">Toca cualquier electrodo para ver cómo encontrarlo.</p>`);
  if(mode==='der')info('Derivaciones derechas y posteriores',`<ul class="clean"><li><b>Derechas (V3R a V6R):</b> las mismas posiciones de V3 a V6, pero en espejo del lado derecho. Pídelas en todo infarto inferior: la elevación del ST de 0.5 milímetros o más en V3R o V4R (1 milímetro en hombres menores de 30 años) indica infarto del ventrículo derecho (evita nitratos y diuréticos, da volumen).</li><li><b>Posteriores (V7, V8 y V9):</b> en la espalda, a la altura de V6: V7 en la línea axilar posterior, V8 en la punta de la escápula y V9 junto a la columna. La elevación del ST de 0.5 milímetros o más indica infarto posterior.</li><li>Sospecha infarto posterior cuando ves depresión del ST con R alta en V1 a V3.</li><li>Rotula el trazo: el aparato seguirá imprimiendo «V4», aunque el electrodo esté en V4R.</li></ul>`);
  if(mode==='mon')info('Monitor de 3 y de 5 electrodos',`<ul class="clean"><li><b>3 electrodos:</b> brazo derecho bajo la clavícula derecha, brazo izquierdo bajo la clavícula izquierda y pierna izquierda en el abdomen bajo izquierdo. Te da DI, DII y DIII; normalmente se vigila DII.</li><li><b>5 electrodos:</b> agrega la pierna derecha (tierra) en el abdomen bajo derecho y un electrodo de pecho (casi siempre en V1). Permite ver las derivaciones de extremidades y una precordial.</li><li>Pon los electrodos sobre hueso o músculo quieto, lejos de donde irán los parches del desfibrilador.</li><li>El monitor sirve para el ritmo; para buscar isquemia siempre toma un electrocardiograma de 12 derivaciones.</li></ul>`);
  if(mode==='err'){info('Errores de colocación más frecuentes',`<div class="chips" id="errSeg" style="margin:0 0 10px"><button class="chip on" data-e="0">Correcto</button><button class="chip" data-e="1">Brazos invertidos</button><button class="chip" data-e="2">Brazo derecho con pierna izquierda</button><button class="chip" data-e="3">Precordiales altas</button></div><div class="ecg-scroll" id="errEcg"></div><p class="cmp-note" id="errNote"></p>`);errShow(0);$$('#errSeg button').forEach(b=>b.onclick=()=>{$$('#errSeg button').forEach(x=>x.classList.toggle('on',x===b));errShow(+b.dataset.e)})}}
 function pick(k){$$('.eld').forEach(d=>d.classList.toggle('on',d.dataset.k===k));if(mode==='err')return;const p=EPOS[k]||EDER[k]||EMON[k];const txt=mode==='mon'?(EMON[k]||[])[2]:p?p[2]:{V7:'Línea axilar posterior izquierda, a la altura de V6.',V8:'Punta de la escápula izquierda (línea medioescapular), a la altura de V6.',V9:'Borde izquierdo de la columna (paravertebral), a la altura de V6.'}[k];
  info(k!=='V'&&k[0]==='V'?k:{RA:'Brazo derecho',LA:'Brazo izquierdo',RL:'Pierna derecha',LL:'Pierna izquierda',V:'Electrodo del pecho'}[k]||k,`<p style="font-size:17px">${txt||''}</p><p class="muted small">Vuelve a tocar la pestaña para ver el resumen.</p>`)}
 function errShow(e){const s=getSig('normal');let t=s,n='';
  if(e===1){t={...s,I:s.I.map(v=>-v),II:s.III,III:s.II,aVR:s.aVL,aVL:s.aVR};n='<b>Brazo derecho e izquierdo invertidos:</b> DI queda negativa (P, QRS y T invertidos), aVR se vuelve positiva y DII se cambia por DIII. Las precordiales no cambian. Si V6 es positiva y DI negativa, sospecha esto antes que dextrocardia.'}
  if(e===2){t={...s,I:s.III.map(v=>-v),II:s.II.map(v=>-v),III:s.I.map(v=>-v),aVR:s.aVF,aVF:s.aVR};n='<b>Brazo derecho con pierna izquierda:</b> DII se invierte por completo y aVR con aVF se intercambian: parece un ritmo de la unión o un infarto inferior que no existe.'}
  if(e===3){const sh=a=>a.map((v,i)=>v*.78-(i%250>95&&i%250<115?.06:0));t={...s,V1:sh(s.V1),V2:sh(s.V2)};n='<b>V1 y V2 demasiado altas (segundo o tercer espacio):</b> aparecen rSr′ que simula bloqueo de rama derecha, ondas P negativas en V1 y pérdida de la R que simula un infarto anterior antiguo.'}
  if(e===0)n='Trazo normal con los electrodos en su lugar: DI positiva, aVR negativa y R que crece de V1 a V6.';
  $('#errEcg').innerHTML=ecg12SVG(t);animateIn($('#errEcg'));$('#errNote').innerHTML=n}
 $$('#elMode button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('#elMode button').forEach(x=>x.classList.toggle('on',x===b));draw()});
 $$('#elCol button').forEach(b=>b.onclick=()=>{col=b.dataset.c;$$('#elCol button').forEach(x=>x.classList.toggle('on',x===b));draw()});
 draw()}

/* ---------- Electrolitos en vivo ---------- */
function rElectro(){return`<div class="sec-head"><p class="eyebrow">Fundamentos</p><h2>Electrolitos en vivo</h2><p class="lsub">Mueve el potasio o el calcio y mira cómo cambia el trazo en el momento.</p></div>
 <div class="lcard"><div class="seg" id="ioSeg"><button class="on" data-i="k">Potasio</button><button data-i="ca">Calcio</button></div>
 <div class="irow2"><input type="range" id="ioR" min="1.5" max="9.5" step="0.1" value="4.2"><div class="big-num" id="ioV">4.2</div></div>
 <div class="strip-wrap" id="ioStrip"></div><div class="strip-wrap" id="ioStrip2"></div><div class="result" id="ioOut"></div></div>
 <div class="lcard pearl"><h4>Lo urgente</h4><p style="margin:0">Hiperpotasemia con cambios en el electrocardiograma: gluconato de calcio intravenoso primero (protege el corazón), después insulina con glucosa y salbutamol (meten el potasio a la célula) y al final eliminarlo. El trazo no siempre se correlaciona con la cifra: un electrocardiograma normal no la descarta.</p></div>`;}
function iElectro(){let ion='k';const D=id=>window.ECGM&&ECGM.DEFS.find(d=>d.id===id);let tm;
 function upd(){const v=+$('#ioR').value;let def,p={},txt,cls;
  if(ion==='k'){$('#ioV').innerHTML=v.toFixed(1)+'<small style="font-size:15px"> miliequivalentes por litro</small>';
   if(v<3.5){def=D('hipok');p={k:Math.max(1.5,v)};cls=v<2.5?'bad':'warn';txt=`<b>Hipopotasemia${v<2.5?' grave':''}.</b> T aplanada, depresión del ST y onda U prominente (mírala en V2). La T y la U se funden y el QT parece largo. Riesgo de extrasístoles y torsade de pointes.`}
   else if(v<=5.5){def=D('normal');p={rate:72};cls='ok';txt='<b>Potasio normal (3.5 a 5.5).</b> T asimétrica de altura normal, sin onda U visible.'}
   else{def=D('hiperk');p={k:Math.min(9.5,v)};cls=v>=7?'bad':'warn';txt=v<6.5?'<b>Hiperpotasemia leve a moderada.</b> T altas, picudas, estrechas y simétricas («en tienda de campaña»).':v<8?'<b>Hiperpotasemia grave.</b> Además de la T picuda: P aplanada o ausente y PR largo.':'<b>Hiperpotasemia que amenaza la vida.</b> QRS ancho, bradicardia y tendencia al patrón sinusoidal, fibrilación ventricular o asistolia.'}}
  else{$('#ioV').innerHTML=v.toFixed(1)+'<small style="font-size:15px"> miligramos por decilitro</small>';
   if(v<8.5){def=D('hipoca');cls='warn';txt='<b>Hipocalcemia.</b> QT largo a expensas de un segmento ST largo y recto; la T conserva su forma.'}
   else if(v<=10.5){def=D('normal');p={rate:72};cls='ok';txt='<b>Calcio normal (8.5 a 10.5).</b> QT normal.'}
   else{def=D('hiperca');cls='warn';txt='<b>Hipercalcemia.</b> QT corto: la T parece salir justo al terminar el QRS. En casos graves, onda J de Osborn y bloqueos.'}}
  if(!def||typeof Trazo==='undefined')return;$('#ioStrip').innerHTML=Trazo.tira(def,p,{dur:6,lead:1,seed:77});$('#ioStrip2').innerHTML=Trazo.tira(def,p,{dur:6,lead:7,seed:77});const o=$('#ioOut');o.className='result '+cls;o.innerHTML=txt}
 const setIon=i=>{ion=i;const r=$('#ioR');if(i==='k'){r.min=1.5;r.max=9.5;r.value=4.2}else{r.min=6;r.max=14;r.value=9.5}$$('#ioSeg button').forEach(b=>b.classList.toggle('on',b.dataset.i===i));upd()};
 $$('#ioSeg button').forEach(b=>b.onclick=()=>setIon(b.dataset.i));$('#ioR').oninput=()=>{clearTimeout(tm);tm=setTimeout(upd,40)};upd()}

function rResumen(){const items=[['Ritmo','¿Sinusal? ¿Regular?'],['Frecuencia','300 entre cuadros grandes o QRS en 6 segundos × 10.'],['Eje','DI y aVF (y DII para desempatar).'],['P y PR','Crecimientos auriculares y bloqueos auriculoventriculares.'],['QRS','Anchura, V1 y V6, voltaje, ondas Q y progresión de R.'],['ST y T','Elevación, depresión, forma y territorio.'],['QT','Mídelo y corrígelo con la frecuencia.']];
 return`<div class="sec-head"><p class="eyebrow">Resumen</p><h2>La lectura en siete pasos</h2><p class="lsub">Hazlo siempre en el mismo orden, aunque el hallazgo principal salte a la vista: así no se te escapa lo segundo.</p></div>
 <div class="grid3">${items.map((it,i)=>`<div class="lcard" style="display:flex;gap:14px;align-items:flex-start"><span class="step-num" style="width:44px;height:44px;font-size:20px;border-radius:13px">${i+1}</span><div><h4 style="margin-bottom:4px">${it[0]}</h4><p class="muted" style="margin:0">${it[1]}</p></div></div>`).join('')}
 <div class="lcard pearl"><h4>Y al final</h4><p style="margin:0">Integra con la clínica y compara con un trazo previo si lo hay. El electrocardiograma se interpreta en el contexto del paciente.</p></div></div>`;}

/* Casos */
function score(){let ok=0,bad=0,blank=0;CASES.forEach(c=>{const a=S.answers[c.id];if(!a||!a.revealed)blank++;else if(a.sel===c.correcta)ok++;else bad++;});return{ok,bad,blank};}
function failedIdx(){return CASES.map((c,i)=>[c,i]).filter(([c])=>{const a=S.answers[c.id];return a&&a.revealed&&a.sel!==c.correcta;}).map(([,i])=>i);}
function setHL(root,finds,focus=-1,cols=HCOL){
 $$('.hl',root).forEach(r=>{r.style.fill='transparent';r.style.stroke='transparent';});
 finds.forEach((f,i)=>{if(focus>=0&&i!==focus)return;const col=cols[i%cols.length];f.leads.forEach(l=>{const r=$(`.hl[data-lead="${l}"]`,root);if(r){r.style.fill=col+'26';r.style.stroke=col;}});});
}
function rCase(i){const c=CASES[i];const rev=S.review;const art=typeof CaseArt!=='undefined'?CaseArt.html({texto:c.vineta,vitals:c.signos}):'';return`
 <div class="sec-head"><p class="eyebrow">Caso ${i+1} de ${CASES.length}${rev?' · Repaso de casos fallados':''}</p><h2>${c.titulo}</h2></div>
 <div class="lcard ctx"><div class="ctx-grid">${art}<div><h4>Contexto del caso</h4><p class="ctx-tx">${c.vineta}</p><div class="vitals">${c.signos.map(s=>`<span>${s}</span>`).join('')}</div></div></div></div>
 <div class="lcard"><div class="ecg-tools"><span class="muted small">Electrocardiograma de 12 derivaciones · 25 milímetros por segundo · 10 milímetros por milivoltio<span class="swipe"> · desliza para ver todo</span></span><button class="btn small" data-zoom="#ecgCase">Ampliar y medir</button></div><div class="ecg-scroll" id="ecgCase"></div></div>
 <div class="lcard"><h4>¿Cuál es el diagnóstico electrocardiográfico más probable?</h4><div class="opts">${c.opciones.map((o,j)=>`<button class="opt" data-i="${j}"><span class="letter">${LETTERS[j]}</span><span class="otext">${o}</span><span class="vote" data-v="${j}" title="Sumar un voto (mantén Mayúsculas para restar)">0</span></button>`).join('')}</div>
  <div class="actions"><button class="btn primary" id="revealBtn">Revelar respuesta</button><button class="btn" id="retryBtn" hidden>Reintentar</button><button class="btn expo-only" id="resetVotes">Reiniciar votos</button></div></div>
 <div class="explain" id="explain" hidden></div>`;}
function explainHTML(c,sel){
 const st=sel==null?'neutral':sel===c.correcta?'ok':'bad';
 const badge=sel==null?`Respuesta correcta: ${LETTERS[c.correcta]}`:sel===c.correcta?`Correcto · ${LETTERS[c.correcta]}`:`Elegiste ${LETTERS[sel]} · la correcta es ${LETTERS[c.correcta]}`;
 return`<div class="dx ${st}"><span class="ltag">${badge}</span><h3>${c.diagnostico}</h3><p style="margin:0">${c.explicacion}</p></div>
 <div class="grid2"><div class="lcard"><h4>Hallazgos clave</h4><ul class="finds">${c.hallazgos.map((h,k)=>`<li data-k="${k}"><span class="dot" style="background:${HCOL[k]}"></span><span>${h.t}<span class="leads">${h.leads.map(l=>l==='ritmo'?'Tira de ritmo':leadName(l)).join(' · ')}</span></span></li>`).join('')}</ul><p class="muted small" style="margin:8px 0 0">Toca un hallazgo para resaltarlo solo; tócalo de nuevo para ver todos.</p></div>
 <div class="lcard"><h4>¿Por qué no las otras?</h4><ul class="clean why">${c.porque.map((p,k)=>p?`<li><b>${LETTERS[k]}. ${c.opciones[k]}.</b> ${p}</li>`:'').join('')}</ul></div>
 <div class="lcard"><h4>Conducta inicial</h4><ul class="clean">${c.conducta.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="lcard pearl"><h4>Perla clínica</h4><p style="margin:0">${c.perla}</p></div></div>`;}
function iCase(i){
 const c=CASES[i],box=$('#ecgCase');box.innerHTML=ecg12SVG(getSig(c.cfg));animateIn(box);
 if(!S.votes[c.id])S.votes[c.id]=[0,0,0,0];
 const opts=$$('.opt'),rb=$('#revealBtn'),tb=$('#retryBtn'),ex=$('#explain');
 function paint(scroll){const a=S.answers[c.id]||{};
  opts.forEach((o,j)=>{o.classList.remove('sel','ok','bad','dim');if(a.revealed){if(j===c.correcta)o.classList.add('ok');else if(j===a.sel)o.classList.add('bad');else o.classList.add('dim');}else if(j===a.sel)o.classList.add('sel');});
  $$('.vote').forEach((v,j)=>v.textContent=S.votes[c.id][j]);
  rb.hidden=!!a.revealed;tb.hidden=!a.revealed;
  if(a.revealed){ex.hidden=false;ex.innerHTML=explainHTML(c,a.sel==null?null:a.sel);setHL(box,c.hallazgos);
   let foc=-1;$$('.finds li',ex).forEach(li=>li.onclick=()=>{const k=+li.dataset.k;foc=foc===k?-1:k;$$('.finds li',ex).forEach(x=>x.classList.toggle('on',+x.dataset.k===foc));setHL(box,c.hallazgos,foc);if(foc>=0)box.scrollIntoView({behavior:'smooth',block:'center'});});
   if(scroll)setTimeout(()=>ex.scrollIntoView({behavior:'smooth',block:'start'}),120);}
  else{ex.hidden=true;ex.innerHTML='';setHL(box,[]);}
  }
 opts.forEach(o=>o.onclick=e=>{if(e.target.classList.contains('vote')){e.stopPropagation();const j=+e.target.dataset.v;S.votes[c.id][j]=Math.max(0,S.votes[c.id][j]+(e.shiftKey?-1:1));paint();return;}
  const a=S.answers[c.id]||{};if(a.revealed)return;a.sel=+o.dataset.i;S.answers[c.id]=a;saveAnswers();paint();});
 rb.onclick=()=>{const a=S.answers[c.id]||{};a.revealed=true;if(a.sel==null)a.sel=null;S.answers[c.id]=a;saveAnswers();paint(true);};
 tb.onclick=()=>{delete S.answers[c.id];saveAnswers();paint();window.scrollTo({top:0,behavior:'smooth'});};
 $('#resetVotes').onclick=()=>{S.votes[c.id]=[0,0,0,0];paint();};
 paint();
}


/* ---------- Ampliar trazos ---------- */
function openZoom(sel){const src=document.querySelector(sel+' svg');if(!src)return;let z=document.getElementById('lzoom');
 if(!z){z=document.createElement('div');z.id='lzoom';z.className='lec lzoom';z.innerHTML='<div class="lzh"><strong>Trazo ampliado</strong><span style="flex:1"></span><button class="btn small" id="lzCal">Calibrador</button><button class="btn small" id="lzClose">Cerrar</button></div><div class="lzb" id="lzBody"></div><p class="lzcal-h" id="lzHelp" hidden>Arrastra las dos líneas azules sobre dos ondas R (o sobre el inicio y el final de lo que quieras medir).</p>';document.body.appendChild(z);
  document.getElementById('lzClose').onclick=()=>{z.classList.remove('on');if(history.state&&history.state.lz)history.back()};
  document.getElementById('lzCal').onclick=()=>Caliper.toggle(document.getElementById('lzBody'));
  addEventListener('popstate',()=>{if(z.classList.contains('on'))z.classList.remove('on')})}
 const b=document.getElementById('lzBody');b.innerHTML='';const w=document.createElement('div');w.className='cal-wrap';w.appendChild(src.cloneNode(true));b.appendChild(w);z.classList.add('on');Caliper.off();try{history.pushState({lz:1},'')}catch(e){}}
/* Calibrador digital: dos líneas que se arrastran sobre el trazo y miden el tiempo y la frecuencia */
const Caliper=(()=>{let on=false,host=null,a=.3,b=.42,box=null;
 function render(){if(!host)return;const svg=host.querySelector('svg');if(!svg)return;const vb=svg.viewBox.baseVal,rw=svg.getBoundingClientRect().width,k=rw/vb.width;
  if(!box){box=document.createElement('div');box.className='calp';box.innerHTML='<i class="c1"></i><i class="c2"></i><span class="cband"></span><b class="cout"></b>';host.appendChild(box);
   ['c1','c2'].forEach(c=>{const l=box.querySelector('.'+c);l.onpointerdown=e=>{e.preventDefault();l.setPointerCapture(e.pointerId);const mv=ev=>{const r=svg.getBoundingClientRect();const f=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width));if(c==='c1')a=f;else b=f;render()};l.onpointermove=mv;l.onpointerup=()=>{l.onpointermove=null}}})}
  const x1=Math.min(a,b)*rw,x2=Math.max(a,b)*rw;box.style.width=rw+'px';box.querySelector('.c1').style.left=a*rw+'px';box.querySelector('.c2').style.left=b*rw+'px';const bd=box.querySelector('.cband');bd.style.left=x1+'px';bd.style.width=(x2-x1)+'px';
  const mm=(x2-x1)/k,ms=Math.round(mm*40),fc=ms>0?Math.round(60000/ms):0;const o=box.querySelector('.cout');o.style.left=((x1+x2)/2)+'px';o.innerHTML=`${ms} milisegundos · ${(mm).toFixed(1)} cuadritos${fc>=20&&fc<=350?` · ${fc} por minuto`:''}`}
 function toggle(h){if(on){off();return}on=true;host=h.querySelector('.cal-wrap')||h;box=null;render();const hp=document.getElementById('lzHelp');if(hp)hp.hidden=false;const bt=document.getElementById('lzCal');if(bt)bt.classList.add('primary')}
 function off(){on=false;if(box)box.remove();box=null;const hp=document.getElementById('lzHelp');if(hp)hp.hidden=true;const bt=document.getElementById('lzCal');if(bt)bt.classList.remove('primary')}
 addEventListener('resize',()=>{if(on)render()});return{toggle,off}})();
document.addEventListener('click',e=>{const z=e.target.closest&&e.target.closest('.lec [data-zoom]');if(z)openZoom(z.dataset.zoom)});

/* ---------- Pantallas por sección ---------- */
const FUND=[{id:'papel',t:'El papel',r:rPapel},{id:'derivaciones',t:'Las 12 derivaciones',r:rDeriv,i:iDeriv},{id:'electrodos',t:'Colocación de electrodos',r:rElec,i:iElec},{id:'ondas',t:'Ondas e intervalos',r:rOndas,i:iOndas},{id:'electrolitos',t:'Electrolitos en vivo',r:rElectro,i:iElectro}];
const PASOS=[...STEPS.map(st=>{const sc=stepScreen(st);return{id:'paso'+st.n,t:st.n+'. '+st.title,r:sc.render,i:sc.init}}),{id:'resumen',t:'Resumen',r:rResumen}];
function rRes(){const s=score(),tot=CASES.length,pct=Math.round(s.ok/tot*100),C=2*Math.PI*80;
 return`<div class="sec-head"><p class="eyebrow">Casos de lectura</p><h2>Tu desempeño</h2><p class="lsub">${s.blank?`Te faltan ${s.blank} casos por revelar.`:'Completaste los diez casos.'}</p></div>
 <div class="grid2"><div class="lcard" style="text-align:center"><svg class="ring" viewBox="0 0 190 190"><circle class="bgc" cx="95" cy="95" r="80"/><circle class="fgc" id="ringFg" cx="95" cy="95" r="80" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C*(1-s.ok/tot)}"/><text x="95" y="100" text-anchor="middle" font-size="40" font-weight="700" fill="var(--text)">${pct}%</text><text x="95" y="124" text-anchor="middle" font-size="13" fill="var(--muted)">${s.ok} de ${tot}</text></svg>
  <div class="grid3" style="margin-top:18px;gap:8px"><div class="stat"><div class="big-num" style="color:var(--green)">${s.ok}</div><div class="muted small">Correctas</div></div><div class="stat"><div class="big-num" style="color:var(--red)">${s.bad}</div><div class="muted small">Falladas</div></div><div class="stat"><div class="big-num" style="color:var(--muted)">${s.blank}</div><div class="muted small">Sin revelar</div></div></div>
  <div class="actions" style="justify-content:center;margin-top:22px"><button class="btn primary" id="repFail" ${failedIdx().length?'':'disabled'}>Repetir casos fallados</button><button class="btn" id="resetAll2">Reiniciar todo</button></div></div>
 <div class="lcard"><h4>Caso por caso</h4><ul class="res-list">${CASES.map((c,i)=>{const a=S.answers[c.id];const st=!a||!a.revealed?['blank','Sin revelar']:a.sel===c.correcta?['ok','Correcta']:a.sel==null?['bad','Sin respuesta']:['bad','Fallada'];
  return`<li data-href="#aprender/casos/lectura/${i}"><span class="ltag">${i+1}</span><span>${a&&a.revealed?c.diagnostico:c.titulo}</span><span class="st ${st[0]}">${st[1]}</span></li>`}).join('')}</ul></div></div>`}
function iRes(){setTimeout(()=>{const r=$('#ringFg');if(r)r.style.strokeDashoffset=r.dataset.off},150);
 $$('.res-list li').forEach(li=>li.onclick=()=>{location.hash=li.dataset.href});
 $('#repFail').onclick=()=>{const f=failedIdx();if(!f.length)return;f.forEach(i=>delete S.answers[CASES[i].id]);saveAnswers();location.hash='#aprender/casos/lectura/'+f[0]};
 $('#resetAll2').onclick=()=>{if(!confirm('¿Borrar tus respuestas de los casos de lectura?'))return;S.answers={};saveAnswers();mount(cur.el,cur.g,cur.i,cur.base)}}
const LECT=[...CASES.map((c,i)=>({id:'caso'+(i+1),t:'Caso '+(i+1),r:()=>rCase(i),i:()=>iCase(i)})),{id:'resultados',t:'Resultados',r:rRes,i:iRes}];
const GROUPS={fundamentos:FUND,pasos:PASOS,lectura:LECT};
let cur={};
function mount(el,g,i,base,title){const list=GROUPS[g];i=Math.max(0,Math.min(list.length-1,i|0));cur={el,g,i,base};const s=list[i];
 const chips=list.map((x,k)=>{let mk='';if(g==='lectura'&&k<CASES.length){const a=S.answers[CASES[k].id];if(a&&a.revealed)mk=a.sel===CASES[k].correcta?' ok':' bad'}return`<a class="lchip${k===i?' on':''}${mk}" href="${base}/${k}">${x.t}</a>`}).join('');
 const bk=g==='lectura'?['#aprender/casos','Casos clínicos']:['#aprender','Aprender a leer'];
 el.innerHTML=`<div class="lec"><a class="back" href="${bk[0]}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>${bk[1]}</a><div class="lnav">${chips}</div><section class="screen" data-id="${s.id}">${s.r()}</section>
  <div class="lfoot">${i>0?`<a class="btn" href="${base}/${i-1}">‹ ${list[i-1].t}</a>`:'<span></span>'}${i<list.length-1?`<a class="btn primary" href="${base}/${i+1}">${list[i+1].t} ›</a>`:'<span></span>'}</div></div>`;
 const on=el.querySelector('.lchip.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
 s.i&&s.i();}
document.addEventListener('keydown',e=>{if(!document.querySelector('.lec .opts'))return;if(e.target.closest&&e.target.closest('input,select,textarea'))return;
 if(e.key==='r'||e.key==='R'){const b=$('#revealBtn');if(b&&!b.hidden)b.click()}else if(/^[1-4]$/.test(e.key)){const o=$$('.opt')[+e.key-1];if(o)o.click()}});
return{mount,score,failedIdx,CASES,FUND,PASOS,LECT,answers:()=>S.answers,CFG,getSig,stripSVG,ecg12SVG,synth,openZoom};
})();
