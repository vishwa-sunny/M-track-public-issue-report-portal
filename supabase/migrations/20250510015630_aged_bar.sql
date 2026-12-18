/*
  # Add categories table and initial data
  
  1. New Tables
    - categories
      - id (uuid, primary key)
      - name (text)
      - created_at (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for public read access
*/

CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access"
  ON categories
  FOR SELECT
  TO public
  USING (true);

-- Insert initial categories
INSERT INTO categories (name) VALUES
  ('Roads'),
  ('Water'),
  ('Electricity'),
  ('Sanitation'),
  ('Public Health'),
  ('Street Lighting'),
  ('Parks & Recreation'),
  ('Public Transport'),
  ('Other');