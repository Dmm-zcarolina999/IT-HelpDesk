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
