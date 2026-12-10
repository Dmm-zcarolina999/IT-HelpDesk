# Pruebas manuales
Con el servidor iniciado:
1. Crear una incidencia válida: aparece con estado Abierta.
2. Intentar enviar campos vacíos: se rechaza.
3. Cambiar estado: se actualiza el contador.
4. Buscar un título y filtrar por estado: se muestran las coincidencias.
5. Reiniciar Java: se conservan los datos.
6. Eliminar una incidencia: desaparece y no vuelve tras reiniciar.
7. Abrir /api/tickets en el navegador: se obtiene JSON.

## Prioridad
8. Crear una incidencia con prioridad Baja: en la tarjeta aparece Prioridad: Baja.
9. Crear una incidencia sin tocar la prioridad: se guarda con Media, que es el valor por defecto.
10. Crear una incidencia con prioridad Alta: en la tarjeta aparece Prioridad: Alta.
11. Reiniciar Java: cada incidencia conserva su prioridad.

## Estado
12. Una incidencia nueva siempre empieza en estado Abierta.
13. Cambiar una incidencia de Abierta a En curso: el contador En curso sube y el de Abierta baja.
14. Cambiar una incidencia a Resuelta: el contador Resuelta sube y los otros se ajustan.
15. Volver a poner Abierta una incidencia Resuelta: los tres contadores suman el total de incidencias.
16. Filtrar por cada estado: solo se muestran las incidencias de ese estado.
17. Cambiar el estado y reiniciar Java: el nuevo estado se conserva.

## Pruebas automáticas
Con el servidor iniciado, desde la raíz del proyecto:
- java tests/ValidationTest.java: comprueba que se rechazan títulos y descripciones vacíos o demasiado largos y prioridades no válidas.
- java tests/ApiTest.java: comprueba crear, cambiar estado y eliminar una incidencia.

## Pruebas manuales de la edición (versión 2.0)
Con el servidor iniciado y al menos una incidencia creada. La numeración continúa la de la lista anterior (última: 17).

18. Pulsar Editar en una incidencia: la tarjeta pasa a un formulario con el título y la descripción actuales. Resultado esperado: los campos aparecen rellenos.
19. Cambiar título y descripción y pulsar Guardar: resultado esperado: mensaje verde "Cambios guardados." y la tarjeta muestra los textos nuevos.
20. Recargar la página tras editar: resultado esperado: los cambios se conservan.
21. Reiniciar el servidor tras editar: resultado esperado: los cambios se conservan (se guardan en data/tickets.tsv).
22. Pulsar Editar y luego Cancelar: resultado esperado: la tarjeta vuelve a su estado anterior sin cambios.
23. Editar dejando el título vacío: resultado esperado: el navegador no deja enviar el formulario.
24. Editar con un título de más de 100 caracteres o una descripción de más de 1000: resultado esperado: el formulario no deja escribir más (límite del campo); si se fuerza por la API, el servidor responde 400 con "Datos de incidencia no válidos".
25. Editar el texto y comprobar que el estado y la prioridad de la incidencia no cambian: resultado esperado: se mantienen.
26. Cambiar solo el estado con el selector después de editar: resultado esperado: el título y la descripción editados no se pierden.

## Checklist final de regresión (versión 2.0)
Se repasan todas las funciones de la aplicación con el servidor iniciado y la base vacía (borrar data/tickets.tsv antes de empezar). Resultado de la última ejecución: 10/12/2026, comprobada en un entorno local con un navegador automatizado (Playwright) y las pruebas automáticas. Conviene repetirla a mano antes de la entrega.

| N.º | Función | Qué se comprueba | Resultado |
|---|---|---|---|
| 1 | Crear | Se crean 3 incidencias válidas y aparecen con estado Abierta | OK |
| 2 | Mensajes | Aparece el mensaje de éxito con estilo propio y desaparece solo | OK |
| 3 | Contador | El contador de caracteres se actualiza al escribir | OK |
| 4 | Validación | Con el título vacío no se crea nada | OK |
| 5 | Estado | Cambiar el estado actualiza los contadores del panel | OK |
| 6 | Búsqueda | Buscar por texto muestra solo las coincidencias | OK |
| 7 | Filtro estado | El filtro por estado funciona | OK |
| 8 | Filtro prioridad | El filtro por prioridad funciona | OK |
| 9 | Limpiar | El botón Limpiar restablece búsqueda y filtros | OK |
| 10 | Orden | Se ordena por prioridad y por título | OK |
| 11 | Editar | Se cambia el título de una incidencia y se guarda | OK |
| 12 | Cancelar edición | Cancelar deja la incidencia sin cambios | OK |
| 13 | Fechas | Cada incidencia muestra fecha de creación y de modificación | OK |
| 14 | Estadísticas | El panel muestra el recuento por prioridad (1 Alta, 1 Media, 1 Baja) | OK |
| 15 | Modo oscuro | Se activa y se recuerda al recargar la página | OK |
| 16 | Exportar | El botón Exportar CSV descarga incidencias.csv que se abre con tildes | OK |
| 17 | Eliminar | Eliminar quita la incidencia de la lista | OK |
| 18 | Persistencia | Al reiniciar el servidor se conservan las incidencias | OK |
| 19 | Móvil | A 375 px de ancho no hay desplazamiento horizontal | OK |
| 20 | Datos antiguos | Un tickets.tsv de 5 columnas se carga y las incidencias muestran "sin fecha" | OK |
| 21 | Pruebas automáticas | java tests/ValidationTest.java y java tests/ApiTest.java pasan con el servidor en marcha | OK |

### Errores encontrados
- Ninguno en la última ejecución.
- No se ha comprobado con lector de pantalla ni en navegadores distintos de Chrome.
