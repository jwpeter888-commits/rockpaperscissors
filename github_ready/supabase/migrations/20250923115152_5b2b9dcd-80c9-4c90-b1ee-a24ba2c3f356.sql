-- Remove "Online (3 hour course)" from existing enquiries
UPDATE enquiries 
SET selected_programmes = array_remove(selected_programmes, 'Online (3 hour course)')
WHERE selected_programmes @> ARRAY['Online (3 hour course)'];

-- Update any enquiries that now have empty arrays to NULL
UPDATE enquiries 
SET selected_programmes = NULL
WHERE selected_programmes = ARRAY[]::text[];