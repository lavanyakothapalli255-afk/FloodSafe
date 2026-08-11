/*
# Add category and media_url to community_reports

1. Modified Tables
- `community_reports`
  - Add `category` (text, nullable) — report category: Flood, Waterlogging, Damaged Roads, Fallen Trees, Power Failure, Rescue Needed
  - Add `media_url` (text, nullable) — URL to uploaded photo/video (placeholder for future storage integration)

2. Security
- No RLS changes. Existing anon+authenticated CRUD policies remain in effect.

3. Notes
- Both columns are nullable so existing reports are not affected.
- The frontend will use these fields for categorized reporting with optional media.
*/

ALTER TABLE community_reports
  ADD COLUMN IF NOT EXISTS category text,
  ADD COLUMN IF NOT EXISTS media_url text;
