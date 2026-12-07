package com.campuscompanion.backend.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.time.Duration;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * Pulls KSU Dining menus from Nutrislice's public JSON feed and stores them in
 * dining_menu_items. The mobile app only ever calls our own /api/dining endpoints.
 */
@Service
@ConditionalOnProperty(name = "dining.import.enabled", havingValue = "true", matchIfMissing = true)
public class DiningMenuImporter {
    private static final Logger log = LoggerFactory.getLogger(DiningMenuImporter.class);
    private static final ZoneId CAMPUS_ZONE = ZoneId.of("America/New_York");

    /** One Nutrislice menu mapped to one of our dining_locations rows. */
    private record Feed(String school, String menuType, String locationName, String mealPeriod) {}

    // Menu-type slugs come from the URLs seen on ksu.nutrislice.com. A slug that does not
    // exist just logs a warning and is skipped.
    private static final List<Feed> FEEDS = List.of(
            new Feed("stingers", "down-home-breakfast", "Stingers Dining Hall", "Breakfast"),
            new Feed("stingers", "down-home-lunch", "Stingers Dining Hall", "Lunch"),
            new Feed("stingers", "down-home-dinner", "Stingers Dining Hall", "Dinner"),
            new Feed("stingers", "the-grill", "Stingers Dining Hall", "The Grill"),
            new Feed("stingers", "blueprint-deli", "Stingers Dining Hall", "Blueprint Deli"),
            new Feed("stingers", "world-fare", "Stingers Dining Hall", "World Fare"),
            new Feed("stingers", "farm-basket", "Stingers Dining Hall", "Farm Basket"),
            new Feed("stingers", "slice-of-pi", "Stingers Dining Hall", "Slice of Pi")
    );

    private final JdbcTemplate jdbc;
    private final RestClient client;
    private final String baseUrl;

    public DiningMenuImporter(JdbcTemplate jdbc,
                              @Value("${dining.import.base-url:https://api.nutrislice.com/menus/ksu/menu/api/weeks/school}")
                              String baseUrl) {
        this.jdbc = jdbc;
        this.baseUrl = baseUrl;
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(Duration.ofSeconds(5));
        factory.setReadTimeout(Duration.ofSeconds(10));
        this.client = RestClient.builder().requestFactory(factory).build();
    }

    // First run 15 s after startup, then every 6 hours (be polite to the source).
    @Scheduled(initialDelay = 15_000, fixedDelayString = "PT6H")
    public void importAll() {
        LocalDate today = LocalDate.now(CAMPUS_ZONE);
        int total = 0;
        for (Feed feed : FEEDS) {
            for (LocalDate weekStart : List.of(today, today.plusDays(7))) {
                try {
                    total += importWeek(feed, weekStart);
                } catch (Exception e) {
                    log.warn("Menu import failed for {} {} {}: {}",
                            feed.school(), feed.menuType(), weekStart, e.getMessage());
                }
            }
        }
        log.info("Dining menu import finished, {} items stored", total);
    }

    @SuppressWarnings("unchecked")
    private int importWeek(Feed feed, LocalDate weekStart) {
        List<UUID> ids = jdbc.queryForList(
                "select id from dining_locations where name = ?", UUID.class, feed.locationName());
        if (ids.isEmpty()) {
            return 0;
        }
        UUID locationId = ids.get(0);

        String url = "%s/%s/menu-type/%s/%d/%02d/%02d/".formatted(baseUrl, feed.school(), feed.menuType(),
                weekStart.getYear(), weekStart.getMonthValue(), weekStart.getDayOfMonth());
        Map<String, Object> body = client.get().uri(url).retrieve()
                .body(new ParameterizedTypeReference<Map<String, Object>>() {});
        if (body == null || !(body.get("days") instanceof List<?> days)) {
            return 0;
        }

        int stored = 0;
        for (Object dayObj : days) {
            Map<String, Object> day = (Map<String, Object>) dayObj;
            if (!(day.get("menu_items") instanceof List<?> items) || items.isEmpty()) {
                continue; // no menu published that day; keep whatever we already have
            }
            LocalDate date = LocalDate.parse((String) day.get("date"));

            List<Object[]> rows = new ArrayList<>();
            String category = feed.mealPeriod();
            for (Object itemObj : items) {
                Map<String, Object> item = (Map<String, Object>) itemObj;
                if (Boolean.TRUE.equals(item.get("is_section_title"))) {
                    String text = (String) item.get("text");
                    if (text != null && !text.isBlank()) category = text;
                    continue;
                }
                if (item.get("food") instanceof Map<?, ?> food && food.get("name") != null) {
                    rows.add(new Object[]{locationId, food.get("name").toString(), category,
                            date, feed.mealPeriod()});
                }
            }
            if (rows.isEmpty()) continue;

            jdbc.update("delete from dining_menu_items where dining_location_id = ? "
                    + "and available_date = ? and meal_period = ?", locationId, date, feed.mealPeriod());
            jdbc.batchUpdate("insert into dining_menu_items "
                    + "(id, dining_location_id, name, category, available_date, meal_period) "
                    + "values (gen_random_uuid(), ?, ?, ?, ?, ?)", rows);
            stored += rows.size();
        }
        return stored;
    }
}