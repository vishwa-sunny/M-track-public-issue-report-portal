/*
  # Add AI analysis fields to complaints table

  1. Schema updates
    - ai_analysis (jsonb)
    - risk_level (text)
    - intensity_level (text)
    - estimated_response_time (text)
*/

ALTER TABLE complaints
  ADD COLUMN IF NOT EXISTS ai_analysis jsonb,
  ADD COLUMN IF NOT EXISTS risk_level text DEFAULT 'low',
  ADD COLUMN IF NOT EXISTS intensity_level text DEFAULT 'low',
  ADD COLUMN IF NOT EXISTS estimated_response_time text DEFAULT '24+ hours';
