package com.campuscompanion.backend.service;

import com.campuscompanion.backend.dto.DirectionsDtos.*;
import com.campuscompanion.backend.exception.ApiException;
import com.campuscompanion.backend.model.Building;
import com.campuscompanion.backend.repository.BuildingRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class DirectionsService {
    private static final long CACHE_TTL_MS = 10 * 60 * 1000L;
    private static final int CACHE_MAX_ENTRIES = 500;

    private final BuildingRepository buildings;
    private final RestClient client;
    private final String baseUrl;
    private final Map<String, Cached> cache = new ConcurrentHashMap<>();

    private record Cached(DirectionsResponse value, long storedAt) {}

    public DirectionsService(BuildingRepository buildings,
            @Value("${app.routing.base-url:https://routing.openstreetmap.de/routed-foot}") String baseUrl) {
        this.buildings = buildings;
        this.baseUrl = baseUrl;
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(3000);
        factory.setReadTimeout(5000);
        this.client = RestClient.builder()
                .requestFactory(factory)
                .defaultHeader("User-Agent", "CampusCompanion-SP30/1.0 (student project)")
                .build();
    }

    public DirectionsResponse directions(double fromLat, double fromLng,
                                         Double toLat, Double toLng, UUID toBuildingId) {
        if (toBuildingId != null) {
            Building b = buildings.findById(toBuildingId)
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Building not found"));
            toLat = b.getLatitude();
            toLng = b.getLongitude();
        }
        if (toLat == null || toLng == null) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Provide toBuildingId, or toLat and toLng");
        }
        checkRange(fromLat, fromLng);
        checkRange(toLat, toLng);

        String key = String.format(Locale.ROOT, "%.4f,%.4f;%.4f,%.4f", fromLat, fromLng, toLat, toLng);
        Cached hit = cache.get(key);
        if (hit != null && System.currentTimeMillis() - hit.storedAt() < CACHE_TTL_MS) {
            return hit.value();
        }

        // The routing server expects longitude,latitude order
        String url = String.format(Locale.ROOT,
                "%s/route/v1/foot/%.6f,%.6f;%.6f,%.6f?overview=full&geometries=geojson",
                baseUrl, fromLng, fromLat, toLng, toLat);

        RoutingResponse resp;
        try {
            resp = client.get().uri(URI.create(url)).retrieve().body(RoutingResponse.class);
        } catch (RestClientException e) {
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Directions are temporarily unavailable");
        }
        if (resp == null || !"Ok".equals(resp.code()) || resp.routes() == null || resp.routes().isEmpty()
                || resp.routes().get(0).geometry() == null
                || resp.routes().get(0).geometry().coordinates() == null) {
            throw new ApiException(HttpStatus.NOT_FOUND, "No walking route found");
        }

        RoutingRoute route = resp.routes().get(0);
        List<List<Double>> path = new ArrayList<>();
        for (List<Double> c : route.geometry().coordinates()) {
            path.add(List.of(c.get(1), c.get(0))); // flip to [latitude, longitude]
        }
        DirectionsResponse result = new DirectionsResponse(route.distance(), route.duration(), path);

        if (cache.size() >= CACHE_MAX_ENTRIES) {
            cache.clear();
        }
        cache.put(key, new Cached(result, System.currentTimeMillis()));
        return result;
    }

    private void checkRange(double lat, double lng) {
        if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Latitude or longitude is out of range");
        }
    }
}