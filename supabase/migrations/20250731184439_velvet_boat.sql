/*
  # Create leaderboards table for Track and Field Legacy

  1. New Tables
    - `leaderboards`
      - `id` (uuid, primary key)
      - `player_name` (text, not null) - Player's display name
      - `event_name` (text, not null) - Name of the track event
      - `time_score` (numeric, default 0) - Time in seconds for timed events
      - `distance_score` (numeric, nullable) - Distance in meters for field events
      - `roblox_user_id` (text, nullable) - Optional Roblox user ID
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `leaderboards` table
    - Add policy for public read access (leaderboards are public)
    - Add policy for authenticated insert (only authenticated users can submit scores)

  3. Indexes
    - Index on event_name for fast filtering
    - Index on time_score for fast sorting
    - Index on distance_score for fast sorting
*/

-- Create the leaderboards table
CREATE TABLE IF NOT EXISTS leaderboards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_name text NOT NULL,
  event_name text NOT NULL,
  time_score numeric DEFAULT 0,
  distance_score numeric,
  roblox_user_id text,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE leaderboards ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access (anyone can view leaderboards)
CREATE POLICY "Anyone can view leaderboards"
  ON leaderboards
  FOR SELECT
  TO public
  USING (true);

-- Create policy for authenticated insert (only authenticated users can submit scores)
CREATE POLICY "Authenticated users can insert scores"
  ON leaderboards
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_leaderboards_event_name ON leaderboards(event_name);
CREATE INDEX IF NOT EXISTS idx_leaderboards_time_score ON leaderboards(time_score);
CREATE INDEX IF NOT EXISTS idx_leaderboards_distance_score ON leaderboards(distance_score);
CREATE INDEX IF NOT EXISTS idx_leaderboards_created_at ON leaderboards(created_at);

-- Insert sample data for demonstration
INSERT INTO leaderboards (player_name, event_name, time_score, distance_score) VALUES
  ('SpeedDemon99', '100m Sprint', 9.58, NULL),
  ('TrackStar2024', '100m Sprint', 9.72, NULL),
  ('Lightning_Bolt', '100m Sprint', 9.85, NULL),
  ('RunnerPro', '100m Sprint', 9.91, NULL),
  ('FastFeet123', '100m Sprint', 10.02, NULL),
  ('SprintKing', '200m Sprint', 19.19, NULL),
  ('CurveRunner', '200m Sprint', 19.84, NULL),
  ('QuarterMiler', '400m Sprint', 43.03, NULL),
  ('LapMaster', '400m Sprint', 44.12, NULL),
  ('MiddleDistance', '800m Run', 101.11, NULL),
  ('Endurance99', '800m Run', 103.28, NULL),
  ('MetricMiler', '1500m Run', 206.00, NULL),
  ('DistanceKing', '1500m Run', 210.15, NULL),
  ('JumpMaster', 'Long Jump', 0, 8.95),
  ('LeapFrog99', 'Long Jump', 0, 8.72),
  ('BoundingBeast', 'Long Jump', 0, 8.45),
  ('HighFlyer', 'High Jump', 0, 2.45),
  ('SkyReacher', 'High Jump', 0, 2.40),
  ('VerticalVault', 'High Jump', 0, 2.35),
  ('ShotPutter', 'Shot Put', 0, 23.12),
  ('PowerThrow', 'Shot Put', 0, 22.91),
  ('IronArm', 'Shot Put', 0, 22.63),
  ('DiscusKing', 'Discus Throw', 0, 74.08),
  ('SpinMaster', 'Discus Throw', 0, 72.14),
  ('RotateAndRelease', 'Discus Throw', 0, 70.93),
  ('JavelinAce', 'Javelin Throw', 0, 98.48),
  ('SpearThrower', 'Javelin Throw', 0, 96.96),
  ('PrecisionLauncher', 'Javelin Throw', 0, 94.44);