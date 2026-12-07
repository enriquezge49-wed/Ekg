/* EKG · versión 1.4: trazos nuevos del motor, ritmos de marcapasos definitivo, casos nuevos de lectura y de guardia.
   Se carga después de motor.js, casos-guardia.js y leccion.js, y antes de aprender.js.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
(()=>{
const E=window.ECGM;if(!E)return;
const {normalMorph,pacedMorph,sinus,V,C,P_SINUS}=E;
const RATE=(d,min,max,label)=>({key:'rate',label:label||'Frecuencia cardiaca',unit:'por minuto',min,max,step:1,def:d});
const sinusR=o=>g=>sinus(g,Object.assign({rate:()=>g.p.rate},o||{}));
const D=id=>E.DEFS.find(d=>d.id===id);
const add=d=>{if(!D(d.id))E.DEFS.push(d)};
/* Inserta un evento en su lugar por tiempo (los arreglos del motor deben ir ordenados) */
const ins=(g,arr,o)=>{let i=arr.length;while(i>0&&arr[i-1].t>o.t)i--;arr.splice(i,0,o);if(o.t>g.tmax)g.tmax=o.t};
const spike=(g,t)=>ins(g,g.A,{t,m:[],spike:true});

/* ---------- Variantes normales ---------- */
add({id:'repol_precoz',cat:'otros',name:'Repolarización precoz',params:[RATE(58,48,80)],rhythm:sinusR({resp:0.05}),
 morph:(p,k)=>{if(k!=='n')return null;const m=normalMorph();m.tw.a=0.5;
  m.extras=[{kind:'g',t:98,s:7,a:0.16,leads:{V3:0.6,V4:1,V5:1,V6:0.7,II:0.55,III:0.4,aVF:0.5}},
   {kind:'st',a:0.13,t:-30,s:28,leads:{V2:0.9,V3:1.2,V4:1.1,V5:0.8,V6:0.5,II:0.45,aVF:0.4,III:0.3}}];return m},
 info:{def:'Variante normal frecuente en jóvenes, deportistas y personas de piel oscura: elevación del punto J con muesca o empastamiento al final del QRS y ST cóncavo.',
  crit:['Muesca o empastamiento al final del QRS (onda J) en derivaciones inferiores o laterales','Elevación del ST cóncava hacia arriba, sobre todo de V2 a V5','Ondas T altas y amplias, que acompañan al QRS','Sin descenso recíproco del ST ni descenso del PR, y sin cambios con los días']}});
add({id:'nino',cat:'otros',name:'Electrocardiograma del niño pequeño',params:[RATE(118,90,150)],rhythm:sinusR({pr:()=>0.11,resp:0.1}),
 morph:(p,k)=>{if(k!=='n')return null;const m=normalMorph();
  m.qrs=[C(12,6,0.18,V(0.4,0.2,0.8)),C(32,9,0.9,V(-0.15,0.75,0.65)),C(50,9,1.2,V(-0.25,0.85,0.45)),C(66,8,0.5,V(0.6,0.2,-0.75))];m.qrsDur=70;
  m.tw={a:0.3,v:V(0.55,0.6,-0.58),s1:45,s2:30};m.qtc=0.4;return m},
 info:{def:'En el niño pequeño predomina el ventrículo derecho: es normal el eje a la derecha, la R alta en V1 y la onda T negativa de V1 a V3.',
  crit:['Frecuencia más alta que la del adulto (de 100 a 150 por minuto en el lactante)','Eje desviado a la derecha (hasta +120 grados en el primer año)','R dominante en V1 y S profunda en V6','Onda T negativa de V1 a V3 desde la primera semana hasta la adolescencia (patrón juvenil)','PR y QRS más cortos que en el adulto']}});
add({id:'atleta',cat:'otros',name:'Corazón de atleta',params:[RATE(46,38,60)],rhythm:sinusR({resp:0.14,pr:()=>0.22}),
 morph:(p,k)=>{if(k!=='n')return null;const m=normalMorph();m.qrs.forEach(c=>c.a*=1.45);m.tw.a=0.55;
  m.extras=[{kind:'st',a:0.1,t:-30,s:28,leads:{V2:1,V3:1.1,V4:0.9,V5:0.6}}];return m},
 info:{def:'Adaptación del corazón al entrenamiento intenso: tono vagal alto y crecimiento fisiológico de las cavidades.',
  crit:['Bradicardia sinusal (puede bajar de 40 por minuto en reposo) y arritmia sinusal respiratoria','Bloqueo auriculoventricular de primer grado o Mobitz I que desaparecen con el ejercicio','Criterio de voltaje aislado de hipertrofia ventricular izquierda','Repolarización precoz','Son anormales y obligan a estudiar: ondas T negativas fuera de V1 a V3, ondas Q patológicas, bloqueo de rama izquierda, preexcitación, QT largo o patrón de Brugada']}});

/* ---------- Escenarios nuevos del monitor ---------- */
add({id:'fa_wpw',cat:'arr',name:'Fibrilación auricular preexcitada',params:[RATE(220,170,280,'Respuesta ventricular media')],
 rhythm:function*(g){let t=0.2,last=0.3;while(true){const mean=60/g.p.rate,rr=Math.max(0.2,mean*(0.55+g.rng()*0.95));g.ven(t,'n',last,{sc:0.8+g.rng()*0.45});last=rr;t+=rr;yield}},
 morph:(p,k)=>{const m=normalMorph();m.qrs.forEach(c=>{c.t+=40;c.s*=1.15});m.qrs.unshift(C(32,24,0.95,V(0.5,0.55,0.65)));m.qrs[1].a=0;m.qrsDur=140;m.tw.a=0.3;m.tw.v=V(-0.3,-0.2,-0.4);return m},
 cont:(g,t)=>{let x=0,y=0,z=0;for(const c of g.fib){const a=0.03*c.a*Math.sin(2*Math.PI*c.f*t+c.ph);x+=a*c.v[0];y+=a*c.v[1];z+=a*c.v[2]}return[x,y,z]},
 info:{def:'Fibrilación auricular en un paciente con vía accesoria: los impulsos bajan por la vía, sin el freno del nodo, y la frecuencia puede superar 250 por minuto.',
  crit:['Taquicardia irregularmente irregular','QRS anchos y de forma cambiante latido a latido (distinto grado de preexcitación)','Frecuencia muy alta; intervalos R–R de menos de 250 milisegundos indican vía peligrosa','Puede degenerar en fibrilación ventricular']}});
add({id:'tca',cat:'elec',name:'Intoxicación por antidepresivos tricíclicos',params:[RATE(128,100,150)],rhythm:sinusR({pr:()=>0.17}),
 morph:(p,k)=>{if(k!=='n')return null;const m=normalMorph();m.qrs.forEach(c=>{c.t*=1.25;c.s*=1.3});
  m.qrs.push(C(112,14,0.6,V(-0.92,-0.35,0.2)));m.qrsDur=135;m.qtc=0.47;m.tw.a=0.3;return m},
 info:{def:'Los antidepresivos tricíclicos bloquean los canales rápidos de sodio: ensanchan el QRS y favorecen arritmias ventriculares y convulsiones.',
  crit:['Taquicardia sinusal (efecto anticolinérgico)','QRS mayor de 100 milisegundos (riesgo de convulsiones) o de 160 (riesgo de arritmia ventricular)','Onda R terminal en aVR mayor de 3 milímetros y S terminal empastada en DI y aVL','QT prolongado']}});

/* ---------- Marcapasos definitivo: funcionamiento y fallas ---------- */
const RRP=60/70;
add({id:'mp_fcaptura',cat:'otros',name:'Falla de captura del marcapasos',params:[],
 rhythm:function*(g){let t=0.3,last=RRP,i=0;while(true){if(i%3===1){spike(g,t);last+=RRP}else{g.ven(t,'paced',last);last=RRP}t+=RRP;i++;yield}},
 info:{def:'El marcapasos dispara, pero el estímulo no despolariza el ventrículo: hay espícula sin QRS detrás.',
  crit:['Espículas a la frecuencia programada','Algunas espículas no van seguidas de QRS ni de onda T','La frecuencia efectiva es menor que la programada','La espícula cae fuera del periodo refractario: no es por un latido propio previo']}});
add({id:'mp_fsensado',cat:'otros',name:'Falla de detección del marcapasos',params:[],
 rhythm:function*(g){let ts=0.15,tp=0.62,lastV=-1;const sr=60/84;
  while(true){const vs=ts+0.16;
   if(tp<vs){if(tp-lastV<0.4)spike(g,tp);else{ins(g,g.Vn,{t:tp,k:'paced',rr:Math.min(2,tp-lastV)});lastV=tp}tp+=RRP}
   else{ins(g,g.A,{t:ts,m:P_SINUS});if(vs-lastV>0.36){ins(g,g.Vn,{t:vs,k:'n',rr:Math.min(2,vs-lastV),pr:160});lastV=vs}ts+=sr}
   yield}},
 info:{def:'El marcapasos no «ve» los latidos propios del paciente y sigue disparando a su ritmo fijo, como si estuviera en modo asincrónico.',
  crit:['Latidos propios del paciente (con P y QRS estrecho) y, encima, espículas que no respetan esos latidos','Espículas que caen dentro o justo después del QRS propio, sin capturar (el ventrículo está refractario)','Espículas que capturan cuando caen lejos del latido propio','Riesgo: una espícula sobre la onda T puede desencadenar fibrilación ventricular']}});
add({id:'mp_sobre',cat:'otros',name:'Sobredetección del marcapasos',params:[],noise:0.35,
 rhythm:function*(g){let t=0.3,last=RRP,i=0;while(true){if(i%5===3){const gap=2.4;t+=gap-RRP;last=gap}g.ven(t,'paced',last);last=RRP;t+=RRP;i++;yield}},
 info:{def:'El marcapasos confunde señales que no son latidos (miopotenciales del músculo, interferencia, ondas T altas) con latidos propios y se inhibe.',
  crit:['Latidos estimulados normales a la frecuencia programada','Pausas sin espícula más largas que el intervalo programado','Durante la pausa no hay latido propio que justifique la inhibición','Puede reproducirse con maniobras que activan los pectorales']}});

/* Ritmos de marcapasos para el atlas y el monitor (fuera de la lista de 36) */
const S_=(fc,pas,pad,sat,co2,fr,temp)=>({fc,pas,pad,sat,co2,fr,temp});
window.MP_RITMOS=[
 {n:'Marcapasos ventricular (VVI) funcionando',def:D('mp_vvi'),p:{rate:70},v:S_(70,118,72,97,38,14,36.6),pulso:1,
  f:{causas:'Bloqueo auriculoventricular avanzado o fibrilación auricular con respuesta lenta.',conducta:'Comprobar que cada espícula capture y que el marcapasos se inhiba con los latidos propios. Revisión programada en la clínica de marcapasos.',perla:'VVI: estimula el ventrículo, detecta el ventrículo y se inhibe con los latidos propios.'}},
 {n:'Marcapasos bicameral (DDD) funcionando',def:D('mp_ddd'),p:{rate:70},v:S_(70,122,74,98,38,14,36.6),pulso:1,
  f:{causas:'Bloqueo auriculoventricular con nodo sinusal sano o enfermedad del sistema de conducción.',conducta:'Comprobar la captura auricular y la ventricular y el intervalo auriculoventricular programado.',perla:'Dos espículas por latido: una antes de la P y otra antes del QRS.'}},
 {n:'Falla de captura del marcapasos',def:D('mp_fcaptura'),p:{},v:S_(47,86,54,94,36,16,36.5),pulso:0.85,alta:true,
  f:{causas:'Desplazamiento o fractura del electrodo, aumento del umbral (isquemia, fibrosis, hiperpotasemia, acidosis, antiarrítmicos), batería agotada o salida programada muy baja.',conducta:'Si hay bradicardia con compromiso: marcapasos transcutáneo y atropina o infusión de adrenalina mientras llega el cardiólogo. Radiografía de tórax para ver el electrodo, electrolitos e interrogar el dispositivo con el programador para subir la salida.',perla:'Espícula sin QRS detrás es falla de captura, siempre que no caiga dentro del periodo refractario de un latido propio.'}},
 {n:'Falla de detección del marcapasos',def:D('mp_fsensado'),p:{},v:S_(84,116,72,97,38,14,36.6),pulso:1,
  f:{causas:'Sensibilidad programada demasiado baja, desplazamiento del electrodo, latidos propios de baja amplitud o interferencia por un imán.',conducta:'Interrogar el dispositivo y ajustar la sensibilidad. Monitorizar: una espícula sobre la onda T puede provocar fibrilación ventricular. Corregir electrolitos.',perla:'Si las espículas «ignoran» los latidos propios, el marcapasos no está detectando: es como si trabajara en modo asincrónico.'}},
 {n:'Sobredetección del marcapasos',def:D('mp_sobre'),p:{},v:S_(56,98,62,96,38,16,36.6),pulso:0.9,
  f:{causas:'Miopotenciales del pectoral o del diafragma, interferencia electromagnética, ondas T altas o una fractura del electrodo que genera ruido.',conducta:'Si hay síntomas, poner un imán sobre el generador lo pasa a modo asincrónico mientras se reprograma. Interrogar el dispositivo y bajar la sensibilidad.',perla:'Pausa sin espícula más larga que el intervalo programado y sin latido propio que la explique: piensa en sobredetección.'}}
];

/* ---------- Señal del motor para los casos de lectura (leccion.js) ---------- */
const LN=['I','II','III','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
window.motorSig=(def,p,seed)=>{const N=2500,o={},b=new Float32Array(12),g=new E.Gen(def,{...(p||{})},seed||4242);LN.forEach(k=>o[k]=new Float32Array(N));
 for(let i=0;i<N;i++){g.value(i/250+0.4,b);for(let j=0;j<12;j++)o[LN[j]][i]=b[j]}return o};
})();

/* ---------- Casos de lectura nuevos (se agregan a los 10 de leccion.js) ---------- */
window.LEC_EXTRA={cfg:{
 wellens:()=>({motor:'wellens',p:{rate:68,tipo:'B'},seed:301}),brugada:()=>({motor:'brugada',p:{rate:84},seed:302}),wpw:()=>({motor:'wpw',p:{rate:76},seed:303}),
 osborn:()=>({motor:'hipotermia',p:{rate:40},seed:304}),digital:()=>({motor:'digital',p:{rate:58},seed:305}),qtlargo:()=>({motor:'qtlargo',p:{rate:62,qtc:560},seed:306}),
 repol:()=>({motor:'repol_precoz',p:{rate:56},seed:307}),tep:()=>({motor:'tep',p:{rate:118},seed:308}),post:()=>({motor:'iam_post',p:{rate:84,fase:1},seed:309}),hipok:()=>({motor:'hipok',p:{rate:78,k:2.3},seed:310})},
cases:[
{id:'wellens',cfg:'wellens',titulo:'Dolor que ya se quitó',
 vineta:'Hombre de 54 años, fumador, con diabetes. Ayer tuvo dolor opresivo en el pecho de 20 minutos al subir escaleras, que cedió con el reposo. Hoy llega sin dolor. La troponina de alta sensibilidad está apenas por arriba del límite.',
 signos:['Presión arterial 136/84 milímetros de mercurio','Frecuencia cardiaca 68 por minuto','Saturación de oxígeno 97 %','Sin dolor al momento del estudio'],
 opciones:['Electrocardiograma normal: puede irse a casa','Síndrome de Wellens (estenosis crítica de la descendente anterior)','Infarto con elevación del ST anterior agudo','Pericarditis aguda'],
 correcta:1,diagnostico:'Síndrome de Wellens tipo B',
 explicacion:'Ondas T profundas y simétricas en V2 y V3, con ST casi isoeléctrico, sin ondas Q y con buena progresión de la R, en un paciente que tuvo angina y ahora está sin dolor. Es la huella de una estenosis crítica proximal de la descendente anterior que puede ocluirse en días.',
 hallazgos:[{t:'Ondas T negativas, profundas y simétricas en las precordiales derechas y medias',leads:['V2','V3']},{t:'ST isoeléctrico o elevado menos de 1 milímetro',leads:['V2','V3','V4']},{t:'Sin ondas Q y con progresión normal de la onda R',leads:['V1','V2','V3','V4']}],
 porque:['Las T profundas y simétricas en V2–V3 después de un dolor anginoso no son normales: mandarlo a casa es el error que el patrón busca evitar.',null,'No hay elevación del ST ni dolor activo; el patrón aparece en el periodo sin dolor.','La pericarditis eleva el ST de forma difusa y desciende el PR; no da T profundas localizadas en V2–V3.'],
 conducta:['Manejo como síndrome coronario agudo sin elevación del ST de alto riesgo: ácido acetilsalicílico, segundo antiplaquetario y anticoagulación según el protocolo.','Coronariografía temprana para revascularizar la descendente anterior.','No hacer prueba de esfuerzo: puede precipitar un infarto anterior extenso.'],
 perla:'Wellens se ve cuando el paciente ya no tiene dolor. Si vuelve el dolor, la T puede «normalizarse» (seudonormalización) y el trazo engaña.'},
{id:'brugada',cfg:'brugada',titulo:'Síncope con fiebre',
 vineta:'Hombre de 32 años con fiebre de 39 °C por una infección de vías respiratorias. Esta mañana tuvo un desmayo súbito sin pródromos mientras estaba acostado. Su padre murió dormido a los 40 años.',
 signos:['Presión arterial 118/72 milímetros de mercurio','Frecuencia cardiaca 84 por minuto','Temperatura 39.1 °C','Saturación de oxígeno 98 %'],
 opciones:['Bloqueo de rama derecha completo','Patrón de Brugada tipo 1','Infarto con elevación del ST anteroseptal','Repolarización precoz benigna'],
 correcta:1,diagnostico:'Patrón de Brugada tipo 1 desenmascarado por la fiebre',
 explicacion:'Elevación del ST en V1 y V2 en forma de domo, descendente y convexa, que termina en una onda T negativa. Con síncope arrítmico y muerte súbita familiar, es síndrome de Brugada: riesgo de fibrilación ventricular.',
 hallazgos:[{t:'Elevación del ST de 2 milímetros o más en domo, que baja hacia una T negativa',leads:['V1','V2']},{t:'El resto de las derivaciones es normal',leads:['I','II','V5','V6']}],
 porque:['En el bloqueo de rama derecha hay rsR\' con S ancha en DI y V6 y el ST no se eleva en domo.',null,'El infarto anteroseptal tiene dolor, ST con otra forma, cambios recíprocos y evolución con ondas Q.','La repolarización precoz eleva el ST de forma cóncava en derivaciones laterales e inferiores, con T positiva.'],
 conducta:['Bajar la fiebre con paracetamol y medios físicos; monitor continuo.','Evitar fármacos que bloquean los canales de sodio (antiarrítmicos de clase I, algunos antidepresivos y anestésicos), el alcohol y la cocaína.','Valoración por electrofisiología: con síncope arrítmico se indica desfibrilador automático implantable. En una tormenta eléctrica, isoproterenol o quinidina.','Estudiar a los familiares de primer grado.'],
 perla:'La fiebre, los bloqueadores de sodio y comidas abundantes desenmascaran el patrón. Coloca V1 y V2 uno o dos espacios intercostales más arriba para verlo mejor.'},
{id:'wpw',cfg:'wpw',titulo:'Palpitaciones de repetición en un joven',
 vineta:'Estudiante de 19 años que acude a su revisión deportiva. Cuenta episodios de palpitaciones rápidas de inicio y fin súbitos desde la secundaria. Hoy está asintomático.',
 signos:['Presión arterial 112/70 milímetros de mercurio','Frecuencia cardiaca 76 por minuto','Saturación de oxígeno 99 %','Exploración física normal'],
 opciones:['Bloqueo de rama izquierda incompleto','Preexcitación ventricular (Wolff-Parkinson-White)','Bloqueo auriculoventricular de primer grado','Hipertrofia ventricular izquierda'],
 correcta:1,diagnostico:'Preexcitación ventricular: patrón de Wolff-Parkinson-White',
 explicacion:'PR corto (menos de 120 milisegundos), onda delta que empasta el inicio del QRS y QRS algo ancho con cambios secundarios del ST y la T. Con palpitaciones paroxísticas es síndrome de Wolff-Parkinson-White.',
 hallazgos:[{t:'PR corto: el QRS empieza casi pegado a la P',leads:['ritmo','II']},{t:'Onda delta: subida lenta y empastada del inicio del QRS',leads:['I','V4','V5','V6']},{t:'Cambios secundarios del ST y de la onda T',leads:['V5','V6']}],
 porque:['En el bloqueo de rama el PR es normal y no hay onda delta.',null,'En el bloqueo de primer grado el PR es largo, no corto.','La hipertrofia da voltajes altos con sobrecarga, sin PR corto ni onda delta.'],
 conducta:['Referir a electrofisiología: en el síndrome sintomático, la ablación con catéter de la vía accesoria es curativa.','En una taquicardia ortodrómica estable: maniobras vagales y adenosina.','En fibrilación auricular preexcitada no dar adenosina, betabloqueador, calcioantagonista, digoxina ni amiodarona intravenosa: procainamida o cardioversión sincronizada.'],
 perla:'PR corto más onda delta es preexcitación. Si además hay taquicardias, ya es síndrome.'},
{id:'osborn',cfg:'osborn',titulo:'Hallado en la calle en una madrugada fría',
 vineta:'Hombre de 66 años encontrado inconsciente en la vía pública a las 6 de la mañana, con ropa mojada. Somnoliento, con piel fría y rígida. La temperatura central es de 30 °C.',
 signos:['Presión arterial 92/58 milímetros de mercurio','Frecuencia cardiaca 40 por minuto','Temperatura central 30 °C','Frecuencia respiratoria 10 por minuto'],
 opciones:['Hiperpotasemia','Hipotermia con ondas J de Osborn','Infarto inferior con elevación del ST','Bloqueo auriculoventricular de segundo grado'],
 correcta:1,diagnostico:'Hipotermia moderada con ondas J de Osborn',
 explicacion:'Bradicardia sinusal con PR y QT largos, temblor en la línea de base y una «joroba» positiva al final del QRS (onda J de Osborn), más visible en las derivaciones inferiores y laterales. Su tamaño crece conforme baja la temperatura.',
 hallazgos:[{t:'Onda J de Osborn: muesca positiva al final del QRS',leads:['II','III','aVF','V4','V5','V6']},{t:'Bradicardia sinusal con PR largo',leads:['ritmo']},{t:'Línea de base con artefacto por temblor',leads:['ritmo','I']}],
 porque:['La hiperpotasemia da T picudas y QRS ancho, no una joroba al final del QRS.',null,'No hay elevación del ST en territorio coronario ni cambios recíprocos; la onda J es una muesca, no un segmento ST elevado.','Todas las P conducen; no hay latidos bloqueados.'],
 conducta:['Mover al paciente con suavidad y en horizontal: el corazón frío puede caer en fibrilación ventricular.','Retirar la ropa mojada y recalentar: externo activo (mantas térmicas) e interno (soluciones intravenosas tibias de 38 a 42 °C, oxígeno caliente y humidificado).','Monitor continuo, glucosa, electrolitos y gasometría.'],
 perla:'Nadie está muerto hasta que está caliente y muerto: en el paro por hipotermia la reanimación se prolonga mientras se recalienta.'},
{id:'digital',cfg:'digital',titulo:'Náusea y visión amarilla',
 vineta:'Mujer de 81 años con fibrilación auricular e insuficiencia cardiaca que toma digoxina y furosemida. Llega por náusea, vómito, confusión y porque «ve todo amarillo». La creatinina subió a 2.1 miligramos por decilitro.',
 signos:['Presión arterial 104/66 milímetros de mercurio','Frecuencia cardiaca 58 por minuto','Potasio 3.1 miliequivalentes por litro','Saturación de oxígeno 94 %'],
 opciones:['Isquemia subendocárdica difusa','Efecto digitálico con datos clínicos de intoxicación','Hipercalcemia','Hipotermia'],
 correcta:1,diagnostico:'Efecto digitálico; el cuadro clínico sugiere intoxicación por digoxina',
 explicacion:'El ST desciende de forma cóncava, en cubeta (como el bigote de Dalí), con T aplanada, QT corto y PR algo largo. Esa es la huella de la digoxina. Los síntomas digestivos, la confusión, la visión amarilla, la falla renal y el potasio bajo apuntan a intoxicación.',
 hallazgos:[{t:'Descenso del ST en cubeta, cóncavo hacia arriba',leads:['V4','V5','V6','II']},{t:'Onda T aplanada y QT corto',leads:['V5','V6']},{t:'Bradicardia con PR algo largo',leads:['ritmo']}],
 porque:['La isquemia subendocárdica desciende el ST de forma horizontal o descendente, no en cubeta, y suele elevar el ST en aVR.',null,'La hipercalcemia acorta el QT a expensas del ST, sin la cubeta.','La hipotermia da ondas J de Osborn y temblor.'],
 conducta:['Suspender la digoxina y medir su nivel sérico, potasio, magnesio y creatinina.','Corregir el potasio y el magnesio con cuidado.','Anticuerpos antidigoxina (fragmentos Fab) si hay arritmia grave, bradicardia con compromiso, potasio mayor de 5 en la intoxicación aguda o daño de órgano.','Evitar la cardioversión eléctrica si no es indispensable.'],
 perla:'La cubeta solo indica que el paciente toma digoxina. La intoxicación se diagnostica con la clínica, el nivel y las arritmias.'},
{id:'qtlargo',cfg:'qtlargo',titulo:'Desmayos con un antibiótico nuevo',
 vineta:'Mujer de 58 años hospitalizada por neumonía, tratada con claritromicina y ondansetrón. Ha tenido dos desmayos breves en el baño. Tiene magnesio de 1.4 miligramos por decilitro.',
 signos:['Presión arterial 124/78 milímetros de mercurio','Frecuencia cardiaca 62 por minuto','Saturación de oxígeno 95 %','Temperatura 37.4 °C'],
 opciones:['Hipopotasemia con ondas U','QT largo adquirido por fármacos','Bloqueo auriculoventricular de primer grado','Hipocalcemia'],
 correcta:1,diagnostico:'QT largo adquirido (QT corregido cercano a 560 milisegundos)',
 explicacion:'El QT ocupa más de la mitad del intervalo R–R y el QT corregido supera 500 milisegundos, con T ancha. Dos fármacos que alargan el QT más el magnesio bajo explican el riesgo de torsade de pointes, causa probable de los síncopes.',
 hallazgos:[{t:'QT que ocupa más de la mitad del R–R',leads:['ritmo','II']},{t:'Onda T ancha y de base amplia',leads:['V2','V3','V4']}],
 porque:['En la hipopotasemia lo que se alarga es el intervalo QU, con onda U prominente y ST descendido.',null,'El PR es normal.','La hipocalcemia alarga el QT a expensas del segmento ST con T de forma normal; aquí el contexto es farmacológico y la T es ancha.'],
 conducta:['Suspender la claritromicina y el ondansetrón y revisar cualquier otro fármaco que alargue el QT.','Sulfato de magnesio 2 gramos intravenoso y potasio hasta 4.5 a 5 miliequivalentes por litro.','Monitor continuo. Si aparece torsade de pointes: magnesio, desfibrilación si no hay pulso y considerar marcapasos o isoproterenol para subir la frecuencia.'],
 perla:'Un QT corregido de más de 500 milisegundos o que sube más de 60 con un fármaco obliga a suspenderlo.'},
{id:'repol',cfg:'repol',titulo:'Elevación del ST en un futbolista',
 vineta:'Hombre de 22 años, futbolista, que acude a su certificado médico. Está asintomático, sin dolor torácico ni antecedentes. El electrocardiograma llama la atención del médico de turno.',
 signos:['Presión arterial 116/68 milímetros de mercurio','Frecuencia cardiaca 56 por minuto','Saturación de oxígeno 99 %','Exploración física normal'],
 opciones:['Pericarditis aguda','Repolarización precoz (variante normal)','Infarto anterior con elevación del ST','Patrón de Brugada'],
 correcta:1,diagnostico:'Repolarización precoz',
 explicacion:'Elevación del ST cóncava hacia arriba de V2 a V5 con muesca al final del QRS (punto J) y T altas que acompañan al QRS, en un joven asintomático y con bradicardia. No hay descenso del PR ni cambios recíprocos: es una variante normal.',
 hallazgos:[{t:'Muesca o empastamiento al final del QRS (onda J)',leads:['V4','V5','II']},{t:'ST elevado y cóncavo con T alta',leads:['V2','V3','V4']},{t:'Sin descenso del PR y sin descenso recíproco del ST',leads:['II','aVR','III']}],
 porque:['La pericarditis tiene dolor pleurítico, frecuencia alta, descenso del PR y elevación difusa; en V6 el ST mide más de 25 % de la altura de la T.',null,'El infarto tiene dolor, ST convexo o recto, depresión recíproca y evolución.','En Brugada el ST se eleva en domo solo en V1–V2 con T negativa.'],
 conducta:['Explicar que es una variante normal y no requiere tratamiento.','Comparar con trazos previos si existen y repetir si hay duda.','Estudiar solo si hay síncope, muerte súbita familiar o el patrón aparece en derivaciones inferiores con muesca alta y ST horizontal.'],
 perla:'ST cóncavo, T alta, joven y sin dolor: piensa en repolarización precoz antes de activar un código infarto.'},
{id:'tep',cfg:'tep',titulo:'Disnea súbita después de un viaje largo',
 vineta:'Mujer de 45 años que regresó ayer de un viaje en autobús de 14 horas. Inició con disnea súbita, dolor pleurítico y taquicardia. Toma anticonceptivos orales.',
 signos:['Presión arterial 108/70 milímetros de mercurio','Frecuencia cardiaca 118 por minuto','Saturación de oxígeno 89 %','Frecuencia respiratoria 26 por minuto'],
 opciones:['Taquicardia sinusal por ansiedad','Taquicardia sinusal con patrón S1Q3T3 y sobrecarga del ventrículo derecho (tromboembolia pulmonar)','Infarto inferior','Pericarditis aguda'],
 correcta:1,diagnostico:'Taquicardia sinusal con patrón S1Q3T3: sospecha de tromboembolia pulmonar',
 explicacion:'Taquicardia sinusal (el hallazgo más frecuente), S en DI, Q y T negativa en DIII, y T negativas en precordiales derechas por sobrecarga del ventrículo derecho. Con el contexto, la probabilidad de tromboembolia pulmonar es alta.',
 hallazgos:[{t:'Taquicardia sinusal',leads:['ritmo']},{t:'Onda S en DI',leads:['I']},{t:'Onda Q y T negativa en DIII',leads:['III']},{t:'T negativas de V1 a V3',leads:['V1','V2','V3']}],
 porque:['La ansiedad no explica la desaturación ni las T negativas derechas.',null,'Una Q aislada en DIII sin elevación del ST en DII y aVF no es infarto inferior.','La pericarditis eleva el ST de forma difusa con descenso del PR.'],
 conducta:['Oxígeno para saturación mayor de 90 %.','Calcular la probabilidad clínica (escala de Wells) y confirmar con angiotomografía pulmonar.','Anticoagular desde la sospecha alta si no hay contraindicación (heparina de bajo peso molecular o no fraccionada).','Si hay choque o hipotensión sostenida: fibrinólisis.'],
 perla:'El S1Q3T3 es específico pero poco sensible: un electrocardiograma «normal» no descarta tromboembolia pulmonar.'},
{id:'post',cfg:'post',titulo:'Dolor opresivo y descenso del ST en V1 a V3',
 vineta:'Hombre de 61 años con hipertensión y dislipidemia. Dolor opresivo retroesternal de 50 minutos, con diaforesis. El residente dice que es «solo un infradesnivel».',
 signos:['Presión arterial 142/88 milímetros de mercurio','Frecuencia cardiaca 84 por minuto','Saturación de oxígeno 95 %','Dolor 8 de 10'],
 opciones:['Isquemia subendocárdica anterior sin elevación del ST','Infarto posterior (equivalente de infarto con elevación del ST)','Bloqueo de rama derecha','Hipertrofia ventricular derecha'],
 correcta:1,diagnostico:'Infarto posterior: imagen en espejo en V1 a V3',
 explicacion:'Descenso horizontal del ST máximo en V2 y V3 con R alta y T positiva en V1–V2, en un paciente con dolor isquémico activo. Es la imagen en espejo de una elevación del ST en la cara posterior: se confirma con V7 a V9.',
 hallazgos:[{t:'Descenso horizontal del ST máximo en V2 y V3',leads:['V1','V2','V3']},{t:'R alta y T positiva en precordiales derechas',leads:['V1','V2']}],
 porque:['Un descenso del ST limitado a V1–V3 con R alta no es isquemia subendocárdica: es la cara posterior vista al revés.',null,'No hay rsR\' ni S ancha en DI y V6.','No hay desviación del eje a la derecha ni otros datos de hipertrofia derecha, y hay dolor isquémico activo.'],
 conducta:['Tomar V7, V8 y V9: elevación del ST de 0.5 milímetros o más confirma el infarto posterior.','Activar el código infarto: es equivalente a un infarto con elevación del ST y necesita reperfusión.','Ácido acetilsalicílico, segundo antiplaquetario y anticoagulación según el protocolo.'],
 perla:'Voltea la hoja y mírala a contraluz: el descenso del ST en V1–V3 se convierte en elevación con onda Q.'},
{id:'hipok',cfg:'hipok',titulo:'Debilidad después de varios días con diarrea',
 vineta:'Mujer de 70 años con hipertensión tratada con hidroclorotiazida. Tiene diarrea de 5 días, debilidad en las piernas y calambres. Se siente con «el corazón brincando».',
 signos:['Presión arterial 102/64 milímetros de mercurio','Frecuencia cardiaca 78 por minuto','Potasio 2.3 miliequivalentes por litro','Magnesio 1.5 miligramos por decilitro'],
 opciones:['Hiperpotasemia','Hipopotasemia con ondas U prominentes','QT largo congénito','Isquemia anterior'],
 correcta:1,diagnostico:'Hipopotasemia grave',
 explicacion:'ST descendido, T aplanada y una onda U prominente que se funde con la T, mejor vista en V2 y V3. El QT parece largo, pero en realidad es un intervalo QU. La causa son la diarrea y el diurético tiazídico.',
 hallazgos:[{t:'Onda U prominente, mayor que la T',leads:['V2','V3']},{t:'T aplanada y ST descendido',leads:['II','V4','V5']},{t:'Fusión de la T y la U que simula QT largo',leads:['ritmo']}],
 porque:['La hiperpotasemia da T picudas y estrechas, no ondas U.',null,'La onda que alarga el intervalo es la U, y hay una causa clara de potasio bajo.','La isquemia no produce ondas U prominentes difusas.'],
 conducta:['Reponer potasio intravenoso con monitor: por vena periférica, alrededor de 10 miliequivalentes por hora (hasta 20 por vía central).','Corregir también el magnesio: sin él, el potasio no sube.','Suspender la tiazida y tratar la diarrea.'],
 perla:'Si el potasio no sube pese a reponerlo, revisa el magnesio.'}
]};
