/* EKG · versión 1.6 (parte 2): lectura a fondo de los 7 pasos. Redacción propia con fuentes citadas. */
'use strict';
LIBRO.add({
'pasos/paso1':{t:'El ritmo: quién manda y con qué orden',s:[
['La pregunta de fondo','¿Nace en el nodo sinusal?',`
Decir «ritmo sinusal» es afirmar algo muy concreto: que el impulso nace en el nodo sinusal y baja a los ventrículos. Para sostenerlo necesitas las cuatro condiciones:
- Una onda P antes de cada QRS y un QRS después de cada P.
- P **positiva en DI, DII y aVF, y negativa en aVR**. Si la dirección no es esa, el impulso nació en otro lado.
- Todas las P iguales dentro de una misma derivación.
- Intervalo PR constante.

La frecuencia no define el ritmo sinusal: una {bradicardia>r:Bradicardia sinusal} y una {taquicardia sinusal>r:Taquicardia sinusal} siguen siendo sinusales. Mira el {trazo sinusal>cmp:cmpRitmo.0} y comprueba los cuatro puntos.`],
['Cómo buscar la onda P','DII, V1 y la onda T sospechosa',`
Empieza en DII y sigue en V1. Si no la encuentras, no concluyas todavía que no existe. Está escondida con más frecuencia que ausente:
- **Dentro de la onda T anterior.** Compara todas las T: si una es más alta, más picuda o tiene una muesca que las demás no tienen, ahí hay una P.
- **Pegada al final del QRS.** Una r′ pequeña en V1 o una S falsa en DII que no estaban en el trazo previo son una {P retrógrada>cmp:cmpRitmo.3}.
- **En la línea de base.** Puede no ser una P sino ondas F de {flutter>cmp:cmpRitmo.2}, más visibles en DII, DIII, aVF y V1.

Cuando la frecuencia es muy alta, las maniobras vagales o la adenosina frenan el nodo auriculoventricular por unos segundos y dejan ver qué hacen las aurículas. Registra siempre la tira mientras las aplicas: ese trazo es el diagnóstico.^TSV`],
['Regular o irregular','El truco de la hoja de papel',`
Marca dos R seguidas en el borde de una hoja y deslízala por la tira. Las posibilidades son tres:
- **Regular.** Todas coinciden. Una variación pequeña con la respiración es normal.
- **Regularmente irregular.** La irregularidad se repite con un patrón: {grupos que terminan en pausa>r:Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)} o extrasístoles cada cierto número de latidos.
- **Irregularmente irregular.** No hay patrón alguno. Casi siempre es {fibrilación auricular>cmp:cmpRitmo.1}; las otras dos opciones son el flutter con conducción variable y la {taquicardia auricular multifocal>r:Taquicardia auricular multifocal}.

La fibrilación auricular muy rápida puede **parecer regular** a simple vista. Por eso se mide, no se estima. Y al revés: una fibrilación auricular que de pronto se vuelve lenta y perfectamente regular sugiere un bloqueo completo con ritmo de escape, a menudo por digoxina.`],
['Estrecho o ancho','La división que cambia la conducta',`
Con la regularidad y la anchura del QRS puedes clasificar cualquier taquicardia en cuatro casillas, antes de saber su nombre exacto:
- **Estrecho y regular**: taquicardia sinusal, {reentrada intranodal>r:Taquicardia por reentrada intranodal}, reentrada por vía accesoria, {flutter 2:1>r:Flutter auricular} o taquicardia auricular.
- **Estrecho e irregular**: fibrilación auricular, flutter variable o taquicardia auricular multifocal.
- **Ancho y regular**: {taquicardia ventricular>r:Taquicardia ventricular monomórfica con pulso} hasta demostrar lo contrario.
- **Ancho e irregular**: fibrilación auricular con bloqueo de rama, fibrilación auricular con preexcitación o taquicardia ventricular polimórfica.

Esta misma clasificación es la que usa el algoritmo de taquicardia con pulso.^ALS Por eso conviene pensar así desde el primer día.`],
['Latidos que llegan antes o tarde','Extrasístoles, escapes y pausas',`
Un latido **prematuro** se adelanta: nace de un foco irritable. Si trae una P distinta delante y el QRS es estrecho, es {auricular>r:Extrasístoles auriculares}; si el QRS es ancho y no hay P, es {ventricular>r:Extrasístoles ventriculares}.

Un latido de **escape** llega tarde: aparece porque el marcapasos de arriba falló. Es un salvavidas, no un enemigo. Los prematuros a veces se suprimen; los escapes **nunca**.

Ante una pausa, busca primero una P escondida en la T anterior: la causa más común de una pausa es una extrasístole auricular que no condujo, y no una enfermedad del nodo sinusal.^GOL`]
]},

'pasos/paso2':{t:'La frecuencia: tres métodos y cuándo usar cada uno',s:[
['De dónde salen las reglas','Un minuto mide 300 cuadros grandes',`
A 25 milímetros por segundo, en un minuto pasan 1500 milímetros de papel, es decir, **1500 cuadritos o 300 cuadros grandes**. Si divides esa cantidad entre lo que separa dos R, obtienes cuántos latidos caben en un minuto. No hay nada más que memorizar.

- Con 4 cuadros grandes: 300 entre 4 son {75 por minuto>fc:75}.
- Con 2 cuadros grandes: {150 por minuto>fc:150}.
- Con 6 cuadros grandes: {50 por minuto>fc:50}.

Para una lectura rápida, busca una R que caiga sobre una línea gruesa y cuenta hacia la derecha: 300, 150, 100, 75, 60, 50.`],
['Cuál conviene en cada caso','Regular, rápido o irregular',`
- **Ritmo regular y lento o normal**: regla del 300.
- **Ritmo regular y rápido**: regla del 1500. A frecuencias altas, medio cuadro grande de error cambia mucho el resultado: entre 1.5 y 2 cuadros hay 50 latidos de diferencia.
- **Ritmo irregular**: cuenta los QRS en 6 segundos (30 cuadros grandes) y multiplica por 10. En un trazo de 10 segundos puedes contar todos los de la tira larga y multiplicar por 6, que es más exacto.

En los bloqueos hay **dos frecuencias** y se informan las dos: la auricular (de P a P) y la ventricular (de R a R).`],
['Qué es normal','60 a 100, con matices',`
Por convención, la frecuencia normal en reposo del adulto va de 60 a 100 por minuto. En personas sanas los valores reales son un poco más bajos: en la serie de referencia más grande, el 96 % central quedó entre 48 y 98.^MASON Un corazón a 52 en alguien sin síntomas rara vez es un problema. La guía de bradicardia define la bradicardia sinusal por debajo de 50 cuando se busca enfermedad del nodo.^BRADI

En los niños la frecuencia normal es más alta cuanto menor es la edad: 140 en un recién nacido es normal. Consulta la {tabla por edades>ir:#aprender/variantes}.`],
['Lo que la cifra ya sugiere','150, 220 menos la edad y 40',`
- **Alrededor de {150 y muy fija>fc:150}**: sospecha {flutter auricular con conducción 2:1>r:Flutter auricular}. La taquicardia sinusal sube y baja; el flutter no se mueve.
- **Por encima de 220 menos la edad**: difícilmente es sinusal en reposo.
- **Entre 150 y 250, con inicio súbito**: reentrada.
- **De 40 a 60 con QRS estrecho y sin P**: {escape de la unión>r:Ritmo de escape de la unión}.
- **De 20 a 40 con QRS ancho**: {escape ventricular>r:Ritmo idioventricular}.

La conducta no la decide el número sino la **tolerancia**. Los síntomas atribuibles directamente a la frecuencia son raros por debajo de 150 por minuto si el corazón es sano: a 120, busca la causa (fiebre, dolor, sangrado, sepsis, hipoxia) antes que un antiarrítmico.^ALS`]
]},

'pasos/paso3':{t:'El eje: hacia dónde va la mayor parte del impulso',s:[
['Qué mide','La suma de todas las direcciones',`
Durante el QRS, cada zona del ventrículo se activa en su propia dirección. El **eje eléctrico** es el resultado de sumarlas: la dirección promedio en el plano frontal. Como el ventrículo izquierdo tiene mucha más masa, el eje normal apunta hacia abajo y a la izquierda.

En el adulto, lo normal va de **−30 a +90 grados**. La desviación izquierda se considera moderada entre −30 y −45, y marcada entre −45 y −90.^SUR En los recién nacidos el eje apunta a la derecha porque el ventrículo derecho trabajó durante toda la vida fetal, y se desplaza a la izquierda en los primeros años.`],
['El método rápido','DI y aVF, con DII de árbitro',`
Mira si el QRS es más positivo o más negativo:
- {DI positiva y aVF positiva>eje:I+.aVF+}: eje normal.
- {DI positiva, aVF negativa y DII positiva>eje:I+.aVF-.II+}: entre 0 y −30, todavía normal.
- {DI positiva, aVF negativa y DII negativa>eje:I+.aVF-.II-}: desviación a la izquierda.
- {DI negativa y aVF positiva>eje:I-.aVF+}: desviación a la derecha.
- {Las dos negativas>eje:I-.aVF-}: eje extremo.

El tercer paso evita el error más común, que es llamar «desviación izquierda» a todo QRS negativo en aVF.`],
['El método preciso','Busca la derivación isoeléctrica',`
Cuando necesitas el número, busca entre las seis derivaciones del plano frontal la que tenga el QRS **más parejo**, con la parte positiva igual a la negativa. El eje es perpendicular a ella. Las parejas perpendiculares son DI con aVF, DII con aVL y DIII con aVR.

Ejemplo: si la más pareja es aVL, el eje corre sobre DII. Si DII es positiva, el eje está en +60; si es negativa, en −120.

Si casi todas son parejas, el eje es **indeterminado**. Puede verse en personas sanas y en enfermedad pulmonar; no fuerces un número.`],
['Eje a la izquierda','Antes de culpar al músculo, mira el fascículo',`
La causa más frecuente de una desviación marcada es el **bloqueo fascicular anterior izquierdo**. El impulso baja solo por el fascículo posterior y luego sube hacia la izquierda. Criterios: eje entre −45 y −90, complejo qR en aVL, rS en DII, DIII y aVF, y QRS menor de 120 milisegundos.^SUR

Otras causas: infarto de cara inferior (en vez de rS verás una onda Q), bloqueo de rama izquierda, preexcitación y estimulación desde la punta del ventrículo derecho. La hipertrofia ventricular izquierda puede acompañarlo, pero por sí sola desvía poco el eje.`],
['Eje a la derecha','Piensa en el ventrículo derecho y en el pulmón',`
En un adulto, una desviación derecha nueva merece explicación:
- **Sobrecarga del ventrículo derecho**: hipertensión pulmonar, enfermedad pulmonar crónica o tromboembolia. Se acompaña de R alta en V1 y T negativas de V1 a V4.^HAN
- **Bloqueo fascicular posterior izquierdo**: eje de +90 a +180, rS en DI y aVL, qR en DIII y aVF. Es raro aislado y solo se diagnostica después de descartar las demás causas.^SUR
- **Infarto lateral**: ondas Q en DI y aVL.
- **Brazos invertidos**: DI completamente de cabeza, incluida la P. Es la primera posibilidad que debes descartar.
- **Intoxicación por antidepresivos tricíclicos**: los últimos 40 milisegundos del QRS se van a la derecha, con una R terminal alta en aVR.

En jóvenes delgados y altos puede ser una variante normal.`],
['Para qué sirve en la práctica','Un dato que confirma o contradice',`
El eje rara vez da el diagnóstico solo, pero cambia la probabilidad de otros:
- Un **eje extremo** en una taquicardia de QRS ancho apoya el {origen ventricular>r:Taquicardia ventricular monomórfica con pulso}.
- Bloqueo de rama derecha con desviación izquierda marcada significa que dos de los tres fascículos están enfermos: **bloqueo bifascicular**. Con síncope, obliga a estudiar la conducción.^BRADI
- Un eje que **cambió** respecto a un trazo previo pesa más que un eje raro de toda la vida.`]
]},

'pasos/paso4':{t:'La onda P y el PR: aurículas y puerta de entrada',s:[
['La forma de la P','Derecha alta, izquierda ancha',`
La regla corta: la aurícula derecha crece hacia **arriba** y la izquierda hacia **lo ancho**.

- **Crecimiento auricular derecho**: P de 2.5 milímetros o más en DII, de duración normal. Se ve en enfermedad pulmonar, hipertensión pulmonar y cardiopatías congénitas.
- **Crecimiento auricular izquierdo**: P de 120 milisegundos o más, con dos jorobas separadas por 40 milisegundos o más en DII, y parte final negativa en V1 de al menos 1 milímetro por 40 milisegundos. Se ve en hipertensión, valvulopatía mitral y disfunción del ventrículo izquierdo.^HAN

Los criterios electrocardiográficos son poco sensibles; el ecocardiograma mide el tamaño real. El hallazgo en el trazo, aun con aurícula normal, habla de una **conducción auricular enferma** y anticipa fibrilación auricular.^BAY`],
['PR largo: primer grado','Un retraso, no un bloqueo',`
En el {bloqueo de primer grado>cmp:cmpPR.0} todas las P conducen, solo que tarde: PR mayor de 200 milisegundos y constante. Es común en deportistas, personas mayores y quienes toman fármacos que frenan el nodo.

Aislado y sin síntomas no necesita tratamiento. Cuando rebasa los 300 milisegundos, la aurícula puede contraerse contra una válvula cerrada y causar fatiga o intolerancia al ejercicio.^BRADI

Si además hay bloqueo de rama, el retraso puede estar por debajo del nodo: ese paciente con síncope no se va a casa sin estudio.`],
['Segundo grado: las dos formas','Aviso previo o corte súbito',`
En el segundo grado **algunas** P no conducen. La diferencia entre los dos tipos decide el pronóstico:

- {Mobitz I o Wenckebach>cmp:cmpPR.1}: el PR se alarga latido a latido hasta que una P se queda sola; el PR que sigue a la pausa es el más corto. El problema está casi siempre en el **nodo**, responde a la atropina y suele ser benigno.
- {Mobitz II>cmp:cmpPR.2}: el PR es fijo y, sin aviso, una P no conduce. El daño está **por debajo del nodo**, en el haz de His o las ramas; por eso el QRS suele ser ancho. Puede pasar a bloqueo completo sin previo aviso y es indicación de marcapasos definitivo, aun sin síntomas.^BRADI^MP

El truco para distinguirlos es comparar el PR **justo antes** y **justo después** de la pausa. Si el de después es más corto, es Wenckebach; si son iguales, es Mobitz II.

El bloqueo **2:1** (una sí y una no) no permite clasificar, porque nunca hay dos PR seguidos para comparar. Ayudan el QRS (estrecho sugiere nodo), una tira más larga y la respuesta al ejercicio.`],
['Alto grado y completo','Cuando la puerta se cierra',`
Si dos o más P seguidas no conducen pero algunas sí, se llama {bloqueo de alto grado>r:Bloqueo auriculoventricular de alto grado}. Si **ninguna** conduce, es {bloqueo completo>cmp:cmpPR.3}: las P marchan a su ritmo y los QRS al suyo, los dos regulares y sin relación.

Para confirmarlo, marca las P con una hoja y síguelas: algunas caen dentro del QRS o de la T. Comprueba que hay **más P que QRS**. Si hay más QRS que P, no es bloqueo sino disociación por un ritmo ventricular o de la unión más rápido.

La gravedad la marca el **escape**: uno estrecho a 50 nace cerca del nodo y es más estable; uno ancho a 30 nace en los ventrículos y puede detenerse en cualquier momento. La atropina rara vez ayuda en este último: prepara el marcapasos transcutáneo.^ALS`],
['PR corto','El atajo y el vecino',`
- **Preexcitación.** PR menor de 120 milisegundos, {onda delta>ir:#aprender/fundamentos/3} y QRS ancho: el impulso entra por una vía accesoria que no tiene el freno del nodo. Se llama síndrome de Wolff-Parkinson-White cuando además hay arritmias.^TSV
- **Ritmo de la unión o auricular bajo.** P negativa en DII muy cerca del QRS, sin onda delta.
- **Variante normal.** PR corto aislado, con P y QRS normales: es común y no necesita estudio si no hay síntomas.

! En la fibrilación auricular con preexcitación (muy rápida, irregular y con QRS de anchura variable) están contraindicados adenosina, betabloqueadores, diltiazem, verapamilo, digoxina y amiodarona intravenosa: pueden empujar todo el tráfico por la vía accesoria y provocar fibrilación ventricular.^FAA`]
]},

'pasos/paso5':{t:'El QRS: anchura, forma, voltaje y ondas Q',s:[
['Primero la anchura','120 milisegundos es la frontera',`
Mide el QRS más ancho que encuentres en las doce derivaciones. Si dura 120 milisegundos o más, la activación no usó por completo el sistema de conducción. Las causas caben en cinco grupos:
- Bloqueo de rama.
- Latido nacido en el ventrículo.
- Estimulación por marcapasos.
- Preexcitación.
- Trastorno de la membrana: hiperpotasemia o fármacos que bloquean el canal de sodio (tricíclicos, algunos antiarrítmicos).

Los dos últimos grupos son los que se pasan por alto, y el de los **tóxicos y el potasio** es el que mata si no se piensa.`],
['Bloqueo de rama derecha','El ventrículo derecho llega tarde',`
El ventrículo izquierdo se activa a tiempo y el derecho después, por contigüidad. Como el derecho está adelante, ese retraso se ve como una segunda onda positiva al final: {rsR′ en V1 y S ancha en V6>cmp:cmpQRS.1}. La S de DI y V6 dura más que la R o más de 40 milisegundos.^SUR

En V1 a V3 la T se invierte, y es esperado. El ST **no** debe elevarse: el bloqueo de rama derecha no esconde un infarto, así que se lee igual que siempre.

Puede existir en personas sanas. Si es nuevo y hay disnea o dolor, piensa en tromboembolia pulmonar o en un infarto anterior.`],
['Bloqueo de rama izquierda','El que complica todo lo demás',`
Aquí se pierde la activación inicial del tabique y el ventrículo izquierdo se despolariza despacio, de derecha a izquierda. {V1 queda casi todo negativo y V6 muestra una R ancha, con muesca y sin q>cmp:cmpQRS.2}.^SUR

La recuperación también cambia de orden, por lo que el ST y la T van en sentido **contrario** al QRS. Esa discordancia es normal. Lo anormal es la concordancia.

A diferencia del derecho, rara vez aparece en un corazón sano: pide ecocardiograma. Y como altera el ST, el infarto se busca con los criterios de Sgarbossa:^SGA
- ST elevado 1 milímetro o más **concordante** con un QRS positivo.
- ST deprimido 1 milímetro o más en V1, V2 o V3.
- ST elevado discordante excesivo. La versión modificada no usa 5 milímetros fijos sino la **proporción**: elevación de la cuarta parte de la S, o más.^SMI

En su validación, los criterios modificados detectaron el 80 % de las oclusiones, contra el 49 % de los originales, con especificidad del 99 %.^MEY La quinta definición universal los recoge, también para ritmos de marcapasos.^UDMI`],
['Bloqueos fasciculares','Media rama',`
La rama izquierda se divide en un fascículo anterior, delgado y frágil, y uno posterior, grueso y con doble riego. Su bloqueo **no ensancha** el QRS a 120; lo que hace es mover el {eje>ir:#aprender/pasos/2}.

- **Anterior**: eje de −45 a −90, qR en aVL, rS inferior. Frecuente.
- **Posterior**: eje de +90 a +180, rS en DI y aVL, qR en DIII y aVF. Raro.

Combinados con un bloqueo de rama derecha forman un **bifascicular**: todo el ventrículo depende de un solo cable. En un paciente con síncope, ese hallazgo justifica estudio electrofisiológico, monitoreo prolongado o marcapasos, según el caso.^BRADI`],
['Voltaje e hipertrofia','Alto no siempre es grueso',`
Para el ventrículo izquierdo se usan sobre todo tres criterios:
- **Sokolow-Lyon**: S de V1 más R de V5 o V6 de 35 milímetros o más.
- **Cornell**: R de aVL más S de V3, mayor de 28 milímetros en hombres o de 20 en mujeres.^HAN
- **Peguero-Lo Presti**: la S más profunda de cualquier derivación más la S de V4, de 28 milímetros o más en hombres o de 23 en mujeres. En su estudio original detectó el 62 % de los casos, contra el 35 % de Cornell.^PEG

Todos son específicos y **poco sensibles**: un trazo sin criterios no descarta hipertrofia. En jóvenes delgados y deportistas el voltaje aislado suele ser normal. Lo que da peso es la compañía: ST deprimido con T invertida asimétrica en DI, aVL, V5 y V6 (patrón de sobrecarga) o crecimiento auricular izquierdo.

El **ventrículo derecho** se delata con R mayor que S en V1, eje a la derecha y T negativas de V1 a V3. Una R alta en V1 tiene otras explicaciones que debes repasar siempre: infarto posterior, bloqueo de rama derecha, preexcitación y, en niños, normalidad.`],
['Ondas Q y progresión de la R','La cicatriz en el papel',`
El músculo muerto no genera voltaje: la derivación que lo mira «ve» a través de él la pared opuesta, que se aleja, y registra una Q. Es patológica si dura **40 milisegundos o más, o si su profundidad llega a la cuarta parte de la R**, en dos derivaciones contiguas.^UDMI

No toda Q es infarto. También aparecen en miocardiopatía hipertrófica (profundas y muy delgadas en las laterales), preexcitación, bloqueo de rama izquierda, amiloidosis y electrodos mal puestos. Y lo contrario también ocurre: muchos infartos no dejan Q, y algunas desaparecen con los años.

La **mala progresión de la R** (R de 3 milímetros o menos en V3) orienta a infarto anterior antiguo, pero es inespecífica. La causa más frecuente sigue siendo {V1 a V3 colocadas muy arriba>ir:#aprender/fundamentos/2}.`]
]},

'pasos/paso6':{t:'El ST y la T: lesión, isquemia e imitadores',s:[
['Medir sin equivocarse','Punto J, dos contiguas y los umbrales vigentes',`
Mide la altura del ST **en el punto J**, tomando como cero el inicio del QRS. La Quinta Definición Universal del Infarto (agosto de 2026) mantiene estos umbrales para una elevación **nueva** en dos derivaciones contiguas, en ausencia de hipertrofia ventricular izquierda y de bloqueo de rama:^UDMI
- V2 y V3, hombres menores de 40 años: **2.5 milímetros**.
- V2 y V3, hombres de 40 años o más: **2 milímetros**.
- V2 y V3, mujeres de cualquier edad: **1.5 milímetros**.
- Todas las demás derivaciones: **1 milímetro**.
- V7 a V9: 0.5 milímetros.^SCAE

V2 y V3 tienen umbral más alto porque ahí una pequeña elevación cóncava es normal, sobre todo en hombres jóvenes.

El primer electrocardiograma debe estar tomado **e interpretado en los primeros 10 minutos** del contacto médico.^SCAA Si no es diagnóstico y el dolor sigue, se repite; en la práctica, cada 15 a 30 minutos durante la primera hora: el infarto es un proceso, no una foto.`],
['La evolución del infarto','De minutos a semanas',`
Cuando se ocluye una arteria, el trazo cambia en un orden reconocible:
- **Minutos**: onda T **hiperaguda**, ancha y alta, desproporcionada para su QRS.
- **Minutos a horas**: {elevación del ST>cmp:cmpST.1}, primero recta y luego convexa, hasta fundirse con la T. Aparece el espejo.
- **Horas**: ondas Q y pérdida de la R.
- **Días**: el ST baja y la T se invierte.
- **Semanas**: el ST vuelve a la línea; la Q suele quedarse.

Una elevación que persiste semanas después, con ondas Q, sugiere un aneurisma ventricular. Comparar con trazos previos evita reactivar un código por un infarto viejo.^WAG`],
['Localizar la arteria','El mapa de las caras',`
- **Anterior** (V1 a V4): descendente anterior. Si se suman DI y aVL, la oclusión es proximal.
- **Inferior** (DII, DIII y aVF): coronaria derecha en la mayoría. La apoyan la elevación mayor en DIII que en DII y la depresión en aVL. Si DII es mayor o hay elevación en V5 y V6, piensa en la circunfleja.
- **Lateral** (DI, aVL, V5 y V6): circunfleja o diagonal.
- **Posterior**: depresión del ST de 1 milímetro o más en V1 a V3 con R dominante; se confirma en V7 a V9.^UDMI
- **Ventrículo derecho**: V4R. Con hipotensión y pulmones limpios, evita nitratos y diuréticos, y da volumen con cautela.

Repasa las paredes en el {mapa de caras>ir:#aprender/fundamentos/1}.`],
['Oclusión sin elevación clásica','Los patrones que también van a hemodinamia',`
Hasta uno de cada cuatro pacientes etiquetados «sin elevación del ST» tiene la arteria ocluida. La quinta definición reconoce patrones que obligan a pensar en oclusión aguda o inminente aunque no se cumplan los milímetros:^UDMI
- **De Winter**: depresión ascendente del ST en las precordiales que sigue hacia una T alta y simétrica. Oclusión proximal de la descendente anterior.^WIN
- **Wellens**: T bifásicas o profundamente invertidas en V2 y V3, en un paciente que **ya no tiene dolor**. Estenosis crítica de la descendente anterior; la prueba de esfuerzo está contraindicada.^WEL
- **Aslanger**: elevación solo en DIII, depresión en V4 a V6 con T positiva, y ST más alto en V1 que en V2. Infarto inferior con enfermedad de otros vasos.^ASL
- **Bandera de Sudáfrica**: elevación en DI, aVL y V2 con depresión en DIII. Primera diagonal.
- **T hiperagudas** con cambios recíprocos.
- **Bloqueo de rama izquierda o marcapasos** con {criterios de Sgarbossa>ir:#aprender/pasos/4}.

! La elevación en aVR con depresión difusa indica isquemia subendocárdica extensa. Puede ser enfermedad del tronco o de tres vasos, pero también anemia grave, choque o taquiarritmia: trata la causa y valora al paciente completo.`],
['Depresión del ST y T invertida','Isquemia y sus imitadores',`
Sugieren isquemia la depresión **horizontal o descendente** de 0.5 milímetros o más, y la inversión de la T **mayor de 1 milímetro**, nuevas y en dos derivaciones contiguas.^UDMI La depresión que sube en pendiente es menos específica, salvo en el patrón de De Winter.

La depresión no localiza la arteria: la isquemia subendocárdica se ve parecida venga de donde venga. Cuando la depresión está concentrada en V1 a V4, piensa en un infarto posterior antes que en «isquemia anterior».

Otras causas de T invertida: tromboembolia pulmonar (V1 a V4, a menudo también en DIII),^TEPE sobrecarga ventricular, miocarditis, hemorragia subaracnoidea (gigantes, con QT largo), miocardiopatía apical y el patrón juvenil persistente.`],
['Cuando el ST sube y no es infarto','Pericarditis, repolarización precoz y compañía',`
- {Pericarditis>cmp:cmpST.2}: elevación cóncava y **difusa**, sin territorio, con PR deprimido.^PERI En aVR, todo al revés. El ST rara vez pasa de 5 milímetros y no hay espejo fuera de aVR y V1.
- **Repolarización precoz**: muesca o empastamiento al final del QRS con ST cóncavo, en jóvenes sin dolor. La altura del ST en V6 es menor de la cuarta parte de la T.^MAC
- **Hipertrofia ventricular izquierda**: elevación en V1 a V3 proporcional a una S muy profunda.
- **Bloqueo de rama izquierda**: elevación discordante esperada.
- **Patrón de Brugada tipo 1**: en V1 y V2, descenso en rampa desde un punto J alto hacia una T negativa. La fiebre lo desenmascara.^TV
- {Hiperpotasemia>cmp:cmpST.3}, hipotermia y hemorragia intracraneal.

Ningún patrón es infalible. Con dolor compatible y duda razonable, el camino seguro es repetir el trazo, comparar, hacer un ecocardiograma y pedir opinión, no esperar a la troponina.`],
['Lo nuevo de 2026','Infarto primario, secundario y por procedimiento',`
La quinta definición abandona los números del 1 al 5. Ahora se habla de infarto **primario** (por un problema agudo de la coronaria: trombosis, disección, embolia o espasmo), **secundario** (otro trastorno agudo desequilibra el aporte y la demanda de oxígeno) y **relacionado con un procedimiento**.^UDMI

En el trazo hay una pista útil: el primario tiende a dar cambios **regionales**, con espejo; el secundario, cambios **globales**. Si los cambios no desaparecen al corregir la causa (la anemia, la taquicardia, la hipotensión), reconsidera el diagnóstico.

La troponina elevada sin síntomas ni cambios isquémicos se llama **daño miocárdico**, no infarto.`]
]},

'pasos/paso7':{t:'El QT: el intervalo que se olvida',s:[
['Por qué importa','Una recuperación lenta es peligrosa',`
El QT mide cuánto tardan los ventrículos en activarse y recuperarse. Si la recuperación se alarga, algunas células quedan vulnerables cuando otras ya están listas, y un latido prematuro puede desencadenar una {torsade de pointes>r:Torsade de pointes}: una taquicardia ventricular que gira sobre la línea de base y puede terminar en fibrilación ventricular.

Es un riesgo que el médico **provoca** con frecuencia: la combinación de un antibiótico, un antiemético y un potasio bajo basta. Medirlo antes de recetar toma diez segundos.`],
['Medirlo bien','Dónde termina la T',`
Usa DII o V5. Mide del inicio del QRS al **final de la T**, y promedia varios latidos. Si el final no es claro, traza una tangente por la parte más inclinada de la rama que baja: donde cruza la línea de base, termina.

Si hay una onda U separada, no la incluyas. Si se encima con la T, mide en aVR o aVL, donde la U casi no se ve.^RAU

En la fibrilación auricular promedia el QT de varios latidos, porque cambia con cada R–R. Con un QRS ancho el QT se alarga sin que la recuperación esté enferma: en ese caso se valora el intervalo JT, es decir, el QT menos el QRS.`],
['Corregirlo','Bazett es la más usada, no la mejor',`
Cuando el corazón va rápido, el QT se acorta. Para comparar se calcula cuánto mediría a 60 por minuto:
- **Bazett**: QT entre la raíz cuadrada del R–R. Es la de la mayoría de los estudios, pero **exagera** con frecuencias altas y se queda corta con las bajas.
- **Fridericia**: QT entre la raíz cúbica del R–R. Más confiable fuera de 60 a 100 por minuto.

Compruébalo en la calculadora: un {QT de 340 a 110 por minuto>qt:340.110.h} parece largo con Bazett y es normal con Fridericia. En cambio, un {QT de 520 a 60 por minuto>qt:520.60.m} es largo con cualquiera.

La regla de «menos de la mitad del R–R» sirve para una mirada rápida entre 60 y 100 por minuto, no para decidir un fármaco.`],
['Los límites','450, 460, 480 y 500',`
- Prolongado: **450 milisegundos o más en hombres y 460 o más en mujeres**.^RAU
- **480 o más** en trazos repetidos, sin causa secundaria: criterio diagnóstico de síndrome de QT largo congénito.^TV
- **500 o más**, o un aumento de 60 respecto al previo tras iniciar un fármaco: suspéndelo, corrige electrolitos y monitoriza.^DREW
- Corto: por debajo de 360 se vigila; con **320 o menos** se debe considerar el síndrome de QT corto aunque no haya otros datos.^TV

El riesgo crece de forma continua: no hay un número mágico que separe lo seguro de lo peligroso.`],
['QT largo adquirido','Fármacos, electrolitos y algo más',`
Revisa la lista en todo paciente hospitalizado:
- **Antiarrítmicos**: amiodarona, sotalol, procainamida.
- **Antibióticos y antimicóticos**: macrólidos, quinolonas, azoles.
- **Psiquiátricos**: haloperidol, quetiapina, citalopram, tricíclicos.
- **Antieméticos**: ondansetrón, metoclopramida, droperidol.
- **Otros**: metadona, cloroquina, hidroxicloroquina.

El riesgo se acumula: sexo femenino, edad avanzada, bradicardia, insuficiencia cardiaca, potasio o magnesio bajos y **dos fármacos a la vez**.^DREW

Ante una torsade: sulfato de magnesio intravenoso, potasio en el límite alto de lo normal, suspender el fármaco y aumentar la frecuencia con estimulación o isoproterenol si depende de pausas. Sin pulso, desfibrila.^ALS`],
['Qué parte se alargó','El mismo número, distinta causa',`
Mira **dónde** está el tiempo de más:
- ST largo y T normal: {hipocalcemia>ir:#aprender/fundamentos/4}.
- T ancha, con muescas o de base amplia: fármacos o síndrome congénito.
- T plana con U grande: hipopotasemia.
- T gigante e invertida: hemorragia intracraneal, isquemia o síndrome de takotsubo.

Y al revés, un QT corto con ST casi ausente orienta a hipercalcemia; con ST «en cubeta», a digoxina.`]
]},

'pasos/resumen':{t:'De los siete pasos a una interpretación',s:[
['Cómo redactar el informe','Una frase que otro pueda usar',`
El resultado de los siete pasos es una frase ordenada, no una lista de medidas: **ritmo, frecuencia, eje, intervalos, hallazgos y conclusión**.

Ejemplo: «Ritmo sinusal a 62 por minuto, eje a +60 grados, PR de 160, QRS de 90 y QT corregido de 410 milisegundos. Elevación del ST de 2 milímetros en DII, DIII y aVF, mayor en DIII, con depresión en DI y aVL. Compatible con infarto agudo de cara inferior por probable oclusión de la coronaria derecha. Se solicita V4R».

Describe primero lo que ves y después lo que piensas. Quien te sigue en la guardia puede no estar de acuerdo con tu conclusión, pero necesita tus datos.`],
['El orden protege','El segundo hallazgo también cuenta',`
Cuando algo llama mucho la atención, el ojo deja de buscar. Es el error de **búsqueda satisfecha**: ves la fibrilación auricular y no notas la T picuda; ves el bloqueo de rama y no mides el QT.

Recorrer siempre los siete pasos evita ese sesgo. En una urgencia extrema el orden se invierte: primero reconoce si hay un ritmo de paro o una elevación del ST, actúa, y **después** completa la lectura.`],
['El informe automático','Ayuda, pero no decide',`
Los equipos miden intervalos con buena precisión, pero se equivocan en los ritmos, en especial con fibrilación auricular, marcapasos y artefactos. Sus interpretaciones deben ser revisadas por un médico.^KLI

Úsalo como segunda opinión: lee tú primero, luego compara. Si no coinciden, vuelve al trazo. Un «electrocardiograma normal» impreso por la máquina no descarta una oclusión en un paciente con dolor.`],
['El paciente manda','Contexto, comparación y repetición',`
Tres costumbres valen más que cualquier criterio:
- **Contexto**: una T invertida en V1 a V3 no significa lo mismo en una niña de 8 años que en un hombre de 60 con dolor.
- **Comparación**: lo nuevo pesa más que lo raro.
- **Repetición**: ante un dolor que continúa, un segundo trazo a los 15 minutos detecta lo que el primero todavía no mostraba.

Ahora practica: los {casos de lectura>ir:#aprender/casos/lectura/0} aplican estos siete pasos con pacientes completos.`]
]}
});
