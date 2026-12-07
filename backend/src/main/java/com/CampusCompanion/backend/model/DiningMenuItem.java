package com.CampusCompanion.backend.model;

import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "dining_menu_items")
public class DiningMenuItem {
    @Id
    private UUID id;
    @Column(name = "dining_location_id")
    private UUID diningLocationId;
    private String name;
    private String category;
    @Column(name = "available_date")
    private LocalDate availableDate;
    @Column(name = "meal_period")
    private String mealPeriod;

    public UUID getId() { return id; }
    public UUID getDiningLocationId() { return diningLocationId; }
    public String getName() { return name; }
    public String getCategory() { return category; }
    public LocalDate getAvailableDate() { return availableDate; }
    public String getMealPeriod() { return mealPeriod; }
}