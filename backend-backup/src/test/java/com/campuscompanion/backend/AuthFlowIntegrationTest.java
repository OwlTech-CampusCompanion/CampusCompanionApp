package com.campuscompanion.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class AuthFlowIntegrationTest {

    @Value("${local.server.port}")
    private int port;

    private final HttpClient http = HttpClient.newHttpClient();

    private HttpResponse<String> send(String method, String path, String body, String token) throws Exception {
        HttpRequest.Builder b = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
                .header("Content-Type", "application/json");
        if (token != null) {
            b.header("Authorization", "Bearer " + token);
        }
        b.method(method, body == null
                ? HttpRequest.BodyPublishers.noBody()
                : HttpRequest.BodyPublishers.ofString(body));
        return http.send(b.build(), HttpResponse.BodyHandlers.ofString());
    }

    private String newEmail() {
        return "test" + UUID.randomUUID().toString().substring(0, 8) + "@students.kennesaw.edu";
    }

    private String signupBody(String email) {
        return "{\"email\":\"" + email + "\",\"fullName\":\"Test User\","
                + "\"password\":\"password123\",\"confirmPassword\":\"password123\"}";
    }

    private String loginBody(String email, String password) {
        return "{\"email\":\"" + email + "\",\"password\":\"" + password + "\"}";
    }

    private String tokenFrom(String json) {
        Matcher m = Pattern.compile("\"token\"\\s*:\\s*\"([^\"]+)\"").matcher(json);
        assertThat(m.find()).as("response should contain a token: " + json).isTrue();
        return m.group(1);
    }

    @Test
    void signupLoginAndMeWorkTogether() throws Exception {
        String email = newEmail();

        HttpResponse<String> signup = send("POST", "/api/auth/signup", signupBody(email), null);
        assertThat(signup.statusCode()).isEqualTo(201);
        assertThat(tokenFrom(signup.body())).isNotBlank();

        HttpResponse<String> login = send("POST", "/api/auth/login", loginBody(email, "password123"), null);
        assertThat(login.statusCode()).isEqualTo(200);
        String token = tokenFrom(login.body());

        HttpResponse<String> me = send("GET", "/api/users/me", null, token);
        assertThat(me.statusCode()).isEqualTo(200);
        assertThat(me.body()).contains(email);
    }

    @Test
    void protectedRouteWithoutATokenIsRejected() throws Exception {
        assertThat(send("GET", "/api/users/me", null, null).statusCode()).isEqualTo(401);
    }

    @Test
    void nonKsuEmailIsRejected() throws Exception {
        String body = signupBody("someone@gmail.com");
        assertThat(send("POST", "/api/auth/signup", body, null).statusCode()).isEqualTo(400);
    }

    @Test
    void wrongPasswordIsRejected() throws Exception {
        String email = newEmail();
        send("POST", "/api/auth/signup", signupBody(email), null);
        assertThat(send("POST", "/api/auth/login", loginBody(email, "wrongpassword"), null).statusCode())
                .isEqualTo(401);
    }

    @Test
    void duplicateSignupIsRejected() throws Exception {
        String email = newEmail();
        assertThat(send("POST", "/api/auth/signup", signupBody(email), null).statusCode()).isEqualTo(201);
        assertThat(send("POST", "/api/auth/signup", signupBody(email), null).statusCode()).isEqualTo(409);
    }
}