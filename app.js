/* EKG · versión 2.0
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={
  get(k,d){try{const v=localStorage.getItem('ekg_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('ekg_'+k,JSON.stringify(v))}catch(e){}}
};
const VERSION='Versión 2.1';
const AVISO='EKG es una herramienta educativa. Su contenido apoya el estudio, pero no reemplaza la valoración de un médico, el juicio clínico ni los protocolos de tu hospital. Ante cualquier decisión sobre un paciente, consulta a un profesional de la salud.';
/* Versión 1.9: el escáner se retiró. Mientras no regrese, se borra lo que haya guardado en el dispositivo (claves ekg_esc_ y base ekg_escaner). */
setTimeout(()=>{if(typeof Escaner!=='undefined')return;try{if(localStorage.getItem('ekg_esc_limpio'))return;Object.keys(localStorage).filter(k=>k.startsWith('ekg_esc_')).forEach(k=>localStorage.removeItem(k));if(window.indexedDB)indexedDB.deleteDatabase('ekg_escaner');localStorage.setItem('ekg_esc_limpio','1')}catch(e){}},0);
const VISITANTE_PREVIO=(()=>{try{return localStorage.getItem('ekg_theme')!==null}catch(e){return false}})();
/* Novedades: la primera es la versión actual. Se muestran en la pestañita de «Nueva actualización». */
const NOVEDADES=[
['Versión 2.1',['Cuestionario al final de cada tema de Aprender: 10 preguntas al azar de un banco de casi 400, con la explicación y la fuente de cada respuesta al final. Lo que falles pasa a tu Repaso de mis errores.','Examen general: preguntas de todos los temas, con un minuto por pregunta y sin pistas. Al final, tu calificación por sección.','Monitor en modo examen: el escenario sin ayudas (la enfermera no avisa, no hay dosis sugeridas ni pistas) y el puntaje al terminar. Actívalo arriba de la lista de escenarios.','Repaso del escenario: una línea de tiempo con tus descargas, fármacos y compresiones, contra el algoritmo, con un puntaje de 0 a 100 según el tiempo y el orden.','Mi avance, en el inicio: lecturas, cuestionarios, ritmos, escenarios, tu constancia y lo que más te cuesta.','Glosario con buscador: 141 términos. En las lecturas, las palabras subrayadas con puntos te dicen qué significan al tocarlas.','Comparador de ritmos: desde cualquier ficha del atlas, con los dos trazos sincronizados y sus diferencias medidas.','Tamaño de letra: normal, grande o muy grande, desde el inicio.']],
 ['Versión 2.0.1',['Dosis del monitor revisadas con las guías vigentes en los 18 escenarios que faltaban.','Hiperpotasemia: el gluconato de calcio sugerido ahora es de 30 mililitros al 10 % en 5 a 10 minutos.','Intoxicación por tricíclicos: el bicarbonato se calcula por peso, de 1 a 2 miliequivalentes por kilogramo.','Alteplasa: 50 miligramos en bolo en el paro por tromboembolia y 100 miligramos en 2 horas si tiene pulso.','Heparina en tromboembolia, amiodarona pediátrica y atropina del adulto (1 miligramo) ajustadas a la guía.']],
 ['Versión 2.0',['La app ya no se traba: el fondo animado y el monitor se dibujan de una forma mucho más ligera, en celular, tableta y computadora.','Botón Atrás más grande y siempre visible: regresa a la página de la que venías. En el monitor, si una ventana abre otra (por ejemplo, la imagen del caso), Atrás regresa a la anterior y la X las cierra todas.','Escenarios: el caso ya no arranca solo. Lee la presentación y toca «Iniciar el caso» cuando estés listo.','Panel de instructor: los cambios se aplican con el botón «Aplicar cambios», tras una cuenta de 3 segundos que también ve el alumno.','Guía de órdenes al equipo: qué hace cada orden, cuándo se usa y qué le pasa al paciente. Está en el botón ? del panel de órdenes, en Ayuda y en el instructivo.','Caras del corazón en la ficha de cada ritmo y en el ritmo del día: el esquema de las caras y dónde se reconoce mejor ese ritmo.','Etiquetas de «Toca…» en las partes interactivas, que desaparecen cuando ya las usaste, y aviso de «Desliza para ver más» las primeras veces.','Nueva página «Cómo usar EKG» con las instrucciones completas de la app, desde el inicio.']],
 ['Versión 1.9',['El escáner para practicar se retira por ahora. Regresará mejorado en una próxima actualización.','Las lecturas que guardaste con el escáner se borraron de este dispositivo.','La aplicación pesa menos y se descarga más rápido.']],
 ['Versión 1.8',['Nuevo botón en el inicio: Escanear para practicar. Fotografía un electrocardiograma en papel, contesta lo que ves y recibe una lectura razonada, con sus criterios y su bibliografía.','Cámara con guía en vivo: marca la orilla de la hoja, te dice si falta luz o si debes acercarte, y toma la foto sola cuando la tienes quieta.','La foto se endereza sola, aunque la hoja esté torcida o un poco curva. La aplicación mide la cuadrícula, encuentra el trazo y propone los latidos; tú los confirmas o los corriges con un toque.','Escucha el ritmo de tu propia foto: un cursor recorre el papel a su velocidad real y suena en cada latido.','Modo rápido con cinco preguntas y dibujos de apoyo, o modo completo con compás para PR, QRS y QT, eje, ondas Q y voltaje.','Al terminar, tus hallazgos quedan marcados sobre cada derivación de la foto, con lo que falta revisar y otras posibilidades.','Ocho ejemplos para practicar sin necesidad de una foto.','Privacidad: puedes tapar los datos del paciente, la foto no sale de tu dispositivo y tú decides si se guarda.','Es una herramienta de estudio: no la uses para decidir la atención de un paciente.']],
 ['Versión 1.7',['Órdenes al equipo, ahora en un panel junto al trazo: código, vía aérea, descarga, fármacos y estudios. Das varias órdenes seguidas sin dejar de ver el monitor.','La enfermera avisa al empezar y al terminar cada cosa: «Pasando adrenalina, 1 miligramo», «Intubando», «Ya captura a 60 miliamperios». También desde los botones de siempre.','La enfermera te dice si el paciente mejora, sigue igual o empeora según lo que hagas.','Caso aleatorio: no sabes el diagnóstico y tienes 20 minutos para resolverlo. Los datos cambian cada vez y al final ves qué faltó.','12 casos nuevos en el monitor, 30 en total: anafilaxia, neumotórax a tensión, edema agudo pulmonar, choque séptico, opioides, hipopotasemia, Mobitz II, fibrilación auricular inestable, hemorragia, hipotermia, ahogamiento y deshidratación en el lactante.','Los bloqueos del monitor ya no fallan siempre en el mismo latido: cambian el lugar, la proporción y el escape.','Medicamentos y procedimientos nuevos: adrenalina intramuscular, furosemida, nitroglicerina y potasio en infusión, sangre, antibiótico, descompresión con aguja, recalentamiento y presión positiva no invasiva.','Corrección: en la fibrilación auricular con Wolff-Parkinson-White la cardioversión empieza con al menos 200 joules (guía 2025 de la Asociación Americana del Corazón).']],
 ['Versión 1.6',['Inicio nuevo: el clima de tu ciudad, con un fondo que cambia según el cielo y la hora, y la frase del día. El ritmo del día queda abajo, a todo lo ancho. Si escribes tu nombre, el saludo lo usa.','Aprender a fondo: 60 lecturas por apartados con bibliografía médica citada. Toca un término resaltado, como «cara lateral», y se ilumina en el dibujo.','Corazón anatómico en Aprender: late y el impulso eléctrico lo recorre desde el nodo sinusal hasta las fibras de Purkinje. Tócalo para ver los nombres.','Buscador: la lupa de la barra superior encuentra ritmos, temas, casos, dosis y tus notas. Entiende siglas y corrige errores de dedo.','Compás para medir R–R, PR, QRS, QT y voltaje en el atlas, los casos, el ritmo del día y el monitor, donde pausa todo mientras mides.','Repaso inteligente: lo que fallas regresa en 1, 3, 7, 14 y 30 días, con un calendario de dos semanas.','Esta semana: cada lunes, un caso clínico nuevo con cuatro decisiones y un reto con medalla.','Favoritos y notas en cada tema. Entran en tu respaldo.','Criterios de infarto actualizados con la Quinta Definición Universal (2026).','Monitor mejor acomodado: en celular y tableta ya no se cortan ni se enciman los botones.','La app abre al instante con la copia guardada, aunque el internet esté lento. Las actualizaciones se descargan aparte y te avisan con esta pestañita.']],
 ['Versión 1.5',['Nuevo logo: un búho con el trazo del electrocardiograma en el pecho. También es el ícono de la aplicación instalada y de la Play Store.','Inicio renovado: panel azul con un corazón que late al ritmo de un trazo brillante que cruza la pantalla.','Frase del día junto al ritmo del día: cambia sola cada día y, si la tocas, sale otra.','Las tarjetas de Aprender y Monitor traen su propia ilustración animada.','Cada pantalla tiene una ilustración distinta: el sistema de conducción en Aprender, el torso con sus electrodos en el instructivo, el trazo que se vuelve barras en Mi progreso, la libreta en la Guía de bolsillo, la vara de Asclepio en Bibliografía, el corazón con engrane en Ajustes y más.','En modo ahorro las ilustraciones se quedan quietas para cuidar la batería.']],
 ['Versión 1.4',['Vidrio vivo en las dos tarjetas grandes del inicio: un reflejo de luz sigue a tu dedo o al cursor, el borde se ilumina y la tarjeta se inclina un poco. El vidrio de botones y tarjetas se queda siempre; el modo ahorro solo apaga el fondo animado.','Regresa el ícono azul original de la aplicación instalada.','Repaso de mis errores: los ritmos que fallas vuelven a salir hasta que los domines, junto con los casos que te salieron mal.','Medallas y logros en Mi progreso.','Algoritmos de urgencia paso a paso con cronómetro: paro, bradicardia, taquicardia y taquicardia de QRS ancho (algoritmo de Brugada), enlazados al monitor.','Guía de bolsillo para la guardia, variantes normales (corazón de atleta, repolarización precoz y el niño por edades) y marcapasos definitivo con sus fallas.','10 casos de lectura nuevos (Wellens, Brugada, preexcitación, hipotermia, digital, QT largo, repolarización precoz, tromboembolia pulmonar, infarto posterior e hipopotasemia) y 10 casos de guardia nuevos.','Monitor: cuatro escenarios nuevos (taponamiento cardiaco con pericardiocentesis, tromboembolia pulmonar de alto riesgo, intoxicación por antidepresivos tricíclicos y fibrilación auricular preexcitada), fallas de marcapasos en el teclado de ritmos y métricas de calidad de la reanimación en la hoja de código.']],
 ['Versión 1.3',['Inicio espectacular: al tocar Comenzar, las letras forman un corazón que late dos veces, un trazo cruza la pantalla y todo estalla en luz.','El aviso de uso educativo aparece cada vez que abres la app, con la casilla «No volver a mostrar».','Las 12 derivaciones: botón «Mostrar todas las caras», corazón con sus caras de colores, tabla de arterias e imagen en espejo, triángulo de Einthoven y qué mira cada derivación.','Ondas e intervalos: cómo medir cada una, alteraciones con sus causas, perlas, el segmento PR, tabla de valores normales y otros elementos (onda Q, punto J, onda U, onda delta, onda épsilon).','Nueva pestaña: Colocación de electrodos, con torso interactivo, colores americanos y europeos, derivaciones derechas y posteriores, monitor de 3 y 5 electrodos y errores de colocación con su trazo.','Nueva pestaña: Electrolitos en vivo (potasio y calcio con deslizador).','Calibrador digital al ampliar cualquier trazo: arrastra dos líneas y mide milisegundos y frecuencia.','Casos clínicos más vivos: arriba el contexto con una ilustración animada del paciente y abajo el electrocardiograma.','Atlas: «Verlo en el monitor» trae botón para regresar a la ficha sin salir de la pantalla completa, y lectura guiada en 7 pasos.','Monitor: las 12 derivaciones salen como en un electrocardiógrafo real, con datos del paciente, mediciones automáticas, ejes e interpretación sin confirmar.','Monitor: botón «Instructor» visible en el reloj; el panel se cierra con Volver, la X, tocando fuera o con el botón atrás del teléfono.','Monitor: nuevo panel «Código y equipo» debajo de la bomba: ciclos, descargas, adrenalina, últimas acciones, órdenes al equipo, causas H y T, sonido de hospital y suspender maniobras.','Urgencia real: la enfermera y el familiar te presionan («¿Qué hacemos, doctor?»), el paciente empeora si no actúas y puede fallecer, con pantalla de desenlace. Se apaga en Ajustes para practicar en modo tranquilo.','Órdenes al equipo con comunicación de circuito cerrado: el equipo repite y ejecuta tus indicaciones.','Animaciones: «¡Todos fuera!» antes de descargar, brazalete que se infla al medir la presión, manos que comprimen al ritmo correcto con indicador de calidad y cansancio del compresor, y procedimientos (jeringa, oxígeno, bolsa, intubación).','Sonido de ambiente de hospital que se activa o desactiva.','Práctica: Examen tipo ENARM con casos y electrocardiograma, y Comparador de ritmos que se confunden.']],
 ['Versión 1.2',['Ícono nuevo: un monitor con su trazo y el corazón. En Android se actualiza solo donde ya tengas instalada la app.','Multimedia del caso: la imagen muestra la escena en vivo (oxígeno, tubo, parches, compresiones, color de la piel), los hallazgos y el electrocardiograma de 12 derivaciones; el audio trae auscultación del corazón y los pulmones que sigue al paciente; el video anima la llegada del paciente con subtítulos y narración.','Dos escenarios nuevos de infarto con elevación del ST: anterior (con fibrilación ventricular como complicación) e inferior con extensión al ventrículo derecho (derivaciones derechas, volumen en lugar de nitratos y bloqueo completo).','Nuevos medicamentos: ticagrelor, clopidogrel y nitroglicerina.','Botón real de Compartir: manda el electrocardiograma de 12 derivaciones como imagen por mensaje o correo.','Recorrido guiado la primera vez que entras al monitor y a Aprender (puedes repetirlo desde Ayuda).','Monitor más cómodo en el celular vertical: los canales se quedan fijos arriba mientras usas los controles.','Modo ahorro para celulares sencillos: apaga el fondo animado y el efecto de vidrio. Se activa solo en equipos con poca memoria.','Mejoras de textos y de la columna del monitor.']],
 ['Versión 1.1',['La aplicación ahora se llama EKG, con una animación de entrada nueva: un corazón de partículas que late, el trazo lo atraviesa y forma el nombre. Las letras reaccionan cuando las tocas.','Regresan el efecto de vidrio, las auroras y la red de estrellas de fondo; se pausan solas mientras tocas o deslizas para que nada se trabe.','Medicamentos con la dosis sugerida por la guía y un campo para poner la cantidad que tú quieras. En modo realista el paciente responde según la dosis: sin efecto si es baja y con efectos adversos si es alta.','Desfibrilador animado: carga con sonido, marcas de sincronización sobre cada onda R, descarga con destello y artefacto en el trazo.','Bomba de infusión de tres canales con velocidad, dosis calculada, volumen administrado y alarmas.','Metrónomo de compresiones a 110 por minuto, aviso de cambio de compresor y cronómetro de adrenalina.','Vía aérea: oxígeno, bolsa-válvula-mascarilla, dispositivo supraglótico e intubación confirmada con capnografía (en modo realista puede quedar en el esófago).','Laboratorios dentro del escenario y causas reversibles con pistas del caso.','Tres escenarios pediátricos con dosis y energías por peso.','Al terminar un escenario: gráfica de la frecuencia, la presión y la saturación con tus decisiones, y hoja de código descargable en PDF.','Ritmo del día con racha en el inicio.','Aviso de uso educativo al abrir la aplicación por primera vez.']],
 ['Versión 1.0',['Aprender a leer completo: fundamentos, los 7 pasos, el atlas de los 36 ritmos, 10 casos de lectura y 20 casos de guardia.','Práctica con cinco modos: rápida, examen, contrarreloj, guardia nocturna y tarjetas de repaso.','Mi progreso: aciertos por grupo, racha, ritmos para repasar, puntajes de escenarios y respaldo en archivo.','Desde cada ficha del atlas puedes abrir el ritmo en el monitor.','Panel de instructor completo: línea de tiempo de eventos y cambio gradual de ritmo.']],
 ['Prototipo 2 · parte 2',['El paciente responde: descargas, cardioversión sincronizada, medicamentos, marcapasos y compresiones cambian el monitor.','Modo de libro (lo correcto funciona a la primera) o realista (con probabilidades), desde el panel de instructor.','Cada medicamento muestra su dosis de las guías 2025 de la Asociación Americana del Corazón.','Marcapasos transcutáneo con espigas y captura al llegar al umbral.','Compresiones visibles en el trazo y capnografía durante la reanimación.','Desfibrilador automático con avisos hablados.','Los 9 escenarios con presentación narrada, evolución y hoja de código con lista de cotejo, errores y puntaje.']],
 ['Prototipo 2 · parte 1',['Los 36 ritmos con trazo real en el monitor, cada uno con sus signos vitales.','Curva de pulso y presión coherentes con cada latido; la frecuencia se calcula del trazo.','Cambio de derivación, ventana de 12 derivaciones con el ritmo que corre y ritmo al azar para adivinar.','Sonido: pitido con cada latido y alarmas que se pueden silenciar 2 minutos.','Instructivo del monitor, desde el inicio y desde Ayuda.','Ajustes para que el monitor no se trabe al tocar o deslizar en tabletas.','Este aviso de nueva actualización.']],
 ['Prototipo 1',['Navegación completa y diseño del monitor.']]
];

/* ---------- Los 36 ritmos (lista del Dr. Juvenal Rasgado Gurrion) ---------- */
const RITMOS=[
 ['Ritmos sinusales',['Ritmo sinusal normal','Bradicardia sinusal','Taquicardia sinusal','Arritmia sinusal','Pausa sinusal','Paro sinusal']],
 ['Arritmias supraventriculares',['Fibrilación auricular','Flutter auricular','Taquicardia supraventricular sin especificar','Taquicardia por reentrada intranodal','Taquicardia por reentrada auriculoventricular','Taquicardia auricular','Taquicardia auricular multifocal','Extrasístoles auriculares']],
 ['Arritmias ventriculares',['Taquicardia ventricular monomórfica con pulso','Taquicardia ventricular monomórfica sin pulso','Taquicardia ventricular polimórfica con pulso','Taquicardia ventricular polimórfica sin pulso','Torsade de pointes','Fibrilación ventricular','Extrasístoles ventriculares','Bigeminismo ventricular','Trigeminismo ventricular','Ritmo idioventricular','Ritmo idioventricular acelerado']],
 ['Bloqueos auriculoventriculares',['Bloqueo auriculoventricular de primer grado','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Bloqueo auriculoventricular de segundo grado Mobitz II','Bloqueo auriculoventricular de alto grado','Bloqueo auriculoventricular de tercer grado (completo)']],
 ['Ritmos de la unión auriculoventricular',['Ritmo de escape de la unión','Ritmo de la unión acelerado','Taquicardia de la unión automática']],
 ['Ritmos de paro no desfibrilables',['Asistolia','Actividad eléctrica sin pulso','Ritmo agónico sin pulso']]
];
const RITMOS_PLANO=RITMOS.flatMap(([g,l])=>l.map(n=>({g,n})));

/* ---------- Íconos ---------- */
const I={
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 9h3l1.2-2.5L14 12l1.2-3H17"/>',
 monitor:'<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/><path d="M5 11h3l1.5-3 2.5 6 2-4h4"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 steps:'<path d="M4 6h2M4 12h2M4 18h2"/><path d="M10 6h10M10 12h10M10 18h10"/>',
 atlas:'<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/>',
 cases:'<path d="M9 4h6v3H9z"/><rect x="4" y="5.5" width="16" height="16" rx="2.5"/><path d="M12 10v6M9 13h6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 refs:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M15 18l-6-6 6-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>',
 lungs:'<path d="M12 4v8M12 12c-1.5 0-3-1.2-4.5-1.2C5 10.8 4 14 4 17c0 2 1 3 2.5 3S10 19 11 17.5c.7-1 1-2.6 1-5.5zM12 12c1.5 0 3-1.2 4.5-1.2 2.5 0 3.5 3.2 3.5 6.2 0 2-1 3-2.5 3S14 19 13 17.5c-.7-1-1-2.6-1-5.5z"/>',
 syringe:'<path d="M18 2l4 4M16 4l4 4M19 5l-9.5 9.5M14 6l4 4M11 9l4 4M6.5 13.5l4 4L6 22l-4-4z"/>',
 flask:'<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>'
};
const svgI=(k,s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

/* ---------- Secciones de Aprender a leer ---------- */
const APRENDER=[
 {id:'fundamentos',t:'Fundamentos',d:'El papel, las 12 derivaciones y sus caras, la colocación de electrodos, cada onda del latido y los electrolitos en vivo.',ic:'grid',c:'#0071e3'},
 {id:'pasos',t:'Lectura en 7 pasos',d:'Ritmo, frecuencia, eje, onda P y PR, QRS, ST y T, y QT, con comparadores y calculadoras.',ic:'steps',c:'#8668ff'},
 {id:'atlas',t:'Atlas de los 36 ritmos',d:'Una ficha por ritmo con su trazo, criterios, clínica, conducta y fármacos. Ábrelo en el monitor.',ic:'atlas',c:'#e3002b'},
 {id:'casos',t:'Casos clínicos',d:'20 casos de lectura con 12 derivaciones y 30 casos de guardia con decisiones por etapas.',ic:'cases',c:'#00a1b3'},
 {id:'practica',t:'Práctica',d:'Práctica rápida, modo examen, contrarreloj, guardia nocturna, tarjetas de repaso y examen tipo ENARM.',ic:'bolt',c:'#ff9f0a'},
 {id:'progreso',t:'Mi progreso',d:'Aciertos por grupo, racha de estudio, ritmos para repasar, escenarios y respaldo.',ic:'chart',c:'#03aa49'},
 {id:'comparar',t:'Comparador de ritmos',d:'Dos ritmos que se confunden, uno sobre otro, con sus criterios lado a lado.',ic:'steps',c:'#bf5af2'},
 {id:'biblio',t:'Bibliografía y créditos',d:'Fuentes médicas de la aplicación y quién la hizo.',ic:'refs',c:'#6e6e73'}
];

/* ---------- Tema, reloj y pantalla completa ---------- */
function setTheme(t){root.classList.toggle('dark',t==='dark');store.set('theme',t);$('meta[name=theme-color]').setAttribute('content',t==='dark'?'#000000':'#f5f5f7')}
setTheme(store.get('theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#btnTheme').onclick=()=>setTheme(root.classList.contains('dark')?'light':'dark');
function toggleFull(){const d=document,el=d.documentElement;if(!(d.fullscreenElement||d.webkitFullscreenElement)){const rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq)try{const p=rq.call(el);if(p&&p.catch)p.catch(()=>toast('Este dispositivo no permite pantalla completa desde aquí'))}catch(e){}else toast('Para pantalla completa, instala la aplicación en tu pantalla de inicio')}else{const ex=d.exitFullscreen||d.webkitExitFullscreen;ex&&ex.call(d)}}
$('#btnFull').onclick=toggleFull;
const hh=n=>String(n).padStart(2,'0');
function tickClock(){const c=new Date();$('#clock').textContent=hh(c.getHours())+':'+hh(c.getMinutes())}
tickClock();setInterval(tickClock,10000);
const saludo=()=>{const h=new Date().getHours();return h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'};
let toastT;function toast(m,ms=2600){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}

/* ---------- Pantallas ---------- */
const miniEcg=`<svg class="mini-ecg" viewBox="0 0 200 50" fill="none"><path pathLength="1" d="M0 32h40l6-6 6 6h10l4 6 6-34 6 40 5-12h20l10-8 10 8h77" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function card(href,c,ic,title,desc,i,cls='mod',art=''){return`<a class="card glass ${cls} rise" style="--c:${c};--i:${i}" href="${href}">${cls==='mod'?'<span class="shine"></span><span class="rim"></span>':'<span class="glow"></span>'}${art}<span class="ic">${svgI(ic,cls==='mod'?30:24)}</span><span class="go">${svgI('arrow',18)}</span>${cls==='mod'?`<h2>${title}</h2>`:`<h3>${title}</h3>`}<p>${desc}</p>${cls==='mod'&&!art?`<span style="color:${c}">${miniEcg}</span>`:''}</a>`}
function vInicio(){
 const f=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}),A=typeof Arte!=='undefined'?Arte:null;
 return`<div class="hero"><div class="hero-txt"><p class="date rise" style="--i:0">${f.charAt(0).toUpperCase()+f.slice(1)}</p>
 <h1 class="rise" style="--i:1">${saludo()},<br><span class="blue">te damos la bienvenida</span></h1>
 <p class="lead rise" style="--i:2">Aprende, practica y cuida el corazón.</p></div>
 ${A?`<div class="rise" style="--i:2">${A.hero()}</div>`:''}</div>
 <div class="mods">
  ${card('#aprender','#0071e3','book','Aprender a leer el electrocardiograma','Fundamentos, lectura en 7 pasos, atlas de 36 ritmos, casos clínicos y práctica.',3,'mod',A?A.cardArt.aprender:'')}
  ${card('#monitor','#00a1b3','monitor','Monitor','Monitor de signos vitales interactivo: 36 ritmos, desfibrilador, marcapasos, bomba de infusión, vía aérea, 30 escenarios y casos al azar con 20 minutos.',4,'mod',A?A.cardArt.monitor:'')}
 </div>
 <div class="rdd-row">${rddHTML()}${A?A.frase():''}</div>
 <div class="links rise" style="--i:7"><a class="pill ghost" href="#ayuda">${svgI('help',18)}Cómo usar la app</a><a class="pill ghost" href="#instructivo">${svgI('book',18)}Instructivo del monitor</a><button class="pill ghost" id="ahBtn" onclick="setAhorro(!getAhorro())">${ahTxt()}</button></div>
 <p class="credits rise" style="--i:8">Realizado por <b>Dr. Genaro Chicatti Enríquez</b><br>Colaborador: <b>Dr. Juvenal Rasgado Gurrion</b><br>${VERSION}</p>
 <p class="aviso rise" style="--i:9">${AVISO}</p>`;}

/* ---------- Ritmo del día: el mismo para todos en el día, con racha ---------- */
const hoyLocal=(d=new Date())=>d.getFullYear()+'-'+hh(d.getMonth()+1)+'-'+hh(d.getDate());
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
/* Ritmos que se ven igual en la tira (solo los separa el pulso o el nombre general): no se ofrecen juntos como respuestas */
const IGUALES=[['Taquicardia supraventricular sin especificar','Taquicardia por reentrada intranodal'],['Taquicardia ventricular monomórfica con pulso','Taquicardia ventricular monomórfica sin pulso'],['Taquicardia ventricular polimórfica con pulso','Taquicardia ventricular polimórfica sin pulso'],['Actividad eléctrica sin pulso','Ritmo sinusal normal','Bradicardia sinusal']];
const distinto=(a,b)=>!IGUALES.some(g=>g.includes(a)&&g.includes(b));
function rddData(){const k=hoyLocal();let h=7;for(const c of k)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;const r=rng(h),i=h%RITMOS_PLANO.length,ok=RITMOS_PLANO[i];
 const mismos=RITMOS_PLANO.filter(x=>x.g===ok.g&&x.n!==ok.n&&distinto(x.n,ok.n)),otros=RITMOS_PLANO.filter(x=>x.g!==ok.g&&distinto(x.n,ok.n));const pick=(a,n)=>{a=a.slice();const o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(r()*a.length),1)[0]);return o};
 const ops=[ok,...pick(mismos,2)];ops.push(...pick(otros,4-ops.length));for(let j=ops.length-1;j>0;j--){const q=Math.floor(r()*(j+1));[ops[j],ops[q]]=[ops[q],ops[j]]}
 return{k,i,ok,ops,seed:h%9000+1}}
function rddRacha(){const o=store.get('rdd',{});if(!o.day)return 0;const ay=new Date();ay.setDate(ay.getDate()-1);return o.day===hoyLocal()||o.day===hoyLocal(ay)?o.streak||0:0}
function rddHTML(){if(typeof Trazo==='undefined'||typeof RDEF==='undefined')return'';const d=rddData(),o=store.get('rdd',{}),hecho=o.day===d.k,R=RDEF[d.ok.n],n=rddRacha();
 return`<section class="rdd glass rise" style="--i:5;--c:#ff375f;margin-top:0" id="rdd"><div class="rdd-h"><span class="ic">${svgI('atlas',24)}</span><div><h3>Ritmo del día</h3><p>Un trazo nuevo cada día. ¿Cuál es?</p></div><span class="racha" title="Días seguidos respondiendo el ritmo del día"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5-1.5 8 0 1.4 1 2.5 2.3 2.5 1.6 0 2.2-1.5 1.9-3 2.4 1.6 3.8 4.2 3.8 6.8A6.5 6.5 0 0 1 12 22.8a6.5 6.5 0 0 1-6.5-6.5c0-4.5 3.4-6.4 4.6-9.6.6 1.4.6 2.4.2 3.6C12.3 8.6 13 5.6 12 2z"/></svg>${n} día${n===1?'':'s'}</span></div>
 <div class="lec"><div class="cp-rdd"><button class="btn small cp-btn" data-compas="#rddTr">${svgI('compas',17)}Compás</button></div><div class="strip-wrap" id="rddTr">${Trazo.tira(R.def,R.p,{dur:6,seed:d.seed})}</div></div>
 <div class="rdd-ops">${d.ops.map((x,j)=>`<button class="rdd-op ${hecho?(x.n===d.ok.n?'ok':x.n===o.sel?'no':''):''}" data-j="${j}" ${hecho?'disabled':''}>${x.n}</button>`).join('')}</div>
 <div class="rdd-res" id="rddRes">${hecho?rddRes(d,o.sel===d.ok.n):''}</div></section>`}
function rddRes(d,ok){return`<p><b class="${ok?'g':'r'}">${ok?'¡Correcto!':'Era: '+d.ok.n}</b> Vuelve mañana por otro ritmo.</p><div class="qbar"><a class="pill ghost" href="#aprender/atlas/${d.i}">Ver la ficha</a><button class="pill ghost" data-caras="${d.i}">Caras del corazón</button><button class="pill ghost" id="rddMon">Abrirlo en el monitor</button></div>`}
function rddWire(){const box=$('#rdd');if(!box)return;const d=rddData();
 $$('.rdd-op',box).forEach(b=>b.onclick=()=>{const sel=d.ops[+b.dataset.j].n,ok=sel===d.ok.n,o=store.get('rdd',{}),ay=new Date();ay.setDate(ay.getDate()-1);
  const streak=o.day===hoyLocal(ay)?(o.streak||0)+1:o.day===d.k?o.streak||1:1;store.set('rdd',{day:d.k,sel,ok,streak});
  try{window.Stats&&Stats.ritmo(d.ok.n,ok)}catch(e){}
  $$('.rdd-op',box).forEach(x=>{const n=d.ops[+x.dataset.j].n;x.disabled=true;x.classList.toggle('ok',n===d.ok.n);x.classList.toggle('no',n===sel&&!ok)});
  $('#rddRes').innerHTML=rddRes(d,ok);$('.racha',box).lastChild.textContent=streak+' día'+(streak===1?'':'s');if(navigator.vibrate)navigator.vibrate(ok?18:[10,60,10]);wireMon()});
 const wireMon=()=>{const m=$('#rddMon');if(m)m.onclick=()=>{if(typeof Monitor!=='undefined')Monitor.preset(d.i,{back:'#inicio',label:'Volver al inicio'});location.hash='#monitor'}};wireMon()}
function vAprender(){return`<a class="back rise" href="#inicio">${svgI('back',18)}Inicio</a>
 <h1 class="rise" style="--i:1">Aprender a leer</h1>
 <p class="lead rise" style="--i:2">De lo básico a lo práctico. Si empiezas de cero, sigue el orden de las tarjetas.</p>
 <div class="subs">${APRENDER.map((s,i)=>card('#aprender/'+s.id,s.c,s.ic,s.t,s.d,i+3,'sub')).join('')}</div>
 <div class="links rise" style="--i:11"><button class="pill ghost" onclick="tour('aprender',TOUR_APR,true)">${svgI('help',18)}Ver el recorrido</button><a class="pill ghost" href="#ayuda">${svgI('book',18)}Cómo usar la app</a></div>`;}
/* ---------- Instructivo del monitor ---------- */
const PREP='<span class="badge"><i></i>En preparación</span>';
const GUIA=[
 ['Qué es','monitor','#00a1b3',`<p>Un monitor de signos vitales para practicar como si estuvieras a pie de cama. Corre 36 ritmos con su electrocardiograma, presión arterial, saturación de oxígeno y capnografía, y te deja usar el desfibrilador, el marcapasos y los medicamentos.</p><p class="muted">${AVISO} Tampoco sustituye la formación certificada en soporte vital.</p>`],
 ['La pantalla','grid','#0071e3',`<ul class="plan"><li><b>Cuatro canales:</b> electrocardiograma (verde), presión arterial (rojo), pletismografía de la saturación (azul) y capnografía (amarillo). El número grande de cada canal está a la derecha.</li><li><b>La curva de pulso es coherente con el ritmo:</b> en la fibrilación auricular cambia de altura latido a latido, en el bigeminismo la extrasístole casi no genera pulso y en los ritmos de paro desaparece.</li><li><b>Columna derecha:</b> alarmas con cronómetro, medir presión, 12 derivaciones, medicamentos, vía aérea, laboratorios, reanimación, bomba de infusión y el panel de código y equipo.</li><li><b>12 derivaciones:</b> sale como el papel de un electrocardiógrafo real, con datos del paciente, frecuencia, PR, QRS, QT, ejes e interpretación automática sin confirmar.</li><li><b>Panel de abajo:</b> ocultar canales, escenarios, marcapasos, temperatura y respiración, sincronizar, desfibrilador y energía.</li></ul>`],
 ['Cambiar de ritmo','steps','#8668ff',`<ul class="plan"><li><b>Anterior y Siguiente</b> recorren los 36 ritmos en orden.</li><li><b>Teclado de ritmos</b> los muestra todos por grupo para elegir uno. Al final están los ritmos de <b>marcapasos definitivo</b>: funcionando y con falla de captura, de detección o sobredetección.</li><li><b>Ritmo al azar:</b> dentro del teclado. Oculta el nombre para que lo adivines; cuando tengas tu respuesta, toca <b>Revelar</b> sobre el trazo.</li><li><b>Derivación:</b> toca el botón <b>DII</b> del trazo para pasar por las 12 derivaciones.</li><li><b>12 derivaciones:</b> abre el electrocardiograma completo en papel del ritmo que está corriendo.</li></ul>`],
 ['Practicar sin ver','atlas','#e3002b',`<ul class="plan"><li>Los botones <b>Ocultar</b> esconden la curva y el número de un canal.</li><li><b>Ocultar controles</b> deja solo las curvas; vuelve con <b>Mostrar controles</b>.</li><li>En el panel de instructor puedes apagar el nombre del ritmo en pantalla.</li></ul>`],
 ['Compás para medir','compas','#0a84ff',`<ul class="plan"><li>Toca el botón del <b>compás</b> sobre la curva del electrocardiograma. El monitor se pausa por completo, también el paciente y el escenario.</li><li>Arrastra las dos líneas hasta lo que quieres medir: R–R, PR, QRS, QT o voltaje. Abajo aparece la medida y lo que significa.</li><li><b>Caminar</b> repite la distancia en todo el trazo para ver si el ritmo es regular.</li><li>Con <b>Continuar</b> todo sigue donde se quedó.</li></ul>`],
 ['Desfibrilador','bolt','#ff9f0a',`<ul class="plan"><li>Elige la energía con las flechas y toca <b>Cargar</b>. Aparece el desfibrilador en pantalla: la barra sube con su sonido de carga hasta la energía elegida.</li><li>Cuando diga <b>Cargado</b>, el botón <b>Descargar</b> parpadea. Al descargar verás el destello, la sacudida del paciente y el artefacto de la descarga en el trazo.</li><li><b>Sincronizar</b> pone una marca sobre cada onda R. La descarga sincronizada espera a la siguiente R, como un equipo real.</li><li><b>Analizar</b> simula el desfibrilador automático: habla, recomienda o no la descarga y carga solo a 200 J (en niños, a 2 J por kilogramo).</li><li><b>Desarmar</b> anula la carga.</li><li>El paciente responde: la desfibrilación puede revertir la fibrilación ventricular; la cardioversión sincronizada, las taquicardias con pulso. Una descarga no sincronizada en un ritmo con pulso se marca como error y, en modo realista, puede provocar fibrilación ventricular.</li><li>Los sonidos del desfibrilador se apagan en <b>Ajustes</b>.</li></ul>`],
 ['Marcapasos transcutáneo','chart','#03aa49',`<ul class="plan"><li>Enciéndelo y ajusta la frecuencia y los miliamperios.</li><li><b>Pausa</b> sirve para ver el ritmo propio del paciente.</li><li>Verás las espigas en el trazo. Sube los miliamperios hasta lograr <b>captura</b>: cada espiga seguida de un QRS ancho y con pulso. En modo realista, el umbral cambia en cada sesión.</li><li>La frecuencia del marcapasos debe ser mayor que la del paciente.</li></ul>`],
 ['Medicamentos','cases','#00a1b3',`<ul class="plan"><li>Toca un medicamento: verás la <b>dosis sugerida por la guía</b> ya calculada para el peso del paciente y un campo para escribir <b>la cantidad que tú quieras</b>, con su vía.</li><li>En modo realista el paciente responde según la dosis: si es baja puede no hacer efecto (la atropina menor de 0.5 miligramos puede bajar más la frecuencia) y si es alta aparecen efectos adversos.</li><li>En modo de libro la dosis fuera de rango se anota en la hoja de código y no suma puntos.</li><li>Las infusiones (adrenalina, dopamina, norepinefrina, amiodarona, procainamida, lidocaína) se programan en la bomba de infusión.</li><li>Con <b>Agregar</b> sumas los tuyos. Dosis de las guías 2025 de la Asociación Americana del Corazón; verifica siempre con el protocolo de tu institución.</li></ul>`],
 ['Bomba de infusión','syringe','#30b0c7',`<ul class="plan"><li>Debajo de Reanimación: tres canales (A, B y C) para dar varios medicamentos a la vez.</li><li>En cada canal eliges el medicamento (ya viene su preparación), la velocidad en mililitros por hora y el volumen a infundir. La bomba calcula la dosis (por ejemplo, microgramos por minuto) y la pinta en verde, amarillo o rojo según el rango.</li><li>Verás caer las gotas y el volumen administrado. Suena una alarma cuando falta poco y al terminar.</li><li>El paciente responde poco a poco a la dosis que corre: la frecuencia y la presión suben o bajan, y las dosis altas dan efectos adversos.</li></ul>`],
 ['Vía aérea','lungs','#5e5ce6',`<ul class="plan"><li>Botón <b>Vía aérea</b> en la columna derecha: puntas nasales, mascarilla con reservorio, bolsa-válvula-mascarilla, dispositivo supraglótico e intubación orotraqueal.</li><li>Después de intubar, <b>confirma con la capnografía</b>. En modo realista el tubo puede quedar en el esófago: la curva de dióxido de carbono queda plana y la saturación cae. Retíralo y vuelve a intubar.</li><li>Con vía aérea avanzada: una ventilación cada 6 segundos en el adulto y cada 2 a 3 segundos en el niño, sin pausar las compresiones.</li></ul>`],
 ['Laboratorios y causas reversibles','flask','#bf5af2',`<ul class="plan"><li>Botón <b>Laboratorios</b>: glucosa capilar, gasometría arterial, electrolitos, biometría hemática y troponina. Los resultados tardan unos segundos, como en la vida real, y quedan en la hoja de código.</li><li><b>Causas reversibles</b>: las 5 H y las 5 T. Toca cada una para ver la pista del caso y marca la que sospeches; en algunos escenarios suma puntos.</li></ul>`],
 ['Reanimación y hoja de código','clock','#ff375f',`<ul class="plan"><li><b>Reanimación</b> inicia un ciclo de compresiones de 2 minutos con <b>metrónomo a 110 por minuto</b>. Al terminar el ciclo te pide revisar el ritmo y cambiar de compresor.</li><li><b>Cronómetro de adrenalina:</b> cuenta el tiempo desde la última dosis y avisa a los 3 minutos (amarillo) y a los 5 (rojo).</li><li><b>Iniciar escenario</b> arranca el cronómetro del código.</li><li><b>Hoja de código:</b> cada ritmo, descarga, medicamento, laboratorio y ciclo queda anotado con su hora. Al terminar un escenario verás una gráfica de la frecuencia, la presión y la saturación con tus decisiones marcadas, y podrás <b>descargarla en PDF</b>.</li><li>Durante las compresiones el trazo se llena de artefacto y la capnografía marca el dióxido de carbono que generan; si aparece pulso, sube de golpe.</li><li>En un paciente sin pulso, una pausa de compresiones mayor de 10 segundos se marca como error.</li></ul>`],
 ['Alarmas y sonido','bolt','#ff9f0a',`<ul class="plan"><li>Amarillo: alarma media (frecuencia menor de 50 o mayor de 120, presión sistólica menor de 90, saturación menor de 90, apnea). Rojo: alarma alta (ritmos graves o sin pulso).</li><li>Las alarmas nunca dicen el nombre del ritmo, para no delatarlo.</li><li>Toca la <b>bocina</b> del trazo para el pitido de cada latido y el sonido de las alarmas. El tono del pitido baja cuando baja la saturación. En iPhone, quita el modo silencio.</li><li>Toca <b>Alarmas</b> para silenciarlas 2 minutos.</li><li>Los avisos hablados del desfibrilador y de los escenarios se apagan en <b>Ajustes</b>.</li></ul>`],
 ['Escenarios','cases','#8668ff',`<ul class="plan"><li>Toca <b>Iniciar escenario</b> y elige uno de los 30. <b>Caso aleatorio</b> escoge uno por ti, oculta el diagnóstico y te da <b>20 minutos</b>: si se acaban, el paciente fallece. Al terminar ves el diagnóstico, tu puntaje y lo que faltó.</li><li>Adultos: paro en fibrilación ventricular, asistolia, actividad eléctrica sin pulso, bradicardia inestable, taquicardia supraventricular estable e inestable, taquicardia ventricular con pulso, torsade de pointes, hiperpotasemia, infarto anterior, infarto inferior con extensión al ventrículo derecho, taponamiento cardiaco, tromboembolia pulmonar de alto riesgo, intoxicación por antidepresivos tricíclicos, fibrilación auricular preexcitada, choque anafiláctico, neumotórax a tensión, edema agudo pulmonar, choque séptico, intoxicación por opioides, hipopotasemia, Mobitz II, fibrilación auricular inestable, choque hemorrágico e hipotermia.</li><li>Al terminar, la hoja de código muestra las <b>métricas de calidad</b>: tiempo hasta la primera compresión y la primera descarga, fracción de compresiones, pausas largas e intervalo entre dosis de adrenalina.</li><li>Pediátricos (con peso): niño en paro por fibrilación ventricular, lactante con taquicardia supraventricular, niño con bradicardia por hipoxia, niña en paro por ahogamiento y lactante deshidratado. Las dosis y las energías se calculan por kilogramo.</li><li>Los infartos enseñan el código infarto: 12 derivaciones en menos de 10 minutos (aquí, 2), transmisión a hemodinamia, antiplaquetarios y heparina, y las complicaciones que pueden aparecer.</li><li>Empieza con la presentación del caso (con narración). <b>El monitor y el cronómetro esperan:</b> el caso arranca cuando tocas <b>Iniciar el caso</b>, en la presentación o en el botón grande sobre el monitor. El paciente evoluciona según lo que hagas. Al terminar, la <b>hoja de código</b> muestra tu lista de cotejo, tus errores, la gráfica y un puntaje de 0 a 100.</li></ul>`],
 ['Multimedia del caso','monitor','#ff375f',`<ul class="plan"><li>En <b>Presentación del caso</b> están la imagen, el audio y el video.</li><li><b>Imagen:</b> la escena en vivo (cambia con el oxígeno, la bolsa, el tubo, los parches, las compresiones y el color de la piel), los hallazgos y el electrocardiograma de 12 derivaciones.</li><li><b>Audio:</b> auscultación sintetizada del corazón (primer y segundo ruido, y galopes cuando hay) y de los pulmones (murmullo, crepitantes o silencio), sincronizada con el paciente. Usa audífonos.</li><li><b>Video:</b> la llegada del paciente animada, con subtítulos y narración.</li><li>En 12 derivaciones también están las <b>derivaciones derechas</b> (V3R y V4R) y el botón <b>Compartir</b>, que manda la imagen del trazo.</li></ul>`],
 ['Código y equipo','cases','#2f8bff',`<ul class="plan"><li>Debajo de la bomba de infusión: ciclos de compresiones, descargas y dosis de adrenalina, con las últimas acciones del código.</li><li><b>Órdenes al equipo:</b> abre un panel junto al trazo con cinco grupos: código, vía aérea, descarga, fármacos y estudios. Cada botón dice la dosis que se va a pasar y se ilumina cuando está en uso. Para cambiarla, toca <b>Elegir otra dosis o vía</b>.</li><li>La enfermera avisa al empezar y al terminar cada orden, como en la comunicación de circuito cerrado. Lo mismo pasa si usas los botones de siempre.</li><li><b>¿Cómo va el paciente?</b> te da presión, frecuencia y saturación. La enfermera también te avisa sola cuando mejora, sigue igual o empeora.</li><li><b>Causas H y T</b>, botón <b>Hospital</b> para el sonido de ambiente y <b>Suspender maniobras</b> cuando el paciente lleva más de un minuto sin pulso.</li><li>El botón <b>?</b> del panel de órdenes abre la <b>guía de órdenes</b>: qué hace cada una, cuándo se usa y qué le pasa al paciente. También está más abajo en este instructivo.</li></ul>`],
 ['Urgencia real','warn','#ff375f',`<ul class="plan"><li>Activada por omisión (se apaga en <b>Ajustes</b> para practicar en modo tranquilo).</li><li>La enfermera te pide indicaciones si no actúas («¿Qué hacemos, doctor?»), avisa cuando no hay pulso, cuando el desfibrilador está cargado y cuando toca la siguiente adrenalina. Un familiar pregunta desde la puerta.</li><li>El paciente empeora si no actúas: la fibrilación ventricular sin descarga se vuelve asistolia y un paciente inestable sin tratamiento cae en paro.</li><li>Al terminar verás la pantalla de desenlace: paciente estabilizado o fallecido (después de 15 minutos sin pulso o si suspendes las maniobras), con la hora y tu puntaje.</li><li>Animaciones de las compresiones con indicador de calidad: después de un rato el compresor se cansa y te pide relevo.</li></ul>`],
 ['Panel de instructor','sliders2','#6e6e73',`<ul class="plan"><li>Toca el botón <b>Instructor</b> del reloj o mantén presionado el <b>reloj</b> 2 segundos.</li><li>Para cerrarlo: <b>Volver</b>, la <b>X</b>, toca fuera del panel o usa el botón atrás del teléfono.</li><li>Ahí eliges el ritmo, apagas o enciendes su nombre en pantalla, cambias los signos vitales y escoges el modo de respuesta del paciente: <b>de libro</b> o <b>realista</b>.</li><li><b>Nada cambia hasta que tocas Aplicar cambios.</b> El panel se cierra y en el monitor sale una cuenta de 3 segundos, que también ve el alumno. Luego se aplican todos los cambios juntos. Si cierras el panel sin aplicar, no cambia nada.</li><li><b>Línea de tiempo:</b> programa cambios de ritmo (por ejemplo, a los 2 minutos pasa a fibrilación ventricular) e inícialos cuando quieras.</li><li><b>Cambio gradual:</b> el trazo nuevo aparece poco a poco en 5 segundos.</li><li>La línea de tiempo funciona aparte: se programa y se inicia sin el botón de aplicar.</li></ul>`],
 ['Recorrido y modo ahorro','help','#5e5ce6',`<ul class="plan"><li>La primera vez que entras al monitor y a Aprender aparece un <b>recorrido guiado</b>. Puedes repetirlo desde <b>Ayuda</b> en el monitor o con <b>Ver el recorrido</b> en Aprender.</li><li><b>Modo ahorro:</b> apaga el fondo animado (auroras y red de estrellas) y deja quietas las ilustraciones para que la app vaya fluida en celulares sencillos. El vidrio de botones y tarjetas se queda siempre. Se activa solo en equipos con poca memoria; lo cambias en el inicio o en los ajustes del monitor.</li></ul>`],
 ['En el celular','phone','#0071e3',`<ul class="plan"><li>En horizontal se ve más grande: los controles de abajo se abren con el botón de <b>controles</b> de la barra superior.</li><li>En vertical, los cuatro canales se quedan fijos arriba y bajas para usar los controles.</li><li>Instala la aplicación desde el navegador para usarla sin internet.</li></ul>`]
];
I.sliders2='<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>';
I.phone='<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>';
function vGuia(){return`<a class="back rise" href="#inicio">${svgI('back',18)}Inicio</a>
 <h1 class="rise" style="--i:1">Instructivo del monitor</h1>
 <p class="lead rise" style="--i:2">Todo lo que puedes hacer con el botón Monitor.</p>
 <div class="guide">${GUIA.map(([t,ic,c,h],i)=>`<section class="glass gsec rise" style="--i:${i+3};--c:${c}"><div class="gh"><span class="ic">${svgI(ic,22)}</span><h3>${t}</h3></div>${h}</section>`).join('')}</div>
 <div class="rise" style="--i:16;text-align:center;margin-top:26px"><a class="pill" href="#monitor">Abrir el monitor ${svgI('arrow',16)}</a></div>`}

/* ---------- Navegación ---------- */
let current='';
function route(){
 const h=(location.hash||'#inicio').slice(1)||'inicio';
 const app=$('#app');
 const hasMon=typeof Monitor!=='undefined';
 const antes=current,esEsc=typeof Escaner!=='undefined';if(esEsc&&antes.startsWith('escanear')&&!h.startsWith('escanear'))Escaner.cierra();
 if(current==='monitor'&&h!=='monitor'&&hasMon){Monitor.unmount();setTimeout(netLoop,60)}
 current=h;
 if(h==='monitor'){document.body.classList.add('mon-on');app.innerHTML='';hasMon&&Monitor.mount(app);return}
 document.body.classList.remove('mon-on');
 const parts=h.split('/'),[a,b]=parts;
 if(a==='escanear'&&esEsc){Escaner.route(h,antes);return}
 if(a==='escanear'){history.replaceState(null,'','#inicio');current='inicio'}
 const deco=()=>{if(typeof Arte!=='undefined')Arte.decorar(app,h)};
 if(a==='aprender'&&b&&typeof APR!=='undefined'){if(APR.route(app,parts.slice(1))===false)app.innerHTML=vAprender();deco();window.scrollTo(0,0);cardFx();return}
 app.innerHTML=a==='aprender'?vAprender():a==='instructivo'?vGuia():a==='ayuda'&&typeof Ayuda!=='undefined'?Ayuda.vista():a==='avance'&&typeof V21!=='undefined'?V21.vAvance():vInicio();deco();
 window.scrollTo(0,0);
 cardFx();rddWire();if(typeof Arte!=='undefined')Arte.fraseWire();if(a==='aprender')setTimeout(()=>tour('aprender',TOUR_APR),500);
}
function cardFx(){$$('.card').forEach(c=>{if(c.classList.contains('mod'))return vidrio(c);const g=$('.glow',c);c.onpointermove=e=>{const r=c.getBoundingClientRect();g.style.left=(e.clientX-r.left)+'px';g.style.top=(e.clientY-r.top)+'px'}})}
/* Vidrio vivo de las tarjetas grandes: reflejo que sigue al dedo o al cursor, borde iluminado e inclinación ligera; se desvanece al soltar */
function vidrio(c){let off;const fin=()=>{c.classList.remove('rise');c.style.opacity=''};c.addEventListener('animationend',fin,{once:true});setTimeout(fin,1400);
 const mueve=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;clearTimeout(off);c.classList.add('vivo');
  c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');
  if(!reduced){c.style.setProperty('--ry',((x-.5)*7).toFixed(2)+'deg');c.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg')}};
 const suelta=(ms=0)=>{clearTimeout(off);off=setTimeout(()=>{c.classList.remove('vivo');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')},ms)};
 c.onpointerenter=mueve;c.onpointermove=mueve;c.onpointerdown=mueve;
 c.onpointerleave=()=>suelta(0);c.onpointercancel=()=>suelta(0);
 c.onpointerup=e=>{if(e.pointerType!=='mouse')suelta(260)}}
addEventListener('hashchange',route);

/* ---------- Fondo vivo: auroras y red de estrellas (como en GCHE2) ----------
   Se congelan mientras tocas, deslizas, cambias de pantalla o hay una ventana abierta, para que nada se trabe. */
const AUR=$('.aurora'),HOLD=new Set(),HT={};let scl=false;
const bgSync=()=>{const f=HOLD.size>0;if(f!==scl){scl=f;AUR&&AUR.classList.toggle('paused',f)}};
const hold=(k,ms)=>{HOLD.add(k);clearTimeout(HT[k]);if(ms)HT[k]=setTimeout(()=>{HOLD.delete(k);bgSync()},ms);bgSync()};
const release=(k,ms=0)=>{clearTimeout(HT[k]);HT[k]=setTimeout(()=>{HOLD.delete(k);bgSync()},ms)};
addEventListener('pointerdown',()=>hold('dedo'),{passive:true});
addEventListener('pointerup',()=>release('dedo',320),{passive:true});addEventListener('pointercancel',()=>release('dedo',320),{passive:true});
addEventListener('scroll',()=>hold('mueve',260),{passive:true});addEventListener('wheel',()=>hold('mueve',260),{passive:true});
addEventListener('hashchange',()=>hold('pantalla',700));
const nc=$('#net'),nx=nc.getContext('2d');let nw=0,nh=0,netOn=false,netRun=false,nodes=[],pulses=[],nlast=0,spawn=0;const ptr={x:-999,y:-999};
/* Versión 2.0: la red se dibuja a resolución normal (es solo fondo) y a unos 22 cuadros por segundo; antes era la causa principal de que la app se trabara */
const netSize=()=>{const d=1;nw=innerWidth;nh=innerHeight;nc.width=nw*d;nc.height=nh*d;nx.setTransform(d,0,0,d,0,0);const n=Math.max(18,Math.min(48,Math.round(nw*nh/24000)));while(nodes.length<n)nodes.push({x:Math.random()*nw,y:Math.random()*nh,vx:(Math.random()-.5)*14,vy:(Math.random()-.5)*14});nodes.length=n};
netSize();
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr.x=e.clientX;ptr.y=e.clientY}},{passive:true});
document.addEventListener('pointerleave',()=>{ptr.x=ptr.y=-999});
const ND=150,GS=28,GLW={};
const glowDot=c=>{if(GLW[c])return GLW[c];const k=Math.min(2,devicePixelRatio||1),g0=document.createElement('canvas');g0.width=g0.height=GS*k;const g=g0.getContext('2d');g.scale(k,k);g.fillStyle=c;g.shadowColor=c;g.shadowBlur=10;g.beginPath();g.arc(GS/2,GS/2,2.6,0,6.3);g.fill();return GLW[c]=g0};
function netLoop(){if(netRun||!netOn)return;netRun=true;nlast=performance.now();requestAnimationFrame(netFrame)}
let ndraw=0;
function netFrame(now){
 if(!netOn||AHORRO||document.body.classList.contains('mon-on')){netRun=false;nx.clearRect(0,0,nw,nh);return}
 if(document.hidden||scl||now-ndraw<44){requestAnimationFrame(netFrame);return}
 const dt=Math.max(0,Math.min(.06,(now-nlast)/1000));nlast=now;ndraw=now;
 const dark=root.classList.contains('dark'),lc=dark?'255,255,255':'0,113,227',la=dark?.16:.14;
 nx.clearRect(0,0,nw,nh);
 for(const n of nodes){if(!reduced){n.x+=n.vx*dt;n.y+=n.vy*dt;if(n.x<0||n.x>nw)n.vx*=-1;if(n.y<0||n.y>nh)n.vy*=-1}
  const dx=ptr.x-n.x,dy=ptr.y-n.y,dd=Math.hypot(dx,dy);if(dd<180&&dd>1&&!reduced){n.x+=dx/dd*dt*26;n.y+=dy/dd*dt*26}}
 /* Las líneas se agrupan en 4 tonos y se trazan de una vez: muchas menos órdenes de dibujo */
 const edges=[],B=[[],[],[],[]];nx.lineWidth=1;
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<ND){edges.push([i,j]);B[Math.min(3,Math.floor(d/ND*4))].push(a.x,a.y,b.x,b.y)}}
 for(const n of nodes){const dd=Math.hypot(ptr.x-n.x,ptr.y-n.y);if(dd<180)B[Math.min(3,Math.floor(dd/180*4))].push(n.x,n.y,ptr.x,ptr.y)}
 B.forEach((L,q)=>{if(!L.length)return;nx.strokeStyle=`rgba(${lc},${(1-(q+.5)/4)*la})`;nx.beginPath();for(let k=0;k<L.length;k+=4){nx.moveTo(L[k],L[k+1]);nx.lineTo(L[k+2],L[k+3])}nx.stroke()});
 nx.fillStyle=`rgba(${lc},${dark?.45:.35})`;nx.beginPath();for(const n of nodes){nx.moveTo(n.x+1.8,n.y);nx.arc(n.x,n.y,1.8,0,6.3)}nx.fill();
 spawn-=dt;if(spawn<=0&&edges.length&&!reduced){spawn=.3;const e=edges[Math.floor(Math.random()*edges.length)];pulses.push({a:e[0],b:e[1],t:0,c:COLS[Math.floor(Math.random()*COLS.length)],hops:2})}
 pulses=pulses.filter(p=>{p.t+=dt*1.4;const a=nodes[p.a],b=nodes[p.b];if(!a||!b)return false;if(p.t>=1){if(p.hops>0){const nb=edges.filter(e=>e[0]===p.b||e[1]===p.b);if(nb.length){const e=nb[Math.floor(Math.random()*nb.length)];p.a=p.b;p.b=e[0]===p.b?e[1]:e[0];p.t=0;p.hops--;return true}}return false}
  const x=a.x+(b.x-a.x)*p.t,y=a.y+(b.y-a.y)*p.t;nx.drawImage(glowDot(p.c),x-GS/2,y-GS/2,GS,GS);return true});
 requestAnimationFrame(netFrame)}

/* ---------- Bienvenida: un corazón de partículas late, el trazo lo atraviesa, estalla y forma «EKG» ----------
   Las letras laten con su propio monitor debajo, se apartan bajo el dedo y estallan al tocarlas. */
const COLS=['#0071e3','#8668ff','#00a1b3','#ff375f','#ff9f0a','#03aa49'],HCOL=['#ff375f','#e3002b','#ff6b81','#ff2d55'];
const WEL=(()=>{
 const wel=$('#welcome'),cv=$('#pc'),cx=cv.getContext('2d'),wt=$('#wtext');
 let W=0,H=0,P=[],T0=0,last=0,running=false,burst=false,BT=0,done=false,ecg=[],peakI=450,fs=200,tw=300,shook=false;
 const MP={on:false,x:0,y:0},GLOW={l:'#2997ff',d:'#6cb8ff'},DRAW=1.0,T_TR=.9,PER=1.3;
 const NP=()=>AHORRO?(innerWidth<640?320:480):innerWidth<640?560:900;
 const CY=()=>H*(H>W*1.1?.33:.36);
 const size=()=>{const d=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
 const g=(u,m,s,a)=>a*Math.exp(-((u-m)**2)/(2*s*s));
 const f=u=>g(u,.36,.03,.1)+g(u,.475,.007,-.13)+g(u,.5,.01,1)+g(u,.525,.009,-.3)+g(u,.7,.045,.22);
 const bump=(t,m,s=.05)=>Math.exp(-((t-m)**2)/(2*s*s));
 function buildEcg(){const x0=W*.03,x1=W*.97,cy=CY(),A=Math.min(H*.2,160);ecg=[];for(let i=0;i<=900;i++){const u=i/900;ecg.push([x0+u*(x1-x0),cy-A*f(u)])}}
 function shape(draw,n){const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d',{willReadFrequently:true});c.fillStyle='#000';draw(c);
  const d=c.getImageData(0,0,W,H).data,st=W*H>1.2e6?3:2,pts=[];for(let y=0;y<H;y+=st)for(let x=0;x<W;x+=st)if(d[(y*W+x)*4+3]>128)pts.push([x,y]);
  for(let i=pts.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[pts[i],pts[k]]=[pts[k],pts[i]]}
  return Array.from({length:n},(_,i)=>pts[i%Math.max(1,pts.length)]||[W/2,CY()])}
 const heartPts=n=>shape(c=>{const R=Math.min(W,H)*.15,k=R/16,x0=W/2,y0=CY()+k*1.5;c.beginPath();for(let i=0;i<=120;i++){const t=i/120*6.2832,x=x0+k*16*Math.sin(t)**3,y=y0-k*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));i?c.lineTo(x,y):c.moveTo(x,y)}c.fill()},n);
 const textPts=n=>shape(c=>{fs=Math.min(W*.3,H*.3,280);c.font=`800 ${fs}px Inter, system-ui, sans-serif`;c.textAlign='center';c.textBaseline='middle';tw=c.measureText('EKG').width;c.fillText('EKG',W/2,CY())},n);
 function start(){size();buildEcg();const hp=heartPts(NP()),tp=textPts(NP());done=false;burst=false;shook=false;wt.classList.remove('on');
  P=hp.map((h,i)=>{const a=Math.random()*6.283,r=Math.max(W,H)*(.55+Math.random()*.35);return{x:W/2+Math.cos(a)*r,y:CY()+Math.sin(a)*r,hx:h[0],hy:h[1],tx:tp[i][0],ty:tp[i][1],vx:0,vy:0,c:HCOL[i%HCOL.length],fc:COLS[Math.floor(Math.random()*COLS.length)],s:1.5+Math.random()*2.2,r:Math.random()*6.28,vr:(Math.random()-.5)*.08,d:Math.random()*.12,a:0,dl:Math.random()*.35}});
  if(reduced){P.forEach(p=>{p.x=p.tx;p.y=p.ty;p.a=1;p.c=p.fc});burst=true;BT=-9;wt.classList.add('on')}
  T0=performance.now();last=T0;if(!running){running=true;requestAnimationFrame(frame)}}
 function doBurst(t){burst=true;BT=t;const hx=W/2,hy=CY();
  P.forEach(p=>{const a=Math.atan2(p.y-hy,p.x-hx)+(Math.random()-.5)*1.2,v=320+Math.random()*900;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v-80;p.a=1;p.c=p.fc});
  if(!shook){shook=true;wel.classList.remove('shake');void wel.offsetWidth;wel.classList.add('shake');if(navigator.vibrate)try{navigator.vibrate(22)}catch(e){}}}
 function frame(now){if(!running)return;
  const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;const t=Math.max(0,(now-T0)/1000),dark=root.classList.contains('dark');
  cx.clearRect(0,0,W,H);const hx=W/2,hy=CY();
  if(leave){leaveFrame(now,dt,dark);if(!document.hidden)requestAnimationFrame(frame);else running=false;return}
  // Trazo que atraviesa el corazón
  if(!reduced&&!done&&t>T_TR){const tt=t-T_TR,prog=Math.min(1,.5-Math.cos(Math.min(1,tt/DRAW)*Math.PI)/2),head=Math.max(0,Math.floor(prog*(ecg.length-1))),fade=Math.max(0,1-Math.max(0,tt-DRAW)/.45);
   if(fade>0){const gr=cx.createLinearGradient(ecg[0][0],0,ecg[ecg.length-1][0],0);gr.addColorStop(0,'rgba(255,55,95,0)');gr.addColorStop(.35,'#ff375f');gr.addColorStop(.6,'#0071e3');gr.addColorStop(1,'#8668ff');
    cx.globalAlpha=fade;cx.strokeStyle=gr;cx.lineWidth=2.6;cx.lineJoin='round';cx.lineCap='round';cx.beginPath();for(let i=0;i<=head;i++)i?cx.lineTo(ecg[i][0],ecg[i][1]):cx.moveTo(ecg[i][0],ecg[i][1]);cx.stroke();
    const hp=ecg[head];cx.fillStyle=dark?'#fff':'#0071e3';cx.shadowColor='#2997ff';cx.shadowBlur=18;cx.beginPath();cx.arc(hp[0],hp[1],3.8,0,6.3);cx.fill();cx.shadowBlur=0;cx.globalAlpha=1}
   if(!burst&&head>=peakI)doBurst(t)}
  // Destello del estallido
  if(burst&&t<BT+.5&&!reduced){const k=(t-BT)/.5;cx.globalAlpha=(1-k)*.55;const rg=cx.createRadialGradient(hx,hy,0,hx,hy,60+k*Math.max(W,H)*.55);rg.addColorStop(0,'rgba(255,55,95,.95)');rg.addColorStop(.4,'rgba(41,151,255,.6)');rg.addColorStop(1,'rgba(41,151,255,0)');cx.fillStyle=rg;cx.fillRect(0,0,W,H);cx.globalAlpha=1}
  if(burst&&t>BT+.85&&!wt.classList.contains('on')&&!done)wt.classList.add('on');
  // Latido: el corazón (lub-dub) y luego las letras al ritmo de su monitor
  let amp=0,cxp=hx,cyp=hy;const tb=t-BT-1.1;
  if(!burst)amp=.1*bump(t,.98)+.07*bump(t,1.16)+.1*bump(t,1.62)+.07*bump(t,1.8);
  else if(tb>0){const ph=tb%PER;amp=.03*bump(ph,PER*.5,.04)+.015*bump(ph,PER*.5+.17,.04)}
  // Monitor debajo de las letras
  if(burst&&tb>0&&!done&&!reduced){const ph=(tb%PER)/PER,w=tw*1.15,x0=hx-w/2,yb=hy+fs*.62,A=fs*.2,al=Math.min(1,tb/.8);
   const tail=.55,u0=Math.max(0,ph-tail),N=90;const gr=cx.createLinearGradient(x0+u0*w,0,x0+ph*w,0);gr.addColorStop(0,'rgba(0,113,227,0)');gr.addColorStop(1,dark?'#6cb8ff':'#0071e3');
   cx.globalAlpha=al;cx.strokeStyle=gr;cx.lineWidth=2;cx.lineJoin='round';cx.beginPath();for(let i=0;i<=N;i++){const u=u0+(ph-u0)*i/N,x=x0+u*w,y=yb-A*f(u);i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();
   cx.fillStyle=dark?'#fff':'#0071e3';cx.shadowColor='#2997ff';cx.shadowBlur=12;cx.beginPath();cx.arc(x0+ph*w,yb-A*f(ph),3,0,6.3);cx.fill();cx.shadowBlur=0;cx.globalAlpha=1}
  const shine=burst&&t>BT+1&&t<BT+1.8?(W*-.15)+((t-BT-1)/.8)*W*1.3:-9999;
  const ks=1-Math.pow(.0005,dt),kh=1-Math.pow(.004,dt),tm=now/1000,grp=new Map(),sc=1+amp;cx.lineWidth=1.1;
  for(const p of P){
   if(!burst){if(t<p.dl)continue;p.a=Math.min(1,p.a+dt*3);p.x+=(p.hx-p.x)*kh;p.y+=(p.hy-p.y)*kh}
   else if(p.out){p.vx*=.985;p.vy*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a=Math.max(0,p.a-dt*1.3)}
   else{const fly=t-BT;if(fly<.14+p.d){p.vx*=.9;p.vy*=.9;p.x+=p.vx*dt;p.y+=p.vy*dt}
    else if(p.ex>0){const fr=Math.pow(.04,dt);p.vx*=fr;p.vy*=fr;p.x+=p.vx*dt;p.y+=p.vy*dt;p.ex-=dt*1.5;if(p.ex<.55){const k2=ks*.35;p.x+=(p.tx-p.x)*k2;p.y+=(p.ty-p.y)*k2}}
    else{p.x+=(p.tx+Math.sin(tm*1.3+p.r*9)*1.1-p.x)*ks;p.y+=(p.ty+Math.cos(tm*1.1+p.r*7)*1.1-p.y)*ks;
     if(MP.on&&!reduced){const dx=p.x-MP.x,dy=p.y-MP.y,d2=dx*dx+dy*dy,R=W<640?70:105;if(d2<R*R){const d=Math.sqrt(d2)||1,k=1-d/R;p.x+=dx/d*k*k*R*.42;p.y+=dy/d*k*k*R*.42;p.gl=Math.max(p.gl||0,k*1.25)}}}}
   if(p.a<=0)continue;
   if(p.gl){p.gl*=Math.pow(.18,dt);if(p.gl<.05)p.gl=0}
   p.r+=p.vr*(burst?.5:1);
   const rx=cxp+(p.x-cxp)*sc,ry=cyp+(p.y-cyp)*sc;
   const inS=Math.abs(rx-shine)<W*.06,gw=p.gl>.22||(amp>.02&&!p.out&&p.d<.045),k=(gw?GLOW[dark?'d':'l']:p.c)+(inS||gw?'f':'s')+(gw?(p.gl>.7?3:2):p.a>.66?3:p.a>.33?2:1);
   let gg=grp.get(k);if(!gg){gg=[];grp.set(k,gg)}gg.push([rx,ry,p.s,p.r])}
  for(const [k,gg] of grp){const fill=k.slice(-2,-1)==='f',lv=+k.slice(-1);cx.globalAlpha=(lv/3)*(fill?1:.88);cx.beginPath();
   for(const [x,y,s0,r] of gg){const s2=fill?s0*1.5:s0;for(let q=0;q<3;q++){const a=r+q*2.094,px=x+Math.cos(a)*s2,py=y+Math.sin(a)*s2;q?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath()}
   const col=k.slice(0,-2);if(fill){cx.fillStyle=col;cx.fill()}else{cx.strokeStyle=col;cx.stroke()}}
  cx.globalAlpha=1;
  if(document.hidden||wel.hidden){running=false;return}
  requestAnimationFrame(frame)}
 // Letras interactivas
 const pos=e=>{MP.x=e.clientX;MP.y=e.clientY};
 wel.addEventListener('pointermove',e=>{pos(e);MP.on=true},{passive:true});
 wel.addEventListener('pointerleave',()=>{MP.on=false});
 wel.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')MP.on=false});
 wel.addEventListener('pointerdown',e=>{if(e.target.closest('button')||!burst||reduced||done)return;pos(e);MP.on=e.pointerType==='mouse';
  const now=(performance.now()-T0)/1000;if(now<BT+.7){doBurst(BT);return}
  for(const p of P){if(p.out||p.a<=0)continue;const dx=p.x-MP.x,dy=p.y-MP.y,d=Math.hypot(dx,dy)||1,v=(900+Math.random()*500)/(d/90+1)+120+Math.random()*160,a=Math.atan2(dy,dx)+(Math.random()-.5)*.6;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;p.ex=1;p.gl=Math.min(1,1.4-d/600)}
  if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!wel.hidden&&!running){running=true;last=performance.now();requestAnimationFrame(frame)}});
 let rT;addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{netSize();if(wel.hidden)return;size();buildEcg();const tp=textPts(P.length),hp=heartPts(P.length);P.forEach((p,i)=>{p.tx=tp[i][0];p.ty=tp[i][1];p.hx=hp[i][0];p.hy=hp[i][1]})},150)});
 /* Al tocar Comenzar: las letras se vuelven corazón, late dos veces con ondas de choque, un trazo de monitor cruza toda la pantalla y estalla en luz */
 let leave=false,LT0=0,SW=[],boom=false;
 function buildSweep(){const hy=CY(),A=Math.min(H*.22,170),n=3,seg=W/n;SW=[];for(let i=0;i<=1200;i++){const x=i/1200*W,u=(x%seg)/seg;SW.push([x,hy-A*f(u)])}}
 function finishEnter(){P.forEach(p=>{const a=Math.atan2(p.y-CY(),p.x-W/2)+(Math.random()-.5)*.5,v=700+Math.random()*1300;p.out=true;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v;p.c=Math.random()<.5?'#ffffff':p.fc});boom=true;
  wel.classList.add('out','boom');route();hold('pantalla',1100);if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}
  setTimeout(()=>{running=false;leave=false;wel.hidden=true;wel.classList.remove('boom');netOn=!AHORRO;netLoop();setTimeout(avisoCheck,250)},900)}
 function enter(){if(done)return;done=true;sessionStorage.setItem('ekg_w','1');wt.classList.remove('on');
  if(reduced||!running){P.forEach(p=>{const a=Math.atan2(p.y-CY(),p.x-W/2),v=500+Math.random()*900;p.out=true;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v});
   wel.classList.add('out');route();hold('pantalla',900);setTimeout(()=>{running=false;wel.hidden=true;netOn=!AHORRO;netLoop();setTimeout(avisoCheck,250)},reduced?0:760);return}
  leave=true;boom=false;LT0=performance.now();buildSweep();P.forEach(p=>{p.out=false;p.ex=0;p.gl=0;p.a=Math.max(p.a,.6)});
  if(navigator.vibrate)try{navigator.vibrate([0,20,90,18])}catch(e){}
  try{if(store.get('monSound',false)){const C=window.AudioContext||window.webkitAudioContext,ac=new C();[0.62,0.8].forEach(t0=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(0,ac.currentTime+t0);g.gain.linearRampToValueAtTime(.06,ac.currentTime+t0+.01);g.gain.linearRampToValueAtTime(0,ac.currentTime+t0+.09);o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t0);o.stop(ac.currentTime+t0+.12)})}}catch(e){}
  setTimeout(finishEnter,1320)}
 function leaveFrame(now,dt,dark){const lt=(now-LT0)/1000,hx=W/2,hy=CY();
  cx.fillStyle=`rgba(${dark?'0,0,0':'12,16,28'},${Math.min(dark?.55:.4,lt*.9)*(boom?Math.max(0,1-(lt-1.32)*2):1)})`;cx.fillRect(0,0,W,H);
  const beat=.2*bump(lt,.62,.045)+.13*bump(lt,.8,.045),sc=1+beat;
  [[.62,'255,55,95',4],[.8,'41,151,255',3],[1.32,'255,255,255',6]].forEach(([t0,c,w])=>{const k=(lt-t0)/.75;if(k>0&&k<1){cx.strokeStyle=`rgba(${c},${(1-k)*.85})`;cx.lineWidth=w*(1-k)+1;cx.beginPath();cx.arc(hx,hy,24+k*Math.max(W,H)*.7,0,6.3);cx.stroke()}});
  if(lt>.48&&lt<1.75){const pr=Math.min(1,.5-Math.cos(Math.min(1,(lt-.48)/.8)*Math.PI)/2),n=Math.max(1,Math.floor(pr*(SW.length-1))),fade=lt>1.3?Math.max(0,1-(lt-1.3)/.45):1;
   const gr=cx.createLinearGradient(0,0,W,0);gr.addColorStop(0,'rgba(48,209,88,0)');gr.addColorStop(.25,'#30d158');gr.addColorStop(.6,'#2997ff');gr.addColorStop(1,'#ff375f');
   cx.globalAlpha=fade;cx.shadowColor='#2997ff';cx.shadowBlur=16;cx.strokeStyle=gr;cx.lineWidth=3.2;cx.lineJoin='round';cx.lineCap='round';cx.beginPath();for(let i=Math.max(0,n-520);i<=n;i++){const q=SW[i];i===Math.max(0,n-520)?cx.moveTo(q[0],q[1]):cx.lineTo(q[0],q[1])}cx.stroke();
   const hp=SW[n];cx.fillStyle='#fff';cx.shadowBlur=26;cx.beginPath();cx.arc(hp[0],hp[1],5,0,6.3);cx.fill();cx.shadowBlur=0;cx.globalAlpha=1}
  const kk=1-Math.pow(.0006,dt),grp=new Map();
  for(const p of P){if(p.out){p.vx*=.975;p.vy*=.975;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a=Math.max(0,p.a-dt*1.1)}else{p.x+=(p.hx-p.x)*kk;p.y+=(p.hy-p.y)*kk;p.a=Math.min(1,p.a+dt*2);if(lt>.3)p.c=HCOL[(p.r*10|0)%HCOL.length]}
   if(p.a<=0)continue;const rx=hx+(p.x-hx)*(p.out?1:sc),ry=hy+(p.y-hy)*(p.out?1:sc);let g=grp.get(p.c);if(!g){g=[];grp.set(p.c,g)}g.push(rx,ry,p.s*(p.out?1.2:1),p.a)}
  for(const [c,g] of grp){cx.fillStyle=c;for(let i=0;i<g.length;i+=4){cx.globalAlpha=g[i+3];const z=g[i+2];cx.fillRect(g[i]-z/2,g[i+1]-z/2,z,z)}}cx.globalAlpha=1;
  if(beat>.02){const rg=cx.createRadialGradient(hx,hy,0,hx,hy,Math.min(W,H)*.35);rg.addColorStop(0,`rgba(255,55,95,${beat*1.6})`);rg.addColorStop(1,'rgba(255,55,95,0)');cx.fillStyle=rg;cx.fillRect(0,0,W,H)}
  if(lt>1.3&&lt<1.9){const k=(lt-1.3)/.6;const rg=cx.createRadialGradient(hx,hy,0,hx,hy,60+k*Math.max(W,H));rg.addColorStop(0,`rgba(255,255,255,${(1-k)*.95})`);rg.addColorStop(.35,`rgba(41,151,255,${(1-k)*.5})`);rg.addColorStop(1,'rgba(41,151,255,0)');cx.fillStyle=rg;cx.fillRect(0,0,W,H)}}
 function show(){leave=false;boom=false;wel.style.transition='none';wel.hidden=false;wel.classList.remove('out','shake','boom');wel.offsetHeight;wel.style.transition='';$('#wgreet').textContent=saludo();netOn=false;start()}
 function init(){$('#waviso').textContent=AVISO;$('#wgreet').textContent=saludo();$('#wgo').onclick=enter;
  addEventListener('keydown',e=>{if(e.key==='Enter'&&!wel.hidden&&!done)enter()});
  $('#logo').addEventListener('click',e=>{e.preventDefault();if(location.hash!=='#inicio')history.replaceState(null,'','#inicio');if(current!=='inicio')route();show()});
  if(sessionStorage.getItem('ekg_w')){wel.hidden=true;route();netOn=!AHORRO;netLoop();setTimeout(avisoCheck,600);return}
  route();(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start)}
 return{init,show};
})();
document.addEventListener('DOMContentLoaded',WEL.init);

/* ---------- Modo ahorro: sin fondo animado, para celulares sencillos (el vidrio se queda) ---------- */
const AH_AUTO=!!((navigator.deviceMemory&&navigator.deviceMemory<=3)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2));
let AHORRO=store.get('ahorro',null);if(AHORRO==null)AHORRO=AH_AUTO;root.classList.toggle('ahorro',AHORRO);
function setAhorro(v){AHORRO=!!v;store.set('ahorro',AHORRO);root.classList.toggle('ahorro',AHORRO);if(AHORRO){netOn=false}else if($('#welcome').hidden){netOn=true;netLoop()}const b=$('#ahBtn');if(b)b.innerHTML=ahTxt()}
const ahTxt=()=>`${svgI('bolt',18)}Modo ahorro: ${AHORRO?'activado':'apagado'}`;
window.setAhorro=setAhorro;window.getAhorro=()=>AHORRO;

/* ---------- Recorrido guiado: resalta cada zona con una explicación breve ---------- */
function startTour(key,steps){let i=0;const old=$('#tour');if(old)old.remove();const ov=document.createElement('div');ov.id='tour';ov.className='tour';
 ov.innerHTML=`<div class="tour-hole"></div><div class="tour-card" role="dialog" aria-live="polite"><p class="tour-n"></p><h3></h3><p class="tour-t"></p><div class="tour-b"><button class="tour-skip">Saltar</button><span class="tour-dots"></span><button class="pill tour-next">Siguiente</button></div></div>`;
 document.body.appendChild(ov);hold('hoja');const hole=$('.tour-hole',ov),cardEl=$('.tour-card',ov);
 const vis=el=>{if(!el)return null;const r=el.getBoundingClientRect();return r.width>4&&r.height>4?r:null};
 const show=()=>{const st=steps[i];let el=st.sel?document.querySelector(st.sel):null;if(el&&!vis(el)&&st.alt)el=document.querySelector(st.alt);
  if(el&&vis(el)){try{el.scrollIntoView({block:'center',behavior:'instant'})}catch(e){el.scrollIntoView()}}
  requestAnimationFrame(()=>{const r=vis(el),p=6,W=innerWidth,H=innerHeight;
   hole.classList.toggle('none',!r);if(r)Object.assign(hole.style,{left:r.left-p+'px',top:r.top-p+'px',width:r.width+2*p+'px',height:r.height+2*p+'px'});else Object.assign(hole.style,{left:W/2+'px',top:H/2+'px',width:'0px',height:'0px'});
   $('.tour-n',ov).textContent=`Paso ${i+1} de ${steps.length}`;$('h3',ov).textContent=st.t;$('.tour-t',ov).innerHTML=st.d;$('.tour-next',ov).textContent=i===steps.length-1?'Empezar':'Siguiente';
   $('.tour-dots',ov).innerHTML=steps.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('');
   const cw=Math.min(380,W-24);cardEl.style.width=cw+'px';const ch=cardEl.offsetHeight||190;let top,left;
   if(!r){top=(H-ch)/2;left=(W-cw)/2}else{left=Math.max(12,Math.min(W-cw-12,r.left+r.width/2-cw/2));top=r.bottom+14+ch<H-8?r.bottom+14:r.top-14-ch>8?r.top-14-ch:Math.max(8,H-ch-12);
    if(r.width>W*.6&&r.height>H*.45){top=Math.max(8,H-ch-12)}}
   Object.assign(cardEl.style,{left:left+'px',top:top+'px'})})};
 const end=()=>{store.set('tour_'+key,true);release('hoja',300);ov.classList.remove('on');setTimeout(()=>ov.remove(),300);removeEventListener('resize',show)};
 $('.tour-next',ov).onclick=()=>{if(i<steps.length-1){i++;show()}else end()};$('.tour-skip',ov).onclick=end;
 addEventListener('resize',show);requestAnimationFrame(()=>{ov.classList.add('on');show()})}
function tour(key,steps,force){if(!force&&(store.get('tour_'+key,false)||/^aprender/.test(key)&&current!=='aprender'))return;if(!store.get('aviso',false)||!$('#welcome').hidden)return;startTour(key,steps)}
window.tour=tour;
const TOUR_APR=[
 {t:'Aprender a leer',d:'Aquí está todo lo de teoría y práctica. Te enseño dónde está cada cosa en 30 segundos.'},
 {sel:'.subs .card:nth-child(1)',t:'Fundamentos',d:'Si empiezas de cero, empieza aquí: el papel, las derivaciones y cada onda del latido.'},
 {sel:'.subs .card:nth-child(2)',t:'Lectura en 7 pasos',d:'El método para leer cualquier electrocardiograma, con calculadoras de frecuencia, eje y QT.'},
 {sel:'.subs .card:nth-child(3)',t:'Atlas de los 36 ritmos',d:'Una ficha por ritmo. Desde cada ficha puedes abrir el ritmo en el monitor.'},
 {sel:'.subs .card:nth-child(4)',t:'Casos clínicos',d:'Casos de lectura con 12 derivaciones y casos de guardia con decisiones por etapas.'},
 {sel:'.subs .card:nth-child(5)',t:'Práctica',d:'Práctica rápida, modo examen, contrarreloj y tarjetas de repaso.'},
 {sel:'.subs .card:nth-child(6)',t:'Mi progreso',d:'Tus aciertos, tu racha y los ritmos que más fallas. Aquí también descargas el <b>respaldo</b> de tu avance.'}];

/* ---------- Hojas: aviso de uso educativo y novedades ---------- */
function sheet(html,onOk,dismiss=true){let w=$('#sheet');if(w)w.remove();w=document.createElement('div');w.id='sheet';w.className='sheet-wrap';
 w.innerHTML=`<div class="sheet glass" role="dialog">${html}</div>`;document.body.appendChild(w);hold('hoja');requestAnimationFrame(()=>w.classList.add('on'));
 const close=()=>{w.classList.remove('on');release('hoja',400);setTimeout(()=>w.remove(),350);onOk&&onOk()};$('#sheetOk').onclick=close;if(dismiss)w.onclick=e=>{if(e.target===w)close()}}
function avisoCheck(){if(store.get('avisoNo',false)&&store.get('aviso',false)||sessionStorage.getItem('ekg_av')){checkNovedades();return}
 sheet(`<p class="date">Antes de empezar</p><h2>Solo es una herramienta</h2><p class="avtx">${AVISO}</p><p class="avtx2">Los trazos son sintéticos y los casos son ficticios. <b>Verifica siempre la información</b>: las dosis y los criterios vienen de bibliografía médica, pero confírmalos con la guía vigente y el protocolo de tu institución.</p><label class="nomas"><input type="checkbox" id="avNo"><i></i><span>No volver a mostrar</span></label><button class="pill" id="sheetOk">Entiendo y acepto</button>`,()=>{store.set('aviso',true);sessionStorage.setItem('ekg_av','1');setTimeout(checkNovedades,500)},false);
 const cb=$('#avNo');if(cb)cb.onchange=()=>store.set('avisoNo',cb.checked)}

/* ---------- Pestañita de nueva actualización ---------- */
function updPill(txt,fn){let p=$('#upd');if(!p){p=document.createElement('button');p.id='upd';p.className='upd';document.body.appendChild(p)}
 p.innerHTML=`<i></i><span>${txt}</span>`;p.onclick=fn;p.classList.toggle('hid',location.hash==='#monitor');requestAnimationFrame(()=>p.classList.add('on'))}
function hideUpd(){const p=$('#upd');if(p){p.classList.remove('on');setTimeout(()=>p.remove(),400)}}
function novedades(){hideUpd();store.set('visto',VERSION);const[v,l]=NOVEDADES[0];
 sheet(`<p class="date">Nueva actualización</p><h2>${v}</h2><ul class="plan">${l.map(x=>`<li>${x}</li>`).join('')}</ul><button class="pill" id="sheetOk">Entendido</button>`)}
function checkNovedades(){const seen=store.get('visto',null);
 if(seen===VERSION)return;if(!seen&&!VISITANTE_PREVIO){store.set('visto',VERSION);return}
 updPill('Nueva actualización · '+VERSION,novedades)}
addEventListener('hashchange',()=>{const p=$('#upd');if(p)p.classList.toggle('hid',location.hash==='#monitor')});

/* ---------- Funcionamiento sin internet ---------- */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>{
 const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').then(reg=>{
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
  setInterval(()=>reg.update().catch(()=>{}),30*60*1000);
 }).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)updPill('Nueva actualización lista · Toca para cargarla',()=>location.reload())});
});
