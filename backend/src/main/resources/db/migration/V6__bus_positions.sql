-- Latest known position of each shuttle bus (filled by the poller; app reads via our API)
CREATE TABLE bus_positions (
    bus_id      VARCHAR(40) PRIMARY KEY,
    name        VARCHAR(60),
    route_slug  VARCHAR(60),
    latitude    DOUBLE PRECISION NOT NULL,
    longitude   DOUBLE PRECISION NOT NULL,
    heading     DOUBLE PRECISION,
    speed       DOUBLE PRECISION,
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);