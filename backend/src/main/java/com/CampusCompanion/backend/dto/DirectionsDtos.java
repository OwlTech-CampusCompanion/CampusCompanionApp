package com.campuscompanion.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;

public final class DirectionsDtos {

    private DirectionsDtos() {}

    /** What our API returns. path is a list of [latitude, longitude] points. */
    public record DirectionsResponse(double distanceMeters, double durationSeconds,
                                     List<List<Double>> path) {}

    // What the routing server sends back (only the parts we use)
    @JsonIgnoreProperties(ignoreUnknown = true)
    public record RoutingResponse(String code, List<RoutingRoute> routes) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record RoutingRoute(double distance, double duration, RoutingGeometry geometry) {}

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record RoutingGeometry(List<List<Double>> coordinates) {}
}