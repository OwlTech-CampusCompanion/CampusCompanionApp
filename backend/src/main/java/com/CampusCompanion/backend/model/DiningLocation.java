package com.campuscompanion.backend.model;

import jakarta.persistence.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.UUID;

@Entity
@Table(name = "dining_locations")
public class DiningLocation {
    @Id
    private UUID id;
    private String name;
    @Column(name = "building_id")
    private UUID buildingId;
    @Column(name = "image_url")
    private String imageUrl;
    @JdbcTypeCode(SqlTypes.JSON)
    private String hours;

    public UUID getId() { return id; }
    public String getName() { return name; }
    public UUID getBuildingId() { return buildingId; }
    public String getImageUrl() { return imageUrl; }
    public String getHours() { return hours; }
}