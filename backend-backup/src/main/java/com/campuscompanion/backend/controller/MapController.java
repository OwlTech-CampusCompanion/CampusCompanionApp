package com.campuscompanion.backend.controller;

import com.campuscompanion.backend.dto.DirectionsDtos.DirectionsResponse;
import com.campuscompanion.backend.service.DirectionsService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/api/map")
public class MapController {
    private final DirectionsService directions;

    public MapController(DirectionsService directions) { this.directions = directions; }

    @GetMapping("/directions")
    public DirectionsResponse directions(@RequestParam double fromLat,
                                         @RequestParam double fromLng,
                                         @RequestParam(required = false) Double toLat,
                                         @RequestParam(required = false) Double toLng,
                                         @RequestParam(required = false) UUID toBuildingId) {
        return directions.directions(fromLat, fromLng, toLat, toLng, toBuildingId);
    }
}