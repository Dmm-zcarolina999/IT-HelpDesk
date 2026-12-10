import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;

/**
 * Prueba automática de la validación de POST /api/tickets.
 * Con el servidor iniciado, ejecutar desde la raíz del proyecto:
 *     java tests/ValidationTest.java
 * Todas las peticiones son inválidas, así que no se crea ninguna incidencia.
 */
public class ValidationTest {
    static final String URL = "http://localhost:8080/api/tickets";
    static final HttpClient client = HttpClient.newHttpClient();
    static int fallos = 0;

    static String enc(String s) { return URLEncoder.encode(s, StandardCharsets.UTF_8); }

    static int post(String title, String description, String priority) throws Exception {
        String body = "title=" + enc(title) + "&description=" + enc(description) + "&priority=" + enc(priority);
        HttpRequest request = HttpRequest.newBuilder(URI.create(URL))
                .header("Content-Type", "application/x-www-form-urlencoded")
                .POST(HttpRequest.BodyPublishers.ofString(body)).build();
        return client.send(request, HttpResponse.BodyHandlers.ofString()).statusCode();
    }

    static void esperar(String nombre, int esperado, int recibido) {
        if (esperado == recibido) System.out.println("OK    " + nombre);
        else { System.out.println("FALLO " + nombre + " (esperado " + esperado + ", recibido " + recibido + ")"); fallos++; }
    }

    public static void main(String[] args) throws Exception {
        esperar("título vacío", 400, post("", "Descripción válida", "Media"));
        esperar("título solo con espacios", 400, post("   ", "Descripción válida", "Media"));
        esperar("título de 101 caracteres", 400, post("a".repeat(101), "Descripción válida", "Media"));
        esperar("descripción vacía", 400, post("Título válido", "", "Media"));
        esperar("descripción de 1001 caracteres", 400, post("Título válido", "a".repeat(1001), "Media"));
        esperar("prioridad desconocida", 400, post("Título válido", "Descripción válida", "Urgente"));
        System.out.println(fallos == 0 ? "Todas las pruebas de validación han pasado" : fallos + " prueba(s) han fallado");
        if (fallos > 0) System.exit(1);
    }
}
