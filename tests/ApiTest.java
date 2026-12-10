import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;

/**
 * Prueba automática de la API: crear (POST), cambiar estado (PATCH) y eliminar (DELETE).
 * Con el servidor iniciado, ejecutar desde la raíz del proyecto:
 *     java tests/ApiTest.java
 * La prueba crea una incidencia propia y la elimina al terminar.
 */
public class ApiTest {
    static final String URL = "http://localhost:8080/api/tickets";
    static final HttpClient client = HttpClient.newHttpClient();
    static int fallos = 0;
    static final char Q = 34;

    static String enc(String s) { return URLEncoder.encode(s, StandardCharsets.UTF_8); }

    static HttpResponse<String> enviar(String metodo, String ruta, String cuerpo) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create(URL + ruta))
                .header("Content-Type", "application/x-www-form-urlencoded");
        b.method(metodo, cuerpo == null ? HttpRequest.BodyPublishers.noBody() : HttpRequest.BodyPublishers.ofString(cuerpo));
        return client.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }

    static void comprobar(String nombre, boolean ok) {
        if (ok) System.out.println("OK    " + nombre);
        else { System.out.println("FALLO " + nombre); fallos++; }
    }

    public static void main(String[] args) throws Exception {
        String datos = "title=" + enc("Prueba automática") + "&description=" + enc("Incidencia creada por ApiTest") + "&priority=Alta";
        HttpResponse<String> creada = enviar("POST", "", datos);
        comprobar("POST crea la incidencia (201)", creada.statusCode() == 201);
        String clave = Q + "id" + Q + ":" + Q;
        int inicio = creada.body().indexOf(clave);
        if (inicio < 0) { System.out.println("FALLO no se recibió el id"); System.exit(1); }
        inicio += clave.length();
        String id = creada.body().substring(inicio, creada.body().indexOf(Q, inicio));
        comprobar("POST devuelve estado Abierta", creada.body().contains(Q + "status" + Q + ":" + Q + "Abierta" + Q));
        comprobar("GET incluye la incidencia", enviar("GET", "", null).body().contains(id));

        HttpResponse<String> cambiada = enviar("PATCH", "/" + id, "status=" + enc("En curso"));
        comprobar("PATCH cambia el estado (200)", cambiada.statusCode() == 200 && cambiada.body().contains(Q + "status" + Q + ":" + Q + "En curso" + Q));
        comprobar("PATCH con estado no válido (400)", enviar("PATCH", "/" + id, "status=Cerrada").statusCode() == 400);
        comprobar("PATCH de un id inexistente (404)", enviar("PATCH", "/no-existe", "status=Resuelta").statusCode() == 404);

        comprobar("DELETE elimina la incidencia (200)", enviar("DELETE", "/" + id, null).statusCode() == 200);
        comprobar("GET ya no incluye la incidencia", !enviar("GET", "", null).body().contains(id));
        comprobar("DELETE repetido devuelve 404", enviar("DELETE", "/" + id, null).statusCode() == 404);

        System.out.println(fallos == 0 ? "Todas las pruebas de la API han pasado" : fallos + " prueba(s) han fallado");
        if (fallos > 0) System.exit(1);
    }
}
