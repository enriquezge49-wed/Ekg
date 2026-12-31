/* EKG · versión 1.6 (parte 2): lectura a fondo de variantes normales, marcapasos, algoritmos y pares del comparador. */
'use strict';
LIBRO.add({
variantes:{t:'Normal, aunque no lo parezca',s:[
['El corazón de atleta','Adaptación, no enfermedad',`
El entrenamiento de resistencia aumenta el tono vagal y agranda las cuatro cavidades de forma armónica. En el {trazo del deportista>v:0.II+V5} se aceptan como normales, en alguien **sin síntomas ni antecedentes familiares**:^DRZ
- Bradicardia sinusal de 30 por minuto o más, arritmia sinusal, ritmo auricular ectópico o de la unión.
- Bloqueo de primer grado (PR hasta 400 milisegundos) y Mobitz I.
- Voltaje alto aislado, bloqueo incompleto de rama derecha.
- Repolarización precoz.

Se comprueba pidiéndole que haga ejercicio breve: la bradicardia y el bloqueo **desaparecen**. Si un Mobitz I diurno o un PR mayor de 400 persisten con el esfuerzo, se estudian.^ATL`],
['Lo que nunca se atribuye al deporte','Las señales rojas',`
El consenso europeo publicado en 2026 pide estudio completo, con ecocardiograma, prueba de esfuerzo, monitoreo ambulatorio y, según el caso, resonancia, ante:^ATL
- T invertidas en las derivaciones laterales, o en las anteriores más allá de lo esperado para la edad y el origen.
- QT corregido mayor de **480 milisegundos** en trazos repetidos.
- Bloqueo completo de rama izquierda, ondas Q patológicas, depresión del ST, preexcitación y patrón de Brugada tipo 1.
- Extrasístoles ventriculares con forma poco común, sobre todo con rama derecha ancha.

Son aceptables las T invertidas limitadas a V1–V3 en menores de 16 años, y las de V1 a V4 precedidas de elevación del ST en deportistas de raza negra.^ATL`],
['Repolarización precoz','Un ST alto que no duele',`
En el {trazo de repolarización precoz>v:1.V3+V4+V5} el final del QRS tiene una muesca o un empastamiento de 1 milímetro o más en dos derivaciones contiguas, inferiores o laterales, con QRS menor de 120 milisegundos.^MAC El ST asciende cóncavo hacia una T alta. Es más común en hombres jóvenes y varía de un día a otro: baja con el ejercicio y sube con la bradicardia.

Frente a la duda con un infarto, pesan en contra de la variante normal el dolor, la depresión del ST en **cualquier** derivación distinta de aVR, la forma recta o convexa, y los cambios entre un trazo y el siguiente.

Se estudia más solo si hay síncope sin explicación o muerte súbita en la familia.`],
['El niño no es un adulto pequeño','El ventrículo derecho empieza ganando',`
Durante la vida fetal, el ventrículo derecho trabaja contra la presión pulmonar alta y nace tan grueso como el izquierdo. El {trazo del niño>v:2.V1+V6} lo refleja: eje a la derecha, {R alta en V1 y S profunda en V6>v:2.V1+V6}. En los primeros años la relación se invierte.^DIC

Otras diferencias que son normales:
- Frecuencia más alta, con PR, QRS y QT más cortos cuanto menor es la edad.^RIJ
- T negativa de V1 a V3 desde la primera semana hasta la adolescencia: el **patrón juvenil**.
- Ondas Q profundas en las inferiores y laterales, pero estrechas.
- Arritmia sinusal muy marcada.

Los límites dependen de la edad, y además difieren entre niños y niñas. Interpreta siempre con una tabla, como la que está al final de esta página.`],
['Otras variantes frecuentes','Reconocerlas evita estudios de más',`
- **Patrón juvenil persistente**: T negativas pequeñas en V1 a V3, en mujeres jóvenes sanas.
- **Q o T invertida aislada en DIII**: suele cambiar con la inspiración profunda.
- **QS en V1** aislado, o mala progresión de la R por electrodos altos.
- **Bloqueo incompleto de rama derecha**: rSr′ en V1 con QRS menor de 120. Distínguelo del patrón de Brugada: en la variante normal, la r′ es estrecha y el ST está en la línea.
- **T alta en V2 y V3** en hombres jóvenes: asimétrica, de base amplia.

La palabra «variante» solo se usa **después** de pensar en el paciente. Con dolor, síncope o antecedente familiar, se demuestra que es normal; no se supone.`]
]},

marcapasos:{t:'Entender un marcapasos en el trazo',s:[
['Qué hace el aparato','Escuchar y, si hace falta, hablar',`
Un marcapasos hace dos cosas: **detecta** la actividad propia del corazón y **estimula** cuando no la encuentra dentro del tiempo programado. Cada estímulo deja una línea vertical muy fina, la espícula. Con los electrodos bipolares actuales puede ser tan pequeña que no se ve: un QRS ancho e inexplicable en alguien con un generador bajo la clavícula es estimulado hasta demostrar lo contrario.

El diagnóstico de cualquier falla se reduce a tres preguntas:
- ¿Aparecen las espículas cuando deben aparecer?
- ¿Cada espícula va seguida de una P o de un QRS?
- ¿Se calla cuando el corazón late por su cuenta?`],
['El código de letras','Cámara que estimula, cámara que detecta, respuesta',`
- {VVI>ir:#aprender/marcapasos/0}: estimula y detecta en el ventrículo, y se inhibe con los latidos propios. Es el habitual en la fibrilación auricular permanente.
- {DDD>ir:#aprender/marcapasos/1}: trabaja en las dos cámaras. Sigue a la aurícula y conserva la sincronía.
- **AAI**: solo aurícula, cuando el nodo auriculoventricular está sano. Si falla el nodo sinusal, hoy se prefiere el DDD, programado para estimular el ventrículo lo menos posible.
- Una **R** al final (VVIR, DDDR) indica que acelera con la actividad física.

Un **imán** sobre el generador de un marcapasos lo pasa a estimulación fija, sin detectar. Sobre un **desfibrilador** hace algo distinto: suspende la detección de arritmias y las descargas, sin cambiar la estimulación.^MP`],
['La forma del QRS estimulado','Dónde está la punta del electrodo',`
Desde la punta del ventrículo derecho, el QRS es ancho, con aspecto de bloqueo de rama izquierda y eje hacia arriba. Si un QRS estimulado toma aspecto de **rama derecha** en V1, hay que pensar que el electrodo migró o perforó el tabique, salvo que el dispositivo sea de resincronización o estimule el sistema de conducción.

La estimulación del haz de His o de la rama izquierda produce QRS **estrechos**. Se usa cada vez más cuando se espera estimular más del 20 % del tiempo, para evitar la miocardiopatía por estimulación.^FIS^CSP

El ST y la T de los latidos estimulados van en sentido contrario al QRS, como en el bloqueo de rama izquierda; el infarto se busca con los mismos criterios de Sgarbossa.^UDMI`],
['Las tres fallas','Capturar, detectar y escuchar de más',`
- {Falla de captura>ir:#aprender/marcapasos/2}: hay espícula, no hay QRS. El corazón no responde.
- {Falla de detección>ir:#aprender/marcapasos/3}: el aparato no ve los latidos propios y estimula a destiempo.
- {Sobredetección>ir:#aprender/marcapasos/4}: confunde ruido con latidos y se calla cuando debía estimular. No hay espícula.

Antes de culpar al aparato, revisa el **potasio**, el pH y los fármacos: elevan el umbral y provocan fallas de captura reversibles.`],
['Lo que parece falla y no lo es','Fusión, histéresis y taquicardia mediada',`
- **Fusión y seudofusión**: la espícula coincide con un latido propio. Es normal.
- **Histéresis**: el aparato espera un poco más después de un latido propio, para respetarlo.
- **Frecuencia de seguimiento máxima**: en modo DDD, con taquicardia sinusal intensa, aparece un Wenckebach electrónico.
- **Taquicardia mediada por marcapasos**: un circuito en el que el propio aparato es una de las vías. Un QRS estimulado sube a la aurícula, el aparato lo detecta y vuelve a estimular, siempre a la frecuencia máxima programada. El imán la corta.

Ante una duda, la respuesta definitiva está en la **interrogación** del dispositivo.^MP`]
]},

'mp/0':{t:'Lectura a fondo',s:[
['Cómo leerlo','Espícula y QRS ancho',`
Marca las {espículas>m:espiga} y comprueba que cada una tenga detrás un {QRS>m:QRS} ancho: eso es captura del 100 %. La distancia entre dos espículas es el intervalo programado. El ritmo auricular de fondo puede ser cualquiera: {P disociadas>m:P} o fibrilación auricular.`],
['En la práctica','El costo de perder la aurícula',`
Como el ventrículo se estimula sin esperar a la aurícula, algunos pacientes sufren **síndrome de marcapasos**: fatiga, mareo y latidos en el cuello por contracción de la aurícula contra la válvula cerrada. Si conservan ritmo sinusal, se prefiere un sistema bicameral.^MP Comprueba la captura mecánica palpando el pulso, no solo mirando el monitor.`]]},
'mp/1':{t:'Lectura a fondo',s:[
['Cómo leerlo','Dos espículas o una, según haga falta',`
Las {espículas>m:espiga} pueden aparecer en cuatro combinaciones, y las cuatro son normales: en ambas cámaras, solo en la aurícula, solo en el ventrículo o en ninguna. Todo depende de lo que el corazón haga por sí mismo. Marca la {P>m:P} y el {QRS>m:QRS} para ver a cuál precede cada una.`],
['En la práctica','Si el paciente entra en fibrilación auricular',`
El aparato podría seguir esos impulsos y estimular demasiado rápido. Para evitarlo, **cambia de modo** solo y deja de seguir a la aurícula hasta que el ritmo vuelve. Esos cambios quedan en la memoria y permiten descubrir fibrilación auricular sin síntomas, que obliga a valorar el riesgo embólico.^FAE`]]},
'mp/2':{t:'Lectura a fondo',s:[
['Cómo leerlo','El estímulo que nadie responde',`
Marca las {espículas>m:espiga} y los {QRS>m:QRS}. Hay espículas que aparecen a tiempo y no tienen QRS detrás. No cuentan como falla las que caen dentro del periodo refractario de un latido previo, ya que ahí el músculo no puede responder.`],
['En la práctica','Según cuándo ocurre',`
- **Primeras semanas** tras el implante: desplazamiento del electrodo. Compara radiografías.
- **Después de meses**: fibrosis en la punta, fractura o desgaste del aislante.
- **En cualquier momento**: hiperpotasemia, acidosis, isquemia, antiarrítmicos.

Si el paciente depende del marcapasos, coloca los parches transcutáneos antes de investigar.^MP`]]},
'mp/3':{t:'Lectura a fondo',s:[
['Cómo leerlo','Habla encima de los demás',`
Marca las {espículas>m:espiga} y los {QRS>m:QRS} propios: las espículas caen donde no deben, poco después de un latido propio o sobre la {onda T>m:T}. La captura puede estar intacta; lo que falla es la escucha.`],
['En la práctica','El riesgo está en la T',`
Un estímulo sobre la T puede iniciar una arritmia ventricular, sobre todo con isquemia o alteraciones de electrolitos. Es poco frecuente, pero justifica el monitoreo. La solución habitual es aumentar la sensibilidad, lo que en el programador significa **bajar** el número en milivoltios.^MP`]]},
'mp/4':{t:'Lectura a fondo',s:[
['Cómo leerlo','Un silencio que no corresponde',`
Busca la {pausa>m:pausa}: es más larga que el intervalo programado, y en ella **no hay** {espícula>m:espiga} ni latido propio. El aparato escuchó algo que no era el corazón y se inhibió.`],
['En la práctica','Reprodúcela',`
Pide al paciente que presione las palmas una contra otra o que mueva el brazo del lado del generador mientras registras: los músculos del pecho pueden provocar la pausa. Si se reproduce con ruido en el registro, sospecha **fractura del electrodo**. En un paciente dependiente, el imán restituye la estimulación mientras llega el programador.^MP`]]},

'alg/paro':{t:'Por qué cada paso del paro',s:[
['Compresiones primero y siempre','La presión coronaria tarda en subir y cae en segundos',`
Las compresiones generan la presión que alimenta a las coronarias. Se construye poco a poco y se pierde en cada pausa. Por eso se insiste en pausas de menos de 10 segundos y en que el compresor cambie cada 2 minutos, antes de sentir cansancio.^ALS`],
['Por qué la adrenalina va en distinto momento','Depende de si el ritmo se desfibrila',`
En la asistolia y la actividad eléctrica sin pulso no hay otra herramienta: la adrenalina se da **lo antes posible**. En la {fibrilación ventricular>r:Fibrilación ventricular} el tratamiento es la descarga, y la adrenalina se reserva para cuando las primeras no funcionaron.^ALS`],
['La causa decide el desenlace','Lo que el algoritmo no hace por ti',`
Un paro por hiperpotasemia, hipovolemia, tromboembolia o taponamiento no se resuelve con adrenalina. Asigna a una persona la búsqueda de la causa y revisa en cada ciclo qué se descartó.^ESP`]]},
'alg/bradi':{t:'Por qué cada paso de la bradicardia',s:[
['Tratar el compromiso, no el número','Cinco signos',`
Hipotensión, alteración del estado mental, choque, dolor isquémico e insuficiencia cardiaca aguda. Sin ninguno de ellos, la bradicardia se vigila y se estudia. Confirma también que la bradicardia sea la **causa** y no la consecuencia: la hipoxia es una de las más frecuentes, sobre todo en niños.^ALS^PALS`],
['Cuándo funciona la atropina','Arriba del haz de His, sí; abajo, no',`
Bloquea al nervio vago, que actúa sobre el nodo sinusal y el auriculoventricular. En el {Mobitz II>r:Bloqueo auriculoventricular de segundo grado Mobitz II} y en el {bloqueo completo>r:Bloqueo auriculoventricular de tercer grado (completo)} con QRS ancho el daño está por debajo y no responde. Tampoco en el corazón trasplantado, que no tiene inervación vagal; ahí la guía indica no usarla si no hay evidencia de reinervación, porque puede hacer daño.^BRADI`],
['Marcapasos transcutáneo','Captura eléctrica y captura mecánica',`
Sube la corriente hasta que cada espícula tenga un QRS ancho con T, y después confirma el **pulso** en la femoral o con la curva de oximetría; en el cuello, la contracción muscular engaña. Deja un margen por arriba del umbral y da analgesia.^ALS`]]},
'alg/taqui':{t:'Por qué cada paso de la taquicardia',s:[
['Primero, estabilidad','El trazo se interpreta después',`
Si la taquicardia causa inestabilidad, la cardioversión sincronizada no espera al diagnóstico fino. Debajo de 150 por minuto, en cambio, la frecuencia rara vez es la causa: busca fiebre, sangrado, sepsis o hipoxia.^ALS`],
['Sincronizar o no','Evitar la onda T',`
La descarga sincronizada cae sobre la R y evita el periodo vulnerable de la T, donde podría provocar fibrilación ventricular. En la taquicardia {polimórfica>r:Taquicardia ventricular polimórfica con pulso} el equipo no encuentra una R constante: se desfibrila. Después de cada descarga hay que **volver a activar** la sincronización.^ALS`],
['Por qué la anchura divide el árbol','El error que se quiere evitar',`
Un QRS ancho es ventricular en la mayoría de los adultos, más aún con infarto previo. Los calcioantagonistas en una {taquicardia ventricular>r:Taquicardia ventricular monomórfica con pulso} pueden causar colapso. La adenosina solo se considera si el ritmo es **regular y monomórfico**; nunca en el irregular.^ALS^TV`]]},
'alg/qrs':{t:'Cómo se piensa una taquicardia de QRS ancho',s:[
['Tres explicaciones posibles','Y una que gana casi siempre',`
Un QRS ancho y rápido puede ser taquicardia ventricular, supraventricular con bloqueo de rama (previo o funcional), o supraventricular que baja por una vía accesoria. En adultos la primera es, con mucho, la más probable, y la probabilidad sube con infarto previo o insuficiencia cardiaca.^WCT`],
['Cómo razona el algoritmo','¿El impulso empezó rápido o lento?',`
Todos los criterios preguntan lo mismo. Si el impulso empieza en el sistema de conducción, los primeros milisegundos del QRS son veloces; si nace en el músculo, son lentos. Por eso se mide la distancia **RS** mayor de 100 milisegundos.^BRUG Por la misma razón, el método de aVR compara la velocidad de los primeros 40 milisegundos con la de los últimos 40.^VER`],
['Cuándo no confiar en él','Los límites',`
Los algoritmos fallan más en pacientes con cardiopatía avanzada, preexcitación, hiperpotasemia, antiarrítmicos o bloqueo de rama previo. Si hay un trazo anterior en ritmo sinusal con la **misma** forma del QRS, es supraventricular. El algoritmo de {Basilea>r:Taquicardia ventricular monomórfica con pulso}, que suma la historia clínica, tuvo una exactitud del 93 % en su validación y es más rápido.^BASEL Ante la duda, trata como ventricular.`]]}
});
Object.assign(LIBRO.PAR,{
'Flutter auricular|Taquicardia auricular':`La diferencia está en la línea de base. En el flutter **nunca descansa**: las ondas F se encadenan como sierra, a unos 300 por minuto, en {DII>cl:1}. En la taquicardia auricular hay P separadas por una línea **plana**, a menos de 250 por minuto.

La adenosina ayuda: en el flutter deja ver las ondas F sin terminarlo; la taquicardia auricular a veces sí termina.^TSV`,
'Fibrilación auricular|Taquicardia auricular multifocal':`Las dos son irregularmente irregulares. Busca P en {DII>cl:1} y {V1>cl:6}: si hay **tres formas distintas** con línea plana entre ellas, es multifocal; si la línea tiembla sin P, es fibrilación.

Cambia la conducta: la multifocal no se cardiovierte ni se anticoagula por sí misma; se trata la enfermedad pulmonar, el potasio y el magnesio.^TSVA`,
'Taquicardia ventricular monomórfica con pulso|Taquicardia supraventricular sin especificar':`Primero la **anchura**: menor de 120 milisegundos es supraventricular casi siempre. El problema aparece cuando la supraventricular conduce con bloqueo de rama y se ensancha.

A favor de ventricular: infarto previo, disociación, latidos de fusión, concordancia precordial y {DII>cl:1} con más de 40 milisegundos hasta el primer pico.^BASEL La tolerancia clínica **no** distingue una de otra.`,
'Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)|Bloqueo auriculoventricular de segundo grado Mobitz II':`Compara el PR que está **antes** de la pausa con el que está **después**. Más corto después: Mobitz I. Iguales: Mobitz II.

Apoyan al Mobitz I el QRS estrecho, los latidos agrupados y la mejoría con atropina o ejercicio. Apoyan al Mobitz II el QRS ancho, el infarto anterior y el empeoramiento con atropina. El primero se vigila; el segundo lleva marcapasos.^BRADI`,
'Bloqueo auriculoventricular de alto grado|Bloqueo auriculoventricular de tercer grado (completo)':`En los dos hay varias P por cada QRS. La pregunta es si **alguna** conduce. Mide el PR de los QRS: si es siempre el mismo, sí conduce y es de alto grado; si cambia en cada latido, no hay relación y es completo.

En la urgencia el manejo es igual. La distinción importa para el registro y para valorar la reversibilidad.^BRADI`,
'Torsade de pointes|Fibrilación ventricular':`En la torsade todavía hay **complejos**, que giran: crecen y se hacen pequeños en un vaivén que se repite. En la fibrilación no hay complejos, solo ondulaciones sin forma.

Sin pulso, las dos se desfibrilan igual. La diferencia aparece después: en la torsade se agrega magnesio, se corrige el potasio y se retira lo que alarga el QT; la amiodarona puede empeorarla.^DREW^ALS`,
'Ritmo idioventricular|Ritmo de escape de la unión':`Los dos son escapes: aparecen porque falló el marcapasos de arriba. El de la unión usa el sistema de conducción: QRS **estrecho**, de 40 a 60 por minuto. El ventricular no: QRS **ancho**, de 20 a 40.

Un escape de la unión con bloqueo de rama previo también es ancho; un trazo anterior lo aclara. Ninguno se suprime con antiarrítmicos.^BRADI`,
'Pausa sinusal|Paro sinusal':`Es el mismo fenómeno con distinta duración: no hay un límite universal que los separe. Se habla de **paro** cuando la pausa es prolongada, por lo general de más de 3 segundos, y suele terminar con un escape.

Lo importante es descartar dos imitadores: la extrasístole auricular no conducida (busca una P dentro de la T) y el bloqueo auriculoventricular (hay P en la pausa). La indicación de marcapasos depende de los síntomas.^BRADI`,
'Extrasístoles auriculares|Extrasístoles ventriculares':`Tres preguntas sobre el latido adelantado. **¿Tiene P delante?** Sí: auricular. **¿Es ancho?** Sí: probablemente ventricular. **¿La pausa es completa?** Mide los dos latidos que lo rodean: si suman exactamente dos ciclos, ventricular; si suman menos, auricular.

La trampa es la auricular con **aberrancia**: ancha, pero con una P escondida en la T previa y forma de bloqueo de rama derecha en {V1>cl:6}.^GOL`
});
