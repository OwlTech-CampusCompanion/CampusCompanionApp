package com.campuscompanion.backend.controller;

import com.campuscompanion.backend.dto.DiningDtos.*;
import com.campuscompanion.backend.service.DiningService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/dining")
public class DiningController {
    private final DiningService service;

    public DiningController(DiningService service) { this.service = service; }

    @GetMapping
    public List<DiningLocationResponse> list() { return service.list(); }

    @GetMapping("/{id}/menu")
    public List<MenuItemResponse> menu(
            @PathVariable UUID id,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return service.menu(id, date);
    }
}