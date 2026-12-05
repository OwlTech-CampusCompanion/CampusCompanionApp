package com.campuscompanion.backend.dto;

import com.fasterxml.jackson.annotation.JsonRawValue;

import java.util.List;
import java.util.UUID;

public final class ShuttleDtos {

    private ShuttleDtos() {}

    public record StopResponse(UUID id, String name, double latitude, double longitude, int order) {}

    /** hours is {"mon":[["07:30","18:00"]],...}; path is [[lat,lng],...] to draw the route line */
    public record RouteResponse(UUID id, String slug, String name, String color,
                                @JsonRawValue String hours, @JsonRawValue String path,
                                List<StopResponse> stops) {}
}