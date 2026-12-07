package com.CampusCompanion.backend.repository;

import com.CampusCompanion.backend.model.DiningLocation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface DiningLocationRepository extends JpaRepository<DiningLocation, UUID> {
}