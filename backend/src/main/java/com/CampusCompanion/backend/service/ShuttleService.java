package com.campuscompanion.backend.service;

import com.campuscompanion.backend.dto.ShuttleDtos.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowCallbackHandler;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class ShuttleService {
    private final JdbcTemplate jdbc;

    public ShuttleService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public List<RouteResponse> routes() {
        Map<UUID, List<StopResponse>> stopsByRoute = new HashMap<>();
        jdbc.query("select rs.route_id, rs.stop_order, s.id, s.name, s.latitude, s.longitude "
                + "from bus_route_stops rs join bus_stops s on s.id = rs.stop_id "
                + "order by rs.route_id, rs.stop_order",
                (RowCallbackHandler) rs -> {
                    UUID routeId = rs.getObject("route_id", UUID.class);
                    stopsByRoute.computeIfAbsent(routeId, k -> new ArrayList<>()).add(
                            new StopResponse(rs.getObject("id", UUID.class), rs.getString("name"),
                                    rs.getDouble("latitude"), rs.getDouble("longitude"),
                                    rs.getInt("stop_order")));
                });

        return jdbc.query("select id, slug, name, color, hours::text as hours, path::text as path "
                + "from bus_routes order by name",
                (rs, i) -> {
                    UUID id = rs.getObject("id", UUID.class);
                    return new RouteResponse(id, rs.getString("slug"), rs.getString("name"),
                            rs.getString("color"), rs.getString("hours"), rs.getString("path"),
                            stopsByRoute.getOrDefault(id, List.of()));
                });
    }

    /** Only buses that reported within the last 2 minutes, so stale buses disappear. */
    public List<BusResponse> buses() {
        return jdbc.query("select bus_id, name, route_slug, latitude, longitude, heading, speed, updated_at "
                + "from bus_positions where updated_at > now() - interval '2 minutes' order by name",
                (rs, i) -> new BusResponse(rs.getString("bus_id"), rs.getString("name"),
                        rs.getString("route_slug"), rs.getDouble("latitude"), rs.getDouble("longitude"),
                        (Double) rs.getObject("heading"), (Double) rs.getObject("speed"),
                        rs.getObject("updated_at", OffsetDateTime.class).toInstant()));
    }
}