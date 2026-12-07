package com.CampusCompanion.backend.dto;

import com.fasterxml.jackson.annotation.JsonRawValue;

import java.time.LocalDate;
import java.util.UUID;

public final class DiningDtos {

    private DiningDtos() {}

    /** hours is sent as a real JSON object, for example {"mon":[["07:00","21:00"]], ...} */
    public record DiningLocationResponse(UUID id, String name, UUID buildingId, String buildingName,
                                         Double latitude, Double longitude, String imageUrl,
                                         @JsonRawValue String hours) {}

    public record MenuItemResponse(UUID id, String name, String category,
                                   String mealPeriod, LocalDate date) {}
}