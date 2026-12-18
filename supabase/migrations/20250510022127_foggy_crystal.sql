/*
  # Create storage bucket for complaint images
  
  1. New Storage Bucket
    - Create a public bucket for complaint images
    - Set up appropriate security policies
*/

-- Create storage bucket for complaint images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('complaints', 'complaints', true);

-- Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'complaints' AND
  auth.role() = 'authenticated'
);

-- Allow public access to view images
CREATE POLICY "Public users can view images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'complaints');