/*
  # Create maintenance tracking schema
  
  1. New Tables
    - departments
      - id (uuid, primary key)
      - name (text)
      - description (text)
      - created_at (timestamptz)
    
    - staff
      - id (uuid, primary key)
      - department_id (uuid, foreign key)
      - name (text)
      - email (text)
      - role (text)
      - created_at (timestamptz)
    
    - maintenance_tasks
      - id (uuid, primary key)
      - complaint_id (uuid, foreign key)
      - assigned_to (uuid, foreign key)
      - status (text)
      - priority (text)
      - notes (text)
      - started_at (timestamptz)
      - completed_at (timestamptz)
      - created_at (timestamptz)
      - updated_at (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for staff and admin access
*/

-- Create departments table
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create staff table
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid REFERENCES departments(id),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  role text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create maintenance_tasks table
CREATE TABLE IF NOT EXISTS maintenance_tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  complaint_id uuid REFERENCES complaints(id),
  assigned_to uuid REFERENCES staff(id),
  status text NOT NULL DEFAULT 'pending',
  priority text NOT NULL DEFAULT 'medium',
  notes text,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_tasks ENABLE ROW LEVEL SECURITY;

-- Policies for departments
CREATE POLICY "Staff can view departments"
  ON departments
  FOR SELECT
  TO authenticated
  USING (true);

-- Policies for staff
CREATE POLICY "Staff can view own profile"
  ON staff
  FOR SELECT
  TO authenticated
  USING (email = auth.email());

CREATE POLICY "Admins can manage staff"
  ON staff
  TO authenticated
  USING (auth.email() = 'admin@example.com')
  WITH CHECK (auth.email() = 'admin@example.com');

-- Policies for maintenance_tasks
CREATE POLICY "Staff can view assigned tasks"
  ON maintenance_tasks
  FOR SELECT
  TO authenticated
  USING (
    assigned_to IN (
      SELECT id FROM staff WHERE email = auth.email()
    )
  );

CREATE POLICY "Staff can update assigned tasks"
  ON maintenance_tasks
  FOR UPDATE
  TO authenticated
  USING (
    assigned_to IN (
      SELECT id FROM staff WHERE email = auth.email()
    )
  )
  WITH CHECK (
    assigned_to IN (
      SELECT id FROM staff WHERE email = auth.email()
    )
  );

CREATE POLICY "Admins have full access to tasks"
  ON maintenance_tasks
  TO authenticated
  USING (auth.email() = 'admin@example.com')
  WITH CHECK (auth.email() = 'admin@example.com');