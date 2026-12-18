/*
  # Add maintenance task notes table
  
  1. New Tables
    - maintenance_task_notes
      - id (uuid, primary key)
      - task_id (uuid, foreign key)
      - note (text)
      - created_at (timestamptz)

  2. Security
    - Enable RLS
    - Add policies for staff and admin access
*/

CREATE TABLE IF NOT EXISTS maintenance_task_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id uuid REFERENCES maintenance_tasks(id) ON DELETE CASCADE,
  note text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE maintenance_task_notes ENABLE ROW LEVEL SECURITY;

-- Staff can view notes for their assigned tasks
CREATE POLICY "Staff can view task notes"
  ON maintenance_task_notes
  FOR SELECT
  TO authenticated
  USING (
    task_id IN (
      SELECT id FROM maintenance_tasks
      WHERE assigned_to IN (
        SELECT id FROM staff WHERE email = auth.email()
      )
    )
  );

-- Staff can add notes to their assigned tasks
CREATE POLICY "Staff can add task notes"
  ON maintenance_task_notes
  FOR INSERT
  TO authenticated
  WITH CHECK (
    task_id IN (
      SELECT id FROM maintenance_tasks
      WHERE assigned_to IN (
        SELECT id FROM staff WHERE email = auth.email()
      )
    )
  );

-- Admins have full access
CREATE POLICY "Admins have full access to task notes"
  ON maintenance_task_notes
  TO authenticated
  USING (auth.email() = 'admin@example.com')
  WITH CHECK (auth.email() = 'admin@example.com');