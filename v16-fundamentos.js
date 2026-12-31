/* EKG · versión 1.6 (parte 2): lectura a fondo de Fundamentos. Redacción propia con fuentes citadas. */
'use strict';
LIBRO.add({
'fundamentos/papel':{t:'El papel, la velocidad y la calibración',s:[
['Qué dibuja el aparato','Voltaje contra tiempo, nada más',`
El electrocardiograma no es una foto del corazón: es una gráfica. De izquierda a derecha corre el **tiempo** y de abajo hacia arriba sube el **voltaje**. Cada onda que ves es la suma de millones de células que cambian de carga casi a la vez, captada desde la piel a varios centímetros de distancia.^GOL

Cuando nada se está moviendo eléctricamente, la aguja dibuja una línea recta: la **línea isoeléctrica**. Todo lo que se aleja de ella tiene dirección (arriba o abajo), altura (cuánto voltaje) y duración (cuánto tardó). Leer un electrocardiograma es medir esas tres cosas y preguntarse si corresponden a un corazón normal.

Conviene tener claro el límite de la herramienta: el trazo muestra la **actividad eléctrica**, no la mecánica. Un paciente puede tener complejos casi perfectos en el monitor y no tener pulso. Por eso la primera mirada siempre es para el paciente.`],
['Los cuadros','0.04 segundos a lo ancho, 0.1 milivoltios a lo alto',`
El papel es milimétrico. El {cuadrito>pap:cuadrito} mide 1 milímetro por lado: a la velocidad habitual vale 0.04 segundos (40 milisegundos) de ancho y 0.1 milivoltios de alto. Cinco cuadritos forman un {cuadro grande>pap:grande}, que vale 0.20 segundos y 0.5 milivoltios.^KLI

De ahí salen las equivalencias que vas a usar todos los días:
- 3 cuadritos son 120 milisegundos: el límite del ancho del QRS y el mínimo del intervalo PR.
- 5 cuadritos (un cuadro grande) son 200 milisegundos: el máximo normal del intervalo PR.
- 5 cuadros grandes son {1 segundo>pap:vel}; 30 cuadros grandes son 6 segundos, la ventana con la que se calcula la frecuencia en los ritmos irregulares.
- 10 milímetros de alto son {1 milivoltio>pap:cal}.

En la práctica se habla de «milímetros» para la altura y de «milisegundos» o «segundos» para el ancho. Si alguien te dice que el ST está elevado 2 milímetros, habla de 0.2 milivoltios.`],
['La velocidad','25 milímetros por segundo, salvo que el papel diga otra cosa',`
La velocidad estándar es de {25 milímetros por segundo>pap:vel}. Algunos equipos, y varios países de Europa, usan 50 milímetros por segundo: el trazo sale estirado al doble, los complejos parecen anchos y el ritmo parece lento. A 50 milímetros por segundo cada cuadrito vale la mitad: 0.02 segundos.^KLI

Esa velocidad rápida también es un truco útil: en una taquicardia muy rápida, repetir el trazo a 50 milímetros por segundo separa las ondas y ayuda a encontrar una onda P escondida en la onda T.

! Antes de decir «QRS ancho» o «bradicardia», busca el texto impreso al pie de la hoja. Un trazo a 50 milímetros por segundo leído como si fuera de 25 es un error clásico de guardia.`],
['La calibración','El pulso cuadrado del inicio de cada fila',`
Al inicio de cada fila aparece un {pulso cuadrado>pap:cal}: es un voltaje de prueba de exactamente 1 milivoltio. Con la calibración estándar mide 10 milímetros de alto (dos cuadros grandes) y 5 de ancho.

Cuando los complejos son tan altos que se encimarían, el aparato o el operador pueden bajar la calibración a la mitad: 5 milímetros por milivoltio. El pulso sale chaparro y **todos los voltajes deben multiplicarse por dos**. Si no te fijas, una hipertrofia ventricular evidente pasa por normal. Hay equipos que reducen solo las precordiales; entonces el pulso tiene un escalón, con una mitad alta y una baja.^KLI

También importa la **forma** del pulso. Sus esquinas deben ser rectas: si están redondeadas o con picos, el aparato está deformando la señal y las mediciones finas del ST dejan de ser confiables.`],
['Filtros y artefactos','Lo que no viene del corazón',`
La señal del corazón es pequeña y el aparato la filtra. Para un electrocardiograma **diagnóstico** en adultos se recomienda conservar las frecuencias de 0.05 a 150 hercios.^KLI Los monitores de cabecera usan filtros más agresivos para que la línea no se mueva: el trazo se ve limpio, pero el ST puede aparecer elevado o deprimido sin estarlo. Por eso **el ST no se diagnostica en el monitor**: se toma un electrocardiograma de 12 derivaciones.

Los artefactos más comunes son tres:
- **Línea que sube y baja** lentamente: respiración, movimiento o un electrodo flojo.
- **Temblor fino e irregular**: músculo. Frío, ansiedad o enfermedad de Parkinson; puede imitar un flutter o una fibrilación auricular.^ART
- **Dientes finos y perfectamente regulares** a 60 por segundo: interferencia de la corriente eléctrica.

La pista para desenmascarar un artefacto es que los QRS verdaderos siguen «marchando» a su ritmo por debajo del ruido, y que suele respetar alguna derivación. Un paciente que se cepilla los dientes puede dibujar una taquicardia ventricular en el monitor: míralo antes de correr por el desfibrilador.`],
['Antes de leer cualquier trazo','La revisión de 15 segundos',`
Acostumbra hacerla siempre en el mismo orden, incluso en la urgencia:
- Nombre del paciente, fecha y **hora**. Sin hora, un trazo no sirve para comparar evolución.
- Motivo del estudio y si el paciente tenía dolor en ese momento.
- Velocidad ({25 milímetros por segundo>pap:vel}) y calibración ({10 milímetros por milivoltio>pap:cal}).
- Calidad: que no falte ninguna derivación y que la línea de base sea estable.
- Coherencia de los electrodos: DI positiva y aVR negativa. Si no se cumple, revisa la {colocación>ir:#aprender/fundamentos/2} antes de interpretar.
- Un trazo anterior para comparar. Es la ayuda diagnóstica más barata que existe: un bloqueo de rama de hace cinco años y uno de hoy no significan lo mismo.`]
]},

'fundamentos/derivaciones':{t:'Las 12 derivaciones: doce miradas al mismo latido',s:[
['Qué es una derivación','Una cámara con un ángulo fijo',`
Una derivación mide la diferencia de voltaje entre dos puntos, y se comporta como una cámara con un ángulo fijo. La regla que explica casi todo lo demás es una sola: **si la activación viene hacia la derivación, la onda es positiva; si se aleja, es negativa; si pasa de lado, es pequeña o tiene una parte positiva y otra negativa.**^GOL

Son doce cámaras con solo diez electrodos, porque el aparato combina los de las extremidades. Seis miran al corazón en el **plano frontal** (de arriba abajo y de lado a lado) y seis en el **plano horizontal** (de adelante hacia atrás).

Las doce ven el mismo latido en el mismo instante. Una alteración real tiene que ser coherente entre las derivaciones vecinas; si aparece en una sola, desconfía del electrodo.`],
['Las seis del plano frontal','DI, DII, DIII, aVR, aVL y aVF',`
Las tres **bipolares** forman el triángulo de Einthoven alrededor del corazón:
- {DI>lead:I} compara el brazo izquierdo con el derecho y mira desde la izquierda, a 0 grados.
- {DII>lead:II} compara la pierna izquierda con el brazo derecho y mira desde abajo a la izquierda, a +60 grados. Va casi en la misma dirección que el impulso normal, por eso es la mejor para ver la onda P y la más usada como tira de ritmo.
- {DIII>lead:III} compara la pierna izquierda con el brazo izquierdo, a +120 grados.

Entre ellas se cumple una ley sencilla: la altura de DII es igual a la suma de DI y DIII. Si no cuadra, los cables están mal conectados.

Las tres **aumentadas** comparan una extremidad contra el promedio de las otras dos: {aVL>lead:aVL} (−30 grados) mira desde el hombro izquierdo, {aVF>lead:aVF} (+90 grados) desde los pies y {aVR>lead:aVR} (−150 grados) desde el hombro derecho.^KLI

{aVR>lead:aVR} suele ignorarse porque «todo sale negativo», y es un error. Mira hacia la cavidad de los ventrículos, y cuando se eleva su ST con depresión extendida en las demás derivaciones avisa de una isquemia muy extensa.^UDMI`],
['Las seis del plano horizontal','De V1 a V6, la pared de adelante hacia atrás',`
Las precordiales rodean el tórax como un abanico. {V1>lead:V1} y {V2>lead:V2} quedan sobre el ventrículo derecho y el tabique; {V3 y V4>lead:V3+V4}, sobre la pared anterior; {V5 y V6>lead:V5+V6}, sobre la pared lateral del ventrículo izquierdo.

El tabique se activa primero, de izquierda a derecha: por eso V1 empieza con una r pequeña y V6 con una q pequeña. Después se activa la gran masa del ventrículo izquierdo, que se aleja de V1 (S profunda) y va hacia V6 (R alta).

El resultado es la **progresión de la onda R**: crece de V1 a V5 mientras la S se hace más chica. El punto donde R y S miden lo mismo se llama **transición** y normalmente cae en {V3 o V4>lead:V3+V4}. Una transición tardía (en V5 o V6) puede deberse a un infarto anterior antiguo, hipertrofia ventricular, enfermedad pulmonar o, muy a menudo, a electrodos colocados demasiado arriba.`],
['Las caras del corazón','Qué pared vigila cada grupo',`
Agrupar las derivaciones por la pared que miran convierte el trazo en un mapa:
- {Cara inferior>cara:0}: DII, DIII y aVF. Se apoya sobre el diafragma. En la mayoría la riega la coronaria derecha; en el resto, la circunfleja.
- {Cara lateral alta>cara:1}: DI y aVL. Circunfleja o la primera diagonal de la descendente anterior.
- {Cara lateral baja>cara:2}: V5 y V6. Circunfleja o ramas de la descendente anterior.
- {Cara septal>cara:3}: V1 y V2. Ramas septales de la descendente anterior.
- {Cara anterior>cara:4}: V3 y V4. Descendente anterior.

La descendente anterior alimenta la mayor parte del ventrículo izquierdo. Por eso, cuando la elevación del ST ocupa de V1 a V6 junto con DI y aVL, se trata de una oclusión proximal con mucho músculo en riesgo.

Dos derivaciones son **contiguas** cuando miran la misma pared o paredes vecinas. No es un tecnicismo: los criterios de infarto exigen el cambio en al menos dos contiguas.^UDMI En el plano frontal, el orden anatómico es aVL, DI, aVR invertida, DII, aVF y DIII. Puedes {ver todas las caras a la vez>todas} en el dibujo.`],
['La imagen en espejo','Lo que sube de un lado baja del otro',`
Si una pared se lesiona y su ST se eleva, las derivaciones que miran desde el lado opuesto registran una **depresión**. Esa imagen en espejo, o cambio recíproco, es una de las mejores pistas de que la elevación es un infarto y no una pericarditis o una variante normal.^WAG

- Infarto de la {cara inferior>cara:0}: espejo en {aVL>lead:aVL} y {DI>lead:I}. aVL suele cambiar antes que las demás: una depresión sutil ahí, con dolor, obliga a repetir el trazo.
- Infarto de la {cara lateral alta>cara:1}: espejo en {DIII y aVF>lead:III+aVF}.
- Infarto **posterior**: no hay ninguna derivación estándar en la espalda, así que solo se ve su espejo: depresión del ST con R alta en {V1 a V3>lead:V1+V2+V3}. Se confirma colocando {V7, V8 y V9>ir:#aprender/fundamentos/2}.`],
['Lo que las 12 no ven','Ventrículo derecho y cara posterior',`
Las doce derivaciones se diseñaron para el ventrículo izquierdo. Quedan dos zonas ciegas:
- El **ventrículo derecho**. Ante todo infarto inferior toma derivaciones derechas, sobre todo V4R. Una elevación del ST de 0.5 milímetros o más en V3R o V4R (1 milímetro o más en hombres menores de 30 años) indica que también está infartado.^WAG
- La **cara posterior**. V7 a V9 detectan el infarto de la circunfleja, el que más se escapa. El umbral es de 0.5 milímetros.^SCAE

Tomar estas derivaciones tarda un minuto: son los mismos cables, movidos de lugar. Solo hay que **rotular la hoja a mano**, porque el aparato seguirá imprimiendo «V4».`]
]},

'fundamentos/electrodos':{t:'Colocar bien los electrodos',s:[
['Por qué importa tanto','Un electrodo movido cambia el diagnóstico',`
La colocación es la fuente de error más frecuente y la más fácil de corregir. Mover una precordial un par de centímetros cambia la altura de la R, la forma del ST y la polaridad de la T; la posición equivocada puede simular un infarto antiguo, un bloqueo de rama o un patrón de Brugada, y también puede esconderlos.^KLI

El error típico es poner {V1 y V2>el:doce.V1} demasiado arriba, en el segundo o tercer espacio. El otro es colocar {V5>el:doce.V5} y {V6>el:doce.V6} siguiendo la curva de las costillas en lugar de una línea horizontal.`],
['Encontrar los espacios','Todo empieza en el ángulo de Louis',`
No cuentes las costillas desde la clavícula: te vas a equivocar. Pon el dedo en la escotadura del esternón y baja unos 4 o 5 centímetros hasta sentir un reborde horizontal: es el **ángulo de Louis**. A su lado se inserta la segunda costilla, y justo debajo queda el segundo espacio intercostal. Desde ahí baja dos espacios más, hasta el cuarto.

Después sigue este orden:
- {V1>el:doce.V1}: cuarto espacio, borde derecho del esternón.
- {V2>el:doce.V2}: cuarto espacio, borde izquierdo.
- {V4>el:doce.V4}: quinto espacio, línea medioclavicular. Se coloca **antes** que V3.
- {V3>el:doce.V3}: justo a la mitad entre V2 y V4.
- {V5>el:doce.V5}: línea axilar anterior, a la misma altura horizontal que V4.
- {V6>el:doce.V6}: línea axilar media, a la misma altura que V4 y V5.

La recomendación es que V5 y V6 sigan el **plano horizontal** de V4 y no el espacio intercostal, porque el espacio se curva hacia arriba.^KLI`],
['Las extremidades','Lejos del tronco, y la tierra donde sea',`
Los cuatro electrodos de las extremidades van en muñecas y tobillos, o al menos por debajo de los hombros y de las caderas. Lo importante es que sean simétricos y que el paciente tenga los brazos relajados a los lados.

Ponerlos sobre el tronco, como en el monitor, cambia el trazo: desvía el eje y puede borrar o crear ondas Q inferiores. Si no hay otra opción (amputación, quemaduras, yeso, temblor), colócalos en el muñón o en el tronco y **anótalo en la hoja**.^KLI

El electrodo de la {pierna derecha>el:doce.RL} es la tierra: estabiliza la señal y no participa en ninguna derivación.`],
['Situaciones especiales','Mujeres, niños, tórax difícil',`
- **Mujeres.** V4, V5 y V6 se colocan por debajo de la mama, sobre la pared del tórax. Usa el dorso de la mano para desplazarla, explica lo que harás y cubre a la paciente entre maniobras.
- **Niños pequeños.** Como el ventrículo derecho predomina, se agrega {V4R>el:der.V4R} y en ocasiones V7.
- **Tórax con mucho vello.** Rasura las zonas; presionar más fuerte solo agrega ruido.
- **Sudor intenso.** Seca y limpia la piel. En el infarto, la diaforesis es justo lo que despega los electrodos.
- **Dextrocardia.** DI sale negativa y la R disminuye de V1 a V6. Repite el trazo con las precordiales en espejo, del lado derecho.`],
['Derechas y posteriores','Cuándo moverlos a propósito',`
Pide {derivaciones derechas>el:der.V4R} en todo infarto de cara inferior. Se mueven los electrodos de V3 a V6 al lugar espejo del lado derecho; si hay prisa, basta con V4R. La elevación del ST en el ventrículo derecho suele durar pocas horas: hay que buscarla **al inicio**.^WAG

Pide {derivaciones posteriores>el:der.V7} cuando haya depresión del ST en V1 a V3, sobre todo con R alta y T positiva, o ante un dolor muy sugestivo con un trazo «normal». V7 va en la línea axilar posterior, V8 bajo la punta de la escápula y V9 junto a la columna, todas a la altura de V6.

Con sospecha de patrón de Brugada, en cambio, conviene subir V1 y V2 al segundo y tercer espacio: ahí el patrón se hace visible.^TV`],
['Cables cruzados','Cómo descubrir el error con la hoja en la mano',`
Antes de interpretar algo raro en las extremidades, descarta los cables:^BAT
- {Brazos invertidos>err:1}: DI completamente negativa, con P, QRS y T de cabeza, y aVR positiva, con precordiales normales. Es el más común.
- {Brazo derecho con pierna izquierda>err:2}: DII, DIII y aVF negativas; parece un infarto inferior.
- **Brazo izquierdo con pierna izquierda**: el más difícil, porque el trazo parece normal. La pista es una P más alta en DI que en DII.
- **Un brazo con la pierna derecha**: una de las bipolares queda casi plana. Si DII es una línea recta y las demás se ven bien, es la tierra en el brazo derecho.
- {Precordiales altas>err:3}: rSr′ y P negativa en V1 y V2, con pérdida de la R.

! Si DI es negativa, pregúntate primero por los cables, después por el paciente. La dextrocardia existe, pero los cables cruzados son mucho más frecuentes.`]
]},

'fundamentos/ondas':{t:'El latido, onda por onda',s:[
['Del nodo sinusal al músculo','Por qué el trazo tiene ese orden',`
Cada latido nace en el **nodo sinusal**, en la parte alta de la aurícula derecha. El impulso se extiende por las dos aurículas y dibuja la {onda P>onda:P}. Luego llega al **nodo auriculoventricular**, la única puerta eléctrica normal entre aurículas y ventrículos, que lo retrasa alrededor de una décima de segundo para que las aurículas terminen de vaciarse. Ese retraso es el {segmento PR>onda:Seg}: una línea plana, porque el tejido que está trabajando es tan pequeño que no se registra en la piel.

Después el impulso baja por el haz de His, sus dos ramas y la red de Purkinje, y activa casi al mismo tiempo los dos ventrículos: el {complejo QRS>onda:QRS}. Sigue una pausa en la que todo el músculo está contraído, el {segmento ST>onda:ST}, y finalmente la recuperación eléctrica, la {onda T>onda:T}.

Hay una idea que ordena toda la electrocardiografía: **un QRS estrecho prueba que el impulso bajó por el sistema de conducción**; uno ancho significa que al menos una parte del músculo se activó célula a célula, por el camino lento.^SUR`],
['La onda P y las aurículas','Primero la derecha, después la izquierda',`
La primera mitad de la {onda P>onda:P} corresponde a la aurícula derecha y la segunda a la izquierda. La P normal es redondeada, dura menos de 120 milisegundos y mide menos de 2.5 milímetros en DII. Es positiva en DI, DII y aVF, y negativa en aVR: esa combinación confirma que el impulso nació en el nodo sinusal.

En V1 suele tener dos fases: un inicio positivo (aurícula derecha, que queda adelante) y un final negativo (aurícula izquierda, que queda atrás).

- **Crecimiento derecho**: P alta y picuda, de 2.5 milímetros o más en DII.
- **Crecimiento izquierdo**: P ancha y con muesca en DII; en V1, parte negativa de 1 milímetro de profundidad por 40 milisegundos de duración, o más.^HAN
- **Bloqueo interauricular**: P de 120 milisegundos o más aunque la aurícula mida normal. Cuando además termina negativa en DII, DIII y aVF se considera avanzado y se asocia con mayor riesgo de fibrilación auricular.^BAY`],
['El intervalo PR','El peaje del nodo auriculoventricular',`
El {intervalo PR>onda:PR} se mide del inicio de la P al inicio del QRS y va de 120 a 200 milisegundos. En un estudio con más de 46 000 personas de muy bajo riesgo cardiaco, el 96 % central tuvo valores entre 113 y 212 milisegundos: cerca del límite hay gente sana.^MASON

Casi todo ese tiempo se gasta en el nodo auriculoventricular, que además responde al sistema nervioso. El ejercicio lo acorta; el tono vagal, el sueño y los fármacos como betabloqueadores, diltiazem, verapamilo o digoxina lo alargan.

Un PR **corto** tiene dos explicaciones principales: el impulso tomó un atajo, una vía accesoria que deja una {onda delta>otro:3}; o nació muy cerca del nodo, como en los ritmos de la unión.

El {segmento PR>onda:Seg} debe ser plano. Su depresión extendida, con elevación en aVR, es un signo muy sugestivo de pericarditis aguda.^PERI`],
['El complejo QRS','Anchura, forma y voltaje',`
El {QRS>onda:QRS} normal del adulto dura hasta 110 milisegundos. Entre 110 y 119 se habla de conducción incompleta, y a partir de **120 milisegundos** es un QRS ancho.^SUR

Las letras son un código: la **Q** es la primera deflexión negativa *si aparece antes* de una positiva; la **R** es cualquier positiva, y la **S** es la negativa que sigue a la R. Una segunda positiva se llama R′. Si todo el complejo es negativo se llama QS. Las minúsculas indican ondas pequeñas: «rS» significa r chica y S grande.

La {onda Q>otro:0} pequeña y delgada es normal en DI, aVL, V5 y V6: es el tabique activándose de izquierda a derecha. Es **patológica**, y habla de un infarto previo, cuando dura 40 milisegundos o más, o su profundidad alcanza la cuarta parte de la R, en dos derivaciones contiguas.^UDMI Una Q aislada en DIII casi siempre es posicional.

El voltaje depende del músculo y también de lo que hay entre el corazón y el electrodo. Se considera **bajo** cuando ningún QRS llega a 5 milímetros en las extremidades o a 10 en las precordiales: piensa en derrame pericárdico, enfisema, obesidad, hipotiroidismo o amiloidosis.`],
['El punto J y el segmento ST','La zona que decide una urgencia',`
El {punto J>otro:1} es donde termina el QRS y empieza el {segmento ST>onda:ST}. En condiciones normales está al mismo nivel que la línea de base, porque todo el músculo ventricular tiene el mismo voltaje y no hay corriente que medir. Si una zona está lesionada, aparece una **corriente de lesión** entre ella y el músculo sano, y el segmento se desplaza.

La elevación se mide en el punto J, comparada con el inicio del QRS.^UDMI Al mirarla, pregunta siempre tres cosas: **¿cuánto?**, **¿qué forma tiene?** y **¿dónde está?** La elevación recta o convexa, limitada a un territorio y con espejo, es infarto hasta demostrar lo contrario. La cóncava y difusa orienta a pericarditis. La discreta, con una muesca en el punto J, en un joven sin dolor, a repolarización precoz.

Todo esto se trabaja con detalle en el {paso 6>ir:#aprender/pasos/5}.`],
['La onda T, la onda U y el QT','La recuperación también se enferma',`
La {onda T>onda:T} normal es **asimétrica**: sube despacio y baja rápido. Debe ir en el mismo sentido que el QRS. Es positiva en DI, DII y de V3 a V6; negativa en aVR, y variable en DIII, aVL y V1.^RAU Una T simétrica, sea picuda o invertida, merece una explicación.

La {onda U>otro:2} es una ondulación pequeña después de la T, mejor visible en V2 y V3 con frecuencias lentas. Crece con la hipopotasemia. Si se invierte en un paciente con dolor, sugiere isquemia.

El {intervalo QT>onda:QT} abarca desde el inicio del QRS hasta el final de la T: es el tiempo total de activación y recuperación. Cambia con la frecuencia, así que se corrige antes de juzgarlo. Se considera prolongado a partir de 450 milisegundos en hombres y 460 en mujeres.^RAU Por arriba de 500 aumenta de forma clara el riesgo de torsade de pointes.^DREW`]
]},

'fundamentos/electrolitos':{t:'Los electrolitos en el trazo',s:[
['Por qué un ion mueve la línea','Potasio en la T, calcio en el ST',`
El potencial de cada célula cardiaca depende de los iones que entran y salen. El **potasio** gobierna el voltaje de reposo y la recuperación, así que sus cambios se notan primero en la onda T. El **calcio** sostiene la meseta, el periodo en que la célula está contraída, y por eso modifica el largo del segmento ST sin cambiar mucho la T.

Con esa sola idea puedes deducir los cuatro patrones en lugar de memorizarlos. Muévelos tú: {potasio de 7>k:7}, {potasio de 2.2>k:2.2}, {calcio de 6.5>ca:6.5} y {calcio de 13>ca:13}.`],
['Hiperpotasemia','La secuencia que hay que reconocer dormido',`
Al subir el potasio, la recuperación se acelera y la célula en reposo queda parcialmente despolarizada, con menos canales de sodio disponibles. La conducción se frena, primero en las aurículas y luego en los ventrículos. El orden típico es:
- {T alta, picuda, estrecha y simétrica>k:6.4}, sobre todo de V2 a V4.
- {P aplanada y PR largo>k:7.4}; la P puede desaparecer aunque el nodo sinusal siga mandando.
- {QRS ancho>k:8.6}, bradicardia o un ritmo de la unión.
- Fusión del QRS con la T en una **onda sinusoidal**, antesala de la fibrilación ventricular o la asistolia.

La secuencia orienta, pero el corazón no siempre la respeta: hay pacientes que pasan de un trazo casi normal a un paro. En 188 personas con potasio de 6.5 o más, los signos que anunciaron complicaciones en las siguientes seis horas fueron el **QRS ancho**, la **bradicardia menor de 50** y el **ritmo de la unión**. La T picuda aislada no las predijo.^DUR

Un trazo normal no descarta la hiperpotasemia, pero un trazo alterado se trata sin esperar la confirmación del laboratorio.^HK`],
['Qué hacer con un trazo de hiperpotasemia','Proteger, mover y sacar',`
El tratamiento tiene tres tiempos y conviene no confundirlos:
- **Proteger** el corazón: calcio intravenoso. Actúa en minutos, dura de 30 a 60 y **no baja el potasio**. Si el QRS no se estrecha de 5 a 10 minutos después de terminar la dosis, se repite.^MHRA^UKKA^HK
- **Mover** el potasio a las células: insulina rápida con glucosa, y salbutamol nebulizado. Vigila la glucosa capilar durante varias horas: la hipoglucemia es la complicación más común.
- **Sacar** el potasio del cuerpo: diuréticos si hay orina, quelantes intestinales o hemodiálisis.^HK^POT

El bicarbonato se reserva para la acidosis metabólica. El paro por hiperpotasemia sigue el algoritmo habitual, con atención inmediata a la causa.^ESP

! El calcio protege por un rato. Si después de aplicarlo el trazo mejora, no significa que el potasio bajó: todavía falta tratarlo.`],
['Hipopotasemia','T que se aplana, U que crece',`
Al bajar el potasio, la recuperación se alarga. La {T se aplana>k:2.8}, el ST desciende un poco y aparece una **onda U** cada vez más alta en V2 y V3. Cuando T y U se funden, el intervalo QT parece larguísimo: lo que estás midiendo en realidad es el intervalo QU.

Por debajo de {2.5 miliequivalentes por litro>k:2.3} aumentan las extrasístoles y el riesgo de torsade de pointes, sobre todo en pacientes con digoxina, isquemia o fármacos que alargan el QT.

Busca siempre el **magnesio**: la hipomagnesemia acompaña con frecuencia a la hipopotasemia y, mientras no se corrija, el potasio no sube aunque lo repongas.^POT`],
['Calcio alto y calcio bajo','El largo del ST',`
En la {hipocalcemia>ca:6.4} la meseta se alarga: el segmento ST se vuelve largo y recto, y la T, de forma normal, llega tarde. El QT se prolonga **a expensas del ST**. Es distinto del QT largo por fármacos, en el que la alterada es la propia T.

En la {hipercalcemia>ca:13.5} ocurre lo contrario: el ST casi desaparece y la T parece nacer del QRS, con QT corto. En cifras muy altas puede aparecer una onda de Osborn y una elevación del ST que imita un infarto.

Un trazo con ST largo y T picuda al mismo tiempo sugiere **hipocalcemia con hiperpotasemia**: es la combinación clásica de la enfermedad renal crónica avanzada.^GOL`],
['Otros que cambian el trazo','Magnesio, temperatura y digoxina',`
- **Hipomagnesemia.** Alarga el QT y facilita las arritmias; rara vez se presenta sola.
- **Hipotermia.** Bradicardia, intervalos largos, temblor en la línea de base y la onda de Osborn, una joroba en el punto J que crece cuanto más baja la temperatura.^ESP
- **Digoxina.** En dosis terapéuticas deprime el ST «en cubeta» y acorta el QT: es un **efecto**, no una intoxicación. La toxicidad se reconoce por las arritmias: extrasístoles ventriculares en bigeminismo, {taquicardia auricular>r:Taquicardia auricular} con bloqueo, {ritmo de la unión acelerado>r:Ritmo de la unión acelerado}.

Si hay digoxina e hipopotasemia juntas, el riesgo se multiplica: corregir el potasio es parte del tratamiento.`]
]}
});
