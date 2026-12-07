package com.CampusCompanion.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.concurrent.ConcurrentHashMap;

/** Simple in-memory limit per client IP: strict on login/signup, looser on everything else. */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class RateLimitFilter extends OncePerRequestFilter {
    private static final long WINDOW_MS = 60_000L;

    private static final class Counter {
        volatile long windowStart;
        int count;
    }

    private final int authLimit;
    private final int generalLimit;
    private final ConcurrentHashMap<String, Counter> counters = new ConcurrentHashMap<>();

    public RateLimitFilter(@Value("${app.rate-limit.auth-per-minute:10}") int authLimit,
                           @Value("${app.rate-limit.general-per-minute:120}") int generalLimit) {
        this.authLimit = authLimit;
        this.generalLimit = generalLimit;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {
        boolean auth = request.getRequestURI().startsWith("/api/auth/");
        int limit = auth ? authLimit : generalLimit;
        String key = (auth ? "auth:" : "api:") + request.getRemoteAddr();
        long now = System.currentTimeMillis();

        Counter c = counters.computeIfAbsent(key, k -> new Counter());
        boolean allowed;
        long retryAfterSeconds;
        synchronized (c) {
            if (now - c.windowStart >= WINDOW_MS) {
                c.windowStart = now;
                c.count = 0;
            }
            c.count++;
            allowed = c.count <= limit;
            retryAfterSeconds = (WINDOW_MS - (now - c.windowStart)) / 1000 + 1;
        }

        if (counters.size() > 10_000) {
            counters.entrySet().removeIf(e -> now - e.getValue().windowStart > WINDOW_MS);
        }

        if (!allowed) {
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setContentType("application/json");
            response.setHeader("Retry-After", String.valueOf(retryAfterSeconds));
            response.getWriter().write("{\"error\":\"Too many requests, try again later\"}");
            return;
        }
        chain.doFilter(request, response);
    }
}