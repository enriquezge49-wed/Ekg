/* EKG · versión 1.6 (parte 2): lectura a fondo de los 36 ritmos. Redacción propia con fuentes citadas.
   Acciones: m:P+QRS marca las ondas en la tira; d:V1+V6 ilumina derivaciones; r:nombre abre otra ficha; mon abre el monitor. */
'use strict';
{const T='Lectura a fondo',A=(n,...s)=>LIBRO.add({['r/'+n]:{t:T,s}});

A('Ritmo sinusal normal',
['El mecanismo','Un marcapasos que obedece',`
El nodo sinusal se dispara solo: sus células pierden carga poco a poco hasta alcanzar el umbral. Manda porque es el **más rápido**. El nodo auriculoventricular podría sostener de 40 a 60 latidos por minuto y los ventrículos de 20 a 40, pero el nodo sinusal los reinicia antes de que lleguen a su turno. Esa jerarquía explica los ritmos de escape: cuando el de arriba falla, aparece el siguiente.`],
['Cómo leerlo en el trazo','Cuatro comprobaciones',`
- Cada {onda P>m:P} va seguida de un {QRS>m:QRS}, y es positiva en {DI, DII y aVF>d:I+II+aVF} y negativa en {aVR>d:aVR}.
- El {intervalo PR>m:PR} es constante, entre 120 y 200 milisegundos.
- Los {intervalos R–R>m:RR} son casi iguales; varían un poco con la respiración.
- La frecuencia está entre 60 y 100 por minuto.`],
['En la práctica','Sinusal no quiere decir sano',`
Un ritmo sinusal puede acompañar a un infarto, a una hiperpotasemia o a un QT de 600 milisegundos. Es el primer paso de la lectura, no la conclusión. En pacientes sanos en reposo son comunes cifras de 50 a 60 por minuto.^MASON`]);

A('Bradicardia sinusal',
['El mecanismo','Freno fisiológico o nodo enfermo',`
El nodo sinusal dispara despacio por dos razones muy distintas. La primera es **externa**: tono vagal (deporte, sueño, dolor, vómito), fármacos, hipotiroidismo, hipotermia o presión intracraneal elevada. La segunda es **interna**: fibrosis del propio nodo, propia de la edad. La guía la define por debajo de 50 por minuto cuando se busca enfermedad del nodo.^BRADI`],
['Cómo leerlo en el trazo','Todo normal, pero separado',`
La {onda P>m:P} es idéntica a la sinusal y el {PR>m:PR} es constante; solo se alargan los {R–R>m:RR}. Revisa la {onda T>m:T}: una P escondida ahí convertiría el diagnóstico en bloqueo 2:1 o en extrasístoles auriculares no conducidas, los dos imitadores más frecuentes.`],
['En la práctica','Se trata al paciente, no al número',`
Sin síntomas no requiere tratamiento, aunque baje de 40 durante el sueño. Con hipotensión, síncope, choque o dolor isquémico, se aplica el algoritmo: atropina 1 miligramo y, si no basta, marcapasos transcutáneo o infusión.^ALS Una forma aguda que no debes pasar por alto es la que acompaña al **infarto inferior**: busca elevación del ST en {DII, DIII y aVF>d:II+III+aVF}.`]);

A('Taquicardia sinusal',
['El mecanismo','Una respuesta, no una arritmia',`
El nodo sinusal acelera porque el cuerpo lo pide: fiebre, dolor, hemorragia, deshidratación, hipoxia, sepsis, anemia, tromboembolia pulmonar, hipertiroidismo, abstinencia o estimulantes. El gasto cardiaco depende de esa frecuencia, sobre todo cuando el volumen latido es fijo. Frenarla con un betabloqueador sin encontrar la causa puede precipitar el choque.^ALS`],
['Cómo leerlo en el trazo','La P sigue ahí',`
Hay una {onda P>m:P} antes de cada {QRS>m:QRS}, positiva en DII. A frecuencias altas el {PR>m:PR} se acorta y la P se acerca a la {T>m:T} previa hasta montarse en ella. La frecuencia sube y baja de forma **gradual**. El máximo esperable es aproximadamente 220 menos la edad.`],
['Con qué se confunde','El flutter de 150',`
Una taquicardia fija en 150 que no cambia con líquidos ni con el reposo es {flutter auricular 2:1>r:Flutter auricular} hasta demostrar lo contrario. Si el inicio fue súbito, piensa en {reentrada intranodal>r:Taquicardia por reentrada intranodal}. La variante **inapropiada**, con frecuencia alta en reposo sin causa, es un diagnóstico de exclusión.^TSV`]);

A('Arritmia sinusal',
['El mecanismo','El corazón respira',`
Al inspirar disminuye el freno vagal y el nodo acelera; al espirar vuelve y lo frena. Es un signo de buen control autonómico, más marcado en niños, jóvenes y deportistas, y disminuye con la edad y con la neuropatía diabética.`],
['Cómo leerlo en el trazo','Irregular, pero con vaivén',`
Los {intervalos R–R>m:RR} se acortan y se alargan en ciclos suaves que siguen la respiración, con una diferencia mayor de 120 milisegundos entre el más largo y el más corto. La {onda P>m:P} y el {PR>m:PR} **no cambian**. Esa constancia es lo que la separa de las extrasístoles auriculares y de la fibrilación auricular.`],
['En la práctica','La prueba de la apnea',`
Pide al paciente que detenga la respiración unos segundos: si el ritmo se regulariza, está confirmado. No necesita estudio ni tratamiento. Si la variación no tiene relación con la respiración, sobre todo en un adulto mayor, vigila la posibilidad de enfermedad del nodo sinusal.^BRADI`]);

A('Pausa sinusal',
['El mecanismo','El impulso no nace o no sale',`
Hay dos explicaciones. En la **pausa** propiamente dicha, el nodo deja de disparar por un momento. En el **bloqueo sinoauricular**, el nodo dispara a tiempo, pero el impulso no logra salir hacia la aurícula. En la superficie ambos se ven igual: falta un latido completo, con todo y P.`],
['Cómo leerlo en el trazo','Mide la pausa',`
Marca la {pausa>m:pausa} y comprueba que ahí no hay {onda P>m:P}. Después compárala con el ciclo normal: si mide justo el doble o el triple, sugiere bloqueo sinoauricular; si no guarda proporción, pausa sinusal. Antes de concluir, revisa la {T previa>m:T}: una extrasístole auricular no conducida es la causa más común de una «pausa».^GOL`],
['En la práctica','Cuándo preocuparse',`
Las pausas menores de 3 segundos son comunes en deportistas y durante el sueño. Lo que decide es la **relación con los síntomas**: un síncope que coincide con la pausa indica marcapasos; una pausa nocturna asintomática, no. En las nocturnas, pregunta por ronquidos: la apnea del sueño es una causa tratable.^BRADI`]);

A('Paro sinusal',
['El mecanismo','Silencio en la aurícula',`
El nodo sinusal deja de disparar durante varios segundos. Que el paciente se desmaye o no depende del **escape**: si la unión responde a tiempo, hay un latido estrecho que rescata; si los marcapasos inferiores también están enfermos o frenados por fármacos, sobreviene el síncope.`],
['Cómo leerlo en el trazo','Línea plana con rescate',`
Busca la {pausa>m:pausa} sin {onda P>m:P}, terminada por un {QRS>m:QRS} que llega **sin** P delante: es el escape. Si fuera un bloqueo auriculoventricular, las P seguirían apareciendo en la pausa; esa es la diferencia clave con el {bloqueo de alto grado>r:Bloqueo auriculoventricular de alto grado}.`],
['En la práctica','El síndrome que alterna',`
Con frecuencia aparece justo **al terminar una taquicardia**, sobre todo fibrilación auricular: el nodo, deprimido por la arritmia, tarda en despertar. Es el síndrome de bradicardia y taquicardia, y plantea un dilema: el fármaco que controla la taquicardia empeora las pausas. Suele resolverse con marcapasos, o con ablación de la fibrilación auricular en casos seleccionados.^BRADI^MP`]);

A('Fibrilación auricular',
['El mecanismo','Cientos de impulsos y un portero',`
Disparos rápidos, casi siempre nacidos en las venas pulmonares, encuentran una aurícula con fibrosis que permite múltiples frentes de activación desordenados. La aurícula ya no se contrae: tiembla. El nodo auriculoventricular recibe de 350 a 600 impulsos por minuto y deja pasar los que puede, sin orden. De ahí nacen las tres consecuencias clínicas: frecuencia alta, pérdida de la contribución auricular al llenado y **estasis** en la orejuela izquierda, donde se forman los trombos.^FAE`],
['Cómo leerlo en el trazo','Irregularmente irregular y sin P',`
Los {R–R>m:RR} no repiten ningún patrón. La {línea de base>m:linea} ondula sin P reconocibles; las ondas fibrilatorias se ven mejor en {V1>d:V1}. El {QRS>m:QRS} es estrecho, salvo bloqueo de rama o aberrancia.

El diagnóstico exige un registro: un electrocardiograma de 12 derivaciones, o una tira de 30 segundos o más, revisada por un médico.^FAE La sospecha por el pulso o por un reloj debe confirmarse.`],
['En la práctica','Cuatro preguntas en orden',`
- **¿Está inestable por la arritmia?** Cardioversión eléctrica sincronizada inmediata, con 200 joules o más.^ALS
- **¿Qué la provocó?** Infección, hipertiroidismo, alcohol, cirugía, tromboembolia. Tratar la causa controla la mitad del problema.
- **¿Necesita anticoagulación?** Depende del riesgo embólico, **no** de si la arritmia es continua o va y viene, ni de si volvió a ritmo sinusal.
- **¿Frecuencia o ritmo?** Hoy se considera el control del ritmo desde etapas tempranas, incluida la ablación como primera opción en pacientes seleccionados.^FAA`],
['Con qué se confunde','Tres trampas',`
La {taquicardia auricular multifocal>r:Taquicardia auricular multifocal} también es irregular, pero tiene P de tres formas o más. El {flutter variable>r:Flutter auricular} muestra ondas F organizadas. Y una fibrilación auricular rápida, irregular y con **QRS ancho que cambia de anchura** sugiere preexcitación: ahí no se usan fármacos que frenan el nodo.`]);

A('Flutter auricular',
['El mecanismo','Un circuito que gira en la aurícula derecha',`
En la forma típica el impulso da vueltas alrededor de la válvula tricúspide, casi siempre en sentido contrario a las manecillas del reloj, y pasa por un corredor estrecho: el **istmo cavotricuspídeo**. Cada vuelta tarda unos 200 milisegundos, es decir, 300 por minuto. El nodo auriculoventricular suele dejar pasar una de cada dos: 150 por minuto. Como el circuito depende de ese istmo, quemarlo lo cura en la gran mayoría.^TSV`],
['Cómo leerlo en el trazo','La línea nunca descansa',`
Mira la {línea de base entre los QRS>m:linea}: sube y baja como sierra, sin tramo plano. Las ondas F son negativas en {DII, DIII y aVF>d:II+III+aVF} y positivas en {V1>d:V1}. Los {R–R>m:RR} son regulares si la conducción es fija. Con conducción 2:1 una de las dos ondas F queda dentro del {QRS o de la T>m:QRS+T}: voltea la hoja de cabeza y míralas en DII, se vuelven evidentes.`],
['En la práctica','Difícil de frenar, fácil de cardiovertir',`
El control de la frecuencia suele ser más difícil que en la fibrilación auricular, porque el nodo recibe menos impulsos pero más organizados. La cardioversión eléctrica es muy eficaz. La anticoagulación sigue los mismos criterios que en la fibrilación.^FAE

! Un antiarrítmico de clase I sin bloqueador del nodo puede lentificar el circuito y permitir conducción 1:1: la frecuencia ventricular pasa de 150 a más de 200 por minuto.`]);

A('Taquicardia supraventricular sin especificar',
['Qué significa el término','Un nombre provisional y honesto',`
Agrupa las taquicardias que necesitan tejido por encima de la división del haz de His. En urgencias se usa para la taquicardia **regular, de QRS estrecho y sin P evidente**. Las causas, de mayor a menor frecuencia en adultos, son reentrada intranodal, reentrada por vía accesoria y taquicardia auricular.^TSV`],
['Cómo leerlo en el trazo','Busca la P retrógrada',`
Confirma que el {QRS>m:QRS} sea menor de 120 milisegundos y que los {R–R>m:RR} no varíen. Luego revisa el final del QRS y el segmento ST en {DII, DIII, aVF y V1>d:II+III+aVF+V1}:
- Si no se ve P o solo deforma el final del QRS: {reentrada intranodal>r:Taquicardia por reentrada intranodal}.
- Si aparece separada, dentro del ST: {vía accesoria>r:Taquicardia por reentrada auriculoventricular}.
- Si está antes del siguiente QRS: {taquicardia auricular>r:Taquicardia auricular} o sinusal.`],
['En la práctica','Vagal modificada, adenosina y registro continuo',`
La maniobra de Valsalva **modificada** (15 segundos de esfuerzo semisentado y después acostar al paciente con las piernas elevadas) restauró el ritmo sinusal en el 43 % de los casos, contra el 17 % de la maniobra clásica.^REV Si falla, adenosina 6 miligramos en una vena grande y proximal, con lavado inmediato; después 12.

Imprime la tira durante todo el proceso. Si la taquicardia termina con una P al final, el nodo formaba parte del circuito; si el bloqueo deja ver ondas F o P que siguen corriendo, la causa es auricular.`]);

A('Taquicardia por reentrada intranodal',
['El mecanismo','Dos carriles dentro del nodo',`
Algunas personas tienen dos caminos en el nodo auriculoventricular: uno **rápido**, que tarda más en recuperarse, y uno **lento**, que se recupera pronto. Una extrasístole auricular encuentra bloqueado el rápido, baja por el lento y, al llegar abajo, el rápido ya está libre: sube por él y vuelve a empezar. El circuito es tan pequeño que aurículas y ventrículos se activan casi al mismo tiempo.^TSV

Por eso el paciente siente golpes **en el cuello**: la aurícula se contrae contra la tricúspide cerrada.`],
['Cómo leerlo en el trazo','La P pegada al QRS',`
Los {QRS>m:QRS} son estrechos y los {R–R>m:RR} perfectamente regulares, de 150 a 250 por minuto. Marca la {P retrógrada>m:Pr}: cae en los últimos milisegundos del QRS y simula una r′ en {V1>d:V1} y una S en {DII, DIII y aVF>d:II+III+aVF}. La prueba definitiva es comparar con un trazo en ritmo sinusal: la falsa r′ desaparece.`],
['En la práctica','Benigna y curable',`
Es la taquicardia supraventricular regular más frecuente en adultos y predomina en mujeres. No acorta la vida en un corazón sano. Se corta con maniobra vagal o adenosina. La ablación de la vía lenta cura a más del 95 %, con un riesgo menor de 1 % de bloqueo auriculoventricular, y se recomienda en quienes tienen episodios recurrentes con síntomas.^TSV`]);

A('Taquicardia por reentrada auriculoventricular',
['El mecanismo','Un circuito grande con un puente extra',`
Una **vía accesoria** conecta la aurícula con el ventrículo fuera del nodo. En la forma ortodrómica, que es la habitual, el impulso baja por el nodo y regresa por la vía. Como usa el sistema de conducción para bajar, el QRS es estrecho. Si la vía también conduce hacia abajo en ritmo sinusal, deja PR corto y onda delta; si solo conduce hacia arriba, es **oculta** y el trazo entre episodios es normal.^TSV

En la forma antidrómica el recorrido es al revés, el QRS es ancho y se confunde con una taquicardia ventricular.`],
['Cómo leerlo en el trazo','La P se separa',`
Los {R–R>m:RR} son regulares, con frecuencia mayor de 200 por minuto. El impulso tarda en recorrer el ventrículo antes de subir, así que la {P retrógrada>m:Pr} aparece **después** del {QRS>m:QRS}, dentro del ST, a más de 90 milisegundos del inicio del QRS. En {DII, DIII y aVF>d:II+III+aVF} se ve como una muesca negativa. Es común que el voltaje del QRS alterne y que el ST descienda; a esa frecuencia no significan isquemia por sí solos.`],
['En la práctica','Lo peligroso no es esta taquicardia',`
El episodio se trata como cualquier taquicardia regular estrecha. El riesgo real es que el paciente desarrolle **fibrilación auricular** y la vía lleve impulsos a los ventrículos sin freno. Después de la adenosina ten a la mano el desfibrilador: puede inducir fibrilación auricular.

Todo paciente con preexcitación y síntomas debe valorarse para ablación.^TSV`]);

A('Taquicardia auricular',
['El mecanismo','Un foco que le gana al nodo',`
Un punto de la aurícula, fuera del nodo sinusal, dispara entre 100 y 250 por minuto, por automatismo, actividad desencadenada o un circuito muy pequeño, a menudo alrededor de una cicatriz. Los sitios favoritos son la cresta terminal, los anillos valvulares y las venas pulmonares.^TSV`],
['Cómo leerlo en el trazo','Una P distinta, con línea plana',`
Hay una {onda P>m:P} antes de cada {QRS>m:QRS}, pero de forma o dirección diferente a la sinusal. Compárala en {DII y V1>d:II+V1}: positiva en V1 sugiere aurícula izquierda. Entre una P y otra la {línea es plana>m:linea}, al contrario que en el flutter. Suele acelerar en los primeros latidos («calentamiento») y frenar antes de terminar.`],
['En la práctica','La digoxina como pista',`
Taquicardia auricular **con bloqueo** auriculoventricular, en un paciente con digoxina, es intoxicación digitálica hasta demostrar lo contrario: suspende el fármaco, corrige el potasio y valora anticuerpos específicos.^GOL Evita la cardioversión en ese contexto, porque puede precipitar arritmias ventriculares.

Una taquicardia auricular incesante durante semanas puede dilatar el ventrículo; la función se recupera al controlarla.`]);

A('Taquicardia auricular multifocal',
['El mecanismo','Una aurícula irritada por el pulmón',`
Varios focos auriculares compiten entre sí. La hipoxia, la hipercapnia, la distensión de la aurícula derecha y los broncodilatadores los despiertan. La hipomagnesemia y la hipopotasemia los sostienen. Es, más que una arritmia primaria, la señal de un paciente pulmonar o grave descompensado.`],
['Cómo leerlo en el trazo','Tres P diferentes o más',`
Marca las {ondas P>m:P}: debe haber al menos **tres formas distintas** en una misma derivación, con {PR>m:PR} y {R–R>m:RR} variables. La línea de base es plana entre ellas. Con la misma imagen pero menos de 100 por minuto se llama marcapasos auricular migratorio.`],
['En la práctica','Se trata el pulmón',`
Es la gran imitadora de la {fibrilación auricular>r:Fibrilación auricular}, y distinguirlas evita una anticoagulación innecesaria. El tratamiento es el de la enfermedad de base, más magnesio y potasio. La cardioversión no sirve. Si hace falta frenar la frecuencia, verapamilo o diltiazem, o un betabloqueador cardioselectivo cuando el broncoespasmo lo permita.^TSVA`]);

A('Extrasístoles auriculares',
['El mecanismo','Un latido que se adelanta',`
Una zona auricular dispara antes de tiempo. El impulso reinicia el nodo sinusal, y por eso la pausa que sigue es **incompleta**: menor que el doble del ciclo normal. Lo que ocurre en el ventrículo depende de qué tan temprano llegue: puede conducir normal, conducir con aberrancia (QRS ancho, casi siempre con forma de rama derecha) o no conducir.`],
['Cómo leerlo en el trazo','La P prematura y su disfraz',`
Entre {R–R>m:RR} regulares hay uno corto. Delante del {QRS>m:QRS} adelantado busca la {onda P>m:P}, de forma distinta o montada en la {T>m:T} previa. Si esa T se ve más alta que las demás y después hay una pausa sin QRS, es una extrasístole **no conducida**, la causa más frecuente de pausa en el trazo.^GOL`],
['En la práctica','Benignas, con una excepción',`
Casi todos los adultos tienen algunas. Se retiran cafeína en exceso, alcohol, nicotina y falta de sueño; si molestan, un betabloqueador ayuda. La excepción: cuando son **muy frecuentes** predicen fibrilación auricular. En un paciente con evento vascular cerebral sin causa clara, justifican un monitoreo prolongado.^FAE`]);

A('Taquicardia ventricular monomórfica con pulso',
['El mecanismo','Una cicatriz que hace circuito',`
En la mayoría, el impulso gira alrededor de una cicatriz de infarto, donde quedan fibras vivas que conducen despacio. Como el circuito es siempre el mismo, todos los QRS son iguales. En corazones sanos puede nacer de un foco en el tracto de salida del ventrículo derecho o en el sistema de Purkinje, con mucho mejor pronóstico.^TV`],
['Cómo leerlo en el trazo','Ancho, regular y con vida propia',`
Los {QRS>m:QRS} son anchos, iguales entre sí, y los {R–R>m:RR} regulares. Apoyan el origen ventricular:
- **Disociación** auriculoventricular, latidos de captura o de fusión. Es lo más específico, pero solo se ve en una minoría.
- {aVR>d:aVR} con R inicial dominante.^VER
- Concordancia en las {precordiales>d:V1+V2+V3+V4+V5+V6}: todas positivas o todas negativas.
- Eje extremo y QRS mayor de 160 milisegundos.

Practícalo con el {algoritmo de Brugada>ir:#aprender/algoritmos/qrs}.^BRUG`],
['El algoritmo de Basilea','Tres preguntas, menos de un minuto',`
Cumplir **dos de tres** sugiere taquicardia ventricular:
- Alto riesgo clínico: infarto previo, insuficiencia cardiaca con fracción de expulsión reducida, o desfibrilador o resincronizador implantado.
- En {DII>d:II}, más de 40 milisegundos (un cuadrito) del inicio al primer pico del QRS.
- En {aVR>d:aVR}, más de 40 milisegundos hasta el primer pico.

Tuvo 93 % de sensibilidad y 90 % de especificidad en la validación, con una mediana de 36 segundos, contra 105 del de Brugada.^BASEL`],
['En la práctica','La estabilidad engaña',`
Que el paciente esté despierto y con buena presión **no** la descarta. Ante la duda, trátala como ventricular: es lo más probable, y el error contrario es el peligroso. El verapamilo en una taquicardia ventricular puede provocar el colapso.

En pacientes estables, la procainamida terminó la taquicardia en el 67 %, contra el 38 % de la amiodarona, con menos eventos adversos mayores (9 % contra 41 %).^PROC Si no hay procainamida o la función ventricular es mala, la amiodarona o la cardioversión sincronizada con sedación son las alternativas.^TV`]);

A('Taquicardia ventricular monomórfica sin pulso',
['Qué cambia','El mismo trazo, otro algoritmo',`
El {trazo>m:QRS} es igual al de la taquicardia con pulso. A esa frecuencia, o con un ventrículo débil, no hay tiempo para llenarse y el gasto cardiaco cae a cero. Lo que define el tratamiento es el **pulso**: sin él, es un paro con ritmo desfibrilable.^ALS`],
['Qué hacer','Segundos, no minutos',`
Descarga **no sincronizada** lo antes posible, con la energía que recomienda el fabricante (bifásico de 120 a 200 joules) o la máxima si se desconoce, y reinicio inmediato de las compresiones durante 2 minutos, sin detenerse a revisar el pulso. La adrenalina entra si el ritmo persiste tras la segunda descarga; el antiarrítmico, tras la tercera.^ALS

Puedes {practicarlo en el monitor>mon} con cronómetro y evaluación.`],
['Errores frecuentes','Lo que cuesta tiempo',`
- Dejar activada la **sincronización**: si el equipo no reconoce la R, no descarga.
- Detenerse a analizar si es ventricular o supraventricular: sin pulso no importa.
- Suspender las compresiones mientras carga el desfibrilador. Se comprime hasta el instante de la descarga.`]);

A('Taquicardia ventricular polimórfica con pulso',
['El mecanismo','Un circuito que no encuentra su sitio',`
El QRS cambia de forma latido a latido porque la activación va cambiando de camino. La pregunta que ordena todo es: **¿cómo estaba el QT antes?** Con QT normal, la causa principal es la isquemia aguda. Con QT largo, se llama {torsade de pointes>r:Torsade de pointes} y el tratamiento es otro.^TV`],
['Cómo leerlo en el trazo','Ningún QRS igual al anterior',`
Los {QRS>m:QRS} son anchos y cambian de altura y dirección; los {R–R>m:RR} son muy cortos e irregulares. Dura pocos segundos o degenera en {fibrilación ventricular>r:Fibrilación ventricular}. Busca en la tira previa el último latido normal: ahí están el QT, el ST y, a veces, la extrasístole que la inició.`],
['En la práctica','Desfibrilar y buscar la coronaria',`
Si se sostiene, el paciente se deteriora en segundos: descarga **no sincronizada**, porque el equipo no puede sincronizarse con un QRS cambiante.^ALS Con QT normal: coronariografía urgente, betabloqueador intravenoso y amiodarona. Cuando aparece con el esfuerzo en un joven con corazón normal, piensa en la forma catecolaminérgica, que se trata con betabloqueador.^TV`]);

A('Taquicardia ventricular polimórfica sin pulso',
['Qué es','Un paro desfibrilable',`
Es la misma arritmia sin gasto cardiaco. En el monitor, los {QRS>m:QRS} cambian de forma y los {R–R>m:RR} son irregulares. Se confunde con la fibrilación ventricular gruesa, y no hace falta distinguirlas en ese momento: las dos se desfibrilan.^ALS`],
['Qué hacer','El algoritmo y una pregunta extra',`
Descarga no sincronizada, compresiones de calidad, adrenalina y antiarrítmico según los ciclos. La pregunta extra es el **QT** previo: si era largo, agrega sulfato de magnesio y evita la amiodarona, que lo alarga más. El magnesio no se recomienda de rutina en el paro con QT normal.^ALS`],
['Después del retorno','La causa sigue ahí',`
Toma un electrocardiograma de 12 derivaciones en cuanto haya pulso, pero interprétalo con cautela en los primeros minutos, porque una elevación del ST inmediata puede ser falsa: repítelo. Corrige potasio y magnesio, y considera la coronariografía urgente si la elevación persiste, o si hay choque o inestabilidad eléctrica.^SCAA`]);

A('Torsade de pointes',
['El mecanismo','Un QT largo y un latido mal colocado',`
Con la recuperación prolongada, algunas células vuelven a despolarizarse antes de tiempo y generan una extrasístole que cae sobre la T. Suele haber una secuencia **corto-largo-corto**: extrasístole, pausa y otra extrasístole que inicia el giro. Por eso la bradicardia y las pausas la favorecen.^DREW`],
['Cómo leerlo en el trazo','La trenza',`
Los complejos parecen girar sobre la {línea de base>ver:#ftr}: crecen, se hacen pequeños y cambian de dirección, a 160–250 por minuto. Muchas terminan solas y se repiten. El diagnóstico lo confirma el trazo **en ritmo sinusal**: un QT corregido casi siempre mayor de 500 milisegundos. Sin QT largo, el nombre correcto es taquicardia ventricular polimórfica.`],
['En la práctica','Magnesio, potasio y velocidad',`
- Sin pulso: {desfibrilación>mon}.
- Con pulso: **sulfato de magnesio**, 1 a 2 gramos intravenosos, aunque el nivel sea normal.
- Potasio hacia 4.5 a 5 miliequivalentes por litro.
- Suspender todo fármaco que alargue el {QT>ir:#aprender/pasos/6}.
- Si depende de pausas: marcapasos temporal a 90–110 por minuto, o isoproterenol.^DREW^ALS

En el QT largo **congénito** el isoproterenol está contraindicado: ahí se usan betabloqueadores.^TV`]);

A('Fibrilación ventricular',
['El mecanismo','Electricidad sin orden, corazón sin bomba',`
Decenas de frentes de activación chocan entre sí. El ventrículo tiembla, no expulsa sangre y el paciente pierde la conciencia en unos 10 segundos. La causa más común en el adulto es la isquemia aguda. La onda es gruesa al principio y se vuelve fina conforme se agota la energía del músculo, hasta terminar en {asistolia>r:Asistolia}.`],
['Cómo leerlo en el trazo','Nada que medir',`
No hay P, QRS ni T: solo {ondulaciones irregulares>ver:#ftr} en forma, altura y frecuencia. Dos errores posibles:
- Un **artefacto** por temblor o un electrodo suelto. Si el paciente te habla, no es fibrilación ventricular.
- Una fibrilación muy **fina** que parece asistolia. Aumenta la ganancia y revisa otra derivación.`],
['En la práctica','Cada minuto cuenta',`
La supervivencia baja con cada minuto sin desfibrilar, y las compresiones frenan esa caída. La secuencia es descarga, 2 minutos de compresiones, revisar y repetir. Adrenalina después de la segunda descarga; amiodarona o lidocaína después de la tercera.^ALS

Si tras varias descargas persiste, es **refractaria**: cambia la posición de los parches, revisa la calidad de las compresiones y busca una causa reversible, en especial la oclusión coronaria. {Practícalo en el monitor>mon}.`]);

A('Extrasístoles ventriculares',
['El mecanismo','Un foco debajo del nodo',`
El impulso nace en el ventrículo y avanza célula a célula, por eso el QRS es ancho. No suele llegar hasta el nodo sinusal, que sigue su marcha: la pausa que sigue es **compensadora completa**, y la distancia entre los dos latidos sinusales que la rodean mide justo dos ciclos.`],
['Cómo leerlo en el trazo','Ancha, adelantada y al revés',`
Entre los {QRS>m:QRS} normales aparece uno ancho y temprano, sin {onda P>m:P} delante y con la {T>m:T} en sentido opuesto. La forma dice de dónde viene: con aspecto de bloqueo de rama izquierda en {V1>d:V1}, del ventrículo derecho; con aspecto de rama derecha, del izquierdo. Si además el eje es inferior, con QRS positivo en {DII, DIII y aVF>d:II+III+aVF}, suele nacer en el tracto de salida y es benigna.`],
['En la práctica','Cuántas, de qué forma y en qué corazón',`
Lo que marca el pronóstico es el corazón, no la extrasístole. Pide ecocardiograma si son frecuentes, de varias formas, aumentan con el ejercicio o hay antecedentes familiares de muerte súbita. Una carga mayor de **10 %** en 24 horas puede dilatar el ventrículo con el tiempo, y mejora al suprimirlas.^TV

Corrige potasio y magnesio. Tras un infarto no se usan antiarrítmicos de clase I para «limpiar» el trazo: aumentan la mortalidad.`]);

A('Bigeminismo ventricular',
['El mecanismo','Una y una',`
Cada latido sinusal se acopla a una extrasístole ventricular, casi siempre a la misma distancia. La pausa larga favorece la siguiente extrasístole, y el patrón se sostiene a sí mismo: los ciclos largos alimentan el foco.`],
['Cómo leerlo en el trazo','Parejas que se repiten',`
Observa los {QRS>m:QRS}: uno estrecho, uno ancho. Mide los {R–R>m:RR}: corto, largo, corto, largo. La extrasístole no tiene {onda P>m:P} delante. Si el segundo latido fuera estrecho y con P, se trataría de bigeminismo **auricular**.`],
['En la práctica','El pulso engaña',`
La extrasístole llega con el ventrículo casi vacío y a menudo no genera pulso. El monitor marca 76 y en la muñeca se palpan 38: es una **falsa bradicardia**, y no se trata con atropina. Compara la frecuencia del monitor con la curva de la oximetría.

En un paciente con digoxina, el bigeminismo obliga a pensar en intoxicación y a revisar el potasio. Fuera de ese contexto, la conducta es la de las {extrasístoles frecuentes>r:Extrasístoles ventriculares}.`]);

A('Trigeminismo ventricular',
['El mecanismo','Dos normales y una extra',`
Es el mismo fenómeno que el bigeminismo, con otro ciclo: dos latidos sinusales y una extrasístole. El patrón puede cambiar en minutos entre bigeminismo, trigeminismo y latidos aislados, por lo que la etiqueta importa menos que la **carga total** en 24 horas.`],
['Cómo leerlo en el trazo','Cuenta de tres en tres',`
Marca los {QRS>m:QRS}: estrecho, estrecho, ancho. El ancho llega antes de tiempo, sin {P>m:P}, y le sigue una pausa larga, visible en los {R–R>m:RR}. Comprueba que todas las extrasístoles tengan la misma forma: si cambian, son polimórficas y exigen más estudio.`],
['En la práctica','Aproximadamente un tercio de la carga',`
Si el patrón es constante, una de cada tres contracciones es una extrasístole: muy por encima del 10 % a partir del cual se vigila la función ventricular.^TV Solicita monitoreo de 24 horas o más y un ecocardiograma. Con síntomas o disfunción, las opciones son betabloqueador, antiarrítmico o ablación del foco.`]);

A('Ritmo idioventricular',
['El mecanismo','El último marcapasos',`
Cuando el nodo sinusal y la unión fallan, o el impulso no llega, los ventrículos se defienden con su propio ritmo, de 20 a 40 por minuto. Es lento, inestable y responde poco a la atropina, porque el nervio vago casi no inerva los ventrículos.`],
['Cómo leerlo en el trazo','Ancho, lento y sin P',`
Los {QRS>m:QRS} miden 120 milisegundos o más, con {R–R>m:RR} muy largos y regulares. No hay {onda P>m:P} relacionada. Si ves P independientes a mayor frecuencia, el nombre correcto es {bloqueo completo>r:Bloqueo auriculoventricular de tercer grado (completo)} con escape ventricular.

Ante un ritmo ancho y lento pregúntate siempre por el **potasio**: la {hiperpotasemia>ir:#aprender/fundamentos/4} grave se ve igual y se trata con calcio.`],
['En la práctica','No lo apagues',`
La lidocaína o la amiodarona pueden dejar al paciente en asistolia. Con pulso y mala perfusión: {marcapasos transcutáneo>mon} o infusión de adrenalina o dopamina.^ALS Sin pulso es {actividad eléctrica sin pulso>r:Actividad eléctrica sin pulso}.`]);

A('Ritmo idioventricular acelerado',
['El mecanismo','Un foco ventricular que se adelantó un poco',`
Un foco de Purkinje aumenta su automatismo, de 50 a 110 por minuto, y compite con el nodo sinusal a una frecuencia parecida. El contexto típico es la **reperfusión** de una arteria coronaria, espontánea o tras el tratamiento. También aparece en miocarditis, intoxicación digitálica y deportistas.`],
['Cómo leerlo en el trazo','Entra y sale sin brusquedad',`
Los {QRS>m:QRS} son anchos y regulares, pero la frecuencia es casi normal: mira los {R–R>m:RR}. Al inicio y al final suelen verse **latidos de fusión**, con una forma intermedia, porque los dos marcapasos se reparten el ventrículo. Las {ondas P>m:P}, cuando se distinguen, no guardan relación fija con el QRS.`],
['En la práctica','Reconocerlo para no tratarlo',`
Es autolimitado, bien tolerado y casi nunca necesita tratamiento.^TV El error es llamarlo taquicardia ventricular y dar antiarrítmicos. La frontera es la **frecuencia**: por debajo de 100 a 110, observa; por arriba, trátalo como {taquicardia ventricular>r:Taquicardia ventricular monomórfica con pulso}. Si baja la presión por perder la contracción auricular, acelerar el nodo sinusal con atropina suele bastar.`]);

A('Bloqueo auriculoventricular de primer grado',
['El mecanismo','Todas pasan, pero despacio',`
El impulso se retrasa, casi siempre en el nodo auriculoventricular. Con QRS ancho, el retraso puede estar en el sistema de His y Purkinje, y entonces tiene otro significado. Las causas habituales son tono vagal, fármacos, edad, infarto inferior y miocarditis. En un joven con fiebre, un PR que se alarga cada día sugiere fiebre reumática, enfermedad de Lyme o **absceso del anillo aórtico** en una endocarditis.`],
['Cómo leerlo en el trazo','Un PR que no cambia',`
Cada {onda P>m:P} tiene su QRS. El {intervalo PR>m:PR} rebasa los 200 milisegundos y es **igual** en todos los latidos. Con PR muy largo la P se esconde en la {onda T>m:T} previa y el ritmo parece de la unión. Si el PR cambia, mide varios seguidos: puede ser un {Wenckebach>r:Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)} de ciclo largo.`],
['En la práctica','Revisa la receta',`
Aislado no se trata. No obliga a suspender un betabloqueador bien indicado, pero sí a vigilar si se agregan otros frenadores del nodo. Se considera marcapasos solo si el PR es muy largo (en general, más de 300 milisegundos) y causa síntomas por falta de sincronía.^BRADI`]);

A('Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)',
['El mecanismo','Un nodo que se cansa',`
Cada impulso encuentra al nodo un poco menos recuperado y tarda más en pasar, hasta que uno no pasa. El descanso de ese latido perdido permite empezar de nuevo. Es una propiedad normal del nodo: con estimulación auricular suficientemente rápida, cualquier persona lo presenta.`],
['Cómo leerlo en el trazo','Grupos separados por pausas',`
Marca los {PR>m:PR}: crecen de un latido al siguiente. Marca las {P>m:P}: son regulares, y una se queda sin QRS. El incremento mayor ocurre entre el primer y el segundo PR, por lo que los {R–R>m:RR} se van **acortando** antes de la pausa. Esa apariencia de «latidos agrupados» se reconoce a distancia.

Cuando el ciclo es largo, el alargamiento es casi imperceptible. El truco: compara solo el PR **anterior** con el **posterior** a la pausa.`],
['En la práctica','Casi siempre benigno',`
Es normal en deportistas y durante el sueño. En el infarto inferior suele ser transitorio y responde a la atropina. No necesita marcapasos si no hay síntomas, salvo que el estudio demuestre que el bloqueo está por debajo del nodo.^BRADI En deportistas, que desaparezca con el ejercicio confirma su origen vagal.^ATL`]);

A('Bloqueo auriculoventricular de segundo grado Mobitz II',
['El mecanismo','Todo o nada, debajo del nodo',`
Las fibras de His y Purkinje no se fatigan poco a poco: conducen o no conducen. Por eso el PR no avisa. El daño es **estructural** (fibrosis, infarto anterior, calcificación, enfermedad infiltrativa) y tiende a progresar.`],
['Cómo leerlo en el trazo','PR fijo y una P huérfana',`
Las {ondas P>m:P} son regulares. El {PR>m:PR} es idéntico antes y después de la {pausa>m:pausa}. El {QRS>m:QRS} suele ser ancho, porque la lesión afecta también una rama: mira {V1 y V6>d:V1+V6}.

Dos comprobaciones antes de aceptarlo: que la P que no condujo **no sea prematura** (sería una extrasístole auricular no conducida) y que el nodo sinusal no se haya frenado al mismo tiempo (eso orienta a un efecto vagal).`],
['En la práctica','Un diagnóstico que no se va a casa',`
Puede pasar a {bloqueo completo>r:Bloqueo auriculoventricular de tercer grado (completo)} sin aviso y con un escape poco confiable. Se hospitaliza con monitoreo, se colocan los parches del marcapasos transcutáneo **antes** de necesitarlos y se indica marcapasos definitivo, aunque no haya síntomas.^BRADI^MP

! La atropina puede empeorarlo: acelera las aurículas, llegan más impulsos a una zona enferma y la frecuencia ventricular baja.`]);

A('Bloqueo auriculoventricular de alto grado',
['El mecanismo','La puerta casi cerrada',`
Dos o más P seguidas no conducen, pero de vez en cuando una pasa. Con un nodo auriculoventricular sano sería imposible a una frecuencia auricular normal, por lo que casi siempre indica enfermedad avanzada por debajo del nodo.`],
['Cómo leerlo en el trazo','Varias P por cada QRS',`
Marca las {ondas P>m:P} y cuenta cuántas hay por cada {QRS>m:QRS}: tres por uno, cuatro por uno. Lo que lo separa del completo es el {PR>m:PR} de los latidos conducidos: es **constante**. En el bloqueo completo, la distancia entre la P y el QRS cambia siempre.

Un dato fino: si el latido conducido llega antes de lo esperado y rompe la regularidad de los escapes, es una **captura**, prueba de que aún hay conducción.`],
['En la práctica','Tratar como completo',`
Con síntomas: {marcapasos transcutáneo>mon}, o adrenalina o dopamina en infusión, y marcapasos transvenoso.^ALS Busca causas reversibles antes de decidir el definitivo: infarto inferior, potasio alto, betabloqueadores, calcioantagonistas, digoxina, enfermedad de Lyme. Si no las hay, está indicado.^BRADI`]);

A('Bloqueo auriculoventricular de tercer grado (completo)',
['El mecanismo','Dos corazones en uno',`
Ningún impulso auricular llega a los ventrículos. Las aurículas siguen al nodo sinusal y los ventrículos, a su escape. De la **altura** del bloqueo depende todo: si está en el nodo, el escape nace en el haz de His, es estrecho y va de 40 a 60; si está más abajo, es ancho, va de 20 a 40 y puede fallar.`],
['Cómo leerlo en el trazo','Dos relojes que no se hablan',`
Marca las {ondas P>m:P}: regulares. Marca los {QRS>m:QRS}: regulares y más lentos. Ahora mira la distancia entre ambos: cambia en cada latido. Algunas P quedan dentro del QRS o de la {T>m:T}, deformándolos. Los {R–R>m:RR} constantes son la prueba de que los ventrículos no escuchan a las aurículas.

En la {fibrilación auricular>r:Fibrilación auricular} no hay P que medir: el bloqueo completo se sospecha cuando el ritmo se vuelve **lento y regular**.`],
['En la exploración','Lo que el trazo te anticipa',`
El primer ruido cambia de intensidad y aparecen **ondas «a» en cañón** en el cuello, cuando la aurícula se contrae contra la tricúspide cerrada. La presión diferencial es amplia. El síncope puede ser súbito, sin aviso: es la crisis de Stokes-Adams.`],
['En la práctica','El marcapasos es el tratamiento',`
La atropina se intenta, pero suele fallar con QRS ancho. No retrases el {marcapasos transcutáneo>mon} o la infusión.^ALS El definitivo está indicado en el bloqueo adquirido que no es reversible, con o sin síntomas. Si se prevé mucha estimulación, las guías recientes favorecen la del **sistema de conducción**, para evitar que el ventrículo se debilite.^FIS^CSP`]);

A('Ritmo de escape de la unión',
['El mecanismo','El suplente del nodo sinusal',`
La unión auriculoventricular tiene su propio marcapasos, de 40 a 60 por minuto. Aparece cuando el nodo sinusal se frena demasiado o no conduce. Como el impulso usa el sistema de conducción normal, el QRS es estrecho; como viaja hacia atrás para activar las aurículas, la P sale **al revés**.`],
['Cómo leerlo en el trazo','Regular, estrecho y con la P fuera de lugar',`
Los {QRS>m:QRS} son estrechos y los {R–R>m:RR} regulares y lentos. La P puede estar ausente, dentro del QRS, justo antes con PR menor de 120 milisegundos, o después. Cuando se ve, es negativa en {DII, DIII y aVF>d:II+III+aVF} y positiva en {aVR>d:aVR}.`],
['En la práctica','Pregunta por qué falló el de arriba',`
No se trata el escape, sino la causa: fármacos que frenan el nodo sinusal, infarto inferior, enfermedad del nodo, hiperpotasemia. En deportistas y durante el sueño puede ser normal. En la hiperpotasemia grave, un ritmo de la unión es un signo de **peligro inmediato**.^DUR Si hay mala perfusión, se aplica el algoritmo de bradicardia.^ALS`]);

A('Ritmo de la unión acelerado',
['El mecanismo','No es un escape: se adelantó',`
La frecuencia, de 60 a 100 por minuto, es mayor que la propia de la unión. Eso significa que el foco está **irritado**. La diferencia con el escape no es solo de números: el escape aparece porque falta alguien arriba; el acelerado desplaza a un nodo sinusal que funciona.`],
['Cómo leerlo en el trazo','Parece sinusal hasta que buscas la P',`
Los {QRS>m:QRS} son estrechos y los {R–R>m:RR} regulares, con frecuencia normal. Muchos lo informan como sinusal por costumbre. Busca la P en {DII y V1>d:II+V1}: ausente, invertida o disociada. Cuando aurículas y unión van a la par, la P se acerca y se aleja del QRS en latidos sucesivos.`],
['En la práctica','Cuatro causas para repasar',`
Digoxina, infarto inferior, cirugía valvular reciente y miocarditis. También lo provocan la hipopotasemia y las catecolaminas. Se tolera bien, aunque la pérdida de la contracción auricular puede bajar la presión en un ventrículo rígido. No se cardiovierte. Si hay digoxina, solicita niveles y potasio.^GOL`]);

A('Taquicardia de la unión automática',
['El mecanismo','Un foco que no obedece a la reentrada',`
Un grupo de células del haz de His dispara a más de 100 por minuto por automatismo. En niños es una complicación del posoperatorio de cirugía cardiaca; en adultos es rara y casi siempre secundaria a digoxina, isquemia, catecolaminas o cirugía valvular.^TSVA`],
['Cómo leerlo en el trazo','Estrecha, rápida y sin P útil',`
Los {QRS>m:QRS} son estrechos y rápidos. Se parece mucho a la {reentrada intranodal>r:Taquicardia por reentrada intranodal}. La distinguen el comienzo y el final **graduales**, una ligera irregularidad en los {R–R>m:RR} y, sobre todo, la **disociación**: si las P marchan más lentas que los QRS, es de la unión.`],
['En la práctica','La cardioversión no funciona',`
La descarga y la adenosina interrumpen circuitos, no focos automáticos: en segundos vuelve. Se corrigen la causa, el potasio y el magnesio, se bajan las catecolaminas y se usa betabloqueador; en niños operados, enfriamiento leve y amiodarona. Con digoxina, suspenderla y valorar anticuerpos específicos.^TSVA`]);

A('Asistolia',
['Qué significa','Ausencia total de actividad eléctrica',`
Es el final común de casi todas las causas de paro que no se resuelven: hipoxia prolongada, hiperpotasemia, sobredosis, una fibrilación ventricular que agotó al músculo. Por eso su pronóstico es malo, salvo cuando la causa es reversible y reciente.`],
['Cómo leerlo en el trazo','Una línea que hay que confirmar',`
La {línea casi plana>ver:#ftr} nunca es completamente recta: se mueve con las ventilaciones y las compresiones. Una línea **perfectamente recta** suele ser un cable desconectado. Confírmala en segundos: cables, ganancia y otra derivación.

Si ves {ondas P>m:P} sin QRS, es **asistolia ventricular**: la aurícula aún funciona y ese paciente puede responder al marcapasos.`],
['En la práctica','Adrenalina pronto y causas reversibles',`
Compresiones de calidad, adrenalina 1 miligramo **lo antes posible** y cada 3 a 5 minutos. No se desfibrila. La atropina y el marcapasos transcutáneo no se recomiendan de rutina en el paro por asistolia.^ALS

Repasa en voz alta las causas reversibles en cada ciclo. Un dióxido de carbono espirado que no pasa de 10 milímetros de mercurio tras 20 minutos, en un paciente intubado, es uno de los datos que ayudan a decidir cuándo detenerse, nunca el único.^ALS`]);

A('Actividad eléctrica sin pulso',
['Qué significa','Hay orden eléctrico, no hay bomba',`
El monitor muestra complejos organizados y el paciente no tiene pulso. Hay dos situaciones detrás. En la **verdadera**, el músculo ya no se contrae (hipoxia, acidosis, tóxicos). En la **falsa**, el corazón sí se contrae, pero la presión es tan baja que no se palpa: hipovolemia, taponamiento, neumotórax a tensión o tromboembolia masiva. La segunda se puede revertir si actúas sobre la causa.`],
['Cómo leerlo en el trazo','La anchura orienta la causa',`
- {QRS estrecho>m:QRS}: suele ser un problema **mecánico**. Hipovolemia, taponamiento, neumotórax a tensión, tromboembolia.
- QRS ancho: suele ser un problema **metabólico o tóxico**. Hiperpotasemia, acidosis, tricíclicos; o un infarto extenso.

Es una regla orientadora, no un diagnóstico. El ultrasonido durante la revisión del ritmo ayuda a decidir, siempre que no alargue la pausa más de 10 segundos.`],
['En la práctica','Las H y las T se buscan, no se recitan',`
Compresiones, adrenalina lo antes posible y causa.^ALS Traduce cada causa a un gesto:
- Hipovolemia: volumen o sangre. Hipoxia: ventila y confirma el tubo.
- Neumotórax: descompresión. Taponamiento: pericardiocentesis.
- Potasio alto: calcio y bicarbonato. Tromboembolia: fibrinólisis.

{Practícalo en el monitor>mon}: el escenario cambia según lo que corrijas.`]);

A('Ritmo agónico sin pulso',
['Qué significa','Los últimos impulsos',`
Son descargas ventriculares aisladas de un corazón sin oxígeno ni energía. No producen gasto. Se consideran parte de la asistolia o de la actividad eléctrica sin pulso, y el tratamiento es el mismo.`],
['Cómo leerlo en el trazo','Cada vez más anchos, bajos y separados',`
Los {QRS>m:QRS} son muy anchos, deformes y de altura decreciente; los {R–R>m:RR} duran varios segundos y no se repiten. No hay P. La frecuencia queda por debajo de 20 por minuto.

No lo confundas con un {ritmo idioventricular>r:Ritmo idioventricular} con pulso, que es regular, estable y sí genera presión: por eso se palpa el pulso **siempre**.`],
['En la práctica','Es un paro, no una bradicardia',`
El error es esperar a que el monitor marque cero o intentar atropina. Sin pulso, se inician compresiones y adrenalina de inmediato.^ALS En un paciente con orden de no reanimar o en una muerte esperada, este trazo es parte del proceso: acompaña a la familia y explica que esos movimientos en la pantalla no son latidos.`]);
}
