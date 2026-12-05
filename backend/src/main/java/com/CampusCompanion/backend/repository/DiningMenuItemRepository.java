package com.campuscompanion.backend.repository;

import com.campuscompanion.backend.model.DiningMenuItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface DiningMenuItemRepository extends JpaRepository<DiningMenuItem, UUID> {
    List<DiningMenuItem> findByDiningLocationIdAndAvailableDateOrderByMealPeriodAscNameAsc(
            UUID diningLocationId, LocalDate availableDate);
}