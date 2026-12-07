package com.CampusCompanion.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.json.JsonParserFactory;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.time.Duration;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

/**
 * Polls KSU's public Passio GO feed for live shuttle positions and stores the latest
 * position of each bus in bus_positions. The mobile app only calls /api/shuttle/buses.
 */
@Service
@ConditionalOnProperty(name = "shuttle.live.enabled", havingValue = "true", matchIfMissing = true)
public class LiveBusPoller {
    private static final Logger log = LoggerFactory.getLogger(LiveBusPoller.class);
    private static final ZoneId CAMPUS_ZONE = ZoneId.of("America/New_York");
    private static final String SYSTEM_JSON = "{\"s0\":\"66\",\"sA\":1}"; // 66 = KSU on Passio GO

    private final JdbcTemplate jdbc;
    private final RestClient client;
    private final String baseUrl;
    private final long deviceId = ThreadLocalRandom.current().nextLong(100_000_000L, 999_999_999L);

    private boolean loggedSample = false;
    private int failures = 0;
    private int skipPolls = 0;

    public LiveBusPoller(JdbcTemplate jdbc,
                         @Value("${shuttle.live.base-url:https://passiogo.com/mapGetData.php}") String baseUrl) {
        this.jdbc = jdbc;
        this.baseUrl = baseUrl;
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(5));
        factory.setReadTimeout(Duration.ofSeconds(8));
        this.client = RestClient.builder().requestFactory(factory).build();
    }

    // Every 15 seconds. Outside service hours there is nothing to poll.
    @Scheduled(initialDelay = 20_000, fixedDelayString = "PT15S")
    public void poll() {
        LocalTime now = LocalTime.now(CAMPUS_ZONE);
        if (now.isBefore(LocalTime.of(6, 30)) || now.isAfter(LocalTime.of(23, 45))) {
            return;
        }
        if (skipPolls > 0) {      // back off after repeated failures
            skipPolls--;
            return;
        }
        try {
            MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
            form.add("json", SYSTEM_JSON);
            String body = client.post()
                    .uri(baseUrl + "?getBuses=1&deviceId={d}&speed=1", deviceId)
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(form)
                    .retrieve()
                    .body(String.class);

            if (!loggedSample) {
                loggedSample = true;
                log.info("First live-bus response ({} chars): {}", body == null ? 0 : body.length(),
                        body == null ? "" : body.substring(0, Math.min(body.length(), 400)));
            }

            int stored = store(body);
            failures = 0;
            if (stored > 0) {
                log.info("Live buses updated: {}", stored);
            }
            jdbc.update("delete from bus_positions where updated_at < now() - interval '10 minutes'");
        } catch (Exception e) {
            failures++;
            log.warn("Live bus poll failed ({}): {}", failures, e.getMessage());
            if (failures >= 5) {
                skipPolls = 20;   // wait about 5 minutes
                failures = 0;
            }
        }
    }

    private int store(String body) {
        if (body == null || body.isBlank() || !body.trim().startsWith("{")) {
            return 0;
        }
        Map<String, Object> root = JsonParserFactory.getJsonParser().parseMap(body);
        List<Map<?, ?>> buses = new ArrayList<>();
        collect(root, buses);

        int stored = 0;
        for (Map<?, ?> b : buses) {
            Double lat = number(b.get("latitude"));
            Double lng = number(b.get("longitude"));
            if (lat == null || lng == null || (lat == 0 && lng == 0)) continue;

            String id = text(b.get("busId"), b.get("id"), b.get("deviceId"), b.get("busName"), b.get("bus"));
            if (id == null) continue;
            String name = text(b.get("busName"), b.get("bus"), b.get("name"));
            String passioRoute = text(b.get("routeId"));

            String slug = null;
            if (passioRoute != null) {
                List<String> slugs = jdbc.queryForList(
                        "select slug from bus_routes where source_id = ?", String.class, passioRoute);
                slug = slugs.isEmpty() ? null : slugs.get(0);
            }
            if (slug == null) continue;   // not one of our Marietta routes

            Object course = b.get("calculatedCourse") != null ? b.get("calculatedCourse") : b.get("course");
            jdbc.update("insert into bus_positions "
                    + "(bus_id, name, route_slug, latitude, longitude, heading, speed, updated_at) "
                    + "values (?, ?, ?, ?, ?, ?, ?, now()) "
                    + "on conflict (bus_id) do update set name = excluded.name, "
                    + "route_slug = excluded.route_slug, latitude = excluded.latitude, "
                    + "longitude = excluded.longitude, heading = excluded.heading, "
                    + "speed = excluded.speed, updated_at = now()",
                    id, name, slug, lat, lng, number(course), number(b.get("speed")));
            stored++;
        }
        return stored;
    }

    /** Walks the JSON and collects every object that has both latitude and longitude. */
    private void collect(Object node, List<Map<?, ?>> out) {
        if (node instanceof Map<?, ?> m) {
            if (m.containsKey("latitude") && m.containsKey("longitude")) {
                out.add(m);
            }
            for (Object v : m.values()) collect(v, out);
        } else if (node instanceof List<?> l) {
            for (Object v : l) collect(v, out);
        }
    }

    private static Double number(Object o) {
        if (o == null) return null;
        try {
            return Double.parseDouble(o.toString());
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private static String text(Object... candidates) {
        for (Object c : candidates) {
            if (c != null && !c.toString().isBlank() && !"0".equals(c.toString())) return c.toString();
        }
        return null;
    }
}