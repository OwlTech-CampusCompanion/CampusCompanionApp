package com.CampusCompanion.backend.controller;

import com.CampusCompanion.backend.dto.ShuttleDtos.*;
import com.CampusCompanion.backend.service.ShuttleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shuttle")
public class ShuttleController {
    private final ShuttleService service;

    public ShuttleController(ShuttleService service) { this.service = service; }

    @GetMapping("/routes")
    public List<RouteResponse> routes() { return service.routes(); }

    @GetMapping("/buses")
    public List<BusResponse> buses() { return service.buses(); }
}