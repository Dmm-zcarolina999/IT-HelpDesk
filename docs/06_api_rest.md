# API REST

El servidor (HelpDesk.java) expone la API en http://localhost:8080/api/tickets. Las peticiones POST y PATCH envían los datos como formulario (application/x-www-form-urlencoded) de hasta 16384 bytes. Las respuestas son JSON en UTF-8.

## Modelo de incidencia

| Campo | Tipo | Descripción |
|---|---|---|
| id | texto (UUID) | Identificador único generado por el servidor |
| title | texto | Título, entre 1 y 100 caracteres |
| description | texto | Descripción, entre 1 y 1000 caracteres |
| priority | texto | Baja, Media o Alta |
| status | texto | Abierta, En curso o Resuelta |

## Endpoints

### GET /api/tickets

Devuelve la lista de incidencias.

- Respuesta 200: lista JSON con las incidencias.

```json
[{"id":"0b1c...","title":"Sin red","description":"No hay internet en el aula 3","priority":"Alta","status":"Abierta"}]
```

### POST /api/tickets

Crea una incidencia con estado inicial Abierta.

- Parámetros: title, description y priority.
- Respuesta 201: la incidencia creada.
- Respuesta 400: datos no válidos (vacíos, demasiado largos o prioridad desconocida).

```
curl -X POST http://localhost:8080/api/tickets -d "title=Sin red&description=No hay internet&priority=Alta"
```

### PATCH /api/tickets/{id}

Cambia el estado de una incidencia.

- Parámetro: status (Abierta, En curso o Resuelta).
- Respuesta 200: la incidencia actualizada.
- Respuesta 400: estado no válido.
- Respuesta 404: la incidencia no existe.

```
curl -X PATCH http://localhost:8080/api/tickets/ID -d "status=Resuelta"
```

### DELETE /api/tickets/{id}

Elimina una incidencia.

- Respuesta 200: {"ok":true}
- Respuesta 404: la incidencia no existe.

## Errores

Los errores devuelven un JSON con el campo error, por ejemplo {"error":"Estado no válido"}.

| Código | Cuándo ocurre |
|---|---|
| 400 | Datos no válidos o petición demasiado grande |
| 404 | Ruta o incidencia no encontrada |
| 405 | Método HTTP no permitido |
| 500 | Error de almacenamiento al guardar |
