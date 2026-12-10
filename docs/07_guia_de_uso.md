# Guía de uso de la interfaz

Con el servidor iniciado (java -cp out HelpDesk), abre http://localhost:8080 en el navegador.

## Panel de estadísticas

En la parte superior hay tres tarjetas con el número de incidencias Abiertas, En curso y Resueltas. Se actualizan solas cada vez que se crea, cambia o elimina una incidencia.

## Crear una incidencia

1. En el panel Nueva incidencia escribe el Título (máximo 100 caracteres).
2. Escribe la Descripción (máximo 1000 caracteres).
3. Elige la Prioridad: Baja, Media o Alta (por defecto Media).
4. Pulsa Registrar incidencia. Aparece con estado Abierta y el mensaje Cambios guardados.

Si falta algún campo, el navegador avisa y no se envía el formulario.

## Buscar y filtrar

En el panel Incidencias registradas:

- Escribe en Buscar por texto para filtrar por título o descripción.
- Usa el desplegable de estado para ver solo las Abiertas, En curso o Resueltas.

Ambos filtros se combinan. Si no hay coincidencias se muestra No hay incidencias que mostrar.

## Cambiar el estado

Cada incidencia tiene un desplegable con sus tres estados. Al elegir uno se guarda al momento y se actualizan las tarjetas de estadísticas.

## Eliminar una incidencia

Pulsa el botón rojo Eliminar y confirma en el aviso. La incidencia desaparece y no vuelve al reiniciar el servidor.

## Capturas

Las capturas de pantalla de cada paso se añadirán en la carpeta docs/img/ y se enlazarán desde esta guía.
