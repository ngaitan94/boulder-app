-- Esquema inicial (también aplicado en proyecto Supabase boulder-app)
CREATE TABLE IF NOT EXISTS activities (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  max_participants INTEGER NOT NULL DEFAULT 1,
  min_age INTEGER,
  max_age INTEGER,
  age_group TEXT NOT NULL DEFAULT 'all',
  active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS time_slots (
  id TEXT PRIMARY KEY,
  activity_id TEXT NOT NULL REFERENCES activities(id),
  starts_at TIMESTAMPTZ NOT NULL,
  capacity_total INTEGER NOT NULL,
  capacity_remaining INTEGER NOT NULL,
  active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  time_slot_id TEXT NOT NULL REFERENCES time_slots(id),
  status TEXT NOT NULL DEFAULT 'confirmed',
  booking_type TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  guardian_name TEXT,
  guardian_email TEXT,
  consent_accepted BOOLEAN NOT NULL DEFAULT false,
  access_token TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL,
  cancelled_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS participants (
  id TEXT PRIMARY KEY,
  booking_id TEXT NOT NULL REFERENCES bookings(id),
  full_name TEXT NOT NULL,
  birth_date DATE,
  is_minor BOOLEAN NOT NULL DEFAULT false
);

CREATE INDEX IF NOT EXISTS idx_slots_activity_date ON time_slots(activity_id, starts_at);
CREATE INDEX IF NOT EXISTS idx_bookings_slot ON bookings(time_slot_id);

ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "deny_anon_activities" ON activities FOR ALL TO anon, authenticated USING (false);
CREATE POLICY "deny_anon_time_slots" ON time_slots FOR ALL TO anon, authenticated USING (false);
CREATE POLICY "deny_anon_bookings" ON bookings FOR ALL TO anon, authenticated USING (false);
CREATE POLICY "deny_anon_participants" ON participants FOR ALL TO anon, authenticated USING (false);
