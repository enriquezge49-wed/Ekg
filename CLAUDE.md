# GECHIEN: EKG, guía para trabajar en este repositorio

Aplicación web sin paso de armado: HTML, CSS y JavaScript directos. `main` es lo publicado en GitHub Pages: https://enriquezge49-wed.github.io/Ekg/

## Reglas

- Responder y escribir en español. Sin siglas ni abreviaturas en los textos de la app; si son indispensables, con su significado.
- No cambiar nada sin que el autor lo pida. No subir a `main` sin su autorización para esa versión: subir a `main` publica la app a los usuarios.
- Los cambios de diseño se enseñan primero como muestra.
- Todo contenido médico nuevo lleva bibliografía médica vigente y redacción propia. Las dosis se cotejan con la guía antes de publicar.
- El monitor no se rediseña salvo que se pida.
- No borrar ni renombrar claves `ekg_` de localStorage: ahí está el avance de los usuarios.
- No cambiar el orden de las preguntas en `v21-preguntas.js`: su identificador depende del orden.
- Solo tocar esta aplicación, no otras del autor.

## Para publicar una versión

1. `VERSION` y la primera entrada de `NOVEDADES` en `app.js`.
2. `CACHE` en `sw.js`, y agregar a la lista `APP` cada archivo nuevo. Si falta uno, la app no lo tiene sin internet.
3. Sección de la versión en `README.md`.
4. Probar en Chrome: actualización desde la versión publicada sin perder avance, apertura sin internet, celular y computadora, modo claro y oscuro, y sin errores en la consola.
5. Tras subir a `main`, comprobar que `sw.js` publicado ya trae la versión nueva.

## Dónde está cada cosa

La lista de archivos y el historial de decisiones técnicas están en `README.md`. El código del escáner retirado está en la rama `escaner-guardado`.
