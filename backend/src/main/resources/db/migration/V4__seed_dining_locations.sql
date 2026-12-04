-- Dining locations on the Marietta campus (hours from KSU Dining, Fall 2026)
-- Hours format: day -> list of [open, close]; an empty list means closed that day

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'Stingers Dining Hall', id, entrance_point,
  '{"mon":[["07:00","21:00"]],"tue":[["07:00","21:00"]],"wed":[["07:00","21:00"]],"thu":[["07:00","21:00"]],"fri":[["07:00","19:00"]],"sat":[["10:30","19:00"]],"sun":[["10:30","21:00"]]}'::jsonb
FROM buildings WHERE code = 'X';

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'Chick-fil-A', id, entrance_point,
  '{"mon":[["08:00","20:00"]],"tue":[["08:00","20:00"]],"wed":[["08:00","20:00"]],"thu":[["08:00","20:00"]],"fri":[["08:00","14:00"]],"sat":[],"sun":[]}'::jsonb
FROM buildings WHERE code = 'A';

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'Dunkin''', id, entrance_point,
  '{"mon":[["07:30","16:00"]],"tue":[["07:30","16:00"]],"wed":[["07:30","16:00"]],"thu":[["07:30","16:00"]],"fri":[["07:30","14:00"]],"sat":[],"sun":[]}'::jsonb
FROM buildings WHERE code = 'A';

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'The Local Spot', id, entrance_point,
  '{"mon":[["11:30","14:00"]],"tue":[["11:30","14:00"]],"wed":[["11:30","14:00"]],"thu":[["11:30","14:00"]],"fri":[],"sat":[],"sun":[]}'::jsonb
FROM buildings WHERE code = 'A';

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'High Roller Sushi', id, entrance_point,
  '{"mon":[["11:00","18:00"]],"tue":[["11:00","18:00"]],"wed":[["11:00","18:00"]],"thu":[["11:00","18:00"]],"fri":[["11:00","14:00"]],"sat":[],"sun":[]}'::jsonb
FROM buildings WHERE code = 'A';

INSERT INTO dining_locations (name, building_id, location, hours)
SELECT 'STACKS', id, entrance_point,
  '{"mon":[["10:30","18:00"]],"tue":[["10:30","18:00"]],"wed":[["10:30","18:00"]],"thu":[["10:30","18:00"]],"fri":[],"sat":[],"sun":[]}'::jsonb
FROM buildings WHERE code = 'J';

-- Order-ahead only locations (no building match yet)
INSERT INTO dining_locations (name, hours) VALUES
('Revolution Pizza Express',
  '{"mon":[["12:00","18:00"]],"tue":[["12:00","18:00"]],"wed":[["12:00","18:00"]],"thu":[["12:00","18:00"]],"fri":[["12:00","18:00"]],"sat":[],"sun":[]}'::jsonb),
('Nobi Cha Food Truck (K-Field)',
  '{"mon":[["11:00","16:00"]],"tue":[["11:00","16:00"]],"wed":[["11:00","16:00"]],"thu":[["11:00","16:00"]],"fri":[],"sat":[],"sun":[]}'::jsonb);