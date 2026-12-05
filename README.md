# Electrocardiograma

Versión 1.0: https://enriquezge49-wed.github.io/Ekg/

Aplicación para aprender a leer el electrocardiograma y practicar con un monitor de signos vitales interactivo. Funciona sin internet y se instala desde el navegador.

Realizado por Dr. Genaro Chicatti Enríquez, Médico Interno de Pregrado (IESIT). Colaborador: Dr. Juvenal.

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

Archivos: `app.js` (inicio y navegación), `monitor.js` y `ritmos.js` (monitor), `motor.js` (motor de trazos de GCHE2), `trazo.js` (trazos en papel), `leccion.js` (fundamentos, 7 pasos y casos de lectura), `fichas.js` y `casos-guardia.js` (contenido de GCHE2), `aprender.js` (atlas, casos, práctica, progreso y bibliografía).
