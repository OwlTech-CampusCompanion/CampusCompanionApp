package com.CampusCompanion.backend.service;

import com.CampusCompanion.backend.exception.ApiException;
import com.CampusCompanion.backend.model.Event;
import com.CampusCompanion.backend.model.Rsvp;
import com.CampusCompanion.backend.model.User;
import com.CampusCompanion.backend.repository.BuildingRepository;
import com.CampusCompanion.backend.repository.EventRepository;
import com.CampusCompanion.backend.repository.RsvpRepository;
import com.CampusCompanion.backend.repository.SavedEventRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class EventServiceTest {
    private final EventRepository events = mock(EventRepository.class);
    private final RsvpRepository rsvps = mock(RsvpRepository.class);
    private final SavedEventRepository saved = mock(SavedEventRepository.class);
    private final BuildingRepository buildings = mock(BuildingRepository.class);

    private final UUID eventId = UUID.randomUUID();
    private EventService service;
    private User user;
    private Event event;

    @BeforeEach
    void setUp() {
        service = new EventService(events, rsvps, saved, buildings, 2); // capacity of 2

        user = new User();
        ReflectionTestUtils.setField(user, "id", UUID.randomUUID());

        event = new Event();
        ReflectionTestUtils.setField(event, "id", eventId);
        event.setTitle("Test event");
        event.setStartsAt(Instant.now().plusSeconds(3600));

        when(events.findById(eventId)).thenReturn(Optional.of(event));
        when(rsvps.findByEventIdAndUserId(any(), any())).thenReturn(Optional.empty());
        when(rsvps.countByEventIdAndStatus(eventId, "going")).thenReturn(0L);
        when(saved.existsByUserIdAndEventId(any(), any())).thenReturn(false);
    }

    @Test
    void rsvpIsSavedAsGoingWhenThereIsSpace() {
        service.rsvp(eventId, user);
        verify(rsvps).save(org.mockito.ArgumentMatchers.argThat(r -> "going".equals(r.getStatus())));
    }

    @Test
    void rsvpIsRejectedWhenTheEventIsFull() {
        when(rsvps.countByEventIdAndStatus(eventId, "going")).thenReturn(2L);

        assertThatThrownBy(() -> service.rsvp(eventId, user))
                .isInstanceOfSatisfying(ApiException.class, e -> {
                    assertThat(e.getStatus()).isEqualTo(HttpStatus.CONFLICT);
                    assertThat(e.getMessage()).isEqualTo("This event is full");
                });
        verify(rsvps, never()).save(any());
    }

    @Test
    void rsvpingTwiceDoesNothingTheSecondTime() {
        Rsvp existing = new Rsvp();
        existing.setStatus("going");
        when(rsvps.findByEventIdAndUserId(eventId, user.getId())).thenReturn(Optional.of(existing));

        service.rsvp(eventId, user);
        verify(rsvps, never()).save(any());
    }

    @Test
    void rsvpToACancelledEventIsRejected() {
        ReflectionTestUtils.setField(event, "status", "cancelled");

        assertThatThrownBy(() -> service.rsvp(eventId, user))
                .isInstanceOfSatisfying(ApiException.class,
                        e -> assertThat(e.getStatus()).isEqualTo(HttpStatus.CONFLICT));
        verify(rsvps, never()).save(any());
    }

    @Test
    void cancellingAnRsvpMarksItCancelled() {
        Rsvp existing = new Rsvp();
        existing.setStatus("going");
        when(rsvps.findByEventIdAndUserId(eventId, user.getId())).thenReturn(Optional.of(existing));

        service.cancelRsvp(eventId, user);

        assertThat(existing.getStatus()).isEqualTo("cancelled");
        verify(rsvps).save(existing);
    }
}