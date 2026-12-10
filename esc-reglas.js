/* EKG · escáner para practicar: criterios que convierten las respuestas del estudiante en una lectura razonada.
   Solo aplica criterios publicados a lo que el estudiante contestó. No indica tratamiento.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const Reglas=(()=>{
const REF={
 UDMI:['Mills NL, et al. Fifth Universal Definition of Myocardial Infarction (2026). European Heart Journal. 2026;47:5911-5958.','10.1093/eurheartj/ehag101'],
 SCAA:['Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation. 2025;151:e771-e862.','10.1161/CIR.0000000000001309'],
 SCAE:['Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal. 2023;44:3720-3826.','10.1093/eurheartj/ehad191'],
 SUR:['Surawicz B, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part III. Circulation. 2009;119:e235-e240.','10.1161/CIRCULATIONAHA.108.191095'],
 RAU:['Rautaharju PM, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part IV. Circulation. 2009;119:e241-e250.','10.1161/CIRCULATIONAHA.108.191096'],
 HAN:['Hancock EW, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram: part V. Circulation. 2009;119:e251-e261.','10.1161/CIRCULATIONAHA.108.191097'],
 FAA:['Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. Circulation. 2024;149:e1-e156.','10.1161/CIR.0000000000001193'],
 TSV:['Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. European Heart Journal. 2020;41:655-720.','10.1093/eurheartj/ehz467'],
 TV:['Zeppenfeld K, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. European Heart Journal. 2022;43:3997-4126.','10.1093/eurheartj/ehac262'],
 BRADI:['Kusumoto FM, et al. 2018 ACC/AHA/HRS Guideline on the Evaluation and Management of Patients With Bradycardia and Cardiac Conduction Delay. Circulation. 2019;140:e382-e482.','10.1161/CIR.0000000000000628'],
 SGA:['Sgarbossa EB, et al. Electrocardiographic diagnosis of evolving acute myocardial infarction in the presence of left bundle-branch block. New England Journal of Medicine. 1996;334:481-487.','10.1056/NEJM199602223340801'],
 SMI:['Smith SW, et al. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the ST-elevation to S-wave ratio in a modified Sgarbossa rule. Annals of Emergency Medicine. 2012;60:766-776.','10.1016/j.annemergmed.2012.07.119'],
 WEL:['de Zwaan C, et al. Characteristic electrocardiographic pattern indicating a critical stenosis high in left anterior descending coronary artery. American Heart Journal. 1982;103:730-736.','10.1016/0002-8703(82)90480-x'],
 PERI:['Schulz-Menger J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. European Heart Journal. 2025;46:3952-4041.','10.1093/eurheartj/ehaf192'],
 MAC:['Macfarlane PW, et al. The Early Repolarization Pattern: A Consensus Paper. Journal of the American College of Cardiology. 2015;66:470-477.','10.1016/j.jacc.2015.05.033'],
 HK:['Rech MA, et al. Diagnosis and management of acute hyperkalaemia. BMJ. 2026;394:e100287.','10.1136/bmj-2026-100287'],
 DUR:['Durfey N, et al. Severe Hyperkalemia: Can the Electrocardiogram Risk Stratify for Short-term Adverse Events? Western Journal of Emergency Medicine. 2017;18:963-971.','10.5811/westjem.2017.6.33033'],
 DREW:['Drew BJ, et al. Prevention of torsade de pointes in hospital settings. Circulation. 2010;121:1047-1060.','10.1161/CIRCULATIONAHA.109.192704'],
 MASON:['Mason JW, et al. Electrocardiographic reference ranges derived from 79,743 ambulatory subjects. Journal of Electrocardiology. 2007;40:228-234.','10.1016/j.jelectrocard.2006.09.003'],
 TEPE:['Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism. European Heart Journal. 2020;41:543-603.','10.1093/eurheartj/ehz405']
};
const DER=['DI','DII','DIII','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const INF=['DII','DIII','aVF'],LAT=['DI','aVL','V5','V6'],ANT=['V1','V2','V3','V4'];
const PARES=[['aVL','DI'],['DII','aVF'],['aVF','DIII'],['DII','DIII'],['V1','V2'],['V2','V3'],['V3','V4'],['V4','V5'],['V5','V6'],['DI','V5'],['DI','V6'],['aVL','V5'],['aVL','V6']];
const PASO={ritmo:['El ritmo','#aprender/pasos/0'],fc:['La frecuencia','#aprender/pasos/1'],eje:['El eje','#aprender/pasos/2'],pr:['La onda P y el PR','#aprender/pasos/3'],qrs:['El QRS','#aprender/pasos/4'],st:['El ST y la T','#aprender/pasos/5'],qt:['El QT','#aprender/pasos/6'],caras:['Las 12 derivaciones y sus caras','#aprender/fundamentos/1'],elec:['Los electrolitos en vivo','#aprender/fundamentos/4']};
const y=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l[l.length-1];
const ord=l=>DER.filter(x=>l.includes(x));
const contiguas=l=>{const s=new Set();PARES.forEach(([a,b])=>{if(l.includes(a)&&l.includes(b)){s.add(a);s.add(b)}});return ord([...s])};
/* Umbral del ST en milivoltios; «cal» son los milímetros por milivoltio del papel */
const umbral=(d,l)=>(l==='V2'||l==='V3')?(d.sexo==='m'?1.5:d.edad==='j'?2.5:2):1;
const umbrales=d=>{const k=(d.cal||10)/10;return{v23:umbral(d,'V2')*k,otras:1*k}};
const caras=l=>{const c=[];if(l.filter(x=>INF.includes(x)).length>=2)c.push('inferior');if(l.filter(x=>ANT.includes(x)).length>=2)c.push('anterior');if(l.filter(x=>LAT.includes(x)).length>=2)c.push('lateral');if(!c.length&&l.includes('V4')&&l.includes('V5'))c.push('anterolateral');return c};
const corrige=(qt,rr)=>({f:Math.round(qt/Math.cbrt(rr)),b:Math.round(qt/Math.sqrt(rr))});

function interpreta(d){
 const L=[],H=[],A=[],V=[],P=[],refs=new Set(),ir=new Set(),N={urg:0,alt:1,ok:3};
 const add=(id,niv,t,por,r=[],pa=[],pr=5)=>{L.push({id,niv,t,por,pr});r.forEach(x=>refs.add(x));pa.forEach(x=>ir.add(x))};
 const dolor=d.sint==='dolor',desm=d.sint==='desmayo',fc=d.fc,irr=!!d.irr,an=d.qrs==='a',nar=d.qrs==='n',mp=d.rama==='mp',k=(d.cal||10)/10;
 const rap=fc>100,len=fc<60;let tv=false;
 H.push(`Frecuencia de ${fc} por minuto, ${irr?'irregular':'regular'}`);

 /* ---------- Taquicardia de QRS ancho: manda sobre lo demás ---------- */
 if(an&&!mp&&fc>100&&d.p!=='si'&&d.p!=='mas'&&d.p!=='sierra'){tv=true;
  if(irr)add('tvi','urg','Taquicardia irregular de QRS ancho','QRS ancho, rápido e irregular: puede ser una taquicardia ventricular polimórfica, una fibrilación auricular con preexcitación o una fibrilación auricular con bloqueo de rama.',['TV','FAA'],['ritmo','qrs'],0);
  else add('tv','urg','Taquicardia ventricular, hasta demostrar lo contrario',`QRS ancho, regular, a ${fc} por minuto y sin una onda P clara delante de cada QRS.`,['TV'],['ritmo','qrs'],0);
  A.push('Taquicardia supraventricular con bloqueo de rama previo o con conducción aberrante: solo se acepta si se demuestra.');
  V.push('Busca disociación entre las P y los QRS, latidos de captura o de fusión, y un eje extremo.');
  if(fc<=110)A.push('Ritmo idioventricular acelerado: va de 50 a 110 por minuto.')}
 else if(an&&!mp&&fc>=120&&d.p==='si'){add('ancha','urg','Taquicardia de QRS ancho',`A ${fc} por minuto es fácil confundir una onda T con una P. Si no estás seguro de la P, se considera taquicardia ventricular hasta demostrar lo contrario.`,['TV'],['ritmo','qrs'],1);A.push('Taquicardia sinusal con bloqueo de rama.')}

 /* ---------- Ritmo ---------- */
 if(tv){H.push(d.p==='ns'?'No estás seguro de la onda P':'No identificaste una onda P delante de cada QRS')}
 else if(d.p==='si'){H.push('Una onda P antes de cada QRS');
  if(irr){add('irrp','alt','Ritmo con ondas P e irregular','Hay P antes de cada QRS, pero la distancia entre latidos cambia. Las causas más comunes son la arritmia sinusal y las extrasístoles.',['MASON'],['ritmo']);V.push('Compara la forma de las P: si hay tres o más formas distintas y va a más de 100 por minuto, piensa en taquicardia auricular multifocal.','Busca una P sola, sin QRS, justo antes de la pausa.')}
  else if(fc>100){add('tsin','alt','Taquicardia sinusal',`P antes de cada QRS a ${fc} por minuto. Para llamarla sinusal, la P debe ser positiva en DI y DII, y negativa en aVR.`,['MASON','TSV'],['ritmo','fc']);A.push(fc>=135&&fc<=165?'Flutter auricular con conducción 2:1: sospéchalo cuando la frecuencia está muy fija alrededor de 150.':'Otra taquicardia supraventricular, si empezó y terminó de golpe.')}
  else if(len){add('bsin',fc<40||desm?'urg':'alt','Bradicardia sinusal',`P antes de cada QRS a ${fc} por minuto.`+(fc>=50?' Entre 50 y 60 suele ser normal en personas sanas.':''),['BRADI','MASON'],['ritmo','fc'])}
  else add('sin','ok','Ritmo sinusal','P antes de cada QRS y frecuencia de 60 a 100 por minuto. Confirma que la P sea positiva en DI y DII, y negativa en aVR.',['MASON'],['ritmo'])}
 else if(d.p==='fib'){H.push('Línea de base irregular, sin ondas P');
  if(irr||fc>150){const v=fc>100?' con respuesta ventricular rápida':len?' con respuesta ventricular lenta':'';add('fa',(rap&&(dolor||desm))||fc<40?'urg':'alt','Fibrilación auricular'+v,'Sin ondas P, línea de base irregular y distancia entre latidos sin ningún patrón.',['FAA'],['ritmo'],2);A.push('Flutter auricular con conducción variable.','Temblor o artefacto: compara con otra derivación.')}
  else{add('fareg','alt','Posible fibrilación auricular, pero con latidos regulares','La fibrilación auricular es irregular. Si los latidos son de verdad regulares, hay que buscar otra explicación.',['FAA','BRADI'],['ritmo']);A.push(len?'Fibrilación auricular con bloqueo completo y ritmo de escape.':'Flutter auricular o ritmo de la unión.');V.push('Mide de nuevo varios espacios entre latidos con el compás.')}}
 else if(d.p==='sierra'){H.push('Ondas en dientes de sierra');add('flu',(fc>=140&&(dolor||desm))?'urg':'alt','Flutter auricular','Ondas continuas en dientes de sierra, más visibles en DII, DIII y aVF.',['FAA','TSV'],['ritmo'],2);A.push('Taquicardia auricular.','Fibrilación auricular de ondas gruesas, si es irregular.')}
 else if(d.p==='mas'){H.push('Hay más ondas P que QRS');const b=d.blq;
  if(b==='wenck')add('mob1',desm?'urg':'alt','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','El PR se alarga latido a latido hasta que una P no conduce.',['BRADI'],['pr'],2);
  else if(b==='mob2')add('mob2','urg','Bloqueo auriculoventricular de segundo grado Mobitz II','El PR es fijo y, sin aviso, una P no conduce. El daño suele estar por debajo del nodo y puede avanzar a bloqueo completo.',['BRADI'],['pr'],1);
  else if(b==='alto')add('alto','urg','Bloqueo auriculoventricular de alto grado','Dos o más ondas P seguidas no conducen, aunque algunas sí.',['BRADI'],['pr'],1);
  else if(b==='disoc')add('bavc','urg','Bloqueo auriculoventricular completo','Las P y los QRS van cada uno por su lado, sin relación, y hay más P que QRS.',['BRADI'],['pr'],1);
  else if(b==='2a1'){add('b21','urg','Bloqueo auriculoventricular 2:1','Conduce una P sí y una no. Así no se puede distinguir Mobitz I de Mobitz II, porque nunca hay dos PR seguidos para comparar.',['BRADI'],['pr'],1);V.push('Busca una tira más larga: si aparece conducción 3:2, se puede clasificar.')}
  else add('bavx','urg','Bloqueo auriculoventricular de segundo o tercer grado','Hay P que no conducen. Falta definir qué pasa con el PR antes de la pausa para saber cuál es.',['BRADI'],['pr'],1);
  A.push('Extrasístoles auriculares que no conducen: la P llega antes de tiempo y a veces se esconde en la T anterior.')}
 else if(d.p==='nada'){H.push('No se ven ondas P');
  if(mp){}
  else if(an){if(fc<50)add('idio','urg','Ritmo de escape ventricular',`QRS ancho, sin P y a ${fc} por minuto.`,['BRADI'],['ritmo','qrs'],1);else add('riva','alt','Ritmo idioventricular acelerado',`QRS ancho, sin P y a ${fc} por minuto.`,['TV'],['ritmo','qrs'],2);A.push('Ritmo de la unión con bloqueo de rama.','Hiperpotasemia grave: borra la P y ensancha el QRS.')}
  else if(irr){add('faprob',rap&&(dolor||desm)?'urg':'alt','Probable fibrilación auricular','No hay P y la distancia entre latidos no sigue un patrón.',['FAA'],['ritmo'],2);V.push('Busca en V1 la ondulación fina de la línea de base.')}
  else if(fc>100){add('tsv',dolor||desm?'urg':'alt',fc>=150?'Taquicardia supraventricular por reentrada':'Taquicardia supraventricular',`QRS ${nar?'angosto':'sin medir'}, regular, a ${fc} por minuto y sin P visible delante.`,['TSV'],['ritmo'],2);A.push(fc>=135&&fc<=165?'Flutter auricular con conducción 2:1.':'Taquicardia de la unión.','Taquicardia sinusal con la P escondida en la T.')}
  else if(fc>=60)add('jun','alt','Ritmo de la unión acelerado','Regular, con QRS que sale sin una P delante.',['BRADI'],['ritmo']);
  else add('esc',fc<40||desm?'urg':'alt','Ritmo de escape de la unión',`Regular, a ${fc} por minuto y sin P delante del QRS.`,['BRADI'],['ritmo'])}
 else P.push('El ritmo: falta confirmar si hay una onda P antes de cada QRS.');

 /* ---------- PR ---------- */
 if(!tv&&d.p==='si'){
  if(d.pr==='l'){H.push('PR largo'+(d.prms?` (${d.prms} milisegundos)`:''));add('bav1','alt','Bloqueo auriculoventricular de primer grado','El PR dura más de 200 milisegundos y todas las P conducen.',['BRADI'],['pr'])}
  else if(d.pr==='c'){H.push('PR corto'+(d.prms?` (${d.prms} milisegundos)`:''));
   if(d.delta===true)add('wpw',desm?'urg':'alt','Preexcitación ventricular (patrón de Wolff-Parkinson-White)','PR menor de 120 milisegundos con inicio lento del QRS (onda delta).',['TSV'],['pr'],2);
   else{add('prc','alt','PR corto','Menor de 120 milisegundos'+(d.delta===false?', sin onda delta':'')+'. Aislado puede ser una variante normal.',['TSV'],['pr']);A.push('Ritmo auricular bajo o de la unión, si la P es negativa en DII.')}}
  else if(d.pr==='ns')P.push('El intervalo PR.');
  else if(d.pr==='n')H.push('PR normal'+(d.prms?` (${d.prms} milisegundos)`:''))}

 /* ---------- QRS ---------- */
 const bri=!tv&&an&&d.rama==='i',brd=!tv&&an&&d.rama==='d';
 if(d.qrs==='ns')P.push('La anchura del QRS. Sin ella no se puede descartar un origen ventricular.');
 else H.push((an?'QRS ancho':'QRS angosto')+(d.qrsms?` (${d.qrsms} milisegundos)`:''));
 if(an&&!tv){
  if(brd)add('brd','alt','Bloqueo de rama derecha','QRS de 120 milisegundos o más, con segunda punta positiva en V1 y S ancha en DI y V6.',['SUR'],['qrs']);
  else if(bri)add('bri','alt','Bloqueo de rama izquierda','QRS de 120 milisegundos o más, casi todo negativo en V1 y con R ancha y sin q en V6.',['SUR'],['qrs']);
  else if(mp)add('mp','alt','Ritmo de marcapasos','Espiga vertical delante de un QRS ancho.',['SUR'],['qrs'],4);
  else if(!['riva','idio'].some(x=>L.some(q=>q.id===x))&&d.delta!==true){add('anch','alt','QRS ancho sin patrón definido','Dura 120 milisegundos o más y no tiene la forma típica de un bloqueo de rama.',['SUR'],['qrs']);A.push('Hiperpotasemia o fármacos que bloquean el canal de sodio, como los antidepresivos tricíclicos.')}}

 /* ---------- ST ---------- */
 const st=d.st&&typeof d.st==='object'?d.st:null,el=st?ord(Object.keys(st).filter(x=>st[x]>0)):[],de=st?ord(Object.keys(st).filter(x=>st[x]<0)):[];
 const U=umbrales(d);let isq=false;
 if(el.length)H.push(`ST elevado en ${y(el)}`);if(de.length)H.push(`ST descendido en ${y(de)}`);
 if(d.st==='no')H.push('ST sobre la línea de base');
 if(tv){if(el.length||de.length)V.push('Durante una taquicardia ventricular el ST no se interpreta: repite la lectura cuando el ritmo sea sinusal.')}
 else if(d.st==='ns')P.push('El segmento ST. Sin él no se puede hablar de isquemia ni de infarto.');
 else if((bri||mp)&&(el.length||de.length)){
  const q=bri?'bloqueo de rama izquierda':'marcapasos';
  if(d.conc==='si'){isq=true;add('sga','urg',`Infarto agudo en presencia de ${q}`,`El ST va en la misma dirección que el QRS (concordante), o está descendido en V1 a V3. Es un criterio de Sgarbossa.`,['SGA','SMI','UDMI'],['qrs','st'],0)}
  else if(d.conc==='no'){H.push('El ST va en sentido contrario al QRS');V.push(`Con ${q}, un ST contrario al QRS es esperado. Es anormal si su elevación llega a la cuarta parte de la profundidad de la S: mídelo.`);refs.add('SMI');refs.add('SGA');ir.add('qrs')}
  else P.push(`El ST con ${q}: falta saber si va en la misma dirección que el QRS (criterios de Sgarbossa).`)}
 else if(el.length||de.length){
  const ce=contiguas(el.filter(x=>x!=='aVR')),cd=contiguas(de.filter(x=>x!=='aVR')),ca=caras(ce),sinV1=de.filter(x=>x!=='aVR'&&x!=='V1');
  const difusa=ce.length>=6&&ca.length>=2&&!sinV1.length,espejo=(ca.includes('inferior')&&de.some(x=>x==='aVL'||x==='DI'))||((ca.includes('lateral')||ca.includes('anterior'))&&de.some(x=>INF.includes(x)))||(ca.includes('inferior')&&de.some(x=>['V1','V2','V3'].includes(x)));
  if(ce.length){
   if(difusa&&d.stf==='concava'){add('peri','urg','Elevación difusa del ST: patrón de pericarditis','Elevación cóncava en casi todas las derivaciones, sin un territorio ni imagen en espejo.',['PERI','UDMI'],['st'],1);A.push('Infarto de una descendente anterior que da vuelta a la punta: con dolor de pecho hay que descartarlo primero.','Repolarización precoz.');V.push('Busca descenso del PR en DII y elevación del PR en aVR.')}
   else{isq=true;const n=ca.length?'de cara '+y(ca):`en ${y(ce)}`;
    add('iam','urg',`Infarto agudo con elevación del ST ${n}`,`Elevación en derivaciones contiguas (${y(ce)})`+(espejo?', con imagen en espejo en el lado opuesto, que apoya el diagnóstico.':'.')+(dolor?'':' Sin dolor de pecho hay que comparar con un trazo previo, pero no se descarta.'),['UDMI','SCAA','SCAE'],['st','caras'],0);
    L[L.length-1].caras=ca;
    V.push(`Comprueba la medida en el punto J: en V2 y V3 se necesitan al menos ${U.v23} milímetros y en las demás ${U.otras}, en dos derivaciones contiguas.`);
    if(ca.includes('inferior'))V.push('En un infarto inferior se toman derivaciones derechas (V4R) para buscar daño del ventrículo derecho. Compara DIII con DII: si DIII es mayor, orienta a la coronaria derecha.');
    if(!espejo)V.push('No marcaste imagen en espejo. Búscala: su ausencia no descarta el infarto, pero su presencia lo apoya.');
    A.push('Pericarditis, si la elevación es cóncava y difusa.',d.stf==='concava'||!dolor?'Repolarización precoz, en jóvenes sin dolor y con el punto J en muesca.':'Aneurisma ventricular, si hay ondas Q y la elevación es antigua.','Hipertrofia ventricular izquierda, si la S de V1 a V3 es muy profunda.');refs.add('MAC')}}
  else if(el.filter(x=>x!=='aVR').length){add('eln','alt','Elevación del ST que no cumple el criterio','Está en una sola derivación o en derivaciones que no son contiguas.',['UDMI'],['st','caras'],3);V.push('Repite el trazo y compara con uno previo: el infarto es un proceso, no una foto.');if(el.includes('DIII')&&['V4','V5','V6'].some(x=>de.includes(x)))A.push('Patrón de Aslanger: elevación solo en DIII con descenso en V4 a V6, en un infarto inferior con enfermedad de otros vasos.')}
  if(!ce.length&&el.includes('aVR')&&de.length>=6){isq=true;add('avr','urg','Isquemia subendocárdica extensa','Elevación en aVR con descenso del ST en seis o más derivaciones.',['UDMI','SCAE'],['st'],0);A.push('Enfermedad del tronco o de varios vasos, pero también anemia grave, choque o una taquicardia muy rápida.')}
  else if(!ce.length&&de.filter(x=>ANT.includes(x)).length>=2&&!de.some(x=>['V5','V6'].includes(x))&&!brd){isq=true;add('post','urg','Posible infarto posterior','Descenso del ST concentrado en V1 a V4: puede ser la imagen en espejo de una elevación en la cara posterior.',['UDMI','SCAE'],['st','caras'],0);V.push('Se confirma con las derivaciones V7 a V9, donde basta 0.5 milímetros. Busca también una R alta en V1 a V3.');A.push('Isquemia anterior sin elevación del ST.')}
  else if(!ce.length&&cd.length){isq=true;add('dst',dolor||desm?'urg':'alt','Descenso del ST compatible con isquemia',`Descenso en derivaciones contiguas (${y(cd)}). Pesa más si es horizontal o descendente.`,['UDMI'],['st'],1);A.push('Sobrecarga por hipertrofia ventricular izquierda.','Efecto de la digoxina o potasio bajo.');if(brd)A.push('Con bloqueo de rama derecha, un descenso leve en V1 a V3 es esperado.')}
  else if(!ce.length&&!el.length&&de.length)V.push('El descenso del ST está en una sola derivación: no cumple el criterio, que pide dos contiguas.')}

 /* ---------- Onda T ---------- */
 const ti=d.tl?ord(Object.keys(d.tl).filter(x=>d.tl[x])):[];
 if(d.t==='ns')P.push('La onda T.');
 if(!tv&&d.t==='pic'){H.push('Ondas T picudas y angostas');const gr=(an&&!brd&&!bri&&!mp)||d.p==='nada'||d.pr==='l';
  add('hk','urg',gr?'Hiperpotasemia con datos de gravedad':'Hiperpotasemia','T altas, picudas, simétricas y de base angosta'+(gr?', con cambios en la P, el PR o el QRS.':'.')+' El trazo no mide el potasio: se confirma en el laboratorio.',['HK','DUR'],['elec','st'],gr?0:2);
  A.push(dolor?'Ondas T hiperagudas de un infarto que empieza: son anchas y desproporcionadas para su QRS.':'T altas normales en personas jóvenes.')}
 if(!tv&&d.t==='inv'){const x=ti.filter(z=>!['aVR','V1','DIII','aVL'].includes(z)),sec=brd?x.filter(z=>!['V2','V3'].includes(z)):x,ct=contiguas(ti.filter(z=>z!=='aVR'));
  H.push('Ondas T invertidas'+(ti.length?` en ${y(ti)}`:''));
  if(!ti.length)P.push('En qué derivaciones está invertida la T.');
  else if(bri||mp||d.delta===true)V.push('La T invertida puede ser secundaria a la activación anormal del QRS: debe ir en sentido contrario a él.');
  else if(!sec.length)V.push(brd&&x.length?'Con bloqueo de rama derecha, la T invertida en V1 a V3 es esperada.':'La T invertida en aVR es normal, y en V1, DIII o aVL aisladas suele serlo.');
  else if(ti.includes('V2')&&ti.includes('V3')&&!brd&&!el.length){add('wel',dolor?'urg':'alt',dolor?'Posible síndrome de Wellens':'Ondas T invertidas de V2 a V3','T invertidas o bifásicas en V2 y V3. Si el paciente tuvo dolor y ya no lo tiene, sugieren una estenosis crítica de la descendente anterior.',['WEL','UDMI'],['st'],1);A.push('Tromboembolia pulmonar, sobre todo si también está invertida en DIII.','Patrón juvenil persistente o hemorragia intracraneal.');refs.add('TEPE')}
  else if(ct.length){add('tin',dolor?'urg':'alt','Ondas T invertidas en derivaciones contiguas',`En ${y(ct)}. Son sugestivas de isquemia si son nuevas y miden más de ${1*k} milímetro${k===1?'':'s'}.`,['UDMI'],['st'],3);A.push('Sobrecarga ventricular, miocarditis o miocardiopatía.')}
  else V.push('La T invertida no está en dos derivaciones contiguas: compárala con un trazo previo.')}
 if(d.t==='n')H.push('Ondas T normales');

 /* ---------- Modo completo ---------- */
 if(d.qt&&fc){const rr=60/fc,c=corrige(d.qt,rr),lim=d.sexo==='m'?460:450;d.qtc=c;H.push(`QT de ${d.qt} milisegundos; corregido ${c.f} (Fridericia) y ${c.b} (Bazett)`);
  if(tv){}
  else if(c.f>=500&&!an)add('qt','urg','QT muy prolongado','El QT corregido es de 500 milisegundos o más, el límite en que sube el riesgo de torsade de pointes.',['RAU','DREW','TV'],['qt'],1);
  else if(c.f>=lim)add('qt','alt','QT prolongado',`El QT corregido rebasa ${lim} milisegundos, el límite para ${d.sexo==='m'?'mujeres':'hombres'}.`+(an?' Con QRS ancho se exagera: valora el intervalo JT.':''),['RAU','DREW'],['qt'],4);
  else if(c.f<=320)add('qtc','alt','QT corto','El QT corregido es de 320 milisegundos o menos.',['TV'],['qt'],4);
  if(irr)V.push('Con un ritmo irregular, promedia el QT de varios latidos.')}
 if(d.eje&&d.eje.di!=null&&d.eje.avf!=null){const e=d.eje;let t='normal',id=null;if(e.di&&e.avf)t='normal';else if(e.di&&!e.avf){if(e.dii===true)t='normal, entre 0 y −30 grados';else if(e.dii===false){t='desviado a la izquierda';id='ejei'}else t='hacia la izquierda: falta ver DII'}else if(!e.di&&e.avf){t='desviado a la derecha';id='ejed'}else{t='extremo';id='ejex'}
  H.push(`Eje ${t}`);
  if(id&&!tv){add(id,'alt','Eje '+t,id==='ejei'?'QRS positivo en DI y negativo en aVF y DII. La causa más común es el bloqueo fascicular anterior izquierdo.':id==='ejed'?'QRS negativo en DI y positivo en aVF. Piensa en sobrecarga del ventrículo derecho, y descarta primero que los electrodos de los brazos estén invertidos.':'QRS negativo en DI y en aVF.',['SUR'],['eje'],6);
   if(id==='ejei'&&brd)V.push('Bloqueo de rama derecha con eje a la izquierda: sugiere bloqueo bifascicular.')}
  if(tv&&id==='ejex')H.push('El eje extremo apoya el origen ventricular')}
 if(d.ql){const q=ord(Object.keys(d.ql).filter(x=>d.ql[x])),c=contiguas(q.filter(x=>x!=='aVR'));if(q.length)H.push(`Ondas Q anchas o profundas en ${y(q)}`);
  if(c.length&&!bri&&!tv){const ca=caras(c);add('q','alt','Ondas Q patológicas'+(ca.length?` de cara ${y(ca)}`:''),`En derivaciones contiguas (${y(c)}). Sugieren un infarto previo${isq?' o en evolución':''}.`,['UDMI'],['qrs'],4);A.push('Miocardiopatía hipertrófica, preexcitación o electrodos mal colocados también dan ondas Q.')}
  else if(q.length&&!c.length)V.push('La onda Q en una sola derivación no cumple el criterio de infarto previo.')}
 if(d.volt!=null){const mv=d.volt/k;H.push(`S de V1 más R de V5 o V6: ${d.volt} milímetros`);if(mv>=35&&!bri&&!mp&&!tv){add('hvi','alt','Voltaje de hipertrofia ventricular izquierda',`S de V1 más R de V5 o V6 de ${d.volt} milímetros (criterio de Sokolow-Lyon: ${35*k} o más). En jóvenes y deportistas puede ser normal.`,['HAN'],['qrs'],5);V.push('Busca descenso del ST con T invertida asimétrica en DI, aVL, V5 y V6, que apoya la hipertrofia.')}}

 /* ---------- Cierre ---------- */
 L.sort((a,b)=>N[a.niv]-N[b.niv]||a.pr-b.pr);
 const anorm=L.filter(x=>x.niv!=='ok'),urg=anorm.some(x=>x.niv==='urg');let pri,est;
 if(anorm.length){pri=anorm[0];est=pri.niv}
 else if(P.length){pri={id:'nc',t:'Con estas respuestas no se puede concluir',por:'Falta información importante para dar una lectura. Revisa los puntos pendientes y vuelve a contestarlos.'};est='nc'}
 else{pri={id:'nl',t:'Sin alteraciones en lo que revisaste',por:`Ritmo sinusal a ${fc} por minuto, con PR, QRS, ST y onda T dentro de lo esperado.`};est='ok'}
 if(est==='ok'||!isq&&dolor){if(dolor)V.push('Con dolor de pecho, un trazo sin cambios de isquemia no descarta un infarto: se repite y se compara.');if(dolor)refs.add('SCAA')}
 const sin=[];if(d.modo!=='completo')sin.push('el QT','el eje','las ondas Q','el voltaje');
 if(!ir.size)ir.add('ritmo');
 const u=a=>[...new Set(a)];
 return{est,urg,pri,otros:L.filter(x=>x!==pri),lista:L,hall:H,alt:u(A).slice(0,5),rev:u(V).slice(0,6),pend:P,sin,refs:[...refs].map(x=>REF[x]),ir:[...ir].map(x=>PASO[x])}}
return{interpreta,umbrales,contiguas,caras,corrige,DER,REF,PASO,y};
})();
if(typeof module!=='undefined')module.exports=Reglas;
