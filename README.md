# EKG

Versión 3.2.2: https://enriquezge49-wed.github.io/Ekg/

Aplicación para aprender a leer el electrocardiograma y practicar con un monitor de signos vitales interactivo. Funciona sin internet y se instala desde el navegador.

Realizado por Dr. Genaro Chicatti Enríquez, Médico Interno de Pregrado (IESIT). Colaborador: Dr. Juvenal Rasgado Gurrion.

EKG es una herramienta educativa. Su contenido apoya el estudio, pero no reemplaza la valoración de un médico, el juicio clínico ni los protocolos de tu hospital. Ante cualquier decisión sobre un paciente, consulta a un profesional de la salud.

## Prototipo 1

- Bienvenida, inicio con dos tarjetas y las siete secciones de «Aprender a leer» vacías.
- Monitor con cuatro canales, desfibrilador, marcapasos, medicamentos, escenarios, teclado de 36 ritmos, ventana de 12 derivaciones, hoja de código y panel de instructor oculto (mantén presionado el reloj 2 segundos).
- Las curvas del monitor son una demostración de ritmo sinusal; los trazos reales llegan en el prototipo 2.

## Prototipo 2, parte 1

- Instructivo del monitor (desde el inicio y desde Ayuda).
- Los 36 ritmos con trazo real del motor de GCHE2, signos vitales propios, pulso y presión coherentes con cada latido, frecuencia calculada del trazo y capnografía.
- Cambio de derivación, ventana real de 12 derivaciones, ritmo al azar con el nombre oculto, sonido (pitido y alarmas) y alarmas que se silencian 2 minutos.

## Prototipo 2, parte 2

- Respuesta del paciente en modo de libro o realista: desfibrilación, cardioversión sincronizada, medicamentos con dosis (guías 2025 de la Asociación Americana del Corazón), marcapasos transcutáneo con espigas y captura, y compresiones con artefacto y capnografía.
- Desfibrilador automático con avisos hablados.
- Nueve escenarios con presentación narrada, evolución, lista de cotejo, errores y puntaje en la hoja de código.
- Pestañita de nueva actualización.

## Versión 1.0

- Aprender a leer completo: fundamentos (papel, 12 derivaciones, ondas), lectura en 7 pasos con comparadores y calculadoras, atlas de los 36 ritmos con fichas, 10 casos de lectura y 20 casos de guardia.
- Práctica: rápida, examen, contrarreloj, guardia nocturna y tarjetas de repaso.
- Mi progreso con racha, aciertos por grupo, escenarios y respaldo en archivo.
- Panel de instructor con línea de tiempo y cambio gradual; desde el atlas se abre cualquier ritmo en el monitor.

## Versión 3.2.2

- Revisión médica de los cuestionarios: 33 preguntas de `v21-preguntas.js` con texto, opciones o fuente corregidos. El orden y el número de preguntas (397) no cambian.
- Referencias nuevas en `v16-libro.js`: `POS`, `GIN`, `OSB`, `OND`, `KUK`, `RIVH` y `JWS`.
- Lecciones ajustadas para que digan lo mismo: P retrógrada a más de 90 milisegundos del inicio del QRS (`v16-atlas.js`, `aprender.js`), atropina en el corazón trasplantado y modo AAI (`v16-otros.js`).

## Versión 3.2.1

- Gluconato de calcio: la repetición se cuenta de 5 a 10 minutos después de terminar la dosis (`monitor.js`, `v16-fundamentos.js`). Referencia nueva `MHRA`.

## Versión 3.2

- Diseño del inicio en lecciones, casos y cuestionarios (`v32.js`, `v32.css`, `img/v32`). Solo cambia la presentación: `v32.js` pone la clase `d32` en las secciones de `ICO` y decora lo que cada pantalla ya dibuja (portada `.po32` sobre `.pg-head`, `.sec-head` o `.step-head`; barra `.av32`; íconos `.i32`). Los estilos cuelgan de `.d32`, así que el monitor, el inicio y las secciones de Consultar no cambian.
- `dia.webp` y `noche.webp` son capturas del paisaje de `cielo.js`; la portada usa una u otra según el modo claro u oscuro.
- Un observador vuelve a aplicar la portada cuando un caso o un cuestionario se redibuja solo.

## Versión 3.1.1

- Los 22 textos del corazón en grande (`VISTAS` en `v31.js`) llevan un quinto dato: las claves de `LIBRO.REF` que los respaldan. `fuente()` las muestra como cita corta con enlace.
- Precisados: vías internodales, nodo auriculoventricular y arteria coronaria derecha.
- `LIBRO.REF` admite una dirección `https:` completa cuando la fuente no tiene identificador digital (DOI). Grupo nuevo «Corazón en grande» y guía de hiperpotasemia de la Asociación Renal del Reino Unido (`UKKA`).
- Gluconato de calcio del adulto en hiperpotasemia: 30 mililitros al 10 % en 10 minutos en `monitor.js`, `leccion.js`, `casos-guardia.js`, `motor.js` y `fichas.js` (esta decía de 10 a 30 mililitros en 2 a 5 minutos).

## Versión 3.1

- Corazón anatómico en tercera dimensión en Aprender (`v31.js`, `v31.css`, `cor31-datos.js`): `img/v31/corazon.webp` y `corazon-m.webp` traen 20 cuadros de un latido (5 por 4) y el impulso eléctrico se dibuja encima. Al tocarlo se abre en grande (`V31.grande`) con dos vistas: Conducción y Anatomía. Sustituye al corazón de `v16.js`.
- Menú, panel del día y barra superior de cristal.
- Íconos en tercera dimensión en las tarjetas de Aprender (`V31.icono`) y en los encabezados de cada sección (`IMG3` en `v15.js`; los dibujos de `ART` quedan como respaldo).
- `cor31-datos.js` y `v31.js` se cargan antes de `v16.js`, que los usa. `route()` espera a que carguen todos los archivos; antes, al recargar en Aprender, fallaba un primer dibujo sin que se notara.

## Versión 3.0

- Diseño nuevo con paisaje según la hora y el clima (`cielo.js`, `cielo-datos.js`), Personalizar, menú, panel del día y seis botones animados (`v30.js`, `v30.css`, `img/v30`). Aprender en tres grupos.

## Versión 2.3.2

- Corrección: la app se quedaba en la pantalla de arranque si la letra de Google Fonts no respondía. La letra Inter ahora está en `fuentes/` y se guarda con la copia sin internet.
- La copia sin internet también se guarda en Cloudflare, que redirige `index.html` a `/`.

## Versión 2.3.1

- Regresa al inicio (`v16.js`, fila `.links`) el botón a `#ayuda`, «Cómo usar la app y sugerencias», que se perdió al rehacer el inicio en la 2.2.

## Versión 2.3

- Sugerencias (`v23.js`, `v23.css`): apartado dentro de Ayuda (`#ayuda`; `#ayuda/sugerencias` baja directo a él) con tipo (error médico, falla de la app, idea nueva u otro), sección y detalle, calificación de 1 a 5 estrellas, mensaje de hasta 1500 caracteres y nombre o correo opcional.
- El envío no usa servidor: arma un enlace `mailto:` a gechien.2026@gmail.com con asunto y cuerpo ya escritos, y se abre la app de correo del usuario. Se agregan la versión, el sistema, si está instalada, el tamaño de pantalla y el modo claro u oscuro. Si no hay app de correo, la confirmación permite copiar el texto.
- El borrador se guarda en el dispositivo (`ekg_sugBorrador`) y se borra al enviar. `ekg_sugEnviadas` cuenta los envíos.
- En el monitor, la ventana Ayuda tiene «Enviar sugerencia»: abre el formulario en una hoja con la sección «Monitor» o «Monitor: escenarios» y el nombre del escenario (o «Caso aleatorio», sin revelar el diagnóstico).

## Versión 2.1

- Cuestionarios por tema (`v21.js`, `v21-preguntas.js`): 21 temas (5 de fundamentos, 7 pasos, 6 grupos del atlas, variantes, marcapasos y algoritmos) con 397 preguntas. Salen 10 al azar, primero las no vistas o más falladas; calificación y explicación con fuente (`LIBRO.REF`) al final. Ruta `#aprender/cuestionario/<tema>`; lista en `#aprender/cuestionarios`. Tarjeta al final de cada tema (`insertaTarjeta`). Cada pregunta es `[pregunta, correcta, distractor ×3, explicación, referencia]`; su identificador es `tema-número`, así que no hay que cambiar el orden.
- Las preguntas falladas entran al Repaso de mis errores con la clave `q:<tema-número>` (`v16-extra.js`, `REP`); se contestan en `#aprender/cuestionario/repaso`.
- Examen general (`#aprender/examen`): 20, 40 o 60 preguntas repartidas entre todos los temas, un minuto por pregunta, sin pistas, calificación por sección.
- Glosario (`v21-glosario.js`, 141 términos, `#aprender/glosario/<término>`). En las lecturas, los términos se subrayan con puntos y abren su definición (`liga`, lista de exclusión `NO_LIGAR`). También aparece en el buscador general (grupo «Glosario»).
- Mi avance (`#avance`, tarjeta en el inicio): lecturas, cuestionarios, ritmos, escenarios, constancia, puntos débiles y exámenes.
- Tamaño de letra (`ekg_letra`): `zoom` de 1.1 o 1.22 sobre `#app`, salvo en el monitor.
- Comparador: `#aprender/comparar/<A>/<B>`, botón en cada ficha, barrido sincronizado y tabla de diferencias medidas con el motor (`mide`).
- Monitor: modo examen (`ekg_monExamen`, `S.examen`): sin avisos de la enfermera (salvo el resultado de revisar el pulso), sin recordatorios, sin dosis sugeridas (también desde el panel de órdenes) ni pistas; la hoja de código oculta el puntaje hasta terminar. Resultados en `ekg_monExamRes`.
- Repaso del escenario (`wRepaso`): línea de tiempo (ritmo, compresiones, descargas, fármacos, vía aérea, errores) y lista del algoritmo con la hora en que se cumplió cada punto (se vuelve a evaluar con el registro recortado). Puntaje = lista del algoritmo − 5 por error − tiempo y orden (adrenalina antes de la segunda descarga, antiarrítmico antes de la tercera, adrenalina tardía en ritmo no desfibrilable, intervalos de adrenalina y fracción de compresiones; máximo −30).
- Cobro (aún sin bloquear): `QTEMAS[].gratis` marca los temas gratis (hasta Derivaciones); `V21.COBRO` marca examen y estadísticas completas como de pago.

## Versión 2.0.1

- Cotejo de dosis de los 18 escenarios anteriores del monitor (guías 2025 de la Asociación Americana del Corazón, adulto y pediátrico; hiperpotasemia de la Asociación Renal del Reino Unido 2023).
- Gluconato de calcio: 30 mililitros al 10 % en 5 a 10 minutos (`DS.calcio`); el texto aclara la equivalencia con el cloruro. También en Aprender (`leccion.js`, `motor.js`, `casos-guardia.js`).
- Dosis propias del escenario en `E.dosis`, que `doseInfo` mezcla con `DS`: bicarbonato de 1 a 2 miliequivalentes por kilogramo en tricíclicos (`tca`) y heparina de 80 unidades por kilogramo en tromboembolia (`tep_m`).
- Alteplasa: sugerida de 50 miligramos sin pulso y de 100 con pulso (`doseInfo`, `fibrino`).
- Amiodarona pediátrica: dosis siguientes del paro con tope de 150 miligramos; con pulso, tope de 300 por dosis.
- Atropina del adulto: 1 miligramo (0.5 cuenta como baja); la bradicardia paradójica solo aparece por debajo de 0.5 miligramos (0.1 en el niño).

## Versión 2.0

- Rendimiento: la red de fondo se dibuja a resolución normal, a unos 22 cuadros por segundo y con las líneas agrupadas; el monitor dibuja en barrido (solo la franja nueva de cada canal) y sus ventanas ya no usan desenfoque de fondo. En pruebas con celular simulado, el trabajo de la página bajó de 338 a 105 milisegundos por segundo en el inicio, de 246 a 134 en Fundamentos y de 497 a 126 en el monitor.
- Botón Atrás grande, fijo arriba y con historial real (`v20.js`, `Atras`). En el monitor, las ventanas que abren otras tienen Atrás; la X las cierra todas (`navW`, `atrasW`).
- Escenarios: el caso espera a «Iniciar el caso» (`S.espera`); el cronómetro, la evolución y los eventos programados no corren hasta entonces.
- Panel de instructor: los cambios se juntan (`IP`) y se aplican con «Aplicar cambios» tras una cuenta de 3 segundos visible en el monitor (`cuenta3`). La línea de tiempo sigue aparte.
- Guía de órdenes al equipo (`GUIA_ORD`): en el botón ? del panel de órdenes, en Ayuda del monitor y como sección del instructivo.
- Caras del corazón en la ficha del atlas y en el ritmo del día (`Caras`), con dónde se reconoce mejor cada ritmo.
- Etiquetas de «Toca…» que se quitan al usarlas (`Pistas`, clave `ekg_pistas`) y aviso de «Desliza para ver más» las primeras dos veces por pantalla (`Desliza`, clave `ekg_deslizar`).
- Página «Cómo usar EKG» (`#ayuda`).

## Versión 1.9

- El escáner para practicar se retira por ahora; regresará en una actualización. Su código completo quedó en la rama `escaner-guardado` (versión 1.8). Para reactivarlo: traer de esa rama `esc-vision.js`, `esc-trabajo.js`, `esc-reglas.js`, `escaner.js`, `escaner.css` y `ejemplos/`, volver a enlazarlos en `index.html` y en la lista de `sw.js`. El inicio, la navegación y el buscador los detectan solos (`typeof Escaner`).
- Al actualizar se borra lo que el escáner había guardado en el dispositivo (claves `ekg_esc_` y la base `ekg_escaner`), una sola vez (`ekg_esc_limpio`).
- La aplicación ya no usa la cámara.

## Versión 1.8 (escáner retirado en la 1.9)

- Escáner para practicar (`#escanear`), tercer botón del inicio. Herramienta de estudio: no da indicaciones de tratamiento ni sirve para decidir la atención de un paciente.
- Cámara dentro de la aplicación con guía en vivo (orillas de la hoja, luz, distancia) y disparo automático; si el dispositivo no lo permite, usa la cámara del sistema. También acepta fotos de la galería, arrastrar y pegar.
- `esc-vision.js`: esquinas con bordes verificados, enderezado por perspectiva y por la inclinación de la propia cuadrícula (corrige hojas torcidas o curvas), tamaño de la cuadrícula, renglones, latidos y frecuencia. Sin bibliotecas externas. `esc-trabajo.js` lo corre en un hilo aparte.
- `esc-reglas.js`: criterios y bibliografía. `Reglas.interpreta(respuestas)` solo aplica criterios publicados a lo que contestó el estudiante.
- `escaner.js` y `escaner.css`: pantallas, historial (IndexedDB `ekg_escaner`; claves `ekg_esc_modo`, `ekg_esc_hist`, `ekg_esc_auto`, `ekg_esc_hechos`) y ocho ejemplos simulados en `ejemplos/`.
- Privacidad: la foto no sale del dispositivo; el encabezado se tapa y se recorta antes de guardar; cada usuario elige guardar, preguntar o no guardar.
- Solo criterios para adultos.

## Versión 1.7

- Órdenes al equipo en un panel junto al trazo (abajo en el celular vertical), por grupos: código, vía aérea, descarga, fármacos y estudios. Muestra la dosis, lo que está en curso y lo que ya está activo.
- Medicamentos y procedimientos con tiempo: la enfermera avisa al empezar y al terminar, desde el panel o desde los botones de siempre. Se apaga en Ajustes.
- Evolución: la enfermera dice si el paciente mejora, sigue igual o empeora. Los casos nuevos tienen una gravedad que baja con el tratamiento correcto y sube sin él.
- Caso aleatorio: diagnóstico oculto, 20 minutos, edad y signos variables, sin repetir casos hasta agotarlos. Si se acaba el tiempo, el paciente fallece; al final muestra el diagnóstico y lo que faltó.
- 12 casos nuevos (30 en total): choque anafiláctico, neumotórax a tensión, edema agudo pulmonar hipertensivo, choque séptico, opioides, hipopotasemia grave, Mobitz II con síncope, fibrilación auricular inestable, choque hemorrágico, hipotermia grave, niña en paro por ahogamiento y lactante con choque por diarrea.
- Bloqueos auriculoventriculares variables en el monitor (`RVAR` en `ritmos.js`); el atlas y la práctica conservan sus trazos fijos.
- Medicamentos y procedimientos nuevos: adrenalina intramuscular, furosemida, nitroglicerina y cloruro de potasio en infusión, concentrado eritrocitario, antibiótico, descompresión con aguja, recalentamiento y presión positiva no invasiva.
- Corrección: cardioversión con al menos 200 joules en la fibrilación auricular preexcitada.

## Versión 1.6

- Inicio: panel del clima (Open-Meteo y BigDataCloud; ubicación del dispositivo o ciudad elegida) y frase del día; ritmo del día a todo lo ancho; nombre del estudiante en el saludo.
- Aprender: corazón anatómico con el sistema de conducción y 60 lecturas con bibliografía citada, términos que iluminan el dibujo y dibujos a la derecha. Criterios según la Quinta Definición Universal del Infarto.
- Buscador general (lupa, tecla «/» o Control+K), compás para medir (también en el monitor), repaso con días espaciados, favoritos y notas.
- Esta semana: 12 casos clínicos exclusivos y reto semanal con medalla. Cambia cada lunes; la semana 0 es el 7 de diciembre de 2026.
- Sin internet: la aplicación abre siempre con la copia guardada y completa de una misma versión. Para publicar cambios hay que subir el número de `CACHE` en `sw.js`; si no, los dispositivos no los descargan.

## Versión 1.5

- Nuevo logo: búho con el trazo del electrocardiograma en el pecho, dibujado con código en la barra y como ícono de la aplicación instalada y de la Play Store (icons/v4; el de la tienda es `icons/v4/play-512.png`).
- Inicio: panel azul oscuro (igual en modo claro y oscuro) con un corazón que late sincronizado con un trazo brillante a 70 por minuto; subtítulo «Aprende, practica y cuida el corazón».
- Ilustraciones animadas en las tarjetas de Aprender (birrete y trazo) y Monitor (monitor con desfibrilador).
- Frase del día junto al ritmo del día: 30 frases que cambian solas cada día; al tocarla sale otra.
- Una ilustración distinta en cada pantalla: sistema de conducción (Aprender), torso con los 10 electrodos (Instructivo), libro (Atlas), expediente (Casos), hospital de noche (Casos de guardia), cronómetro (Práctica), trazo que se vuelve barras (Mi progreso), lupa sobre dos trazos (Comparador), vara de Asclepio (Bibliografía), tacha que se vuelve palomita (Repaso de errores), diagrama de flujo (Algoritmos), libreta (Guía de bolsillo), dos corazones (Variantes normales), generador y espigas (Marcapasos), corazón con engrane (Ajustes del monitor) y trofeo (pantallas vacías).
- En modo ahorro y con movimiento reducido las ilustraciones se quedan quietas.

## Versión 1.4

- Vidrio vivo en las dos tarjetas grandes del inicio: reflejo de luz que sigue al dedo o al cursor, borde iluminado e inclinación ligera; se desvanece al soltar. El vidrio se queda siempre; el modo ahorro solo apaga el fondo animado.
- Regresa el ícono azul original de la aplicación instalada y de la Play Store (icons/v3). El logotipo dentro de la app no cambia.
- Repaso de mis errores (los ritmos fallados vuelven hasta dominarlos) y medallas y logros en Mi progreso.
- Algoritmos de urgencia con cronómetro: paro, bradicardia, taquicardia y taquicardia de QRS ancho (algoritmo de Brugada), enlazados al monitor.
- Guía de bolsillo, variantes normales (atleta, repolarización precoz, niño por edades) y marcapasos definitivo con fallas de captura, detección y sobredetección (también en el teclado del monitor).
- 10 casos de lectura y 10 casos de guardia nuevos.
- Monitor: escenarios de taponamiento cardiaco (pericardiocentesis), tromboembolia pulmonar de alto riesgo, intoxicación por antidepresivos tricíclicos y fibrilación auricular preexcitada; métricas de calidad de la reanimación en la hoja de código.

## Versión 1.3

- Inicio: al tocar Comenzar, las letras forman un corazón que late dos veces, un trazo de monitor cruza la pantalla y todo estalla en luz. El aviso de uso educativo aparece cada vez que se abre la app, con «No volver a mostrar».
- Fundamentos: las 12 derivaciones con «Mostrar todas las caras», corazón con caras de colores, arterias e imagen en espejo; ondas e intervalos con cómo medir, alteraciones, perlas y tabla de valores normales; nuevas pestañas de Colocación de electrodos (torso interactivo, colores americanos y europeos, derechas y posteriores, monitor de 3 y 5, errores de colocación) y Electrolitos en vivo.
- Calibrador digital al ampliar cualquier trazo.
- Casos clínicos con el contexto ilustrado y animado arriba y el electrocardiograma abajo (casos de lectura, de guardia y examen tipo ENARM).
- Atlas: regresar a la ficha desde el monitor sin salir de la pantalla completa y lectura guiada en 7 pasos. Comparador de ritmos.
- Monitor: 12 derivaciones como electrocardiógrafo real (datos, mediciones, ejes e interpretación sin confirmar); botón Instructor visible y panel que se cierra con Volver, X, tocando fuera o con el botón atrás; panel «Código y equipo» con órdenes al equipo (circuito cerrado) y suspender maniobras.
- Urgencia real: enfermera y familiar que presionan con voz, deterioro si no actúas, desenlace (estabilizado o fallecido) y modo tranquilo en Ajustes. Sonido de ambiente de hospital opcional.
- Animaciones: «¡Todos fuera!», brazalete de presión, compresiones con indicador de calidad y cansancio, y procedimientos (jeringa, oxígeno, bolsa, intubación).

## Versión 1.2

- Ícono nuevo (monitor con trazo y corazón) en icons/v2; el manifiesto tiene identificador fijo para que Android actualice el ícono de la app instalada.
- Multimedia del caso: imagen con la escena en vivo y hallazgos, auscultación sintetizada del corazón y los pulmones, y video animado de la llegada del paciente con subtítulos y narración.
- Escenarios de infarto con elevación del ST anterior e inferior con extensión al ventrículo derecho; derivaciones derechas; ticagrelor, clopidogrel y nitroglicerina.
- Compartir el electrocardiograma de 12 derivaciones como imagen.
- Recorrido guiado en el monitor y en Aprender.
- Monitor en celular vertical con canales fijos arriba.
- Modo ahorro (automático en equipos con poca memoria).
- Al iniciar un escenario se apagan marcapasos, sincronización y compresiones del caso anterior.
- Unidades escritas completas en las lecciones y en las dosis.

## Versión 1.1

- Nuevo nombre: EKG. Bienvenida con un corazón de partículas que late, un trazo que lo atraviesa y forma las letras; las letras laten con su monitor y reaccionan al tocarlas.
- Vidrio, auroras y red de estrellas de fondo que se pausan al tocar, deslizar o abrir ventanas.
- Aviso de uso educativo (bienvenida, inicio, créditos y ventana para aceptar la primera vez).
- Medicamentos con dosis sugerida y cantidad libre; en modo realista la respuesta depende de la dosis (baja sin efecto, alta con efectos adversos).
- Desfibrilador animado con sonidos, marcas de sincronización sobre la onda R y artefacto de descarga en el trazo.
- Bomba de infusión de tres canales con dosis calculada, gotas, volumen y alarmas; el paciente responde a la dosis.
- Metrónomo a 110 por minuto, aviso de cambio de compresor, cronómetro de adrenalina.
- Vía aérea con intubación confirmada por capnografía (posible intubación esofágica en modo realista), laboratorios y causas reversibles con pistas.
- Tres escenarios pediátricos con dosis y energías por peso (guías 2025 de soporte vital avanzado pediátrico).
- Gráfica de evolución al terminar el escenario y hoja de código en PDF.
- Ritmo del día con racha.

Archivos: `app.js` (inicio y navegación), `ilustra.js` (ilustración animada de los casos), `v13.css` (estilos de la versión 1.3), `monitor.js` y `ritmos.js` (monitor), `motor.js` (motor de trazos de GCHE2), `trazo.js` (trazos en papel), `leccion.js` (fundamentos, 7 pasos y casos de lectura), `fichas.js` y `casos-guardia.js` (contenido de GCHE2), `aprender.js` (atlas, casos, práctica, progreso y bibliografía), `v14-datos.js` (trazos nuevos, marcapasos definitivo y casos de lectura nuevos), `v14-guardia.js` (casos de guardia nuevos), `v14.js` y `v14.css` (secciones de la versión 1.4), `v15.js` y `v15.css` (logo, ilustraciones y frases de la versión 1.5), `v16.js` y `v16.css` (inicio y Aprender), `v16-libro.js` (motor de lectura y referencias), `v16-fundamentos.js`, `v16-pasos.js`, `v16-atlas.js` y `v16-otros.js` (lecturas), `v16-compas.js` (compás), `v16-casos.js` (casos de la semana), `v16-extra.js` y `v16-extra.css` (repaso, favoritos, notas, semana, reto y buscador), `v17.css` (panel de órdenes y caso aleatorio; su código está en `monitor.js`), `v20.js` y `v20.css` (Atrás, pistas, ayuda), `v21.js`, `v21.css`, `v21-preguntas.js` y `v21-glosario.js` (cuestionarios, examen, glosario, Mi avance, letra y comparador), `sw.js` (funcionamiento sin internet).
