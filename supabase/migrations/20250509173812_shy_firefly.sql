/*
  # Create complaints schema
  
  1. New Tables
    - complaints
      - id (uuid, primary key)
      - title (text)
      - description (text) 
      - category (text)
      - location (jsonb)
      - status (text)
      - images (text[])
      - submitted_by (jsonb)
      - submitted_at (timestamptz)
      - updated_at (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for public access and admin management
*/

CREATE TABLE IF NOT EXISTS complaints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  location jsonb NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  images text[] DEFAULT '{}',
  submitted_by jsonb NOT NULL,
  submitted_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE complaints ENABLE ROW LEVEL SECURITY;

-- Allow anyone to create complaints
CREATE POLICY "Anyone can create complaints"
  ON complaints
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow anyone to read their own complaints using email
CREATE POLICY "Users can read own complaints"
  ON complaints
  FOR SELECT
  TO public
  USING (
    (submitted_by->>'email')::text = current_user
  );

-- Allow admins full access
CREATE POLICY "Admins have full access"
  ON complaints
  TO authenticated
  USING (
    auth.email() = 'admin@example.com'
  )
  WITH CHECK (
    auth.email() = 'admin@example.com'
  );