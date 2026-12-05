package com.campuscompanion.backend.service;

import com.campuscompanion.backend.dto.DiningDtos.*;
import com.campuscompanion.backend.exception.ApiException;
import com.campuscompanion.backend.model.Building;
import com.campuscompanion.backend.model.DiningLocation;
import com.campuscompanion.backend.repository.BuildingRepository;
import com.campuscompanion.backend.repository.DiningLocationRepository;
import com.campuscompanion.backend.repository.DiningMenuItemRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

@Service
public class DiningService {
    private static final ZoneId CAMPUS_ZONE = ZoneId.of("America/New_York");

    private final DiningLocationRepository locations;
    private final DiningMenuItemRepository menuItems;
    private final BuildingRepository buildings;

    public DiningService(DiningLocationRepository locations, DiningMenuItemRepository menuItems,
                         BuildingRepository buildings) {
        this.locations = locations;
        this.menuItems = menuItems;
        this.buildings = buildings;
    }

    public List<DiningLocationResponse> list() {
        return locations.findAll().stream()
                .sorted(Comparator.comparing(DiningLocation::getName))
                .map(this::toResponse)
                .toList();
    }

    public List<MenuItemResponse> menu(UUID locationId, LocalDate date) {
        if (!locations.existsById(locationId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Dining location not found");
        }
        LocalDate day = date != null ? date : LocalDate.now(CAMPUS_ZONE);
        return menuItems.findByDiningLocationIdAndAvailableDateOrderByMealPeriodAscNameAsc(locationId, day)
                .stream()
                .map(m -> new MenuItemResponse(m.getId(), m.getName(), m.getCategory(),
                        m.getMealPeriod(), m.getAvailableDate()))
                .toList();
    }

    private DiningLocationResponse toResponse(DiningLocation d) {
        Building b = d.getBuildingId() == null ? null : buildings.findById(d.getBuildingId()).orElse(null);
        return new DiningLocationResponse(d.getId(), d.getName(), d.getBuildingId(),
                b == null ? null : b.getName(),
                b == null ? null : b.getLatitude(),
                b == null ? null : b.getLongitude(),
                d.getImageUrl(),
                d.getHours());
    }
}