/*
# Create community_reports table (single-tenant, no auth)

1. New Tables
- `community_reports`
  - `id` (uuid, primary key)
  - `village` (text, not null)
  - `water_level` (text, not null)
  - `road_condition` (text, not null)
  - `power_status` (text, not null)
  - `needs_rescue` (boolean, not null, default false)
  - `comments` (text, nullable)
  - `photo_url` (text, nullable)
  - `reporter_name` (text, nullable)
  - `created_at` (timestamptz, default now())

2. Security
- Enable RLS on `community_reports`.
- No-auth single-tenant app: allow anon + authenticated full CRUD (public/shared data).
*/

CREATE TABLE IF NOT EXISTS community_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  village text NOT NULL,
  water_level text NOT NULL,
  road_condition text NOT NULL,
  power_status text NOT NULL,
  needs_rescue boolean NOT NULL DEFAULT false,
  comments text,
  photo_url text,
  reporter_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE community_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reports" ON community_reports;
CREATE POLICY "anon_select_reports" ON community_reports FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reports" ON community_reports;
CREATE POLICY "anon_insert_reports" ON community_reports
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_reports" ON community_reports;
CREATE POLICY "anon_update_reports" ON community_reports
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_reports" ON community_reports;
CREATE POLICY "anon_delete_reports" ON community_reports
  FOR DELETE TO anon, authenticated USING (true);
